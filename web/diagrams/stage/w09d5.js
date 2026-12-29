/* w09d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d5 · Durable agents with Temporal: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w09d5.tour.json). A star: the program that pays in the middle (in step 5 the server, in step 7 your agent), and four
   places around it: `tl`, `tr`, `bl`, `br`. The customer stands at `tr` in each step. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], ledger: ['ledger', 'Ledger', 38],
    glass: ['hourglass', 'Hourglass', 34], server: [function (x, y) { return G.server(x, y, 40, 2); }, 'Server', 60], key: ['key', 'Key', 34] };
  var ROSA = ['Customer', 'person', { role: 'customer', cut: 'crop', hair: '#3A2A22', shirt: '#4F8A8B', skin: '#B98463', wears: 'jumper' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var PAY = ['Payments', 'form', { rows: [{}, {}] }], ONE = { rows: [r('$96.50', 'ok'), {}] }, TWO = { rows: [r('$96.50', 'ok'), r('$96.50', 'bad')] };
  var ML = ['ml', 'tl', 'hub', 'both'], RW = ['rw', 'tr', 'hub', 'both'], WP = ['wp', 'hub', 'bl'], WH = ['wh', 'hub', 'br', 'both'];
  var STEP = [
    { t: 'The memory is empty', obj: { hub: ['Program', 'app'], tl: ['Model', 'model', { mat: 'blue' }], tr: ROSA, bl: PAY, br: ['Its memory', 'form', { rows: [r('question', 'ok'), r('bill', 'ok'), {}] }] },
      links: [ML, RW, WP, WH],
      label: 'A customer asks a program to pay a wool bill of $96.50. The program sends the payment and crashes. Its memory is empty, so it does each step again, and the table has two payments.',
      beats: [
        { hi: 'tr', hot: 'rw ml', ask: 'Pay my wool bill, please.', go: [['rw', 'req'], ['ml', 'msg', 1000, 1]] },
        { hi: 'hub', hot: 'wp', set: { br: { rows: [r('question', 'ok'), r('bill', 'ok'), r('yes', 'ok')] }, bl: ONE, hub: { mat: 'orange' } }, note: { hub: ['crash', 'danger'] }, go: [['wp', 'msg']] },
        { hi: 'br', hot: 'wh', set: { hub: { mat: 'blue' }, br: { rows: [{}, {}, {}] } }, note: { br: ['empty', 'danger'], hub: ['starts again', 'sand'] }, go: [['wh', 'poison']] },
        { hi: 'bl', hot: 'wp', set: { bl: TWO }, note: { bl: ['paid two times', 'danger'] }, go: [['wp', 'poison']] }] },
    { t: 'Save each finished step', obj: { hub: ['Worker', 'app'], tl: ['Model', 'model', { mat: 'blue' }], tr: ROSA, bl: ['Bills', 'docs'], br: ['History', 'ledger', { rows: 1 }] },
      links: [ML, RW, ['wp', 'hub', 'bl', 'both'], WH],
      label: 'A worker does the steps, and a history on a server keeps each result: the search, the bill and the request for the payment. Then the run waits for the customer.',
      beats: [
        { hi: 'br', hot: 'wh', note: { br: ['on the server', 'violet'] }, go: [['wh', 'mine']] },
        { hi: 'tl br', hot: 'ml wh', set: { br: { rows: 4 } }, note: { tl: ['search: wool', 'sand'] }, go: [['ml', 'mine'], ['wh', 'mine', 1000]] },
        { hi: 'bl br', hot: 'wp wh', set: { br: { rows: 7 } }, note: { bl: ['Hill Wool, $96.50', 'sand'] }, go: [['wp', 'msg', 0, 1], ['wh', 'mine', 1000]] },
        { hi: 'tr br', hot: 'ml rw wh', set: { br: { rows: 10 } }, note: { tl: ['pay $96.50', 'sand'], hub: ['waits for a yes', 'violet'] }, go: [['ml', 'mine'], ['wh', 'mine', 1000], ['rw', 'msg', 1000, 1]] }] },
    { t: 'Replay without the model', obj: { hub: ['Worker', 'app'], tl: ['Model', 'model', { mat: 'blue' }], tr: ROSA, bl: PAY, br: ['History', 'ledger', { rows: 10 }] },
      links: [ML, RW, WP, WH],
      label: 'The worker stops while the run waits. A new worker reads the history from the top and takes each saved result. It does not ask the model again. Changed code stops with an error.',
      beats: [
        { hi: 'hub br', hot: '', set: { hub: { mat: 'orange', name: 'Old worker' } }, note: { hub: ['stopped', 'danger'], br: ['stays', 'mint'] } },
        { hi: 'hub br', hot: 'wh', set: { hub: { mat: 'green', name: 'New worker' } }, note: { hub: ['reads from the top', 'violet'] }, go: [['wh', 'mine', 0, 1], ['wh', 'mine', 400, 1], ['wh', 'mine', 800, 1]] },
        { hi: 'tl', hot: 'wh', note: { tl: ['asked 0 times', 'mint'] } },
        { hi: 'hub', hot: 'wh', set: { hub: { mat: 'orange', name: 'Changed code' } }, note: { hub: ['error, no payment', 'danger'] }, go: [['wh', 'poison', 0, 1]] }] },
    { t: 'The open step', obj: { hub: ['Worker', 'app'], tl: ['Key', 'key'], tr: ROSA, bl: PAY, br: ['History', 'ledger', { rows: 10 }] },
      links: [['kw', 'tl', 'hub'], RW, ['wp', 'hub', 'bl', 'both'], WH],
      label: 'The worker crashes after the payment and before the history has the result. The server gives the payment to a worker again. Without a key, there are two payments. With a key, there is one.',
      beats: [
        { hi: 'hub bl', hot: 'wp', set: { hub: { mat: 'orange' }, bl: ONE }, note: { hub: ['crash', 'danger'], br: ['no result yet', 'sand'] }, go: [['wp', 'msg']] },
        { hi: 'br hub', hot: 'wh', set: { hub: { mat: 'green', name: 'New worker' } }, note: { hub: ['pay it again', 'violet'] }, go: [['wh', 'msg', 0, 1]] },
        { hi: 'bl', hot: 'wp', set: { bl: TWO }, note: { bl: ['two payments', 'danger'], tl: ['no key', 'danger'] }, go: [['wp', 'poison']] },
        { hi: 'tl bl', hot: 'kw wp wh', set: { bl: ONE }, note: { tl: ['one per payment', 'mint'], bl: ['one payment', 'mint'], hub: null, br: ['result saved', 'mint'] }, go: [['kw', 'back'], ['wp', 'back', 1000, 1], ['wh', 'back', 2000]] }] },
    { t: 'The wait for a yes', obj: { hub: ['Server', 'server', { a: 40, units: 2 }], tl: ['Worker', 'app'], tr: ROSA, bl: ['24 hours', 'glass'], br: ['History', 'ledger', { rows: 10 }] },
      links: [['ws', 'tl', 'hub', 'both'], ['rs', 'tr', 'hub', 'both'], ['ts', 'bl', 'hub'], ['sh', 'hub', 'br']],
      label: 'The server keeps the wait and its deadline of 24 hours. The customer says yes in the evening. The worker refuses a yes with an old number, and the history does not keep it. No answer means no.',
      beats: [
        { hi: 'hub bl', hot: 'ts', note: { hub: ['keeps the wait', 'violet'], tl: ['can be off', 'sand'] }, go: [['ts', 'msg']] },
        { hi: 'tr', hot: 'rs ws', ask: 'Yes, pay it.', note: { tl: ['pays now', 'mint'] }, go: [['rs', 'back'], ['ws', 'back', 1000, 1]] },
        { hi: 'tl br', hot: 'rs ws', ask: null, note: { tl: ['refuses an old yes', 'danger'], br: ['not written', 'sand'] }, go: [['rs', 'poison'], ['ws', 'poison', 1000, 1]] },
        { hi: 'bl', hot: 'ts', set: { bl: { fill: 1 } }, note: { bl: ['no answer is a no', 'danger'] }, go: [['ts', 'poison']] }] },
    { t: 'One retry layer', obj: { hub: ['Worker', 'app'], tl: ['Model', 'model', { mat: 'blue' }], tr: ROSA, bl: ['Waits', 'glass'], br: ['History', 'ledger', { rows: 10 }] },
      links: [ML, RW, ['tw', 'bl', 'hub'], WH],
      label: 'The model server is down, and the call of the worker fails. Temporal tries the step again after 2, 4, 8, 16 and 30 seconds. Then the model is there again, and the same run goes on.',
      beats: [
        { hi: 'tl', hot: 'ml', set: { tl: { mat: 'orange' } }, note: { tl: ['down', 'danger'] }, go: [['ml', 'poison', 0, 1]] },
        { hi: 'bl hub', hot: 'tw ml', note: { bl: ['2, 4, 8, 16, 30 s', 'violet'], hub: ['tries again', 'sand'] }, go: [['tw', 'msg'], ['ml', 'poison', 1000, 1]] },
        { hi: 'tl br', hot: 'ml wh', set: { tl: { mat: 'blue' } }, note: { tl: ['there again', 'mint'], hub: ['the same run', 'mint'] }, go: [['ml', 'mine'], ['wh', 'mine', 1000]] }] },
    { t: 'When you need it', obj: { hub: ['Your agent', 'app'], tl: ['It only reads', 'docs'], tr: ROSA, bl: ['It pays', 'key'], br: ['It waits', 'ledger', { rows: 10 }] },
      links: [['a1', 'hub', 'tl'], ['a2', 'hub', 'bl'], RW, ['a3', 'hub', 'br']],
      label: 'Three kinds of job. A job that only reads can start again. A job that pays needs a key. A job that waits for a person needs a saved history too.',
      beats: [
        { hi: 'tl', hot: 'a1', note: { tl: ['start again', 'mint'] }, go: [['a1', 'msg']] },
        { hi: 'bl', hot: 'a2', note: { bl: ['a key', 'violet'] }, go: [['a2', 'msg']] },
        { hi: 'br tr', hot: 'a3 rw', note: { br: ['key + history', 'violet'] }, go: [['rw', 'msg', 0, 1], ['a3', 'mine']] }] },
    { t: 'Dos and don’ts', obj: { hub: ['Worker', 'app'], tl: ['Test', 'form', { rows: [{}, {}] }], tr: ROSA, bl: PAY, br: ['History', 'ledger', { rows: 10 }] },
      links: [['tt', 'tl', 'hub'], RW, WP, WH],
      label: 'A test stops the worker on purpose and counts the payments: one. No API key goes into the history. Old runs keep the old code.',
      beats: [
        { hi: 'tl bl', hot: 'tt wp', set: { hub: { mat: 'orange' }, tl: { rows: [r('stop', 'ok'), r('count', 'ok')] }, bl: ONE }, note: { tl: ['stop it on purpose', 'violet'], bl: ['one payment', 'mint'] }, go: [['tt', 'req'], ['wp', 'msg', 1000]] },
        { hi: 'br', hot: 'wh', set: { hub: { mat: 'blue' } }, note: { br: ['no API key', 'danger'] }, go: [['wh', 'mine']] },
        { hi: 'hub', hot: 'wh', note: { hub: ['old code for old runs', 'mint'] }, go: [['wh', 'mine', 0, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w09d5', title: 'Durable agents with Temporal', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['yes or saved result', '#9fd28f'], ['payment or data', '#efb041', 1], ['model reply', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.242, "beats": [{"t": 0.5, "d": 3.536, "text": "A customer asks the assistant in the app to pay a wool bill."}, {"t": 4.786, "d": 4.957, "text": "The customer says yes, the program sends the payment, and then a deploy stops it."}, {"t": 10.493, "d": 3.967, "text": "Its memory is empty now, so it does each step again from the start."}, {"t": 15.21, "d": 2.732, "text": "At the end, the table has two payments for one bill."}], "rule": ["warn", "The trap", "A program that keeps its steps only in memory forgets them in a crash."]}, {"dur": 19.688, "beats": [{"t": 0.5, "d": 4.51, "text": "Now a server outside the program keeps a history of the finished steps."}, {"t": 5.76, "d": 3.735, "text": "The model asks for a search, and the history keeps this reply."}, {"t": 10.245, "d": 3.573, "text": "The tool finds the bill, and the history keeps this result too."}, {"t": 14.569, "d": 3.819, "text": "Then the model asks for the payment, and the run waits for the customer."}], "rule": ["insight", "Key idea", "The workflow decides. Each call to the outside world is an activity, and its result is saved."]}, {"dur": 21.491, "beats": [{"t": 0.5, "d": 4.046, "text": "The worker stops while the run waits, but the history stays on the server."}, {"t": 5.296, "d": 4.317, "text": "A new worker runs the code from the top, and it takes each saved result."}, {"t": 10.363, "d": 5.311, "text": "It asks the model 0 times before the decision, in 23 of 23 tries."}, {"t": 16.424, "d": 3.767, "text": "If the code changes under a waiting run, the worker stops with an error."}], "rule": ["warn", "Rule", "Workflow code must take the same way each time. Take the clock and random ids from Temporal."]}, {"dur": 18.147, "beats": [{"t": 0.5, "d": 4.18, "text": "A crash can come after the money goes out, and before the history has the result."}, {"t": 5.43, "d": 3.402, "text": "So the server gives the same payment to a new worker again."}, {"t": 9.582, "d": 2.807, "text": "Without a key, the new worker pays a second time."}, {"t": 13.139, "d": 3.708, "text": "With a key, the tool finds the first payment, and the money goes out one time."}], "rule": ["warn", "Rule", "The history protects each finished step. A key protects the open one."]}, {"dur": 17.718, "beats": [{"t": 0.5, "d": 3.594, "text": "The server keeps the wait and its deadline, so no worker must run."}, {"t": 4.844, "d": 3.093, "text": "In the evening, the customer says yes to this one request."}, {"t": 8.686, "d": 4.503, "text": "A yes with an old number is refused, and the history does not keep it."}, {"t": 13.939, "d": 2.479, "text": "No answer in 24 hours means no."}], "rule": ["tip", "Tip", "Send the yes as an Update with a validator. The person gets an answer back."]}, {"dur": 13.963, "beats": [{"t": 0.5, "d": 3.451, "text": "The model server is down, so the call of the worker fails."}, {"t": 4.701, "d": 4.308, "text": "Temporal tries this step again, and each wait is longer than the last one."}, {"t": 9.759, "d": 2.904, "text": "The model is there again, and the same run goes on."}], "rule": ["warn", "Rule", "Switch off the retries of the model library. Two layers multiply the calls."]}, {"dur": 13.206, "beats": [{"t": 0.5, "d": 3.25, "text": "A short job that only reads can start again after a crash."}, {"t": 4.5, "d": 3.519, "text": "A job that pays or writes needs a key for each write."}, {"t": 8.769, "d": 3.137, "text": "A job that waits for a person needs a saved history too."}], "rule": ["next", "Rule", "Save each finished step, and make the open step safe to repeat."]}, {"dur": 13.895, "beats": [{"t": 0.5, "d": 3.693, "text": "The team stops a worker on purpose in a test, and counts the payments."}, {"t": 4.943, "d": 3.61, "text": "No API key goes into the input, because the history keeps it."}, {"t": 9.303, "d": 3.293, "text": "Old runs keep the old code until they are finished."}], "rule": ["next", "Rule", "Ask at each step: what happens if the program stops here, and starts again?"]}]} };
  window.LESSON_STAGE = keep;
})();
