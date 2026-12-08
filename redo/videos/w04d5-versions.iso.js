/* House 3D frames for "Versions, pinning, and a golden set" (w04d5-versions).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The familiar anchor is a database migration: copy, test, switch in config, keep the old one for a rollback. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A one-line fix', break: 'Other cases break', migrate: 'Like a migration', hash: 'A version and a hash', pin: 'Pin it, log it, roll it out',
    golden: 'A golden set', hamel: 'Read the outputs', rate: 'A pass rate', review: 'Review a pull request', fix: 'Keep both goals', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // a teammate -(U)-> the live prompt -(V)-> production; other cases hang off the prompt along U
  var E1 = { mate: G.person(-252, -14), live: G.form(-112, 56), prod: G.app(28, -14), cases: G.table(28, 126, 4, 2) };
  // version 3 -(U)-> version 4 -(V)-> the golden set; version 4 -(U)-> the config switch
  var M = { v3: G.form(-252, -14), v4: G.form(-112, 56), gold: G.table(28, -14, 3, 4), cfg: G.app(28, 126) };
  function migrate(lt, st, o) {
    var a = D.Connect(M.v3, M.v4, {}), b = D.Connect(M.v4, M.gold, {}), c = D.Connect(M.v4, M.cfg, {});
    var ents = D.Form({ x: M.v3.x, y: M.v3.y, title: 'v3', rows: [{ label: 'rules' }, { label: 'unknown rule' }], mat: 'purple', highlight: st === 4 }) +
      fade(D.Form({ x: M.v4.x, y: M.v4.y, title: 'v4', rows: [{ label: 'rules' }, { label: 'the change', mark: 'ok' }], mat: 'yellow', highlight: st === 1 }), o.v4) +
      fade(D.Table({ x: M.gold.x, y: M.gold.y, rows: 3, cols: 4, status: st >= 2 ? ['ok', 'ok', 'ok'] : [null, null, null], highlight: st === 2 }), o.gold) +
      fade(D.App({ x: M.cfg.x, y: M.cfg.y, highlight: st === 3 }), o.cfg);
    var over = name(M.v3, st >= 4 ? 'v3: kept' : 'v3: live', 'file') + fade(name(M.v4, 'v4: a copy, changed', 'file'), o.v4) +
      fade(name(M.gold, 'Golden set', 'file'), o.gold) + fade(name(M.cfg, st >= 3 ? 'Config: active = v4' : 'Config'), o.cfg);
    var pk = (o.v4 >= 1 ? loop(a.pts, lt, o.t1, 99, 1.3, 'msg', false, 'rect') : '') + (o.gold >= 1 ? loop(b.pts, lt, o.t2, 99, 1.3, 'req') : '') + (o.cfg >= 1 ? loop(c.pts, lt, o.t3, 99, 1.3, 'mine') : '');
    return { links: fade(a.svg, o.v4) + fade(b.svg, o.gold) + fade(c.svg, o.cfg), ents: ents, packets: pk, over: over };
  }
  // your app -(U)-> the log
  var Hs = { app: G.app(-252, -14), log: G.ledger(-112, 56) };
  // the prompt -(U)-> a pinned model -(V)-> a canary slice; effort -(V)-> the model
  var Pn = { pr: G.form(-252, -14), llm: G.model(-112, 56), can: G.trays(28, -14), eff: G.gauge(-252, 126) };
  // the golden inputs -(U)-> the model -(V)-> the results
  var Gs = { gold: G.docs(-252, -14), llm: G.model(-112, 56), res: G.table(28, -14, 3, 4) };
  // the outputs -(U)-> a reader -(V)-> pass or fail
  var Hm = { outs: G.ledger(-252, -14), you: G.person(-112, 56), pf: G.table(28, -14, 4, 2) };
  // the cases -(U)-> code checks -(V)-> 36 runs
  var Rt = { cases: G.docs(-252, -14), app: G.app(-112, 56), runs: G.table(28, -14, 6, 6) };
  // the diff -(U)-> the model -(V)-> the golden set results
  var Rv = { diff: G.form(-252, -14), llm: G.model(-112, 56), res: G.table(28, -14, 3, 4) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, edit = lt >= f(0, .5);
      var a = D.Connect(E1.mate, E1.live, {}), b = D.Connect(E1.live, E1.prod, {});
      var ents = D.Person({ x: E1.mate.x, y: E1.mate.y, role: 'engineer', face: 'right', highlight: edit && lt < L[1] }) +
        D.Form({ x: E1.live.x, y: E1.live.y, title: 'Live', rows: [{ label: 'rules' }, { label: edit ? 'one line, edited' : 'a rule', mark: edit ? 'ok' : undefined }], mat: 'purple', highlight: edit }) +
        D.App({ x: E1.prod.x, y: E1.prod.y });
      var over = name(E1.mate, 'A teammate', 'user') + name(E1.live, 'The live prompt', 'file') + name(E1.prod, 'Production');
      over += pill(COL(0).x, COL(0).y, 'one bad answer', 'danger', inA(lt, f(0, .2)));
      over += pill(COL(1).x, COL(1).y, 'edit the live prompt', 'sand', inA(lt, f(0, .6)));
      over += pill(COL(3).x, COL(3).y, 'the bad answer: gone', 'mint', inA(lt, L[1] + .2), 'check');
      over += rail('Is the job done? Pause, and make a guess.', 'violet', inA(lt, f(1, .45)));
      var pk = (edit ? ride(a.pts, lt, f(0, .45), 1.2, 'req') : '') + loop(b.pts, lt, .6, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    break: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cs = inA(lt, f(0, .2));
      var a = D.Connect(E1.mate, E1.live, {}), b = D.Connect(E1.live, E1.prod, {}), c = D.Connect(E1.live, E1.cases, {});
      var st = [lt >= f(0, .35) ? 'ok' : null, lt >= f(0, .45) ? 'bad' : null, lt >= f(0, .55) ? 'ok' : null, lt >= f(0, .65) ? 'bad' : null];
      var ents = D.Person({ x: E1.mate.x, y: E1.mate.y, role: 'engineer', face: 'right' }) +
        D.Form({ x: E1.live.x, y: E1.live.y, title: 'Live', rows: [{ label: 'rules' }, { label: 'version ?', mark: 'bad' }], mat: 'purple', highlight: lt >= f(0, .7) && lt < L[1] }) +
        D.App({ x: E1.prod.x, y: E1.prod.y }) + fade(D.Table({ x: E1.cases.x, y: E1.cases.y, rows: 4, cols: 2, status: st, highlight: lt < f(0, .7) }), cs);
      var over = name(E1.mate, 'A teammate', 'user') + name(E1.live, 'Which version?', 'file') + name(E1.prod, 'Production') + fade(name(E1.cases, 'Other cases', 'file'), cs);
      over += pill(COL(0).x, COL(0).y, 'other cases break', 'danger', inA(lt, f(0, .35)));
      over += pill(COL(1).x, COL(1).y, 'nobody can tell which version', 'danger', inA(lt, f(0, .7)));
      over += rail('Never edit a live prompt', 'ink', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'a new version', 'mint', inA(lt, f(1, .45)), 'check');
      over += pill(COL(4).x, COL(4).y, 'test it', 'mint', inA(lt, f(1, .6)), 'check');
      over += pill(COL(5).x, COL(5).y, 'then switch in config', 'mint', inA(lt, f(1, .8)), 'check');
      var pk = loop(b.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (cs >= 1 ? loop(c.pts, lt, f(0, .3), 99, 1.3, 'poison') : '');
      return { links: a.svg + b.svg + fade(c.svg, cs), ents: ents, packets: pk, over: over };
    },

    migrate: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var st = lt < L[1] ? 0 : lt < f(1, .5) ? 1 : lt < L[2] ? 2 : lt < f(2, .5) ? 3 : 4;
      var m = migrate(lt, st, { v4: inA(lt, L[1]), gold: inA(lt, f(1, .5)), cfg: inA(lt, L[2]), t1: L[1] + .3, t2: f(1, .55), t3: L[2] + .3 });
      var over = m.over + pill(COL(0).x, COL(0).y, 'like a database migration', 'violet', inA(lt, f(0, .5)), 'file');
      over += pill(COL(2).x, COL(2).y, '1. copy, change the copy', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, '2. run the golden set', 'plain', inA(lt, f(1, .55)));
      over += pill(COL(4).x, COL(4).y, '3. switch in config', 'plain', inA(lt, L[2] + .2));
      over += pill(COL(5).x, COL(5).y, '4. keep the old version', 'mint', inA(lt, f(2, .55)), 'check');
      over += pill(COL(6).x, COL(6).y, 'rollback: one config change', 'mint', inA(lt, f(2, .8)), 'check');
      return { links: m.links, ents: m.ents, packets: m.packets, over: over };
    },

    hash: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, odd = lt >= f(1, .5);
      var a = D.Connect(Hs.app, Hs.log, {});
      var ents = D.App({ x: Hs.app.x, y: Hs.app.y }) + D.Ledger({ x: Hs.log.x, y: Hs.log.y, rows: 8, highlight: odd });
      var over = name(Hs.app, 'Every call') + name(Hs.log, 'The log', 'file');
      over += pill(COL(0).x, COL(0).y, 'see it, and trust it', 'plain', inA(lt, f(0, .3)));
      over += pill(COL(1).x, COL(1).y, 'log: version + short hash', 'mint', inA(lt, f(0, .7)), 'check');
      over += pill(COL(3).x, COL(3).y, 'v3 · 6db41d02', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'v3 · a1c9e7f0', 'danger', inA(lt, f(1, .5)));
      over += pill(COL(5).x, COL(5).y, 'same version, new hash: edited', 'danger', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1, 'mine');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    pin: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, eff = inA(lt, L[1]), can = inA(lt, f(2, .5));
      var a = D.Connect(Pn.pr, Pn.llm, {}), e = D.Connect(Pn.eff, Pn.llm, {}), c = D.Connect(Pn.llm, Pn.can, {});
      var ents = D.Form({ x: Pn.pr.x, y: Pn.pr.y, title: 'v4', rows: [{ label: 'model: pinned' }, { label: 'effort: low' }], mat: 'yellow', highlight: lt >= L[2] && lt < f(2, .5) }) +
        D.Model({ x: Pn.llm.x, y: Pn.llm.y, glow: true, highlight: lt < L[1] }) + fade(D.Gauge({ x: Pn.eff.x, y: Pn.eff.y, value: .3, highlight: lt >= L[1] && lt < L[2] }), eff) +
        fade(D.Trays({ x: Pn.can.x, y: Pn.can.y, bins: [{ n: 1, hit: true }, { n: 6 }], mat: 'green', highlight: can >= 1 }), can);
      var over = name(Pn.pr, 'The prompt, v4', 'file') + name(Pn.llm, 'A pinned snapshot') + fade(name(Pn.eff, 'Effort, kept with it'), eff) + fade(name(Pn.can, 'A slice of traffic'), can);
      over += pill(COL(0).x, COL(0).y, 'OpenAI: pin model snapshots', 'plain', inA(lt, f(0, .35)), 'file');
      over += pill(COL(1).x, COL(1).y, 'Quarkus: not universal', 'plain', inA(lt, f(0, .75)), 'file');
      over += pill(COL(3).x, COL(3).y, 'effort change: cache breaks', 'danger', inA(lt, f(1, .55)));
      over += pill(COL(5).x, COL(5).y, 'changelog: reason, pass rate', 'sand', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, 'a canary first', 'mint', inA(lt, f(2, .6)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (can >= 1 ? loop(c.pts, lt, f(2, .55), 99, 1.3, 'req') : '');
      return { links: a.svg + fade(e.svg, eff) + fade(c.svg, can), ents: ents, packets: pk, over: over };
    },

    golden: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, run = lt >= L[1];
      var a = D.Connect(Gs.gold, Gs.llm, {}), b = D.Connect(Gs.llm, Gs.res, {});
      var ents = D.Docs({ x: Gs.gold.x, y: Gs.gold.y, count: 6, highlight: lt < L[1] }) + D.Model({ x: Gs.llm.x, y: Gs.llm.y, glow: true }) +
        D.Table({ x: Gs.res.x, y: Gs.res.y, rows: 3, cols: 4, status: run ? ['ok', 'ok', lt >= f(1, .4) ? 'ok' : null] : [null, null, null], highlight: run });
      var over = name(Gs.gold, 'Golden set', 'file') + name(Gs.llm, 'The model') + name(Gs.res, 'Expected?', 'file');
      over += pill(COL(0).x, COL(0).y, 'saved inputs', 'plain', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y, 'expected outputs', 'plain', inA(lt, f(0, .75)));
      over += pill(COL(3).x, COL(3).y, 'every prompt change', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(4).x, COL(4).y, 'every model change', 'mint', inA(lt, f(1, .35)), 'check');
      over += rail('A regression suite for behavior', 'violet', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.1, 'msg', false, 'rect') + (run ? loop(b.pts, lt, L[1], 99, 1.1, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    hamel: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bin = inA(lt, f(1, .5));
      var a = D.Connect(Hm.outs, Hm.you, {}), b = D.Connect(Hm.you, Hm.pf, {});
      var ents = D.Ledger({ x: Hm.outs.x, y: Hm.outs.y, rows: 10, highlight: lt < L[1] }) + D.Person({ x: Hm.you.x, y: Hm.you.y, role: 'engineer', face: 'right', highlight: lt >= L[1] && lt < f(1, .5) }) +
        fade(D.Table({ x: Hm.pf.x, y: Hm.pf.y, rows: 4, cols: 2, status: ['ok', 'bad', 'ok', 'ok'], highlight: bin >= 1 }), bin);
      var over = name(Hm.outs, 'Real outputs', 'file') + name(Hm.you, 'You, by hand', 'user') + fade(name(Hm.pf, 'Pass or fail', 'file'), bin);
      over += pill(COL(0).x, COL(0).y, 'Hamel Husain: evals FAQ', 'plain', inA(lt, f(0, .25)), 'file');
      over += pill(COL(1).x, COL(1).y, 'error analysis first', 'mint', inA(lt, f(0, .55)), 'check');
      over += pill(COL(2).x, COL(2).y, 'read real outputs', 'mint', inA(lt, f(0, .8)), 'check');
      over += pill(COL(4).x, COL(4).y, 'review 20 to 50 by hand', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y, 'binary: pass or fail', 'mint', inA(lt, f(1, .5)), 'check');
      over += pill(COL(6).x, COL(6).y, 'generic scores mislead', 'danger', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (bin >= 1 ? loop(b.pts, lt, f(1, .55), 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, bin), ents: ents, packets: pk, over: over };
    },

    rate: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, runs = inA(lt, L[1]);
      var a = D.Connect(Rt.cases, Rt.app, {}), b = D.Connect(Rt.app, Rt.runs, {});
      var st = lt >= L[2] ? ['ok', 'ok', 'ok', 'bad', 'ok', 'ok'] : ['ok', 'ok', 'ok', null, null, null];
      var ents = D.Docs({ x: Rt.cases.x, y: Rt.cases.y, count: 6 }) + D.App({ x: Rt.app.x, y: Rt.app.y, highlight: lt < L[1] }) +
        fade(D.Table({ x: Rt.runs.x, y: Rt.runs.y, rows: 6, cols: 6, status: st, highlight: lt >= L[2] }), runs);
      var over = name(Rt.cases, '12 cases', 'file') + name(Rt.app, 'Code checks') + fade(name(Rt.runs, '3 runs each', 'file'), runs);
      over += pill(COL(0).x, COL(0).y, 'valid JSON, allowed labels', 'mint', inA(lt, f(0, .5)), 'check');
      over += pill(COL(2).x, COL(2).y, 'outputs vary, even at 0', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'run each case a few times', 'mint', inA(lt, f(1, .7)), 'check');
      over += pill(COL(5).x, COL(5).y, '12 x 3 = 36 runs', 'plain', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, '33 pass: about 92%', 'mint', inA(lt, f(2, .6)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.1, 'msg', false, 'rect') + (runs >= 1 ? loop(b.pts, lt, L[1] + .3, 99, 1, 'mine') : '');
      return { links: a.svg + fade(b.svg, runs), ents: ents, packets: pk, over: over };
    },

    review: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, run = lt >= L[2], v4 = lt >= f(2, .4);
      var a = D.Connect(Rv.diff, Rv.llm, {}), b = D.Connect(Rv.llm, Rv.res, {});
      var ents = D.Form({ x: Rv.diff.x, y: Rv.diff.y, title: 'v4 diff', rows: [{ label: '+ be concise' }, { label: '- unknown rule', mark: 'bad' }], mat: 'yellow', highlight: lt >= L[1] && lt < L[2] }) +
        D.Model({ x: Rv.llm.x, y: Rv.llm.y, glow: true }) +
        fade(D.Table({ x: Rv.res.x, y: Rv.res.y, rows: 3, cols: 4, status: v4 ? ['ok', 'ok', 'bad'] : ['ok', 'ok', 'ok'], hl: v4 ? 2 : -1, highlight: run }), inA(lt, L[2]));
      var over = name(Rv.diff, 'Pull request: v4', 'file') + name(Rv.llm, 'The model') + fade(name(Rv.res, v4 ? 'v4: 8 of 12' : 'v3: 12 of 12', 'file', v4 ? 'danger' : 'plain'), inA(lt, L[2]));
      over += pill(COL(0).x, COL(0).y, 'adds: be concise', 'plain', inA(lt, f(0, .55)));
      over += pill(COL(1).x, COL(1).y, 'deletes: the unknown rule', 'danger', inA(lt, f(0, .8)));
      over += pill(COL(3).x, COL(3).y, 'read the removed lines', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'no amount: no instruction', 'sand', inA(lt, f(1, .6)));
      over += pill(COL(6).x, COL(6).y, 'every failure: $0.00', 'danger', inA(lt, f(2, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (run ? loop(b.pts, lt, L[2] + .2, 99, 1.1, 'mine') : '');
      return { links: a.svg + fade(b.svg, inA(lt, L[2])), ents: ents, packets: pk, over: over };
    },

    fix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, pass = lt >= L[1];
      var a = D.Connect(Rv.diff, Rv.llm, {}), b = D.Connect(Rv.llm, Rv.res, {});
      var ents = D.Form({ x: Rv.diff.x, y: Rv.diff.y, title: 'v4, revised', rows: [{ label: 'unknown rule', mark: 'ok' }, { label: 'issue < 10 words', mark: lt >= f(0, .45) ? 'ok' : undefined }], mat: 'yellow', highlight: !pass }) +
        D.Model({ x: Rv.llm.x, y: Rv.llm.y, glow: true }) + D.Table({ x: Rv.res.x, y: Rv.res.y, rows: 3, cols: 4, status: pass ? ['ok', 'ok', 'ok'] : [null, null, null], highlight: pass });
      var over = name(Rv.diff, 'Both goals kept', 'file') + name(Rv.llm, 'The model') + name(Rv.res, pass ? '12 of 12' : 'Golden set', 'file', pass ? 'mint' : 'plain');
      over += pill(COL(0).x, COL(0).y, 'restore the unknown rule', 'mint', inA(lt, f(0, .2)), 'check');
      over += pill(COL(1).x, COL(1).y, 'an exact rule, with a reason', 'mint', inA(lt, f(0, .5)), 'check');
      over += pill(COL(2).x, COL(2).y, 'pager screens are small', 'plain', inA(lt, f(0, .85)));
      over += pill(COL(4).x, COL(4).y, 'shorter summaries', 'mint', inA(lt, f(1, .35)), 'check');
      over += pill(COL(5).x, COL(5).y, 'v3: one config change away', 'plain', inA(lt, f(1, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (pass ? loop(b.pts, lt, L[1], 99, 1.1, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var m = migrate(lt, lt < L[1] ? 2 : 4, { v4: 1, gold: 1, cfg: 1, t1: .3, t2: .8, t3: 1.3 });
      var over = m.over + rail('Done only when the golden set passes', 'mint', inA(lt, f(0, .55)));
      over += pill(COL(2).x, COL(2).y, 'a new version', 'violet', inA(lt, L[1] + .1));
      over += pill(COL(3).x, COL(3).y, 'a golden set', 'violet', inA(lt, f(1, .3)), 'check');
      over += pill(COL(4).x, COL(4).y, 'a config switch', 'violet', inA(lt, f(1, .5)));
      over += pill(COL(5).x, COL(5).y, 'a log line on every call', 'violet', inA(lt, f(1, .75)));
      over += rail('Next: why models make things up', 'violet', inA(lt, L[2] + .2), 1);
      return { links: m.links, ents: m.ents, packets: m.packets, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
