/* w09d13: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d13 · Do instructions and skills help a coding agent? The stage is the map of the page. Five steps, with the names and the order
   of the five parts (content/w09d13.tour.json). A star: the coding agent in the middle (in step 4 the report), and four places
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
  var STEP = [
    { t: 'One good afternoon', obj: { hub: AGENT, tl: RULES, bl: SKILL, tr: VICTOR, br: ['Six tasks', 'form', { rows: [{}, {}, {}, {}] }] }, links: [RA, SA, VA, AO],
      label: 'Victor gives a coding agent two new files, the house rules and a money skill. The agent fixes all six tasks one time. Victor says that the skill works, but two files changed.',
      beats: [
        { hi: 'tl bl', hot: 'ra sa', note: { tl: ['new', 'violet'], bl: ['new', 'violet'] }, go: [['ra', 'mine'], ['sa', 'mine']] },
        { hi: 'br', hot: 'ao', set: { br: { rows: [r('fixed', 'ok'), r('fixed', 'ok'), r('fixed', 'ok'), r('fixed', 'ok')] } }, note: { br: ['all fixed, once', 'mint'] }, go: [['ao', 'back']] },
        { hi: 'tr', hot: 'va', ask: 'The skill works!', go: [['va', 'req', 0, 1]] },
        { hi: 'tl bl', hot: 'ra sa', note: { hub: ['which one helped?', 'danger'] }, go: [['ra', 'poison'], ['sa', 'poison']] }] },
    { t: 'Four conditions, not two', obj: { hub: AGENT, tl: RULES, bl: SKILL, tr: VICTOR, br: ['Conditions', 'form', { rows: [{}, {}, {}, {}] }] }, links: [RA, SA, VA, AO],
      label: 'Two switches, the house rules and the skill, give four conditions: none, instructions, skill and both. Each one runs six tasks three times, 72 trials in all.',
      beats: [
        { hi: 'tl bl', hot: 'ra sa', note: { tl: ['on or off', 'violet'], bl: ['on or off', 'violet'] }, go: [['ra', 'mine'], ['sa', 'mine']] },
        { hi: 'br', hot: 'ao', set: { br: { rows: [r('none', 'ok'), r('rules', 'ok'), r('skill', 'ok'), r('both', 'ok')] } }, note: { br: ['every mix', 'mint'] }, go: [['ao', 'msg']] },
        { hi: 'hub', hot: 'ao', note: { hub: ['72 trials', 'violet'] }, go: [['ao', 'msg'], ['ao', 'msg', 350], ['ao', 'msg', 700]] },
        { hi: 'br', hot: 'ao', set: { br: { rows: [r('none', 'ok'), r('rules', 'bad'), r('skill', 'bad'), r('both', 'ok')] } }, note: { br: ['only two of four', 'danger'], hub: ['which file helped?', 'danger'] }, go: [['ao', 'poison']] }] },
    { t: 'Record what each trial loaded', obj: { hub: AGENT, tl: RULES, bl: SKILL, tr: VICTOR, br: ['Trial rows', 'ledger', { rows: 1 }] }, links: [RA, SA, VA, AO],
      label: 'Each trial writes one row with the tool, its version, the condition and a hash of each loaded file. Victor edits the house rules, and the next row has a new hash. Then the result goes into the row.',
      beats: [
        { hi: 'br', hot: 'ao', note: { br: ['tool and version', 'violet'] }, go: [['ao', 'mine']] },
        { hi: 'tl bl br', hot: 'ra sa ao', set: { br: { rows: 3 } }, note: { tl: ['hash 1', 'sand'], bl: ['hash 2', 'sand'], br: ['two hashes', 'violet'] }, go: [['ra', 'mine'], ['sa', 'mine'], ['ao', 'mine', 1000]] },
        { hi: 'tl br', hot: 'ra ao', set: { br: { rows: 6 } }, note: { tl: ['edited: hash 3', 'danger'], br: ['a new hash', 'mint'] }, go: [['ra', 'poison'], ['ao', 'mine', 1000]] },
        { hi: 'br', hot: 'ao', set: { br: { rows: 9 } }, note: { hub: ['success and cost', 'sand'], br: ['the result too', 'mint'] }, go: [['ao', 'back']] }] },
    { t: 'Rates with their intervals', obj: { hub: ['Report', 'form', { rows: [r('none'), r('rules'), r('skill'), r('both')] }], tl: ['Rules only', 'docs'], bl: ['Skill only', 'docs'], tr: VICTOR, br: ['No files', 'app', { mat: 'slab' }] },
      links: [RA, SA, VA, ['ao', 'br', 'hub']],
      label: 'The skill alone passes 18 of 18 trials, and both files do too. No files pass 16 and the house rules alone pass 12. The two ranges overlap a lot, so the report says no clear difference.',
      beats: [
        { hi: 'bl', hot: 'sa', set: { hub: { rows: [r('none'), r('rules'), r('skill', 'ok'), r('both', 'ok')] } }, note: { bl: ['18 of 18', 'mint'], hub: ['both files: 18 of 18', 'mint'] }, go: [['sa', 'back']] },
        { hi: 'tl br', hot: 'ra ao', note: { hub: null, tl: ['12 of 18', 'sand'], br: ['16 of 18', 'sand'] }, go: [['ra', 'msg'], ['ao', 'msg']] },
        { hi: 'tl br', hot: 'ra ao', note: { tl: ['44% to 84%', 'violet'], br: ['67% to 97%', 'violet'] }, go: [['ra', 'mine'], ['ao', 'mine']] },
        { hi: 'hub', hot: 'va', note: { hub: ['no clear difference', 'mint'] }, go: [['va', 'back', 0, 1]] }] },
    { t: 'First rehearse, then spend', obj: { hub: ['Test script', 'app'], tl: ['Both files', 'docs'], bl: ['Table of odds', 'dice', { value: 5 }], tr: VICTOR, br: ['Budget', 'coins', { stacks: [6, 4] }] }, links: [RA, SA, VA, ['ao', 'br', 'hub']],
      label: 'The rehearsal takes its odds from a table. A live run spends money, so Victor needs an approved budget. Without the approval and the tool command, the script refuses. The tasks, harness, checks and report stay the same.',
      beats: [
        { hi: 'bl', hot: 'sa', note: { bl: ['no real tool', 'sand'] }, go: [['sa', 'msg']] },
        { hi: 'tr br', hot: 'va', note: { br: ['approved?', 'violet'] }, go: [['va', 'req']] },
        { hi: 'hub', hot: 'ao', note: { hub: ['refuses to start', 'danger'] }, go: [['ao', 'poison']] },
        { hi: 'hub tl', hot: 'ra ao', note: { hub: ['the same test', 'mint'], br: ['approved', 'mint'], bl: null }, go: [['ao', 'back'], ['ra', 'mine']] }] }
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

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d13"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.101, "beats": [{"t": 0.5, "d": 4.324, "text": "Victor adds two files to the repo: house rules, and a skill for money."}, {"t": 5.574, "d": 3.328, "text": "The next afternoon, the coding agent fixes every task."}, {"t": 9.652, "d": 2.924, "text": "So Victor writes in the chat that the skill works."}, {"t": 13.326, "d": 3.475, "text": "But two files changed, and the agent varies from run to run."}], "rule": ["warn", "The trap", "Two changes and one run cannot say which change helped."]}, {"dur": 21.487, "beats": [{"t": 0.5, "d": 4.117, "text": "The experiment has two switches: the instructions file, and the skill."}, {"t": 5.367, "d": 4.793, "text": "Four conditions cover every mix: none, instructions, skill, and both."}, {"t": 10.911, "d": 4.947, "text": "Each condition runs the six tasks three times, and that makes 72 trials."}, {"t": 16.608, "d": 3.579, "text": "A cheap test with only none and both cannot say which file helped."}], "rule": ["next", "Rule", "Two switches need four conditions to separate their effects."]}, {"dur": 19.977, "beats": [{"t": 0.5, "d": 4.474, "text": "Each trial writes one row with the tool, its version and the condition."}, {"t": 5.724, "d": 3.816, "text": "The row also keeps a short hash of each file that the trial loaded."}, {"t": 10.29, "d": 3.364, "text": "Victor edits the house rules, and the next row shows a new hash."}, {"t": 14.404, "d": 4.273, "text": "Then the row adds the result: success, turns, cost and time."}], "rule": ["next", "Rule", "A result that you cannot reproduce is a rumour. Record the manifest."]}, {"dur": 20.709, "beats": [{"t": 0.5, "d": 4.751, "text": "The skill alone passes 18 of 18 trials, and both files together do too."}, {"t": 6.001, "d": 5.335, "text": "With no files, 16 pass, and with the instructions file alone, only 12."}, {"t": 12.085, "d": 3.829, "text": "But the true rates of these two can lie in ranges that overlap a lot."}, {"t": 16.664, "d": 2.745, "text": "So the honest report says: no clear difference."}], "rule": ["insight", "Key idea", "Show the interval next to each rate. An overlap means no clear difference."]}, {"dur": 20.787, "beats": [{"t": 0.5, "d": 4.213, "text": "The rehearsal takes its odds from a table, so it says nothing about a real tool."}, {"t": 5.463, "d": 4.063, "text": "A live run spends money, so Victor needs a budget that the owner approves."}, {"t": 10.276, "d": 3.981, "text": "Without the approval and the tool command, the script refuses to start."}, {"t": 15.007, "d": 4.48, "text": "Then everything else stays the same: tasks, harness, checks and report."}], "rule": ["insight", "Key idea", "Rehearse for free, then spend on purpose."]}]} };
  window.LESSON_STAGE = keep;
})();
