#!/usr/bin/env node
/* Shape checks for mlrev/data_*.js. Usage: node mlrev/validate.js mlrev/data_rf.js [more…] */
const fs = require('fs'), vm = require('vm');
const IDS = ['linreg', 'logreg', 'knn', 'bayes', 'trees', 'svm', 'rf', 'gboost', 'xgb', 'stacking', 'kmeans', 'hier', 'dbscan', 'pca', 'tsne', 'metrics', 'valid', 'features', 'biasvar'];
const GROUPS = ['Supervised', 'Ensembles', 'Unsupervised', 'Foundations'];
const RANGE = { setup: [12, 32], works: [12, 32], use: [10, 28] };
let problems = 0;
const bad = (id, m) => { problems++; console.log('  ✗ ' + id + ': ' + m); };
const warn = (id, m) => console.log('  ! ' + id + ': ' + m);
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
for (const f of process.argv.slice(2)) {
  console.log(f);
  const w = { ML: [] };
  try { vm.runInNewContext(fs.readFileSync(f, 'utf8'), { window: w }); } catch (e) { bad(f, 'does not load: ' + e.message); continue; }
  if (w.ML.length !== 1) bad(f, 'file must push exactly one model');
  w.ML.forEach(m => {
    const id = m.id || '?';
    if (IDS.indexOf(m.id) < 0) bad(id, 'unknown id');
    if (!m.name) bad(id, 'needs name');
    if (GROUPS.indexOf(m.group) < 0) bad(id, 'group must be one of ' + GROUPS.join(', '));
    if (!m.oneLiner || words(m.oneLiner) > 22) bad(id, 'oneLiner missing or over 22 words');
    if (!m.stages) { bad(id, 'needs stages'); return; }
    ['setup', 'works', 'use'].forEach(st => {
      const C = m.stages[st] || [];
      const [lo, hi] = RANGE[st];
      if (C.length < lo || C.length > hi) bad(id + '/' + st, C.length + ' cards (want ' + lo + '–' + hi + ')');
      let recall = 0, quiz = 0, info = 0;
      C.forEach((c, i) => {
        const cid = id + '/' + st + '#' + (i + 1);
        if (c.type === 'info') {
          info++;
          if (!c.title || !c.body) bad(cid, 'info needs title and body');
          if (words(c.body) > 30) bad(cid, 'body is ' + words(c.body) + ' words (max 30)');
          else if (words(c.body) > 22) warn(cid, 'body is ' + words(c.body) + ' words (aim for 22 or fewer)');
          if (words(c.title) > 6) warn(cid, 'title over 6 words');
          if (c.code) { const L = c.code.split('\n'); if (L.length > 4) bad(cid, 'code over 4 lines'); L.forEach(l => { if (l.length > 48) bad(cid, 'code line over 48 chars: ' + l.slice(0, 30)); }); }
          if (c.table) {
            if (!Array.isArray(c.table) || c.table.length < 2 || c.table.length > 6) bad(cid, 'table needs 2–6 rows (header + up to 5)');
            else c.table.forEach(r => { if (!Array.isArray(r) || r.length < 2 || r.length > 3) bad(cid, 'table rows need 2–3 cells'); else r.forEach(x => { if (words(x) > 7) warn(cid, 'table cell over 7 words: ' + String(x).slice(0, 30)); }); });
          }
        } else if (c.type === 'recall') {
          recall++;
          if (!c.q || !c.a) bad(cid, 'recall needs q and a');
          if (words(c.q) > 18) warn(cid, 'question over 18 words');
          if (words(c.a) > 35) bad(cid, 'answer is ' + words(c.a) + ' words (max 35)');
          if (!Array.isArray(c.keywords) || c.keywords.length < 2 || c.keywords.length > 4) bad(cid, 'keywords: 2–4 phrases');
          else c.keywords.forEach(k => { if (String(c.a).toLowerCase().indexOf(String(k).toLowerCase()) < 0) warn(cid, 'keyword not in answer: ' + k); });
        } else if (c.type === 'quiz') {
          quiz++;
          if (!c.q || !c.why) bad(cid, 'quiz needs q and why');
          if (words(c.q) > 20) bad(cid, 'quiz question over 20 words');
          if (words(c.why) > 20) bad(cid, 'why over 20 words');
          (c.choices || []).forEach(x => { if (words(x) > 10) bad(cid, 'choice over 10 words: ' + String(x).slice(0, 30)); });
          if (!Array.isArray(c.choices) || c.choices.length < 3 || c.choices.length > 4) bad(cid, 'quiz needs 3–4 choices');
          else if (new Set(c.choices.map(x => String(x).trim())).size !== c.choices.length) bad(cid, 'duplicate choices');
        } else bad(cid, 'unknown type ' + c.type);
      });
      if (recall < 3) bad(id + '/' + st, 'only ' + recall + ' recall cards (want ≥3)');
      if (quiz < 1) bad(id + '/' + st, 'no quiz card');
      if (st === 'setup' && !C.some(c => c.type === 'info' && c.table)) warn(id + '/setup', 'no hyperparameter table');
      if (st === 'works' && !C.some(c => c.type === 'info' && /\n\s*2[.)]/.test(c.body || ''))) warn(id + '/works', 'no numbered-steps card found (body with "1." "2." lines)');
      if (st === 'works' && !C.some(c => c.type === 'info' && c.code)) warn(id + '/works', 'no formula card (info with code)');
    });
  });
}
console.log(problems ? problems + ' problem(s)' : 'OK');
process.exit(problems ? 1 : 0);
