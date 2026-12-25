/* w03d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d5 · Errors, retries, rate limits: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w03d5.tour.json). A star, with the engine of w00s: the bill app in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Victor stands at `tr` in each step. Each step is data: objects, links and beats. */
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
  var VIC = ['Victor', 'person', { role: 'customer', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: 'tan', wears: 'jumper' }], CUS = ['Customer', 'person', { role: 'person', cut: 'bun', hair: '#7A4A2C', shirt: '#5C7FA8', skin: 'light' }];
  var APP = ['Bill app', 'app'], LLM = ['Claude', 'model'], PAY = ['Payment service', 'tool'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var VA = ['va', 'tr', 'hub', 'both'], AP = ['ap', 'hub', 'tl', 'both'], AM = ['am', 'hub', 'bl', 'both'];
  var STEP = [
    { t: 'Two faults, one cause', obj: { hub: APP, tr: CUS, tl: PAY, bl: LLM, br: ['Log', 'ledger', { rows: 2 }] },
      links: [VA, AP, AM, ['al', 'hub', 'br']],
      label: 'A customer uses the bill app. The app calls a payment service and Claude. One reply gets lost, so the app pays two times. One question sends 27 requests to Claude.',
      beats: [
        { hi: 'tr hub', hot: 'va', note: { tr: ['pays a bill', 'mint'] }, go: [['va', 'req']] },
        { hi: 'tl', hot: 'ap', note: { tl: ['paid two times', 'danger'] }, go: [['ap', 'req'], ['ap', 'poison', 900, 1], ['ap', 'req', 1900]] },
        { hi: 'bl br', hot: 'am al', set: { br: { rows: 6 } }, note: { br: ['27 requests', 'danger'] }, go: [['am', 'heavy'], ['am', 'heavy', 500], ['al', 'write', 900]] }] },
    { t: 'Ask who must act', obj: { hub: APP, tr: VIC, tl: ['Account', 'ledger'], bl: LLM, br: ['Errors', 'form', { rows: [r('529'), r('400'), r('429')] }] },
      links: [VA, AM, ['ae', 'hub', 'br'], ['ac', 'tl', 'hub']],
      label: 'Claude sends an error. If it is too busy, time helps. If the request is wrong, Victor corrects it. If the account is at its limit, a person acts.',
      beats: [
        { hi: 'bl', hot: 'am', set: { br: { rows: [r('529', 'ok'), r('400'), r('429')] } }, note: { bl: ['too busy: wait', 'violet'] }, go: [['am', 'req'], ['am', 'poison', 1000, 1]] },
        { hi: 'tr br', hot: 'va ae', set: { br: { rows: [r('529', 'ok'), r('400', 'bad'), r('429')] } }, note: { tr: ['corrects it', 'sand'] }, go: [['va', 'write']] },
        { hi: 'tl', hot: 'ac', set: { br: { rows: [r('529', 'ok'), r('400', 'bad'), r('429', 'bad')] } }, note: { tl: ['at its limit', 'danger'] }, go: [['ac', 'poison']] }] },
    { t: 'How long to wait', obj: { hub: APP, tr: VIC, tl: ['Header', 'docs'], bl: LLM, br: ['Longest wait', 'form', { rows: [r('1 s'), r('2 s'), r('4 s')] }] },
      links: [VA, AM, ['ht', 'tl', 'hub'], ['aw', 'hub', 'br']],
      label: 'Claude sends the header retry-after with the seconds to wait. Without the header, the longest wait doubles, and the app picks a random time below it.',
      beats: [
        { hi: 'tl bl', hot: 'am ht', note: { tl: ['retry-after: 2', 'violet'] }, go: [['am', 'back', 0, 1], ['ht', 'write', 900]] },
        { hi: 'br', hot: 'aw', set: { br: { rows: [r('1 s', 'bad'), r('2 s', 'bad'), r('4 s', 'ok')] } }, note: { br: ['it doubles', 'sand'] }, go: [['aw', 'write']] },
        { hi: 'hub', hot: 'am', note: { hub: ['a random time', 'mint'] }, go: [['am', 'req', 700]] }] },
    { t: 'Stay below the rate limit', obj: { hub: APP, tr: VIC, tl: ['Large job', 'docs'], bl: LLM, br: ['Bucket', 'form', { rows: [r('permit', 'ok'), r('permit', 'ok'), r('permit', 'ok')] }] },
      links: [VA, AM, ['jq', 'tl', 'hub'], ['ab', 'hub', 'br', 'both']],
      label: 'Each request to Claude takes one permit out of a bucket. A burst empties the bucket. At a steady speed, each request finds a permit.',
      beats: [
        { hi: 'hub br', hot: 'ab am', note: { br: ['1 for each call', 'violet'] }, go: [['ab', 'msg', 0, 1], ['am', 'req', 900]] },
        { hi: 'tl br', hot: 'jq ab', set: { br: { rows: [r('permit', 'bad'), r('permit', 'bad'), r('permit', 'bad')] } }, note: { br: ['empty', 'danger'] }, go: [['jq', 'heavy'], ['jq', 'heavy', 300], ['ab', 'poison', 1000, 1]] },
        { hi: 'bl br', hot: 'ab am', set: { br: { rows: [r('permit', 'ok'), r('permit', 'ok'), r('permit', 'ok')] } }, note: { br: ['steady', 'mint'] }, go: [['ab', 'msg', 0, 1], ['am', 'req', 900]] }] },
    { t: 'One key for each payment', obj: { hub: APP, tr: CUS, tl: PAY, bl: ['Key', 'docs'], br: ['Saved keys', 'ledger', { rows: 0 }] },
      links: [VA, AP, ['ka', 'bl', 'hub'], ['pk', 'tl', 'br', 'both']].slice(0, 3),
      label: 'The app makes a key from the bill and the day. The payment service saves the key with the result. The second try has the same key, so no money moves.',
      beats: [
        { hi: 'bl', hot: 'ka', note: { bl: ['bill and day', 'violet'] }, go: [['ka', 'write']] },
        { hi: 'tl br', hot: 'ap', set: { br: { rows: 1 } }, note: { tl: ['no reply', 'danger'] }, go: [['ap', 'req'], ['ap', 'poison', 1000, 1]] },
        { hi: 'tl br', hot: 'ap', note: { tl: ['the same key', 'violet'] }, go: [['ap', 'req']] },
        { hi: 'tl tr', hot: 'ap va', note: { tl: ['no money moves', 'mint'], tr: ['paid one time', 'mint'] }, go: [['ap', 'back', 0, 1], ['va', 'back', 1000, 1]] }] },
    { t: 'One layer tries again', obj: { hub: APP, tr: VIC, tl: ['Loop', 'docs'], bl: ['Fake server', 'model', { mat: 'orange' }], br: ['Layers', 'form', { rows: [r('library'), r('loop'), r('engine')] }] },
      links: [VA, ['la', 'tl', 'hub'], AM, ['ay', 'hub', 'br']],
      label: 'Three layers can try again: the library, a loop and a workflow engine. Victor keeps only the library. A fake server on his laptop proves it with three requests.',
      beats: [
        { hi: 'br', hot: 'ay', note: { br: ['3 × 3 × 3 = 27', 'danger'] }, go: [['ay', 'heavy']] },
        { hi: 'tr br', hot: 'va', set: { br: { rows: [r('library', 'ok'), r('loop', 'bad'), r('engine', 'bad')] }, tl: { dim: true } }, note: { br: ['only one', 'mint'] }, go: [['va', 'write']] },
        { hi: 'bl hub', hot: 'am', note: { bl: ['3 requests', 'mint'] }, go: [['am', 'req'], ['am', 'poison', 1000, 1]] }] },
    { t: 'When to try again, and when to stop', obj: { hub: APP, tr: CUS, tl: ['Tries', 'form', { rows: [r('try 1', 'bad'), r('try 2', 'bad'), r('try 3')] }], bl: LLM, br: ['Second model', 'model', { mat: 'purple' }] },
      links: [VA, ['at', 'hub', 'tl'], AM, ['as', 'hub', 'br', 'both']],
      label: 'The last try fails. The app asks a second model on its own server. If this model also fails, the customer gets a clear message.',
      beats: [
        { hi: 'bl tl', hot: 'am at', set: { tl: { rows: [r('try 1', 'bad'), r('try 2', 'bad'), r('try 3', 'bad')] } }, note: { bl: ['too busy', 'danger'] }, go: [['am', 'req'], ['am', 'poison', 1000, 1]] },
        { hi: 'br', hot: 'as', note: { br: ['own server', 'violet'] }, go: [['as', 'req'], ['as', 'back', 1000, 1]] },
        { hi: 'tr', hot: 'va', note: { tr: ['a message', 'mint'] }, go: [['va', 'msg', 0, 1]] }] },
    { t: 'Dos and don’ts', obj: { hub: APP, tr: VIC, tl: PAY, bl: LLM, br: ['Who acts?', 'form', { rows: [r('time'), r('developer'), r('person')] }] },
      links: [VA, AP, AM, ['ae', 'hub', 'br']],
      label: 'Victor looks at each place that calls a server, and writes down who must act. Then the customer pays one time.',
      beats: [
        { hi: 'tr hub', hot: 'va ap am', go: [['va', 'req'], ['ap', 'req', 700], ['am', 'req', 700]] },
        { hi: 'br', hot: 'ae', set: { br: { rows: [r('time', 'ok'), r('developer', 'ok'), r('person', 'ok')] } }, note: { br: ['for each place', 'violet'] }, go: [['ae', 'write']] },
        { hi: 'tl', hot: 'ap', note: { tl: ['paid one time', 'mint'] }, go: [['ap', 'back', 0, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w03d5', title: 'Errors, retries, rate limits', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.108, "beats": [{"t": 0.5, "d": 5.199, "text": "Victor builds a bill app: customers pay in it, and an assistant answers with Claude."}, {"t": 6.449, "d": 4.628, "text": "One reply of the payment service gets lost, and the app sends the payment again."}, {"t": 11.827, "d": 3.981, "text": "For one question, the app also sends 27 requests to Claude."}], "rule": ["warn", "The trap", "A second try without a plan can do more damage than the error."]}, {"dur": 14.794, "beats": [{"t": 0.5, "d": 3.763, "text": "Claude is too busy: only time helps, so the app may try again."}, {"t": 5.013, "d": 4.639, "text": "The request is wrong: Victor must correct it, and a second try fails too."}, {"t": 10.402, "d": 3.091, "text": "The account is at its limit: a person must act."}], "rule": ["insight", "Key idea", "The status 429 can mean a short wait or a spend limit. Read the details of the error."]}, {"dur": 12.685, "beats": [{"t": 0.5, "d": 2.858, "text": "Claude says how long: the header has the number of seconds."}, {"t": 4.108, "d": 3.519, "text": "Without the header, each failure doubles the longest wait."}, {"t": 8.377, "d": 3.007, "text": "A random part keeps a thousand apps from one common moment."}], "rule": ["tip", "Tip", "Your library does this already. Do not write it a second time."]}, {"dur": 12.849, "beats": [{"t": 0.5, "d": 3.24, "text": "Each request to Claude takes one permit out of a bucket."}, {"t": 4.49, "d": 3.115, "text": "A burst empties the bucket, and the next requests fail."}, {"t": 8.355, "d": 3.194, "text": "At a steady speed, a new permit is there for each request."}], "rule": ["tip", "Tip", "Put a large job in a queue, and send it at a steady speed."]}, {"dur": 18.056, "beats": [{"t": 0.5, "d": 3.956, "text": "Before the first try, the app makes a key from the bill and the day."}, {"t": 5.206, "d": 3.06, "text": "The payment goes out with the key, and the reply gets lost."}, {"t": 9.016, "d": 4.072, "text": "The second try has the same key, so the service finds the first payment."}, {"t": 13.838, "d": 2.918, "text": "It sends the saved result, and no money moves."}], "rule": ["next", "Rule", "Make the key one time, and keep it for each try."]}, {"dur": 15.972, "beats": [{"t": 0.5, "d": 4.032, "text": "Three layers can try again: the library, a loop and a workflow engine."}, {"t": 5.282, "d": 3.541, "text": "Victor turns two of them off, and only the library stays."}, {"t": 9.573, "d": 5.098, "text": "A fake server fails on his laptop, and the app stops after three requests."}], "rule": ["next", "Rule", "One layer, two limits: the number of tries and the time."]}, {"dur": 12.279, "beats": [{"t": 0.5, "d": 2.718, "text": "Claude stays busy, and the last try fails."}, {"t": 3.968, "d": 2.881, "text": "So the app asks a second model on its own server."}, {"t": 7.598, "d": 3.381, "text": "If this model also fails, the user gets a clear message."}], "rule": ["insight", "Key idea", "A clear message is better than a long wait."]}, {"dur": 13.387, "beats": [{"t": 0.5, "d": 2.619, "text": "Victor looks at each place that calls a server."}, {"t": 3.869, "d": 3.519, "text": "For each one, he writes down who must act when it fails."}, {"t": 8.139, "d": 3.948, "text": "Then the customer pays one time, also when a reply gets lost."}], "rule": ["next", "Next step", "Search your own code for a line that catches every error."]}]} };
  window.LESSON_STAGE = keep;
})();
