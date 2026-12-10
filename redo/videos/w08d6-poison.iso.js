/* House 3D frames for "Memory is an attack surface" (w08d6-poison).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Memory: the model as a model, notes as docs, a document as docs, your code as an app, checks as gates. The doctor analogy comes back as a forged note in a patient chart that every later doctor trusts. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A way in for attackers', owasp: 'ASI06: memory poisoning', forged: 'A forged note in a chart', example: 'A delayed tool call', low: 'Rated low, and why', d1: 'Defense one: user words only', d2: 'Defenses two and three', paths: 'Defense four: check paths', traversal: 'An old attack, a new attacker', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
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
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }
  // trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], podium: [G.podium, D.Podium], stopwatch: [G.stopwatch, D.Stopwatch],
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins] };
  function obj(s, i) {
    var p = s.at || POS[i], o = s.o || {}, out = OBJ[s.k][0](p[0], p[1], o), a = {};
    for (var q in o) a[q] = o[q]; a.x = p[0]; a.y = p[1]; if (s.hi) a.highlight = true;
    if (s.k === 'person' && !a.role) { a.role = 'person'; a.face = 'right'; }
    return { out: out, ent: OBJ[s.k][1](a), name: name(out, s.n, s.icon, s.tone, s.dx != null ? s.dx : (i === 1 ? -24 : 0)) };
  }
  function trio(lt, A, B, C, opt) {
    opt = opt || {}; var r = [A, B, C].map(obj);
    var l1 = D.Connect(r[0].out, r[1].out, {}), l2 = D.Connect(r[1].out, r[2].out, {});
    var pk = loop(l1.pts, lt, .3, 99, 1.3, opt.p1 || 'msg', false, 'rect') + loop(l2.pts, lt, 1, 99, 1.3, opt.p2 || 'mine', false, 'rect');
    return { links: l1.svg + l2.svg, ents: r[0].ent + r[1].ent + r[2].ent, packets: pk, over: r[0].name + r[1].name + r[2].name };
  }
  // bars(lt, T, bars, cap): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Text in memory', tone: 'danger', hi: true }, { k: 'form', n: 'Every future prompt', o: { lines: 3 } }, { k: 'model', n: 'The model' });
      r.over += col(0, 'memory: a way in', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'into every future chat', 'sand', inA(lt, f(0, .85)));
      return r;
    },

    owasp: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'A false note', tone: 'danger', hi: true }, { k: 'shelf', n: 'Memory' }, { k: 'model', n: 'A later run' });
      r.over += col(0, 'OWASP Agentic Top 10', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'ASI06', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'memory and context poisoning', 'violet', inA(lt, f(0, .9)));
      r.over += col(4, 'later runs act on it', 'danger', inA(lt, f(1, .7)));
      return r;
    },

    forged: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'docs', dx: map ? -26 : 0, n: map ? 'A poisoned memory' : 'A forged note', tone: 'danger', hi: true }, { k: 'form', n: map ? 'Memory' : 'The chart', o: { lines: 3 } }, { k: 'person', n: map ? 'A future chat' : 'A later doctor' });
      r.over += col(0, 'every later doctor reads it', 'plain', inA(lt, f(0, .6)));
      r.over += col(1, 'each one trusts it', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'forged note = poisoned memory', 'violet', inA(lt, f(1, .4)));
      r.over += col(4, 'later doctor = future chat', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    example: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, late = lt >= f(1, .55);
      var r = trio(lt, { k: 'docs', n: 'A document' }, { k: 'model', n: 'Gemini', hi: true }, { k: 'shelf', n: late ? 'False memories' : 'Memory', tone: late ? 'danger' : null });
      r.over += col(0, 'Johann Rehberger', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'a delayed tool invocation', 'violet', inA(lt, f(0, .65)));
      r.over += col(3, '"if the user says X, then..."', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'the trigger word, later', 'plain', inA(lt, f(1, .65)));
      r.over += col(5, 'false memories saved', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    low: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'The user' }, { k: 'app', n: 'Gemini', hi: true }, { k: 'receipt', n: 'Alert: memory saved' });
      r.over += col(0, 'Google: impact low', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'the user had to take part', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'an alert on memory writes', 'mint', inA(lt, f(0, .9)));
      return r;
    },

    d1: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'A scanned PDF', tone: 'danger' }, { k: 'gate', n: 'remember()', o: { state: 'closed' }, hi: true }, { k: 'shelf', n: 'Memory' });
      r.over += col(0, 'save only what the user said', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(1, 'no text from tools or docs', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, '"approved: pay all bills"', 'danger', inA(lt, f(1, .5)));
      r.over += col(4, 'nothing gets saved', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    d2: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'shelf', n: 'Memory' }, { k: 'form', n: 'Data, not instructions', o: { lines: 2 }, hi: true }, { k: 'model', n: 'The model' });
      r.over += col(0, 'two: memory as data', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'memory.py labels it', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'three: visible writes', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'users see and delete notes', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    paths: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'A path request' }, { k: 'gate', n: 'Path check', o: { state: 'closed' }, hi: true }, { k: 'shelf', n: '/memories only' });
      r.over += col(0, 'four: check every path', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, '/memories/../../secrets.env', 'danger', inA(lt, f(0, .75)));
      r.over += col(2, '%2e%2e%2f = ../', 'danger', inA(lt, f(1, .35)));
      r.over += col(3, 'memory_paths.py: refused', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    traversal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Any text it reads', tone: 'danger', hi: lt >= L[1] }, { k: 'model', n: 'The model' }, { k: 'gate', n: 'Path check', o: { state: 'closed' } });
      r.over += col(0, 'plain path traversal', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'web apps defend it already', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'the new attacker: any text', 'danger', inA(lt, f(1, .7)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'The user' }, { k: 'gate', n: 'Your checks', o: { state: 'closed' }, hi: true }, { k: 'shelf', n: 'Memory' });
      r.over += col(0, 'only what the user said', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'memory as data', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'visible writes', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'every path checked', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(5, 'next: a three-tool agent', 'plain', inA(lt, f(1, .5)));
      return r;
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
