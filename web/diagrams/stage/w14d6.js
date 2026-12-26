/* w14d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d6 · Talking about your project: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w14d6.tour.json).
   The interviewer -(-V)-> hub <-(U)- Zoe. The hub is what Zoe tells; behind it stand `near`, `far` and `low`, the things that the story comes from.
   Each step is data: objects, links and beats. The engine is the one of scenes/w14d1.js. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var OUT = { person: G.person, form: G.form, app: G.app, docs: G.docs, tool: G.tool, gate: G.gate, receipt: G.receipt, ledger: G.ledger, gauge: G.gauge, vault: G.vault, key: G.key, table: function (x, y, o) { return G.table(x, y, o.rows, o.cols); }, vdb: function (x, y) { return { x: x, y: y, a: 32, t: 30 }; } };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, docs: D.Docs, tool: D.Tool, gate: D.Gate, receipt: D.Receipt, ledger: D.Ledger, gauge: D.Gauge, vault: D.Vault, key: D.Key, table: D.Table, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { person: 54, form: 34, app: 44, docs: 34, tool: 34, gate: 34, receipt: 34, ledger: 34, gauge: 40, vault: 40, key: 34, table: 34, vdb: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d10
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var CUST = { role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7F9158', skin: 'light', hold: 'phone' };
  var MATE = { role: 'person', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: 'medium' };
  var story = function (a, b, c) { return [r('built', a), r('broke', b), r('score', c)]; }, star = function (c, d) { return [r('situation', c), r('task', c), r('action', c), r('result', d)]; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'Problem first', move: { phone: { ask: [-98, 8, 104, 'bl'] } }, obj: { who: BOSS, hub: ['Her story', 'form', { rows: [{}, {}, {}] }], near: ['Customer', 'person', CUST], far: ['Her tools', 'tool'], low: ['Bills', 'receipt', { lines: 4 }], in: ZOE },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nl', 'near', 'low', 'end', 'V']], label: 'The interviewer asks Zoe about her project. A list of tools gives no reason. She starts with a customer who asks the same questions every day and checks the bills by hand.',
      beats: [
        { hi: 'who in', hot: 'mw pi', ask: 'Tell me about your project.', go: [['mw', 'req'], ['pi', 'req', 1000, 1]] },
        { hi: 'far', hot: '', note: { far: ['gives no reason', 'danger'] } },
        { hi: 'near hub', hot: 'pn', set: { hub: { rows: [r('problem', 'ok'), {}, {}] } }, note: { near: ['same questions', 'violet'] }, go: [['pn', 'msg']] },
        { hi: 'low', hot: 'nl', set: { low: { name: 'Bills, by hand' } }, go: [['nl', 'req']] }] },
    { t: 'Two minutes, your numbers', obj: { who: BOSS, hub: ['Her story', 'form', { rows: story() }], near: ['Eval run', 'table', { rows: 3, cols: 2, status: ['ok', 'ok', 'bad'] }], far: ['Helper', 'app'], low: ['Failure log', 'ledger', { rows: 5 }], in: ZOE },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'Zoe says what she built and names one decision. Then she tells one failure from her log. Her score comes from the newest eval run: 91 percent on 23 tasks in the sample story.',
      beats: [
        { hi: 'hub far', hot: 'pi', note: { far: ['workflow first', 'sand'] }, set: { hub: { rows: story('ok') } }, go: [['pi', 'msg']] },
        { hi: 'low hub', hot: 'nl', set: { hub: { rows: story('ok', 'ok') } }, note: { low: ['cause and fix', 'sand'] }, go: [['nl', 'msg']] },
        { hi: 'near hub', hot: 'pn nf', set: { hub: { rows: story('ok', 'ok', 'ok') } }, note: { near: ['91% passed', 'mint'] }, go: [['nf', 'msg'], ['pn', 'back', 1000]] },
        { hi: 'near who', hot: 'mw', note: { near: ['91% of 23 tasks', 'mint'] }, go: [['mw', 'back', 0, 1]] }] },
    { t: 'One honest line per probe', obj: { who: BOSS, hub: ['Helper', 'app'], near: ['Payment tool', 'tool'], far: ['Payments', 'vdb'], low: ['Approval', 'gate', { state: 'closed' }], in: ZOE },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'none', 'V', '', 'cut'], ['nl', 'near', 'low', 'end', 'V']], label: 'The interviewer asks who made the call about payments. Zoe did: the payment tool only asks. Then the interviewer asks what happens when the helper is wrong. The user can refuse each payment at the approval.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'Who made that call?', go: [['mw', 'req']] },
        { hi: 'in near', hot: 'pi pn', note: { in: ['I did', 'mint'], near: ['only asks', 'mint'] }, go: [['pi', 'back'], ['pn', 'req', 1000]] },
        { hi: 'who', hot: 'mw', ask: 'And when it is wrong?', note: { in: null }, go: [['mw', 'req']] },
        { hi: 'low', hot: 'nl', note: { low: ['the user says no', 'mint'] }, go: [['nl', 'poison']] }] },
    { t: 'STAR for work stories', move: { phone: { ask: [-98, 8, 104, 'bl'] } }, obj: { who: BOSS, hub: ['Her story', 'form', { rows: [{}, {}, {}, {}] }], near: ['Her work', 'docs'], far: ['Teammate', 'person', MATE], low: ['Result', 'gauge', { value: .3 }], in: ZOE },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'The interviewer asks for a story from work. Zoe tells the situation, the task, the action and the result. She says what she did herself, she credits her teammate, and the result has a number.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'Tell me a story from your job.', go: [['mw', 'req']] },
        { hi: 'hub in', hot: 'pi', set: { hub: { rows: star() } }, go: [['pi', 'msg']] },
        { hi: 'near far', hot: 'nf pn', set: { hub: { rows: star('ok') } }, note: { near: ['I: retry policy', 'mint'], far: ['the dashboard', 'sand'] }, go: [['nf', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'low hub', hot: 'nl', set: { hub: { rows: star('ok', 'ok') }, low: { value: .15 } }, note: { low: ['one number', 'mint'] }, go: [['nl', 'back']] }] },
    { t: 'Share the pattern only', obj: { who: BOSS, hub: ['A pattern', 'key'], near: ['Her check', 'gate', { state: 'closed' }], far: ['Her job', 'vault'], low: ['Helper', 'app'], in: ZOE },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'The interviewer asks about payments at the company of Zoe. Names, amounts and incidents stay in a vault. Only the pattern passes her check: each retry carries a key. Her own helper uses the same pattern, and she can show its code.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'How do payments work there?', go: [['mw', 'req']] },
        { hi: 'far', hot: 'nf', note: { far: ['names, amounts', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'near hub', hot: 'pn', set: { near: { state: 'open' } }, note: { hub: ['nobody pays twice', 'mint'] }, go: [['pn', 'msg']] },
        { hi: 'low in', hot: 'nl pn', note: { low: ['code to show', 'mint'] }, go: [['nl', 'back'], ['pn', 'back', 1000]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']); if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot[0], tone: q.bot[1], k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    // from and until: the beats at which an object comes in, or stands for the last time
    var from = A.from || {}, until = A.until || {}, IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k] && !(from[k] > b) && !(until[k] < b); });
    IDS.forEach(function (k) { O[k] = OUT[A.obj[k][1]](F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[6] || (hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed'), prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return DRAW[kind](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + 44; }
      if (k === (phone ? 'near' : 'far')) y = o.y - TOP[kind];
      var own = A.at && A.at[k] && A.at[k][phone ? 1 : 0];   // a place of its own, from the centre of the object: [wide, phone]
      if (own) { x = o.x + own[0]; y = o.y + own[1]; }
      if (!side) x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, x));
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w14d6', title: "Talking about your project", level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#efb041', 1], ['private or wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.322, "beats": [{"t": 0.5, "d": 2.662, "text": "The interviewer asks Zoe about her project."}, {"t": 3.912, "d": 3.679, "text": "A list of tools comes to her mind first, but it gives no reason."}, {"t": 8.341, "d": 3.731, "text": "So she starts with her customers, who ask the same questions every day."}, {"t": 12.822, "d": 4.2, "text": "They also check their bills by hand, and her helper takes over both jobs."}], "rule": ["insight", "Key idea", "Lead with the problem, never with the tools."]}, {"dur": 21.061, "beats": [{"t": 0.5, "d": 4.669, "text": "Next she says what she built, and she names one decision with its cost."}, {"t": 5.919, "d": 4.267, "text": "Then she tells one failure from her log, with its cause and its fix."}, {"t": 10.936, "d": 4.674, "text": "Her score comes from her newest eval run: 91% in the sample story."}, {"t": 16.36, "d": 3.401, "text": "She also says that the run has only 23 tasks."}], "rule": ["warn", "Watch out", "Never say a number that is not in your files."]}, {"dur": 20.17, "beats": [{"t": 0.5, "d": 3.191, "text": "Then the interviewer asks who made the call about payments."}, {"t": 4.441, "d": 4.318, "text": "Zoe says that she did, because the model must never move money alone."}, {"t": 9.509, "d": 3.711, "text": "The next probe is harder: what happens when the helper is wrong?"}, {"t": 13.97, "d": 4.9, "text": "The user sees each payment first, and a policy answer has a source or refuses."}], "rule": ["tip", "Tip", "Say each line out loud before the interview."]}, {"dur": 18.617, "beats": [{"t": 0.5, "d": 2.583, "text": "The next round wants a story from her job."}, {"t": 3.833, "d": 4.847, "text": "Zoe tells it in four parts: the situation, the task, the action and the result."}, {"t": 9.43, "d": 4.307, "text": "For the action she says I, and she gives her teammate credit for the dashboard."}, {"t": 14.486, "d": 2.831, "text": "The result has a number, and she says how she knows it."}], "rule": ["tip", "Tip", "Prepare one story with a disagreement that you handled well."]}, {"dur": 17.759, "beats": [{"t": 0.5, "d": 3.131, "text": "The interviewer wants to know how payments work at her company."}, {"t": 4.381, "d": 3.029, "text": "Names, amounts and incidents stay locked away."}, {"t": 8.16, "d": 4.465, "text": "Only the pattern comes out: each retry carries a key, so nobody pays twice."}, {"t": 13.374, "d": 3.085, "text": "Her helper works the same way, and there she can show the code."}], "rule": ["next", "Rule", "Show judgment with your job, and show code with your project."]}]} };
  window.LESSON_STAGE = keep;
})();
