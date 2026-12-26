/* w14d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d5 · Coding drill: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w14d5.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34], server: ['server', 'Server', 50] };
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark' }], BOSS = ['Interviewer', 'person', { role: 'manager', cut: 'long', hair: '#1F1B1A', shirt: '#A8604F', skin: 'dark' }];
  var r = function (label, mark) { return { label: label, mark: mark }; }, AI = ['Model', 'model', { mat: 'purple' }], LIST = function (name, rows) { return [name, 'form', { rows: rows }]; };
  var STEP = [
    { t: 'What you get in a coding round', obj: { hub: ZOE, tl: ['Invitation', 'docs'], tr: ['Project', 'app'], bl: BOSS, br: ['Clock', 'tool'] },
      links: [['ih', 'tl', 'hub'], ['ph', 'tr', 'hub'], ['bh', 'bl', 'hub', 'both'], ['ch', 'br', 'hub']],
      label: 'Zoe looks in the invitation for the kind of round. The task arrives: a small project that somebody else wrote. The clock starts, and she still does not type.',
      beats: [
        { hi: 'tl', hot: 'ih', note: { tl: ['AI allowed?', 'violet'] }, go: [['ih', 'mine']] },
        { hi: 'tr', hot: 'ph', note: { tr: ['new to her', 'sand'] }, go: [['ph', 'mine']] },
        { hi: 'hub br', hot: 'ch', note: { br: ['60 minutes', 'danger'], hub: ['reads', 'mint'] }, go: [['ch', 'mine']] }] },
    { t: 'A fixed way to work', obj: { hub: ['Code', 'app'], tl: ZOE, bl: BOSS, tr: ['One test', 'tool'], br: ['Output', 'docs'] },
      links: [['zh', 'tl', 'hub'], ['bh', 'bl', 'hub'], ['ht', 'hub', 'tr', 'both'], ['ho', 'hub', 'br']],
      label: 'Zoe reads and tells the interviewer what she understood. One test goes in and turns red. A few lines of code follow, and it turns green.',
      beats: [
        { hi: 'tl bl', hot: 'zh', note: { tl: ['says it back', 'violet'] }, go: [['zh', 'mine']] },
        { hi: 'tr', hot: 'ht', note: { tr: ['red', 'danger'] }, go: [['ht', 'poison', 0, 1]] },
        { hi: 'hub tr', hot: 'ht ho', note: { hub: ['a few lines', 'violet'], tr: ['green', 'mint'] }, go: [['ht', 'back'], ['ho', 'back', 900]] }] },
    { t: 'The code of the assistant', obj: { hub: ZOE, tl: ['Assistant', 'model', { mat: 'blue' }], tr: ['Docs', 'docs'], br: LIST('Lines', [{}, {}, {}]), bl: BOSS },
      links: [['ah', 'tl', 'hub', 'both'], ['dh', 'tr', 'hub'], ['hl', 'hub', 'br'], ['bh', 'bl', 'hub']],
      label: 'The assistant hands Zoe a block of code. She holds each line against the current docs. One line has an old name, so it goes back.',
      beats: [
        { hi: 'tl', hot: 'ah', note: { tl: ['writes code', 'violet'] }, go: [['ah', 'mine']] },
        { hi: 'tr br', hot: 'dh hl', set: { br: { rows: [r('line 1', 'ok'), r('line 2'), r('line 3')] } }, note: { tr: ['version 2', 'mint'] }, go: [['dh', 'mine'], ['hl', 'back', 900]] },
        { hi: 'br tl', hot: 'ah', set: { br: { rows: [r('line 1', 'ok'), r('line 2', 'bad'), r('line 3', 'ok')] } }, note: { tl: ['old name', 'danger'] }, go: [['ah', 'poison', 0, 1]] }] },
    { t: 'The empty result', obj: { hub: AI, tl: ['User', 'person', { role: 'customer', cut: 'short', hair: '#4A2E22', shirt: '#7C6AA8', skin: 'tan' }], tr: ['Tool', 'tool'], br: ['Box', 'docs'], bl: ZOE },
      links: [['uh', 'tl', 'hub', 'both'], ['ht', 'hub', 'tr'], ['bh', 'br', 'hub'], ['zh', 'bl', 'hub']],
      label: 'The model asks the tool about a payment that nobody made. An empty box comes back, and no warning is on it. The model puts its own guess into the box and gives it to the user.',
      beats: [
        { hi: 'tr', hot: 'ht', note: { tr: ['paid?', 'violet'] }, go: [['ht', 'req']] },
        { hi: 'br', hot: 'bh', note: { br: ['None', 'danger'] }, go: [['bh', 'mine']] },
        { hi: 'hub tl', hot: 'uh', note: { hub: ['a guess', 'danger'], tl: ['hears: failed', 'danger'] }, go: [['uh', 'poison', 0, 1]] }] },
    { t: 'A clear error, then guards', obj: { hub: AI, tl: ['Tool', 'tool'], tr: LIST('Payments', [{}, {}]), br: ['Guards', 'vault'], bl: ZOE },
      links: [['th', 'tl', 'hub'], ['hl', 'hub', 'tr', 'both'], ['hg', 'hub', 'br'], ['zh', 'bl', 'hub']],
      label: 'Now the box has a label: no such payment, ask for the list. The model follows the label and finds the real payment. At the exit stand three guards.',
      beats: [
        { hi: 'tl', hot: 'th', note: { tl: ['ask the list', 'mint'] }, go: [['th', 'mine']] },
        { hi: 'tr hub', hot: 'hl', set: { tr: { rows: [r('PAY-0007', 'ok'), r('no more')] } }, note: { hub: ['a true answer', 'mint'] }, go: [['hl', 'req'], ['hl', 'back', 900, 1]] },
        { hi: 'br', hot: 'hg', note: { br: ['8, 3, 40,000', 'violet'] }, go: [['hg', 'back']] }] },
    { t: 'The round, minute by minute', obj: { hub: ['Agent', 'app'], tl: ZOE, tr: ['Test', 'tool'], bl: BOSS, br: ['Output', 'docs'] },
      links: [['zh', 'tl', 'hub'], ['ht', 'hub', 'tr', 'both'], ['bh', 'bl', 'hub'], ['ho', 'hub', 'br']],
      label: 'The first minutes go into the output, and the cause is there. A test shows it to everybody, and a tiny repair makes it green. The interviewer asks why, and Zoe has a reason for each line.',
      beats: [
        { hi: 'tl br', hot: 'ho', note: { br: ['None!', 'danger'] }, go: [['zh', 'mine'], ['ho', 'back', 900]] },
        { hi: 'tr hub', hot: 'ht', note: { hub: ['two lines', 'violet'], tr: ['green', 'mint'] }, go: [['ht', 'req'], ['ht', 'back', 900, 1]] },
        { hi: 'bl tl', hot: 'bh', note: { bl: ['why three?', 'sand'], tl: ['because ...', 'mint'] }, go: [['bh', 'mine']] }] },
    { t: 'Train with a clock', obj: { hub: ZOE, tl: ['Script', 'tool'], tr: ['Tests', 'tool'], bl: ['Solution', 'docs'], br: LIST('Log', [{}, {}]) },
      links: [['sh', 'tl', 'hub'], ['ht', 'hub', 'tr'], ['oh', 'bl', 'hub'], ['hl', 'hub', 'br']],
      label: 'The script gives her a task and starts to count. When the time is over, the tests say yes or no. Then she compares her code with the solution, and one line goes into the log.',
      beats: [
        { hi: 'tl', hot: 'sh', note: { tl: ['8 minutes', 'danger'] }, go: [['sh', 'mine']] },
        { hi: 'tr', hot: 'ht', note: { tr: ['yes or no', 'violet'] }, go: [['ht', 'back']] },
        { hi: 'bl br', hot: 'oh hl', set: { br: { rows: [r('day 1', 'bad'), r('day 4', 'ok')] } }, note: { bl: ['only now', 'mint'] }, go: [['oh', 'mine'], ['hl', 'back', 900]] }] }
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
  window.LESSON_STAGE = { id: 'w14d5', title: 'Coding drill', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good', '#9fd28f'], ['question or data', '#b79ce6'], ['fault or risk', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.34, "beats": [{"t": 0.5, "d": 3.193, "text": "Zoe opens the invitation and looks for the kind of round."}, {"t": 4.443, "d": 3.152, "text": "The task arrives: a small project that somebody else wrote."}, {"t": 8.345, "d": 2.695, "text": "The clock starts, and she still does not type."}], "rule": ["tip", "Tip", "Ask for the language, the length and the rules for AI."]}, {"dur": 12.009, "beats": [{"t": 0.5, "d": 3.317, "text": "She reads, and she tells the interviewer what she understood."}, {"t": 4.567, "d": 2.491, "text": "One test goes in and turns red."}, {"t": 7.807, "d": 2.902, "text": "A few lines of code follow, and it turns green."}], "rule": ["next", "Rule", "One red test at a time."]}, {"dur": 10.883, "beats": [{"t": 0.5, "d": 2.66, "text": "The assistant hands her a block of code."}, {"t": 3.91, "d": 2.485, "text": "She holds each line against the current docs."}, {"t": 7.146, "d": 2.437, "text": "One line has an old name, so it goes back."}], "rule": ["next", "Rule", "No line goes in that you cannot explain."]}, {"dur": 13.411, "beats": [{"t": 0.5, "d": 3.603, "text": "The model asks the tool about a payment that nobody made."}, {"t": 4.853, "d": 2.849, "text": "An empty box comes back, and no warning is on it."}, {"t": 8.452, "d": 3.66, "text": "The model puts its own guess into the box and gives it to the user."}], "rule": ["warn", "The trap", "Empty and fine look the same to a model."]}, {"dur": 13.567, "beats": [{"t": 0.5, "d": 3.915, "text": "Now the box has a label: no such payment, ask for the list."}, {"t": 5.165, "d": 3.122, "text": "The model follows the label and finds the real payment."}, {"t": 9.036, "d": 3.23, "text": "At the exit stand three guards, for all that nobody thought of."}], "rule": ["insight", "Key idea", "The label repairs. The guards limit the damage."]}, {"dur": 14.61, "beats": [{"t": 0.5, "d": 3.265, "text": "The first minutes go into the output, and the cause is there."}, {"t": 4.515, "d": 3.922, "text": "A test shows it to everybody, and a tiny repair makes it green."}, {"t": 9.187, "d": 4.123, "text": "The interviewer asks why, and Zoe has a reason for each line."}], "rule": ["next", "Rule", "Cause, test, repair, reason."]}, {"dur": 12.767, "beats": [{"t": 0.5, "d": 2.668, "text": "The script gives her a task and starts to count."}, {"t": 3.918, "d": 2.48, "text": "When the time is over, the tests say yes or no."}, {"t": 7.148, "d": 4.319, "text": "Then she compares her code with the solution, and one line goes into the log."}], "rule": ["tip", "Tip", "The same drill, some days later, shows if you got faster."]}]} };
  window.LESSON_STAGE = keep;
})();
