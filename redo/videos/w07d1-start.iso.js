/* House 3D frames for "When to write evals, and what to read first" (w07d1-start).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Why gut feel fails: the bill-pay bot, its outputs in a ledger, and you reading them with a lens. The two camps are a signpost. The analogy is a new teller: the supervisor watches twenty transactions and takes notes before any scorecard. The code is two files: the adapter bot.py and collect.py. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Evals before the feature?', pro: 'Camp one: evals first', con: 'Camp two: errors first', rule: 'A rule for both camps', read: 'Read the outputs first', teller: 'A new teller', adapter: 'The adapter: bot.py', collect: 'collect.py', messy: 'Messy questions', moral: 'The moral' };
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
      var r = trio(lt, { k: 'person', n: 'Your team', icon: 'user' }, { k: 'form', n: 'Returned payments' }, { k: 'signpost', n: 'Evals first?', hi: lt >= L[1] });
      r.over += col(0, 'experts disagree: when?', 'sand', inA(lt, f(0, .2)));
      r.over += col(1, 'Monday: a new feature', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'it explains returned payments', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'evals before the feature?', 'violet', inA(lt, f(1, .3)));
      return r;
    },

    pro: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Success, defined first', hi: lt < L[1] }, { k: 'tool', n: 'Build' }, { k: 'scales', n: 'Change vs baseline', hi: lt >= f(1, .5) });
      r.over += col(0, 'camp one: yes', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'eval-driven development', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'like test-driven development', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'Anthropic, OpenAI, Eugene Yan', 'plain', inA(lt, f(1, .2)));
      r.over += col(5, 'define success, then build', 'mint', inA(lt, f(1, .45)));
      r.over += col(6, 'baseline: the score you have', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    con: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'lens', n: 'Real outputs', hi: lt < L[1] }, { k: 'receipt', n: 'A real error', tone: 'danger', o: { lines: 3 } }, { k: 'gate', n: 'Then an evaluator', o: { state: 'open' } });
      r.over += col(0, 'camp two: Hamel and Shreya', 'violet', inA(lt, f(0, .15)));
      r.over += col(1, '"generally not recommended"', 'sand', inA(lt, f(0, .45)));
      r.over += col(2, 'evaluators for real errors', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'exception: an explicit rule', 'mint', inA(lt, f(1, .3)));
      r.over += col(5, '"never name a competitor"', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    rule: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < L[1] ? -1 : lt < L[2] ? 0 : lt < L[3] ? 1 : 2;
      var r = trio(lt, { k: 'table', n: 'Tasks: early', o: { rows: 4, cols: 2 }, hi: k === 0 }, { k: 'gate', n: 'Rule checks: early', o: { state: 'open' }, hi: k === 1 }, { k: 'model', n: 'Judges: later', hi: k === 2 });
      r.over += col(0, 'a rule for both camps', 'violet', inA(lt, f(0, .6)));
      r.over += col(1, 'tasks: input + expected result', 'mint', inA(lt, f(1, .35)));
      r.over += col(2, '20 to 50, from real failures', 'plain', inA(lt, f(1, .8)));
      r.over += col(3, 'checks: what the bot promises', 'mint', inA(lt, f(2, .3)));
      r.over += col(4, 'it cites, it refuses', 'plain', inA(lt, f(2, .6)));
      r.over += col(5, 'it never repeats a card number', 'plain', inA(lt, f(2, .85)));
      r.over += col(7, 'judges: after error analysis', 'violet', inA(lt, f(3, .5)));
      return r;
    },

    read: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'The bot' }, { k: 'ledger', n: 'Its outputs', o: { rows: 6 } }, { k: 'lens', n: 'You, reading', hi: true });
      r.over += col(0, 'both camps: read first', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'before any score', 'plain', inA(lt, f(0, .7)));
      r.over += col(3, 'the cheapest eval', 'mint', inA(lt, f(1, .15)), 'check');
      r.over += col(4, 'finds untested failures', 'mint', inA(lt, f(1, .35)));
      r.over += col(5, 'FAQ: 30 min, 20 to 50 outputs', 'plain', inA(lt, f(1, .7)), 'file');
      r.over += col(6, 'again after each big change', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    teller: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'The bot' : 'A new teller', icon: map ? null : 'user' }, { k: 'ledger', n: map ? 'Its outputs' : '20 transactions', o: { rows: 6 } },
        { k: 'form', n: map ? 'Your first evals' : 'The notes', hi: true });
      r.over += col(0, 'watch 20 transactions', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'note what goes wrong', 'plain', inA(lt, f(0, .7)));
      r.over += col(2, 'the scorecard comes later', 'sand', inA(lt, f(0, .9)));
      r.over += col(4, 'transactions: the outputs', 'violet', inA(lt, f(1, .3)));
      r.over += col(5, 'notes: your first evals', 'violet', inA(lt, f(1, .6)));
      r.over += col(6, 'the scorecard comes last', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    adapter: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your bot' }, { k: 'tool', n: 'bot.py: ask()', icon: 'file', hi: true }, { k: 'ledger', n: 'The eval code', o: { rows: 4 } });
      r.over += col(0, 'evals/bot.py', 'plain', inA(lt, f(0, .3)), 'file');
      r.over += col(1, 'adapter: a thin layer', 'violet', inA(lt, f(0, .75)));
      r.over += col(2, 'it knows (text, hits)', 'violet', inA(lt, f(1, .5)));
      r.over += col(4, 'late-fees.md > Fee amount', 'plain', inA(lt, f(2, .2)), 'file');
      r.over += col(5, '[autopay.md#2] becomes [n]', 'plain', inA(lt, f(2, .45)));
      r.over += col(6, 'each [n] maps to a name', 'plain', inA(lt, f(2, .65)));
      r.over += col(7, 'new bot? edit only bot.py', 'mint', inA(lt, f(2, .9)), 'check');
      return r;
    },

    collect: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: '10 questions' }, { k: 'tool', n: 'collect.py', icon: 'file', hi: lt < L[1] }, { k: 'ledger', n: 'outputs.jsonl', icon: 'file', o: { rows: 6 }, hi: lt >= L[1] });
      r.over += col(0, '10 questions x 3 trials', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'each output saved', 'plain', inA(lt, f(0, .65)));
      r.over += col(2, 'JSONL: one record a line', 'plain', inA(lt, f(0, .9)));
      r.over += col(4, '3 trials: answers that move', 'mint', inA(lt, f(1, .5)));
      return r;
    },

    messy: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Real users', icon: 'user' }, { k: 'form', n: 'Messy questions', hi: lt < L[1] }, { k: 'app', n: 'The bot' });
      r.over += col(0, 'typos and lowercase', 'sand', inA(lt, f(0, .4)));
      r.over += col(1, 'two questions in one', 'sand', inA(lt, f(0, .65)));
      r.over += col(2, 'questions the docs skip', 'sand', inA(lt, f(0, .9)));
      r.over += col(4, 'a file of outputs, your eyes', 'mint', inA(lt, f(1, .4)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'lens', n: 'Read first', hi: true }, { k: 'table', n: 'Tasks, rule checks', o: { rows: 4, cols: 2 } }, { k: 'model', n: 'Judges, after' });
      r.over += col(0, 'tasks + rule checks: early', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'judges: after error analysis', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'read before any score', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(4, 'next: Error analysis', 'plain', inA(lt, f(1, .4)));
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
