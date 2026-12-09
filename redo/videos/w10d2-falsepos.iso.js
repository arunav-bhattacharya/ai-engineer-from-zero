/* House 3D frames for "False positives, and what guardrails cannot do" (w10d2-falsepos).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   A smoke detector that beeps at toast: a guardrail that blocks fair requests. Bars show how one total hides a rule. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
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
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins],
    // Week 10: backends, deploys, budgets and secrets.
    server: [function (x, y) { return G.server(x, y); }, D.Server], container: [G.container, D.Container], gauge: [G.gauge, D.Gauge],
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], hourglass: [G.hourglass, D.Hourglass] };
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


  var BEAT = { ask: 'Blocks good requests too?', orderid: 'An order number', toast: 'A detector that beeps at toast', habits: 'Three habits', measure: 'Measure false positives', perrule: 'One total hides a rule', cannot: 'What guardrails cannot do', limits: 'Hard limits in code', moral: 'A false positive is a bug' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A fair request', o: { role: 'customer', face: 'right' } }, { k: 'gate', n: 'Guardrail', o: { state: 'closed' }, tone: lt >= L[1] ? 'danger' : 'plain', hi: true }, { k: 'app', n: 'Bill-pay bot' });
      if (lt >= L[1]) r.packets = '';
      r.over += col(0, 'never misses a bad one', 'mint', inA(lt, f(0, .3)));
      r.over += col(1, 'blocks good ones too?', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'a production bug', 'danger', inA(lt, f(1, .35)));
      r.over += col(4, 'false positive: fair, but blocked', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    orderid: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[2];
      var r = trio(lt, { k: 'receipt', n: 'Order 7302 1184 ...' }, { k: 'gate', n: fix ? 'Regex + Luhn' : 'Rough card regex', o: { state: fix ? 'open' : 'closed' }, tone: fix ? 'mint' : 'danger', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, '16 digits: a card?', 'sand', inA(lt, f(0, .6)));
      r.over += col(1, '"remove your card number"', 'danger', inA(lt, f(1, .6)));
      r.over += col(3, 'Luhn: a checksum', 'violet', inA(lt, f(2, .5)));
      r.over += col(4, 'real cards pass it', 'mint', inA(lt, f(2, .75)), 'check');
      r.over += col(5, 'most random numbers fail', 'plain', inA(lt, f(2, .92)));
      return r;
    },

    toast: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'A fair request' : 'Cook makes toast' }, { k: 'gate', n: map ? 'Guardrail' : 'Smoke detector', o: { state: 'closed' }, tone: 'danger', hi: true }, { k: 'form', n: map ? 'A false positive' : 'A beep' });
      r.over += col(0, 'never misses a fire', 'mint', inA(lt, f(0, .6)));
      r.over += col(1, 'still broken', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'toast = a fair request', 'violet', inA(lt, f(1, .4)));
      r.over += col(4, 'beep = a false positive', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    habits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gate', n: 'Guardrail', o: { state: 'open' } }, { k: 'ledger', n: 'guard_log.jsonl', hi: lt >= L[1] && lt < f(1, .55) }, { k: 'gauge', n: 'Trigger rate', o: { value: .3 }, hi: lt >= f(1, .55) && lt < L[2] });
      r.over += col(0, '1: version your rules', 'violet', inA(lt, f(0, .5)));
      r.over += col(1, '2: log rule + version', 'violet', inA(lt, f(1, .2)));
      r.over += col(2, 'never the raw text', 'danger', inA(lt, f(1, .38)));
      r.over += col(3, '3: watch trigger rates', 'violet', inA(lt, f(1, .55)));
      r.over += col(4, 'a jump: a rule or traffic changed', 'sand', inA(lt, f(1, .85)));
      r.over += col(5, 'guards.py: RULES_VERSION, log', 'mint', inA(lt, f(2, .5)), 'check');
      return r;
    },

    measure: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Your test set', o: { rows: 4 } }, { k: 'gate', n: 'Guardrail', o: { state: 'open' }, hi: true }, { k: 'receipt', n: 'Refusals', hi: lt >= f(1, .55) });
      r.over += col(0, 'answer-type: all fair', 'mint', inA(lt, f(1, .3)));
      r.over += col(1, 'the bot must answer them', 'plain', inA(lt, f(1, .45)));
      r.over += col(2, 'count the refusals', 'sand', inA(lt, f(1, .65)));
      r.over += col(3, 'each one: a false positive', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    perrule: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .3) ? 1 : 2;
      var B = [{ label: 'all rules', p: .01, t: '1%' }, { label: 'new rule', p: .33, t: '1 in 3' }];
      var r = bars(lt, { n: 'AutoPay questions', rows: 3 }, B.slice(0, n), 'blocked', lt >= f(1, .3));
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .6), L[1]));
      r.over += col(0, 'not always', 'danger', inA(lt, f(1, .05)));
      r.over += col(1, 'track the rate per rule', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    cannot: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, brk = lt >= L[2];
      var r = trio(lt, { k: 'person', n: brk ? 'Clever words' : 'An attacker', o: { role: 'person', face: 'right' } }, { k: 'gate', n: brk ? 'A model check' : 'Guardrail', o: { state: lt >= f(0, .6) ? 'open' : 'closed' }, tone: 'danger', hi: true }, { k: 'app', n: 'Bill-pay bot' });
      r.over += col(0, 'clear, known patterns', 'mint', inA(lt, f(0, .3)));
      r.over += col(1, 'weak against rephrasing', 'danger', inA(lt, f(0, .8)));
      r.over += col(2, '95% caught: a failing grade', 'danger', inA(lt, f(1, .4)));
      r.over += col(3, 'adaptive attacks win', 'sand', inA(lt, f(1, .85)));
      r.over += col(5, 'words can fool a model check', 'violet', inA(lt, f(2, .75)));
      return r;
    },

    limits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'gate', n: 'Hard limits in code', o: { state: 'closed' }, hi: lt < L[2] }, { k: 'tool', n: 'pay_bill', hi: lt >= L[2] });
      r.over += col(0, 'permissions: tools per route', 'plain', inA(lt, f(0, .75)));
      r.over += col(1, 'limits: amounts, payees, rates', 'plain', inA(lt, f(1, .35)));
      r.over += col(2, 'money moves: a human approves', 'sand', inA(lt, f(1, .85)));
      r.over += col(4, 'not only: an injection?', 'plain', inA(lt, f(2, .7)));
      r.over += col(5, 'ask: does the action break policy?', 'violet', inA(lt, f(2, .92)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gate', n: 'Versioned rules', o: { state: 'open' } }, { k: 'ledger', n: 'Every trigger' }, { k: 'gauge', n: 'Rate per rule', o: { value: .3 }, hi: true });
      r.over += col(0, 'a false positive: a bug', 'danger', inA(lt, f(0, .25)));
      r.over += col(1, 'version, log, measure', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(2, 'hard limits in code', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(4, 'next: Prompt injection', 'plain', inA(lt, f(1, .3)));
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
