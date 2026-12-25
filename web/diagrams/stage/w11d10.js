/* w11d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d10 · KV cache blocks and FlashAttention by hand: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w11d10.tour.json). A star, with the engine of w00s: the server or the cache in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Leo or Emma stands at `tr`. Each step is data: objects, links and beats. */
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
  var LEO = ['Leo', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#33415C', skin: 'light' }], EMMA = ['Emma', 'person', { role: 'person', cut: 'bob', hair: '#B98A4E', shirt: '#5E7A4A', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'Waiting next to an empty cache', obj: { hub: ['Server', 'app'], tr: LEO, tl: ['12 chats', 'docs'], bl: ['Limit', 'form', { rows: [r('12')] }], br: ['KV cache', 'shelf'] },
      links: [['ls', 'tr', 'hub'], ['cs', 'tl', 'hub', 'both'], ['ms', 'bl', 'hub'], ['sc', 'hub', 'br', 'both']],
      label: 'Twelve chats are inside, and a crowd stands at the door. The room behind the door is almost empty. So the door is the problem, and not the room.',
      beats: [
        { hi: 'tl tr', hot: 'cs ls', note: { tr: ['waits', 'danger'] }, go: [['cs', 'req'], ['ls', 'poison', 700]] },
        { hi: 'br', hot: 'sc', note: { br: ['17% used', 'sand'] }, go: [['sc', 'back', 0, 1]] },
        { hi: 'bl', hot: 'ms', set: { bl: { rows: [r('12', 'bad')] } }, note: { bl: ['the door', 'danger'] }, go: [['ms', 'poison']] }] },
    { t: 'The cost of one token', obj: { hub: ['Plan', 'form', { rows: [r('weights'), r('software'), r('cache')] }], tr: EMMA, tl: ['Config', 'docs'], bl: ['Weights', 'docs'], br: ['GPU', 'gpu'] },
      links: [['cp', 'tl', 'hub'], ['ep', 'tr', 'hub'], ['wp', 'bl', 'hub'], ['pg', 'hub', 'br']],
      label: 'The config gives five numbers. They make 320 KiB for one token. The weights take one half of the GPU, and the tokens fill the rest.',
      beats: [
        { hi: 'tl', hot: 'cp', note: { tl: ['5 numbers', 'violet'] }, go: [['cp', 'req']] },
        { hi: 'tr hub', hot: 'ep', note: { hub: ['320 KiB each', 'violet'] }, go: [['ep', 'req']] },
        { hi: 'bl br', hot: 'wp pg', set: { hub: { rows: [r('weights', 'ok'), r('software', 'ok'), r('cache', 'ok')] } }, note: { bl: ['42.5 GB', 'sand'], br: ['99,000 tokens', 'mint'] }, go: [['wp', 'req'], ['pg', 'write', 900]] }] },
    { t: 'Reserved, but empty', obj: { hub: ['Old server', 'app'], tr: LEO, tl: ['Chat 1', 'docs'], bl: ['Chat 12', 'docs'], br: ['Memory', 'shelf'] },
      links: [['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['m', 'hub', 'br', 'both'], ['ls', 'tr', 'hub']],
      label: 'Each chat asks for the longest place. It fills a small corner of it. After twelve chats, the thirteenth one goes away.',
      beats: [
        { hi: 'tl br', hot: 'a m', note: { tl: ['8,192 places', 'sand'] }, go: [['a', 'req'], ['m', 'write', 800]] },
        { hi: 'br', hot: 'm', note: { br: ['18% used', 'sand'] }, go: [['m', 'back', 0, 1]] },
        { hi: 'bl tr', hot: 'b ls', note: { tr: ['number 13', 'danger'], bl: ['the last one', 'sand'] }, go: [['b', 'req'], ['ls', 'poison', 900]] }] },
    { t: 'One block at a time', obj: { hub: ['Server', 'app'], tr: ['Chat B', 'docs'], tl: ['Chat A', 'docs'], bl: ['Block table', 'form', { rows: [r('0: place 0'), r('1: place 1'), r('2: place 6')] }], br: ['Blocks', 'shelf'] },
      links: [['a', 'tl', 'hub'], ['bb', 'tr', 'hub'], ['t', 'hub', 'bl', 'both'], ['m', 'hub', 'br', 'both']],
      label: 'A chat takes a block when it needs one. The table writes down the place. Another chat with the same start points to the same block.',
      beats: [
        { hi: 'tl br', hot: 'a m', note: { br: ['+ 1 block', 'mint'] }, go: [['a', 'req'], ['m', 'write', 800]] },
        { hi: 'bl', hot: 't', set: { bl: { rows: [r('0: place 0', 'ok'), r('1: place 1', 'ok'), r('2: place 6', 'ok')] } }, go: [['t', 'write']] },
        { hi: 'tr br', hot: 'bb m', note: { tr: ['same start', 'violet'], br: ['shared', 'mint'] }, go: [['bb', 'req'], ['m', 'req', 800]] }] },
    { t: 'The worst case is not the limit', obj: { hub: ['vLLM', 'app'], tr: EMMA, tl: ['Start log', 'docs'], bl: ['Limit', 'form', { rows: [r('12')] }], br: ['KV cache', 'shelf'] },
      links: [['vl', 'hub', 'tl'], ['ev', 'tr', 'hub'], ['lv', 'bl', 'hub'], ['vc', 'hub', 'br', 'both']],
      label: 'The server starts and prints 12.11x. Somebody copies the 12 into the limit. The cache stays empty, and the queue grows.',
      beats: [
        { hi: 'hub tl', hot: 'vl', note: { tl: ['12.11x', 'violet'] }, go: [['vl', 'write']] },
        { hi: 'bl', hot: 'lv', set: { bl: { rows: [r('12', 'bad')] } }, note: { bl: ['copied', 'danger'] }, go: [['lv', 'poison']] },
        { hi: 'br tr', hot: 'vc ev', note: { br: ['empty', 'sand'], tr: ['finds it', 'mint'] }, go: [['vc', 'back', 0, 1], ['ev', 'req', 900]] }] },
    { t: 'Raise the limit, and look at the pauses', obj: { hub: ['vLLM', 'app'], tr: ['Queue', 'docs'], tl: ['Limit', 'form', { rows: [r('12')] }], bl: ['Paused', 'docs'], br: ['KV cache', 'shelf'] },
      links: [['tv', 'tl', 'hub'], ['qv', 'tr', 'hub'], ['vp', 'hub', 'bl', 'both'], ['vc', 'hub', 'br', 'both']],
      label: 'Emma raises the limit, and the queue goes away. Then many more people come, and no block is free. One chat must leave, and later it starts its work again.',
      beats: [
        { hi: 'tl tr', hot: 'tv qv', set: { tl: { rows: [r('40', 'ok')] } }, note: { tr: ['1 step', 'mint'], br: ['57%', 'mint'] }, go: [['tv', 'req'], ['qv', 'req', 700]] },
        { hi: 'tr br', hot: 'qv vc', note: { tr: ['120 people', 'sand'], br: ['99%', 'danger'] }, go: [['qv', 'req'], ['qv', 'req', 250], ['qv', 'req', 500], ['vc', 'poison', 900]] },
        { hi: 'bl', hot: 'vp', note: { bl: ['208 times', 'danger'] }, go: [['vp', 'poison'], ['vp', 'back', 1300, 1]] }] },
    { t: 'Read it in tiles', obj: { hub: ['Fast memory', 'gpu'], tr: ['Result', 'form', { rows: [r('the same')] }], tl: ['Table', 'docs'], bl: ['Slow memory', 'shelf'], br: ['Note', 'form', { rows: [r('largest'), r('sum'), r('output')] }] },
      links: [['tf', 'tl', 'hub'], ['sf', 'bl', 'hub'], ['fn', 'hub', 'br', 'both'], ['fr', 'hub', 'tr']],
      label: 'The table of scores is too large for the fast memory. One tile goes in, and a small note stays. After the last tile, the note is the result.',
      beats: [
        { hi: 'tl', hot: 'tf', note: { tl: ['2 GiB', 'danger'] }, go: [['tf', 'poison']] },
        { hi: 'bl br', hot: 'sf fn', set: { br: { rows: [r('largest', 'ok'), r('sum', 'ok'), r('output', 'ok')] } }, note: { bl: ['one tile', 'violet'] }, go: [['sf', 'req'], ['fn', 'write', 800]] },
        { hi: 'tr', hot: 'sf fn fr', set: { tr: { rows: [r('the same', 'ok')] } }, note: { tr: ['fast', 'mint'] }, go: [['sf', 'req'], ['fn', 'back', 700, 1], ['fr', 'write', 1400]] }] },
    { t: 'Who needs these numbers', obj: { hub: ['Your app', 'app'], tr: EMMA, tl: ['Service', 'app', { mat: 'purple' }], bl: ['Laptop', 'gpu'], br: ['Server log', 'form', { rows: [r('running'), r('waiting'), r('cache')] }] },
      links: [['ea', 'tr', 'hub'], ['a', 'hub', 'tl'], ['b', 'hub', 'bl'], ['c', 'hub', 'br', 'both']],
      label: 'With a service, you send the shared text first. On your laptop, you limit the context. For many people, you read the log each day.',
      beats: [
        { hi: 'tl', hot: 'a', note: { tl: ['shared first', 'violet'] }, go: [['a', 'req']] },
        { hi: 'bl', hot: 'b', note: { bl: ['short context', 'sand'] }, go: [['b', 'req']] },
        { hi: 'br tr', hot: 'c ea', set: { br: { rows: [r('running', 'ok'), r('waiting', 'ok'), r('cache', 'ok')] } }, go: [['ea', 'req'], ['c', 'back', 800, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w11d10', title: 'KV cache blocks and FlashAttention by hand', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 11.005, "beats": [{"t": 0.5, "d": 2.763, "text": "Twelve chats are inside, and a crowd stands at the door."}, {"t": 4.013, "d": 2.149, "text": "The room behind the door is almost empty."}, {"t": 6.912, "d": 2.793, "text": "So the door is the problem, and not the room."}], "rule": ["insight", "Key idea", "Waiting with an empty cache means: a setting is wrong."]}, {"dur": 11.892, "beats": [{"t": 0.5, "d": 1.897, "text": "The config gives five numbers."}, {"t": 3.147, "d": 2.875, "text": "They make 320 KiB for one token."}, {"t": 6.772, "d": 3.82, "text": "The weights take one half of the GPU, and the tokens fill the rest."}], "rule": ["next", "Rule", "Add the cache to your plan."]}, {"dur": 10.824, "beats": [{"t": 0.5, "d": 2.459, "text": "Each chat asks for the longest place."}, {"t": 3.709, "d": 1.741, "text": "It fills a small corner of it."}, {"t": 6.2, "d": 3.323, "text": "After twelve chats, the thirteenth one goes away."}], "rule": ["warn", "The trap", "Reserved memory looks full, and it is empty."]}, {"dur": 10.017, "beats": [{"t": 0.5, "d": 2.316, "text": "A chat takes a block when it needs one."}, {"t": 3.566, "d": 1.67, "text": "The table writes down the place."}, {"t": 5.986, "d": 2.731, "text": "Another chat with the same start points to the same block."}], "rule": ["tip", "Tip", "Shared text goes to the start of the prompt."]}, {"dur": 11.501, "beats": [{"t": 0.5, "d": 3.232, "text": "The server starts and prints 12.11x."}, {"t": 4.482, "d": 2.311, "text": "Somebody copies the 12 into the limit."}, {"t": 7.543, "d": 2.658, "text": "The cache stays empty, and the queue grows."}], "rule": ["warn", "The trap", "12.11x is for the longest chats only."]}, {"dur": 11.715, "beats": [{"t": 0.5, "d": 2.638, "text": "Emma raises the limit, and the queue goes away."}, {"t": 3.888, "d": 2.829, "text": "Then many more people come, and no block is free."}, {"t": 7.468, "d": 2.947, "text": "One chat must leave, and later it starts its work again."}], "rule": ["next", "Rule", "Go up in steps, and look at the preemptions."]}, {"dur": 12.42, "beats": [{"t": 0.5, "d": 2.965, "text": "The table of scores is too large for the fast memory."}, {"t": 4.215, "d": 2.908, "text": "One tile goes in, and a small note stays."}, {"t": 7.873, "d": 3.247, "text": "After the last tile, the note is the result."}], "rule": ["insight", "Key idea", "Less traffic to the slow memory, the same result."]}, {"dur": 10.618, "beats": [{"t": 0.5, "d": 2.577, "text": "With a service, you send the shared text first."}, {"t": 3.827, "d": 2.211, "text": "On your laptop, you limit the context."}, {"t": 6.788, "d": 2.53, "text": "For many people, you read the log each day."}], "rule": ["tip", "Tip", "Read the log before you buy a GPU."]}]} };
  window.LESSON_STAGE = keep;
})();
