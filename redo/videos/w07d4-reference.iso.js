/* House 3D frames for "Reference scores, guardrails and gates" (w07d4-reference).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Code checks: the bill-pay bot, checks.py, the database constraint as a gate on the payments table. Reference scores are Odds bars (ROUGE-1 0.12 vs 0.80 from reference_scores.py). Guardrail vs evaluator pays off the live analogy's timing break: write time vs a nightly report. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A reference answer', families: 'Four families', rouge: 'The overlap trap', mislead: 'Each one misleads', signals: 'Signals, not verdicts', roles: 'Guardrail or evaluator', nightly: 'Write time, nightly', card: 'One check, two roles', gates: 'Hard gates and rates', moral: 'The moral' };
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
      var r = trio(lt, { k: 'form', n: 'Reference answer', hi: true }, { k: 'scales', n: 'How close?', o: { tilt: 0 } }, { k: 'receipt', n: 'Bot answer', o: { lines: 3 } });
      r.over += col(0, 'reference: known good answer', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'written in advance', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'score: how close', 'mint', inA(lt, f(0, .9)));
      return r;
    },

    families: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < L[1] ? 0 : lt < L[2] ? 1 : 2;
      var r = trio(lt, { k: 'form', n: 'Reference' }, { k: 'tool', n: ['Exact match', 'Shared words', 'Meaning, a run'][k], hi: true }, { k: 'receipt', n: 'Bot answer', o: { lines: 3 } });
      r.over += col(0, '1. exact match', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'labels, IDs, amounts', 'plain', inA(lt, f(0, .8)));
      r.over += col(2, '2. lexical: shared words', 'violet', inA(lt, f(1, .4)));
      r.over += col(3, 'BLEU, ROUGE', 'plain', inA(lt, f(1, .7)));
      r.over += col(4, '3. semantic: embeddings', 'violet', inA(lt, f(2, .25)));
      r.over += col(5, '4. functional: run, test', 'violet', inA(lt, f(2, .6)));
      r.over += col(6, 'pass@k for code', 'plain', inA(lt, f(2, .85)));
      return r;
    },

    rouge: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .6) ? 0 : lt < L[1] ? 1 : 2;
      var B = [{ label: 'right, new words', p: .12, t: '0.12' }, { label: 'wrong: $300', p: .8, t: '0.80' }];
      var r = bars(lt, { n: 'reference_scores.py', rows: 4, icon: 'file' }, B.slice(0, n), n ? 'ROUGE-1 score' : '', lt >= L[1]);
      r.over += col(0, 'ROUGE-1: shared single words', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'right answer: 0.12', 'mint', inA(lt, f(0, .75)));
      r.over += col(3, 'wrong "$300": 0.80', 'danger', inA(lt, f(1, .3)));
      r.over += col(4, 'a copy with one new number', 'sand', inA(lt, f(1, .75)));
      return r;
    },

    mislead: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Reference' }, { k: 'scales', n: 'A score', o: { tilt: 1 }, tone: 'danger', hi: true }, { k: 'receipt', n: 'Bot answer', o: { lines: 3 } });
      r.over += col(0, 'word overlap: rewards copies', 'danger', inA(lt, f(0, .2)));
      r.over += col(1, 'embeddings: new words, fine', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'they miss a negation', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'exact: rewordings fail', 'danger', inA(lt, f(1, .25)));
      r.over += col(4, 'a run: the strongest test', 'mint', inA(lt, f(1, .55)));
      r.over += col(5, 'code or SQL only', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    signals: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'scales', n: 'A cheap signal', o: { tilt: 0 } }, { k: 'tool', n: 'Code check: facts', hi: lt >= L[1] && lt < f(1, .55) }, { k: 'model', n: 'Judge: meaning', hi: lt >= f(1, .55) });
      r.over += col(0, 'scores: cheap signals', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'they are not verdicts', 'sand', inA(lt, f(0, .75)));
      r.over += col(3, 'a fact matters: code check', 'mint', inA(lt, f(1, .3)));
      r.over += col(4, 'meaning matters: a judge', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    roles: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ev = lt >= L[1];
      var r = trio(lt, { k: 'app', n: 'Bill-pay bot' }, { k: 'gate', n: ev ? 'Evaluator: after' : 'Guardrail: inline', o: { state: ev ? 'open' : 'closed' }, hi: true }, ev ? { k: 'table', n: 'Reports', o: { rows: 3, cols: 2 } } : { k: 'person', n: 'The user', icon: 'user' });
      r.over += col(0, 'guardrail: before the user', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'a tiny time budget', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'it can block the reply', 'danger', inA(lt, f(0, .85)));
      r.over += col(4, 'evaluator: after, in batches', 'violet', inA(lt, f(1, .3)));
      r.over += col(5, 'heavier: a model judge', 'plain', inA(lt, f(1, .65)));
      r.over += col(6, 'it feeds reports', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    nightly: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'gate', n: map ? 'The guardrail' : 'A constraint', o: { state: 'closed' }, hi: lt < f(1, .5) }, { k: 'table', n: 'payments table', o: { rows: 3, cols: 2 } },
        { k: 'ledger', n: map ? 'The evaluator' : 'Nightly report', o: { rows: 5 }, hi: lt >= f(1, .5) });
      r.over += col(0, 'constraint: at write time', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'nightly report: after', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'constraint: the guardrail', 'mint', inA(lt, f(1, .25)));
      r.over += col(4, 'nightly report: the evaluator', 'mint', inA(lt, f(1, .5)));
      r.over += col(5, 'one rule, both places', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    card: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'A reply', o: { lines: 3 } }, { k: 'tool', n: 'no_card_number', icon: 'file', hi: true }, { k: 'card', n: 'Blocked, logged', tone: 'danger', o: { last4: '4410' } });
      r.over += col(0, 'suite: it scores answers', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'later: a live guardrail', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'false alarms: real bugs', 'danger', inA(lt, f(1, .25)));
      r.over += col(4, 'rules in version control', 'mint', inA(lt, f(1, .6)), 'check');
      r.over += col(5, 'log every time one fires', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    gates: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, rate = lt >= L[1];
      var r = trio(lt, { k: 'tool', n: 'Checks' }, { k: 'gate', n: rate ? 'A watched rate' : 'A hard gate', o: { state: rate ? 'open' : 'closed' }, hi: true }, { k: 'app', n: 'The build' });
      r.over += col(0, 'hard gate: 1 fail stops it', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'a leaked card: fails, always', 'danger', inA(lt, f(0, .75)));
      r.over += col(3, 'other checks: a rate', 'plain', inA(lt, f(1, .25)));
      r.over += col(4, 'the target: a product call', 'violet', inA(lt, f(1, .6)));
      r.over += col(5, 'not a fixed 100%', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'scales', n: 'Signals', o: { tilt: 0 } }, { k: 'tool', n: 'Code guards facts', hi: true }, { k: 'gate', n: 'Guardrail, evaluator', o: { state: 'closed' } });
      r.over += col(0, 'reference scores: signals', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'code guards the facts', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'one rule, two roles', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(4, 'next: LLM as judge', 'plain', inA(lt, f(1, .4)));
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
