/* ML Revision — three stages per model (setup → how it works → when to use), card by card, with say-it-back recall. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var GROUPS = ['Supervised', 'Ensembles', 'Unsupervised', 'Foundations'];
  var ORDER = ['linreg', 'logreg', 'knn', 'bayes', 'trees', 'svm', 'rf', 'gboost', 'xgb', 'stacking', 'kmeans', 'hier', 'dbscan', 'pca', 'tsne', 'metrics', 'valid', 'features', 'biasvar'];
  var STAGES = [
    { id: 'setup', n: '1', name: 'Setup', long: 'Prerequisites, hyperparameters and technical details' },
    { id: 'works', n: '2', name: 'How it works', long: 'Step by step, and the maths' },
    { id: 'use', n: '3', name: 'When to use', long: 'When to apply it, when not to, and its limits' }
  ];
  var RAW = window.ML || [];
  var MODELS = ORDER.map(function (id) { return RAW.filter(function (m) { return m.id === id; })[0]; }).filter(Boolean);
  MODELS.forEach(function (m) { STAGES.forEach(function (s) { (m.stages[s.id] || []).forEach(function (c, i) { c.id = m.id + '/' + s.id + '/' + i; c.model = m; c.stage = s; }); }); });
  function cards(m, s) { return m.stages[s] || []; }
  function allRecall(filterModel) { var o = []; MODELS.forEach(function (m) { if (filterModel && m !== filterModel) return; STAGES.forEach(function (s) { cards(m, s.id).forEach(function (c) { if (c.type === 'recall') o.push(c); }); }); }); return o; }

  /* ---------- helpers ---------- */
  function h(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function md(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').split(/\n\s*\n/).map(function (p) { return '<p>' + p.replace(/\n/g, '<br>') + '</p>'; }).join(''); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function tableEl(rows) {
    var wrap = h('<div class="tw"></div>');
    var t = h('<table class="t"><thead><tr></tr></thead><tbody></tbody></table>'); wrap.appendChild(t);
    rows[0].forEach(function (c) { t.querySelector('thead tr').appendChild(h('<th>' + esc(c) + '</th>')); });
    rows.slice(1).forEach(function (r) { var tr = h('<tr></tr>'); r.forEach(function (c) { tr.appendChild(h('<td>' + md(String(c)).replace(/^<p>|<\/p>$/g, '') + '</td>')); }); t.querySelector('tbody').appendChild(tr); });
    return wrap;
  }
  function infoBody(c) {
    var w = h('<div class="body"></div>'); w.innerHTML = md(c.body);
    if (c.code) { var p = h('<pre class="code"></pre>'); p.textContent = c.code; w.appendChild(p); }
    if (c.table) w.appendChild(tableEl(c.table));
    return w;
  }

  /* ---------- progress ---------- */
  var P = ls('mlr_prog', {});
  function saveP() { lsSet('mlr_prog', P); }
  function seen(c) { return !!(P[c.id] && P[c.id].seen); }
  function markSeen(c) { P[c.id] = P[c.id] || {}; P[c.id].seen = 1; saveP(); }
  function markAns(c, ok) { P[c.id] = P[c.id] || {}; P[c.id].seen = 1; P[c.id].last = ok ? 'ok' : 'bad'; P[c.id][ok ? 'ok' : 'bad'] = (P[c.id][ok ? 'ok' : 'bad'] || 0) + 1; saveP(); }
  function weak(c) { return (c.type === 'recall' || c.type === 'quiz') && P[c.id] && P[c.id].last === 'bad'; }
  function stageState(m, s) { var cs = cards(m, s); if (!cs.length) return 'none'; var n = cs.filter(seen).length; return n === cs.length ? 'd' : (n ? 'p' : ''); }
  function nextPos() {
    for (var i = 0; i < MODELS.length; i++) for (var j = 0; j < STAGES.length; j++) {
      var cs = cards(MODELS[i], STAGES[j].id); for (var k = 0; k < cs.length; k++) if (!seen(cs[k])) return { m: MODELS[i], s: STAGES[j], i: k };
    }
    return null;
  }

  /* ---------- learn & write: tiny fact, then write it back ---------- */
  var S = ls('mlr_settings', {}); if (S.mode !== 'write') S.mode = 'read';
  function saveS() { lsSet('mlr_settings', S); }
  var STOP = {};
  'the a an and or of to in on for with is are be was it its this that as by from at into than then when which what how why not no can has have each per if so do does use used using more less very also only both any all some such one two three'.split(' ').forEach(function (w) { STOP[w] = 1; });
  function keyTerms(answer) {
    var seen = {}, out = [];
    String(answer).replace(/`/g, ' ').split(/[^A-Za-z0-9_+\-²']+/).forEach(function (w) {
      var k = w.toLowerCase().replace(/^['-]+|['-]+$/g, '');
      if (k.length < 4 || STOP[k] || /^\d+$/.test(k) || seen[k]) return;
      seen[k] = 1; out.push(k);
    });
    return out.slice(0, 12);
  }
  // Break a stage into small (fact, prompt, answer) items.
  function factsOf(m, s) {
    var out = [];
    cards(m, s.id).forEach(function (c, ci) {
      var base = c.id + '/f';
      if (c.type === 'recall') { out.push({ id: base, model: m, title: c.q, fact: c.a, prompt: c.q, answer: c.a, keywords: c.keywords }); return; }
      if (c.type !== 'info') return;
      if (c.table) {
        c.table.slice(1).forEach(function (r, ri) {
          var head = c.table[0];
          var fact = r.map(function (v, k) { return k === 0 ? String(v) : (head[k] ? head[k] + ': ' : '') + v; }).join('\n');
          out.push({ id: base + 't' + ri, model: m, title: c.title, fact: fact, prompt: 'What is ' + r[0] + '? ' + head.slice(1).map(function (x) { return x.toLowerCase(); }).join(', ') + '.', answer: r.slice(1).join('; ') });
        });
      }
      var lines = String(c.body).split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
      var pairs = lines.filter(function (l) { return /^[^:=]{2,60}[:=]\s+\S/.test(l) && !/^\d+[.)]/.test(l); });
      if (lines.length >= 2 && pairs.length >= Math.max(2, Math.ceil(lines.length * 0.6))) {
        pairs.forEach(function (l, li) {
          var mm = l.match(/^([^:=]{2,60})[:=]\s+(.+)$/);
          out.push({ id: base + 'l' + li, model: m, title: c.title, fact: mm[1].trim() + ' is ' + mm[2].trim(), prompt: 'What is ' + mm[1].trim() + '?', answer: mm[2].trim() });
        });
      } else if (!c.table || c.body.length > 60) {
        out.push({ id: base + 'b', model: m, title: c.title, fact: c.body, prompt: (/\?$/.test(c.title) ? c.title : 'Explain: ' + c.title), answer: c.body });
      }
      if (c.code) out.push({ id: base + 'c', model: m, title: c.title, fact: c.code, factCode: true, prompt: 'Write it out: ' + c.title, answer: c.code, code: true });
    });
    return out;
  }
  var FP = ls('mlr_facts', {});      // factId -> {ok, bad, last}
  function saveFP() { lsSet('mlr_facts', FP); }
  function factWeak(f) { return FP[f.id] && FP[f.id].last === 'bad'; }
  function allFacts(filterModel) { var o = []; MODELS.forEach(function (m) { if (filterModel && m !== filterModel) return; STAGES.forEach(function (s) { o = o.concat(factsOf(m, s)); }); }); return o; }

  function drill(list, name, after) {
    if (!list.length) return home();
    var queue = list.slice(), i = 0, got = 0, miss = 0, total = queue.length;
    function bar(sub) {
      var b = h('<div class="bar"><button class="back">‹ Stop</button><div class="title"><b>' + esc(name) + '</b><span class="sub">' + sub + '</span></div></div>');
      b.querySelector('.back').onclick = function () { after ? after() : home(); };
      return b;
    }
    function factScreen() {
      if (i >= queue.length) { finish(); return; }
      var f = queue[i]; clear();
      app.appendChild(bar('fact ' + (Math.min(i, total) + 1) + ' of ' + total + (queue.length > total ? ' · ' + (queue.length - total) + ' to redo' : '')));
      app.appendChild(h('<div class="prog"><i style="width:' + Math.round(100 * Math.min(i, total) / total) + '%"></i></div>'));
      var box = h('<div class="card"><div class="tag">Read this · ' + esc(f.model.name) + '</div><h3>' + esc(f.title) + '</h3></div>');
      if (f.factCode) { var pre = h('<pre class="code"></pre>'); pre.textContent = f.fact; box.appendChild(pre); }
      else { var bd = h('<div class="body"></div>'); bd.innerHTML = md(f.fact); box.appendChild(bd); }
      box.appendChild(h('<div class="tapnote">Read it twice. Then you write it back.</div>'));
      app.appendChild(box);
      var btns = h('<div class="btns"></div>');
      var nx = h('<button class="btn p">Test me ›</button>'); nx.onclick = writeScreen; btns.appendChild(nx);
      app.appendChild(btns);
    }
    function writeScreen() {
      var f = queue[i]; clear();
      app.appendChild(bar('write it back'));
      app.appendChild(h('<div class="prog"><i style="width:' + Math.round(100 * Math.min(i, total) / total) + '%"></i></div>'));
      var box = h('<div class="card"><div class="tag r">Write it down · ' + esc(f.model.name) + '</div><h3>' + esc(f.prompt) + '</h3></div>');
      var ta = h('<textarea class="ans" rows="4" placeholder="Type your answer…" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>');
      box.appendChild(ta); app.appendChild(box);
      var btns = h('<div class="btns"></div>');
      var chk = h('<button class="btn p">Check</button>'); chk.onclick = function () { checkScreen(ta.value); }; btns.appendChild(chk);
      app.appendChild(btns);
      setTimeout(function () { ta.focus(); }, 50);
    }
    function checkScreen(text) {
      var f = queue[i]; clear();
      app.appendChild(bar('check'));
      var terms = f.keywords && f.keywords.length ? f.keywords.map(function (k) { return String(k).toLowerCase(); }) : keyTerms(f.answer);
      var low = ' ' + text.toLowerCase().replace(/\s+/g, ' ') + ' ';
      var hit = terms.filter(function (t) { return low.indexOf(t) >= 0; }), missd = terms.filter(function (t) { return low.indexOf(t) < 0; });
      var box = h('<div class="card"><div class="tag r">' + esc(f.model.name) + '</div><h3>' + esc(f.prompt) + '</h3></div>');
      var mine = h('<div class="mine"><b>You wrote</b><p></p></div>'); mine.querySelector('p').textContent = text.trim() || '(nothing)'; box.appendChild(mine);
      var ans = h('<div class="answer"></div>'); if (f.code) { var pre = h('<pre class="code" style="margin:0"></pre>'); pre.textContent = f.answer; ans.appendChild(pre); } else ans.textContent = f.answer; box.appendChild(ans);
      if (terms.length) {
        var kw = h('<div class="kw"></div>');
        hit.forEach(function (t) { kw.appendChild(h('<span class="hit">✓ ' + esc(t) + '</span>')); });
        missd.forEach(function (t) { kw.appendChild(h('<span class="miss">✗ ' + esc(t) + '</span>')); });
        box.appendChild(kw);
        box.appendChild(h('<div class="note">Key terms: ' + hit.length + ' of ' + terms.length + ' in your answer.</div>'));
      }
      var scored = null;
      box.appendChild(markPanel(f.prompt, f.answer, text, function (sc) { scored = sc; if (sc >= 4) b2.focus(); else b1.focus(); }));
      app.appendChild(box);
      app.appendChild(askBox('Model: ' + f.model.name + '. Question: ' + f.prompt + '. Model answer: ' + f.answer));
      var btns = h('<div class="btns"></div>');
      var b1 = h('<button class="btn bad">Again</button>'), b2 = h('<button class="btn good">Got it</button>');
      function mark(ok) { FP[f.id] = FP[f.id] || { ok: 0, bad: 0 }; FP[f.id][ok ? 'ok' : 'bad']++; FP[f.id].last = ok ? 'ok' : 'bad'; saveFP(); if (ok) got++; else { miss++; queue.push(f); } i++; factScreen(); }
      b1.onclick = function () { mark(false); }; b2.onclick = function () { mark(true); };
      btns.appendChild(b1); btns.appendChild(b2); app.appendChild(btns);
      if (terms.length && hit.length / terms.length >= 0.6) b2.focus(); else b1.focus();
    }
    function finish() {
      clear();
      app.appendChild(h('<div class="bar"><button class="back">‹ Back</button></div>')); app.querySelector('.back').onclick = function () { after ? after() : home(); };
      app.appendChild(h('<div class="done"><div class="big">' + (miss === 0 ? '🎉' : '✍️') + '</div><h2>' + esc(name) + '</h2><p>Written back: ' + total + ' facts.</p><div class="stats"><div class="stat"><b>' + got + '</b><span>got it</span></div><div class="stat"><b>' + miss + '</b><span>again</span></div></div></div>'));
      var b = h('<div class="btns" style="flex-direction:column"></div>');
      var w = allFacts().filter(factWeak);
      if (w.length) { var r = h('<button class="btn p">Redo the ' + w.length + ' I got wrong</button>'); r.onclick = function () { drill(shuffle(w), 'Weak facts'); }; b.appendChild(r); }
      var hm = h('<button class="btn ghost">' + (after ? 'Back' : 'Home') + '</button>'); hm.onclick = function () { after ? after() : home(); }; b.appendChild(hm);
      app.appendChild(b);
    }
    factScreen();
  }

  /* ---------- Claude tutor: same key DataSense stores (localStorage ds_api_key, same origin) ---------- */
  function apiKey() { try { return localStorage.getItem('ds_api_key') || ''; } catch (e) { return ''; } }
  function setApiKey(v) { try { if (v) localStorage.setItem('ds_api_key', v); else localStorage.removeItem('ds_api_key'); } catch (e) {} }
  function callClaude(system, user, schema, cb) {
    var key = apiKey(); if (!key) { cb({ error: 'nokey' }); return; }
    var body = { model: 'claude-haiku-4-5', max_tokens: 600, system: system, messages: [{ role: 'user', content: user }] };
    if (schema) body.output_config = { format: { type: 'json_schema', schema: schema } };
    fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
      .then(function (res) {
        var j = res.j || {};
        if (!res.ok) { cb({ error: (j.error && j.error.message) || ('Request failed (HTTP ' + res.status + ')') }); return; }
        if (j.stop_reason === 'refusal') { cb({ error: 'Claude declined that one.' }); return; }
        var txt = ''; (j.content || []).forEach(function (b) { if (b.type === 'text') txt += b.text; });
        if (schema) { try { cb({ json: JSON.parse(txt) }); } catch (e) { cb({ error: 'Could not read the reply.' }); } }
        else cb({ text: txt.trim() });
      })
      .catch(function () { cb({ error: 'You seem to be offline. Claude needs internet.' }); });
  }
  var TUTOR_SYS = 'You are a patient machine-learning tutor helping an apprenticeship candidate revise for a technical test. Answer in plain English, short sentences, at most 120 words. Give the exact term or formula when there is one. If the question is vague, answer the most likely meaning. No preamble.';
  function keyPanel(el, done) {
    el.innerHTML = '';
    el.appendChild(h('<div class="keybox"><b>Connect Claude</b><p class="note">Paste your Anthropic API key (console.anthropic.com). It is saved only in this browser and shared with DataSense on this site. Questions go straight to Anthropic.</p>' +
      '<input type="password" placeholder="sk-ant-…" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="btns" style="margin-top:8px"><button class="btn p sm">Save key</button></div></div>'));
    el.querySelector('.btn').onclick = function () { var v = el.querySelector('input').value.trim(); if (!v) return; setApiKey(v); done(); };
  }
  // A text box that asks Claude, with the current card as context.
  function askBox(context) {
    var box = h('<div class="panel ask"><h2>Ask Claude</h2><textarea class="ans q" rows="2" placeholder="Ask anything about this… e.g. explain it simpler, give an example, why does it matter?"></textarea>' +
      '<div class="btns" style="margin-top:8px"><button class="btn p sm">Ask</button><button class="btn sm simpler">Explain simpler</button><button class="btn sm example">Give an example</button></div><div class="out" hidden></div></div>');
    var ta = box.querySelector('textarea'), out = box.querySelector('.out');
    function ask(q) {
      if (!apiKey()) { out.hidden = false; keyPanel(out, function () { out.hidden = true; ask(q); }); return; }
      out.hidden = false; out.innerHTML = '<span class="note">Thinking…</span>';
      box.querySelectorAll('.btn').forEach(function (b) { b.disabled = true; });
      callClaude(TUTOR_SYS, 'CONTEXT (what the learner is looking at):\n' + context + '\n\nQUESTION:\n' + q, null, function (res) {
        box.querySelectorAll('.btn').forEach(function (b) { b.disabled = false; });
        if (res.error) { out.innerHTML = ''; if (res.error === 'nokey') keyPanel(out, function () { ask(q); }); else out.innerHTML = '<span class="note" style="color:var(--red)">' + esc(res.error) + '</span>'; return; }
        out.innerHTML = '<div class="reply"></div>'; out.querySelector('.reply').innerHTML = md(res.text);
      });
    }
    box.querySelector('.btn.p').onclick = function () { var q = ta.value.trim(); if (q) ask(q); else ta.focus(); };
    box.querySelector('.simpler').onclick = function () { ask('Explain this more simply, with everyday words.'); };
    box.querySelector('.example').onclick = function () { ask('Give one small concrete example of this, with numbers if possible.'); };
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); box.querySelector('.btn.p').click(); } });
    return box;
  }

  // Shows a /5 score + feedback for a written answer. Auto-marks when a key is saved; otherwise offers to connect.
  function markPanel(prompt, reference, text, onScore) {
    var wrap = h('<div class="markwrap"></div>');
    var outEl = h('<div class="markout"></div>'); wrap.appendChild(outEl);
    function run() {
      outEl.innerHTML = '<span class="note">Claude is marking…</span>';
      markWithClaude(prompt, reference, text, function (res) {
        if (res.error) {
          if (res.error === 'nokey') { connect(); return; }
          outEl.innerHTML = '<span class="note" style="color:var(--red)">' + esc(res.error) + '</span> <button class="btn sm">Try again</button>';
          outEl.querySelector('.btn').onclick = run; return;
        }
        outEl.innerHTML = '<div class="score ' + (res.score >= 4 ? 'hi' : res.score <= 2 ? 'lo' : '') + '"><div><b>' + res.score + '</b><small>out of 5</small></div><p></p></div>';
        outEl.querySelector('p').textContent = res.feedback;
        if (onScore) onScore(res.score);
      });
    }
    function connect() {
      outEl.innerHTML = '<div class="btns"><button class="btn sm">Connect Claude to mark this /5</button></div>';
      outEl.querySelector('.btn').onclick = function () { keyPanel(outEl, run); };
    }
    if (!text.trim()) outEl.innerHTML = '<span class="note">Nothing written, so no mark. Compare with the answer above.</span>';
    else if (apiKey()) run(); else connect();
    return wrap;
  }
  // Marks a written answer against the model answer (score /5 + feedback).
  function markWithClaude(prompt, reference, answer, cb) {
    var sys = 'You mark a learner\'s short written answer for a machine-learning revision test. Grade 0-5 on whether the core facts in the reference are present. 5 = all key facts, 4 = key facts with a small gap, 3 = half, 0-2 = blank, off-topic or wrong. Wording need not match. Feedback: 1-3 short plain-English sentences. First say what was right. Then name exactly what was missing or wrong, if anything. No preamble.';
    var user = 'QUESTION:\n' + prompt + '\n\nREFERENCE ANSWER:\n' + reference + '\n\nLEARNER WROTE:\n' + (answer.trim() || '(blank)');
    callClaude(sys, user, { type: 'object', properties: { score: { type: 'integer' }, feedback: { type: 'string' } }, required: ['score', 'feedback'], additionalProperties: false }, function (res) {
      if (res.error) { cb(res); return; }
      cb({ score: Math.max(0, Math.min(5, Math.round(+res.json.score))), feedback: String(res.json.feedback || '') });
    });
  }

  /* ---------- views ---------- */
  function clear() { app.innerHTML = ''; window.scrollTo(0, 0); }

  function home() {
    clear();
    var total = 0, done = 0; MODELS.forEach(function (m) { STAGES.forEach(function (s) { cards(m, s.id).forEach(function (c) { total++; if (seen(c)) done++; }); }); });
    app.appendChild(h('<div class="bar"><h1>ML Revision</h1><span class="pill">' + done + ' / ' + total + ' cards</span></div>'));
    var np = nextPos();
    if (np) {
      var c = h('<button class="cont"><div><b>' + (done ? 'Continue' : 'Start') + ': ' + esc(np.m.name) + '</b><span>Stage ' + np.s.n + ' · ' + esc(np.s.name) + ' · card ' + (np.i + 1) + ' of ' + cards(np.m, np.s.id).length + '</span></div><span class="chev">›</span></button>');
      c.onclick = function () { stage(np.m, np.s, np.i); };
      app.appendChild(c);
    } else if (total) app.appendChild(h('<div class="panel"><h2>All read</h2><p class="note">Every card is read. Now drill: Test me, and redo the weak ones.</p></div>'));
    var modeP = h('<div class="panel"><h2>How to study</h2><div class="row"><div><div class="lab">Mode</div><div class="help" id="mh"></div></div><div class="seg" id="mode"><button data-v="read">Read</button><button data-v="write">Learn &amp; write</button></div></div></div>');
    function paintMode() { modeP.querySelectorAll('#mode button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === S.mode); }); modeP.querySelector('#mh').textContent = S.mode === 'read' ? 'Read the cards, say recall cards back.' : 'One small fact, then you write it back.'; }
    modeP.querySelectorAll('#mode button').forEach(function (b) { b.onclick = function () { S.mode = b.getAttribute('data-v'); saveS(); home(); }; });
    paintMode(); app.appendChild(modeP);
    var cp = h('<div class="panel claude"><div class="row"><div><div class="lab">Claude marking</div><div class="help"></div></div><button class="btn sm"></button></div><div class="kp" hidden></div></div>');
    function paintKey() { var on = !!apiKey(); cp.querySelector('.help').textContent = on ? 'Connected. Written answers are marked out of 5 with feedback.' : 'Not connected. Add your API key to get marks out of 5.'; cp.querySelector('.btn').textContent = on ? 'Change key' : 'Connect'; }
    cp.querySelector('.btn').onclick = function () { var kp = cp.querySelector('.kp'); kp.hidden = false; keyPanel(kp, function () { kp.hidden = true; paintKey(); }); };
    paintKey(); app.appendChild(cp);
    app.appendChild(askBox('The learner is on the home screen of an ML revision app covering: ' + MODELS.map(function (m) { return m.name; }).join(', ') + '.'));
    var weakN = allRecall().filter(weak).length, weakF = allFacts().filter(factWeak).length;
    var r2 = h('<div class="row2"><button class="btn p">' + (S.mode === 'write' ? 'Write drill (20 facts)' : 'Test me (20 recall)') + '</button><button class="btn"' + ((S.mode === 'write' ? weakF : weakN) ? '' : ' disabled') + '>Weak ones (' + (S.mode === 'write' ? weakF : weakN) + ')</button></div>');
    r2.children[0].onclick = function () { S.mode === 'write' ? drill(shuffle(allFacts()).slice(0, 20), 'Write drill') : testMe(shuffle(allRecall()).slice(0, 20), 'Test me'); };
    r2.children[1].onclick = function () { S.mode === 'write' ? drill(shuffle(allFacts().filter(factWeak)), 'Weak facts') : testMe(shuffle(allRecall().filter(weak)), 'Weak ones'); };
    app.appendChild(r2);

    var list = h('<div class="panel"></div>');
    GROUPS.forEach(function (g) {
      var ms = MODELS.filter(function (m) { return m.group === g; }); if (!ms.length) return;
      list.appendChild(h('<div class="gh">' + esc(g) + '</div>'));
      ms.forEach(function (m) {
        var row = h('<button class="model"><div class="n"><b>' + esc(m.name) + '</b><span>' + esc(m.oneLiner) + '</span></div><div class="stg">' + STAGES.map(function (s) { return '<i class="' + stageState(m, s.id) + '" title="' + s.name + '"></i>'; }).join('') + '</div><span class="chev">›</span></button>');
        row.onclick = function () { model(m); };
        list.appendChild(row);
      });
    });
    app.appendChild(list);
    var f = h('<div class="foot">Stage bars: grey not started · amber in progress · green done. <a href="../">DataSense</a> · <a href="../sklearn/">scikit-learn Trainer</a><br><button class="btn ghost sm">Reset progress</button></div>');
    f.querySelector('button').onclick = function () { if (confirm('Reset all revision progress?')) { P = {}; saveP(); home(); } };
    app.appendChild(f);
  }

  // Model page: pick a stage.
  function model(m) {
    clear();
    var bar = h('<div class="bar"><button class="back">‹ Models</button><div class="title"><b>' + esc(m.name) + '</b><span class="sub">' + esc(m.group) + '</span></div></div>');
    bar.querySelector('.back').onclick = home; app.appendChild(bar);
    app.appendChild(h('<div class="panel"><h2>In one breath</h2><p style="font-size:16px">' + esc(m.oneLiner) + '</p></div>'));
    app.appendChild(askBox('Model: ' + m.name + '. Summary: ' + m.oneLiner));
    var p = h('<div class="panel"><h2>Three stages</h2></div>');
    STAGES.forEach(function (s) {
      var cs = cards(m, s.id), n = cs.filter(seen).length;
      var row = h('<button class="model"><div class="n"><b>Stage ' + s.n + ' · ' + esc(s.name) + '</b><span style="white-space:normal">' + esc(s.long) + ' · ' + n + ' / ' + cs.length + '</span></div><div class="stg"><i class="' + stageState(m, s.id) + '"></i></div><span class="chev">›</span></button>');
      row.onclick = function () { if (S.mode === 'write') { drill(factsOf(m, s), m.name + ' · stage ' + s.n, function () { model(m); }); return; } var first = cs.findIndex(function (c) { return !seen(c); }); stage(m, s, first < 0 ? 0 : first); };
      p.appendChild(row);
    });
    app.appendChild(p);
    app.appendChild(h('<p class="note" style="margin:-6px 0 12px">Mode: <b>' + (S.mode === 'write' ? 'Learn &amp; write' : 'Read') + '</b> (change it on the home screen). ' + (S.mode === 'write' ? 'Tap a stage: one fact at a time, then you write it back.' : 'Tap a stage to read it card by card.') + '</p>'));
    var b = h('<div class="row2"><button class="btn">Cheat sheet</button><button class="btn">' + (S.mode === 'write' ? 'Write drill: all facts' : 'Test me on this') + '</button></div>');
    b.children[0].onclick = function () { sheet(m); };
    b.children[1].onclick = function () { S.mode === 'write' ? drill(shuffle(allFacts(m)), m.name + ' · write drill', function () { model(m); }) : testMe(shuffle(allRecall(m)), m.name + ' recall'); };
    app.appendChild(b);
  }

  // One stage, one card at a time.
  function stage(m, s, start) {
    var cs = cards(m, s.id), i = start || 0, got = 0, miss = 0;
    function show() {
      if (i >= cs.length) { finish(); return; }
      var c = cs[i];
      clear();
      var bar = h('<div class="bar"><button class="back">‹ ' + esc(m.name) + '</button><div class="title"><b>Stage ' + s.n + ' · ' + esc(s.name) + '</b><span class="sub">card ' + (i + 1) + ' of ' + cs.length + '</span></div></div>');
      bar.querySelector('.back').onclick = function () { model(m); }; app.appendChild(bar);
      var tabs = h('<div class="tabs"></div>');
      STAGES.forEach(function (t) { var b = h('<button class="tab' + (t === s ? ' on' : '') + (stageState(m, t.id) === 'd' ? ' done' : '') + '">' + t.n + ' ' + esc(t.name) + '<small>' + cards(m, t.id).length + ' cards</small></button>'); b.onclick = function () { stage(m, t, 0); }; tabs.appendChild(b); });
      app.appendChild(tabs);
      app.appendChild(h('<div class="prog"><i style="width:' + Math.round(100 * i / cs.length) + '%"></i></div>'));
      var box = h('<div class="card"></div>'); app.appendChild(box);
      var btns = h('<div class="btns"></div>'); app.appendChild(btns);
      var prev = h('<button class="btn ghost sm">‹ Back</button>'); prev.disabled = i === 0; prev.onclick = function () { i--; show(); };
      if (c.type === 'info') {
        box.appendChild(h('<div class="tag">' + esc(m.name) + ' · stage ' + s.n + '</div>'));
        box.appendChild(h('<h3>' + esc(c.title) + '</h3>'));
        box.appendChild(infoBody(c));
        markSeen(c);
        var nx = h('<button class="btn p">' + (i + 1 < cs.length ? 'Next ›' : 'Finish stage') + '</button>'); nx.onclick = function () { i++; show(); };
        btns.appendChild(prev); btns.appendChild(nx);
      } else renderCheck(c, box, btns, prev, function (ok) { if (ok) got++; else miss++; }, function () { i++; show(); });
      app.appendChild(askBox('Model: ' + m.name + '. Card: ' + (c.title || c.q) + '. ' + (c.body || c.a || '') + (c.code ? '\nFormula: ' + c.code : '')));
    }
    function finish() {
      clear();
      app.appendChild(h('<div class="bar"><button class="back">‹ ' + esc(m.name) + '</button></div>'));
      app.querySelector('.back').onclick = function () { model(m); };
      app.appendChild(h('<div class="done"><div class="big">' + (miss === 0 ? '🎉' : '📒') + '</div><h2>' + esc(m.name) + ' · stage ' + s.n + ' done</h2><p>Recall and quiz this run:</p><div class="stats"><div class="stat"><b>' + got + '</b><span>right</span></div><div class="stat"><b>' + miss + '</b><span>again</span></div></div></div>'));
      var b = h('<div class="btns" style="flex-direction:column"></div>');
      var si = STAGES.indexOf(s), mi = MODELS.indexOf(m);
      if (si + 1 < STAGES.length) { var n1 = h('<button class="btn p">Stage ' + STAGES[si + 1].n + ': ' + esc(STAGES[si + 1].name) + ' ›</button>'); n1.onclick = function () { stage(m, STAGES[si + 1], 0); }; b.appendChild(n1); }
      else if (MODELS[mi + 1]) { var n2 = h('<button class="btn p">Next model: ' + esc(MODELS[mi + 1].name) + ' ›</button>'); n2.onclick = function () { model(MODELS[mi + 1]); }; b.appendChild(n2); }
      var cs1 = h('<button class="btn">Cheat sheet for ' + esc(m.name) + '</button>'); cs1.onclick = function () { sheet(m); }; b.appendChild(cs1);
      var t1 = h('<button class="btn">Test me on this model</button>'); t1.onclick = function () { testMe(shuffle(allRecall(m)), m.name + ' recall'); }; b.appendChild(t1);
      var hm = h('<button class="btn ghost">Home</button>'); hm.onclick = home; b.appendChild(hm);
      app.appendChild(b);
    }
    show();
  }

  // Recall (say it back, self-marked) or quiz (pick one).
  function renderCheck(c, box, btns, prevBtn, onAnswer, onNext) {
    if (c.type === 'recall') {
      box.appendChild(h('<div class="tag r">Say it back · ' + esc(c.model.name) + '</div>'));
      box.appendChild(h('<h3>' + esc(c.q) + '</h3>'));
      var ta = h('<textarea class="ans" rows="3" placeholder="Write your answer here… (or just say it)" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>');
      box.appendChild(ta);
      box.appendChild(h('<div class="tapnote">Write it, then reveal. Claude marks it out of 5.</div>'));
      if (prevBtn) btns.appendChild(prevBtn);
      var rev = h('<button class="btn p">Reveal answer</button>');
      rev.onclick = function () {
        box.querySelector('.tapnote').remove();
        var text = ta.value; ta.remove();
        if (text.trim()) { var mine = h('<div class="mine"><b>You wrote</b><p></p></div>'); mine.querySelector('p').textContent = text.trim(); box.appendChild(mine); }
        var a = h('<div class="answer"></div>'); a.textContent = c.a; box.appendChild(a);
        if (text.trim()) box.appendChild(markPanel(c.q, c.a, text, function (sc) { var g = btns.querySelector('.good'), bd = btns.querySelector('.bad'); if (sc >= 4 && g) g.focus(); else if (bd) bd.focus(); }));
        if (c.keywords && c.keywords.length) { var kw = h('<div class="kw"></div>'); c.keywords.forEach(function (k) { kw.appendChild(h('<span>' + esc(k) + '</span>')); }); box.appendChild(kw); box.appendChild(h('<div class="note">Did you say every highlighted phrase?</div>')); }
        btns.innerHTML = ''; if (prevBtn) btns.appendChild(prevBtn);
        var b1 = h('<button class="btn bad">Again</button>'), b2 = h('<button class="btn good">Got it</button>');
        b1.onclick = function () { markAns(c, false); onAnswer(false); onNext(); };
        b2.onclick = function () { markAns(c, true); onAnswer(true); onNext(); };
        btns.appendChild(b1); btns.appendChild(b2);
      };
      ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); rev.click(); } });
      btns.appendChild(rev);
      return;
    }
    box.appendChild(h('<div class="tag q">Quick check · ' + esc(c.model.name) + '</div>'));
    box.appendChild(h('<h3>' + esc(c.q) + '</h3>'));
    var wrap = h('<div class="choices"></div>'); box.appendChild(wrap);
    var opts = shuffle(c.choices.map(function (txt, k) { return { txt: txt, ok: k === 0 }; }));
    var answered = false;
    opts.forEach(function (o) {
      var b = h('<button class="choice"></button>'); b.textContent = o.txt;
      b.onclick = function () {
        if (answered) return; answered = true;
        wrap.querySelectorAll('.choice').forEach(function (x, k) { x.classList.add(opts[k].ok ? 'right' : (x === b ? 'wrong' : 'dim')); });
        box.appendChild(h('<div class="why' + (o.ok ? '' : ' bad') + '"><b>' + (o.ok ? 'Right' : 'Not quite') + '</b>' + md(c.why) + '</div>'));
        markAns(c, o.ok); onAnswer(o.ok);
        btns.innerHTML = ''; if (prevBtn) btns.appendChild(prevBtn);
        var nx = h('<button class="btn p">Next ›</button>'); nx.onclick = onNext; btns.appendChild(nx);
      };
      wrap.appendChild(b);
    });
    if (prevBtn) btns.appendChild(prevBtn);
    var skip = h('<button class="btn ghost">Skip</button>'); skip.onclick = onNext; btns.appendChild(skip);
  }

  // Recall drill across a set of cards.
  function testMe(list, name) {
    if (!list.length) return home();
    var i = 0, got = 0, miss = 0;
    function show() {
      if (i >= list.length) { finish(); return; }
      clear();
      var bar = h('<div class="bar"><button class="back">‹ Stop</button><div class="title"><b>' + esc(name) + '</b><span class="sub">' + (i + 1) + ' of ' + list.length + ' · ' + got + ' right</span></div></div>');
      bar.querySelector('.back').onclick = home; app.appendChild(bar);
      app.appendChild(h('<div class="prog"><i style="width:' + Math.round(100 * i / list.length) + '%"></i></div>'));
      var box = h('<div class="card"></div>'); app.appendChild(box);
      var btns = h('<div class="btns"></div>'); app.appendChild(btns);
      renderCheck(list[i], box, btns, null, function (ok) { if (ok) got++; else miss++; }, function () { i++; show(); });
    }
    function finish() {
      clear();
      app.appendChild(h('<div class="bar"><button class="back">‹ Home</button></div>')); app.querySelector('.back').onclick = home;
      var pct = Math.round(100 * got / list.length);
      app.appendChild(h('<div class="done"><div class="big">' + (pct >= 80 ? '🎉' : '📒') + '</div><h2>' + pct + '%</h2><p>' + got + ' right, ' + miss + ' to redo.</p></div>'));
      var b = h('<div class="btns" style="flex-direction:column"></div>');
      var w = allRecall().filter(weak);
      if (w.length) { var r = h('<button class="btn p">Redo the ' + w.length + ' weak ones</button>'); r.onclick = function () { testMe(shuffle(w), 'Weak ones'); }; b.appendChild(r); }
      var a = h('<button class="btn">Another 20</button>'); a.onclick = function () { testMe(shuffle(allRecall()).slice(0, 20), 'Test me'); }; b.appendChild(a);
      var hm = h('<button class="btn ghost">Home</button>'); hm.onclick = home; b.appendChild(hm);
      app.appendChild(b);
    }
    show();
  }

  // Cheat sheet: everything about one model on one page.
  function sheet(m) {
    clear();
    var bar = h('<div class="bar"><button class="back">‹ ' + esc(m.name) + '</button><div class="title"><b>Cheat sheet</b><span class="sub">' + esc(m.name) + '</span></div></div>');
    bar.querySelector('.back').onclick = function () { model(m); }; app.appendChild(bar);
    var p = h('<div class="panel sheet"></div>');
    p.appendChild(h('<p style="color:var(--ink);font-size:16px">' + esc(m.oneLiner) + '</p>'));
    STAGES.forEach(function (s) {
      p.appendChild(h('<div class="sh">Stage ' + s.n + ' · ' + esc(s.name) + '</div>'));
      cards(m, s.id).forEach(function (c) {
        if (c.type === 'info') { p.appendChild(h('<h3>' + esc(c.title) + '</h3>')); var b = infoBody(c); b.className = 'body'; b.style.fontSize = '15px'; b.style.color = 'var(--ink2)'; p.appendChild(b); }
        else if (c.type === 'recall') { var r = h('<div class="rc"><b>' + esc(c.q) + '</b><p></p></div>'); r.querySelector('p').textContent = c.a; p.appendChild(r); }
      });
    });
    app.appendChild(p);
    var b2 = h('<div class="btns"><button class="btn p">Test me on this model</button></div>');
    b2.querySelector('.btn').onclick = function () { testMe(shuffle(allRecall(m)), m.name + ' recall'); };
    app.appendChild(b2);
  }

  home();
})();
