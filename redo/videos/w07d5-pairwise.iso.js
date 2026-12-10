/* House 3D frames for "Pairwise judging, and the habits of judges" (w07d5-pairwise).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of LLM as judge: the LLM judge as a model, answers as forms. Pairwise puts the judge between two answers (A left, B right) along the usual axes. The taste test is two cups (receipts) and a taster (person). Bradley-Terry and biases are bars and pills. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'No pass rule', criterion: 'One criterion', position: 'Position bias', swap: 'Ask twice', cups: 'A blind taste test', strength: 'Bradley-Terry', elo: 'Why not Elo', habits: 'More habits', calm: 'CALM, and Unknown', retire: 'Judges cost money', moral: 'The moral' };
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
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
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
  // bars(lt, T, bars, cap, hiT, ax): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  // Both series here fall (new then old, A then B), so the row runs down-right (axis U).
  function bars(lt, T, B, cap, hiT, ax) {
    ax = ax || 'U';
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, ax), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: true, axis: ax, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Answer A' }, { k: 'model', n: 'LLM judge', hi: lt >= L[1] }, { k: 'form', n: 'Answer B' });
      r.over += col(0, 'kinder tone?', 'sand', inA(lt, f(0, .4)));
      r.over += col(1, 'clearer answers?', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'two answers: which is better?', 'violet', inA(lt, f(1, .4)));
      r.over += col(4, 'pairwise judging', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    criterion: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Answer A' }, { k: 'model', n: 'Judge: tone only', hi: true }, { k: 'form', n: 'Answer B' });
      r.over += col(0, 'OpenAI: next to pass or fail', 'plain', inA(lt, f(0, .3)), 'file');
      r.over += col(1, 'Eugene Yan: for tone', 'plain', inA(lt, f(0, .75)), 'file');
      r.over += col(3, 'one criterion per judge', 'mint', inA(lt, f(1, .5)), 'check');
      return r;
    },

    position: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, sw = lt >= f(1, .55);
      var r = trio(lt, { k: 'form', n: sw ? 'B, first' : 'A, first', hi: !sw && lt < L[1] }, { k: 'model', n: 'LLM judge' }, { k: 'form', n: sw ? 'A, second' : 'B, second', hi: sw });
      r.over += col(0, 'position bias', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'the first answer often wins', 'sand', inA(lt, f(0, .75)));
      r.over += col(3, 'pairwise.py asks twice', 'violet', inA(lt, f(1, .3)), 'file');
      r.over += col(4, 'second ask: order swapped', 'plain', inA(lt, f(1, .7)));
      return r;
    },

    swap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .55) ? 0 : 2;
      var B = [{ label: 'new version', p: .52, t: '52%' }, { label: 'old version', p: .48, t: '48%' }];
      var r = bars(lt, { n: 'Two orders each', rows: 4 }, B.slice(0, n), n ? 'example win rates' : '', false);
      r.over += col(0, 'wins once, no loss: a win', 'mint', inA(lt, f(0, .35)));
      r.over += col(1, 'each wins once: a tie', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'win rate: wins, ties as half', 'violet', inA(lt, f(1, .4)));
      r.over += col(4, 'near 50%: about even', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    cups: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'receipt', n: map ? 'Answer A' : 'Cup one', o: { lines: 2 } }, { k: 'person', n: map ? 'The judge' : 'A taster', icon: 'user', hi: true }, { k: 'receipt', n: map ? 'Answer B' : 'Cup two', o: { lines: 2 } });
      r.over += col(0, 'the first sip often wins', 'sand', inA(lt, f(0, .35)));
      r.over += col(1, 'next taster: order swapped', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'cups: the two answers', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'swap: the run with B first', 'violet', inA(lt, f(1, .5)));
      r.over += col(5, 'wins both orders: better', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    strength: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .3) ? 0 : 2;
      var B = [{ label: 'A: strength 3', p: .75, t: '75%' }, { label: 'B: strength 1', p: .25, t: '25%' }];
      var r = bars(lt, { n: 'Bradley-Terry', rows: 3 }, B.slice(0, n), n ? 'chance to win, A vs B' : '', n === 2);
      r.over += col(0, '3+ versions: one score each', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'arena leaderboards', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'each version: a strength', 'violet', inA(lt, f(0, .85)));
      r.over += col(4, 'A wins 3 ÷ (3 + 1)', 'violet', inA(lt, f(1, .45)));
      r.over += col(5, 'three times out of four', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    elo: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Games, in order', o: { rows: 5 } }, { k: 'tool', n: lt < L[1] ? 'Elo: one at a time' : 'arena.py', icon: lt < L[1] ? null : 'file', hi: true }, { k: 'podium', n: lt < L[1] ? 'Ratings shift' : 'Your players' });
      r.over += col(0, 'Chatbot Arena left Elo', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'Elo: chess-style scores', 'plain', inA(lt, f(0, .45)));
      r.over += col(2, 'new order: new ratings', 'danger', inA(lt, f(0, .85)));
      r.over += col(4, 'Bradley-Terry in a few lines', 'mint', inA(lt, f(1, .35)));
      r.over += col(5, 'players: prompts and models', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    habits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A padded answer' }, { k: 'model', n: 'LLM judge', hi: true }, { k: 'form', n: 'A vague answer', tone: 'danger' });
      r.over += col(0, 'length: longer often wins', 'sand', inA(lt, f(0, .2)));
      r.over += col(1, 'padded: picked 90%+', 'danger', inA(lt, f(0, .75)));
      r.over += col(3, 'self-preference', 'sand', inA(lt, f(1, .15)));
      r.over += col(4, 'it likes its own style', 'plain', inA(lt, f(1, .35)));
      r.over += col(5, 'leniency: vague ones pass', 'sand', inA(lt, f(1, .6)));
      r.over += col(6, 'a vague fail example', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    calm: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'CALM study' }, { k: 'model', n: 'LLM judge', hi: lt >= L[1] }, { k: 'form', n: lt >= L[1] ? 'Unknown: allowed' : 'Verdicts', tone: lt >= L[1] ? 'mint' : null });
      r.over += col(0, 'CALM: 12 kinds of bias', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'strong models: still biased', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'Anthropic: allow "Unknown"', 'plain', inA(lt, f(1, .35)), 'file');
      r.over += col(4, 'fewer made-up verdicts', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    retire: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'An expensive judge', hi: true }, { k: 'coins', n: 'Cost: every run', o: { stacks: [3, 6] } }, { k: 'tool', n: 'Cheap checks' });
      r.over += col(0, 'judges cost on every run', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'retire them faster', 'violet', inA(lt, f(0, .8)));
      r.over += col(3, 'always passes? little news', 'plain', inA(lt, f(1, .5)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Answer A' }, { k: 'model', n: 'Both orders', hi: true }, { k: 'form', n: 'Answer B' });
      r.over += col(0, 'compare in both orders', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'report a win rate', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'watch the four judge habits', 'mint', inA(lt, f(1, .1)), 'check');
      r.over += col(4, 'next: Evaluating RAG', 'plain', inA(lt, f(1, .5)));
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
