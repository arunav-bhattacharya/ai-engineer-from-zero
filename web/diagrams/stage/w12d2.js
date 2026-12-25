/* w12d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d2 · Design: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w12d2.tour.json).
   The helper is the hub: Zoe -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`. In step 2 the hub is the
   executor, and it pays into `low`. The places are the same in w12d2 to w12d5. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var coins = function (x, y, o) { return G.coins(x, y, o.stacks); };
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, ledger: G.ledger, docs: G.docs, signpost: G.signpost, coins: coins, vdb: drum };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, ledger: D.Ledger, docs: D.Docs, signpost: D.Signpost, coins: D.Coins, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, ledger: 40, person: 54, form: 34, docs: 32, model: 40, signpost: 34, coins: 46, vdb: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var HAND = ['Handoff', 'person', { role: 'agent', headset: true, cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', skin: 'light' }];
  var BOT = { role: 'bot', face: 'right' };
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], IP = ['pi', 'in', 'hub', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'Workflow first, one agent', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Router', 'signpost'], far: ['Policy docs', 'docs'], low: ['Small agent', 'person', BOT], in: HAND },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'A router sends each message down one of three paths. A rule question goes to the policy docs, a bill question goes to a small agent, and anything else gets a handoff.',
      beats: [
        { hi: 'near', hot: 'mw pn', ask: 'When does AutoPay run?', go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'far', hot: 'pn nf', set: { near: { on: 0 } }, note: { far: ['a fixed workflow', 'mint'] }, go: [['nf', 'req']] },
        { hi: 'low', hot: 'pn nl', ask: 'When is my water bill due?', set: { near: { on: 1 } }, note: { low: ['its own steps', 'violet'] }, go: [['nl', 'req']] },
        { hi: 'in', hot: 'pi', ask: 'Write me a poem.', set: { near: { on: 2 } }, note: { in: ['no model call', 'sand'] }, go: [['pi', 'msg']] }] },
    { t: 'Money rules in code', obj: { who: ZOE, hub: ['Executor', 'app'], near: ['Small agent', 'person', BOT], far: ['Prompt', 'docs'], low: ['Payments', 'vdb'], in: ['Money rules', 'form', { rows: [r('amount'), r('date'), r('owner')] }] },
      move: { phone: { hub: [0, -13], who: [-126, 50], in: [126, 50], near: [-112, -69], low: [112, -69], far: [0, -125] } }, at: { low: [null, [0, -36]] },
      links: [['mw', 'who', 'hub', 'end'], IP, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'hub', 'low', 'end', 'U', 'V']], label: 'A small agent reads a prompt and proposes a payment. The executor checks the amount, the date and the owner in code. Zoe says yes, and then the executor pays one time.',
      beats: [
        { hi: 'near far', hot: 'nf pn', note: { far: ['at most $10,000', 'sand'] }, go: [['nf', 'msg'], ['pn', 'req', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['can be ignored', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'hub in', hot: 'pi pn', set: { in: { rows: [r('amount', 'ok'), r('date', 'ok'), r('owner', 'ok')] } }, note: { in: ['checked in code', 'mint'] }, go: [['pi', 'msg']] },
        { hi: 'who low', hot: 'mw nl', note: { who: ['says yes', 'mint'], low: ['paid one time', 'mint'] }, go: [['mw', 'back'], ['nl', 'back', 1000]] }] },
    { t: 'One layer at a time', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Chat model', 'model'], far: ['Policy docs', 'docs'], low: ['Payments', 'vdb'], in: ['Traces', 'ledger', { rows: 5 }] }, from: { low: 3 },
      links: [MW, PI, PN, NF, ['nl', 'near', 'low', 'end', 'V']], label: 'Zoe builds a helper. She starts with a chat model that reads the policy docs. Traces run from the first day. The payments come in last.',
      beats: [
        { hi: 'who hub', hot: 'mw', note: { hub: ['all parts at once', 'sand'] }, go: [['mw', 'msg']] },
        { hi: 'hub', hot: 'mw', note: { hub: ['which part broke?', 'danger'] }, go: [['mw', 'poison', 0, 1]] },
        { hi: 'near far', hot: 'pn nf', note: { hub: null, far: ['the first layer', 'mint'] }, go: [['nf', 'msg', 0, 1], ['pn', 'back', 1000, 1]] },
        { hi: 'low in', hot: 'pi', note: { low: ['comes last', 'danger'], in: ['from the start', 'mint'] }, go: [['pi', 'mine']] }] },
    { t: 'Write each choice down', obj: { who: ZOE, hub: ['Design check', 'app'], near: ['DESIGN.md', 'docs'], far: ['Record 1', 'form', { rows: [r('why'), r('good'), r('bad')] }], low: ['Record 2', 'form', { rows: [r('why'), r('good'), r('bad')] }], in: ['Checklist', 'form', { rows: [r('goal'), r('limits'), r('cost')] }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'Zoe writes one design page and a short record for each big choice. A changed choice gets a new record, and the old one stays. A script checks that no section is empty.',
      beats: [
        { hi: 'who near', hot: 'mw', note: { near: ['why, what, how', 'violet'] }, go: [['mw', 'msg']] },
        { hi: 'far low', hot: 'nf nl', note: { far: ['workflow first', 'violet'], low: ['model: Haiku', 'violet'] }, go: [['nf', 'msg'], ['nl', 'msg']] },
        { hi: 'low', hot: 'nl', note: { low: ['now: record 5', 'sand'] } },
        { hi: 'hub in', hot: 'pn pi', set: { in: { rows: [r('goal', 'ok'), r('limits', 'ok'), r('cost', 'ok')] } }, note: { in: ['nothing is empty', 'mint'] }, go: [['pn', 'msg'], ['pi', 'back', 1000]] }] },
    { t: 'Price it before you build', obj: { who: ZOE, hub: ['budget.py', 'app'], near: ['Chat models', 'model'], far: ['Sonnet 5.5', 'coins', { stacks: [9, 10] }], low: ['Haiku 5.5', 'coins', { stacks: [1] }], in: ['README', 'form', { rows: [{}, {}, { short: true }] }] },
      links: [MW, PI, PN, NF, NL], label: 'A small script prices one turn on each model. Haiku 5.5 costs one coin, and Sonnet 5.5 costs two high stacks. The cost of one eval run goes into the README.',
      beats: [
        { hi: 'who hub', hot: 'mw pn', note: { hub: ['the price of a turn', 'violet'] }, go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'low', hot: 'nl', note: { low: ['about $0.001', 'mint'] }, go: [['nl', 'back', 0, 1]] },
        { hi: 'far', hot: 'nf', note: { far: ['about 20 times', 'danger'] }, go: [['nf', 'poison', 0, 1]] },
        { hi: 'in', hot: 'pi', set: { in: { rows: [r('eval run'), r('$0.12', 'ok')] } }, note: { hub: null, in: ['one eval run: $0.12', 'mint'] }, go: [['pi', 'back']] }] },
    { t: 'How much design do you need?', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Small agent', 'person', BOT], far: ['Bills', 'docs'], low: ['Payments', 'vdb'], in: ['DESIGN.md', 'form', { rows: [{}, {}, {}] }] },
      links: [MW, PI, PN, NF, ['nl', 'near', 'low', 'end', 'V']], label: 'An app that only answers needs half a page. If it reads bills, the page names the tools that can only read. If it can pay, each rule gets a file name, and a person approves.',
      beats: [
        { hi: 'hub in', hot: 'pi', set: { in: { rows: [r('goal', 'ok'), {}, {}] } }, note: { in: ['half a page', 'mint'] }, go: [['pi', 'msg']] },
        { hi: 'near far', hot: 'pn nf', set: { in: { rows: [r('goal', 'ok'), r('tools', 'ok'), {}] } }, note: { far: ['read only', 'violet'], in: null }, go: [['nf', 'back']] },
        { hi: 'low in', hot: 'nl pi', set: { in: { rows: [r('goal', 'ok'), r('tools', 'ok'), r('rules', 'ok')] } }, note: { low: ['a person says yes', 'mint'] }, go: [['nl', 'mine']] }] }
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
  window.LESSON_STAGE = { id: 'w12d2', title: 'Design', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['trace', '#b79ce6'], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.338, "beats": [{"t": 0.5, "d": 5.331, "text": "Zoe types a question into her bill-pay helper, and a cheap router picks one of three paths."}, {"t": 6.581, "d": 4.678, "text": "A question about a rule always takes the same steps, so it needs no agent."}, {"t": 12.009, "d": 4.616, "text": "A question about a bill depends on what the tools return: a small agent takes it."}, {"t": 17.375, "d": 3.663, "text": "Anything else gets a polite handoff, with no other model call."}], "rule": ["insight", "Key idea", "If you can map the decision tree, use a workflow."]}, {"dur": 20.335, "beats": [{"t": 0.5, "d": 4.58, "text": "The agent proposes a payment, and the limit of $10,000 stands in a prompt."}, {"t": 5.83, "d": 3.869, "text": "But a prompt is only a request, and the model can ignore it."}, {"t": 10.449, "d": 4.041, "text": "So the executor checks the amount, the date and the owner in code."}, {"t": 15.24, "d": 3.795, "text": "Zoe says yes, and only then the executor pays, one time."}], "rule": ["warn", "The trap", "A prompt is a request. The model can ignore it."]}, {"dur": 18.159, "beats": [{"t": 0.5, "d": 2.677, "text": "Zoe wants every part of the helper on the first day."}, {"t": 3.927, "d": 3.39, "text": "But then a run fails, and nobody can say which part broke it."}, {"t": 8.067, "d": 3.564, "text": "So she starts small: a chat model that reads the policy docs."}, {"t": 12.38, "d": 4.479, "text": "Traces start at once, but payments come last, because a mistake there costs money."}], "rule": ["next", "Rule", "Add one layer at a time. Add the write action last."]}, {"dur": 19.749, "beats": [{"t": 0.5, "d": 4.739, "text": "Zoe writes one page: why she builds the helper, what it does and how."}, {"t": 5.989, "d": 4.131, "text": "Each big choice gets a short record, and it lists the bad side too."}, {"t": 10.87, "d": 4.44, "text": "When she changes the model, the old record stays, and a new one replaces it."}, {"t": 16.061, "d": 2.388, "text": "A small script checks that no section is empty."}], "rule": ["tip", "Rule", "Replace an old record with a new one. Never delete it."]}, {"dur": 23.697, "beats": [{"t": 0.5, "d": 3.748, "text": "Before Zoe builds, a small script prices one turn on each model."}, {"t": 4.998, "d": 4.292, "text": "On Haiku 5.5, a turn costs about a tenth of a cent."}, {"t": 10.04, "d": 5.748, "text": "On Sonnet 5.5, the same turn costs about twenty times as much."}, {"t": 16.538, "d": 5.859, "text": "One eval run on Haiku costs $0.12, and that number goes into her README."}], "rule": ["tip", "Tip", "Put the cost of one eval run in your README."]}, {"dur": 17.463, "beats": [{"t": 0.5, "d": 5.554, "text": "An app that only answers needs half a page: a goal, a workflow and a price."}, {"t": 6.804, "d": 4.581, "text": "When it reads the bills of a user, the page also says which tools can only read."}, {"t": 12.135, "d": 4.029, "text": "When it can pay, each rule gets a file name, and a person approves."}], "rule": ["tip", "Rule", "The larger the risk, the more you write down."]}]} };
  window.LESSON_STAGE = keep;
})();
