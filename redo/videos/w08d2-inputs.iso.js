/* House 3D frames for "Make wrong calls hard to write" (w08d2-inputs).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Writing good tools: the model as a model, the tool as a tool, the call as a form, your code as an app. A payment form with a free-text amount opens; a shop card terminal that knows its own merchant ID maps to user_id filled by your code. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A form that takes any text', poka: 'Mistake-proofing', enums: 'Habit one: enums', shape: 'Habit two: fix the shape', range: 'Habit three: ranges in code', invent: 'Habit four: no guessing', terminal: 'A terminal knows its shop', whose: 'Values your code owns', outofband: 'Out of band', moral: 'The moral' };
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
  // Week 7: trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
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
      var r = trio(lt, { k: 'person', n: 'A user' }, { k: 'form', n: lt < f(1, .2) ? 'amount: any text' : 'amount: digits only', o: { lines: 2 }, tone: lt < f(1, .2) ? 'danger' : 'mint', hi: true }, { k: 'app', n: 'Payments' });
      r.over += col(0, 'amount: "eighty"', 'danger', inA(lt, f(0, .75)));
      r.over += col(2, 'a good form: no such mistake', 'mint', inA(lt, f(1, .3)));
      r.over += col(3, 'a tool schema: the same', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    poka: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'form', n: 'path: absolute', o: { lines: 2 }, hi: true }, { k: 'tool', n: 'A file tool' });
      r.over += col(0, 'poka-yoke', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'mistake-proofing', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'change the arguments', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'relative paths: wrong', 'danger', inA(lt, f(1, .3)));
      r.over += col(4, 'more time on tools', 'plain', inA(lt, f(1, .8)));
      return r;
    },

    enums: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'signpost', n: 'status', hi: true }, { k: 'tool', n: 'find_bills' });
      r.over += col(0, 'types and enums', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'UNPAID', 'mint', inA(lt, f(1, .3)));
      r.over += col(3, 'PAID', 'mint', inA(lt, f(1, .45)));
      r.over += col(4, 'ANY', 'mint', inA(lt, f(1, .6)));
      r.over += col(5, 'no room for a typo', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    shape: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'funnel', n: 'The schema', hi: true }, { k: 'form', n: 'Arguments', o: { lines: 2 } });
      r.over += col(0, 'additionalProperties: false', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'unlisted fields: refused', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'strict: true', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'together: a fixed shape', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    range: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var r = trio(lt, { k: 'form', n: 'limit: 500' }, { k: 'gate', n: fix ? 'Your code' : 'Strict mode', o: { state: fix ? 'closed' : 'open' }, hi: true }, { k: 'tool', n: 'find_bills', tone: fix ? null : 'danger' });
      r.over += col(0, 'strict checks the shape', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, '500: an integer, so OK', 'danger', inA(lt, f(0, .8)));
      r.over += col(3, 'ranges and meaning: code', 'mint', inA(lt, f(1, .5)), 'check');
      return r;
    },

    invent: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'form', n: 'user_id: required', o: { lines: 2 }, tone: 'danger', hi: true }, { k: 'tool', n: 'find_bills' });
      r.over += col(0, 'a quiet, dangerous bug', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'your code knows it already', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'no way to know the value', 'sand', inA(lt, f(1, .45)));
      r.over += col(4, 'so the model makes one up', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    terminal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'The model' : 'A customer' }, { k: 'app', n: map ? 'Your code' : 'A card terminal', hi: true }, { k: 'ledger', n: map ? 'user_id' : 'Merchant ID' });
      r.over += col(0, 'the terminal knows its shop', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'nobody types the ID', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'terminal = your code', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'merchant ID = user_id', 'violet', inA(lt, f(1, .6)));
      r.over += col(5, 'customer = the model', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    whose: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Login session' }, { k: 'app', n: 'Your code', hi: true }, { k: 'tool', n: 'find_bills' });
      r.over += col(0, 'owned by your code', 'violet', inA(lt, f(0, .1)));
      r.over += col(1, 'the signed-in user', 'plain', inA(lt, f(0, .25)));
      r.over += col(2, 'the tenant', 'plain', inA(lt, f(0, .5)));
      r.over += col(3, 'the current date', 'plain', inA(lt, f(0, .9)));
      return r;
    },

    outofband: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'payee, status, limit' }, { k: 'tool', n: 'find_bills', hi: true }, { k: 'app', n: 'Your code: user_id', tone: 'mint' });
      r.over += col(0, 'out of band: never seen', 'violet', inA(lt, f(0, .4)));
      r.over += col(1, 'good_tools.py', 'plain', inA(lt, f(0, .85)));
      r.over += col(2, 'user_id: from the login', 'mint', inA(lt, f(1, .6)));
      r.over += col(3, 'not in the schema', 'mint', inA(lt, f(1, .9)), 'check');
      r.over += col(4, 'Spring AI: ToolContext', 'plain', inA(lt, f(2, .3)));
      r.over += col(5, 'LangChain4j: same idea', 'plain', inA(lt, f(2, .8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'funnel', n: 'Tight inputs', hi: true }, { k: 'tool', n: 'find_bills' });
      r.over += col(0, 'enums for choices', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'strict for the shape', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'code for ranges', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'code for known values', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(5, 'next: results and errors', 'plain', inA(lt, f(1, .5)));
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
