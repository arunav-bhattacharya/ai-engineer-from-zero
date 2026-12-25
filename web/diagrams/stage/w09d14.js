/* w09d14: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d14 · Check a plan before it runs: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w09d14.tour.json).
   The places are the same as in w08d2: Victor -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`.
   Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, tool: G.tool, gate: G.gate, key: G.key, receipt: G.receipt, docs: G.docs, vdb: drum };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, tool: D.Tool, gate: D.Gate, key: D.Key, receipt: D.Receipt, docs: D.Docs, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, dim: o.dim, enter: o.enter }); } };
  var TOP = { person: 62, form: 34, app: 44, model: 40, tool: 34, gate: 40, key: 34, receipt: 34, docs: 34, vdb: 40 };   // how far a note stands over the centre of its object
  var VICTOR = ['Victor', 'person', { role: 'customer', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: '#B98A68', wears: 'jumper' }];
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var PLAN = function (a, b, c) { return { rows: [r('find', a), r('cancel', b), r('balance', c), r('pay')] }; };
  var BANK = ['Bank', 'vdb'], OLD = ['Old payment', 'receipt', { lines: 3 }];
  var STEP = [
    { t: 'Read to the end first', obj: { who: VICTOR, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Plan', 'form', PLAN()], far: BANK, low: OLD }, from: { near: 1 },
      links: [MW, PI, PN, NF, NL], label: 'Victor asks his bill app to cancel his old payment and to pay from his new account. The model writes a plan. The app cancels the old payment, and then a step has no account number. So nothing is paid.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'Cancel my old payment, and pay from my new account.', go: [['mw', 'req']] },
        { hi: 'near low', hot: 'pi pn nl', set: { near: PLAN('ok', 'ok'), low: { dim: true } }, note: { low: ['cancelled', 'danger'] }, go: [['pi', 'msg', 0, 1], ['pn', 'mine', 1000], ['nl', 'mine', 2000]] },
        { hi: 'near far', hot: 'mw', set: { near: PLAN('ok', 'ok', 'bad') }, note: { far: ['nothing paid', 'danger'] }, bot: ['I stopped. I have no account number.', 'bad'], go: [['mw', 'poison', 0, 1]] }] },
    { t: 'The references connect the steps', obj: { who: VICTOR, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Plan', 'form', PLAN()], far: ['Step 2', 'tool'], low: ['Input', 'docs'] },
      links: [MW, PI, PN, ['nf', 'far', 'near', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'Each value in the plan names its source. The payment number comes from step 2. The account number comes from the input of the plan, but the input is empty.',
      beats: [
        { hi: 'near', hot: 'pn nf nl', go: [['pn', 'msg']] },
        { hi: 'far', hot: 'nf', set: { near: PLAN('ok', 'ok') }, note: { far: ['payment number', 'mint'] }, go: [['nf', 'back']] },
        { hi: 'low', hot: 'nl', set: { near: PLAN('ok', 'ok', 'bad') }, note: { low: ['no account number', 'danger'] }, go: [['nl', 'poison']] }] },
    { t: 'Four problems, one message', obj: { who: VICTOR, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Check', 'gate', { state: 'closed' }], far: ['Four problems', 'form', { rows: [r('gap'), r('unknown'), r('circle'), r('cost')] }], low: OLD },
      links: [MW, PI, PN, NF, ['nl', 'near', 'low', 'both', 'V', 'U', 'dashed']], label: 'A check in the code reads the full plan before the first step. It looks for four problems: a gap, an unknown step, a circle and a high cost. It sends all problems in one message, and the model writes a new plan. The old payment is still there.',
      beats: [
        { hi: 'near', hot: 'pi pn', note: { low: ['still there', 'mint'] }, go: [['pi', 'msg', 0, 1], ['pn', 'msg', 1000]] },
        { hi: 'far', hot: 'nf', set: { far: { rows: [r('gap', 'bad'), r('unknown', 'ok'), r('circle', 'ok'), r('cost', 'bad')] } }, go: [['nf', 'msg']] },
        { hi: 'in', hot: 'pn pi', note: { in: ['1 message, 1 new plan', 'mint'] }, go: [['pn', 'poison', 0, 1], ['pi', 'poison', 1000], ['pi', 'msg', 2000, 1]] }] },
    { t: 'What the check cannot know', obj: { who: VICTOR, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Check', 'gate', { state: 'open' }], far: BANK, low: OLD }, at: { who: [null, [0, -58]] },
      links: [MW, PI, PN, NF, NL], label: 'In 10 of 20 plans, the model invented a name for the account, and the check passed it. One more rule stops these plans, and the app asks Victor for the number. Victor says yes before the money moves.',
      beats: [
        { hi: 'in', hot: 'pi pn', note: { in: ['"new_account"', 'danger'] }, go: [['pi', 'poison', 0, 1], ['pn', 'poison', 1000]] },
        { hi: 'near who', hot: 'pn mw', set: { near: { state: 'closed' } }, note: { near: ['one more rule', 'mint'] }, bot: ['What is the number of your new account?', 'bot'], go: [['pn', 'poison'], ['mw', 'msg', 1000, 1]] },
        { hi: 'who', hot: 'mw', set: { near: { state: 'open' } }, bot: ['Pay from this account?', 'bot'], note: { who: ['yes', 'mint'], near: ['sees only the source', 'sand'], in: null }, go: [['mw', 'msg', 0, 1], ['mw', 'back', 1000]] }] },
    { t: 'Read first, change later', obj: { who: VICTOR, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Plan', 'form', { rows: [r('find', 'ok'), r('balance'), r('cancel'), r('pay')] }], far: BANK, low: OLD },
      links: [MW, PI, PN, NF, NL], label: 'The app asks the bank for the balance, and no answer comes. A time limit of half a second stops the wait. The plan reads first and cancels later, so the old payment is still there.',
      beats: [
        { hi: 'far', hot: 'pn nf', set: { far: { dim: true } }, note: { far: ['no answer', 'danger'] }, go: [['pn', 'mine'], ['nf', 'mine', 1000]] },
        { hi: 'near', hot: 'pn', set: { near: { rows: [r('find', 'ok'), r('balance', 'bad'), r('cancel'), r('pay')] } }, note: { far: ['stop after 0.5 s', 'sand'] }, go: [['pn', 'poison', 0, 1]] },
        { hi: 'low', hot: '', note: { low: ['still there', 'mint'] } }] },
    { t: 'Keep a good plan', obj: { who: VICTOR, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Check', 'gate', { state: 'open' }], far: ['Saved plan', 'docs'], low: ['Receipt tool', 'tool'] },
      links: [MW, PI, PN, NF, NL], label: 'The app saves the good plan and runs it again with no model. Later, the tool that sends the receipt is removed. The check reads the saved plan again and stops the run.',
      beats: [
        { hi: 'far', hot: 'nf pn', set: { in: { dim: true } }, note: { in: ['no new call', 'mint'] }, go: [['nf', 'msg', 0, 1], ['pn', 'msg', 1000, 1]] },
        { hi: 'low', hot: '', set: { low: { dim: true } }, note: { low: ['removed', 'danger'] } },
        { hi: 'near', hot: 'nf', set: { near: { state: 'closed' } }, note: { near: ['no step runs', 'mint'] }, go: [['nf', 'msg', 0, 1]] }] }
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
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the notes of `near` and `low` over them
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + 44; }
      if (k === (phone ? 'near' : 'far') || phone && k === 'low') y = o.y - TOP[kind];
      var own = A.at && A.at[k] && A.at[k][phone ? 1 : 0];   // a place of its own, from the centre of the object: [wide, phone]
      if (own) { x = o.x + own[0]; y = o.y + own[1]; }
      if (!side) x = Math.max(box[0] + (phone ? 16 : 38) + w, Math.min(box[0] + box[2] - (phone ? 16 : 34) - w, x));   // the same free space left and right
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w09d14', title: 'Check a plan before it runs', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['step', '#b79ce6'], ['plan', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d14"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.096, "beats": [{"t": 0.5, "d": 3.313, "text": "Victor asks his bill app to pay from his new account."}, {"t": 4.563, "d": 4.232, "text": "The model writes a plan, and step 3 cancels his old payment."}, {"t": 9.546, "d": 4.251, "text": "Step 4 has no account number, so the app stops and pays nothing."}], "rule": ["warn", "The trap", "Step 3 has no way back. A gap found at step 4 comes too late."]}, {"dur": 14.761, "beats": [{"t": 0.5, "d": 3.812, "text": "In the plan, each value names the place that it comes from."}, {"t": 5.062, "d": 3.912, "text": "The payment number comes from step 2, and step 2 is in the plan."}, {"t": 9.724, "d": 3.738, "text": "The account number comes from the input, but the input is empty."}], "rule": ["insight", "Key idea", "The references also give the order of the steps. The order in the file does not count."]}, {"dur": 15.638, "beats": [{"t": 0.5, "d": 3.682, "text": "So a check in the code reads the full plan before the first step."}, {"t": 4.932, "d": 4.293, "text": "It looks for a gap, an unknown step, a circle and a high cost."}, {"t": 9.975, "d": 4.363, "text": "It sends all problems in one message, and the model writes a new plan."}], "rule": ["next", "Rule", "If the check finds a problem, no step runs."]}, {"dur": 15.536, "beats": [{"t": 0.5, "d": 3.851, "text": "But in half of the plans, the model invented a name for the account."}, {"t": 5.101, "d": 4.452, "text": "One more rule stops these plans, and the app asks Victor for the number."}, {"t": 10.303, "d": 3.933, "text": "A wrong number can still pass, so Victor says yes before the money moves."}], "rule": ["warn", "The limit", "The check sees that a value has a source. It cannot see that the value is right."]}, {"dur": 15.032, "beats": [{"t": 0.5, "d": 3.037, "text": "Now the plan is good, but the bank gives no answer."}, {"t": 4.287, "d": 3.715, "text": "A time limit stops the wait, and the error names the step."}, {"t": 8.752, "d": 4.98, "text": "The plan reads first and cancels later, so the old payment is still there."}], "rule": ["next", "Rule", "Read first, change later. Give each step its own time limit."]}, {"dur": 14.312, "beats": [{"t": 0.5, "d": 3.672, "text": "The app saves the good plan, and the next run needs no model."}, {"t": 4.922, "d": 3.513, "text": "But later, somebody removes the tool that sends the receipt."}, {"t": 9.185, "d": 3.827, "text": "So the check reads the saved plan again, and it stops the run."}], "rule": ["next", "Rule", "Save a plan after the check. Check it again before each run."]}]} };
  window.LESSON_STAGE = keep;
})();
