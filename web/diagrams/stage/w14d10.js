/* w14d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d10 · The Kotlin path: the same helper on the JVM: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w14d10.tour.json). A star, with the engine of w00s: the check or the bill in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Zoe or the customer stands at `tr`. Each step is data: objects, links and beats. */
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
  var ZOE = ['Zoe', 'person', { role: 'person', cut: 'curly', hair: '#1E1A1A', shirt: '#7C8450', skin: 'dark' }], CUS = ['Customer', 'person', { role: 'person', cut: 'bob', hair: '#5B4636', shirt: '#B98A54', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'One lost cent', obj: { hub: ['The bill', 'form', { rows: [r('$19.99')] }], tr: CUS, tl: ['Python', 'app', { mat: 'purple' }], bl: ['Kotlin', 'app'], br: ['Late fee', 'docs'] },
      links: [['p', 'tl', 'hub'], ['k', 'bl', 'hub'], ['c', 'tr', 'hub'], ['f', 'hub', 'br']],
      label: 'The old code and the new one get a bill. Each one sends its payment. One cent stays behind on the table.',
      beats: [
        { hi: 'tr hub', hot: 'c', go: [['c', 'req']] },
        { hi: 'tl bl', hot: 'p k', note: { tl: ['1999', 'mint'], bl: ['1998', 'danger'] }, go: [['p', 'req'], ['k', 'poison', 600]] },
        { hi: 'hub br', hot: 'f', set: { hub: { rows: [r('1 cent open', 'bad')] } }, note: { br: ['$30', 'danger'] }, go: [['f', 'poison']] }] },
    { t: 'One set of files', obj: { hub: ['Shared files', 'shelf'], tr: ZOE, tl: ['Python', 'app', { mat: 'purple' }], bl: ['Kotlin', 'app'], br: ['Archive', 'docs'] },
      links: [['p', 'hub', 'tl'], ['k', 'hub', 'bl'], ['a', 'br', 'hub'], ['z', 'tr', 'hub']],
      label: 'The tasks lie in one place. A reply from the archive plays the model. Two readers, and nobody makes a copy.',
      beats: [
        { hi: 'hub tr', hot: 'z', note: { hub: ['23 tasks', 'sand'] }, go: [['z', 'write']] },
        { hi: 'br', hot: 'a', note: { br: ['no model', 'violet'] }, go: [['a', 'req']] },
        { hi: 'tl bl', hot: 'p k', note: { tl: ['the same', 'mint'], bl: ['the same', 'mint'] }, go: [['p', 'req'], ['k', 'req']] }] },
    { t: 'Compare what it did', obj: { hub: ['The script', 'form', { rows: [r('sources'), r('decision'), r('rows'), r('checks')] }], tr: ZOE, tl: ['Data of Python', 'ledger', { rows: 4 }], bl: ['Data of Kotlin', 'ledger', { rows: 4 }], br: ['The words', 'docs'] },
      links: [['p', 'tl', 'hub'], ['k', 'bl', 'hub'], ['z', 'hub', 'tr']],
      label: 'A task runs through both sides. The script looks into both databases. The sentences stay out of it.',
      beats: [
        { hi: 'tl bl', hot: '' },
        { hi: 'hub tl bl', hot: 'p k', set: { hub: { rows: [r('sources', 'ok'), r('decision', 'ok'), r('rows', 'ok'), r('checks', 'ok')] } }, go: [['p', 'req'], ['k', 'req', 400]] },
        { hi: 'br tr', hot: 'z', note: { br: ['not here', 'sand'] }, go: [['z', 'req']] }] },
    { t: 'Test the check itself', obj: { hub: ['The check', 'form', { rows: [r('23 tasks'), r('$19.99')] }], tr: ZOE, tl: ['Wrong limit', 'docs'], bl: ['Cut cents', 'docs'], br: ['Result', 'docs'] },
      links: [['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['r', 'hub', 'br'], ['z', 'tr', 'hub']],
      label: 'A wrong limit goes in, and five lamps turn red. A cut cent goes in, and no lamp turns red. One more task brings it to light.',
      beats: [
        { hi: 'tl br', hot: 'a r', set: { hub: { rows: [r('23 tasks', 'bad'), r('$19.99')] } }, note: { br: ['5 differ', 'danger'] }, go: [['a', 'poison'], ['r', 'poison', 900]] },
        { hi: 'bl br', hot: 'b r', set: { hub: { rows: [r('23 tasks', 'ok'), r('$19.99')] } }, note: { br: ['0 differ', 'sand'] }, go: [['b', 'poison'], ['r', 'req', 900]] },
        { hi: 'tr br', hot: 'z r', set: { hub: { rows: [r('23 tasks', 'ok'), r('$19.99', 'bad')] } }, note: { br: ['1 differs', 'danger'] }, go: [['z', 'write'], ['r', 'poison', 900]] }] },
    { t: 'Where the two sides differ', obj: { hub: ['New tasks', 'form', { rows: [r('money'), r('dates'), r('limit')] }], tr: ZOE, tl: ['$1.13', 'docs'], bl: ['January 31', 'docs'], br: ['Old limit', 'docs'] },
      links: [['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['c', 'br', 'hub'], ['z', 'tr', 'hub']],
      label: 'A price with odd cents goes in. A date at the end of the month follows. A limit from the old side does not fit here.',
      beats: [
        { hi: 'tl', hot: 'a', set: { hub: { rows: [r('money', 'ok'), r('dates'), r('limit')] } }, go: [['a', 'write']] },
        { hi: 'bl tr', hot: 'b', set: { hub: { rows: [r('money', 'ok'), r('dates', 'ok'), r('limit')] } }, go: [['b', 'write']] },
        { hi: 'br', hot: 'c', set: { hub: { rows: [r('money', 'ok'), r('dates', 'ok'), r('limit', 'bad')] } }, note: { br: ['does not fit', 'danger'] }, go: [['c', 'poison']] }] },
    { t: 'Two taps, and no answer', obj: { hub: ['The bill', 'form', { rows: [r('open')] }], tr: CUS, tl: ['Two taps', 'docs'], bl: ['The clock', 'form', { rows: [r('15 minutes')] }], br: ['Payments', 'ledger', { rows: 3 }] },
      links: [['a', 'tl', 'hub'], ['c', 'hub', 'tr', 'both'], ['t', 'bl', 'hub'], ['p', 'hub', 'br']],
      label: 'Two hands reach for one bill, and the lock lets one in. Another request waits for a person. The clock runs out, and the money stays where it is.',
      beats: [
        { hi: 'tl br', hot: 'a p', set: { hub: { rows: [r('locked')] } }, note: { br: ['1 payment', 'mint'] }, go: [['a', 'req'], ['a', 'req', 250], ['p', 'write', 1000]] },
        { hi: 'hub tr', hot: 'c', set: { hub: { rows: [r('waits')] } }, note: { tr: ['yes or no?', 'sand'] }, go: [['c', 'req']] },
        { hi: 'bl hub', hot: 't', set: { bl: { rows: [r('0 minutes', 'bad')] }, hub: { rows: [r('expired', 'bad')] } }, note: { tr: ['no answer', 'sand'], br: ['no new one', 'mint'] }, go: [['t', 'poison']] }] },
    { t: 'When a parity check fits', obj: { hub: ['Requests', 'shelf'], tr: CUS, tl: ['Old version', 'app', { mat: 'purple' }], bl: ['New version', 'app'], br: ['Differences', 'form', { rows: [r('accepted'), r('reason')] }] },
      links: [['c', 'tr', 'hub'], ['o', 'hub', 'tl'], ['n', 'hub', 'bl'], ['d', 'hub', 'br']],
      label: 'Copies of real requests go to the new side. A few customers follow. The old side stays warm for some weeks.',
      beats: [
        { hi: 'hub bl', hot: 'o n', note: { bl: ['pays nothing', 'sand'] }, go: [['o', 'req'], ['n', 'req', 300]] },
        { hi: 'tr bl', hot: 'c n', note: { bl: ['a few users', 'mint'] }, go: [['c', 'req'], ['n', 'req', 900]] },
        { hi: 'tl br', hot: 'd', set: { br: { rows: [r('accepted', 'ok'), r('reason', 'ok')] } }, note: { tl: ['ready', 'mint'] }, go: [['d', 'write']] }] }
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
  window.LESSON_STAGE = { id: 'w14d10', title: 'The Kotlin path: the same helper on the JVM', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 9.318, "beats": [{"t": 0.5, "d": 2.305, "text": "The old code and the new one get a bill."}, {"t": 3.555, "d": 1.602, "text": "Each one sends its payment."}, {"t": 5.907, "d": 2.111, "text": "One cent stays behind on the table."}], "rule": ["warn", "The trap", "Green tests of the new version do not know the old one."]}, {"dur": 10.184, "beats": [{"t": 0.5, "d": 1.959, "text": "The tasks lie in one place."}, {"t": 3.209, "d": 2.485, "text": "A reply from the archive plays the model."}, {"t": 6.444, "d": 2.44, "text": "Two readers, and nobody makes a copy."}], "rule": ["next", "Rule", "One set of files, read in place."]}, {"dur": 9.387, "beats": [{"t": 0.5, "d": 2.12, "text": "A task runs through both sides."}, {"t": 3.37, "d": 2.42, "text": "The script looks into both databases."}, {"t": 6.539, "d": 1.548, "text": "The sentences stay out of it."}], "rule": ["insight", "Key idea", "Effects count, and not words."]}, {"dur": 11.605, "beats": [{"t": 0.5, "d": 3.471, "text": "A wrong limit goes in, and five lamps turn red."}, {"t": 4.721, "d": 2.865, "text": "A cut cent goes in, and no lamp turns red."}, {"t": 8.336, "d": 1.969, "text": "One more task brings it to light."}], "rule": ["warn", "Watch for", "A green check can have a hole."]}, {"dur": 10.454, "beats": [{"t": 0.5, "d": 2.17, "text": "A price with odd cents goes in."}, {"t": 3.42, "d": 2.197, "text": "A date at the end of the month follows."}, {"t": 6.367, "d": 2.787, "text": "A limit from the old side does not fit here."}], "rule": ["tip", "Tip", "Ask of each place: do both platforms do this in the same way?"]}, {"dur": 11.197, "beats": [{"t": 0.5, "d": 2.973, "text": "Two hands reach for one bill, and the lock lets one in."}, {"t": 4.223, "d": 2.008, "text": "Another request waits for a person."}, {"t": 6.981, "d": 2.916, "text": "The clock runs out, and the money stays where it is."}], "rule": ["next", "Rule", "No answer means no payment."]}, {"dur": 9.632, "beats": [{"t": 0.5, "d": 2.474, "text": "Copies of real requests go to the new side."}, {"t": 3.724, "d": 1.598, "text": "A few customers follow."}, {"t": 6.072, "d": 2.26, "text": "The old side stays warm for some weeks."}], "rule": ["tip", "Tip", "Write down each difference that you accept."]}]} };
  window.LESSON_STAGE = keep;
})();
