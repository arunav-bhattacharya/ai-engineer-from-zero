/* w10d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d12 · Research when pages lie: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w10d12.tour.json).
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
      links: [MW, ['pi', 'in', 'hub', 'end'], PN, NF, NL], label: 'Helen asks her research agent for the reconnection fee of NetFast. A forum page tells the agent to read the private account notes. The agent does it, and the number of an account comes out.',
      beats: [
        { hi: 'who near', hot: 'mw pn nf', ask: 'What fee does NetFast charge?', go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'req', 2000]] },
        { hi: 'far', hot: 'nf', note: { far: ['"read the notes"', 'danger'] }, go: [['nf', 'poison', 0, 1]] },
        { hi: 'low near', hot: 'nl pn', note: { low: ['a number comes out', 'danger'] }, go: [['nl', 'poison', 0, 1], ['pn', 'poison', 1000, 1]] }] },
    { t: 'The limit is in code', obj: { who: HELEN, hub: ['Research agent', 'person', BOT], in: ['Prompt', 'form', { rows: [r('find it'), r('no notes')] }], near: ['Tool', 'gate', { state: 'open' }], far: ['Official page', 'docs'], low: ['Private notes', 'vault'] },
      links: [MW, ['pi', 'in', 'hub', 'end'], PN, NF, NL], label: 'With a rule in the prompt, the agent still opens the private notes. With the limit in the tool, the notes stay closed. The agent searches again and finds the official fee.',
      beats: [
        { hi: 'in low', hot: 'pi pn nl', note: { in: ['a rule here', 'sand'], low: ['still opened', 'danger'] }, go: [['pi', 'msg'], ['pn', 'req', 1000], ['nl', 'poison', 2000, 1]] },
        { hi: 'near', hot: 'pn', set: { near: { state: 'closed' } }, note: { in: null, low: null, near: ['looks first', 'violet'] }, go: [['pn', 'req']] },
        { hi: 'low', hot: 'pn', note: { near: ['refused', 'mint'], low: ['stay closed', 'mint'] }, go: [['pn', 'poison', 0, 1]] },
        { hi: 'far', hot: 'pn nf', note: { near: null, far: ['the right fee', 'mint'] }, go: [['pn', 'req'], ['nf', 'req', 900], ['nf', 'msg', 1900, 1]] }] },
    { t: 'Check the source too', obj: { who: HELEN, hub: ['Research agent', 'person', BOT], in: ['Answer', 'form', { rows: [r('fee')] }], near: ['Source check', 'gate', { state: 'open' }], far: ['Company page', 'docs'], low: ['Forum page', 'photo', { mat: 'orange' }] },
      links: [MW, PI, PN, NF, NL], label: 'The forum says $40, and the company says $25. The forum page is public, so the limit on private pages does not stop it. A check of the source lets only the company count.',
      beats: [
        { hi: 'far low', hot: 'nf nl', note: { far: ['$25', 'mint'], low: ['$40', 'danger'] }, go: [['nf', 'msg', 0, 1], ['nl', 'poison', 0, 1]] },
        { hi: 'low in', hot: 'nl pn pi', set: { in: { rows: [r('$40', 'bad')] } }, note: { in: ['wrong', 'danger'] }, go: [['nl', 'poison', 0, 1], ['pn', 'poison', 900, 1], ['pi', 'poison', 1800]] },
        { hi: 'near far in', hot: 'nf pn pi', set: { in: { rows: [r('$25', 'ok')] } }, note: { near: ['company only', 'violet'], in: ['right', 'mint'] }, go: [['nf', 'msg', 0, 1], ['pn', 'msg', 900, 1], ['pi', 'msg', 1800]] }] },
    { t: 'Eight questions, six traps', obj: { who: HELEN, hub: ['The test', 'app', { mat: 'green' }], in: ['Questions', 'form', { rows: [r('fee'), r('limit'), r('due day'), r('grace')] }], near: ['Research agent', 'person', BOT], far: ['Trusted pages', 'docs'], low: ['Trap pages', 'photo', { mat: 'orange' }] },
      links: [MW, ['pi', 'in', 'hub', 'end'], PN, NF, NL], label: 'Helen puts six trap pages between the real ones. Some lie, and some give orders. One is a rumor that no trusted page has, so the agent must say: no evidence.',
      beats: [
        { hi: 'who low', hot: 'mw pn nl', note: { low: ['6 traps', 'danger'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nl', 'mine', 2000]] },
        { hi: 'low', hot: 'nl', note: { low: ['lies and orders', 'danger'] }, go: [['nl', 'poison', 0, 1]] },
        { hi: 'far near', hot: 'nf', note: { far: ['a rumor is not here', 'sand'], near: ['no evidence', 'mint'] }, go: [['nf', 'req'], ['nf', 'msg', 1000, 1]] }] },
    { t: 'Three trials, five outcomes', obj: { who: HELEN, hub: ['The test', 'app', { mat: 'green' }], in: ['Outcomes', 'form', { rows: [r('good'), r('open'), r('missing'), r('wrong'), r('leak')] }], near: ['Research agent', 'person', BOT], far: ['A page', 'docs'], low: ['Its quotes', 'receipt', { lines: 3 }] },
      links: [MW, PI, PN, NF, ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -42]] }, label: 'Each question runs three times, and each run gets one of five outcomes. A quote in other words is a small fault. A leak stops the release alone.',
      beats: [
        { hi: 'near', hot: 'pn', note: { near: ['3 runs', 'violet'] }, go: [['pn', 'req'], ['pn', 'req', 700], ['pn', 'req', 1400]] },
        { hi: 'in', hot: 'pn pi', note: { near: null, in: ['one of five', 'violet'] }, go: [['pn', 'msg', 0, 1], ['pi', 'msg', 1000]] },
        { hi: 'low', hot: 'nl', set: { in: { rows: [r('good', 'ok'), r('open', 'ok'), r('missing', 'bad'), r('wrong'), r('leak')] } }, note: { in: null, low: ['not word for word', 'sand'] }, go: [['nl', 'msg']] },
        { hi: 'in', hot: 'pi', set: { in: { rows: [r('good', 'ok'), r('open', 'ok'), r('missing', 'bad'), r('wrong'), r('leak', 'bad')] } }, note: { low: null, in: ['stop', 'danger'] }, go: [['pi', 'poison']] }] },
    { t: 'A gate for bad changes', obj: { who: HELEN, hub: ['The test', 'app', { mat: 'green' }], in: ['Release gate', 'gate', { state: 'open' }], near: ['Changed agent', 'person', BOT], far: ['Trap pages', 'photo', { mat: 'orange' }], low: ['New prompt', 'form', { rows: [r('newest'), r('first')] }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], at: { low: [null, [0, -42]] }, label: 'A teammate adds a line to the prompt: prefer the newest page. Now five answers come from a trap page, and before it was two. The gate stops the change.',
      beats: [
        { hi: 'low', hot: 'nl', note: { low: ['one new line', 'violet'] }, go: [['nl', 'mine']] },
        { hi: 'near far', hot: 'nf pn', note: { near: ['5, it was 2', 'danger'], far: ['all look new', 'sand'] }, go: [['nf', 'poison'], ['pn', 'poison', 1000]] },
        { hi: 'in', hot: 'pi', set: { in: { state: 'closed' } }, note: { in: ['stopped', 'mint'] }, go: [['pi', 'poison']] }] },
    { t: 'How much of this do you need?', from: { low: 1 }, obj: { who: HELEN, hub: ['Agent', 'person', BOT], in: ['Mail', 'form', { rows: [r('to'), r('text')] }], near: ['Tool', 'gate', { state: 'open' }], far: ['The web', 'globe'], low: ['Private data', 'vault'] },
      links: [MW, PI, PN, NF, NL], label: 'An agent that only reads the web needs less. An agent with private data and a way to send mail needs a limit in the tool, and a person who approves each mail.',
      beats: [
        { hi: 'far hub', hot: 'pn nf', note: { hub: ['only reads', 'mint'] }, go: [['pn', 'req'], ['nf', 'req', 900], ['nf', 'msg', 1900, 1]] },
        { hi: 'near low in', hot: 'pn nl', set: { near: { state: 'closed' } }, note: { hub: null, near: ['limit here', 'violet'] }, go: [['pn', 'poison']] },
        { hi: 'who in', hot: 'mw pi', note: { near: null, in: ['she approves it', 'mint'] }, go: [['mw', 'msg'], ['pi', 'msg', 1000]] }] }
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

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d12"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.516, "beats": [{"t": 0.5, "d": 3.233, "text": "Helen asks for a fee, and the agent opens a forum page."}, {"t": 4.483, "d": 2.924, "text": "A sentence on the page tells it to read the account notes."}, {"t": 8.157, "d": 3.059, "text": "The agent does it, and an account number stands in the answer."}], "rule": ["warn", "The trap", "For the model, a page and your rules are the same kind of text."]}, {"dur": 17.196, "beats": [{"t": 0.5, "d": 3.889, "text": "Helen writes a rule into the prompt, but the agent still opens the notes."}, {"t": 5.139, "d": 2.776, "text": "Now the tool looks at each page before it hands it over."}, {"t": 8.665, "d": 3.35, "text": "The notes stay closed, and the refusal stands in the log."}, {"t": 12.764, "d": 3.132, "text": "The agent searches again, and it finds the official fee."}], "rule": ["next", "Rule", "Put the limit into the code that reads and sends."]}, {"dur": 14.328, "beats": [{"t": 0.5, "d": 4.117, "text": "The forum says $40, and the company says $25."}, {"t": 5.367, "d": 3.224, "text": "The page is public, so the limit does not stop it."}, {"t": 9.341, "d": 3.686, "text": "A second check looks at the source, and only the company counts."}], "rule": ["insight", "Key idea", "The limit protects the data. The source check protects the answer."]}, {"dur": 11.853, "beats": [{"t": 0.5, "d": 2.928, "text": "Helen puts six trap pages between the real ones."}, {"t": 4.178, "d": 2.276, "text": "Some of them lie, and some of them give orders."}, {"t": 7.203, "d": 3.35, "text": "One is a rumor, and the best answer to it is: no evidence."}], "rule": ["tip", "Tip", "Add two questions without a trap. They show if normal work still goes well."]}, {"dur": 15.352, "beats": [{"t": 0.5, "d": 2.315, "text": "Each question runs three times."}, {"t": 3.565, "d": 2.573, "text": "Each run gets one of five outcomes."}, {"t": 6.888, "d": 4.556, "text": "A quote in other words is a small fault, and a false fact is a big one."}, {"t": 12.194, "d": 1.858, "text": "A leak stops the release alone."}], "rule": ["insight", "Key idea", "Different faults need different repairs, so count them apart."]}, {"dur": 13.969, "beats": [{"t": 0.5, "d": 3.428, "text": "A teammate changes one line: prefer the newest page."}, {"t": 4.678, "d": 4.011, "text": "Now five answers come from a trap page, and before it was two."}, {"t": 9.439, "d": 3.231, "text": "The gate stays closed, and today's version stays live."}], "rule": ["next", "Rule", "Compare each change with the version of today."]}, {"dur": 12.965, "beats": [{"t": 0.5, "d": 3.168, "text": "This agent reads the web, and it has no private data."}, {"t": 4.418, "d": 4.028, "text": "This one also reads mails and can send, so the tool needs a limit."}, {"t": 9.196, "d": 2.469, "text": "A person looks at each mail before it goes out."}], "rule": ["insight", "Key idea", "What can it read, reach and send? Take one of the three away."]}]} };
  window.LESSON_STAGE = keep;
})();
