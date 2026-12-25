/* w12d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d3 · Walking skeleton: the stage is the map of the page. Four steps, with the names and the order of the four parts (content/w12d3.tour.json).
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
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, signpost: G.signpost, vdb: drum, gate: G.gate, card: G.card };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, signpost: D.Signpost, gate: D.Gate, card: D.Card, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, ledger: 40, person: 54, form: 34, model: 40, signpost: 34, gate: 34, card: 34, vdb: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var HAND = ['Handoff', 'person', { role: 'agent', headset: true, cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'end', 'V'], NL = ['nl', 'near', 'low', 'end', 'V'];
  var rules = function (m) { return [r('amount', m), r('date', m), r('owner')]; };
  var STEP = [
    { t: 'A thin slice first', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Router', 'signpost'], far: ['Policy stub', 'app', { mat: 'slab' }], low: ['Account stub', 'app', { mat: 'slab' }], in: ['Traces', 'ledger', { rows: 4 }] },
      links: [MW, PI, PN, NF, NL], label: 'Zoe sends one message through the helper. The router picks the policy stub, the stub gives a fixed answer, and the code writes one trace line. Later, a real part takes the place of the stub.',
      beats: [
        { hi: 'who hub', hot: 'mw', ask: 'When does AutoPay run?', go: [['mw', 'req']] },
        { hi: 'near far', hot: 'pn nf', set: { near: { on: 0 } }, note: { far: ['a fixed answer', 'sand'] }, go: [['pn', 'req'], ['nf', 'req', 1000]] },
        { hi: 'in', hot: 'pi', set: { in: { rows: 5 } }, note: { in: ['one line a turn', 'violet'] }, go: [['pi', 'mine']] },
        { hi: 'far', hot: 'mw pn nf', set: { far: { mat: 'green', name: 'RAG bot' } }, note: { far: ['a real part', 'mint'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'req', 2000]] }] },
    { t: 'The same fake data', obj: { who: ZOE, hub: ['fakedata.py', 'app'], near: ['Fake data', 'vdb'], far: ['Test', 'form', { rows: [r('1004'), r('u-101')] }], low: ['Cards', 'card'], in: ['Settings', 'form', { rows: [{}, {}] }] },
      links: [MW, ['pi', 'in', 'hub', 'end'], ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'both', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'A script of Zoe builds the fake data, and a test reads it. Without a seed, the data changes and the test fails. With a seed and a pinned version, the test passes each time. The cards keep only four digits.',
      beats: [
        { hi: 'far', hot: 'nf', set: { far: { rows: [r('1004', 'ok'), r('u-101', 'ok')] } }, note: { far: ['the test passes', 'mint'] }, go: [['nf', 'req'], ['nf', 'back', 1000, 1]] },
        { hi: 'near far', hot: 'mw pn nf', set: { far: { rows: [r('1004', 'ok'), r('u-101', 'bad')] } }, note: { far: ['the test fails', 'danger'], near: ['new owners', 'danger'] }, go: [['mw', 'req'], ['pn', 'msg', 1000], ['nf', 'poison', 2000, 1]] },
        { hi: 'in', hot: 'pi pn nf', set: { far: { rows: [r('1004', 'ok'), r('u-101', 'ok')] }, in: { rows: [r('seed', 'ok'), r('version', 'ok')] } }, note: { in: ['a seed and a pin', 'violet'], near: ['always the same', 'mint'], far: ['passes each time', 'mint'] }, go: [['pi', 'msg'], ['pn', 'msg', 1000], ['nf', 'back', 2000, 1]] },
        { hi: 'low', hot: 'nl', note: { low: ['only 4 digits', 'mint'] }, go: [['nl', 'msg']] }] },
    { t: 'A router that fails safe', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Router', 'signpost'], far: ['Policy path', 'app', { mat: 'green' }], low: ['Account path', 'app', { mat: 'purple' }], in: HAND },
      links: [MW, PI, PN, NF, NL], label: 'The router gives two labels for one message, so the code takes the path to a polite handoff. A clear label in capitals still goes to its own path.',
      beats: [
        { hi: 'near', hot: 'pn', note: { near: ['policy or account?', 'danger'] }, go: [['pn', 'poison', 0, 1]] },
        { hi: 'low', hot: 'nl', note: { low: ['wrong action?', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'in', hot: 'pi', set: { near: { on: 2 } }, note: { low: null, near: ['two labels: other', 'sand'], in: ['no action', 'mint'] }, go: [['pi', 'msg']] },
        { hi: 'near low', hot: 'pn nl', set: { near: { on: 1 } }, note: { in: null, near: ['ACCOUNT is clear', 'mint'], low: ['runs', 'mint'] }, go: [['pn', 'back', 0, 1], ['nl', 'req', 1000]] }] },
    { t: 'Shape is not a rule', obj: { who: ZOE, hub: ['Code', 'app'], near: ['Request', 'form', { title: 'pay', rows: [r('$20,000'), r('2020')] }], far: ['Chat model', 'model'], low: ['Strict schema', 'gate', { state: 'closed' }], in: ['Rules', 'form', { rows: rules() }] },
      links: [MW, ['pi', 'in', 'hub', 'end'], ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'both', 'V']], label: 'A chat model asks for a payment of 20,000 dollars on a date in the past. The strict schema accepts it, because the amount is a number. The code of Zoe checks its rules and stops it.',
      beats: [
        { hi: 'far near', hot: 'nf', note: { near: ['$20,000, in 2020', 'sand'] }, go: [['nf', 'req']] },
        { hi: 'low', hot: 'nl', set: { low: { state: 'open' } }, note: { low: ['a number: yes', 'mint'] }, go: [['nl', 'req'], ['nl', 'back', 1000, 1]] },
        { hi: 'low', hot: 'nl', note: { low: ['has no limit', 'danger'] } },
        { hi: 'hub in', hot: 'pn pi', set: { in: { rows: rules('bad') } }, note: { in: ['two rules say no', 'danger'], near: ['stopped', 'danger'] }, go: [['pn', 'req'], ['pi', 'poison', 1000]] }] }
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
  window.LESSON_STAGE = { id: 'w12d3', title: 'Build the core', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['trace', '#b79ce6'], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.301, "beats": [{"t": 0.5, "d": 4.163, "text": "Zoe sends one message through the whole helper: when does AutoPay run?"}, {"t": 5.413, "d": 3.323, "text": "The router puts a label on it, and a stub gives a fixed answer."}, {"t": 9.485, "d": 4.146, "text": "Then the code writes one trace line, and it masks each card number."}, {"t": 14.381, "d": 3.62, "text": "Now Zoe can replace one stub at a time, and the helper keeps running."}], "rule": ["next", "Rule", "Make it run from end to end first."]}, {"dur": 20.188, "beats": [{"t": 0.5, "d": 4.409, "text": "A test says that bill 1004 belongs to user 101."}, {"t": 5.659, "d": 4.465, "text": "Zoe builds the data again, the bill gets another owner, and the test fails."}, {"t": 10.874, "d": 3.575, "text": "So she sets a seed, and she pins the version of the Faker library."}, {"t": 15.199, "d": 3.689, "text": "The cards keep only four digits, so a full number can never leak."}], "rule": ["tip", "Tip", "Pin the version as well as the seed."]}, {"dur": 19.874, "beats": [{"t": 0.5, "d": 3.673, "text": "The router replies: this is about policy, or maybe account."}, {"t": 4.923, "d": 3.289, "text": "If the code guesses now, it can start the wrong action."}, {"t": 8.963, "d": 4.473, "text": "So an unclear label goes to a polite handoff, and nothing else happens."}, {"t": 14.186, "d": 4.388, "text": "A label in capitals is clear, because the code does not look at the case."}], "rule": ["next", "Rule", "When the label is unclear, take the path that does nothing."]}, {"dur": 19.493, "beats": [{"t": 0.5, "d": 4.746, "text": "The model asks for a payment of $20,000, on a date in the past."}, {"t": 5.996, "d": 3.934, "text": "A strict schema sees a number for the amount, and it says yes."}, {"t": 10.68, "d": 3.316, "text": "But the schema cannot say how large that number can be."}, {"t": 14.747, "d": 3.447, "text": "The code of Zoe knows the limit and the date, so it stops the payment."}], "rule": ["warn", "The trap", "A schema checks shape. Code checks rules."]}]} };
  window.LESSON_STAGE = keep;
})();
