/* w09d13: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d13 · Do instructions and skills help a coding agent? The stage is the map of the page. Eight steps, with the names and the order
   of the eight parts (content/w09d13.tour.json). A star: the coding agent in the middle (in step 5 the report), and four places
   around it: `tl` (the house rules), `bl` (the skill), `tr` (Victor) and `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], person: ['person', 'Person', 56], ledger: ['ledger', 'Ledger', 38],
    gauge: ['gauge', 'Gauge', 36], dice: ['dice', 'Dice', 34], coins: [function (x, y) { return G.coins(x, y, [6, 4]); }, 'Coins', 40] };
  var VICTOR = ['Victor', 'person', { role: 'engineer', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: '#B98A68', wears: 'jumper' }];
  var AGENT = ['Coding agent', 'app'], RULES = ['House rules', 'docs'], SKILL = ['Money skill', 'docs'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var RA = ['ra', 'tl', 'hub'], SA = ['sa', 'bl', 'hub'], VA = ['va', 'tr', 'hub', 'both'], AO = ['ao', 'hub', 'br'];
  var TESTS = function (rows) { return ['Hidden tests', 'form', { rows: rows }]; }, FOUR = [r('none'), r('rules'), r('skill'), r('both')], OKS = [r('', 'ok'), r('', 'ok'), r('', 'bad'), r('', 'ok')];
  var STEP = [
    { t: 'The wrong file gets the praise', obj: { hub: AGENT, tl: RULES, bl: SKILL, tr: VICTOR, br: ['Six tasks', 'form', { rows: [{}, {}, {}, {}] }] }, links: [RA, SA, VA, AO],
      label: 'Victor gives a coding agent two new files on one day, the house rules and a money skill. The agent solves all six tasks one time. Victor praises the house rules, and nobody can check it.',
      beats: [
        { hi: 'tl bl', hot: 'ra sa', note: { tl: ['new', 'violet'], bl: ['new', 'violet'] }, go: [['ra', 'mine'], ['sa', 'mine']] },
        { hi: 'br', hot: 'ao', set: { br: { rows: [r('solved', 'ok'), r('solved', 'ok'), r('solved', 'ok'), r('solved', 'ok')] } }, note: { br: ['one time', 'mint'] }, go: [['ao', 'back']] },
        { hi: 'tr', hot: 'va', ask: 'The house rules did it!', note: { hub: ['not tested', 'danger'] }, go: [['va', 'req', 0, 1]] }] },
    { t: 'Two switches, four settings', obj: { hub: AGENT, tl: RULES, bl: SKILL, tr: VICTOR, br: ['Settings', 'form', { rows: [{}, {}, {}, {}] }] }, links: [RA, SA, VA, AO],
      label: 'The house rules and the skill can each be on or off. This gives four settings: none, the rules, the skill, and both.',
      beats: [
        { hi: 'tl bl', hot: 'ra sa', note: { tl: ['on or off', 'violet'], bl: ['on or off', 'violet'] }, go: [['ra', 'mine'], ['sa', 'mine']] },
        { hi: 'br', hot: 'ao', set: { br: { rows: [r('none', 'ok'), r('rules', 'ok'), r('skill', 'ok'), r('both', 'ok')] } }, note: { br: ['each mix', 'mint'] }, go: [['ao', 'msg']] }] },
    { t: 'Tasks with a hidden test', obj: { hub: AGENT, tl: ['Six tasks', 'docs'], bl: SKILL, tr: VICTOR, br: TESTS([{}, {}, {}, {}]) }, links: [RA, SA, VA, AO],
      label: 'Six small tasks go to the agent. It writes code and never sees the tests. The hidden tests decide if a trial is a success.',
      beats: [
        { hi: 'tl', hot: 'ra', note: { tl: ['from the project', 'violet'] }, go: [['ra', 'req']] },
        { hi: 'hub', hot: '', note: { hub: ['writes code', 'sand'], br: ['it never sees them', 'danger'] } },
        { hi: 'br', hot: 'ao', set: { br: { rows: OKS } }, note: { br: ['they decide', 'mint'] }, go: [['ao', 'back']] }] },
    { t: 'Write down what you tested', obj: { hub: AGENT, tl: RULES, bl: SKILL, tr: VICTOR, br: ['The record', 'ledger', { rows: 1 }] }, links: [RA, SA, VA, AO],
      label: 'Each trial writes one line with the model, the setting and a hash of each loaded file. When the text of a file changes, the hash changes too.',
      beats: [
        { hi: 'br', hot: 'ao', note: { br: ['one line', 'violet'] }, go: [['ao', 'mine']] },
        { hi: 'tl bl br', hot: 'ra sa ao', set: { br: { rows: 4 } }, note: { tl: ['b3c3...', 'sand'], bl: ['37bc...', 'sand'], br: ['two codes', 'violet'] }, go: [['ra', 'mine'], ['sa', 'mine'], ['ao', 'mine', 1000]] },
        { hi: 'bl br', hot: 'sa ao', set: { br: { rows: 8 } }, note: { bl: ['now a584...', 'danger'], br: ['a new code', 'mint'] }, go: [['sa', 'poison'], ['ao', 'mine', 1000]] }] },
    { t: 'Read the numbers', obj: { hub: ['Report', 'form', { rows: FOUR }], tl: RULES, bl: SKILL, tr: VICTOR, br: ['The record', 'ledger', { rows: 9 }] }, links: [RA, SA, VA, ['ao', 'br', 'hub']],
      label: 'With the skill, 24 of 36 trials succeed, and without it only 8. With the house rules it is 16, and without them 16. So the skill helps, and the house rules show no clear difference.',
      beats: [
        { hi: 'bl', hot: 'ao sa', note: { bl: ['24 against 8', 'mint'] }, go: [['ao', 'mine'], ['sa', 'back', 1000]] },
        { hi: 'tl', hot: 'ao ra', note: { tl: ['16 against 16', 'sand'] }, go: [['ao', 'mine'], ['ra', 'msg', 1000]] },
        { hi: 'hub', hot: 'va', set: { hub: { rows: [r('rules'), r('skill', 'ok')] } }, note: { hub: ['the skill helps', 'mint'] }, go: [['va', 'back', 0, 1]] }] },
    { t: 'Read the wrong answers', obj: { hub: AGENT, tl: ['Failed answers', 'docs'], bl: SKILL, tr: VICTOR, br: ['The record', 'ledger', { rows: 9 }] }, links: [['ra', 'hub', 'tl'], SA, VA, AO],
      label: 'Victor opens the failed answers. One line of the skill is not clear, so he repairs it. After this change, the old numbers do not count any more.',
      beats: [
        { hi: 'tr tl', hot: 'va ra', note: { tl: ['why?', 'danger'] }, go: [['va', 'req', 0, 1], ['ra', 'poison', 1000]] },
        { hi: 'bl', hot: 'sa', note: { bl: ['one line repaired', 'mint'] }, go: [['sa', 'mine']] },
        { hi: 'br', hot: 'ao', set: { br: { rows: 0 } }, note: { br: ['start again', 'sand'] }, go: [['ao', 'mine']] }] },
    { t: 'When the agent costs money', obj: { hub: ['Test script', 'app'], tl: ['The plan', 'docs'], bl: ['Small model', 'app', { mat: 'slab' }], tr: VICTOR, br: ['Budget', 'coins', { stacks: [6, 4] }] }, links: [RA, SA, VA, ['ao', 'br', 'hub']],
      label: 'A paid agent needs an approved budget. Without the approval, the script does not start. A free run with a small model shows first that the plan works.',
      beats: [
        { hi: 'tr br', hot: 'va', note: { br: ['approved?', 'violet'] }, go: [['va', 'req']] },
        { hi: 'hub', hot: 'ao', note: { hub: ['does not start', 'danger'] }, go: [['ao', 'poison']] },
        { hi: 'bl tl', hot: 'sa ra', note: { bl: ['free', 'mint'], tl: ['it works', 'mint'] }, go: [['sa', 'msg'], ['ra', 'msg', 600]] }] },
    { t: 'When you test again', obj: { hub: AGENT, tl: ['Another team', 'person', { role: 'engineer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan' }], bl: SKILL, tr: VICTOR, br: ['The record', 'ledger', { rows: 9 }] }, links: [RA, SA, VA, AO],
      label: 'Another team wants to copy the skill, so Victor shows the record. A new model comes, and the same test runs again.',
      beats: [
        { hi: 'tl br', hot: 'ra', note: { tl: ['wants the skill', 'violet'], br: ['the proof', 'mint'] }, go: [['ra', 'req']] },
        { hi: 'hub', hot: 'sa ao', note: { hub: ['a new model', 'sand'], br: ['test again', 'sand'] }, go: [['sa', 'mine'], ['ao', 'back', 1000]] }] }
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
  window.LESSON_STAGE = { id: 'w09d13', title: 'Do instructions and skills help a coding agent?', level: 'Intermediate',
    legend: [['question or claim', '#f3b47f'], ['result', '#9fd28f'], ['files or hashes', '#b79ce6'], ['trials', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d13"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.644, "beats": [{"t": 0.5, "d": 2.956, "text": "Two new files go to the coding agent on the same day."}, {"t": 4.206, "d": 3.092, "text": "The agent solves all six tasks, one time."}, {"t": 8.048, "d": 3.295, "text": "Victor praises the house rules, and nobody can check it."}], "rule": ["warn", "The trap", "Two changes and one good day cannot show which change helped."]}, {"dur": 9.447, "beats": [{"t": 0.5, "d": 3.437, "text": "The house rules can be on or off, and so can the skill."}, {"t": 4.687, "d": 3.46, "text": "The four settings hold each mix of the two files."}], "rule": ["next", "Rule", "Each new file doubles the settings. Test only what you want to compare."]}, {"dur": 12.29, "beats": [{"t": 0.5, "d": 2.935, "text": "Six small tasks from the project go to the agent."}, {"t": 4.185, "d": 3.252, "text": "The agent writes code, and it never sees the tests."}, {"t": 8.187, "d": 2.803, "text": "The hidden tests decide if a trial is a success."}], "rule": ["tip", "Tip", "Add one task that the file cannot help. It shows if the file does harm."]}, {"dur": 13.417, "beats": [{"t": 0.5, "d": 3.599, "text": "Each trial writes one line, with the model and the setting."}, {"t": 4.849, "d": 3.567, "text": "The line also holds a short code for each loaded file."}, {"t": 9.166, "d": 2.951, "text": "When the text of a file changes, the code changes too."}], "rule": ["next", "Rule", "Write each line at once. A long run can stop in the middle."]}, {"dur": 14.011, "beats": [{"t": 0.5, "d": 4.837, "text": "With the skill, 24 of 36 trials succeed, and without it only 8."}, {"t": 6.087, "d": 2.584, "text": "For the house rules, it is 16 against 16."}, {"t": 9.421, "d": 3.29, "text": "So the skill helps, and the house rules show no clear difference."}], "rule": ["insight", "Key idea", "Each trial counts for both files."]}, {"dur": 13.109, "beats": [{"t": 0.5, "d": 3.184, "text": "Victor opens the failed answers, and he looks for a reason."}, {"t": 4.434, "d": 3.474, "text": "One line of the skill is not clear, so he repairs it."}, {"t": 8.658, "d": 3.151, "text": "After this change, the old numbers do not count any more."}], "rule": ["tip", "Tip", "The failed answers show you which line to repair."]}, {"dur": 12.128, "beats": [{"t": 0.5, "d": 2.971, "text": "A paid agent needs a budget that somebody approves."}, {"t": 4.221, "d": 2.618, "text": "Without the approval, the script does not start."}, {"t": 7.589, "d": 3.239, "text": "A free run with a small model shows first that the plan works."}], "rule": ["next", "Rule", "Run three trials, and calculate the cost of all of them."]}, {"dur": 8.988, "beats": [{"t": 0.5, "d": 3.705, "text": "Another team wants to copy the file, so Victor shows the record."}, {"t": 4.955, "d": 2.733, "text": "A new model comes, and the same test runs again."}], "rule": ["insight", "Key idea", "The result no clear difference is worth writing down."]}]} };
  window.LESSON_STAGE = keep;
})();
