/* w11d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d9 · Dataset engineering for fine-tuning: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Step 1: the set of w11d3 (a table) -(U)-> the label trays, -(V)-> a lens that counts the wordings.
   Step 2: the training rows -(U)-> the model <-(V)- the test set; a bar chart shows the learning curve (made-up numbers).
   Step 3: the logs -(V)-> the scrub (your code) -(U)-> clean tickets -(V)-> labeler A, -(U)-> labeler B; both -> the scales.
   Step 4: the LLM -(U)-> new rows -(V)-> the check (a gate) -(U)-> the filter (funnel) <-(V)- the real logs.
   Step 5: the tickets -(V)-> MinHash (chunker) -(U)-> the split (signpost) -(V)-> train, -(U)-> test.
   Step 6: the rows -(U)-> the eval check (gate) <-(V)- the frozen eval sets (vault); the gate -(V)-> train, -(U)-> review.
   Each hub, mirror pair or chain is centred on the stage centre line x = 0 (step 2: the curve and the chart as a pair at
   about x = ± 140); notes stand in two columns at x = ± 270.
   Counts come from one run of ft_data/pipeline.py; kappa from w11/kappa.py. All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var T1 = { set: G.table(-112, 28, 6, 4), trays: G.trays(0, 84), lens: G.lens(0, -28) };
  var T2 = { set: G.table(-168, -42, 6, 4), model: G.model(-56, 14), test: G.table(-168, 70, 3, 4), chart: G.odds(140, 28, 3, 3) };
  var T3 = { logs: G.docs(-224, 0), app: G.app(-112, -56), card: G.card(-112, -126), clean: G.docs(0, 0), a: G.person(112, -56), b: G.person(112, 56), sc: G.scales(224, 0) };
  var T4 = { llm: G.model(-224, -28), rows: G.docs(-112, 28), gate: G.gate(0, -28), fun: G.funnel(112, 28), real: G.docs(0, 84) };
  var T5 = { tix: G.docs(-224, 42), mh: G.chunker(-112, -14), sign: G.signpost(0, 42), train: G.table(112, -14, 4, 4), test: G.table(112, 98, 2, 4) };
  var T6 = { rows: G.table(-112, -56, 6, 4), gate: G.gate(0, 0), vault: G.vault(-112, 56), train: G.table(112, -56, 6, 4), rev: G.person(112, 56) };
  var STEPS = [
    { t: 'Quality, coverage, quantity', short: 'The learning curve', sec: 0 },
    { t: 'Let a learning curve decide', short: 'Scrub and label', sec: 0 },
    { t: 'Scrub, then check the labels', short: 'Rows an LLM writes', sec: 1 },
    { t: 'Check what an LLM writes', short: 'Dedupe and split', sec: 2 },
    { t: 'Dedupe, then split by customer', short: 'Keep eval rows out', sec: 4 },
    { t: 'Keep eval rows out', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  var CX = 0;  // the stage centre line; notes stand in two columns at the same distance left and right of it
  function lcol(items, on, from) { return list(CX - 270, -150, items, on, from); }
  function rcol(items, on, from) { return list(CX + 270, -150, items, on, from); }
  function mid(items, on) { return list(CX, -150, items, on); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  function bins(n) { var b = []; for (var i = 0; i < 6; i++) b.push({ n: n }); return b; }

  // Step 1: good data needs quality, coverage and quantity; the set of w11d3 is clean and balanced, but thin
  function good(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      st: D.Connect(T1.set, T1.trays, { id: 'st', variant: at(1) ? 'solid' : 'dashed' }),
      sl: D.Connect(T1.set, T1.lens, { id: 'sl', variant: at(2) ? 'solid' : 'dashed' })
    };
    var ents = D.Table({ x: T1.set.x, y: T1.set.y, rows: 6, cols: 4, highlight: now(0) }) +
      D.Trays({ x: T1.trays.x, y: T1.trays.y, bins: bins(3), highlight: now(1), dim: !at(1) }) +
      D.Lens({ x: T1.lens.x, y: T1.lens.y, highlight: now(2), dim: !at(2) });
    var over = pill(T1.set, at(1) ? 'the ft_data set: 192 rows' : 'a training set');
    over += lcol([['1. quality: correct, consistent', at(1) ? 'mint' : 'violet'], ['2. coverage: the real kinds of messages', at(2) ? 'danger' : 'violet']], now(0)) +
      rcol([['3. quantity: enough, kept clean', at(1) ? 'mint' : 'violet']], now(0));
    if (at(1)) over += enterG(now(1), P({ x: T1.trays.x + 104, y: T1.trays.y + 26, text: '6 labels, 32 rows each', tone: 'mint' }));
    if (at(2)) over += enterG(now(2), P({ x: T1.lens.x + 118, y: T1.lens.y + 6, text: 'about 24 wordings, 8 times each', tone: 'danger' }));
    var m = mover();
    if (now(1)) { m.go('st', 'r1', 'req'); m.go('st', 'r2', 'req', { delay: 400 }); m.go('st', 'r3', 'req', { delay: 800 }); }
    if (now(2)) { m.go('sl', 'r4', 'req'); m.go('sl', 'r5', 'req', { delay: 500 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Good training data needs quality, coverage and quantity. The ft_data set sorts into six label trays with 32 rows each, so it is clean and balanced. A close look finds only about 24 wordings, each used 8 times, so its coverage is thin.' };
  }

  // Step 2: train on 25, 50 and 100 percent; score each run on the same test set; read the curve
  function curve(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      sm: D.Connect(T2.set, T2.model, { id: 'sm', variant: 'solid' }),
      tm: D.Connect(T2.test, T2.model, { id: 'tm', variant: 'solid' })
    };
    var bars = [{ label: '48', p: .71, t: '71%' }, { label: '96', p: .80, t: '80%' }, { label: '192', p: .86, t: '86%' }];
    var ents = D.Table({ x: T2.set.x, y: T2.set.y, rows: 6, cols: 4, hl: now(0) ? [0, 1] : null, highlight: now(0) }) +
      D.Model({ x: T2.model.x, y: T2.model.y, highlight: now(0) }) +
      D.Table({ x: T2.test.x, y: T2.test.y, rows: 3, cols: 4 }) +
      (at(1) ? D.Odds({ x: T2.chart.x, y: T2.chart.y, gap: 3, max: 90, bars: bars, pct: true, pick: 2, highlight: now(1), enter: now(1) }) : '');
    var over = P({ x: T2.set.x - 44, y: G.under(T2.set), text: 'three runs: 25%, 50%, 100%', tone: 'plain' }) + pill(T2.test, 'the same test set');
    if (at(1)) over += enterG(now(1), P({ x: T2.chart.x + 8, y: T2.chart.y + 62, text: 'rows in training (made-up scores)', tone: 'sand' }));
    if (now(1)) over += mid([['still climbs', 'mint']], true);
    if (at(2)) over += lcol([['climbs: more rows can help', 'mint']], true) + rcol([['flat: fix coverage or labels', 'sand']], true);
    var m = mover();
    if (now(0)) { m.go('sm', 'a1', 'req'); m.go('sm', 'a2', 'req', { delay: 400 }); m.go('tm', 'a3', 'mine', { delay: 900 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Three training runs use 25, 50 and 100 percent of the rows, and each run scores on the same test set. With made-up numbers, 48 rows score 71%, 96 score 80%, and 192 score 86%. A curve that still climbs says more rows can help.' };
  }

  // Step 3: scrub the logs with the placeholders of the live app; two labelers; kappa removes chance agreement
  function labels(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      la: D.Connect(T3.logs, T3.app, { id: 'la', variant: 'solid' }),
      ac: D.Connect(T3.app, T3.clean, { id: 'ac', variant: 'solid' }),
      ca: D.Connect(T3.clean, T3.a, { id: 'ca', variant: at(1) ? 'solid' : 'dashed' }),
      cb: D.Connect(T3.clean, T3.b, { id: 'cb', variant: at(1) ? 'solid' : 'dashed' }),
      as: D.Connect(T3.a, T3.sc, { id: 'as', variant: at(2) ? 'solid' : 'dashed' }),
      bs: D.Connect(T3.b, T3.sc, { id: 'bs', variant: at(2) ? 'solid' : 'dashed' })
    };
    var ents = D.Docs({ x: T3.logs.x, y: T3.logs.y, count: 3 }) +
      D.Card({ x: T3.card.x, y: T3.card.y, mask: true, last4: '1111', mat: 'blue', highlight: now(0) }) +
      D.App({ x: T3.app.x, y: T3.app.y, highlight: now(0) }) +
      D.Docs({ x: T3.clean.x, y: T3.clean.y, count: 2 }) +
      D.Person({ x: T3.a.x, y: T3.a.y, role: 'person', face: 'right', highlight: now(1), dim: !at(1) }) +
      D.Person({ x: T3.b.x, y: T3.b.y, role: 'engineer', face: 'right', highlight: now(1), dim: !at(1) }) +
      D.Scales({ x: T3.sc.x, y: T3.sc.y, tilt: 0, left: 'purple', right: 'purple', highlight: now(2), dim: !at(2) });
    var over = pill(T3.logs, 'support logs') + pill(T3.app, 'scrub') + P({ x: T3.card.x + 106, y: T3.card.y - 2, text: 'card number → [CARD]', tone: 'mint' }) + pill(T3.clean, 'scrubbed tickets');
    if (at(1)) over += enterG(now(1), pill(T3.a, 'labeler A') + pill(T3.b, 'labeler B') + lcol([['the same tickets, no talk', 'plain']], false));
    if (at(2)) over += enterG(now(2), pill(T3.sc, 'kappa: 0.19, weak', 'danger') + rcol([['agree: 85%', 'plain'], ['chance alone: 81%', 'sand']], false));
    var m = mover();
    if (now(0)) { m.go('la', 'p1', 'poison', { delay: 0 }); m.go('ac', 'p2', 'back', { delay: 1200 }); }
    if (now(1)) { m.go('ca', 'q1', 'req'); m.go('cb', 'q2', 'req', { delay: 200 }); }
    if (now(2)) { m.go('as', 'k1', 'mine'); m.go('bs', 'k2', 'mine', { delay: 200 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Support logs pass through a scrub that turns each card number into the placeholder [CARD]. Two labelers then read the same scrubbed tickets without a talk. Scales compare their labels: they agree on 85%, chance alone gives 81%, so kappa is only 0.19.' };
  }

  // Step 4: an LLM writes rows in new styles; a check and a filter; real logs stay the core
  function synth(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      lr: D.Connect(T4.llm, T4.rows, { id: 'lr', variant: 'solid' }),
      rg: D.Connect(T4.rows, T4.gate, { id: 'rg', variant: at(1) ? 'solid' : 'dashed' }),
      gf: at(1) ? D.Connect(T4.gate, T4.fun, { id: 'gf', variant: 'solid' }) : null,
      xf: D.Connect(T4.real, T4.fun, { id: 'xf', variant: at(2) ? 'solid' : 'dashed' })
    };
    var ents = D.Model({ x: T4.llm.x, y: T4.llm.y, mat: 'orange', highlight: now(0) }) +
      D.Docs({ x: T4.rows.x, y: T4.rows.y, count: 3, highlight: now(0) }) +
      D.Gate({ x: T4.gate.x, y: T4.gate.y, state: at(1) ? 'open' : 'closed', highlight: now(1), dim: !at(1) }) +
      D.Funnel({ x: T4.fun.x, y: T4.fun.y, in: 7, out: 3, highlight: now(1), dim: !at(1) }) +
      D.Docs({ x: T4.real.x, y: T4.real.y, count: 3, highlight: now(2), dim: !at(2) });
    var over = pill(T4.llm, 'an LLM writes rows') + pill(T4.rows, 'new rows');
    over += S({ x: -66, y: -110, text: 'autopay brokn AGAIN!!', from: 'none', tail: 'bl' });
    if (at(1)) over += enterG(now(1), pill(T4.gate, 'check each label') + P({ x: T4.fun.x + 104, y: T4.fun.y + 24, text: 'near copies out', tone: 'plain' }));
    if (now(1)) over += lcol([['a rule: one of the six labels', 'plain']], true) + rcol([['an LLM judge', 'plain'], ['a person, on a sample', 'plain']], true);
    if (at(2)) over += enterG(now(2), pill(T4.real, 'real logs: the core', 'mint') + lcol([['round after round: rare cases vanish', 'danger']], false) + rcol([['tag the synthetic rows', 'sand']], false));
    var m = mover();
    if (now(0)) { m.go('lr', 's1', 'req'); m.go('lr', 's2', 'req', { delay: 400 }); m.go('lr', 's3', 'req', { delay: 800 }); }
    if (now(1)) { m.go('rg', 's4', 'req'); m.go('gf', 's5', 'back', { delay: 1200 }); }
    if (now(2)) { m.go('xf', 's6', 'back'); m.go('xf', 's7', 'back', { delay: 500 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'An LLM writes new rows in styles that the logs lack, such as short angry messages with typos. A gate checks each label, with a rule, a judge or a person, and a filter drops near copies. Real logs feed the filter too, as the core of the set.' };
  }

  // Step 5: MinHash finds near copies; a hash of the customer id picks the side
  function split(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      tm: D.Connect(T5.tix, T5.mh, { id: 'tm', variant: 'solid' }),
      ms: D.Connect(T5.mh, T5.sign, { id: 'ms', variant: at(1) ? 'solid' : 'dashed' }),
      st: D.Connect(T5.sign, T5.train, { id: 'st', variant: at(1) ? 'solid' : 'dashed' }),
      se: D.Connect(T5.sign, T5.test, { id: 'se', variant: at(1) ? 'solid' : 'dashed' })
    };
    var ents = D.Docs({ x: T5.tix.x, y: T5.tix.y, count: 3 }) +
      D.Chunker({ x: T5.mh.x, y: T5.mh.y, highlight: now(0) }) +
      D.Signpost({ x: T5.sign.x, y: T5.sign.y, arms: [{ dir: 'V', label: 'train', on: now(1) }, { dir: 'U', label: 'test' }], highlight: now(1), dim: !at(1) }) +
      D.Table({ x: T5.train.x, y: T5.train.y, rows: 4, cols: 4, highlight: now(2), dim: !at(1) }) +
      D.Table({ x: T5.test.x, y: T5.test.y, rows: 2, cols: 4, highlight: now(2), dim: !at(1) });
    var over = pill(T5.tix, 'tickets, scrubbed') + P({ x: T5.mh.x - 30, y: T5.mh.y - 40, text: 'MinHash: 3-word runs → 64 numbers', tone: now(0) ? 'violet' : 'plain' });
    if (now(0)) over += lcol([['269 exact copies out', 'plain']], true) + rcol([['305 near copies out', 'danger']], true);
    if (at(1)) over += enterG(now(1), P({ x: T5.sign.x - 28, y: T5.sign.y + 82, text: 'customer id → hash → 0 to 99', tone: 'violet' }) +
      P({ x: T5.train.x + 100, y: T5.train.y - 10, text: '0 to 79: train', tone: 'mint' }) + P({ x: T5.test.x + 96, y: T5.test.y + 2, text: '90 to 99: test', tone: 'plain' }));
    if (now(1)) over += lcol([['80 to 89: validation', 'plain']], true) + rcol([['one customer, one side', 'mint']], true);
    if (at(2)) over += lcol([['dedupe first, then split', 'mint']], true) + rcol([['else near copies sit on both sides', 'danger']], true);
    var m = mover();
    if (now(0)) { m.go('tm', 'd1', 'req'); m.go('tm', 'd2', 'req', { delay: 300 }); m.go('tm', 'd3', 'req', { delay: 600 }); }
    if (now(1)) { m.go('ms', 'h1', 'mine'); m.go('st', 'h2', 'back', { delay: 1200 }); }
    if (now(2)) { m.go('st', 'h3', 'back'); m.go('se', 'h4', 'back', { delay: 300 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'MinHash cuts each scrubbed ticket into runs of three words and finds near copies fast: 305 leave the set. A signpost then splits by a hash of the customer id, so one customer always lands on one side, train or test.' };
  }

  // Step 6: the frozen eval sets stop copies at a gate; unclear tickets go to a person; 419 clean rows remain
  function leaks(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      rg: D.Connect(T6.rows, T6.gate, { id: 'rg', variant: 'solid' }),
      vg: D.Connect(T6.vault, T6.gate, { id: 'vg', variant: 'solid' }),
      gt: D.Connect(T6.gate, T6.train, { id: 'gt', variant: at(2) ? 'solid' : 'dashed' }),
      gr: at(1) ? D.Connect(T6.gate, T6.rev, { id: 'gr', variant: 'solid' }) : null
    };
    var ents = D.Table({ x: T6.rows.x, y: T6.rows.y, rows: 6, cols: 4 }) +
      D.Vault({ x: T6.vault.x, y: T6.vault.y, highlight: now(0) }) +
      D.Gate({ x: T6.gate.x, y: T6.gate.y, state: at(1) ? 'open' : 'closed', highlight: now(0) }) +
      D.Table({ x: T6.train.x, y: T6.train.y, rows: 6, cols: 4, status: at(2) ? ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'] : null, highlight: now(2), dim: !at(2) }) +
      D.Person({ x: T6.rev.x, y: T6.rev.y, role: 'person', face: 'left', highlight: now(1), dim: !at(1) });
    var over = pill(T6.rows, 'rows after the dedupe') + pill(T6.vault, 'frozen eval sets') + lcol([['6 eval copies out', 'danger']], now(0));
    if (at(1)) over += enterG(now(1), pill(T6.rev, '76 unclear: a person labels', 'sand'));
    if (at(2)) over += enterG(now(2), P({ x: T6.train.x + 6, y: T6.train.y - 58, text: '419 clean rows, chat format', tone: 'mint' }) +
      lcol([['1,200 raw tickets in', 'plain']], false, 1) + rcol([['the same system line as inference', 'mint']], false));
    var m = mover();
    if (now(0)) { m.go('rg', 'e1', 'req'); m.go('vg', 'e2', 'poison', { delay: 300 }); }
    if (now(1)) { m.go('gr', 'e3', 'req'); m.go('gr', 'e4', 'req', { delay: 500 }); }
    if (now(2)) { m.go('gt', 'e5', 'back'); m.go('gt', 'e6', 'back', { delay: 400 }); m.go('gt', 'e7', 'back', { delay: 800 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A gate compares every row with the frozen eval sets in a vault and drops 6 eval copies. 76 unclear tickets go to a person to label. 1,200 raw tickets end as 419 clean training rows in chat format.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [good, curve, labels, synth, split, leaks][s](b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var data = s === 0 ? [['Not checked yet', 'warn'], ['Clean and balanced', 'good'], ['Coverage is thin', 'bad']][b]
      : s === 1 ? (b === 0 ? ['Three runs to compare', 'warn'] : ['More rows can help', 'good'])
      : s === 2 ? ['Real words, scrubbed', 'good']
      : s === 3 ? (b === 0 ? ['New styles, unchecked', 'warn'] : ['New styles, checked', 'good'])
      : s === 4 ? (b === 0 ? ['305 near copies out', 'good'] : ['Deduped', 'good'])
      : (b === 2 ? ['419 clean rows', 'good'] : ['Deduped', 'good']);
    var lab = s < 2 ? ['Set by templates', 'good']
      : s === 2 ? [['Agent tags only', 'warn'], ['Two people label', 'warn'], ['Kappa 0.19: weak', 'bad']][b]
      : s === 3 ? (b === 0 ? ['Unchecked', 'bad'] : ['Checked', 'good'])
      : s === 4 ? ['Checked', 'good']
      : (b === 1 ? ['76 to review', 'warn'] : ['Checked', 'good']);
    var leak = s < 2 ? ['Test set held out', 'good']
      : s === 2 ? ['Not split yet', 'warn']
      : s === 3 ? (b === 0 ? ['Not checked yet', 'warn'] : ['Eval copies out', 'good'])
      : s === 4 ? (b === 0 ? ['Not split yet', 'warn'] : ['Split by customer', 'good'])
      : (b === 0 ? ['6 eval copies out', 'good'] : ['No leaks', 'good']);
    return [['Is the data good?', data[0], data[1]], ['Can we trust the labels?', lab[0], lab[1]], ['Can the test cheat?', leak[0], leak[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d9', title: 'Dataset engineering for fine-tuning', level: 'Intermediate',
    legend: [['ticket or row', '#f3b47f'], ['clean row', '#9fd28f'], ['hash or label', '#b79ce6'], ['personal data or eval copy', '#e5534b', 1]],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.311, "beats": [{"t": 0.5, "d": 6.043, "text": "Good training data needs three things: quality, coverage and quantity. Quality comes first."}, {"t": 7.293, "d": 8.966, "text": "The set from Lesson 95: When fine-tuning is worth it has 192 clean rows, 32 per label. Quality and balance look fine."}, {"t": 17.009, "d": 6.002, "text": "But it has only about 24 wordings, each one used 8 times. Its coverage is thin."}], "rule": ["insight", "Key idea", "Quality first, then coverage, then quantity."]}, {"dur": 26.736, "beats": [{"t": 0.5, "d": 6.54, "text": "Train on 25, 50 and 100 percent of the set. Score each run on the same test set."}, {"t": 7.79, "d": 9.951, "text": "With made-up numbers: 48 rows score 71%, 96 score 80%, and 192 score 86%. The curve still climbs."}, {"t": 18.491, "d": 6.946, "text": "A curve that still climbs says more rows of this kind can help. A flat curve says fix coverage or the labels instead."}], "rule": ["tip", "Tip", "Flat curve: more of the same does not help. Fix coverage or labels."]}, {"dur": 23.656, "beats": [{"t": 0.5, "d": 6.688, "text": "Real logs hold real card numbers. Scrub them with the placeholders of the live app, such as [CARD]."}, {"t": 7.938, "d": 6.144, "text": "Two people label the same tickets, without a talk between them. Kappa removes the agreement that chance gives."}, {"t": 14.832, "d": 7.524, "text": "They agree on 85% of tickets, but kappa is only 0.19. The rare labels need a clearer guideline."}], "rule": ["warn", "Watch out", "If your best labelers cannot agree on a label, the model cannot learn it either."]}, {"dur": 23.315, "beats": [{"t": 0.5, "d": 6.242, "text": "When the logs are thin, an LLM writes new rows: short, angry, or full of typos."}, {"t": 7.492, "d": 7.398, "text": "A rule, a judge or a person checks each label. A filter drops near copies, and copies of eval rows."}, {"t": 15.64, "d": 6.375, "text": "Round after round of model-written data makes rare cases vanish. Keep real data as the core."}], "rule": ["warn", "Watch out", "Keep real data as the core, and tag the synthetic rows."]}, {"dur": 24.738, "beats": [{"t": 0.5, "d": 8.356, "text": "MinHash cuts each ticket into runs of three words, and finds near copies fast. 305 near copies leave the set."}, {"t": 9.606, "d": 6.761, "text": "A hash of the customer id picks train, validation or test. A customer always lands on the same side."}, {"t": 17.117, "d": 6.321, "text": "Remove near copies before the split. Otherwise they sit on both sides, and the test score measures memory."}], "rule": ["tip", "Tip", "Dedupe before you split, and split by customer or by time."]}, {"dur": 21.372, "beats": [{"t": 0.5, "d": 5.681, "text": "Every row close to a frozen eval set leaves training. Here the check removes 6 rows."}, {"t": 6.931, "d": 4.547, "text": "76 unclear tickets go to a review queue, for a person to label."}, {"t": 12.228, "d": 7.844, "text": "1,200 raw tickets end as 419 clean training rows, in chat format, with the same system line as inference."}], "rule": ["next", "Next", "Lesson 98: Build: small fine-tune trains an adapter, then a second one on this clean set."]}]} };
  window.LESSON_STAGE = keep;
})();
