/* w12d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d4 · Core I: RAG with citations: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w12d4.tour.json).
   The places are the same in w12d2 to w12d5: Zoe -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`.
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
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, docs: G.docs, signpost: G.signpost, vdb: drum, gate: G.gate, funnel: G.funnel };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, docs: D.Docs, signpost: D.Signpost, gate: D.Gate, funnel: D.Funnel, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, ledger: 40, person: 54, form: 34, docs: 32, model: 40, signpost: 34, gate: 34, funnel: 34, vdb: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'Cite or refuse', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Search', 'vdb'], far: ['Policy docs', 'docs'], low: ['Staff docs', 'docs'], in: ['Chat model', 'model'] },
      links: [MW, ['pi', 'hub', 'in', 'both'], PN, NF, ['nl', 'near', 'low', 'none', 'V', '', 'cut']], label: 'Zoe asks about the late fee. The search finds four chunks in the policy docs, and it cannot read the staff docs. A gate checks the best score. The model answers and names its chunk.',
      beats: [
        { hi: 'who hub', hot: 'mw', ask: 'How much is the late fee?', go: [['mw', 'req']] },
        { hi: 'far', hot: 'pn nf', note: { far: ['4 chunks', 'violet'], low: ['not for customers', 'sand'] }, go: [['pn', 'req'], ['nf', 'msg', 1000, 1]] },
        { hi: 'near', hot: 'pn', note: { near: ['gate 1: close enough', 'mint'] }, go: [['pn', 'msg', 0, 1]] },
        { hi: 'in', hot: 'pi mw', bot: ['The late fee is $30. [late-fees.md#1]', 'good'], go: [['pi', 'msg'], ['pi', 'back', 1000, 1], ['mw', 'back', 2000, 1]] }] },
    { t: 'One feature for each request', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Claude', 'model'], far: ['Citations', 'docs'], low: ['JSON shape', 'form', { rows: [{}, {}, { short: true }] }], in: ['Record 3', 'form', { rows: [{}, {}, {}] }] },
      links: [MW, PI, PN, NF, NL], label: 'Claude can quote its sources or answer in a JSON shape. Both in one request give an error. Zoe lets the model write chunk ids, and her code checks them. She writes the choice in a record.',
      beats: [
        { hi: 'far low', hot: 'nf nl', note: { far: ['quoted sources', 'violet'], low: ['fixed shape', 'violet'] }, go: [['nf', 'msg', 0, 1], ['nl', 'msg', 0, 1]] },
        { hi: 'near', hot: 'pn nf nl', note: { near: ['both: error 400', 'danger'] }, go: [['pn', 'req'], ['pn', 'poison', 1100, 1]] },
        { hi: 'hub', hot: 'pn', note: { near: ['writes chunk ids', 'mint'], hub: ['checks the ids', 'mint'] }, go: [['pn', 'back', 0, 1]] },
        { hi: 'in', hot: 'mw pi', set: { in: { rows: [r('choice'), r('why'), r('cost')] } }, note: { hub: null, in: ['with its cost', 'sand'] }, go: [['mw', 'req'], ['pi', 'msg', 1000]] }] },
    { t: 'Check each source in code', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Gate 2', 'gate', { state: 'closed' }], far: ['Chat model', 'model'], low: ['Found chunks', 'form', { rows: [r('0'), r('1'), r('2'), r('3')] }], in: ['Log', 'ledger', { rows: 4 }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'The model names chunk nine as its source. The search found the chunks zero to three. A gate in code compares the two lists and stops the answer. Zoe reads that the helper does not know.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['cites chunk 9', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'low', hot: 'nl', note: { low: ['0 to 3', 'violet'] }, go: [['nl', 'msg']] },
        { hi: 'near', hot: 'nf nl', note: { near: ['9 is unknown', 'danger'] }, go: [['nf', 'poison'], ['nl', 'msg']] },
        { hi: 'who in', hot: 'mw pi', set: { in: { rows: 5 } }, note: { in: ['unknown id: 9', 'violet'] }, bot: ["I don't know based on the Acme BillPay docs.", 'bot'], go: [['mw', 'back', 0, 1], ['pi', 'mine']] }] },
    { t: 'Measure the search first', obj: { who: ZOE, hub: ['Search test', 'app'], near: ['Search', 'vdb'], far: ['Policy docs', 'docs'], low: ['Better page', 'docs'], in: ['Questions', 'form', { rows: [{}, {}, {}, {}] }] }, from: { low: 3 },
      links: [MW, ['pi', 'in', 'hub', 'end'], PN, NF, NL], label: 'A test sends questions to the search alone, with no chat model. One question needs two chunks, and one comes back, so the recall is 50 percent. Then Zoe repairs the help page, and she sends the same questions again.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['right chunk missed', 'danger'] }, go: [['nf', 'poison', 0, 1]] },
        { hi: 'in hub', hot: 'mw pi pn', set: { in: { rows: [r('fee'), r('refund'), r('card'), r('limit')] } }, note: { in: ['no chat model', 'mint'] }, go: [['pi', 'req'], ['pn', 'req', 1000]] },
        { hi: 'near', hot: 'pn nf', note: { far: ['1 of 2 chunks', 'sand'], near: ['recall: 50%', 'sand'] }, go: [['nf', 'msg', 0, 1], ['pn', 'msg', 1000, 1]] },
        { hi: 'low', hot: 'nl', note: { low: ['a repair', 'mint'] }, go: [['nl', 'msg']] }] },
    { t: 'One line to wire it in', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Router', 'signpost', { on: 0 }], far: ['Policy stub', 'app', { mat: 'slab' }], low: ['Account stub', 'app', { mat: 'slab' }], in: ['Traces', 'ledger', { rows: 4 }] },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'The router sends policy questions to a stub. Zoe changes one line, and the policy path takes the place of the stub. The trace line holds the chunks, the sources and a note.',
      beats: [
        { hi: 'far', hot: 'pn nf', note: { far: ['a fixed answer', 'sand'] }, go: [['pn', 'req'], ['nf', 'req', 1000]] },
        { hi: 'who far', hot: 'mw pn nf', set: { far: { mat: 'green', name: 'Policy path' } }, note: { far: ['a cited answer', 'mint'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'req', 2000]] },
        { hi: 'in', hot: 'pi', set: { in: { rows: 6 } }, note: { in: ['chunks, a note', 'violet'] }, go: [['pi', 'mine']] },
        { hi: 'in who', hot: 'mw pi', note: { in: ['why it refused', 'mint'] }, go: [['pi', 'mine', 0, 1], ['mw', 'mine', 1000, 1]] }] }
  ];
  STEP = [0, 4, 1, 2, 3].map(function (i) { return STEP[i]; });      // the order of the page: connect the bot first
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
      if (kind === 'signpost') o.arms = ['-U', phone ? 'V' : '-V', phone ? 'U' : 'V'].map(function (d, i) { return { dir: d, on: o.on === i }; });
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
  window.LESSON_STAGE = { id: 'w12d4', title: 'Add RAG', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['trace', '#b79ce6'], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.581, "beats": [{"t": 0.5, "d": 3.119, "text": "Zoe asks her helper how much the late fee is."}, {"t": 4.369, "d": 3.251, "text": "The search finds four chunks, and it keeps the staff docs out."}, {"t": 8.37, "d": 4.074, "text": "The first gate looks at the best score: one chunk must be close enough."}, {"t": 13.194, "d": 3.087, "text": "Then the model answers, and it names the chunk that it used."}], "rule": ["insight", "Key idea", "Cite the chunks, or refuse."]}, {"dur": 18.51, "beats": [{"t": 0.5, "d": 2.959, "text": "The router still sends each policy question to the stub."}, {"t": 4.209, "d": 3.88, "text": "Zoe changes one line, and now the real policy path answers."}, {"t": 8.839, "d": 3.825, "text": "The trace line holds the chunks that came back, the sources and a note."}, {"t": 13.414, "d": 3.796, "text": "If the helper refuses, the note tells Zoe which part to repair."}], "rule": ["next", "Rule", "Keep one seam: the same text and meta come out, whatever runs inside."]}, {"dur": 21.645, "beats": [{"t": 0.5, "d": 5.051, "text": "Claude can quote its sources, and it can also answer in a fixed JSON shape."}, {"t": 6.301, "d": 3.002, "text": "But a request that asks for both gets an error."}, {"t": 10.054, "d": 5.376, "text": "So Zoe takes another way: the model writes chunk ids, and code checks them."}, {"t": 16.18, "d": 4.165, "text": "This works on each model, and she writes the choice down with its cost."}], "rule": ["warn", "The trap", "Citations and structured outputs in one request return a 400 error."]}, {"dur": 18.499, "beats": [{"t": 0.5, "d": 3.907, "text": "Now the model names chunk nine of the late fees as its source."}, {"t": 5.157, "d": 3.136, "text": "But the search found only the chunks zero to three."}, {"t": 9.042, "d": 4.447, "text": "The second gate compares the two lists in code, and it stops the answer."}, {"t": 14.239, "d": 2.96, "text": "Zoe gets an honest reply, and the log keeps the reason."}], "rule": ["warn", "Rule", "A schema checks shape. Only your code knows what it retrieved."]}, {"dur": 20.242, "beats": [{"t": 0.5, "d": 3.46, "text": "If the search misses the right chunk, no prompt can save the answer."}, {"t": 4.71, "d": 4.651, "text": "So Zoe tests the search alone, with questions and their right chunks."}, {"t": 10.111, "d": 4.471, "text": "One question needs two chunks, and one comes back: the recall is 50%."}, {"t": 15.332, "d": 3.61, "text": "Then she repairs the help page, and she sends the same questions again."}], "rule": ["tip", "Tip", "Measure retrieval before you judge answers."]}]} };
  window.LESSON_STAGE = keep;
})();
