/* w09d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d7 · Review: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w09d7.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34] };
  var OLIVIA = ['Olivia', 'person', { role: 'engineer', cut: 'bob', hair: '#8A5A44', shirt: '#6E9A9C', skin: 'light' }];
  var VICTOR = ['Victor', 'person', { role: 'engineer', cut: 'short', hair: '#2F2A2A', shirt: '#7E4F5F', skin: 'tan' }];
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'long', hair: '#23201F', shirt: '#B5677A', skin: 'tan' }];
  var M = function (name, mat) { return [name, 'model', { mat: mat || 'blue' }]; }, r = function (label, mark) { return { label: label, mark: mark }; };
  var AGENT = ['Agent', 'app'], BANK = ['Bank', 'vault'], AI = M('AI model'), LIST = function (name, rows) { return [name, 'form', { rows: rows }]; };
  var STEP = [
    { t: 'Five questions for one payment', obj: { hub: AGENT, tr: CUST, tl: BANK, bl: VICTOR, br: LIST('Questions', [{}, {}, {}]) },
      links: [['ch', 'tr', 'hub', 'both'], ['hb', 'hub', 'tl'], ['vh', 'bl', 'hub'], ['qh', 'br', 'hub']],
      label: 'The demo runs with one good request. Then a real customer sends a payment. Victor asks one question at each stop of its way to the bank.',
      beats: [
        { hi: 'hub', hot: 'hb', note: { hub: ['demo: perfect', 'mint'] }, go: [['hb', 'back']] },
        { hi: 'tl tr', hot: 'ch hb', ask: 'Pay my power bill', note: { tl: ['who checks?', 'danger'] }, go: [['ch', 'req'], ['hb', 'req', 900]] },
        { hi: 'bl br', hot: 'vh', set: { br: { rows: [r('calls? yes?'), r('crash? log?'), r('tests?')] } }, note: { br: ['5 questions', 'violet'] }, go: [['vh', 'mine']] }] },
    { t: 'Who calls the tools?', obj: { hub: ['Tool server', 'tool'], tl: CUST, tr: AI, bl: LIST('Bill', [{}, {}]), br: OLIVIA },
      links: [['ch', 'tl', 'hub'], ['mh', 'tr', 'hub'], ['bh', 'bl', 'hub'], ['oh', 'br', 'hub']],
      label: 'The login gives the customer number to the tool server. The model gives only a bill and an amount. A note in the bill names another customer, and it changes nothing.',
      beats: [
        { hi: 'tl', hot: 'ch', note: { tl: ['login: u-100', 'mint'] }, go: [['ch', 'back']] },
        { hi: 'tr', hot: 'mh', note: { tr: ['bill, amount', 'violet'] }, go: [['mh', 'mine']] },
        { hi: 'bl hub', hot: 'bh', set: { bl: { rows: [r('$84.20'), r('user 7', 'bad')] } }, note: { bl: ['a strange note', 'danger'], hub: ['still u-100', 'mint'] }, go: [['bh', 'poison']] }] },
    { t: 'Who says yes?', obj: { hub: ['Gate', 'tool'], tl: AI, bl: CUST, tr: BANK, br: OLIVIA },
      links: [['mh', 'tl', 'hub'], ['hc', 'hub', 'bl', 'both'], ['hb', 'hub', 'tr'], ['oh', 'br', 'hub']],
      label: 'The model asks for a payment, and the gate holds it. The customer says yes to this amount. A request with another amount finds no yes, and the bank gets nothing.',
      beats: [
        { hi: 'tl hub', hot: 'mh', note: { tl: ['$84.20', 'violet'] }, go: [['mh', 'mine']] },
        { hi: 'bl tr', hot: 'hc hb', note: { bl: ['yes: $84.20', 'mint'] }, go: [['hc', 'mine'], ['hc', 'back', 900, 1], ['hb', 'back', 1900]] },
        { hi: 'tl hub', hot: 'mh', note: { tl: ['$842.00', 'danger'], hub: ['no yes for it', 'danger'], tr: ['gets nothing', 'sand'] }, go: [['mh', 'poison']] }] },
    { t: 'What survives a crash?', obj: { hub: ['Program', 'app'], tl: LIST('Saved steps', [{}, {}, {}]), tr: BANK, br: ['Key', 'docs'], bl: OLIVIA },
      links: [['sh', 'tl', 'hub', 'both'], ['hb', 'hub', 'tr', 'both'], ['kh', 'br', 'hub'], ['oh', 'bl', 'hub']],
      label: 'The program pays and stops before it can save the step. A new program sends the payment again. The bank sees the same key and answers with the first payment.',
      beats: [
        { hi: 'hub tr', hot: 'hb', set: { tl: { rows: [r('find', 'ok'), r('yes', 'ok'), r('pay')] } }, note: { hub: ['it stops here', 'danger'], tr: ['paid', 'mint'] }, go: [['hb', 'back']] },
        { hi: 'tl hub', hot: 'sh hb', set: { tl: { rows: [r('find', 'ok'), r('yes', 'ok'), r('pay', 'bad')] } }, note: { hub: ['new program', 'violet'] }, go: [['sh', 'mine'], ['hb', 'mine', 900]] },
        { hi: 'br tr', hot: 'kh hb', set: { tl: { rows: [r('find', 'ok'), r('yes', 'ok'), r('pay', 'ok')] } }, note: { tr: ['paid one time', 'mint'], br: ['the same', 'mint'] }, go: [['kh', 'mine'], ['hb', 'back', 900, 1]] }] },
    { t: 'The log and the tests', obj: { hub: LIST('Log', [{}, {}, {}]), tl: AGENT, tr: LIST('Table', [{}]), br: ['Test', 'tool'], bl: OLIVIA },
      links: [['ah', 'tl', 'hub'], ['oh', 'bl', 'hub', 'both'], ['ht', 'hub', 'tr'], ['bh', 'br', 'hub']],
      label: 'The request, the yes and the payment write one line each, with the same number. One search brings back all three. The test counts the rows in the table.',
      beats: [
        { hi: 'tl hub', hot: 'ah', set: { hub: { rows: [r('7 asked'), r('7 yes'), r('7 paid')] } }, note: { hub: ['one number', 'violet'] }, go: [['ah', 'mine'], ['ah', 'mine', 400], ['ah', 'mine', 800]] },
        { hi: 'bl', hot: 'oh', note: { bl: ['search: 7', 'mint'] }, go: [['oh', 'req'], ['oh', 'back', 1000, 1]] },
        { hi: 'br tr', hot: 'ht', set: { tr: { rows: [r('1 row', 'ok')] } }, note: { br: ['counts rows', 'violet'] } }] },
    { t: 'One agent or a team?', obj: { hub: ['Your code', 'app'], tl: AGENT, bl: M('Worker 1', 'purple'), br: M('Worker 2', 'purple'), tr: BANK },
      links: [['ah', 'tl', 'hub'], ['w1', 'bl', 'hub'], ['w2', 'br', 'hub'], ['hb', 'hub', 'tr']],
      label: 'A payment goes from step to step, so one agent does it. Research splits into parts, so a team works at the same time. Only one place in the code can pay.',
      beats: [
        { hi: 'tl', hot: 'ah', note: { tl: ['step by step', 'mint'] }, go: [['ah', 'mine']] },
        { hi: 'bl br', hot: 'w1 w2', note: { bl: ['part 1', 'violet'], br: ['part 2', 'violet'] }, go: [['w1', 'mine'], ['w2', 'mine']] },
        { hi: 'hub tr', hot: 'hb', note: { hub: ['the only payer', 'mint'] }, go: [['hb', 'back']] }] },
    { t: 'The review of a pull request', obj: { hub: LIST('Pull request', [{}, {}, {}]), bl: OLIVIA, tl: VICTOR, tr: LIST('Log', [{}]), br: ['Test', 'tool'] },
      links: [['oh', 'bl', 'hub'], ['vh', 'tl', 'hub', 'both'], ['hl', 'hub', 'tr'], ['ht', 'hub', 'br']],
      label: 'Olivia sends a link for each question, and Victor opens it. The log and the test do not prove anything. She repairs both, and all five links hold.',
      beats: [
        { hi: 'bl tl', hot: 'oh vh', set: { hub: { rows: [r('1 - 3', 'ok'), r('4 log'), r('5 test')] } }, note: { bl: ['5 links', 'violet'] }, go: [['oh', 'mine'], ['vh', 'mine', 900, 1]] },
        { hi: 'tr br', hot: 'hl ht', set: { hub: { rows: [r('1 - 3', 'ok'), r('4 log', 'bad'), r('5 test', 'bad')] } }, note: { tr: ['no person', 'danger'], br: ['only the reply', 'danger'] }, go: [['hl', 'poison'], ['ht', 'poison']] },
        { hi: 'hub', hot: 'hl ht', set: { hub: { rows: [r('1 - 3', 'ok'), r('4 log', 'ok'), r('5 test', 'ok')] }, tr: { rows: [r('person', 'ok')] } }, note: { tr: ['repaired', 'mint'], br: ['reads the table', 'mint'] }, go: [['hl', 'back'], ['ht', 'back']] }] },
    { t: 'When to review again', obj: { hub: AGENT, tl: M('New model', 'purple'), tr: LIST('Proofs', [{}, {}]), bl: OLIVIA, br: CUST },
      links: [['mh', 'tl', 'hub'], ['ht', 'hub', 'tr', 'both'], ['oh', 'bl', 'hub'], ['hc', 'hub', 'br']],
      label: 'A new model comes in, and the old proofs do not fit. The tests run again. Only then the agent goes back to the customers.',
      beats: [
        { hi: 'tl tr', hot: 'mh', set: { tr: { rows: [r('yes', 'bad'), r('tests', 'bad')] } }, note: { tr: ['too old', 'danger'] }, go: [['mh', 'mine']] },
        { hi: 'tr', hot: 'ht', set: { tr: { rows: [r('yes', 'ok'), r('tests', 'ok')] } }, note: { tr: ['new runs', 'mint'] }, go: [['ht', 'req'], ['ht', 'back', 1000, 1]] },
        { hi: 'br', hot: 'hc', note: { br: ['now again', 'mint'] }, go: [['hc', 'back']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['tl', 'tr', 'hub', 'bl', 'br'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var g = KIND[A.obj[k][1]][0]; O[k] = (g.call ? g : G[g])(F[k][0], F[k][1]); });
    var links = A.links.map(function (l) { return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg; }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k] }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return D[KIND[kind][1]](o);
    }).join('');
    var box = F.viewBox, wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object, inside the frame; in the wide form the note of a low object stands at its inner side,
    // on the phone the note of a high object stands over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var w = wide(q.t) / 2, x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, O[k].x));
      var low = !phone && (k === 'bl' || k === 'br'), y = G.under(O[k]) + 23;
      if (low) { x = O[k].x + (k === 'bl' ? 1 : -1) * ((KIND[A.obj[k][1]][2] > 39 && A.obj[k][1] !== 'person' ? 48 : 38) + w); y = O[k].y + 42; }
      if (phone && k.charAt(0) === 't') y = O[k].y - KIND[A.obj[k][1]][2];
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w09d7', title: 'Review', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good', '#9fd28f'], ['request or data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.48, "beats": [{"t": 0.5, "d": 3.247, "text": "The demo runs with one good request, and all looks right."}, {"t": 4.497, "d": 4.146, "text": "Now a real customer sends a payment, and nobody watches the way to the bank."}, {"t": 9.394, "d": 3.787, "text": "Victor stands at this way and asks one question at each stop."}], "rule": ["insight", "Key idea", "Follow one payment. A list of topics hides the gaps."]}, {"dur": 15.731, "beats": [{"t": 0.5, "d": 4.098, "text": "The customer logs in, and the login gives the customer number to the server."}, {"t": 5.348, "d": 3.517, "text": "The model asks for a tool, with a bill and an amount."}, {"t": 9.615, "d": 4.816, "text": "A note in the bill names another customer, and the server does not read it as a user."}], "rule": ["insight", "Key idea", "The model never fills in who the customer is."]}, {"dur": 13.462, "beats": [{"t": 0.5, "d": 2.734, "text": "The model asks for a payment, and the gate holds it."}, {"t": 3.984, "d": 2.408, "text": "The customer sees the amount and says yes."}, {"t": 7.142, "d": 5.02, "text": "A second request has another amount. The gate finds no yes, and the bank gets nothing."}], "rule": ["next", "Rule", "One yes for one exact request."]}, {"dur": 14.18, "beats": [{"t": 0.5, "d": 3.429, "text": "The program pays, and it stops before it can save this step."}, {"t": 4.679, "d": 3.801, "text": "A new program reads the saved steps and sends the payment again."}, {"t": 9.229, "d": 3.651, "text": "The bank sees the same key, and it answers with the first payment."}], "rule": ["warn", "The trap", "Saved steps alone do not stop a second payment. The key does."]}, {"dur": 15.303, "beats": [{"t": 0.5, "d": 5.521, "text": "The request, the yes and the payment each write one line, with the same number."}, {"t": 6.771, "d": 2.411, "text": "One search brings back the full story."}, {"t": 9.932, "d": 4.072, "text": "The test does not ask the agent. It counts the rows in the table."}], "rule": ["tip", "Tip", "Write the refused requests too. They show who tries."]}, {"dur": 13.339, "beats": [{"t": 0.5, "d": 3.211, "text": "A payment goes from step to step, so one agent does it."}, {"t": 4.461, "d": 3.945, "text": "Research splits into parts, so a team works on them at the same time."}, {"t": 9.156, "d": 2.882, "text": "In both cases, only one place in your code can pay."}], "rule": ["insight", "Key idea", "The shape of the work decides."]}, {"dur": 13.888, "beats": [{"t": 0.5, "d": 3.716, "text": "Olivia sends a link for each question, and Victor opens it."}, {"t": 4.966, "d": 3.969, "text": "Two links do not prove anything: the log and the test."}, {"t": 9.684, "d": 2.904, "text": "She repairs both, and now all five links hold."}], "rule": ["next", "Rule", "No proof means a hole. Write it down."]}, {"dur": 11.693, "beats": [{"t": 0.5, "d": 3.69, "text": "A new model comes in, and the old proofs do not fit any longer."}, {"t": 4.94, "d": 2.236, "text": "The tests run again with the new model."}, {"t": 7.925, "d": 2.468, "text": "Only then the agent goes back to the customers."}], "rule": ["next", "Rule", "A proof is for one version of the agent."]}]} };
  window.LESSON_STAGE = keep;
})();
