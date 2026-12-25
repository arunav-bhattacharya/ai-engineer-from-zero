/* w12d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d7 · Checkpoint: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w12d7.tour.json). A star, with the engine of w00s: the script or the report in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Zoe or the manager stands at `tr`. Each step is data: objects, links and beats. */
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
  var ZOE = ['Zoe', 'person', { role: 'person', cut: 'curly', hair: '#1E1A1A', shirt: '#7C8450', skin: 'dark' }], MAN = ['Manager', 'person', { role: 'person', cut: 'bob', hair: '#6B4A38', shirt: '#6E86AB', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'An old number in a new report', obj: { hub: ['Report', 'form', { rows: [r('100%')] }], tr: MAN, tl: ['Run 9:00', 'docs'], bl: ['Run 11:00', 'docs'], br: ['Helper', 'app'] },
      links: [['ar', 'tl', 'hub'], ['br2', 'bl', 'hub'], ['rm', 'hub', 'tr']],
      label: 'A run of the morning leaves its file. The next run breaks, and it leaves nothing. The report finds the old file and shows 100 percent.',
      beats: [
        { hi: 'tl', hot: 'ar', note: { tl: ['100%', 'mint'] }, go: [['ar', 'req']] },
        { hi: 'bl', hot: 'br2', note: { bl: ['error', 'danger'] }, go: [['br2', 'poison']] },
        { hi: 'hub tr', hot: 'ar rm', set: { hub: { rows: [r('100%', 'bad')] } }, note: { hub: ['old', 'danger'], br: ['wrong answer', 'sand'] }, go: [['ar', 'req'], ['rm', 'poison', 900]] }] },
    { t: 'Run it all again', obj: { hub: ['Script', 'app'], tr: ZOE, tl: ['Run name', 'form', { rows: [r('14:00')] }], bl: ['5 steps', 'form', { rows: [r('data'), r('money'), r('search'), r('tasks')] }], br: ['Report', 'docs'] },
      links: [['zs', 'tr', 'hub'], ['sn', 'hub', 'tl', 'both'], ['s5', 'hub', 'bl', 'both'], ['sr', 'hub', 'br']],
      label: 'The script takes the time as a name. Five steps run one after the other. The report opens only the file with this name.',
      beats: [
        { hi: 'tr tl', hot: 'zs sn', set: { tl: { rows: [r('14:00', 'ok')] } }, go: [['zs', 'req'], ['sn', 'write', 800]] },
        { hi: 'bl', hot: 's5', set: { bl: { rows: [r('data', 'ok'), r('money', 'ok'), r('search', 'ok'), r('tasks', 'ok')] } }, go: [['s5', 'req'], ['s5', 'back', 900, 1]] },
        { hi: 'br', hot: 'sr', note: { br: ['of 14:00', 'mint'] }, go: [['sr', 'write']] }] },
    { t: 'Five numbers to defend', obj: { hub: ['Results', 'ledger', { rows: 6 }], tr: ['Strict', 'form', { rows: [r('87%')] }], tl: ['23 tasks', 'docs'], bl: ['late-fee', 'form', { rows: [r('run 1'), r('run 2'), r('run 3')] }], br: ['Soft', 'form', { rows: [r('91%')] }] },
      links: [['tr2', 'tl', 'hub'], ['lr', 'bl', 'hub'], ['rs', 'hub', 'tr'], ['rf', 'hub', 'br']],
      label: 'Each task runs three times. The strict score counts only full rows, and the soft score counts one good run. The gap between them is the late fee.',
      beats: [
        { hi: 'tl', hot: 'tr2', note: { tl: ['3 times each', 'violet'] }, go: [['tr2', 'req'], ['tr2', 'req', 250], ['tr2', 'req', 500]] },
        { hi: 'tr br', hot: 'rs rf', set: { tr: { rows: [r('87%', 'ok')] }, br: { rows: [r('91%', 'ok')] } }, go: [['rs', 'write'], ['rf', 'write', 500]] },
        { hi: 'bl', hot: 'lr', set: { bl: { rows: [r('run 1', 'ok'), r('run 2', 'bad'), r('run 3', 'ok')] } }, note: { bl: ['the gap', 'sand'] }, go: [['lr', 'poison']] }] },
    { t: 'Name each failure', obj: { hub: ['Failure log', 'form', { rows: [r('symptom'), r('cause'), r('fix'), r('guard')] }], tr: ZOE, tl: ['Red task', 'docs'], bl: ['Trace', 'ledger', { rows: 5 }], br: ['Test suite', 'shelf'] },
      links: [['tf', 'tl', 'hub'], ['zf', 'tr', 'hub'], ['cf', 'bl', 'hub'], ['fg', 'hub', 'br']],
      label: 'A red task gets a page in the log. Zoe follows the trace back to the first wrong step. The task stays in the suite as a guard.',
      beats: [
        { hi: 'tl', hot: 'tf', set: { hub: { rows: [r('symptom', 'ok'), r('cause'), r('fix'), r('guard')] } }, note: { tl: ['late-fee', 'danger'] }, go: [['tf', 'poison']] },
        { hi: 'tr bl', hot: 'zf cf', set: { hub: { rows: [r('symptom', 'ok'), r('cause', 'ok'), r('fix', 'ok'), r('guard')] } }, note: { bl: ['no such source', 'sand'] }, go: [['cf', 'req'], ['zf', 'write', 900]] },
        { hi: 'br', hot: 'fg', set: { hub: { rows: [r('symptom', 'ok'), r('cause', 'ok'), r('fix', 'ok'), r('guard', 'ok')] } }, note: { br: ['guard', 'mint'] }, go: [['fg', 'write']] }] },
    { t: 'Three fixes at most', obj: { hub: ['Plan', 'form', { rows: [r('fix 1'), r('fix 2'), r('fix 3')] }], tr: ZOE, tl: ['Payments', 'docs'], bl: ['Bank rules', 'docs'], br: ['Targets', 'docs'] },
      links: [['pp', 'tl', 'hub'], ['zp', 'tr', 'hub'], ['bp', 'bl', 'hub'], ['tp', 'br', 'hub']],
      label: 'The numbers stand next to the targets. The payments touch their line, and the bank rules do not. Three fixes go on the list, and the list is full.',
      beats: [
        { hi: 'br', hot: 'tp', note: { br: ['90%', 'violet'] }, go: [['tp', 'req']] },
        { hi: 'tl bl', hot: 'pp bp', note: { tl: ['8 of 8', 'mint'], bl: ['6 of 9', 'danger'] }, go: [['pp', 'req'], ['bp', 'poison', 600]] },
        { hi: 'tr hub', hot: 'zp', set: { hub: { rows: [r('fix 1', 'ok'), r('fix 2', 'ok'), r('fix 3', 'ok')] } }, note: { hub: ['full', 'sand'] }, go: [['zp', 'write']] }] },
    { t: 'Save the proof', obj: { hub: ['Repo', 'shelf'], tr: MAN, tl: ['Report', 'docs'], bl: ['Video', 'app'], br: ['Notes', 'docs'] },
      links: [['rr', 'tl', 'hub'], ['vr', 'bl', 'hub'], ['nr', 'br', 'hub'], ['rm', 'hub', 'tr']],
      label: 'The report goes into a commit. A short video shows one payment. Later, a stranger can see that it worked.',
      beats: [
        { hi: 'tl', hot: 'rr nr', note: { tl: ['commit', 'mint'] }, go: [['rr', 'write'], ['nr', 'write', 500]] },
        { hi: 'bl', hot: 'vr', note: { bl: ['1 minute', 'violet'] }, go: [['vr', 'req']] },
        { hi: 'tr', hot: 'rm', note: { tr: ['believes it', 'mint'] }, go: [['rm', 'req']] }] },
    { t: 'When to stop and measure', obj: { hub: ['Script', 'app'], tr: MAN, tl: ['New model', 'model'], bl: ['Helper', 'app', { mat: 'purple' }], br: ['Report', 'form', { rows: [r('new run')] }] },
      links: [['mh', 'tl', 'hub'], ['hs', 'bl', 'hub', 'both'], ['sr', 'hub', 'br'], ['sm', 'hub', 'tr']],
      label: 'A new model comes into the helper. Zoe stops, and she runs the script again. Only then does she show the number.',
      beats: [
        { hi: 'tl', hot: 'mh', note: { tl: ['a change', 'sand'] }, go: [['mh', 'req']] },
        { hi: 'hub bl', hot: 'hs sr', set: { br: { rows: [r('new run', 'ok')] } }, note: { bl: ['stop', 'violet'] }, go: [['hs', 'req'], ['hs', 'back', 700, 1], ['sr', 'write', 1300]] },
        { hi: 'br tr', hot: 'sr sm', note: { tr: ['sees it now', 'mint'] }, go: [['sm', 'req']] }] }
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
  window.LESSON_STAGE = { id: 'w12d7', title: 'Checkpoint', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 11.102, "beats": [{"t": 0.5, "d": 1.983, "text": "A run of the morning leaves its file."}, {"t": 3.233, "d": 2.293, "text": "The next run breaks, and it leaves nothing."}, {"t": 6.276, "d": 3.526, "text": "The report finds the old file and shows 100%."}], "rule": ["warn", "The trap", "The newest file is not always the last run."]}, {"dur": 10.361, "beats": [{"t": 0.5, "d": 2.105, "text": "The script takes the time as a name."}, {"t": 3.355, "d": 2.144, "text": "Five steps run one after the other."}, {"t": 6.248, "d": 2.812, "text": "The report opens only the file with this name."}], "rule": ["next", "Rule", "One run, one name, one file."]}, {"dur": 12.316, "beats": [{"t": 0.5, "d": 2.225, "text": "Each task runs three times."}, {"t": 3.475, "d": 4.53, "text": "The strict score counts only full rows, and the soft score counts one good run."}, {"t": 8.754, "d": 2.262, "text": "The gap between them is the late fee."}], "rule": ["insight", "Key idea", "Show both scores. The gap is luck."]}, {"dur": 11.529, "beats": [{"t": 0.5, "d": 2.477, "text": "A red task gets a page in the log."}, {"t": 3.727, "d": 3.2, "text": "Zoe follows the trace back to the first wrong step."}, {"t": 7.676, "d": 2.553, "text": "The task stays in the suite as a guard."}], "rule": ["next", "Rule", "Symptom, cause, fix, guard."]}, {"dur": 11.364, "beats": [{"t": 0.5, "d": 2.033, "text": "The numbers stand next to the targets."}, {"t": 3.283, "d": 3.16, "text": "The payments touch their line, and the bank rules do not."}, {"t": 7.193, "d": 2.87, "text": "Three fixes go on the list, and the list is full."}], "rule": ["tip", "Tip", "One fix, then one run."]}, {"dur": 9.664, "beats": [{"t": 0.5, "d": 1.909, "text": "The report goes into a commit."}, {"t": 3.159, "d": 2.123, "text": "A short video shows one payment."}, {"t": 6.032, "d": 2.332, "text": "Later, a stranger can see that it worked."}], "rule": ["tip", "Tip", "Save the proof before you change the code."]}, {"dur": 10.256, "beats": [{"t": 0.5, "d": 2.006, "text": "A new model comes into the helper."}, {"t": 3.256, "d": 2.78, "text": "Zoe stops, and she runs the script again."}, {"t": 6.786, "d": 2.17, "text": "Only then does she show the number."}], "rule": ["next", "Rule", "No new run, no number."]}]} };
  window.LESSON_STAGE = keep;
})();
