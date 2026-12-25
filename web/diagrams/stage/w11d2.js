/* w11d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d2 · Running models locally: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w11d2.tour.json). A star, with the engine of w00s: the laptop or its memory in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. A person or the cloud stands at `tr`. Each step is data: objects, links and beats. */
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
  var DOC = ['Doctor', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#C6D1E3', skin: 'light' }], JACK = ['Jack', 'person', { role: 'person', cut: 'short', hair: '#C9A15E', shirt: '#A06A48', skin: 'light' }];
  var LLM = ['Model', 'model'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'Too large for the laptop', obj: { hub: ['Laptop', 'gpu'], tr: DOC, tl: ['16 bits', 'box'], bl: ['4 bits', 'box', { mat: 'green' }], br: ['Memory', 'form', { rows: [r('system', 'ok'), r('model'), r('chat')] }] },
      links: [['dl', 'tr', 'hub'], ['al', 'tl', 'hub'], ['bl2', 'bl', 'hub'], ['lm', 'hub', 'br', 'both']],
      label: 'A model stands next to a laptop. Each of its weights takes two bytes, and the laptop has no room for it. With half a byte for each weight, it goes in.',
      beats: [
        { hi: 'tl hub', hot: 'al', go: [['al', 'req']] },
        { hi: 'tl br', hot: 'al lm', set: { br: { rows: [r('system', 'ok'), r('model', 'bad'), r('chat')] } }, note: { tl: ['16 GB', 'danger'], br: ['no room', 'danger'] }, go: [['al', 'poison'], ['lm', 'back', 900, 1]] },
        { hi: 'bl br', hot: 'bl2 lm', set: { br: { rows: [r('system', 'ok'), r('model', 'ok'), r('chat', 'ok')] } }, note: { bl: ['5 GB', 'mint'], br: ['it fits', 'mint'] }, go: [['bl2', 'req'], ['lm', 'write', 800]] }] },
    { t: 'Fewer bits for each weight', obj: { hub: ['Rounder', 'tool'], tl: ['Weight', 'form', { rows: [r('0.12')] }], bl: ['In the file', 'form', { rows: [r('3')] }], br: ['Scale', 'form', { rows: [r('0.044')] }], tr: ['Comes back', 'form', { rows: [r('0.13')] }] },
      links: [['wr', 'tl', 'hub'], ['rf', 'hub', 'bl', 'both'], ['rs', 'hub', 'br', 'both'], ['rb', 'hub', 'tr']],
      label: 'A long number goes into the rounder. A small number and a scale come out. They come back together, and the result is only a little wrong.',
      beats: [
        { hi: 'tl hub', hot: 'wr', go: [['wr', 'req']] },
        { hi: 'bl br', hot: 'rf rs', set: { bl: { rows: [r('3', 'ok')] }, br: { rows: [r('0.044', 'ok')] } }, note: { bl: ['4 bits', 'mint'], br: ['for a group', 'sand'] }, go: [['rf', 'write'], ['rs', 'write', 500]] },
        { hi: 'tr', hot: 'rf rs rb', set: { tr: { rows: [r('0.13', 'ok')] } }, note: { tr: ['0.01 off', 'sand'] }, go: [['rf', 'back', 0, 1], ['rs', 'back', 300, 1], ['rb', 'req', 1100]] }] },
    { t: 'Almost as good, and faster', obj: { hub: ['Test', 'app'], tl: ['20 recordings', 'docs'], bl: ['32 bits', 'model'], br: ['8 bits', 'model', { mat: 'green' }], tr: ['Result', 'form', { rows: [r('same text'), r('speed')] }] },
      links: [['it', 'tl', 'hub'], ['a', 'hub', 'bl', 'both'], ['b', 'hub', 'br', 'both'], ['tr2', 'hub', 'tr']],
      label: 'The same recordings go to both forms. Both write the same text. The small form also sends its tokens faster.',
      beats: [
        { hi: 'tl bl br', hot: 'it a b', go: [['it', 'req'], ['a', 'req', 800], ['b', 'req', 800]] },
        { hi: 'hub tr', hot: 'a b tr2', set: { tr: { rows: [r('same text', 'ok'), r('speed')] } }, note: { tr: ['20 of 20', 'mint'] }, go: [['a', 'back', 0, 1], ['b', 'back', 0, 1], ['tr2', 'write', 1000]] },
        { hi: 'br', hot: 'b', set: { tr: { rows: [r('same text', 'ok'), r('speed', 'ok')] } }, note: { br: ['faster', 'mint'] }, go: [['b', 'back', 0, 1], ['b', 'back', 250, 1], ['b', 'back', 500, 1]] }] },
    { t: 'Read the label', obj: { hub: ['Ollama', 'app'], tr: JACK, tl: ['Label', 'form', { rows: [r('4.5B'), r('nvfp4')] }], bl: ['Rule', 'form', { rows: [r('2.3 GB')] }], br: ['Real file', 'form', { rows: [r('4.0 GB')] }] },
      links: [['jo', 'tr', 'hub'], ['ol', 'hub', 'tl'], ['or', 'hub', 'bl'], ['of', 'hub', 'br', 'both']],
      label: 'The label says 4.5B and nvfp4. The rule gives 2.3 gigabytes, and the disk says 4.0. The list of words is the reason: it kept its 16 bits.',
      beats: [
        { hi: 'tr tl', hot: 'jo ol', set: { tl: { rows: [r('4.5B', 'ok'), r('nvfp4', 'ok')] } }, go: [['jo', 'req'], ['ol', 'write', 800]] },
        { hi: 'bl br', hot: 'or of', set: { br: { rows: [r('4.0 GB', 'ok')] } }, note: { bl: ['too small', 'sand'], br: ['4.0 GB', 'mint'] }, go: [['or', 'write'], ['of', 'back', 700, 1]] },
        { hi: 'br', hot: 'of', note: { br: ['words: 16 bits', 'sand'] }, go: [['of', 'back', 0, 1]] }] },
    { t: 'Room for the open chat', obj: { hub: ['Memory', 'gpu'], tl: ['Weights', 'box'], tr: ['Short chat', 'docs'], bl: ['Long document', 'docs'], br: ['KV cache', 'shelf'] },
      links: [['wm', 'tl', 'hub'], ['sm', 'tr', 'hub'], ['lm', 'bl', 'hub'], ['mc', 'hub', 'br', 'both']],
      label: 'The weights are in the memory, and a short chat needs little room. A long document comes, and the cache grows. At the end, the cache is larger than the weights.',
      beats: [
        { hi: 'tl tr', hot: 'wm sm', note: { tl: ['5 GB', 'violet'], br: ['0.5 GB', 'mint'] }, go: [['wm', 'req'], ['sm', 'req', 600]] },
        { hi: 'bl br', hot: 'lm mc', note: { br: ['4.3 GB', 'sand'] }, go: [['lm', 'req'], ['mc', 'write', 800]] },
        { hi: 'hub br', hot: 'lm mc', note: { br: ['17 GB', 'danger'] }, go: [['lm', 'poison'], ['mc', 'write', 700], ['mc', 'write', 1000]] }] },
    { t: 'Start it, and make it fit', obj: { hub: ['Ollama', 'app'], tr: JACK, tl: ['Context', 'form', { rows: [r('32,768')] }], bl: ['GPU', 'gpu'], br: ['CPU', 'gpu'] },
      links: [['jo', 'tr', 'hub'], ['co', 'tl', 'hub'], ['og', 'hub', 'bl', 'both'], ['oc', 'hub', 'br', 'both']],
      label: 'The status shows a part on the CPU, and the answer is slow. A shorter context makes the cache small. Now the status says 100 percent GPU.',
      beats: [
        { hi: 'br', hot: 'og oc', note: { br: ['slow part', 'danger'] }, go: [['og', 'back', 0, 1], ['oc', 'poison', 500, 1]] },
        { hi: 'tr tl', hot: 'jo co', set: { tl: { rows: [r('8,192', 'ok')] } }, go: [['jo', 'req'], ['co', 'req', 800]] },
        { hi: 'bl', hot: 'og', note: { bl: ['100% GPU', 'mint'], br: ['free', 'mint'] }, go: [['og', 'req'], ['og', 'back', 700, 1]] }] },
    { t: 'Call it from your code', obj: { hub: ['Your app', 'app'], tr: DOC, tl: ['Cloud', 'gpu'], bl: LLM, br: ['Notes', 'docs'] },
      links: [['da', 'tr', 'hub', 'both'], ['ac', 'hub', 'tl'], ['am', 'hub', 'bl', 'both'], ['an', 'br', 'hub']],
      label: 'The app sends its question to localhost. The model reads the note next to it. The answer comes back, and the cloud got nothing.',
      beats: [
        { hi: 'tr bl', hot: 'da am', note: { bl: ['localhost', 'violet'] }, go: [['da', 'req'], ['am', 'req', 900]] },
        { hi: 'br', hot: 'an am', go: [['an', 'req'], ['am', 'req', 800]] },
        { hi: 'tr tl', hot: 'am da', note: { tl: ['got nothing', 'mint'] }, go: [['am', 'back', 0, 1], ['da', 'back', 900, 1]] }] },
    { t: 'Keep it private, and choose', obj: { hub: ['Ollama', 'app'], tr: ['Stranger', 'person', { role: 'person', cut: 'short', hair: '#4A3A33', shirt: '#6B7280', skin: 'light' }], tl: ['Your app', 'app', { mat: 'purple' }], bl: ['Address', 'form', { rows: [r('127.0.0.1')] }], br: ['Notes', 'docs'] },
      links: [['so', 'tr', 'hub'], ['ao', 'tl', 'hub', 'both'], ['ad', 'bl', 'hub'], ['on', 'hub', 'br']],
      label: 'A stranger in the network looks for open servers. With 127.0.0.1, the door is closed. With 0.0.0.0, it is open, and nobody asks for a password.',
      beats: [
        { hi: 'tr', hot: 'so', go: [['so', 'poison']] },
        { hi: 'bl hub', hot: 'ad ao', set: { bl: { rows: [r('127.0.0.1', 'ok')] } }, note: { hub: ['closed', 'mint'] }, go: [['ad', 'req'], ['ao', 'req', 600]] },
        { hi: 'tr hub', hot: 'ad so', set: { bl: { rows: [r('0.0.0.0', 'bad')] } }, note: { hub: ['open', 'danger'] }, go: [['ad', 'poison'], ['so', 'poison', 700]] }] }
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
  window.LESSON_STAGE = { id: 'w11d2', title: 'Running models locally', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.447, "beats": [{"t": 0.5, "d": 2.363, "text": "A model stands next to a laptop."}, {"t": 3.613, "d": 4.197, "text": "Each of its weights takes two bytes, and the laptop has no room for it."}, {"t": 8.56, "d": 2.587, "text": "With half a byte for each weight, it goes in."}], "rule": ["tip", "Tip", "Keep room for the system and your programs."]}, {"dur": 11.249, "beats": [{"t": 0.5, "d": 1.938, "text": "A long number goes into the rounder."}, {"t": 3.188, "d": 2.179, "text": "A small number and a scale come out."}, {"t": 6.118, "d": 3.831, "text": "They come back together, and the result is only a little wrong."}], "rule": ["insight", "Key idea", "One scale for a small group keeps the error small."]}, {"dur": 10.675, "beats": [{"t": 0.5, "d": 2.458, "text": "The same recordings go to both forms."}, {"t": 3.708, "d": 2.057, "text": "Both write the same text."}, {"t": 6.515, "d": 2.86, "text": "The small form also sends its tokens faster."}], "rule": ["next", "Rule", "Test with your own questions."]}, {"dur": 15.513, "beats": [{"t": 0.5, "d": 4.088, "text": "The label says 4.5B and nvfp4."}, {"t": 5.338, "d": 4.734, "text": "The rule gives 2.3 GB, and the disk says 4.0."}, {"t": 10.822, "d": 3.391, "text": "The list of words is the reason: it kept its 16 bits."}], "rule": ["tip", "Tip", "Trust the size in ollama list."]}, {"dur": 13.246, "beats": [{"t": 0.5, "d": 3.808, "text": "The weights are in the memory, and a short chat needs little room."}, {"t": 5.058, "d": 3.022, "text": "A long document comes, and the cache grows."}, {"t": 8.83, "d": 3.117, "text": "At the end, the cache is larger than the weights."}], "rule": ["warn", "Watch for", "A longer context costs memory."]}, {"dur": 12.559, "beats": [{"t": 0.5, "d": 3.995, "text": "The status shows a part on the CPU, and the answer is slow."}, {"t": 5.245, "d": 2.481, "text": "A shorter context makes the cache small."}, {"t": 8.476, "d": 2.783, "text": "Now the status says 100% GPU."}], "rule": ["next", "Rule", "Make the cheapest change first."]}, {"dur": 10.09, "beats": [{"t": 0.5, "d": 2.435, "text": "The app sends its question to localhost."}, {"t": 3.685, "d": 1.799, "text": "The model reads the note next to it."}, {"t": 6.234, "d": 2.556, "text": "The answer comes back, and the cloud got nothing."}], "rule": ["insight", "Key idea", "Only the address and the name change."]}, {"dur": 14.78, "beats": [{"t": 0.5, "d": 2.586, "text": "A stranger in the network looks for open servers."}, {"t": 3.836, "d": 3.759, "text": "With 127.0.0.1, the door is closed."}, {"t": 8.345, "d": 5.135, "text": "With 0.0.0.0, it is open, and nobody asks for a password."}], "rule": ["warn", "The trap", "Local is not always private."]}]} };
  window.LESSON_STAGE = keep;
})();
