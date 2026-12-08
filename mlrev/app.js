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
    var weakN = allRecall().filter(weak).length;
    var r2 = h('<div class="row2"><button class="btn p">Test me (20 recall)</button><button class="btn"' + (weakN ? '' : ' disabled') + '>Weak ones (' + weakN + ')</button></div>');
    r2.children[0].onclick = function () { testMe(shuffle(allRecall()).slice(0, 20), 'Test me'); };
    r2.children[1].onclick = function () { testMe(shuffle(allRecall().filter(weak)), 'Weak ones'); };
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
    var p = h('<div class="panel"><h2>Three stages</h2></div>');
    STAGES.forEach(function (s) {
      var cs = cards(m, s.id), n = cs.filter(seen).length;
      var row = h('<button class="model"><div class="n"><b>Stage ' + s.n + ' · ' + esc(s.name) + '</b><span style="white-space:normal">' + esc(s.long) + ' · ' + n + ' / ' + cs.length + '</span></div><div class="stg"><i class="' + stageState(m, s.id) + '"></i></div><span class="chev">›</span></button>');
      row.onclick = function () { var first = cs.findIndex(function (c) { return !seen(c); }); stage(m, s, first < 0 ? 0 : first); };
      p.appendChild(row);
    });
    app.appendChild(p);
    var b = h('<div class="row2"><button class="btn">Cheat sheet</button><button class="btn">Test me on this</button></div>');
    b.children[0].onclick = function () { sheet(m); };
    b.children[1].onclick = function () { testMe(shuffle(allRecall(m)), m.name + ' recall'); };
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
      box.appendChild(h('<div class="tapnote">Say or write your answer, then reveal.</div>'));
      if (prevBtn) btns.appendChild(prevBtn);
      var rev = h('<button class="btn p">Reveal answer</button>');
      rev.onclick = function () {
        box.querySelector('.tapnote').remove();
        var a = h('<div class="answer"></div>'); a.textContent = c.a; box.appendChild(a);
        if (c.keywords && c.keywords.length) { var kw = h('<div class="kw"></div>'); c.keywords.forEach(function (k) { kw.appendChild(h('<span>' + esc(k) + '</span>')); }); box.appendChild(kw); box.appendChild(h('<div class="note">Did you say every highlighted phrase?</div>')); }
        btns.innerHTML = ''; if (prevBtn) btns.appendChild(prevBtn);
        var b1 = h('<button class="btn bad">Again</button>'), b2 = h('<button class="btn good">Got it</button>');
        b1.onclick = function () { markAns(c, false); onAnswer(false); onNext(); };
        b2.onclick = function () { markAns(c, true); onAnswer(true); onNext(); };
        btns.appendChild(b1); btns.appendChild(b2);
      };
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
