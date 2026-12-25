/* w14d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d10 · The Kotlin path: the same helper on the JVM: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w14d10.tour.json).
   Zoe -(U)-> hub, and `who` -(-V)-> hub. In steps 1, 2 and 5 the Python helper stands at `far` and the Kotlin helper at `low`.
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
  var OUT = { person: G.person, form: G.form, app: G.app, docs: G.docs, gate: G.gate, ledger: G.ledger, model: G.model, hourglass: G.hourglass, vdb: function (x, y) { return { x: x, y: y, a: 32, t: 30 }; } };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, docs: D.Docs, gate: D.Gate, ledger: D.Ledger, model: D.Model, hourglass: D.Hourglass, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { person: 54, form: 34, app: 44, docs: 34, gate: 34, ledger: 34, model: 34, hourglass: 34, vdb: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d10
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var CUST = { role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7F9158', skin: 'light', hold: 'phone' }, KT = { mat: 'purple' };
  var four = function (a) { return [r('sources', a), r('decision', a), r('rows', a), r('checks', a)]; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'One helper, two languages', obj: { who: BOSS, hub: ['Her test', 'form', { rows: [{}, {}, {}] }], near: ['The same?', 'gate', { state: 'closed' }], far: ['Python helper', 'app'], low: ['Kotlin helper', 'app', KT], in: ZOE },
      move: { phone: { ask: [-98, 8, 104, 'bl'] } },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'The interviewer asks if the helper can run in Kotlin. Zoe writes a second version. A closed gate stands for the open question: do both versions do the same? She needs one test for both.',
      beats: [
        { hi: 'who in', hot: 'mw pi', ask: 'Can it run in Kotlin?', go: [['mw', 'req'], ['pi', 'req', 1000, 1]] },
        { hi: 'low far', hot: '', note: { low: ['the service', 'violet'], far: ['trains models', 'sand'] } },
        { hi: 'near', hot: 'nf nl', note: { near: ['no proof yet', 'danger'] }, go: [['nf', 'req'], ['nl', 'req']] },
        { hi: 'hub in', hot: 'pi pn', set: { hub: { rows: [r('same input', 'ok'), {}, {}] } }, note: { near: null, hub: ['one test for both', 'mint'] }, go: [['pi', 'msg'], ['pn', 'msg', 1000]] }] },
    { t: 'One set of files', obj: { who: ['A model', 'model'], hub: ['Her test', 'form', { rows: [r('tasks', 'ok'), r('replies', 'ok'), r('refusal', 'ok')] }], near: ['Shared files', 'docs'], far: ['Python helper', 'app'], low: ['Kotlin helper', 'app', KT], in: ZOE },
      links: [['mw', 'who', 'hub', 'none', '', '', 'cut'], PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'The Python helper and the Kotlin helper read the same files: the tasks, the recorded replies and the refusal sentence. Nothing is copied. No model has to run, because the replies come from a file.',
      beats: [
        { hi: 'near far low', hot: 'nf nl', go: [['nf', 'msg'], ['nl', 'msg']] },
        { hi: 'low', hot: 'nl', note: { low: ['no copy', 'mint'] }, go: [['nl', 'msg']] },
        { hi: 'who hub', hot: '', note: { who: ['not needed', 'sand'] } }] },
    { t: 'Postgres does both jobs', obj: { who: ['A customer', 'person', CUST], hub: ['Kotlin helper', 'app', KT], near: ['Postgres', 'vdb'], far: ['Policy texts', 'docs'], low: ['Payments', 'ledger', { rows: 5 }], in: ZOE },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'both', 'V'], ['nl', 'near', 'low', 'both', 'V']], label: 'The Kotlin helper has one database, Postgres. It holds the policy texts and the payments. A search finds the four closest texts. A lock on the bill makes two requests wait for each other.',
      beats: [
        { hi: 'hub near', hot: 'pn', go: [['pn', 'msg']] },
        { hi: 'far', hot: 'nf', note: { far: ['the closest 4', 'violet'] }, go: [['nf', 'req'], ['nf', 'msg', 1000, 1]] },
        { hi: 'low', hot: 'nl', go: [['nl', 'msg']] },
        { hi: 'low near', hot: 'nl', note: { low: ['one at a time', 'mint'] }, go: [['nl', 'req'], ['nl', 'req', 900]] }] },
    { t: 'The approval waits', obj: { who: ['A customer', 'person', CUST], hub: ['Kotlin helper', 'app', KT], near: ['Workflow', 'hourglass', { fill: 1 }], far: ['Payments', 'vdb'], low: ['Records', 'ledger', { rows: 4 }], in: ZOE }, at: { who: [[0, -58], [0, -58]] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'Each payment request starts a workflow that waits for the customer. After a yes, it pays once. With no answer in 15 minutes, the request expires. Each step leaves a record.',
      beats: [
        { hi: 'near', hot: 'pn', note: { near: ['waits', 'sand'] }, go: [['pn', 'req']] },
        { hi: 'who far', hot: 'mw pn nf', set: { near: { fill: .7 } }, note: { who: ['approves', 'mint'], far: ['pays once', 'mint'] }, go: [['mw', 'back'], ['pn', 'back', 900], ['nf', 'back', 1800]] },
        { hi: 'near', hot: '', set: { near: { fill: 0 } }, note: { who: ['no answer', 'sand'], far: null, near: ['expired', 'danger'] } },
        { hi: 'low', hot: 'nl', note: { low: ['for the tests', 'violet'] }, go: [['nl', 'msg']] }] },
    { t: 'Compare what they did', obj: { who: BOSS, hub: ['Her test', 'form', { rows: four() }], near: ['Parity check', 'gate', { state: 'closed' }], far: ['Python helper', 'app'], low: ['Kotlin helper', 'app', KT], in: ZOE },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'The interviewer asks how Zoe knows that both versions do the same. A script runs 23 tasks on both. It compares the sources, the decisions, the database rows and the checks, and all 23 results are the same.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'How do you know?', go: [['mw', 'req']] },
        { hi: 'far low', hot: 'nf nl', note: { far: ['23 tasks', 'violet'], low: ['23 tasks', 'violet'] }, go: [['nf', 'msg'], ['nl', 'msg']] },
        { hi: 'hub near', hot: 'pn', set: { hub: { rows: four('ok') } }, go: [['pn', 'back']] },
        { hi: 'near who', hot: 'mw', set: { near: { state: 'open' } }, note: { near: ['23 of 23', 'mint'] }, go: [['mw', 'back', 0, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w14d10', title: "The Kotlin path: the same helper on the JVM", level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['same', '#9fd28f'], ['data', '#efb041', 1], ['no proof', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.757, "beats": [{"t": 0.5, "d": 4.499, "text": "The interviewer asks if the helper can run in Kotlin, like the other services."}, {"t": 5.749, "d": 4.262, "text": "Zoe writes it again, and only the training of models stays in Python."}, {"t": 10.761, "d": 3.149, "text": "Now she has two versions, but nothing shows that they do the same."}, {"t": 14.66, "d": 2.797, "text": "She needs a test that gives both the same inputs."}], "rule": ["warn", "The trap", "Two codebases side by side prove nothing."]}, {"dur": 13.921, "beats": [{"t": 0.5, "d": 3.816, "text": "Both versions read the same tasks and the same recorded replies."}, {"t": 5.066, "d": 3.674, "text": "Kotlin reads these files in place, because a copy changes over time."}, {"t": 9.49, "d": 3.131, "text": "The replies come from a file, so no model has to run."}], "rule": ["next", "Rule", "Read the test files in place, and copy none."]}, {"dur": 16.759, "beats": [{"t": 0.5, "d": 3.958, "text": "The Kotlin helper keeps all its data in one database, called Postgres."}, {"t": 5.208, "d": 3.734, "text": "A search finds the four policy texts that are closest to the question."}, {"t": 9.692, "d": 1.92, "text": "The payments are in the same database."}, {"t": 12.363, "d": 3.096, "text": "A lock on the bill makes two payment requests wait for each other."}], "rule": ["insight", "Key idea", "One database does the search and holds the money."]}, {"dur": 17.022, "beats": [{"t": 0.5, "d": 4.079, "text": "Each payment request starts a workflow, and the workflow waits for a person."}, {"t": 5.329, "d": 2.203, "text": "If the person approves, it pays once."}, {"t": 8.282, "d": 3.528, "text": "If nobody answers in 15 minutes, the request expires."}, {"t": 12.56, "d": 3.163, "text": "Each step also leaves a record that a test can read."}], "rule": ["next", "Rule", "Silence never approves."]}, {"dur": 19.582, "beats": [{"t": 0.5, "d": 3.637, "text": "The interviewer asks how Zoe knows that both do the same."}, {"t": 4.887, "d": 4.89, "text": "A script runs all 23 tasks on both versions, each in a clean folder."}, {"t": 10.526, "d": 4.047, "text": "It compares the sources, the decisions, the database rows and the checks."}, {"t": 15.324, "d": 2.958, "text": "The words may differ, but all 23 results are the same."}], "rule": ["insight", "Key idea", "Compare what the helper did. Its words may differ."]}]} };
  window.LESSON_STAGE = keep;
})();
