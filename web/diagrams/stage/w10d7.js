/* w10d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d7 · Review: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w10d7.tour.json). The bill-pay bot is the hub: Mia -(-V)-> Bot; `in` (the model, a vote, the defaults, an answer) -(-U)-> Bot
   -(-U)-> `near` (a gate, a timeout, the payment tool) -(-U)-> `far`, and `near` -(-V)-> `low`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. move: another place in one step (the model is wider than a form)
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'], move: { 0: { in: [146, 56] }, 1: { in: [146, 56] } } },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'], move: { 0: { in: [112, 85] }, 1: { in: [112, 85] } } }
  };
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, gate: G.gate, vault: G.vault, watch: G.stopwatch, tool: G.tool, docs: G.docs, table: function (x, y) { return G.table(x, y, 3, 2); } };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, gate: D.Gate, vault: D.Vault, watch: D.Stopwatch, tool: D.Tool, docs: D.Docs, table: D.Table };
  var SIDE = { form: [38, 44] }, TOP = { gate: 72, watch: 44, tool: 44 }, HIGH = { vault: 38 };   // how far a note stands from the centre: beside `in`, above `near`, above `far`
  var MIA = ['Mia', 'person', { role: 'customer', cut: 'bob', hair: '#5A3A28', shirt: '#6F87B0', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var BOT = ['Bill-pay bot', 'app'], BANK = ['Payments', 'vault'], MODEL = ['Small model', 'model'];
  var MH = ['mh', 'who', 'hub'], HI = ['hi', 'hub', 'in'], HN = ['hn', 'hub', 'near', 'end', 'V'], NF = ['nf', 'near', 'far', 'end', 'V'], NL = ['nl', 'near', 'low', 'end', 'V'];
  var STEP = [
    { t: 'One request, every layer', obj: { who: MIA, hub: BOT, near: ['Payment gate', 'gate', { state: 'open' }], far: BANK, low: ['Logs', 'ledger', { rows: 6 }], in: MODEL }, links: [MH, HI, HN, ['nf', 'far', 'near', 'both', 'V'], NL],
      label: 'Mia asks the bill-pay bot to pay a bill and pastes an email. The model believes the false payee in the email. The payment gate does not know the payee and blocks the payment.',
      beats: [
        { hi: 'who', hot: 'mh', ask: 'Please pay this power bill.', go: [['mh', 'req']] },
        { hi: 'hub', hot: 'hi', note: { hub: ['mask, check, route', 'mint'] }, go: [['hi', 'req']] },
        { hi: 'in', hot: 'hi', note: { in: ['a false payee', 'danger'] }, go: [['hi', 'poison', 0, 1]] },
        { hi: 'near', hot: 'hn', set: { near: { state: 'closed' } }, note: { near: ['unknown payee', 'danger'], far: ['no money moves', 'mint'] }, go: [['hn', 'poison']] }] },
    { t: 'The model proposes, code pays', obj: { who: MIA, hub: BOT, near: ['Payment tool', 'tool'], far: BANK, low: ['Bill', 'docs'], in: MODEL }, links: [MH, HI, HN, NF, ['nl', 'near', 'low', 'both', 'V']],
      label: 'The model only proposes a payment. The payment tool pays one time for each key. A new key finds nothing left to pay on the bill, so the tool refuses. The bot also claims a payment that did not happen, and a check removes the claim.',
      beats: [
        { hi: 'in near', hot: 'hi hn', note: { in: ['only proposes', 'violet'] }, go: [['hi', 'mine', 0, 1], ['hn', 'mine', 1000]] },
        { hi: 'near', hot: 'hn', note: { near: ['same key: no', 'sand'], far: ['paid one time', 'mint'] }, go: [['hn', 'mine']] },
        { hi: 'low', hot: 'hn nl', note: { near: ['new key: no', 'danger'], low: ['$0.00 left', 'violet'] }, go: [['hn', 'mine'], ['nl', 'mine', 1000]] },
        { hi: 'hub', hot: 'mh', bot: ['I paid your bill.', 'bad'], note: { hub: ['claim removed', 'mint'] }, go: [['mh', 'poison', 0, 1]] }] },
    { t: 'Two gates before a release', obj: { who: MIA, hub: BOT, near: ['Two eval gates', 'gate', { state: 'open' }], far: ['Main results', 'ledger', { rows: 7 }], low: ['Eval set', 'table', { rows: 3, cols: 2 }], in: ['Vote', 'form', { rows: [r('up'), r('down')] }] },
      links: [MH, ['hi', 'hub', 'in', 'end'], ['hn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']],
      label: 'Mia votes the false claim down, and it becomes a test. A change passes 7 of 10 tests: the gate that compares with main opens, and the gate with a fixed bar blocks it.',
      beats: [
        { hi: 'who in low', hot: 'mh hi', set: { in: { rows: [r('up'), r('down', 'bad')] }, low: { hl: 2 } }, note: { low: ['one new test', 'violet'] }, go: [['mh', 'mine'], ['hi', 'mine', 1000]] },
        { hi: 'near far', hot: 'nf nl', note: { far: ['7 of 10', 'sand'], near: ['also 7 of 10', 'mint'] }, go: [['nf', 'msg'], ['nl', 'msg']] },
        { hi: 'near', hot: 'hn', set: { near: { state: 'closed' } }, note: { near: ['70%, under 80%', 'danger'] }, go: [['hn', 'poison']] }] },
    { t: 'The quiet defaults', obj: { who: MIA, hub: BOT, near: ['Wait time', 'watch', { value: .1 }], far: MODEL, low: ['Your settings', 'docs'], in: ['Defaults', 'form', { rows: [{}, {}] }] },
      links: [MH, HI, ['hn', 'hub', 'near', 'both', 'V'], ['nf', 'near', 'far', 'both', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'A model call hangs for up to 600 seconds, and the library tries again two times. Your own settings bring this down to 30 seconds and no hidden retries.',
      beats: [
        { hi: 'near', hot: 'hn nf', set: { near: { value: .95 } }, note: { near: ['up to 600 s', 'danger'] }, go: [['hn', 'req'], ['nf', 'req', 1000]] },
        { hi: 'in', hot: 'hi hn', set: { in: { rows: [r('600 s', 'bad'), r('2 tries', 'bad')] } }, note: { in: ['2 more tries', 'danger'] }, go: [['hn', 'poison'], ['hn', 'poison', 500]] },
        { hi: 'low near', hot: 'nl', set: { near: { value: .15 } }, note: { low: ['30 s, no retries', 'mint'], near: ['at most 30 s', 'mint'] }, go: [['nl', 'back']] }] },
    { t: 'Tell it in four moves', obj: { who: MIA, hub: BOT, near: ['Payment gate', 'gate', { state: 'open' }], far: BANK, low: ['Logs', 'ledger', { rows: 9 }], in: ['Your answer', 'form', { rows: [{}, {}, {}, {}] }] }, links: [MH, ['hi', 'hub', 'in', 'end'], HN, NF, NL],
      label: 'Mia names the right payee and says yes, and the gate lets the payment run. Your answer in an interview has four moves: the idea, the layers, one number and the limit.',
      beats: [
        { hi: 'who near', hot: 'mh hn nf', ask: 'Yes, pay ELECTRIC-CO $120.', note: { near: ['known payee', 'mint'], far: ['paid', 'mint'] }, go: [['mh', 'req'], ['hn', 'back', 1000], ['nf', 'back', 2000]] },
        { hi: 'in', hot: 'hi', set: { in: { rows: [r('idea', 'ok'), r('layers', 'ok'), r('number', 'ok'), r('limit', 'ok')] } }, note: { in: ['181 words, 61 s', 'violet'] }, go: [['hi', 'msg']] },
        { hi: 'near', hot: '', note: { near: ['only what it checks', 'sand'] } }] },
    { t: 'When to review, and dos and don’ts', obj: { who: MIA, hub: BOT, near: ['Payment gate', 'gate', { state: 'open' }], far: BANK, low: ['Eval set', 'table', { rows: 3, cols: 2 }], in: ['A change', 'form', { rows: [r('prompt'), r('model'), r('library')] }] }, links: [MH, ['hi', 'in', 'hub', 'end'], HN, NF, ['nl', 'low', 'near', 'end', 'V']],
      label: 'An app that only writes a draft needs a short look. An app that can pay needs a gate in code before the money. After each change of the prompt, the model or a library, the tests run again.',
      beats: [
        { hi: 'who hub', hot: 'mh', note: { hub: ['only a draft', 'mint'] }, go: [['mh', 'back', 0, 1]] },
        { hi: 'near', hot: 'hn', note: { near: ['before the money', 'violet'], hub: null }, go: [['hn', 'mine']] },
        { hi: 'in low', hot: 'hi nl', set: { in: { rows: [r('prompt', 'ok'), r('model'), r('library')] } }, note: { low: ['runs again', 'mint'] }, go: [['hi', 'mine'], ['nl', 'msg', 1000]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = FORM[phone ? 'phone' : 'wide']; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot[0], tone: q.bot[1], k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var p = (F.move && F.move[s] || {})[k] || F[k]; O[k] = OUT[A.obj[k][1]](p[0], p[1]); });
    var links = A.links.map(function (l) {
      return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[5] ? 'cut' : hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: phone && l[4] || 'U' }).svg;
    }).join('');
    var ents = IDS.map(function (k) {
      var o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], phone: phone }, A.obj[k][2], opt[k]);
      if (A.obj[k][1] === 'model' && hi[k]) o.glow = true;
      if (A.obj[k][1] === 'person') o.face = (o.x < O.hub.x) ? 'right' : 'left';
      return DRAW[A.obj[k][1]](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of `in` at its left side, the note of a high thing at `far` above it; on the phone the note of `near` above it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var o = O[k], kind = A.obj[k][1], x = o.x, y = G.under(o) + 23;
      if (k === 'in' && SIDE[kind]) { x = o.x - SIDE[kind][0] - wide(q.t) / 2; y = o.y + SIDE[kind][1]; }
      if (!phone && k === 'far' && HIGH[kind]) y = o.y - HIGH[kind];
      if (phone && k === 'near') y = o.y - TOP[kind];
      if (phone) x = Math.max(-172 + wide(q.t) / 2, Math.min(172 - wide(q.t) / 2, x));
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w10d7', title: 'Review', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['allowed', '#9fd28f'], ['proposal or vote', '#b79ce6'], ['results', '#efb041', 1], ['false or blocked', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 20.747, "beats": [{"t": 0.5, "d": 4.914, "text": "Mia asks the bot to pay her power bill, and pastes an email from the biller."}, {"t": 6.164, "d": 4.101, "text": "The first layers hide card numbers, check the text, and pick a small model."}, {"t": 11.015, "d": 3.087, "text": "But the email names a false payee, and the model believes it."}, {"t": 14.853, "d": 4.594, "text": "The payment gate is code, it does not know this payee, and it blocks the payment."}], "rule": ["warn", "The trap", "A model can believe any text that it reads. So a check in code stands before the money."]}, {"dur": 20.09, "beats": [{"t": 0.5, "d": 3.971, "text": "The model only proposes a payment, and the code of the tool decides."}, {"t": 5.221, "d": 4.145, "text": "After a timeout, the same key comes back, and the tool does not pay again."}, {"t": 10.116, "d": 3.926, "text": "A new key finds nothing left to pay on the bill, so the tool refuses."}, {"t": 14.792, "d": 3.998, "text": "Sometimes the model only says that it paid, and a check removes that claim."}], "rule": ["tip", "Rule", "The model proposes. Code pays."]}, {"dur": 15.832, "beats": [{"t": 0.5, "d": 4.152, "text": "Mia votes that false claim down, and it becomes a test in the set."}, {"t": 5.402, "d": 5.08, "text": "A change passes 7 of 10 tests, the same as main, so the first gate opens."}, {"t": 11.232, "d": 3.3, "text": "The second gate wants 80%, so it stops the change."}], "rule": ["insight", "Key idea", "One gate stops a new drop. The other stops an old failure."]}, {"dur": 16.621, "beats": [{"t": 0.5, "d": 4.585, "text": "One day, a model call hangs, and Mia can wait up to 600 seconds."}, {"t": 5.835, "d": 4.455, "text": "The library then tries two more times, because nobody changed its defaults."}, {"t": 11.04, "d": 4.281, "text": "So you write each value down: 30 seconds, and no hidden retries."}], "rule": ["warn", "The trap", "A default that you never wrote down is not a choice."]}, {"dur": 16.972, "beats": [{"t": 0.5, "d": 4.684, "text": "Now Mia names the right payee and says yes, so the gate lets the payment run."}, {"t": 5.934, "d": 5.419, "text": "In an interview, tell this story in four moves: idea, layers, one number, limit."}, {"t": 12.103, "d": 3.569, "text": "The limit is honest: the gate stops only what it checks."}], "rule": ["next", "Rule", "The idea, the layers, one number, the limit."]}, {"dur": 13.8, "beats": [{"t": 0.5, "d": 2.973, "text": "An app that only writes a draft needs just a short look."}, {"t": 4.223, "d": 3.687, "text": "An app that can pay needs a gate in code before the money."}, {"t": 8.66, "d": 3.84, "text": "After each change of the prompt or the model, the tests run again."}], "rule": ["tip", "Tip", "Keep each bad request as a test."]}]} };
  window.LESSON_STAGE = keep;
})();
