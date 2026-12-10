/* House 3D frames for "From experiment to service" (w04d7-service).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a sorting room at a post office: a fixed set of bins, and a desk where a person reads what the machine cannot. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The live queue, on Monday', schema: 'Let the API enforce the labels', effort: 'Low effort on Claude', sort: 'A sorting room', human: 'Retry, then a human',
    hier: 'Country first, then city', grow: 'A bigger test set', real: 'A real example', moral: 'The moral' };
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
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  var BINS = function (hit) { return [{ n: 2 }, { n: 1, hit: hit === 1 }, { n: 3 }, { n: 1 }, { n: 2, hit: hit === 4 }, { n: 1 }]; };

  // twenty tickets -(U)-> the classifier -(V)-> the support team
  var Sv = { tk: G.docs(-252, -14), llm: G.model(-112, 56), team: G.person(28, -14) };
  // a ticket -(U)-> the model -(V)-> the reply; the schema -(V)-> the model
  var Sh = { tk: G.docs(-252, -14), llm: G.model(-112, 56), out: G.form(28, -14), sch: G.form(-252, 126) };
  // your code -(U)-> Haiku; the shared helper, cut; the effort gauge beside it
  var Ef = { app: G.app(-252, -14), llm: G.model(-112, 56), g: G.gauge(28, -14), help: G.form(-252, 126) };
  // letters -(U)-> the machine -(V)-> the bins; the machine -(U)-> the desk
  var Po = { mail: G.docs(-252, -14), mach: G.app(-112, 56), bins: G.trays(28, -14), desk: G.person(28, 126) };
  function sorting(lt, o) {
    var a = D.Connect(Po.mail, Po.mach, {}), b = D.Connect(Po.mach, Po.bins, {}), c = D.Connect(Po.mach, Po.desk, {}), d = o.desk;
    var ents = D.Docs({ x: Po.mail.x, y: Po.mail.y, count: o.count }) + D.App({ x: Po.mach.x, y: Po.mach.y, highlight: o.hiMach }) +
      D.Trays({ x: Po.bins.x, y: Po.bins.y, bins: BINS(o.hit), highlight: o.hiBins }) + fade(D.Person({ x: Po.desk.x, y: Po.desk.y, role: o.role || 'staff', face: 'left', highlight: d >= 1 && o.hiDesk }), d);
    var over = name(Po.mail, o.names[0], 'file') + name(Po.mach, o.names[1]) + name(Po.bins, o.names[2]) + fade(name(Po.desk, o.names[3], 'user'), d);
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine') + (d >= 1 ? loop(c.pts, lt, o.dT, 99, 1.3, 'poison') : '');
    return { links: a.svg + b.svg + fade(c.svg, d), ents: ents, packets: pk, over: over };
  }
  // a broad classifier -(V)-> the payments group -(U)-> its bins; the broad classifier -(U)-> the account group -(U)-> its bins
  var Hi = { broad: G.model(-252, -14), gA: G.model(-112, -84), bA: G.trays(28, -14), gB: G.model(-112, 56), bB: G.trays(28, 126) };
  // a bigger test set -(U)-> the classifier -(V)-> accuracy per category
  var Gw = { set: G.docs(-252, -14), llm: G.model(-112, 56), tab: G.table(28, -14, 7, 3) };
  // a new ticket -(U)-> the classifier -(V)-> a valid combination; solved tickets -(V)-> the classifier
  var Rl = { tk: G.docs(-252, -14), llm: G.model(-112, 56), out: G.form(28, -14), db: { x: -252, y: 126, a: 34, t: 30 } };
  // the full service: tickets -(U)-> the classifier -(V)-> your code; the schema -(V)-> the classifier; your code -(-U)-> a human
  var Mo = { tk: G.docs(-252, -14), llm: G.model(-112, 56), app: G.app(28, -14), sch: G.form(-252, 126), human: G.person(-112, -84) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tm = inA(lt, f(0, .5));
      var a = D.Connect(Sv.tk, Sv.llm, {}), b = D.Connect(Sv.llm, Sv.team, { variant: 'dashed' });
      var ents = D.Docs({ x: Sv.tk.x, y: Sv.tk.y, count: 20 }) + D.Model({ x: Sv.llm.x, y: Sv.llm.y, glow: true, highlight: lt < f(0, .5) }) +
        fade(D.Person({ x: Sv.team.x, y: Sv.team.y, role: 'agent', face: 'left', highlight: lt >= L[1] }), tm);
      var over = name(Sv.tk, 'Twenty tickets', 'file', 'plain', -14) + name(Sv.llm, 'The classifier') + fade(name(Sv.team, 'The live queue', 'user'), tm);
      over += pill(COL(0).x, COL(0).y, '20 tickets: scores well', 'mint', inA(lt, f(0, .25)), 'check');
      over += pill(COL(1).x, COL(1).y, 'the live queue, on Monday?', 'sand', inA(lt, f(0, .6)));
      over += rail('Which pieces does it still need? Pause, and make a guess.', 'violet', inA(lt, L[1] + .2));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + fade(b.svg, tm), ents: ents, packets: pk, over: over };
    },

    schema: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ol = lt >= L[1], wrong = lt >= f(2, .55);
      var a = D.Connect(Sh.tk, Sh.llm, {}), s = D.Connect(Sh.sch, Sh.llm, {}), b = D.Connect(Sh.llm, Sh.out, {});
      var ents = D.Docs({ x: Sh.tk.x, y: Sh.tk.y, count: 1 }) + D.Model({ x: Sh.llm.x, y: Sh.llm.y, glow: true, highlight: ol && lt < L[2] }) +
        D.Form({ x: Sh.sch.x, y: Sh.sch.y, title: 'Schema', rows: [{ label: '7 categories', mark: 'ok' }, { label: '3 priorities', mark: 'ok' }], mat: 'orange', highlight: lt < L[1] }) +
        D.Form({ x: Sh.out.x, y: Sh.out.y, title: 'Reply', rows: [{ label: 'shape: fits', mark: 'ok' }, { label: 'label: allowed', mark: wrong ? 'bad' : 'ok' }], mat: 'purple', highlight: lt >= L[2] });
      var over = name(Sh.tk, 'A ticket', 'file') + name(Sh.llm, ol ? 'Ollama' : 'The model') + name(Sh.sch, 'The allowed labels', 'file') + name(Sh.out, wrong ? 'Allowed, still wrong' : 'Fits the schema', 'file', wrong ? 'danger' : 'mint');
      over += pill(COL(0).x, COL(0).y, 'the API enforces the labels', 'mint', inA(lt, f(0, .3)), 'check');
      over += pill(COL(1).x, COL(1).y, 'a schema: the allowed labels', 'violet', inA(lt, f(0, .65)));
      over += pill(COL(3).x, COL(3).y, 'Ollama: response format', 'plain', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'into its chat format field', 'plain', inA(lt, f(1, .7)));
      over += pill(COL(6).x, COL(6).y, 'the shape: guaranteed', 'mint', inA(lt, L[2] + .2), 'check');
      over += pill(COL(7).x, COL(7).y, 'the label: can still be wrong', 'danger', inA(lt, f(2, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(s.pts, lt, .7, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1.3, 99, 1.3, wrong ? 'poison' : 'mine');
      return { links: a.svg + s.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    effort: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, hp = inA(lt, L[1]);
      var a = D.Connect(Ef.app, Ef.llm, {}), c = D.Connect(Ef.help, Ef.llm, { variant: 'cut' });
      var ents = D.App({ x: Ef.app.x, y: Ef.app.y, highlight: lt >= f(1, .5) }) + D.Model({ x: Ef.llm.x, y: Ef.llm.y, glow: true, highlight: lt < L[1] }) +
        D.Gauge({ x: Ef.g.x, y: Ef.g.y, value: .18 }) + fade(D.Form({ x: Ef.help.x, y: Ef.help.y, title: 'Helper', rows: [{ label: 'defaults' }], mat: 'blue' }), hp);
      var over = name(Ef.app, lt >= f(1, .5) ? 'Your code, via the SDK' : 'Your code', null, 'plain', -14) + name(Ef.llm, 'Haiku 5.5') + name(Ef.g, 'Effort: low') + fade(name(Ef.help, 'Shared helper', 'file'), hp);
      over += pill(COL(0).x, COL(0).y, 'Anthropic: Haiku 5.5', 'plain', inA(lt, f(0, .3)), 'file');
      over += pill(COL(1).x, COL(1).y, 'low effort: short thinking', 'mint', inA(lt, f(0, .75)), 'check');
      over += pill(COL(3).x, COL(3).y, 'shared helper: defaults', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'call the SDK to set effort', 'mint', inA(lt, f(1, .55)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req');
      return { links: a.svg + fade(c.svg, hp), ents: ents, packets: pk, over: over };
    },

    sort: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var g = sorting(lt, { count: 6, hit: 4, names: ['Letters', 'Sorting machine', 'A fixed set of bins', 'A desk, a person'], desk: inA(lt, f(1, .6)), dT: f(1, .65),
        hiMach: lt < L[1], hiBins: lt >= f(1, .1) && lt < f(1, .55), hiDesk: lt >= f(1, .6) && lt < L[2] });
      var over = g.over + pill(COL(0).x, COL(0).y, 'one bin from a fixed set', 'sand', inA(lt, f(1, .15)));
      over += pill(COL(1).x, COL(1).y, 'never a new bin', 'sand', inA(lt, f(1, .35)));
      over += pill(COL(2).x, COL(2).y, 'unreadable: a person reads it', 'mint', inA(lt, f(1, .65)), 'check');
      over += rail('Map it, part by part', 'violet', inA(lt, L[2]));
      over += pill(COL(4).x, COL(4).y, 'the machine = the classifier', 'violet', inA(lt, f(2, .15)));
      over += pill(COL(5).x, COL(5).y, 'the bins = the label set', 'violet', inA(lt, f(2, .45)));
      over += pill(COL(6).x, COL(6).y, 'the desk = the human queue', 'violet', inA(lt, f(2, .75)));
      return { links: g.links, ents: g.ents, packets: g.packets, over: over };
    },

    human: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tp = lt >= L[1];
      var g = sorting(lt, { count: 20, hit: 1, role: 'agent', names: ['Tickets', tp ? 'Temporal activity' : 'Your code', 'Team queues', 'Human queue'], desk: 1, dT: f(0, .5),
        hiMach: tp && lt < f(1, .55), hiDesk: lt >= f(0, .45) && lt < L[1] || lt >= f(1, .6) });
      var over = g.over + pill(COL(0).x, COL(0).y, 'retry once on bad output', 'sand', inA(lt, f(0, .2)));
      over += pill(COL(1).x, COL(1).y, 'then a human queue', 'mint', inA(lt, f(0, .45)), 'check');
      over += pill(COL(2).x, COL(2).y, 'and every general ticket', 'sand', inA(lt, f(0, .75)));
      over += pill(COL(4).x, COL(4).y, 'Temporal: retry on timeouts', 'plain', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y, 'no parse: a human, not a guess', 'mint', inA(lt, f(1, .6)), 'check');
      return { links: g.links, ents: g.ents, packets: g.packets, over: over };
    },

    hier: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= L[1];
      var a = D.Connect(Hi.broad, Hi.gA, {}), b = D.Connect(Hi.gA, Hi.bA, {}), c = D.Connect(Hi.broad, Hi.gB, {}), d = D.Connect(Hi.gB, Hi.bB, {});
      var ents = D.Model({ x: Hi.broad.x, y: Hi.broad.y, glow: true, highlight: lt < f(0, .55) }) + D.Model({ x: Hi.gA.x, y: Hi.gA.y, glow: true }) + D.Model({ x: Hi.gB.x, y: Hi.gB.y, glow: true }) +
        D.Trays({ x: Hi.bA.x, y: Hi.bA.y, bins: BINS(two ? 4 : 1), highlight: two }) + D.Trays({ x: Hi.bB.x, y: Hi.bB.y, bins: BINS(two ? 1 : -1), highlight: two });
      var over = name(Hi.broad, 'Broad group first', null, 'plain', -14) + name(Hi.gA, 'Payments') + name(Hi.gB, 'Account') + name(Hi.bA, 'Payment labels') + name(Hi.bB, 'Account labels');
      over += pill(COL(0).x, COL(0).y, 'country first, then city', 'plain', inA(lt, f(0, .25)));
      over += pill(COL(1).x, COL(1).y, '20 or more: a broad group', 'violet', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'then a second classifier', 'violet', inA(lt, f(0, .85)));
      over += pill(COL(4).x, COL(4).y, 'an address is exact', 'plain', inA(lt, L[1] + .4));
      over += pill(COL(5).x, COL(5).y, 'a ticket can fit two bins', 'danger', inA(lt, f(1, .4)));
      over += pill(COL(6).x, COL(6).y, 'tie-break: fraud wins', 'mint', inA(lt, f(1, .75)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine') + (two ? loop(c.pts, lt, L[1] + .3, 99, 1.3, 'poison') : '');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    grow: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, per = lt >= L[1];
      var a = D.Connect(Gw.set, Gw.llm, {}), b = D.Connect(Gw.llm, Gw.tab, {});
      var ents = D.Docs({ x: Gw.set.x, y: Gw.set.y, count: '100s', highlight: lt < L[1] }) + D.Model({ x: Gw.llm.x, y: Gw.llm.y, glow: true }) +
        D.Table({ x: Gw.tab.x, y: Gw.tab.y, rows: 7, cols: 3, status: per ? ['ok', 'ok', 'ok', 'bad', 'ok', 'ok', 'ok'] : [], hl: per && lt >= f(1, .5) ? [3] : [], highlight: per });
      var over = name(Gw.set, 'A few hundred', 'file', 'plain', -28) + name(Gw.llm, 'The classifier') + name(Gw.tab, per ? 'Accuracy per category' : 'Accuracy', 'file');
      over += pill(COL(0).x, COL(0).y, 'a few hundred tickets', 'mint', inA(lt, f(0, .25)), 'check');
      over += pill(COL(1).x, COL(1).y, 'Anthropic: 95% over 100 tests', 'plain', inA(lt, f(0, .65)), 'file');
      over += pill(COL(3).x, COL(3).y, 'accuracy per category', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(4).x, COL(4).y, 'no weak one hides in a total', 'sand', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    real: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1], r = inA(lt, L[1]);
      var a = D.Connect(Rl.tk, Rl.llm, {}), s = D.Connect(Rl.db, Rl.llm, {}), b = D.Connect(Rl.llm, Rl.out, {});
      var ents = D.Docs({ x: Rl.tk.x, y: Rl.tk.y, count: 1 }) + D.Model({ x: Rl.llm.x, y: Rl.llm.y, glow: true }) +
        fade(D.Cylinder({ x: Rl.db.x, y: Rl.db.y, rx: 34, h: 30, icon: 'database', highlight: fix && lt < f(1, .5) }), r) +
        D.Form({ x: Rl.out.x, y: Rl.out.y, title: 'Fields', rows: fix ? [{ label: 'category', mark: 'ok' }, { label: 'priority', mark: 'ok' }] : [{ label: 'category', mark: 'bad' }, { label: 'priority', mark: 'ok' }], mat: 'purple', highlight: lt >= f(1, .55) });
      var over = name(Rl.tk, 'A new ticket', 'file') + name(Rl.llm, 'The classifier') + fade(name(Rl.db, 'Solved tickets', 'database'), r) +
        name(Rl.out, fix ? 'A valid combination' : 'Often wrong', 'file', fix ? 'mint' : 'danger');
      over += pill(COL(0).x, COL(0).y, 'UiPath: a real classifier', 'plain', inA(lt, f(0, .25)), 'file');
      over += pill(COL(1).x, COL(1).y, 'right at creation: under half', 'danger', inA(lt, f(0, .65)));
      over += pill(COL(3).x, COL(3).y, 'retrieved solved tickets', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(4).x, COL(4).y, 'only valid label combinations', 'mint', inA(lt, f(1, .6)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (r >= 1 ? loop(s.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') : '') + loop(b.pts, lt, 1, 99, 1.3, fix ? 'mine' : 'poison');
      return { links: a.svg + fade(s.svg, r) + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Mo.tk, Mo.llm, {}), s = D.Connect(Mo.sch, Mo.llm, {}), b = D.Connect(Mo.llm, Mo.app, {}), c = D.Connect(Mo.app, Mo.human, {});
      var ents = D.Docs({ x: Mo.tk.x, y: Mo.tk.y, count: '100s' }) + D.Model({ x: Mo.llm.x, y: Mo.llm.y, glow: true }) + D.App({ x: Mo.app.x, y: Mo.app.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Form({ x: Mo.sch.x, y: Mo.sch.y, title: 'Schema', rows: [{ label: 'labels', mark: 'ok' }], mat: 'orange' }) + D.Person({ x: Mo.human.x, y: Mo.human.y, role: 'agent', face: 'right' });
      var over = name(Mo.tk, 'A bigger test set', 'file', 'plain', -34) + name(Mo.llm, 'The classifier') + name(Mo.app, 'Retry, then route') + name(Mo.sch, 'The schema', 'file') + name(Mo.human, 'Human queue', 'user');
      over += pill(COL(0).x, COL(0).y, 'a schema', 'mint', inA(lt, f(0, .45)), 'check');
      over += pill(COL(1).x, COL(1).y, 'a retry', 'mint', inA(lt, f(0, .6)), 'check');
      over += pill(COL(2).x, COL(2).y, 'a human queue', 'mint', inA(lt, f(0, .75)), 'check');
      over += pill(COL(3).x, COL(3).y, 'a bigger test set', 'mint', inA(lt, f(0, .9)), 'check');
      over += pill(COL(5).x, COL(5).y, 'enforce the labels', 'violet', inA(lt, L[1] + .1));
      over += pill(COL(6).x, COL(6).y, 'send doubt to a human', 'violet', inA(lt, f(1, .4)));
      over += pill(COL(7).x, COL(7).y, 'each category on its own', 'violet', inA(lt, f(1, .75)));
      over += rail('Next: why RAG, and when it fits', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(s.pts, lt, .7, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1.3, 99, 1.3, 'mine') + loop(c.pts, lt, 2, 99, 1.3, 'req');
      return { links: a.svg + s.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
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
