/* w11d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d12 · A voice agent loop: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w11d12.tour.json).
   The engine and the places are those of scenes/w12d5.js: the caller -(-V)-> speech (`hub`) -(U)-> model (`in`); speech -(-U)-> your code (`near`) -(-U)-> records (`far`), and your code -(-V)-> payments (`low`).
   Nora calls in steps 1, 2, 5 and 6, Sam in step 3. Step 4 is a flat sequence. The amounts are from labs/w11/voice_heard.jsonl. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 370], hub: [34, 0], who: [146, -56], in: [146, 56], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-112, 85], in: [112, 85], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-100, 4, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var out = function (kind, x, y, o) { return kind === 'vdb' ? { x: x, y: y, a: 32, t: 30 } : kind === 'table' ? G.table(x, y, o.rows, o.cols) : G[kind](x, y, o.k); };
  var draw = function (kind, o) { return kind === 'vdb' ? D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }) : D[kind.charAt(0).toUpperCase() + kind.slice(1)](o); };
  var TOP = { app: 44, person: 54, stopwatch: 40, vdb: 40, receipt: 28, table: 38 };   // how far a note stands over the centre of its object, 34 for the others
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOT = { role: 'bot', face: 'right' };
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var NORA = ['Nora', 'person', { role: 'customer', cut: 'long', hair: '#6E4A35', shirt: '#6484B4', skin: 'light' }], SAM = ['Sam', 'person', { role: 'customer', cut: 'short', hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', beard: true }];
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'end', 'V'];
  var obj = function (who, o) { return Object.assign({ who: who, hub: ['Speech and text', 'mic', { waves: true }], near: ['Your code', 'app'], far: ['Bill records', 'ledger', { rows: 6 }], low: ['Payments', 'vdb'], in: ['Model', 'model'] }, o || {}); }, LINKS = [MW, PI, PN, NF, NL];

  // Step 4 is about the order of the stages in time: a sequence (flat, no floor)
  function waitSeq(b, phone) {
    var Q = { x: phone ? 0 : -20, y: phone ? -194 : -192, w: phone ? 350 : 472, row: phone ? 52 : 43, phaseGap: 26, idp: 'eq', upto: [0, 2, 5][b], hot: [0, 2, 4][b], hiActors: [['nora', 'llm', 'nora'][b]],
      actors: [{ id: 'nora', name: 'Nora', mat: 'orange' }, { id: 'sp', name: 'Speech and text', mat: 'green' }, { id: 'llm', name: 'Model', mat: 'purple' }],
      phases: [{ at: 1, label: '0.8 s of silence' }],
      msgs: [{ from: 'nora', to: 'sp', text: 'how much is due?' }, { from: 'sp', to: 'llm', text: 'her words as text' }, { from: 'llm', to: 'sp', text: 'sentence 1', reply: true },
        { from: 'sp', to: 'nora', text: 'voice: sentence 1', reply: true }, { from: 'llm', to: 'sp', text: 'sentence 2', reply: true }, { from: 'sp', to: 'nora', text: 'voice: sentence 2', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, d) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, { duration: 1000, delay: d || 0 }]); };
    if (b === 0) go(0, 'q', 'req');
    if (b === 1) { go(1, 't', 'msg'); go(2, 's', 'back', 1000); }
    if (b === 2) { go(3, 'v', 'back'); go(4, 's', 'back', 700); go(5, 'w', 'back', 1700); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. Nora asks, and then there are 0.8 seconds of silence. Speech to text gives her words to the model. The model writes sentence 1, and Nora hears it while the model writes sentence 2.' };
  }
  var STEP = [
    { t: 'Speech at the two ends', obj: obj(NORA), links: LINKS, label: 'Nora calls the voice agent. Speech becomes text. The model reads the text and picks a tool. Your code reads the values, checks the records, and only it can pay.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'I want to pay my bill.', go: [['mw', 'req']] },
        { hi: 'hub', hot: 'mw', note: { hub: ['sound to text', 'violet'] }, go: [['mw', 'req']] },
        { hi: 'in', hot: 'pi', note: { in: ['picks a tool', 'sand'] }, go: [['pi', 'msg'], ['pi', 'mine', 1000, 1]] },
        { hi: 'near low', hot: 'pn nf nl', note: { near: ['reads the values', 'mint'] }, go: [['pn', 'msg'], ['nf', 'req', 1000], ['nl', 'back', 2000]] }] },
    { t: 'A clean sentence, a wrong amount', obj: obj(NORA), links: LINKS, label: 'Nora says eighty thirty-three, and the text says 8033 dollars. The record of her bill says 80 dollars and 33 cents. So the code does not pay, and the agent asks again.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'I want to pay eighty thirty-three.', go: [['mw', 'req']] },
        { hi: 'hub near', hot: 'pn', note: { hub: ['text: $8033', 'danger'] }, go: [['pn', 'poison']] },
        { hi: 'far near', hot: 'nf pn mw', note: { far: ['due: $80.33', 'mint'], near: ['too much: ask', 'mint'] }, bot: ['How much do you want to pay?', 'good'], go: [['nf', 'req'], ['nf', 'msg', 1000, 1], ['pn', 'back', 2000, 1], ['mw', 'back', 3000, 1]] }] },
    { t: 'Read it back, wait for a yes', obj: obj(SAM), links: LINKS, label: 'Sam says forty ninety-seven, and the text says 14 dollars and 97 cents. The records do not show the error. The agent reads the amount back, and Sam says no. After the right amount and a clear yes, the code pays.',
      beats: [
        { hi: 'who hub', hot: 'mw', ask: 'I want to pay forty ninety-seven.', note: { hub: ['text: $14.97', 'danger'] }, go: [['mw', 'req']] },
        { hi: 'far', hot: 'pn nf', note: { far: ['due: $40.97', 'sand'], near: ['less: it passes', 'danger'] }, go: [['pn', 'poison'], ['nf', 'poison', 1000]] },
        { hi: 'who', hot: 'mw pn', ask: 'No.', bot: ['Fourteen dollars and ninety-seven cents?', 'bad'], note: { hub: null }, go: [['pn', 'back', 0, 1], ['mw', 'back', 1000, 1], ['mw', 'req', 2000]] },
        { hi: 'who low', hot: 'mw pn nl', ask: 'Yes, that is right.', bot: ['Forty dollars and ninety-seven cents?', 'good'], note: { hub: ['text: $40.97', 'mint'], near: ['a clear yes', 'mint'], low: ['paid: $40.97', 'mint'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nl', 'back', 2000]] }] },
    { t: 'The wait before the voice', seq: waitSeq, beats: [{}, {}, {}] },
    { t: 'When the caller interrupts', obj: obj(NORA), links: LINKS, label: 'Nora interrupts the read-back. The agent stops after 200 milliseconds of her voice. She heard the amount and not the bill number, so an early yes does not pay. After the full read-back, her yes pays.',
      beats: [
        { hi: 'who hub', hot: 'mw', ask: 'No, wait!', bot: ['You want to pay eighty dollars and ...', 'bad'], go: [['mw', 'back', 0, 1], ['mw', 'req', 800]] },
        { hi: 'hub', hot: 'mw', bot: null, note: { hub: ['200 ms: stop', 'sand'] }, go: [['mw', 'req']] },
        { hi: 'near', hot: 'pn', ask: 'Yes.', note: { near: ['bill not heard', 'danger'], low: ['nothing paid', 'mint'] }, go: [['mw', 'req'], ['pn', 'poison', 1000]] },
        { hi: 'who low', hot: 'mw pn nl', ask: 'Yes, that is right.', bot: ['..., on bill four, nine, nine, nine?', 'good'], note: { hub: null, near: ['all heard', 'mint'], low: ['paid: $80.33', 'mint'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nl', 'back', 2000]] }] },
    { t: 'When to use a voice agent', move: { wide: { hub: [46, 0], who: [158, -56], in: [158, 56], near: [-66, -56], far: [-178, -112], low: [-178, 0], ask: [104, -178, 190, "bl"], bot: [90, -122, 190, "none"] } }, obj: obj(NORA, { in: ['A person', 'person', { role: 'engineer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan' }] }), links: LINKS, label: 'Nora asks for the date of her bill, and the agent answers at once. A payment needs both checks and a clear yes. When she does not agree with the bill, a person takes the call.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'When is my bill due?', go: [['mw', 'req']] },
        { hi: 'far hub', hot: 'pn nf mw', bot: ['On the tenth.', 'good'], note: { far: ['only a question', 'mint'] }, go: [['nf', 'msg', 0, 1], ['pn', 'back', 1000, 1], ['mw', 'back', 2000, 1]] },
        { hi: 'near low', hot: 'mw pn nl', ask: 'Pay it, please.', bot: null, note: { far: null, near: ['two checks', 'violet'], low: ['after a clear yes', 'mint'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nl', 'back', 2000]] },
        { hi: 'in', hot: 'mw pi', ask: 'This bill is wrong!', note: { near: null, low: null }, go: [['mw', 'req'], ['pi', 'req', 1000]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']); if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    if (A.seq) return A.seq(b, phone);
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
    IDS.forEach(function (k) { O[k] = out(A.obj[k][1], F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[6] || (hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed'), prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return draw(kind, o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + 44; }
      if (k === (phone ? 'near' : 'far')) y = o.y - (TOP[kind] || 34);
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
  window.LESSON_STAGE = { id: 'w11d12', title: 'A voice agent loop', level: 'Intermediate',
    legend: [['the caller', '#f3b47f'], ['good result', '#9fd28f'], ['text', '#efb041', 1], ['tool call', '#b79ce6'], ['wrong value', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d12"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.192, "beats": [{"t": 0.5, "d": 2.368, "text": "Nora calls the voice agent to pay her bill."}, {"t": 3.618, "d": 2.394, "text": "Speech to text writes her words down."}, {"t": 6.762, "d": 2.412, "text": "The model reads the text, and it picks a tool."}, {"t": 9.924, "d": 3.968, "text": "Your code reads the amount and the bill, and only your code can pay."}], "rule": ["insight", "Key idea", "The tools and the checks see only text."]}, {"dur": 13.211, "beats": [{"t": 0.5, "d": 2.203, "text": "Nora says: eighty thirty-three."}, {"t": 3.453, "d": 4.625, "text": "The sentence looks perfect, but the text says 8,033 dollars."}, {"t": 8.828, "d": 3.083, "text": "Her bill has a smaller amount, so the code asks again."}], "rule": ["warn", "Watch out", "A value that looks good can be 100 times too large."]}, {"dur": 18.947, "beats": [{"t": 0.5, "d": 4.547, "text": "Sam says forty ninety-seven, and the text says $14.97."}, {"t": 5.797, "d": 3.557, "text": "The bill of Sam is higher, so the records do not show the error."}, {"t": 10.104, "d": 3.207, "text": "The agent reads the amount back, and Sam says no."}, {"t": 14.06, "d": 3.587, "text": "Sam gives the amount again, and the code pays only after a clear yes."}], "rule": ["next", "Rule", "A new value needs a new yes."]}, {"dur": 14.63, "beats": [{"t": 0.5, "d": 4.293, "text": "Nora stops, and the agent waits for 0.8 seconds of silence."}, {"t": 5.543, "d": 3.533, "text": "Then it writes her words down, and the model starts to answer."}, {"t": 9.826, "d": 3.505, "text": "The agent speaks the first sentence, while the model writes the next one."}], "rule": ["tip", "Tip", "The caller waits for the first sentence, and not for the last one."]}, {"dur": 18.948, "beats": [{"t": 0.5, "d": 4.06, "text": "The agent reads the bill of Nora back, and she says: no, wait!"}, {"t": 5.31, "d": 3.149, "text": "After 200 milliseconds of her voice, the agent stops."}, {"t": 9.209, "d": 4.237, "text": "She heard the amount, but not the bill number, so an early yes does not pay."}, {"t": 14.196, "d": 3.452, "text": "The agent reads all the values again, and now her yes counts."}], "rule": ["next", "Rule", "A yes belongs to the values that the caller heard."]}, {"dur": 16.544, "beats": [{"t": 0.5, "d": 3.169, "text": "Nora drives home, and she asks for the date of her bill."}, {"t": 4.419, "d": 3.484, "text": "The agent answers at once, because this question changes nothing."}, {"t": 8.653, "d": 3.034, "text": "For a payment, she needs both checks and a clear yes."}, {"t": 12.437, "d": 2.808, "text": "When she does not agree with the bill, a person takes the call."}], "rule": ["next", "Rule", "Start with questions, and add payments later."]}]} };
  window.LESSON_STAGE = keep;
})();
