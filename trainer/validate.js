#!/usr/bin/env node
/* Validates lesson files for any trainer app (numpy/, pandas/, sklearn/):
   shape checks, then every solution runs against its tests with real CPython
   (same package versions as Pyodide) through the browser harness.
   Usage: node trainer/validate.js <app> <app>/data_<topic>.js [more files…]
   PY=/path/to/python overrides the interpreter (default: the py312 venv).            */
const fs = require('fs'), vm = require('vm'), path = require('path'), cp = require('child_process');
const app = process.argv[2];
const files = process.argv.slice(3);
if (!app || !files.length) { console.error('usage: node trainer/validate.js <app> <files…>'); process.exit(2); }
const root = path.resolve(__dirname, '..');
const PYTHON = process.env.PY || '/home/user/.venv-py312/bin/python';
const w = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'harness.js'), 'utf8'), { window: w });
const HARNESS = w.PYHARNESS;
const cfgWin = {};
vm.runInNewContext(fs.readFileSync(path.join(root, app, 'config.js'), 'utf8'), { window: cfgWin, document: {} });
const CFG = cfgWin.TRAINER;
const TOPICS = CFG.topics.map(t => t.id);
const NEEDS_BIG = !!CFG.bigInputs;
let problems = 0;
function bad(id, msg) { problems++; console.log('  ✗ ' + id + ': ' + msg); }
function warn(id, msg) { console.log('  ! ' + id + ': ' + msg); }
const REQ = ['topic', 'id', 'title', 'idea', 'brief', 'fn', 'sig', 'starter', 'examples', 'tests', 'hint', 'solution', 'walk', 'complexity'];

function runPy(code, cases, opts) {
  const py = HARNESS + '\nimport sys, json\n_d = json.load(open(sys.argv[1]))\nprint(_ds_run(_d["code"], json.dumps(_d["cases"]), json.dumps(_d["opts"])))\n';
  const tmp = path.join(require('os').tmpdir(), 'tr_' + process.pid + '_' + Math.random().toString(36).slice(2) + '.json');
  fs.writeFileSync(tmp, JSON.stringify({ code, cases, opts }));
  const r = cp.spawnSync(PYTHON, ['-I', '-c', py, tmp], { encoding: 'utf8', timeout: 120000, env: Object.assign({}, process.env, { OMP_NUM_THREADS: '1', OPENBLAS_NUM_THREADS: '1' }) }); // single-threaded like the browser
  fs.unlinkSync(tmp);
  if (r.status !== 0) return { ok: false, error: (r.stderr || '').slice(-600) };
  try { return JSON.parse(r.stdout.trim().split('\n').pop()); } catch (e) { return { ok: false, error: 'bad runner output: ' + r.stdout.slice(-300) }; }
}

for (const f of files) {
  console.log(f);
  const win = { LESSONS: [] };
  try { vm.runInNewContext(fs.readFileSync(f, 'utf8'), { window: win }); }
  catch (e) { bad(f, 'does not load: ' + e.message); continue; }
  const L = win.LESSONS;
  if (L.length < 12 || L.length > 30) warn(f, L.length + ' lessons (want 14–30)');
  const ids = new Set();
  L.forEach((t, i) => {
    const id = t.id || ('#' + i);
    const before = problems;
    REQ.forEach(k => { if (t[k] === undefined || t[k] === '' || (Array.isArray(t[k]) && !t[k].length)) bad(id, 'missing ' + k); });
    if (TOPICS.indexOf(t.topic) < 0) bad(id, 'unknown topic ' + t.topic + ' (config has ' + TOPICS.join(', ') + ')');
    if (!/^[a-z0-9]+-\d\d$/.test(t.id || '')) bad(id, 'id must look like <topic>-01');
    if (ids.has(t.id)) bad(id, 'duplicate id'); ids.add(t.id);
    const n = parseInt((t.id || '').split('-')[1], 10);
    if (n !== i + 1) bad(id, 'ids must be in order 01, 02, …');
    if (t.fn !== 'solution') bad(id, 'fn must be solution');
    if (t.sig && !/^def solution\(/.test(t.sig)) bad(id, 'sig must start with def solution(');
    if (t.starter && t.starter.indexOf(t.sig) < 0) bad(id, 'starter must contain the sig');
    if (t.solution && t.solution.indexOf('def solution(') < 0) bad(id, 'solution must define solution');
    if ((t.tests || []).length < 4) bad(id, 'fewer than 4 tests');
    if (!(t.tests || []).some(c => c.hidden)) warn(id, 'no hidden test');
    if (NEEDS_BIG && !(t.tests || []).some(c => /big/i.test(c.name || ''))) warn(id, 'no "big input" test');
    (t.tests || []).forEach((c, j) => { if (!c.call || !c.expect) bad(id, 'test ' + j + ' needs call and expect'); });
    if (/[^\x00-\x7F]/.test(t.solution || '') || /[^\x00-\x7F]/.test(t.starter || '')) warn(id, 'non-ASCII in code');
    // Short text: one idea, one ask. Limits in characters.
    [['title', 45], ['idea', 140], ['brief', 160], ['hint', 90], ['walk', 170]].forEach(([k, n]) => { if ((t[k] || '').length > n) warn(id, k + ' is long (' + t[k].length + ' chars, aim for ' + n + ' or fewer)'); });
    if (CFG.pureLibrary) {
      // Library-only lessons: the learner writes scikit-learn lines, nothing else.
      const body = (t.solution || '').split('\n').filter(l => l.trim() && !/^\s*(from |import |def |#)/.test(l));
      const BAN = /\bnp\.|\bpd\.|import numpy|import pandas|\bround\(|\bfloat\(|\bint\(|\bstr\(|\blist\(|\blen\(|\.reshape|\.tolist|\.round\(|\.astype|\.values\b|\.mean\(|\.sum\(|\bfor\b|\bwhile\b|\blambda\b|\bif\b|\[\s*:/;
      body.forEach(l => { if (BAN.test(l)) bad(id, 'solution must be scikit-learn only (no numpy/pandas/rounding/loops/indexing): ' + l.trim()); });
      if (body.length > 5) warn(id, 'solution has ' + body.length + ' lines (aim for 1-3 new lines)');
      if (BAN.test((t.starter || '').replace(/^\s*#.*$/gm, ''))) bad(id, 'starter must be scikit-learn only');
      const shown = (t.examples || []).map(e => [e.in, e.out]).concat((t.tests || []).filter(c => !c.hidden).map(c => [c.call, c.expect]));
      shown.forEach(([a, b]) => {
        if (/\bnp\.|\bpd\.|\.reshape|\.round\(/.test(a + ' ' + b)) bad(id, 'shown example/test must not use numpy or pandas: ' + a + ' -> ' + b);
        if (String(a).length > 45) warn(id, 'shown call is long: ' + a);
        if (String(b).length > 45) warn(id, 'shown expected value is long: ' + b);
      });
    }
    if (problems > before) return;   // shape problems in this lesson: skip running it, but keep checking the rest
    const opts = { unordered: !!t.unordered, tol: t.tol || 1e-6, budget: t.budget || CFG.budget || 10, setup: (CFG.preimport ? CFG.preimport + '\n' : '') + (t.setup || '') };
    const t0 = Date.now();
    const res = runPy(t.solution, t.tests, opts);
    const ms = Date.now() - t0;
    if (!res.ok) bad(id, 'solution crashed: ' + res.error);
    else res.results.forEach(r => { if (!r.pass) bad(id, 'solution FAILS ' + (r.name || r.call) + ' → got ' + r.got + ', expected ' + r.expect + (r.error ? ' (' + r.error + ')' : '')); });
    if (ms > 4000) warn(id, 'solution took ' + ms + ' ms locally (browser is 3–5× slower; budget ' + opts.budget + ' s)');
    const st = runPy(t.starter, t.tests, opts);
    if (st.ok && st.results.every(r => r.pass)) bad(id, 'the starter already passes every test');
    (t.examples || []).forEach(ex => {
      const er = runPy(t.solution, [{ call: ex.in, expect: ex.out }], opts);
      if (!er.ok || !er.results[0].pass) bad(id, 'example ' + ex.in + ' does not give ' + ex.out + (er.ok ? ' (got ' + er.results[0].got + ')' : ''));
    });
  });
}
console.log(problems ? problems + ' problem(s)' : 'OK');
process.exit(problems ? 1 : 0);
