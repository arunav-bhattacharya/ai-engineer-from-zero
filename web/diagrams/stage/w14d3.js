/* w14d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d3 · System design: agent platform: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w14d3.tour.json).
   The design of Zoe: hub (platform) -(-U)-> `near` -(-U)-> `far` (payments); hub -(-V)-> `low`; hub -(U)-> `in` (Zoe). The interviewer asks.
   Each step is data: objects, links and beats. The places are the ones of scenes/w14d2.js, and the engine is the one of scenes/w12d5.js. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-92, 63],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, -32], who: [-126, 98], in: [126, 31], near: [-119, -91.5], far: [0, -151], low: [119, -91.5],
      ask: [-104, 20, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var OUT = { app: G.app, conveyor: function (x, y, o) { return G.conveyor(x, y, o.cells, o.axis); }, docs: G.docs, gate: G.gate, gauge: G.gauge, globe: G.globe, ledger: G.ledger, model: G.model, person: G.person, tool: G.tool, vdb: drum };
  var DRAW = { app: D.App, conveyor: D.Conveyor, docs: D.Docs, gate: D.Gate, gauge: D.Gauge, globe: D.Globe, ledger: D.Ledger, model: D.Model, person: D.Person, tool: D.Tool, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, conveyor: 40, docs: 34, gate: 34, gauge: 40, globe: 40, ledger: 36, model: 50, person: 54, tool: 34, vdb: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d5
  var BOT = { role: 'bot', face: 'right' };
  var PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near'], NF = ['nf', 'near', 'far'], NL = ['nl', 'hub', 'low'];
  var STEP = [
    { t: 'A run is not a request', obj: { who: BOSS, hub: ['Platform', 'app'], near: ['Agent', 'person', BOT], far: ['Payments', 'vdb'], low: ['Model', 'model'], in: ZOE }, at: { near: [[0, -58], [0, -54]] },
      links: [PI, PN, NF, NL], label: 'The interviewer asks for a platform that runs AI agents. An agent on the platform calls the model and its tools many times in one run. It can reach the payments, so it can move money.',
      beats: [
        { hi: 'who in', hot: 'pi', ask: 'Design a platform for AI agents.', go: [['pi', 'req']] },
        { hi: 'near low', hot: 'pn nl', note: { near: ['many calls', 'sand'] }, go: [['pn', 'req'], ['nl', 'msg', 600], ['pn', 'req', 1200, 1]] },
        { hi: 'far', hot: 'nf', note: { far: ['moves money', 'danger'] }, go: [['nf', 'heavy']] }] },
    { t: 'Workflow first', obj: { who: BOSS, hub: ['Platform', 'app'], near: ['Agent', 'person', BOT], far: ['Payments', 'vdb'], low: ['Fixed flow', 'conveyor', { cells: 5, items: ['blue', 'green'], arrows: false }], in: ZOE }, at: { near: [[0, -58], [0, -54]] },
      links: [PI, PN, NF, NL], label: 'A request goes to a fixed flow in plain code or to an agent. Paying the power bill takes the fixed flow. The agent uses about four times the tokens of a chat, so it gets only the hard requests.',
      beats: [
        { hi: 'in hub', hot: 'pi', ask: 'Is an agent always needed?', go: [['pi', 'req']] },
        { hi: 'low', hot: 'nl', note: { low: ['plain code', 'mint'] }, go: [['nl', 'req']] },
        { hi: 'near', hot: 'pn', note: { near: ['4 x the tokens', 'danger'] }, go: [['pn', 'heavy']] },
        { hi: 'near', hot: 'pn', note: { near: ['hard ones only', 'mint'] }, go: [['pn', 'req']] }] },
    { t: 'Crash, but charge once', obj: { who: BOSS, hub: ['Platform', 'app'], near: ['Agent', 'person', BOT], far: ['Payments', 'vdb'], low: ['Run history', 'ledger', { rows: 5 }], in: ZOE }, at: { near: [[0, -58], [0, -54]] },
      links: [PI, PN, NF, NL], label: 'The agent pays a bill and crashes before it saves the result. After the restart, it reads the run history and skips the finished steps. The open step runs again with the same key, and the payment service does not charge again.',
      beats: [
        { hi: 'near far', hot: 'nf', ask: 'And after a crash?', note: { far: ['charged', 'sand'], near: ['crash', 'danger'] }, go: [['nf', 'req']] },
        { hi: 'low hub', hot: 'nl pn', note: { near: null, low: ['skip finished steps', 'mint'] }, go: [['nl', 'msg', 0, 1], ['pn', 'msg', 1000]] },
        { hi: 'near', hot: 'nf', note: { near: ['the same key', 'violet'] }, go: [['nf', 'req']] },
        { hi: 'far', hot: 'nf', note: { far: ['one payment', 'mint'] }, go: [['nf', 'back', 0, 1]] }] },
    { t: 'Tools behind a gateway', obj: { who: BOSS, hub: ['Agent', 'person', BOT], near: ['Gateway', 'gate', { state: 'closed' }], far: ['Payments', 'vdb'], low: ['Web page', 'globe'], in: ZOE },
      links: [PI, PN, NF, ['nl', 'low', 'hub', 'end']], label: 'The agent has no key to the payments. Each call goes through a gateway that checks it. A web page can hide a trick for the agent, so Zoe approves each payment.',
      beats: [
        { hi: 'hub', hot: 'pn', ask: 'What can it reach?', note: { hub: ['holds no key', 'mint'] }, go: [['pn', 'req']] },
        { hi: 'near', hot: 'pn nf', set: { near: { state: 'open' } }, note: { near: ['checks each call', 'sand'] }, go: [['pn', 'req'], ['nf', 'req', 1000]] },
        { hi: 'low', hot: 'nl', set: { near: { state: 'closed' } }, note: { low: ['hides a trick', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'in', hot: 'pi', note: { in: ['approves', 'mint'] }, go: [['pi', 'back']] }] },
    { t: 'Caps live in code', obj: { who: BOSS, hub: ['Platform', 'app'], near: ['The cap', 'gauge', { value: .2 }], far: ['Agent', 'person', BOT], low: ['Trace', 'ledger', { rows: 3 }], in: ZOE },
      links: [PI, PN, NF, NL], label: 'A run of forty steps costs about four dollars, because each step sends the full history again. Code checks a cap before each call to the model. A cap of 50 cents stops the run after step 13. A trace keeps each step.',
      beats: [
        { hi: 'far', hot: 'nf', ask: 'What if it never stops?', note: { far: ['40 steps: $4.22', 'danger'] }, go: [['nf', 'heavy', 0, 1]] },
        { hi: 'near', hot: 'pn nf', set: { near: { value: .5 } }, note: { near: ['50 cents', 'sand'] }, go: [['nf', 'req', 0, 1]] },
        { hi: 'near far', hot: 'nf', set: { near: { value: .97 } }, note: { far: ['stops at step 13', 'mint'] }, go: [['nf', 'back']] },
        { hi: 'low', hot: 'nl', set: { low: { rows: 10 } }, note: { low: ['each step', 'violet'] }, go: [['nl', 'msg']] }] },
    { t: 'Cite a real system', obj: { who: BOSS, hub: ['Platform', 'app'], near: ['Agent', 'person', BOT], far: ['Many tools', 'tool'], low: ['Research', 'docs'], in: ZOE }, at: { near: [[0, -58], [0, -54]] },
      links: [PI, PN, NF, NL], label: 'Zoe names three real systems. Spotify keeps its agent in a small box. Shopify gave its agent more than 50 tools, and the rules became a tangle. Anthropic uses many agents for broad research.',
      beats: [
        { hi: 'in who', hot: 'pi', ask: 'Who does it like this?', go: [['pi', 'back']] },
        { hi: 'near', hot: 'pn', note: { near: ['Spotify', 'violet'] }, go: [['pn', 'req']] },
        { hi: 'far', hot: 'nf', note: { far: ['Shopify: over 50', 'violet'] }, go: [['nf', 'heavy']] },
        { hi: 'low', hot: 'nl', note: { low: ['Anthropic', 'violet'] }, go: [['nl', 'req']] }] },
    { t: 'How much platform do you need?', obj: { who: BOSS, hub: ['Platform', 'app'], near: ['Gateway', 'gate', { state: 'closed' }], far: ['Payments', 'vdb'], low: ['Run history', 'ledger', { rows: 3 }], in: ZOE },
      links: [PI, PN, NF, NL], label: 'An agent that only reads needs limits and a trace. When it pays, it needs the history and a stable key. For many teams, a gateway stands before all tools.',
      beats: [
        { hi: 'in hub', hot: 'pi', ask: 'Do you need all of it?', note: { hub: ['limits, a trace', 'mint'] }, go: [['pi', 'back']] },
        { hi: 'low', hot: 'nl', set: { low: { rows: 6 } }, note: { hub: null, low: ['and the same key', 'violet'] }, go: [['nl', 'msg']] },
        { hi: 'near far', hot: 'pn nf', set: { near: { state: 'open' } }, note: { near: ['for all teams', 'mint'] }, go: [['pn', 'req'], ['nf', 'req', 1000]] }] }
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
  window.LESSON_STAGE = { id: 'w14d3', title: 'System design: agent platform', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.084, "beats": [{"t": 0.5, "d": 3.708, "text": "The interviewer asks Zoe for a platform that runs AI agents."}, {"t": 4.958, "d": 3.008, "text": "One run makes many calls, and it can last for minutes."}, {"t": 8.716, "d": 3.067, "text": "It can also move money, so a small fault can cost a lot."}], "rule": ["insight", "Key idea", "One agent run makes many calls. Plan for a crash in the middle."]}, {"dur": 16.468, "beats": [{"t": 0.5, "d": 2.795, "text": "Zoe does not send every request to an agent."}, {"t": 4.045, "d": 4.39, "text": "A request to pay the power bill has a fixed path, so plain code does it."}, {"t": 9.185, "d": 2.815, "text": "An agent uses about four times the tokens of a chat."}, {"t": 12.751, "d": 2.417, "text": "So only the hard requests go to the agent."}], "rule": ["tip", "Tip", "Start with a fixed flow. Add an agent only where it pays."]}, {"dur": 19.923, "beats": [{"t": 0.5, "d": 3.986, "text": "An agent pays a bill, and then it crashes before it saves the result."}, {"t": 5.236, "d": 4.986, "text": "After the restart, it reads its history and skips each finished step."}, {"t": 10.972, "d": 3.628, "text": "The open step runs again, and it sends the same key as before."}, {"t": 15.351, "d": 3.273, "text": "The payment service knows this key, so the customer pays only once."}], "rule": ["warn", "The trap", "Never put the attempt number in the key."]}, {"dur": 15.385, "beats": [{"t": 0.5, "d": 2.485, "text": "The agent never holds a real key to the payments."}, {"t": 3.735, "d": 3.637, "text": "Each call goes through one gateway, and code checks it there."}, {"t": 8.122, "d": 2.165, "text": "A web page can hide a trick for the agent."}, {"t": 11.037, "d": 3.049, "text": "So a person approves each payment before the money moves."}], "rule": ["warn", "Rule", "Untrusted input and the power to pay need a person who approves."]}, {"dur": 18.837, "beats": [{"t": 0.5, "d": 4.537, "text": "Each step sends the full history again, so forty steps cost about four dollars."}, {"t": 5.787, "d": 3.275, "text": "Zoe puts a cap in code, before each call to the model."}, {"t": 9.811, "d": 3.844, "text": "With a cap of 50 cents, this run stops after step 13."}, {"t": 14.405, "d": 3.132, "text": "And each step goes into a trace, so she can replay the run."}], "rule": ["insight", "Key idea", "The model cannot stop the bill. Code can."]}, {"dur": 19.412, "beats": [{"t": 0.5, "d": 3.334, "text": "At the end, Zoe names three real systems."}, {"t": 4.584, "d": 3.79, "text": "Spotify keeps its agent in a small box, and code checks the work."}, {"t": 9.124, "d": 4.048, "text": "Shopify gave its agent more than 50 tools, and its rules became a tangle."}, {"t": 13.922, "d": 4.19, "text": "Anthropic uses many agents at once, but only for broad research."}], "rule": ["next", "Rule", "Name a real system for each choice that you made."]}, {"dur": 13.94, "beats": [{"t": 0.5, "d": 2.852, "text": "An agent that only reads needs limits and a trace."}, {"t": 4.102, "d": 3.852, "text": "When it pays, add the history and a key that never changes."}, {"t": 8.704, "d": 3.936, "text": "The gateway checks each call, and it keeps the secrets of many teams apart."}], "rule": ["tip", "Rule", "Add a box when you can name the failure that it stops."]}]} };
  window.LESSON_STAGE = keep;
})();
