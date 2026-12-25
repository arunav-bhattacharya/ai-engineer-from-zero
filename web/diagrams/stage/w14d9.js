/* w14d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d9 · Design case practice: five designs and one talk: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w14d9.tour.json).
   Zoe -(U)-> hub, and `who` -(-V)-> hub. The hub is her design; behind it stand `near`, `far` and `low`.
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
  var OUT = { person: G.person, form: G.form, app: G.app, docs: G.docs, stopwatch: G.stopwatch, gauge: G.gauge, model: G.model, signpost: G.signpost, mic: G.mic, shelf: G.shelf, container: G.container, coins: function (x, y, o) { return G.coins(x, y, o.stacks); }, server: function (x, y, o) { return G.server(x, y, o.a, o.units); }, vectors: G.vdb };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, docs: D.Docs, stopwatch: D.Stopwatch, gauge: D.Gauge, model: D.Model, signpost: D.Signpost, mic: D.Mic, shelf: D.Shelf, container: D.Container, coins: D.Coins, server: D.Server, vectors: D.VectorDB };
  var TOP = { person: 54, form: 34, app: 44, docs: 34, stopwatch: 40, gauge: 40, model: 34, signpost: 30, mic: 40, shelf: 40, container: 34, coins: 50, server: 50, vectors: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d10
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var CUST = { role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7F9158', skin: 'light', hold: 'phone' };
  var MAN = { role: 'person', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: 'medium' };
  var five = function (a, b) { return [r('assume', a), r('flow', a), r('tests', a), r('failures', a), r('cost', b)]; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'Twenty minutes for one design', obj: { who: BOSS, hub: ['Her design', 'form', { rows: [{}, {}, {}] }], near: ['The clock', 'stopwatch', { value: .05 }], far: ['Five cases', 'docs'], low: ['Earlier lessons', 'shelf'], in: ZOE },
      move: { phone: { ask: [-98, 8, 104, 'bl'] } },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'The interviewer asks Zoe for a design in 20 minutes. She draws the flow, and the time ends before tests and cost. She practices with five cases on the same clock, and two of them can come from earlier lessons.',
      beats: [
        { hi: 'who in', hot: 'mw pi', ask: 'Design a code review bot.', go: [['mw', 'req'], ['pi', 'req', 1000, 1]] },
        { hi: 'hub near', hot: 'pn', set: { near: { value: .99 }, hub: { rows: [r('flow', 'ok'), r('tests', 'bad'), r('cost', 'bad')] } }, note: { hub: ['no tests, no cost', 'danger'], near: ['time is up', 'danger'] }, go: [['pn', 'poison']] },
        { hi: 'far near', hot: 'nf', set: { near: { value: .05 }, hub: { rows: [{}, {}, {}] } }, note: { hub: null, near: ['20 minutes each', 'sand'] }, go: [['nf', 'req']] },
        { hi: 'low', hot: 'nl', note: { low: ['2 credits', 'mint'] }, go: [['nl', 'back']] }] },
    { t: 'Five parts, each scored', obj: { who: BOSS, hub: ['Her design', 'form', { rows: five() }], near: ['The checker', 'gauge', { value: .5 }], far: ['The case', 'docs'], low: ['Cost', 'coins', { stacks: [2, 4] }], in: ZOE },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'V']], label: 'The design of Zoe has five parts: assumptions, flow, tests, failures and cost. The checker gives up to two points for each. This design has eight points but no cost, so it fails.',
      beats: [
        { hi: 'hub in', hot: 'pi', go: [['pi', 'msg']] },
        { hi: 'near far', hot: 'pn nf', set: { near: { value: .3 } }, note: { near: ['pass at 7', 'sand'] }, go: [['pn', 'msg'], ['nf', 'msg']] },
        { hi: 'low hub', hot: '', set: { hub: { rows: five('ok', 'bad') } }, note: { near: ['8 of 10', 'sand'], low: ['0 points', 'danger'] } },
        { hi: 'near', hot: 'pn', set: { near: { value: .95 } }, note: { near: ['8, but it fails', 'danger'] }, go: [['pn', 'poison']] }] },
    { t: 'Split model and code', obj: { who: ['Reviewer', 'person', MAN], hub: ['Her design', 'form', { rows: five('ok', 'ok') }], near: ['The split', 'signpost', { arms: [{ dir: '-U' }, { dir: '-V' }] }], far: ['The model', 'model'], low: ['Code', 'app'], in: ZOE }, at: { who: [[0, -58], [0, -58]] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'The design splits the work. The model does the language and drafts the review comments. Code does the exact part and runs the tests. A person approves each comment.',
      beats: [
        { hi: 'in near', hot: 'pi pn', go: [['pi', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'far', hot: 'nf', set: { near: { arms: [{ dir: '-U', on: true }, { dir: '-V' }] } }, note: { far: ['drafts comments', 'violet'] }, go: [['nf', 'req']] },
        { hi: 'low', hot: 'nl', set: { near: { arms: [{ dir: '-U' }, { dir: '-V', on: true }] } }, note: { low: ['runs the tests', 'mint'] }, go: [['nl', 'req']] },
        { hi: 'who', hot: 'mw', note: { who: ['approves', 'mint'] }, go: [['mw', 'back']] }] },
    { t: 'Ten minutes out loud', obj: { who: BOSS, hub: ['Her talk', 'mic', { waves: true }], near: ['The clock', 'stopwatch', { value: 0 }], far: ['The flow', 'server', { units: 2, a: 28 }], low: ['Tests, cost', 'form', { rows: [r('tests'), r('cost'), r('next')] }], in: ZOE },
      links: [['mw', 'hub', 'who', 'end'], ['pi', 'in', 'hub', 'end'], ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'Zoe gives a talk of ten minutes to the interviewer. Two minutes go to the problem, five to the flow and one failure, and three to the tests, the cost and the next step.',
      beats: [
        { hi: 'in who', hot: 'pi mw', go: [['pi', 'msg'], ['mw', 'msg', 1000]] },
        { hi: 'near hub', hot: 'pn', set: { near: { value: .2 } }, note: { near: ['2: the problem', 'sand'] }, go: [['pn', 'msg']] },
        { hi: 'far near', hot: 'nf', set: { near: { value: .7 } }, note: { near: null, far: ['5 minutes', 'violet'] }, go: [['nf', 'msg']] },
        { hi: 'low near', hot: 'nl', set: { near: { value: .99 }, low: { rows: [r('tests', 'ok'), r('cost', 'ok'), r('next', 'ok')] } }, note: { low: ['3 minutes', 'mint'] }, go: [['nl', 'back']] }] },
    { t: 'Size before boxes', obj: { who: ['A user', 'person', CUST], hub: ['Search box', 'app'], near: ['Vectors', 'vectors'], far: ['Documents', 'docs'], low: ['Memory', 'server', { units: 3, a: 28 }], in: ZOE }, at: { who: [[0, -58], [0, -58]] },
      links: [MW, PI, PN, ['nf', 'far', 'near', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'A search box for 10 million documents. They make 30 million vectors, which need 92 gigabytes, or 3 with one bit for each number. The filter runs in the database, so a user sees only their own documents.',
      beats: [
        { hi: 'far hub', hot: 'nf', note: { far: ['10 million', 'violet'] } },
        { hi: 'near', hot: 'nf', note: { near: ['30 million', 'violet'] }, go: [['nf', 'heavy']] },
        { hi: 'low in', hot: 'nl', note: { low: ['92 GB or 3 GB', 'sand'] }, go: [['nl', 'heavy']] },
        { hi: 'near who', hot: 'pn mw', note: { near: ['filter inside', 'mint'], who: ['only their own', 'mint'] }, go: [['pn', 'back', 0, 1], ['mw', 'back', 1000, 1]] }] },
    { t: 'Checks before the agent', obj: { who: ['Researcher', 'person', MAN], hub: ['The checks', 'form', { rows: [{}, {}, {}] }], near: ['The agent', 'person', { role: 'bot' }], far: ['Small run', 'container'], low: ['The paper', 'docs'], in: ZOE }, at: { who: [[0, -58], [0, -58]] },
      links: [['mw', 'who', 'hub', 'end'], ['pi', 'in', 'hub', 'end'], ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'An agent reads a paper and writes code. Before that, a researcher approves a list of checks. The agent can read the checks and cannot change them. A small run in a closed box comes first, and only a good one starts the full run.',
      beats: [
        { hi: 'low near', hot: 'nl', go: [['nl', 'msg']] },
        { hi: 'who hub', hot: 'mw', set: { hub: { rows: [r('yes/no', 'ok'), r('yes/no', 'ok'), r('yes/no', 'ok')] } }, note: { who: ['approves', 'mint'] }, go: [['mw', 'back']] },
        { hi: 'hub near', hot: 'pn', note: { hub: ['locked', 'sand'] }, go: [['pn', 'msg']] },
        { hi: 'far', hot: 'nf', note: { far: ['then the full run', 'violet'] }, go: [['nf', 'req']] }] }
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
  window.LESSON_STAGE = { id: 'w14d9', title: "Design case practice: five designs and one talk", level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good', '#9fd28f'], ['data', '#efb041', 1], ['fails', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.186, "beats": [{"t": 0.5, "d": 3.553, "text": "The interviewer gives Zoe a prompt and 20 minutes for a design."}, {"t": 4.803, "d": 4.369, "text": "She draws boxes and arrows, and the time ends before she mentions a test."}, {"t": 9.922, "d": 3.734, "text": "So she practices with five small cases, each on the same clock."}, {"t": 14.406, "d": 3.48, "text": "Two cases can come from earlier lessons, and each of them counts once."}], "rule": ["warn", "The trap", "Boxes and arrows use up the time before tests and cost."]}, {"dur": 18.312, "beats": [{"t": 0.5, "d": 4.288, "text": "Each design now has the same five parts, from the assumptions to the cost."}, {"t": 5.538, "d": 4.432, "text": "A checker gives each part up to 2 points, and a design passes at 7."}, {"t": 10.719, "d": 2.975, "text": "This design has 8 points, but nothing about the cost."}, {"t": 14.445, "d": 2.567, "text": "One empty part fails the full design."}], "rule": ["next", "Rule", "The same five parts, in the same order, every time."]}, {"dur": 16.928, "beats": [{"t": 0.5, "d": 3.708, "text": "Zoe first says which part the model does, and which part code does."}, {"t": 4.958, "d": 3.422, "text": "The model does the language, so it drafts the review comments."}, {"t": 9.13, "d": 2.948, "text": "Code does the exact part, so it runs the tests."}, {"t": 12.828, "d": 2.8, "text": "And a person approves each comment before it goes out."}], "rule": ["insight", "Key idea", "The model does the language. Code does the part that must be exact."]}, {"dur": 16.447, "beats": [{"t": 0.5, "d": 2.807, "text": "Then she gives one design as a talk of ten minutes."}, {"t": 4.057, "d": 2.174, "text": "Two minutes go to the problem and its numbers."}, {"t": 6.981, "d": 3.146, "text": "Half of the talk goes to the flow and the failure that matters most."}, {"t": 10.877, "d": 4.27, "text": "The last three minutes go to the tests, the cost and the next step."}], "rule": ["insight", "Key idea", "A design without a number sounds like an opinion."]}, {"dur": 19.574, "beats": [{"t": 0.5, "d": 3.977, "text": "An extra case asks for one search box over 10 million documents."}, {"t": 5.227, "d": 3.255, "text": "Three chunks for each document make 30 million vectors."}, {"t": 9.232, "d": 4.045, "text": "They need 92 gigabytes, or only 3 with one bit for each number."}, {"t": 14.027, "d": 4.247, "text": "The filter runs in the database, so each user finds only their own documents."}], "rule": ["next", "Rule", "Calculate the size before you draw a box."]}, {"dur": 18.401, "beats": [{"t": 0.5, "d": 3.757, "text": "In the last case, an agent reads a paper and writes the code for it."}, {"t": 5.007, "d": 3.83, "text": "But first, a researcher approves a list of yes or no checks."}, {"t": 9.587, "d": 3.028, "text": "The agent can read these checks, and it cannot change them."}, {"t": 13.365, "d": 3.736, "text": "It does a small run first, and only a good one starts the full run."}], "rule": ["insight", "Key idea", "\"Not reproduced\" is also a result."]}]} };
  window.LESSON_STAGE = keep;
})();
