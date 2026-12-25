/* w11d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d8 · Inference optimization: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w11d8.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34], server: ['server', 'Server', 50] };
  var MAX = ['Max', 'person', { role: 'engineer', cut: 'short', hair: '#241D1B', shirt: '#6484B4', skin: 'tan', beard: 1 }];
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'long', hair: '#2B2322', shirt: '#C58B4E', skin: 'light' }];
  var M = function (name, mat) { return [name, 'model', { mat: mat || 'blue' }]; }, r = function (label, mark) { return { label: label, mark: mark }; };
  var APP = ['Chat app', 'app'], GPU = M('GPU'), LIST = function (name, rows) { return [name, 'form', { rows: rows }]; };
  var STEP = [
    { t: 'Measure two times', obj: { hub: APP, tr: CUST, tl: GPU, bl: MAX, br: LIST('Numbers', [{}, {}]) },
      links: [['ch', 'tr', 'hub', 'both'], ['hg', 'hub', 'tl', 'both'], ['mh', 'bl', 'hub'], ['nh', 'br', 'hub']],
      label: 'A customer asks. The first word is the first number. The distance between the later words is the second number.',
      beats: [
        { hi: 'tr bl', hot: 'ch', ask: 'Where is my card?', note: { bl: ['starts the watch', 'violet'] }, go: [['ch', 'req'], ['hg', 'req', 900]] },
        { hi: 'tr br', hot: 'ch', set: { br: { rows: [r('3.0 s', 'bad'), {}] } }, note: { tr: ['first word', 'danger'] }, go: [['hg', 'back', 0, 1], ['ch', 'back', 900, 1]] },
        { hi: 'tr br', hot: 'ch', set: { br: { rows: [r('3.0 s', 'bad'), r('0.05 s', 'ok')] } }, note: { tr: ['later words', 'mint'] }, go: [['ch', 'back', 0, 1], ['ch', 'back', 400, 1], ['ch', 'back', 800, 1]] }] },
    { t: 'What the chip waits for', obj: { hub: ['GPU', 'server'], tl: ['Memory', 'vault'], tr: ['Math units', 'tool'], bl: MAX, br: ['Token', 'docs'] },
      links: [['mh', 'tl', 'hub'], ['hm', 'hub', 'tr'], ['ah', 'bl', 'hub'], ['ht', 'hub', 'br']],
      label: 'The model lies in the memory. To make one token, the GPU reads the full model. The math is ready at once, and the GPU waits for the next reading.',
      beats: [
        { hi: 'tl', note: { tl: ['16 GB', 'violet'] } },
        { hi: 'hub br', hot: 'mh ht', note: { br: ['one token', 'mint'] }, go: [['mh', 'mine'], ['ht', 'back', 1000]] },
        { hi: 'tr', hot: 'mh', note: { tr: ['it waits', 'danger'] }, go: [['mh', 'mine']] }] },
    { t: 'Many users in one batch', obj: { hub: LIST('Batch', [{}, {}, {}]), tl: ['Users', 'docs'], tr: GPU, bl: MAX, br: ['Next', 'docs'] },
      links: [['uh', 'tl', 'hub', 'both'], ['hg', 'hub', 'tr', 'both'], ['mh', 'bl', 'hub'], ['nh', 'br', 'hub']],
      label: 'Questions of three users go into one batch. The GPU reads the model once and writes a token for each user. When one answer ends, the next question gets its place.',
      beats: [
        { hi: 'tl hub', hot: 'uh', set: { hub: { rows: [r('user 1'), r('user 2'), r('user 3')] } }, go: [['uh', 'req'], ['uh', 'req', 300], ['uh', 'req', 600]] },
        { hi: 'tr hub', hot: 'hg', set: { hub: { rows: [r('+ 1', 'ok'), r('+ 1', 'ok'), r('+ 1', 'ok')] } }, note: { tr: ['1 reading', 'violet'] }, go: [['hg', 'req'], ['hg', 'back', 900, 1]] },
        { hi: 'br hub', hot: 'nh', set: { hub: { rows: [r('user 1'), r('user 4'), r('user 3')] } }, note: { br: ['gets the place', 'mint'] }, go: [['nh', 'mine']] }] },
    { t: 'The line, or the prompt', obj: { hub: ['Server', 'server'], bl: MAX, tl: ['Line', 'docs'], tr: ['Prompt', 'docs'], br: LIST('Metrics', [{}, {}]) },
      links: [['mh', 'bl', 'hub'], ['lh', 'tl', 'hub'], ['ph', 'tr', 'hub'], ['hn', 'hub', 'br']],
      label: 'Max reads the numbers of the server. If requests wait, it is the line. If nobody waits and it is still slow, it is a long prompt.',
      beats: [
        { hi: 'bl br', hot: 'mh hn', go: [['mh', 'mine'], ['hn', 'back', 900]] },
        { hi: 'tl br', hot: 'lh', set: { br: { rows: [r('run: 8'), r('wait: 8', 'bad')] } }, note: { tl: ['more room', 'danger'] }, go: [['lh', 'poison']] },
        { hi: 'tr br', hot: 'ph', set: { br: { rows: [r('run: 3'), r('wait: 0', 'ok')] } }, note: { tr: ['too long', 'sand'] }, go: [['ph', 'poison']] }] },
    { t: 'Find the knee', obj: { hub: ['Server', 'server'], tl: ['Load test', 'tool'], bl: MAX, tr: LIST('Tokens / s', [{}, {}, {}]), br: LIST('First word', [{}, {}, {}]) },
      links: [['th', 'tl', 'hub'], ['mh', 'bl', 'hub'], ['ht', 'hub', 'tr'], ['hf', 'hub', 'br']],
      label: 'The load test sends more and more users. Up to eight, the tokens per second rise. With sixteen, they do not rise, and the first word is late.',
      beats: [
        { hi: 'tl', hot: 'th', note: { tl: ['1, 2, 4 users', 'violet'] }, go: [['th', 'mine'], ['th', 'mine', 400], ['th', 'mine', 700]] },
        { hi: 'tr', hot: 'ht', set: { tr: { rows: [r('4: 111'), r('8: 175', 'ok'), {}] }, br: { rows: [r('0.22 s'), r('0.25 s', 'ok'), {}] } }, note: { tl: ['8 users', 'mint'] }, go: [['ht', 'back'], ['hf', 'back']] },
        { hi: 'tr br', hot: 'ht hf', set: { tr: { rows: [r('4: 111'), r('8: 175', 'ok'), r('16: 175', 'bad')] }, br: { rows: [r('0.22 s'), r('0.25 s', 'ok'), r('2.96 s', 'bad')] } }, note: { tl: ['16 users', 'danger'] }, go: [['ht', 'poison'], ['hf', 'poison']] }] },
    { t: 'Cheaper trips', obj: { hub: M('Large model'), tl: ['Small file', 'docs'], bl: M('Small model', 'purple'), tr: LIST('Answer', [{}, {}, {}]), br: MAX },
      links: [['fh', 'tl', 'hub'], ['sh', 'bl', 'hub'], ['ha', 'hub', 'tr'], ['mh', 'br', 'hub']],
      label: 'A small file lets the GPU read less for each token. A small model writes four guesses. The large model checks all of them at once and corrects the last one.',
      beats: [
        { hi: 'tl', hot: 'fh', note: { tl: ['a quarter', 'mint'] }, go: [['fh', 'mine']] },
        { hi: 'bl', hot: 'sh', note: { bl: ['4 guesses', 'violet'] }, go: [['sh', 'mine'], ['sh', 'mine', 250], ['sh', 'mine', 500], ['sh', 'mine', 750]] },
        { hi: 'hub tr', hot: 'ha', set: { tr: { rows: [r('comes', 'ok'), r('on', 'ok'), r('Monday', 'ok')] } }, note: { hub: ['one check', 'mint'] }, go: [['ha', 'back']] }] },
    { t: 'Choose the repair', obj: { hub: ['Balancer', 'tool'], tl: CUST, tr: ['Server 1', 'server'], br: ['Two more', 'server'], bl: MAX },
      links: [['ch', 'tl', 'hub'], ['h1', 'hub', 'tr'], ['h2', 'hub', 'br'], ['hm', 'hub', 'bl']],
      label: 'The later words are near the limit, so more places do not help. Two more servers start before noon, and a load balancer spreads the users. The alert rings when requests wait.',
      beats: [
        { hi: 'tr', hot: 'h1', note: { tr: ['at the limit', 'danger'] }, go: [['h1', 'poison']] },
        { hi: 'hub br', hot: 'ch h1 h2', note: { tr: ['5 users', 'mint'], br: ['11 users', 'mint'] }, go: [['ch', 'mine'], ['h1', 'back', 900], ['h2', 'back', 900]] },
        { hi: 'bl', hot: 'hm', note: { bl: ['alert: a line', 'sand'] }, go: [['hm', 'poison']] }] },
    { t: 'Your job, or the job of a vendor', obj: { hub: APP, tl: CUST, tr: ['Vendor', 'server'], bl: MAX, br: ['Load test', 'tool'] },
      links: [['ch', 'tl', 'hub', 'both'], ['hv', 'hub', 'tr', 'both'], ['mh', 'bl', 'hub'], ['lh', 'br', 'hub']],
      label: 'With an API, the vendor runs the GPUs. The app keeps the prompt short and shows each word early. Too many requests get the code 429, and the app tries again later.',
      beats: [
        { hi: 'tr', hot: 'hv', note: { tr: ['its GPUs', 'violet'] }, go: [['hv', 'req'], ['hv', 'back', 900, 1]] },
        { hi: 'hub tl', hot: 'ch', note: { hub: ['short prompt', 'mint'] }, go: [['ch', 'back', 0, 1], ['ch', 'back', 400, 1], ['ch', 'back', 800, 1]] },
        { hi: 'tr hub', hot: 'hv', note: { tr: ['429', 'danger'], hub: ['tries later', 'sand'] }, go: [['hv', 'poison']] }] }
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
  window.LESSON_STAGE = { id: 'w11d8', title: 'Inference optimization', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good', '#9fd28f'], ['question or data', '#b79ce6'], ['wait or limit', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 11.953, "beats": [{"t": 0.5, "d": 2.691, "text": "A customer asks, and Max starts his watch."}, {"t": 3.941, "d": 2.8, "text": "The first word is there: this is the first number."}, {"t": 7.491, "d": 3.162, "text": "Then the other words come, and their distance is the second number."}], "rule": ["next", "Rule", "Two numbers for each answer: first token, later tokens."]}, {"dur": 12.558, "beats": [{"t": 0.5, "d": 2.693, "text": "The model lies in the memory of the GPU."}, {"t": 3.943, "d": 3.008, "text": "To make one token, the GPU reads the full model."}, {"t": 7.701, "d": 3.557, "text": "The math is ready at once, and the GPU waits for the next reading."}], "rule": ["insight", "Key idea", "The memory sets the speed, and not the math."]}, {"dur": 12.779, "beats": [{"t": 0.5, "d": 2.803, "text": "Questions of three users go into the same batch."}, {"t": 4.053, "d": 3.875, "text": "The GPU reads the model once and writes a token for each user."}, {"t": 8.678, "d": 2.801, "text": "One answer ends, and the next question gets its place."}], "rule": ["insight", "Key idea", "A full batch shares the cost of each reading."]}, {"dur": 13.131, "beats": [{"t": 0.5, "d": 2.088, "text": "Max reads the numbers of the server."}, {"t": 3.338, "d": 3.846, "text": "Requests wait: this is the line, and it needs more room."}, {"t": 7.934, "d": 3.897, "text": "Nobody waits, and it is still slow: this is a long prompt."}], "rule": ["next", "Rule", "Look at the line first. It is one number."]}, {"dur": 11.587, "beats": [{"t": 0.5, "d": 2.235, "text": "The load test sends more and more users."}, {"t": 3.485, "d": 3.1, "text": "Up to eight, the tokens per second rise."}, {"t": 7.335, "d": 2.953, "text": "With sixteen, they do not rise, and the first word is late."}], "rule": ["warn", "The trap", "A test with one user shows no line."]}, {"dur": 12.116, "beats": [{"t": 0.5, "d": 3.363, "text": "A small file lets the GPU read less for each token."}, {"t": 4.613, "d": 2.078, "text": "A small model writes four guesses."}, {"t": 7.441, "d": 3.375, "text": "The large model checks all of them at once and corrects the last one."}], "rule": ["tip", "Tip", "Test the answers again after each change of the model file."]}, {"dur": 14.641, "beats": [{"t": 0.5, "d": 3.378, "text": "The later words are near the limit, so more places do not help."}, {"t": 4.628, "d": 4.197, "text": "Two more servers start before noon, and a load balancer spreads the users."}, {"t": 9.575, "d": 3.765, "text": "The alert rings when requests wait, long before customers complain."}], "rule": ["next", "Rule", "First the wait, then the repair."]}, {"dur": 12.895, "beats": [{"t": 0.5, "d": 2.603, "text": "With an API, the vendor runs the GPUs."}, {"t": 3.853, "d": 2.859, "text": "Your app keeps the prompt short and shows each word early."}, {"t": 7.461, "d": 4.133, "text": "Too many requests get the code 429, and your app tries again later."}], "rule": ["tip", "Tip", "Use another key for load tests."]}]} };
  window.LESSON_STAGE = keep;
})();
