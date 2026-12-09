/* House 3D frames for "Text checks that do not fool you" (w07d4-match).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Code checks: checks.py as a tool, the bot answer as a receipt, the verdict as a gate. The analogy is a search box on a bank statement (a lens over a ledger). Regex parts are pills; the calendar fact goes to a model (the judge). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Text has traps', search: 'Search a statement', guard: 'Guard the number', both: 'Before and after', variants: 'Variants and case', tiny: 'A quiet trap', fix: 'Fix which one?', calendar: 'No regex knows the calendar', moral: 'The moral' };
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
      var r = trio(lt, { k: 'receipt', n: 'An answer', o: { lines: 3 } }, { k: 'tool', n: 'A text check', icon: 'file', hi: true }, { k: 'table', n: 'The scorecard', o: { rows: 3, cols: 2 }, hi: lt >= L[1] });
      r.over += col(0, 'loose: bad answers pass', 'danger', inA(lt, f(0, .45)));
      r.over += col(1, 'strict: good answers fail', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'either way: no trust', 'sand', inA(lt, f(1, .5)));
      return r;
    },

    search: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'ledger', n: map ? 'Answer: $30' : 'A bank statement', o: { rows: 6 } }, { k: 'lens', n: map ? 'Must include: $3' : 'Search: $3', hi: true },
        { k: 'gate', n: map ? 'Wrong answer: pass' : '3 matches', o: { state: 'open' }, tone: map ? 'danger' : null });
      r.over += col(0, 'search: $3', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'found: $30', 'sand', inA(lt, f(0, .6)));
      r.over += col(2, 'found: $300', 'sand', inA(lt, f(0, .85)));
      r.over += col(4, 'the search: must include', 'violet', inA(lt, f(1, .3)));
      r.over += col(5, '$3 sits inside $30', 'danger', inA(lt, f(1, .6)));
      return r;
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'Answer: $30', o: { lines: 2 } }, { k: 'tool', n: 'A guarded $3', icon: 'file', hi: true }, { k: 'gate', n: 'Fail, as it must', o: { state: 'closed' } });
      r.over += col(0, 'no digit right before', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'no digit right after', 'violet', inA(lt, f(0, .7)));
      r.over += col(3, 'lookaround', 'mint', inA(lt, f(1, .2)));
      r.over += col(4, 'checks the next characters', 'plain', inA(lt, f(1, .55)));
      r.over += col(5, 'they stay out of the match', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    both: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[1];
      var r = trio(lt, { k: 'receipt', n: k ? 'Answers: $3, $30' : 'Answer: $30', o: { lines: 2 } }, { k: 'tool', n: '(?<!\\d)\\$3(?!\\d)', hi: true }, { k: 'gate', n: k ? '$3 only' : 'Two guards', o: { state: k ? 'open' : 'closed' } });
      r.over += col(0, '(?<!\\d): no digit before', 'violet', inA(lt, f(0, .4)));
      r.over += col(1, '(?!\\d): no digit after', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, '"$3": a match', 'mint', inA(lt, f(1, .35)), 'check');
      r.over += col(4, 'the $3 inside $30: no match', 'mint', inA(lt, f(1, .75)), 'check');
      return r;
    },

    variants: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'Two Days, two days', o: { lines: 2 } }, { k: 'tool', n: 'Known variants', icon: 'file', hi: true }, { k: 'gate', n: 'Both pass', o: { state: 'open' } });
      r.over += col(0, 'allow known variants', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, '2 days|two days', 'plain', inA(lt, f(0, .7)));
      r.over += col(3, 'ignore case', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'models vary their capitals', 'plain', inA(lt, f(1, .6)));
      return r;
    },

    tiny: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: '"I know the fee"', o: { lines: 2 } }, { k: 'tool', n: 'Refusal check: no', tone: 'danger', hi: true }, { k: 'gate', n: 'Pass, wrongly', o: { state: 'open' }, tone: 'danger' });
      r.over += col(0, 'pattern: no', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'matches "know"', 'danger', inA(lt, f(0, .8)));
      r.over += col(2, 'matches "not"', 'danger', inA(lt, f(0, .93)));
      r.over += col(4, 'refuses nothing, still passes', 'danger', inA(lt, f(1, .5)));
      return r;
    },

    fix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'A verdict', o: { lines: 2 } }, { k: 'tool', n: 'The check', icon: 'file', hi: true }, { k: 'scales', n: 'Loose vs strict', o: { tilt: 0 } });
      r.over += col(0, 'good answer fails: fix it', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'bad answer passes: tighten', 'mint', inA(lt, f(0, .8)), 'check');
      return r;
    },

    calendar: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'Answer: Friday', o: { lines: 2 } }, { k: 'tool', n: 'A regex', tone: 'danger' }, { k: 'model', n: 'A judge', hi: lt >= L[1] });
      r.over += col(0, '"the business day before"', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, '"Friday": also right', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'no regex knows the calendar', 'danger', inA(lt, f(1, .3)));
      r.over += col(4, 'calendar facts: a judge', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'Answers' }, { k: 'tool', n: 'Text checks', hi: true }, { k: 'table', n: 'A scorecard to trust', o: { rows: 3, cols: 2 } });
      r.over += col(0, 'guard the numbers', 'mint', inA(lt, f(0, .15)), 'check');
      r.over += col(1, 'allow known variants', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(2, 'ignore case', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(3, 'skip the tiny words', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(4, 'good answer fails: fix it', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(6, 'next: reference answers', 'plain', inA(lt, f(1, .4)));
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
