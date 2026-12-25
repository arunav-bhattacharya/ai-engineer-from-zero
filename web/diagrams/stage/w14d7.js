/* w14d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d7 · Final mock: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w14d7.tour.json).
   Zoe -(U)-> hub, and `who` -(-V)-> hub is the clock, the interviewer or an AI that plays one. Behind the hub: `near`, `far` and `low`.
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
  var OUT = { person: G.person, form: G.form, app: G.app, docs: G.docs, receipt: G.receipt, stopwatch: G.stopwatch, ledger: G.ledger, gauge: G.gauge, vault: G.vault, dice: G.dice, server: function (x, y, o) { return G.server(x, y, o.a, o.units); } };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, docs: D.Docs, receipt: D.Receipt, stopwatch: D.Stopwatch, ledger: D.Ledger, gauge: D.Gauge, vault: D.Vault, dice: D.Dice, server: D.Server };
  var TOP = { person: 54, form: 34, app: 44, docs: 34, receipt: 34, stopwatch: 40, ledger: 34, gauge: 40, vault: 40, dice: 36, server: 50 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d10
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var CUST = { role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7F9158', skin: 'light', hold: 'phone' };
  var SIM = { role: 'bot' }, AGENT = { role: 'agent', headset: true, cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', skin: 'light' };
  var BOTSAY = { wide: { bot: [92, -178, 190, 'bl'] }, phone: { bot: [-98, 8, 104, 'bl'], who: [-114, 86] } };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'Two blocks on a clock', obj: { who: ['The clock', 'stopwatch', { value: 0 }], hub: ['Mock script', 'app'], near: ['Two blocks', 'form', { rows: [r('block 1'), r('block 2')] }], far: ['System design', 'server', { units: 2, a: 28 }], low: ['Three rounds', 'docs'], in: ZOE },
      links: [['mw', 'who', 'hub', 'end'], PI, PN, ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'Zoe starts a mock script that keeps the clock. The first block is a design round of 45 minutes. The second block has three short rounds and also takes 45 minutes.',
      beats: [
        { hi: 'in hub', hot: 'pi', go: [['pi', 'req']] },
        { hi: 'who hub', hot: 'mw', set: { who: { value: .15 } }, note: { hub: ['speaks each phase', 'sand'] }, go: [['mw', 'msg']] },
        { hi: 'far near', hot: 'pn nf', set: { who: { value: .5 }, near: { rows: [r('block 1', 'ok'), r('block 2')] } }, note: { far: ['45 minutes', 'violet'] }, go: [['pn', 'req'], ['nf', 'req', 1000]] },
        { hi: 'low near', hot: 'pn nl', set: { who: { value: .99 }, near: { rows: [r('block 1', 'ok'), r('block 2', 'ok')] } }, note: { low: ['5 + 30 + 10', 'violet'] }, go: [['pn', 'req'], ['nl', 'req', 1000]] }] },
    { t: 'Score with evidence first', at: { who: [[0, -58], [0, -58]], low: [[0, 106], [16, 106]] }, obj: { who: BOSS, hub: ['Her scores', 'form', { rows: [{}, {}, {}] }], near: ['Her answer', 'docs'], far: ['Model answer', 'vault'], low: ['Evidence', 'receipt', { lines: 3 }], in: ZOE },
      links: [PI, ['pn', 'near', 'hub', 'end', 'U'], ['nl', 'low', 'near', 'end', 'V']], label: 'Zoe writes a score for each axis and looks for evidence in her own answer. The model answer stays closed. A real interviewer also writes the scores alone.',
      beats: [
        { hi: 'in hub', hot: 'pi', set: { hub: { rows: [r('evals', 'ok'), r('cost', 'ok'), r('faults', 'bad')] } }, note: { hub: ['1 to 4', 'sand'] }, go: [['pi', 'msg']] },
        { hi: 'low near', hot: 'nl pn', note: { low: ['no fallback', 'violet'] }, go: [['nl', 'req'], ['pn', 'msg', 1000]] },
        { hi: 'far', hot: '', note: { far: ['still closed', 'danger'] } },
        { hi: 'who', hot: '', note: { who: ['writes alone', 'mint'] } }] },
    { t: 'An AI asks the questions', move: BOTSAY, obj: { who: ['AI interviewer', 'person', { role: 'bot' }], hub: ['Practice chat', 'app'], near: ['Its scores', 'form', { rows: [{}, {}, {}] }], far: ['Its evidence', 'receipt', { lines: 3 }], low: ['Mock log', 'ledger', { rows: 4 }], in: ZOE },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'An AI interviewer asks Zoe one follow-up question at a time. Then it scores her on six axes with evidence, and the scores go into a log. Zoe checks each score against its evidence.',
      beats: [
        { hi: 'who in', hot: 'mw pi', go: [['mw', 'req'], ['pi', 'req', 1000, 1]] },
        { hi: 'who', hot: 'mw pi', bot: ['What if the model is down?', 'bot'], go: [['mw', 'req'], ['pi', 'req', 1000, 1]] },
        { hi: 'near low', hot: 'pn nl', set: { near: { rows: [r('evals', 'ok'), r('cost', 'ok'), r('faults', 'ok')] } }, note: { near: ['evals: 4 of 4', 'sand'] }, go: [['pn', 'msg'], ['nl', 'msg', 1000]] },
        { hi: 'far near', hot: 'nf', set: { near: { rows: [r('evals', 'bad'), r('cost', 'ok'), r('faults', 'ok')] } }, note: { far: ['she never said it', 'danger'], near: ['evals: too high', 'danger'] }, go: [['nf', 'poison']] }] },
    { t: 'Fake customers find faults', obj: { who: BOSS, hub: ['Support bot', 'app'], near: ['Fake customers', 'person', SIM], far: ['Real customer', 'person', CUST], low: ['Support agent', 'person', AGENT], in: ZOE },
      links: [MW, PI, ['pn', 'near', 'hub', 'both', 'U'], ['nl', 'near', 'low', 'end', 'V']], label: 'The interviewer asks how to test an agent. Zoe describes her practice script: 200 fake customers write to a support bot. The bot promises 121 refunds that it cannot make. After the repair it promises none, and 163 chats go to a person.',
      beats: [
        { hi: 'who far', hot: 'mw', ask: 'How do you test an agent?', note: { far: ['comes later', 'sand'] }, go: [['mw', 'req']] },
        { hi: 'near', hot: 'pn', note: { near: ['200 chats', 'violet'] }, go: [['pn', 'req'], ['pn', 'req', 350], ['pn', 'req', 700]] },
        { hi: 'hub', hot: 'pn', note: { hub: ['121 false promises', 'danger'] }, go: [['pn', 'poison', 0, 1], ['pn', 'poison', 400, 1]] },
        { hi: 'low hub', hot: 'nl', note: { hub: ['0 false promises', 'mint'], low: ['163 chats', 'mint'] }, go: [['nl', 'msg'], ['nl', 'msg', 400]] }] },
    { t: 'One mock is noisy', obj: { who: BOSS, hub: ['Mock log', 'ledger', { rows: 1 }], near: ['Lowest average', 'gauge', { value: .5 }], far: ['One mock', 'dice', { value: 2 }], low: ['Next mock', 'form', { rows: [{}, {}] }], in: ZOE },
      links: [PI, PN, ['nf', 'far', 'near', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'One mock is like one throw of a dice. Zoe keeps all her scores in a log, finds the axis with the lowest average and books the next mock with a new prompt. Then the real interview feels familiar.',
      beats: [
        { hi: 'far', hot: '', note: { far: ['only 20% steady', 'danger'] } },
        { hi: 'hub near', hot: 'pi pn', set: { hub: { rows: 6 }, near: { value: .9 } }, note: { near: ['weakest: evals', 'violet'] }, go: [['pi', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'low', hot: 'nl', set: { low: { name: 'New prompt', rows: [r('evals'), {}] } }, go: [['nl', 'req']] },
        { hi: 'who in', hot: '', ask: 'Shall we start?', note: { in: ['ready', 'mint'] } }] }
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
  window.LESSON_STAGE = { id: 'w14d7', title: "Final mock", level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['scores', '#efb041', 1], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.638, "beats": [{"t": 0.5, "d": 4.689, "text": "Zoe trained each skill alone, and now she runs all the rounds in order."}, {"t": 5.939, "d": 2.685, "text": "A script keeps the clock and speaks each phase."}, {"t": 9.373, "d": 2.923, "text": "The first block is one design round of 45 minutes."}, {"t": 13.046, "d": 4.292, "text": "The second block also takes 45 minutes: a screen, coding and her project story."}], "rule": ["tip", "Tip", "Keep every round on its clock."]}, {"dur": 18.107, "beats": [{"t": 0.5, "d": 4.034, "text": "When the clock stops, Zoe gives each axis a score from 1 to 4."}, {"t": 5.284, "d": 3.314, "text": "For each score, she writes one line of evidence from her own answer."}, {"t": 9.348, "d": 3.437, "text": "The model answer stays closed until all her scores are written."}, {"t": 13.536, "d": 3.271, "text": "Real interviewers do the same, and write alone before they meet."}], "rule": ["warn", "Watch out", "If you read the model answer first, you grade what you just read."]}, {"dur": 20.256, "beats": [{"t": 0.5, "d": 3.977, "text": "At home nobody asks her questions, so an AI plays the interviewer."}, {"t": 5.227, "d": 3.986, "text": "It asks one follow-up at a time, about the things that she left out."}, {"t": 9.962, "d": 3.942, "text": "When she types done, it scores six axes and gives its evidence."}, {"t": 14.655, "d": 4.301, "text": "A model can be too kind, so Zoe checks each score against that evidence."}], "rule": ["warn", "Watch out", "AI is for practice. In a live round, use it only if the company says so."]}, {"dur": 23.159, "beats": [{"t": 0.5, "d": 4.245, "text": "The interviewer asks how to test an agent before real customers meet it."}, {"t": 5.495, "d": 5.649, "text": "Zoe describes her practice script, in which 200 simulated customers write to a support bot."}, {"t": 11.894, "d": 4.731, "text": "The bot promises 121 refunds, but it has no refund tool."}, {"t": 17.375, "d": 4.485, "text": "After the repair, it promises none, and 163 chats go to a person."}], "rule": ["insight", "Key idea", "More handoffs cost money, and broken promises cost trust."]}, {"dur": 20.474, "beats": [{"t": 0.5, "d": 4.945, "text": "One bad mock says little: only about 20% of people perform the same each time."}, {"t": 6.195, "d": 3.924, "text": "So Zoe keeps all her scores, and she looks for the lowest average."}, {"t": 10.869, "d": 3.948, "text": "She practices that axis, and she books a mock with a new prompt."}, {"t": 15.567, "d": 3.607, "text": "When the real interviewer asks, the clock and the questions feel familiar."}], "rule": ["next", "Rule", "Judge your readiness on patterns across several mocks, never on one."]}]} };
  window.LESSON_STAGE = keep;
})();
