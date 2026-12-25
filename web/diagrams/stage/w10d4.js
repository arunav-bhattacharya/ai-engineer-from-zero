/* w10d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d4 · PII and privacy: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w10d4.tour.json). A star, with the places of w07d3: the bill app in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. The customer stands at `tr` in each step. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: the bubble of the person at `tr` and of the app, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'], bot: [10, -126, 180, 'none'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'], bot: [14, -128, 140, 'none'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 40], scales: ['scales', 'Scales', 40],
    ledger: ['ledger', 'Ledger', 34], receipt: ['receipt', 'Receipt', 40], card: ['card', 'Card', 38], globe: ['globe', 'Globe', 40] };
  var ZOE = ['Customer', 'person', { role: 'customer', cut: 'bob', hair: '#B08A5A', shirt: '#8A7BA8', skin: 'light', wears: 'jumper' }];
  var APP = ['Bill app', 'app'], LLM = ['Model', 'model'], LOG = ['Log', 'ledger'], TRACE = ['Trace', 'receipt', { lines: 5 }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var ZA = ['za', 'tr', 'hub', 'both'], AM = ['am', 'hub', 'tl', 'both'], AL = ['al', 'hub', 'bl'], AT = ['at', 'hub', 'br'];
  var STEP = [
    { t: 'Hidden, but already copied', obj: { hub: APP, tr: ZOE, tl: LLM, bl: LOG, br: TRACE },
      links: [ZA, AM, AL, AT],
      label: 'The customer types a full card number into the support chat of the bill app. The screen shows only the last four digits. But the prompt for the model, the log and the trace have the full number.',
      beats: [
        { hi: 'tr', hot: 'za', ask: 'My card 4111 1111 1111 1111 was charged twice.', go: [['za', 'req']] },
        { hi: 'hub', hot: 'za', note: { hub: ['screen: ending 1111', 'mint'] } },
        { hi: 'tl bl br', hot: 'am al at', note: { tl: ['in the prompt', 'danger'], bl: ['full number', 'danger'], br: ['full number', 'danger'] }, go: [['am', 'poison'], ['al', 'poison'], ['at', 'poison']] }] },
    { t: 'One mask at the entry', obj: { hub: APP, tr: ZOE, tl: LLM, bl: LOG, br: TRACE },
      links: [ZA, AM, AL, AT],
      label: 'The bill app masks the message at its entry. The model, the log and the trace get only the last four digits. In ten runs, no copy has the full number.',
      beats: [
        { hi: 'hub', hot: 'za', note: { hub: ['mask at the entry', 'mint'] }, go: [['za', 'req']] },
        { hi: 'tl bl br', hot: 'am al at', note: { tl: ['ending 1111', 'mint'], bl: ['ending 1111', 'mint'], br: ['ending 1111', 'mint'] }, go: [['am', 'back'], ['al', 'back'], ['at', 'back']] },
        { hi: 'tr', hot: 'za', note: { hub: ['full number: 0 of 10', 'mint'] }, go: [['za', 'req'], ['za', 'back', 1000, 1]] }] },
    { t: 'Which numbers to hide', obj: { hub: APP, tr: ZOE, tl: ['Order number', 'docs'], bl: ['Card number', 'card', { mask: false }], br: ['Luhn check', 'scales'] },
      links: [ZA, ['ao', 'tl', 'hub', 'both'], ['ac', 'bl', 'hub', 'both'], ['ak', 'br', 'hub', 'both']],
      label: 'The customer asks about an order, and its number has 16 digits too. The Luhn check looks at the last digit. The card passes and gets a mask. The order number does not pass, so it stays readable.',
      beats: [
        { hi: 'tr tl', hot: 'za ao', ask: 'Where is my order 1234-5678-9012-3456?', note: { tl: ['16 digits too', 'sand'] }, go: [['za', 'req']] },
        { hi: 'bl', hot: 'ak ac', note: { br: ['tests the last digit', 'violet'] }, go: [['ak', 'mine', 0, 1]] },
        { hi: 'bl tl', hot: 'ac ao', set: { bl: { mask: true, last4: '1111' } }, note: { bl: ['passes: hidden', 'mint'], tl: ['fails: stays', 'mint'] }, go: [['ac', 'back'], ['ao', 'msg']] }] },
    { t: 'How many digits stay', obj: { hub: ['The card', 'card', { last4: '1111' }], tr: ZOE, tl: ['Copy 1', 'form', { rows: [r('1 to 8'), r('9 to 12'), r('13 to 16')] }], bl: ['Copy 2', 'form', { rows: [r('1 to 6'), r('9 to 12'), r('13 to 16')] }], br: LLM },
      links: [['zc', 'tr', 'hub'], ['ca', 'hub', 'tl', 'both'], ['cb', 'hub', 'bl', 'both'], ['cm', 'hub', 'br']],
      label: 'Two systems store the card of the customer. Copy 1 keeps digits 1 to 8 and 13 to 16. Copy 2 keeps digits 1 to 6 and 9 to 12. Together they show all 16 digits. A model needs only the last four.',
      beats: [
        { hi: 'tl', hot: 'ca', set: { tl: { rows: [r('1 to 8', 'ok'), r('9 to 12', 'bad'), r('13 to 16', 'ok')] } }, note: { tl: ['no middle', 'sand'] }, go: [['ca', 'msg']] },
        { hi: 'bl', hot: 'cb', set: { bl: { rows: [r('1 to 6', 'ok'), r('9 to 12', 'ok'), r('13 to 16', 'bad')] } }, note: { bl: ['no end', 'sand'] }, go: [['cb', 'msg']] },
        { hi: 'hub', hot: 'ca cb', set: { hub: { mask: false } }, note: { hub: ['all 16 digits', 'danger'], br: ['needs only 4', 'mint'] }, go: [['ca', 'poison', 0, 1], ['cb', 'poison', 0, 1]] }] },
    { t: 'Mask first, then cut', obj: { hub: APP, tr: ZOE, tl: LLM, bl: ['Vault', 'vault'], br: TRACE },
      links: [ZA, AM, ['av', 'hub', 'bl', 'both'], AT],
      label: 'The trace saves only the first 300 characters of a message. If the cut comes before the mask, 14 digits of the card number stay.',
      beats: [
        { hi: 'br', hot: 'at', note: { br: ['first 300 characters', 'sand'] }, go: [['at', 'msg']] },
        { hi: 'br', hot: 'at', note: { br: ['14 digits stay', 'danger'] }, go: [['at', 'poison']] }] },
    { t: 'The key to the vault', obj: { hub: APP, tr: ZOE, tl: ['Agent', 'model', { mat: 'purple' }], bl: ['Vault', 'vault'], br: TRACE },
      links: [ZA, AM, ['av', 'hub', 'bl', 'both'], AT],
      label: 'The payment system keeps the full number in a vault. The app works with a token. An agent with a tool that opens the vault can read the card.',
      beats: [
        { hi: 'bl', hot: 'av', note: { bl: ['the full number', 'sand'] }, go: [['av', 'msg']] },
        { hi: 'hub', hot: 'av', note: { hub: ['has only a token', 'mint'] }, go: [['av', 'back', 0, 1]] },
        { hi: 'tl', hot: 'av am', note: { tl: ['has the key', 'danger'] }, go: [['av', 'poison', 0, 1], ['am', 'poison', 1000]] }] },
    { t: 'What others keep', obj: { hub: APP, tr: ZOE, tl: ['Model provider', 'globe'], bl: ['Local model', 'model', { mat: 'green' }], br: ['Old logs', 'ledger', { rows: 12 }] },
      links: [ZA, ['ap', 'hub', 'tl', 'both'], ['ao', 'hub', 'bl', 'both'], ['ad', 'hub', 'br']],
      label: 'The provider of a model can keep a marked chat for up to two years. A chat with a card number goes only to a local model.',
      beats: [
        { hi: 'tl', hot: 'ap', note: { tl: ['up to 2 years', 'sand'] }, go: [['ap', 'msg']] },
        { hi: 'bl', hot: 'ao', note: { bl: ['stays on the Mac', 'mint'] }, go: [['ao', 'req'], ['ao', 'back', 1000, 1]] }] },
    { t: 'When to mask, dos and don’ts', obj: { hub: APP, tr: ZOE, tl: LLM, bl: ['Old logs', 'ledger', { rows: 12 }], br: TRACE },
      links: [ZA, AM, AL, AT],
      label: 'The app masks each chat at the entry. The team also searches the old logs and deletes them.',
      beats: [
        { hi: 'tr hub', hot: 'za', note: { hub: ['mask at the entry', 'mint'] }, go: [['za', 'req']] },
        { hi: 'bl', hot: 'al', set: { bl: { rows: 0, dim: true } }, note: { bl: ['searched, deleted', 'mint'] }, go: [['al', 'mine']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot, k: k };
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
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: 'bot', tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w10d4', title: 'PII and privacy', level: 'Intermediate',
    legend: [['message', '#f3b47f'], ['masked text', '#9fd28f'], ['full number', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.133, "beats": [{"t": 0.5, "d": 2.706, "text": "The customer types a full card number into the chat."}, {"t": 3.956, "d": 3.423, "text": "The app hides the number on the screen, so the team feels safe."}, {"t": 8.129, "d": 2.704, "text": "But the prompt, the log and the trace already have it."}], "rule": ["warn", "The trap", "A mask on the screen does not change the copies."]}, {"dur": 13.467, "beats": [{"t": 0.5, "d": 3.148, "text": "Now the app masks the message at its entry."}, {"t": 4.398, "d": 3.339, "text": "The model and the files get only the last four digits."}, {"t": 8.487, "d": 3.68, "text": "After ten more messages, no copy has the full number."}], "rule": ["next", "Rule", "Put the mask into the one function that every message must go through."]}, {"dur": 15.764, "beats": [{"t": 0.5, "d": 4.579, "text": "The customer also asks about an order, and its number has sixteen digits too."}, {"t": 5.829, "d": 3.845, "text": "The last digit of a card number is a check of the other digits."}, {"t": 10.424, "d": 4.04, "text": "The card passes this check and gets the mask, but the order number stays."}], "rule": ["insight", "Key idea", "The check cuts false alarms. It does not prove that a card is real."]}, {"dur": 13.258, "beats": [{"t": 0.5, "d": 3.307, "text": "Another system stores the card without its middle digits."}, {"t": 4.557, "d": 3.212, "text": "A second system keeps the middle, but it removes the end."}, {"t": 8.519, "d": 3.439, "text": "Together, the two copies show the full number again."}], "rule": ["next", "Rule", "Use one form in all places."]}, {"dur": 8.997, "beats": [{"t": 0.5, "d": 2.677, "text": "The trace saves only the start of a long message."}, {"t": 3.927, "d": 3.77, "text": "If this cut comes before the mask, 14 digits stay in the trace."}], "rule": ["tip", "Tip", "Search your code for each place that makes a text shorter."]}, {"dur": 11.672, "beats": [{"t": 0.5, "d": 2.484, "text": "The payment system keeps the full number in a vault."}, {"t": 3.734, "d": 2.531, "text": "The app works with a token, a random code."}, {"t": 7.015, "d": 3.357, "text": "If an agent has a tool that opens the vault, it can read the card."}], "rule": ["warn", "Watch out", "A clean prompt does not help if the agent has the key."]}, {"dur": 9.092, "beats": [{"t": 0.5, "d": 3.622, "text": "The provider of a model can keep a marked chat for up to two years."}, {"t": 4.872, "d": 2.92, "text": "So a chat with a card number goes only to a local model."}], "rule": ["next", "Rule", "Ask each company how long it keeps your data."]}, {"dur": 9.264, "beats": [{"t": 0.5, "d": 2.575, "text": "Mask each chat with customers at the entry."}, {"t": 3.825, "d": 4.138, "text": "Then search the old files too, because the new mask does not change them."}], "rule": ["tip", "Tip", "One test with a public card number finds most of the copies."]}]} };
  window.LESSON_STAGE = keep;
})();
