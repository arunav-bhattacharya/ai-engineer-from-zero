/* House 3D frames for "tool_choice and strict mode on the newest models" (w08d1-choice).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Tool calling: your code as an app, Claude as a model, the tool_choice setting as a tool. The old flag in a payment API maps to a forced call on the newest models; the bank form with digit boxes maps to strict mode. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The setting behind the choice', four: 'Four options', trap: 'A tutorial that breaks', why: 'The newest models refuse', flag: 'An old flag, a new API', older: 'Older models: a price', auto: 'Use auto, steer in words', strict: 'Strict mode', boxes: 'Shape is not truth', moral: 'The moral' };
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
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your request' }, { k: 'tool', n: 'tool_choice', hi: true }, { k: 'model', n: 'Claude' });
      r.over += col(0, 'two calls: its own choice', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'what may it choose?', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'on Claude: four options', 'mint', inA(lt, f(1, .5)));
      return r;
    },

    four: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your request' }, { k: 'signpost', n: 'tool_choice', hi: true }, { k: 'model', n: 'Claude' });
      r.over += col(0, 'auto: the model decides', 'mint', inA(lt, f(0, .2)));
      r.over += col(1, 'auto: the default', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'any: must call some tool', 'sand', inA(lt, f(0, .9)));
      r.over += col(3, 'tool: must call one tool', 'sand', inA(lt, f(1, .4)));
      r.over += col(4, 'none: no tool calls', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    trap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, br = lt >= f(1, .55);
      var r = trio(lt, { k: 'docs', n: 'A popular tutorial' }, { k: 'app', n: 'tool_choice: any', hi: !br }, { k: 'model', n: br ? 'Sonnet 5.5' : 'Claude', tone: br ? 'danger' : null, hi: br });
      r.over += col(0, 'copied: a forced call', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'months of good runs', 'mint', inA(lt, f(1, .25)));
      r.over += col(3, 'the team moves models', 'plain', inA(lt, f(1, .5)));
      r.over += col(4, 'every request: HTTP 400', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'any or tool' }, { k: 'gate', n: 'HTTP 400', o: { state: 'closed' }, tone: 'danger', hi: true }, { k: 'model', n: 'Newest models' });
      r.over += col(0, 'the define tools page', 'plain', inA(lt, f(0, .3)));
      r.over += col(2, 'Opus 5.5', 'danger', inA(lt, f(1, .2)));
      r.over += col(3, 'Sonnet 5.5', 'danger', inA(lt, f(1, .45)));
      r.over += col(4, 'Fable 5.1 and later', 'danger', inA(lt, f(1, .62)));
      r.over += col(5, 'Mythos 5.1 and later', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    flag: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'app', n: map ? 'Old tutorial code' : 'An old client' }, { k: 'card', n: map ? 'A forced call' : 'An old flag', o: { last4: '0400', mat: 'orange' }, hi: true }, { k: 'gate', n: map ? 'The newest models' : 'A new API version', o: { state: 'closed' } });
      r.over += col(0, 'the new version: refused', 'danger', inA(lt, f(0, .5)));
      r.over += col(1, 'every old client: 400', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'flag = the forced call', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'new version = new models', 'violet', inA(lt, f(1, .6)));
      r.over += col(5, 'old clients = old code', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    older: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'A forced call' }, { k: 'gate', n: 'Accepted', o: { state: 'open' } }, { k: 'model', n: 'Haiku 5.5, Opus 5', hi: true });
      r.over += col(0, 'older models: accepted', 'mint', inA(lt, f(0, .3)));
      r.over += col(2, 'the price: no thinking', 'sand', inA(lt, f(0, .6)));
      r.over += col(3, 'thinking: hidden reasoning', 'plain', inA(lt, f(0, .85)));
      return r;
    },

    auto: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Your prompt', o: { lines: 3 } }, { k: 'model', n: 'tool_choice: auto', hi: true }, { k: 'app', n: 'Your code' });
      r.over += col(0, 'use auto', 'mint', inA(lt, f(0, .15)), 'check');
      r.over += col(1, 'steer with the prompt', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, '"Always call a tool first"', 'plain', inA(lt, f(0, .8)));
      r.over += col(4, 'a reply with no tool call?', 'sand', inA(lt, f(1, .4)));
      r.over += col(5, 'your code handles it', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    strict: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'funnel', n: 'strict: true', hi: true }, { k: 'form', n: 'Arguments', o: { lines: 2 } });
      r.over += col(0, 'arguments match the schema', 'mint', inA(lt, f(0, .35)));
      r.over += col(1, 'grammar-constrained sampling', 'violet', inA(lt, f(0, .8)));
      r.over += col(3, 'one token at a time', 'plain', inA(lt, f(1, .2)));
      r.over += col(4, 'bad tokens: removed', 'plain', inA(lt, f(1, .5)));
      r.over += col(5, '2, never "two"', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    boxes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'form', n: map ? 'bill_id: BILL-1002' : 'A bank form', o: { lines: 2 }, tone: map ? 'mint' : null }, { k: 'lens', n: map ? 'Your code' : 'Which account?', hi: true }, { k: 'receipt', n: map ? 'The wrong bill' : 'The wrong account', tone: 'danger' });
      r.over += col(0, 'digit boxes: no words', 'mint', inA(lt, f(0, .5)));
      r.over += col(2, 'the box: no account check', 'danger', inA(lt, f(1, .3)));
      r.over += col(3, 'a valid ID, a wrong bill', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'funnel', n: 'Strict: the shape' }, { k: 'lens', n: 'Your code: the meaning', hi: true }, { k: 'tool', n: 'get_bill' });
      r.over += col(0, 'strict fixes the shape', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'your code checks meaning', 'violet', inA(lt, f(0, .45)));
      r.over += col(2, 'auto, the prompt, strict', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'next: OpenAI and Ollama', 'plain', inA(lt, f(1, .5)));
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
