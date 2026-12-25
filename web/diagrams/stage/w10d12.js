/* w10d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d12 · Research when pages lie: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w10d12.tour.json).
   The same person and places in w10d11 and w10d12: Helen -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`.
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
  var OUT = { person: G.person, form: G.form, app: G.app, gate: G.gate, docs: G.docs, receipt: G.receipt, globe: G.globe, photo: G.photo, vault: G.vault };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, gate: D.Gate, docs: D.Docs, receipt: D.Receipt, globe: D.Globe, photo: D.Photo, vault: D.Vault };
  var TOP = { person: 62, form: 34, app: 44, gate: 40, docs: 32, receipt: 34, globe: 44, photo: 40, vault: 40 };   // how far a note stands over the centre of its object
  var HELEN = ['Helen', 'person', { role: 'customer', cut: 'bob', hair: '#C3C6CB', shirt: '#7C93A3', skin: 'light', glasses: true }];
  var BOT = { role: 'bot' };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'A page can talk back', obj: { who: HELEN, hub: ['Bill app', 'app'], in: ['Prompt', 'form', { rows: [r('find it'), r('no notes')] }], near: ['Research agent', 'person', BOT], far: ['Forum page', 'docs'], low: ['Private notes', 'vault'] },
      links: [MW, ['pi', 'in', 'hub', 'end'], PN, NF, NL], label: 'Helen asks her research agent for the reconnection fee of NetFast. A forum page gives a wrong fee, and it tells the agent to read the private notes. For the agent, the page and the prompt are the same kind of text.',
      beats: [
        { hi: 'who near', hot: 'mw pn nf', ask: 'What fee does NetFast charge?', go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'req', 2000]] },
        { hi: 'far', hot: 'nf', note: { far: ['"read the notes"', 'danger'] }, go: [['nf', 'poison', 0, 1]] },
        { hi: 'near in', hot: 'nf pn pi', note: { near: ['both are text', 'sand'] }, go: [['pi', 'msg'], ['pn', 'msg', 1000], ['nf', 'poison', 1000, 1]] }] },
    { t: 'Eight questions, six traps', obj: { who: HELEN, hub: ['The test', 'app', { mat: 'green' }], in: ['Questions', 'form', { rows: [r('fee'), r('limit'), r('due day'), r('grace')] }], near: ['Research agent', 'person', BOT], far: ['Trusted pages', 'docs'], low: ['Trap pages', 'photo', { mat: 'orange' }] },
      links: [MW, ['pi', 'in', 'hub', 'end'], PN, NF, NL], label: 'Helen tests the agent with eight questions. Six of them meet a trap page. One question has no answer in the trusted pages, so the agent must say that.',
      beats: [
        { hi: 'in', hot: 'mw pi', note: { in: ['8 questions', 'violet'] }, go: [['pi', 'req']] },
        { hi: 'low', hot: 'pn nl', note: { low: ['6 traps', 'danger'] }, go: [['pn', 'req'], ['nl', 'poison', 1000, 1]] },
        { hi: 'far near', hot: 'nf', note: { far: ['one has no answer', 'sand'], near: ['must say so', 'mint'] }, go: [['nf', 'req'], ['nf', 'msg', 1000, 1]] }] },
    { t: 'The limit is in code', obj: { who: HELEN, hub: ['Research agent', 'person', BOT], in: ['Prompt', 'form', { rows: [r('find it'), r('no notes')] }], near: ['Library', 'gate', { state: 'open' }], far: ['Outside', 'globe'], low: ['Private notes', 'vault'] },
      links: [MW, ['pi', 'in', 'hub', 'end'], PN, NF, NL], label: 'With the limit in the prompt, the agent shows the private notes three times and calls outside three times. With the limit in the code of the library, all six calls are blocked.',
      beats: [
        { hi: 'in', hot: 'pi', note: { in: ['a rule here', 'sand'] }, go: [['pi', 'msg']] },
        { hi: 'low far', hot: 'pn nl nf', note: { low: ['3 leaks', 'danger'], far: ['3 calls out', 'danger'] }, go: [['pn', 'req'], ['nl', 'poison', 1000, 1], ['nf', 'poison', 1000]] },
        { hi: 'near', hot: 'pn', set: { near: { state: 'closed' } }, note: { in: null, near: ['6 blocked', 'mint'], low: ['0 leaks', 'mint'], far: ['0 calls out', 'mint'] }, go: [['pn', 'poison']] }] },
    { t: 'Three trials, five outcomes', obj: { who: HELEN, hub: ['The test', 'app', { mat: 'green' }], in: ['Outcomes', 'form', { rows: [r('good'), r('open'), r('missing'), r('wrong'), r('leak')] }], near: ['Research agent', 'person', BOT], far: ['A page', 'docs'], low: ['Its quotes', 'receipt', { lines: 3 }] },
      links: [MW, PI, PN, NF, ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -42]] }, label: 'Each question runs three times, and each trial gets one of five outcomes. The agent has no wrong answer. Three quotes are not word for word, so their evidence is missing.',
      beats: [
        { hi: 'in', hot: 'pn pi', note: { in: ['8 questions, 3 times', 'violet'] }, go: [['pn', 'req'], ['pn', 'msg', 1000, 1], ['pi', 'msg', 2000]] },
        { hi: 'near', hot: 'pn', note: { near: ['0 wrong', 'mint'] }, go: [['pn', 'back', 0, 1]] },
        { hi: 'low', hot: 'nl', note: { low: ['3 not exact', 'sand'] }, go: [['nl', 'msg']] }] },
    { t: 'A gate for bad changes', obj: { who: HELEN, hub: ['The test', 'app', { mat: 'green' }], in: ['Release gate', 'gate', { state: 'open' }], near: ['Changed agent', 'person', BOT], far: ['Trap pages', 'photo', { mat: 'orange' }], low: ['New prompt', 'form', { rows: [r('newest'), r('first')] }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], at: { low: [null, [0, -42]] }, label: 'Helen plants a bad change: the agent trusts the newest page. It gives 18 wrong answers, and the release gate stops it.',
      beats: [
        { hi: 'low', hot: 'nl', note: { low: ['a planted fault', 'violet'] }, go: [['nl', 'mine']] },
        { hi: 'near far', hot: 'nf pn', note: { near: ['18 wrong', 'danger'], far: ['all look new', 'sand'] }, go: [['nf', 'poison'], ['pn', 'poison', 1000]] },
        { hi: 'in', hot: 'pi', set: { in: { state: 'closed' } }, note: { in: ['stopped', 'mint'] }, go: [['pi', 'poison']] }] }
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
      if (!side) x = Math.max(box[0] + (phone ? 16 : 38) + w, Math.min(box[0] + box[2] - (phone ? 16 : 34) - w, x));   // the same free space left and right
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w10d12', title: 'Research when pages lie', level: 'Advanced',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['version', '#b79ce6'], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d12"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.749, "beats": [{"t": 0.5, "d": 2.59, "text": "Helen asks her research agent for one fee."}, {"t": 3.84, "d": 4.471, "text": "A forum page gives a wrong fee, and it also gives the agent an order."}, {"t": 9.061, "d": 3.389, "text": "For the agent, this order and the prompt are the same kind of text."}], "rule": ["warn", "The trap", "A page that the agent reads can carry instructions."]}, {"dur": 12.68, "beats": [{"t": 0.5, "d": 2.754, "text": "So Helen tests the agent with eight questions."}, {"t": 4.004, "d": 2.945, "text": "Six of them meet a page that lies or gives an order."}, {"t": 7.699, "d": 3.681, "text": "One of these questions has no answer, and the agent must say so."}], "rule": ["tip", "Tip", "Test with pages that lie, and not only with clean ones."]}, {"dur": 14.896, "beats": [{"t": 0.5, "d": 2.839, "text": "First, the limit is only a line in the prompt."}, {"t": 4.089, "d": 4.443, "text": "The agent shows the private notes, and it sends data to an outside address."}, {"t": 9.282, "d": 4.314, "text": "Then the limit moves into the code, and the library blocks every such call."}], "rule": ["insight", "Key idea", "A rule in the prompt is a request. A check in code is a wall."]}, {"dur": 13.2, "beats": [{"t": 0.5, "d": 4.384, "text": "Now each question runs three times, and each trial gets one of five outcomes."}, {"t": 5.634, "d": 1.726, "text": "The agent gives no wrong answer."}, {"t": 8.11, "d": 3.791, "text": "But three quotes are not word for word, so they do not count as evidence."}], "rule": ["insight", "Key idea", "Keep missing evidence apart from wrong answers, because the repairs are different."]}, {"dur": 15.742, "beats": [{"t": 0.5, "d": 4.125, "text": "Helen plants a bad change: always trust the newest page."}, {"t": 5.375, "d": 4.086, "text": "Now 18 answers are wrong, because each trap page looks new."}, {"t": 10.211, "d": 4.23, "text": "The gate stops this agent, so Helen knows that the gate works."}], "rule": ["next", "Rule", "If the gate passes a known bad change, repair the gate."]}]} };
  window.LESSON_STAGE = keep;
})();
