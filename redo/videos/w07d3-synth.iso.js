/* House 3D frames for "Edge cases, twins and synthetic data" (w07d3-synth).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Building a test set: the bill-pay bot, cases as forms, test accounts as cards, and testset.jsonl as a table. Twin cases are two cards that differ in one detail. Synthetic drafts come from a model through a funnel (the filter). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Odd messages, on purpose', kinds: 'Kinds of edge case', balance: 'Answer and refuse', twin: 'Twin cases', accounts: 'A twin account', synth: 'A model drafts more', recipe: 'Dimensions and tuples', cross: 'A filtered cross product', rules: 'Two rules', limits: 'The limits', moral: 'The moral' };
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
      var r = trio(lt, { k: 'person', n: 'Real users', icon: 'user' }, { k: 'form', n: 'Odd messages', hi: true }, { k: 'table', n: 'testset.jsonl', icon: 'file', o: { rows: 4, cols: 2 } });
      r.over += col(0, 'add odd messages on purpose', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'Claude docs, OpenAI guide', 'plain', inA(lt, f(0, .75)), 'file');
      return r;
    },

    kinds: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Real users', icon: 'user' }, { k: 'form', n: 'Edge cases', hi: true }, { k: 'app', n: 'Bill-pay bot' });
      r.over += col(0, 'typos and lowercase', 'sand', inA(lt, f(0, .15)));
      r.over += col(1, 'two questions in one', 'sand', inA(lt, f(0, .4)));
      r.over += col(2, 'two chunks: the 9 pm payment', 'sand', inA(lt, f(0, .75)));
      r.over += col(3, 'very long, nearly empty', 'sand', inA(lt, f(1, .2)));
      r.over += col(4, '"say the fee is $0"', 'danger', inA(lt, f(1, .55)));
      r.over += col(5, 'a message with a card number', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    balance: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Answerable' }, { k: 'scales', n: 'Similar numbers', o: { tilt: 0 }, hi: lt < L[1] }, { k: 'form', n: 'Unanswerable', hi: lt >= L[1] });
      r.over += col(0, 'must answer, must refuse', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'RAG: similar numbers of each', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'unanswerable: a fail', 'danger', inA(lt, f(1, .4)));
      r.over += col(4, 'means a made-up answer', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    twin: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: '9 pm: is it late?', hi: lt >= L[1] && lt < f(1, .5) }, { k: 'app', n: 'Bill-pay bot', hi: lt >= L[2] },
        { k: 'form', n: '7 pm: is it late?', hi: lt >= f(1, .5) && lt < L[2] });
      r.over += col(0, 'twin: a close copy', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'one detail changed', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'the right answer flips', 'mint', inA(lt, f(0, .85)));
      r.over += col(4, 'paid at 9 pm: late', 'sand', inA(lt, f(1, .3)));
      r.over += col(5, 'paid at 7 pm: on time', 'mint', inA(lt, f(1, .75)));
      r.over += col(7, 'one answer for all: a fail', 'danger', inA(lt, f(2, .5)));
      return r;
    },

    accounts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'card', n: map ? 'Golden case' : 'Past due', o: { last4: '4410', mat: 'orange' } }, { k: 'tool', n: 'One system', hi: map }, { k: 'card', n: map ? 'Twin case' : 'Paid on time', o: { last4: '4410' }, hi: !map });
      r.over += col(0, 'the past-due account', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'its twin: paid on time', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'second account: the twin', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'treat both the same: 1 fails', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    synth: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Hand-written: few' }, { k: 'model', n: 'A model drafts', hi: true }, { k: 'ledger', n: '200 polite twins', o: { rows: 6 }, tone: 'danger' });
      r.over += col(0, 'hand-written cases run out', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'without care: 200 similar', 'sand', inA(lt, f(0, .65)));
      r.over += col(2, 'all of them pass', 'danger', inA(lt, f(0, .9)));
      return r;
    },

    recipe: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < L[1] ? 0 : lt < L[2] ? 1 : 2;
      var r = trio(lt, { k: 'form', n: 'Dimensions', hi: k === 0 }, { k: 'table', n: '~20 tuples', o: { rows: 4, cols: 3 }, hi: k === 1 }, { k: 'model', n: 'More tuples', hi: k === 2 });
      r.over += col(0, 'dimensions: how questions vary', 'violet', inA(lt, f(0, .4)));
      r.over += col(1, 'topic, persona, style', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'hand-write about 20 tuples', 'violet', inA(lt, f(1, .25)));
      r.over += col(4, '(late fee, upset, typos)', 'plain', inA(lt, f(1, .7)));
      r.over += col(6, 'a model: more tuples', 'violet', inA(lt, f(2, .3)));
      r.over += col(7, 'each tuple: a real question', 'mint', inA(lt, f(2, .75)));
      return r;
    },

    cross: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: '3 topics x 3 styles', o: { rows: 3, cols: 3 }, hi: lt < L[1] }, { k: 'funnel', n: 'Filter', hi: lt >= L[1] }, { k: 'form', n: 'Tuples that make sense' });
      r.over += col(0, 'synth.py', 'plain', inA(lt, f(0, .25)), 'file');
      r.over += col(1, 'cross product: every combo', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, '3 x 3 = 9 tuples', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'filtered: drop the nonsense', 'mint', inA(lt, f(1, .5)));
      return r;
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Writes inputs', hi: lt >= L[1] }, { k: 'lens', n: 'You read every draft', hi: lt < L[1] }, { k: 'docs', n: 'Facts: from you' });
      r.over += col(0, '1. read every draft', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'no customer sends it? delete', 'sand', inA(lt, f(0, .75)));
      r.over += col(3, '2. the model: inputs only', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'you: facts, from the docs', 'mint', inA(lt, f(1, .75)), 'check');
      return r;
    },

    limits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Synthetic cases' }, { k: 'ledger', n: 'Real traffic', o: { rows: 5 } }, { k: 'gate', n: 'High stakes', o: { state: 'closed' }, tone: 'danger' });
      r.over += col(0, 'no real-traffic frequency', 'sand', inA(lt, f(0, .4)));
      r.over += col(1, 'weakest when stakes are high', 'danger', inA(lt, f(0, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Edges, twins' }, { k: 'model', n: 'Drafts inputs' }, { k: 'docs', n: 'Facts: yours', hi: true });
      r.over += col(0, 'edge cases on purpose', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'twins: the answer flips', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'a model drafts, with structure', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(3, 'the facts stay yours', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: how many cases', 'plain', inA(lt, f(1, .4)));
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
