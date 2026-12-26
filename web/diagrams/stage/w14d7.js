/* w14d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d7 · Final mock: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w14d7.tour.json). A star, with the engine of w00s: the mock, the log or the bot in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Zoe stands at `tr`. Each step is data: objects, links and beats. */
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
  var ZOE = ['Zoe', 'person', { role: 'person', cut: 'curly', hair: '#1E1A1A', shirt: '#7C8450', skin: 'dark' }], CUS = ['Customer', 'person', { role: 'person', cut: 'bob', hair: '#6B4A38', shirt: '#6E86AB', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'A no, and no reason', obj: { hub: ['The day', 'form', { rows: [r('call'), r('design'), r('code'), r('project')] }], tr: ZOE, tl: ['Design', 'docs'], bl: ['Code', 'docs'], br: ['The mail', 'docs'] },
      links: [['dh', 'tl', 'hub'], ['ch', 'bl', 'hub'], ['zh', 'tr', 'hub'], ['hm', 'hub', 'br']],
      label: 'Each skill trains on its own evening. On the day, they stand in one line. The clock takes the end of a round away.',
      beats: [
        { hi: 'tl bl', hot: '', note: { tl: ['works', 'mint'] } },
        { hi: 'hub', hot: 'dh ch zh', go: [['dh', 'req'], ['ch', 'req', 400], ['zh', 'req', 800]] },
        { hi: 'hub br', hot: 'hm', set: { hub: { rows: [r('call', 'ok'), r('design', 'bad'), r('code', 'ok'), r('project', 'ok')] } }, note: { br: ['no, no reason', 'danger'] }, go: [['hm', 'poison']] }] },
    { t: 'Four rounds on a clock', obj: { hub: ['The script', 'app'], tr: ZOE, tl: ['Block 1', 'form', { rows: [r('design')] }], bl: ['Block 2', 'form', { rows: [r('call'), r('code'), r('project')] }], br: ['Scores', 'docs'] },
      links: [['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['z', 'hub', 'tr', 'both'], ['s', 'hub', 'br']],
      label: 'The script opens the first round. It rings, and the next part begins. Each round leaves its scores behind.',
      beats: [
        { hi: 'tl tr', hot: 'a z', note: { tl: ['45 min', 'sand'] }, go: [['a', 'req'], ['z', 'req', 900]] },
        { hi: 'bl', hot: 'b', set: { tl: { rows: [r('design', 'ok')] } }, note: { bl: ['45 min', 'sand'] }, go: [['b', 'req']] },
        { hi: 'tr br', hot: 'z s', set: { bl: { rows: [r('call', 'ok'), r('code', 'ok'), r('project', 'ok')] } }, note: { br: ['1 to 4', 'mint'] }, go: [['z', 'back', 0, 1], ['s', 'write', 900]] }] },
    { t: 'A score with a proof', obj: { hub: ['Scores', 'form', { rows: [r('failures'), r('evals'), r('cost')] }], tr: ZOE, tl: ['Her words', 'docs'], bl: ['Solution', 'docs'], br: ['The log', 'shelf'] },
      links: [['w', 'tl', 'hub'], ['z', 'tr', 'hub'], ['l', 'hub', 'br'], ['o', 'bl', 'hub']],
      label: 'Zoe looks at what she said. A number gets its line of proof. Only now the solution opens.',
      beats: [
        { hi: 'tl tr', hot: 'w z', note: { bl: ['closed', 'sand'] }, go: [['w', 'req'], ['z', 'req', 500]] },
        { hi: 'hub br', hot: 'l', set: { hub: { rows: [r('failures', 'bad'), r('evals', 'bad'), r('cost', 'ok')] } }, note: { br: ['+ proof', 'violet'] }, go: [['l', 'write']] },
        { hi: 'bl', hot: 'o', note: { bl: ['open', 'mint'] }, go: [['o', 'req']] }] },
    { t: 'An AI as the interviewer', obj: { hub: ['Interviewer', 'app', { mat: 'purple' }], tr: ZOE, tl: ['AI model', 'model'], bl: ['Her words', 'docs'], br: ['Points', 'form', { rows: [r('evals'), r('cost')] }] },
      links: [['m', 'tl', 'hub', 'both'], ['z', 'hub', 'tr', 'both'], ['p', 'hub', 'br'], ['w', 'bl', 'hub']],
      label: 'The AI shoots a hard question back. Then it writes points for the answer. Zoe holds each one against her words.',
      beats: [
        { hi: 'tl tr', hot: 'm z', go: [['m', 'req'], ['z', 'req', 900]] },
        { hi: 'br', hot: 'p', set: { br: { rows: [r('evals', 'ok'), r('cost', 'ok')] } }, go: [['p', 'write']] },
        { hi: 'bl br', hot: 'w', set: { br: { rows: [r('evals', 'bad'), r('cost', 'ok')] } }, note: { br: ['not said', 'danger'] }, go: [['w', 'req']] }] },
    { t: 'One mock says little', obj: { hub: ['Average', 'form', { rows: [r('evals'), r('cost'), r('code')] }], tr: ZOE, tl: ['Mock 1', 'docs'], bl: ['Mocks 2 to 5', 'shelf'], br: ['Weak point', 'docs'] },
      links: [['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['w', 'hub', 'br'], ['z', 'hub', 'tr']],
      label: 'One bad evening gives one low number. Four more evenings go into the pile. The real weak point comes out of the noise.',
      beats: [
        { hi: 'tl', hot: 'a', set: { hub: { rows: [r('evals', 'bad'), r('cost', 'bad'), r('code', 'bad')] } }, note: { tl: ['30%', 'sand'] }, go: [['a', 'req']] },
        { hi: 'bl', hot: 'b', note: { bl: ['81%', 'mint'] }, go: [['b', 'req'], ['b', 'req', 300], ['b', 'req', 600]] },
        { hi: 'hub br', hot: 'w', set: { hub: { rows: [r('evals', 'bad'), r('cost', 'ok'), r('code', 'ok')] } }, note: { br: ['evals', 'danger'] }, go: [['w', 'write']] }] },
    { t: 'From the log to the plan', obj: { hub: ['Report', 'form', { rows: [r('evals 1.7'), r('code 2.7'), r('call 3.3')] }], tr: ZOE, tl: ['The log', 'shelf'], bl: ['Calendar', 'docs'], br: ['Drills', 'form', { rows: [r('drill 1'), r('drill 2'), r('drill 3')] }] },
      links: [['l', 'tl', 'hub'], ['d', 'hub', 'br'], ['c', 'hub', 'bl'], ['z', 'hub', 'tr']],
      label: 'The lowest line goes to the top. Three small drills come out of it. The calendar gets the next date.',
      beats: [
        { hi: 'tl hub', hot: 'l', set: { hub: { rows: [r('evals 1.7', 'bad'), r('code 2.7'), r('call 3.3')] } }, go: [['l', 'req']] },
        { hi: 'br tr', hot: 'd z', set: { br: { rows: [r('drill 1', 'ok'), r('drill 2', 'ok'), r('drill 3', 'ok')] } }, go: [['d', 'write'], ['z', 'req', 600]] },
        { hi: 'bl', hot: 'c', note: { bl: ['next mock', 'mint'] }, go: [['c', 'write']] }] },
    { t: 'A mock for your AI app', obj: { hub: ['Support bot', 'app'], tr: ['A person', 'person', { role: 'person', cut: 'short', hair: '#4A3A33', shirt: '#93AB90', skin: 'light' }], tl: ['200 programs', 'shelf'], bl: ['Tools', 'tool'], br: CUS },
      links: [['p', 'tl', 'hub', 'both'], ['t', 'hub', 'bl'], ['h', 'hub', 'tr'], ['c', 'br', 'hub']],
      label: 'Fake customers knock at the bot. It promises money that it cannot send. After the repair, a person takes these chats.',
      beats: [
        { hi: 'tl', hot: 'p', go: [['p', 'req'], ['p', 'req', 250], ['p', 'req', 500]] },
        { hi: 'hub bl', hot: 'p t', note: { bl: ['no refund tool', 'danger'] }, go: [['p', 'poison', 0, 1], ['t', 'poison', 700]] },
        { hi: 'tr br', hot: 'h', note: { tr: ['163 chats', 'sand'], br: ['safe', 'mint'] }, go: [['h', 'req'], ['h', 'req', 300]] }] },
    { t: 'When a mock helps, and when not', obj: { hub: ['Your week', 'form', { rows: [r('drills'), r('mock'), r('rest')] }], tr: ZOE, tl: ['A drill', 'docs'], bl: ['Full mock', 'shelf'], br: ['The day', 'app'] },
      links: [['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['z', 'tr', 'hub'], ['c', 'hub', 'br']],
      label: 'One weak skill needs a short drill. Many good skills need the full run. The last evening belongs to the bed.',
      beats: [
        { hi: 'tl', hot: 'a', set: { hub: { rows: [r('drills', 'ok'), r('mock'), r('rest')] } }, note: { tl: ['25 min', 'sand'] }, go: [['a', 'write']] },
        { hi: 'bl', hot: 'b', set: { hub: { rows: [r('drills', 'ok'), r('mock', 'ok'), r('rest')] } }, note: { bl: ['90 min', 'sand'] }, go: [['b', 'write']] },
        { hi: 'tr br', hot: 'z c', set: { hub: { rows: [r('drills', 'ok'), r('mock', 'ok'), r('rest', 'ok')] } }, note: { br: ['ready', 'mint'] }, go: [['z', 'req'], ['c', 'req', 900]] }] }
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
  window.LESSON_STAGE = { id: 'w14d7', title: 'Final mock', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 8.746, "beats": [{"t": 0.5, "d": 2.006, "text": "Each skill trains on its own evening."}, {"t": 3.256, "d": 1.743, "text": "On the day, they stand in one line."}, {"t": 5.749, "d": 1.697, "text": "The clock takes the end of a round away."}], "rule": ["insight", "Key idea", "A drill tests a skill. A mock tests the day."]}, {"dur": 10.036, "beats": [{"t": 0.5, "d": 1.983, "text": "The script opens the first round."}, {"t": 3.233, "d": 2.423, "text": "It rings, and the next part begins."}, {"t": 6.406, "d": 2.33, "text": "Each round leaves its scores behind."}], "rule": ["next", "Rule", "When the time ends, you stop."]}, {"dur": 9.883, "beats": [{"t": 0.5, "d": 2.195, "text": "Zoe looks at what she said."}, {"t": 3.445, "d": 2.067, "text": "A number gets its line of proof."}, {"t": 6.262, "d": 2.321, "text": "Only now the solution opens."}], "rule": ["next", "Rule", "First your scores, then the solution."]}, {"dur": 10.245, "beats": [{"t": 0.5, "d": 2.518, "text": "The AI shoots a hard question back."}, {"t": 3.768, "d": 2.01, "text": "Then it writes points for the answer."}, {"t": 6.528, "d": 2.417, "text": "Zoe holds each one against her words."}], "rule": ["warn", "Watch for", "It gives points for things that nobody said."]}, {"dur": 10.11, "beats": [{"t": 0.5, "d": 2.361, "text": "One bad evening gives one low number."}, {"t": 3.611, "d": 2.079, "text": "Four more evenings go into the pile."}, {"t": 6.44, "d": 2.37, "text": "The real weak point comes out of the noise."}], "rule": ["insight", "Key idea", "Luck gets smaller with each mock."]}, {"dur": 8.653, "beats": [{"t": 0.5, "d": 1.962, "text": "The lowest line goes to the top."}, {"t": 3.212, "d": 1.779, "text": "Three small drills come out of it."}, {"t": 5.742, "d": 1.612, "text": "The calendar gets the next date."}], "rule": ["tip", "Tip", "Write each drill as an action."]}, {"dur": 10.908, "beats": [{"t": 0.5, "d": 2.292, "text": "Fake customers knock at the bot."}, {"t": 3.542, "d": 2.389, "text": "It promises money that it cannot send."}, {"t": 6.681, "d": 2.927, "text": "After the repair, a person takes these chats."}], "rule": ["insight", "Key idea", "A fake customer finds the fault for free."]}, {"dur": 10.149, "beats": [{"t": 0.5, "d": 2.566, "text": "One weak skill needs a short drill."}, {"t": 3.816, "d": 2.165, "text": "Many good skills need the full run."}, {"t": 6.731, "d": 2.118, "text": "The last evening belongs to the bed."}], "rule": ["tip", "Tip", "Search with a mock, repair with a drill."]}]} };
  window.LESSON_STAGE = keep;
})();
