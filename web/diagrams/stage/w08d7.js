/* w08d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d7 · Build: 3-tool agent: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w08d7.tour.json). A star, with the engine of w00s: the loop in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. The customer stands at `tr`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: the bubble of the person at `tr` and of the app, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -152, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'], bot: [10, -126, 180, 'none'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'], bot: [14, -128, 140, 'none'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], shelf: ['shelf', 'Shelf', 66],
    ledger: ['ledger', 'Ledger', 34], tool: ['tool', 'Tool', 38], gpu: ['gpu', 'Gpu', 40], box: ['container', 'Container', 40] };
  var CUS = ['Customer', 'person', { role: 'customer', cut: 'curly', hair: '#6B4A32', shirt: '#4F8088', skin: 'light' }];
  var LOOP = ['The loop', 'app'], LLM = ['Model', 'model'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var UL = ['ul', 'tr', 'hub', 'both'], LM = ['lm', 'hub', 'bl', 'both'];
  var STEP = [
    { t: 'A payment that nobody approved', obj: { hub: ['Agent', 'app'], tr: CUS, tl: ['Bills', 'docs'], bl: LLM, br: ['Payments', 'ledger', { rows: 1 }] },
      links: [UL, ['bt', 'hub', 'tl', 'both'], LM, ['pt', 'hub', 'br']],
      label: 'A customer asks what is due, and the agent reads the bills. The words are not clear, so the agent guesses. It pays, and nobody said yes.',
      beats: [
        { hi: 'tr tl', hot: 'ul bt', go: [['ul', 'req'], ['bt', 'req', 800], ['bt', 'back', 1600, 1]] },
        { hi: 'bl', hot: 'lm', note: { bl: ['guesses', 'sand'] }, go: [['lm', 'req'], ['lm', 'back', 900, 1]] },
        { hi: 'br', hot: 'pt', set: { br: { rows: 3 } }, note: { br: ['paid: $84.20', 'danger'] }, go: [['pt', 'poison']] }] },
    { t: 'The model asks, your code runs', obj: { hub: LOOP, tr: ['Read tools', 'tool'], tl: ['Request', 'form', { rows: [r('name'), r('values')] }], bl: LLM, br: ['Write tool', 'tool', { mat: 'orange' }] },
      links: [['rl', 'hub', 'tl', 'both'], ['rt', 'hub', 'tr', 'both'], LM, ['wt', 'hub', 'br']],
      label: 'The model sends a request to the loop. The loop runs the tool, and the result goes back. Each request passes the loop, so the stop goes there.',
      beats: [
        { hi: 'bl tl', hot: 'lm rl', set: { tl: { rows: [r('name', 'ok'), r('values', 'ok')] } }, go: [['lm', 'back', 0, 1], ['rl', 'req', 900]] },
        { hi: 'tr', hot: 'rt lm', note: { tr: ['at once', 'mint'] }, go: [['rt', 'req'], ['rt', 'back', 800, 1], ['lm', 'req', 1600]] },
        { hi: 'hub br', hot: '', note: { hub: ['the stop', 'violet'], br: ['must wait', 'sand'] } }] },
    { t: 'Only the bills of this user', obj: { hub: ['Find bills', 'tool'], tr: ['Login', 'form', { rows: [r('u-100', 'ok')] }], tl: ['Bills', 'form', { rows: [r('power'), r('water'), r('other')] }], bl: LLM, br: ['Result', 'docs'] },
      links: [['tt', 'hub', 'tl', 'both'], ['lt', 'tr', 'hub'], ['mt', 'bl', 'hub'], ['rt', 'hub', 'br']],
      label: 'The model sends the word power. The code adds the user of the login. Only the rows of this user come back, and the row of another user stays dark.',
      beats: [
        { hi: 'bl', hot: 'mt', note: { bl: ['sends: power', 'violet'] }, go: [['mt', 'req']] },
        { hi: 'tr', hot: 'lt', note: { tr: ['adds the user', 'mint'] }, go: [['lt', 'req']] },
        { hi: 'tl br', hot: 'tt rt', set: { tl: { rows: [r('power', 'ok'), r('water', 'ok'), r('other', 'bad')] } }, note: { tl: ['1 stays dark', 'sand'] }, go: [['tt', 'back', 0, 1], ['rt', 'write', 800]] }] },
    { t: 'A person says yes', obj: { hub: LOOP, tr: CUS, tl: ['Approval', 'form', { rows: [r('$84.20'), r('3 January')] }], bl: LLM, br: ['Payments', 'ledger', { rows: 1 }] },
      links: [UL, ['al', 'hub', 'tl', 'both'], LM, ['pt', 'hub', 'br']],
      label: 'The model wants to pay, and the loop stops. The customer sees the amount and the date. After a yes, one payment goes to the table.',
      beats: [
        { hi: 'bl hub', hot: 'lm', note: { hub: ['stops', 'violet'] }, go: [['lm', 'back', 0, 1]] },
        { hi: 'tl tr', hot: 'al ul', go: [['al', 'req'], ['ul', 'back', 700, 1]] },
        { hi: 'tr br', hot: 'ul pt', set: { tl: { rows: [r('$84.20', 'ok'), r('3 January', 'ok')] }, br: { rows: 3 } }, note: { tr: ['yes', 'mint'], br: ['one row', 'mint'] }, go: [['ul', 'req'], ['pt', 'write', 1000]] }] },
    { t: 'Pay it once', obj: { hub: ['Write tool', 'tool', { mat: 'orange' }], tr: ['Requests', 'docs'], tl: ['Keys', 'ledger', { rows: 1 }], bl: ['Bill', 'form', { rows: [r('$84.20 left')] }], br: ['Payments', 'ledger', { rows: 1 }] },
      links: [['rw', 'tr', 'hub'], ['kw', 'hub', 'tl', 'both'], ['bw', 'hub', 'bl', 'both'], ['pw', 'hub', 'br']],
      label: 'The first payment fills the bill. The same request again finds its key. A request for tomorrow has another key, but nothing is left on the bill.',
      beats: [
        { hi: 'tr bl br', hot: 'rw bw pw', set: { bl: { rows: [r('$0 left', 'ok')] }, tl: { rows: 3 }, br: { rows: 3 } }, note: { br: ['one row', 'mint'] }, go: [['rw', 'req'], ['bw', 'write', 800], ['pw', 'write', 1300]] },
        { hi: 'tr tl', hot: 'rw kw', note: { tl: ['found', 'mint'] }, go: [['rw', 'req'], ['kw', 'req', 800], ['kw', 'back', 1500, 1]] },
        { hi: 'tr bl', hot: 'rw bw', note: { tr: ['tomorrow', 'sand'], bl: ['full', 'mint'] }, go: [['rw', 'poison'], ['bw', 'req', 900]] }] },
    { t: 'Check the table', obj: { hub: ['Test script', 'app'], tr: ['Reply', 'docs'], tl: ['Agent', 'app', { mat: 'purple' }], bl: ['Payments', 'form', { rows: [r('power'), r('water')] }], br: ['Expected', 'form', { rows: [r('power', 'ok'), r('water', 'ok')] }] },
      links: [['rs', 'tr', 'hub'], ['as', 'hub', 'tl', 'both'], ['ps', 'hub', 'bl', 'both'], ['es', 'br', 'hub']],
      label: 'The reply says that all is done. The script does not believe it and reads the table. One row is missing, so this try fails.',
      beats: [
        { hi: 'tl tr', hot: 'as rs', note: { tr: ['done!', 'sand'] }, go: [['as', 'back', 0, 1], ['rs', 'req', 700]] },
        { hi: 'hub bl', hot: 'ps', note: { hub: ['reads the rows', 'violet'] }, go: [['ps', 'req'], ['ps', 'back', 900, 1]] },
        { hi: 'bl br', hot: 'es', set: { bl: { rows: [r('power', 'ok'), r('water', 'bad')] } }, note: { bl: ['1 missing', 'danger'] }, go: [['es', 'req']] }] },
    { t: '120 tries for each model', obj: { hub: ['Test script', 'app'], tl: ['Agent', 'app', { mat: 'purple' }], tr: ['Right', 'ledger', { rows: 6 }], bl: ['A question', 'docs'], br: ['Paid twice', 'form', { rows: [r('count')] }] },
      links: [['as', 'hub', 'tl', 'both'], ['a', 'hub', 'tr'], ['b', 'hub', 'bl'], ['c', 'hub', 'br']],
      label: 'The test runs 120 times against the agent. 112 tries are right. Most of the others are only a question. The number of double payments is zero.',
      beats: [
        { hi: 'hub tl', hot: 'as', note: { tl: ['120 times', 'violet'] }, go: [['as', 'req'], ['as', 'req', 300], ['as', 'req', 600], ['as', 'back', 1300, 1]] },
        { hi: 'tr bl', hot: 'a b', note: { tr: ['112', 'mint'], bl: ['7', 'sand'] }, go: [['a', 'write'], ['a', 'write', 300], ['b', 'write', 900]] },
        { hi: 'br', hot: 'c', set: { br: { rows: [r('count', 'ok')] } }, note: { br: ['0', 'mint'] }, go: [['c', 'req']] }] },
    { t: 'Agent, form, or fixed program', obj: { hub: ['Payment', 'app'], tr: CUS, tl: ['A button', 'form', { rows: [r('pay')] }], bl: ['Fixed program', 'docs'], br: ['Agent', 'app', { mat: 'purple' }] },
      links: [['up', 'tr', 'hub'], ['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['c', 'br', 'hub']],
      label: 'For one known bill, a button is enough. For the same steps each time, a fixed program is better. If the next step depends on the answer, use an agent.',
      beats: [
        { hi: 'tl', hot: 'a', set: { tl: { rows: [r('pay', 'ok')] } }, note: { tl: ['one bill', 'mint'] }, go: [['a', 'req']] },
        { hi: 'bl', hot: 'b', note: { bl: ['same steps', 'mint'] }, go: [['b', 'req']] },
        { hi: 'br', hot: 'c', note: { br: ['new steps', 'violet'] }, go: [['c', 'req']] }] }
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
  window.LESSON_STAGE = { id: 'w08d7', title: 'Build: 3-tool agent', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 11.766, "beats": [{"t": 0.5, "d": 3.393, "text": "A customer asks what is due, and the agent reads the bills."}, {"t": 4.643, "d": 2.65, "text": "The words are not clear, so the agent guesses."}, {"t": 8.042, "d": 2.424, "text": "It pays, and nobody said yes."}], "rule": ["warn", "The trap", "It works in most tries, so a short test does not show it."]}, {"dur": 11.965, "beats": [{"t": 0.5, "d": 2.266, "text": "The model sends a request to the loop."}, {"t": 3.516, "d": 3.057, "text": "The loop runs the tool, and the result goes back."}, {"t": 7.322, "d": 3.343, "text": "Each request passes the loop, so the stop goes there."}], "rule": ["insight", "Key idea", "The model asks. Your code acts."]}, {"dur": 10.524, "beats": [{"t": 0.5, "d": 2.207, "text": "The model sends the word power."}, {"t": 3.457, "d": 2.051, "text": "The code puts the user in front of it."}, {"t": 6.258, "d": 2.966, "text": "So one row stays dark: it belongs to somebody else."}], "rule": ["next", "Rule", "Take the user from the login, and never from the model."]}, {"dur": 12.989, "beats": [{"t": 0.5, "d": 2.486, "text": "The model wants to pay, and the loop stops."}, {"t": 3.736, "d": 3.722, "text": "A question with $84.20 appears on the phone."}, {"t": 8.208, "d": 3.481, "text": "The finger goes to yes, and one row lands in the table."}], "rule": ["tip", "Tip", "Show the values that the code will use."]}, {"dur": 13.485, "beats": [{"t": 0.5, "d": 1.767, "text": "The first payment fills the bill."}, {"t": 3.017, "d": 4.083, "text": "The same request comes again, and the key finds the first payment."}, {"t": 7.85, "d": 4.335, "text": "Then tomorrow comes, with another key. But the bill is full."}], "rule": ["warn", "Watch for", "A key alone does not stop a second date."]}, {"dur": 10.882, "beats": [{"t": 0.5, "d": 2.523, "text": "The reply says that all is done."}, {"t": 3.773, "d": 2.661, "text": "The script does not believe it, and reads the table."}, {"t": 7.183, "d": 2.398, "text": "One row is missing, so this try fails."}], "rule": ["next", "Rule", "Check the data, and not the chat."]}, {"dur": 11.954, "beats": [{"t": 0.5, "d": 2.933, "text": "The test runs 120 times against the agent."}, {"t": 4.183, "d": 3.365, "text": "Eight tries go wrong, and most of them are only a question."}, {"t": 8.298, "d": 2.356, "text": "The number for double payments stays at zero."}], "rule": ["insight", "Key idea", "A model is good on average. A check in code holds each time."]}, {"dur": 12.005, "beats": [{"t": 0.5, "d": 2.429, "text": "For one known bill, a button is enough."}, {"t": 3.679, "d": 3.22, "text": "For the same steps each time, a fixed program is better."}, {"t": 7.649, "d": 3.056, "text": "If the next step depends on the answer, use an agent."}], "rule": ["tip", "Tip", "Keep the same guards in all three."]}]} };
  window.LESSON_STAGE = keep;
})();
