/* w14d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d1 · How AI interviews run: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w14d1.tour.json).
   Zoe -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`. In steps 1, 2 and 5: the recruiter, her map, three rounds.
   Each step is data: objects, links and beats. The engine is the one of scenes/w12d5.js. */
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
  var OUT = { app: G.app, docs: G.docs, form: G.form, person: G.person, server: function (x, y, o) { return G.server(x, y, o.a, o.units); }, signpost: G.signpost, stopwatch: G.stopwatch };
  var DRAW = { app: D.App, docs: D.Docs, form: D.Form, person: D.Person, server: D.Server, signpost: D.Signpost, stopwatch: D.Stopwatch };
  var TOP = { app: 44, docs: 34, form: 34, person: 54, server: 50, signpost: 30, stopwatch: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d5
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var REC = ['Recruiter', 'person', { role: 'person', cut: 'long', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light', hold: 'phone' }];
  var MAN = ['Hiring manager', 'person', { role: 'manager', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: 'medium' }];
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near', 'end', 'V'], NF = ['nf', 'near', 'far', 'end', 'V'], NL = ['nl', 'near', 'low', 'end', 'V'];
  var map = function (a, b, c) { return [r('take', a), r('code', b), r('design', c)]; };
  var ROUNDS = { who: ZOE, hub: ['Her map', 'form', { rows: map() }], near: ['Take-home', 'docs'], far: ['Live coding', 'app'], low: ['System design', 'server', { units: 2, a: 28 }], in: REC };
  var STEP = [
    { t: 'One email, many rounds', obj: Object.assign({}, ROUNDS, { hub: ['Her map', 'form', { rows: [{}, {}, {}] }] }),
      links: [MW, PI, PN, NF, NL], label: 'A recruiter sends Zoe an email. It names a take-home, a live coding round and a system design round. Zoe draws a map with one line for each round.',
      beats: [
        { hi: 'who in', hot: 'pi mw', note: { in: ['one short email', 'violet'] }, go: [['pi', 'msg'], ['mw', 'msg', 1000, 1]] },
        { hi: 'near far low', hot: 'pn nf nl', go: [['pn', 'req'], ['nf', 'req', 1000], ['nl', 'req', 1000]] },
        { hi: 'hub', hot: 'mw', set: { hub: { rows: map() } }, note: { in: null, hub: ['one line for each', 'mint'] }, go: [['mw', 'back']] }] },
    { t: 'One AI rule per round', obj: ROUNDS,
      links: [MW, PI, PN, NF, NL], label: 'The email allows AI in the take-home. It gives no AI rule for live coding and for system design. Zoe cannot guess these rules.',
      beats: [
        { hi: 'near', hot: 'pn', set: { hub: { rows: map('ok') } }, note: { near: ['AI is welcome', 'mint'] }, go: [['pn', 'back']] },
        { hi: 'far low', hot: 'nf nl', note: { far: ['no rule', 'danger'], low: ['no rule', 'danger'] }, go: [['nf', 'req'], ['nl', 'req']] },
        { hi: 'hub who', hot: 'mw', set: { hub: { rows: map('ok', 'bad', 'bad') } }, note: { hub: ['do not guess', 'sand'] }, go: [['mw', 'req']] }] },
    { t: 'Where algorithms still count', obj: { who: ZOE, hub: ['Her map', 'form', { rows: map() }], near: ['Which company?', 'signpost', { arms: [{ dir: '-U' }, { dir: '-V' }] }], far: ['Puzzles', 'form', { rows: [{}, {}, {}], mat: 'purple' }], low: ['Real tasks', 'app'], in: ['Her hours', 'stopwatch', { value: .3 }] },
      links: [MW, PI, PN, NF, NL], label: 'Zoe asks what to practice. Big tech asks algorithm puzzles. AI labs and payment companies ask for real tasks. She splits her hours by the rounds on her map.',
      beats: [
        { hi: 'who near', hot: 'mw pn', ask: 'Puzzles or real tasks?', go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'far', hot: 'nf', set: { near: { arms: [{ dir: '-U', on: true }, { dir: '-V' }] } }, note: { far: ['Google: 7 of 9', 'violet'] }, go: [['nf', 'req']] },
        { hi: 'low', hot: 'nl', set: { near: { arms: [{ dir: '-U' }, { dir: '-V', on: true }] } }, note: { low: ['AI labs', 'violet'] }, go: [['nl', 'req']] },
        { hi: 'in hub', hot: 'pi', set: { in: { value: .6 } }, note: { in: ['split by round', 'mint'] }, go: [['pi', 'msg']] }] },
    { t: 'What each round tests', obj: { who: ZOE, hub: BOSS, near: MAN, far: ['Coding vote', 'form', { rows: [{}, {}] }], low: ['Design vote', 'form', { rows: [{}, {}] }], in: ['Her work', 'docs'] },
      links: [MW, PI, ['pn', 'hub', 'near', 'both', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'The interviewer looks at the code of Zoe and at the numbers of her design. Each round gives a vote that the interviewer writes alone. Then the hiring manager reads both votes.',
      beats: [
        { hi: 'who in', hot: 'mw pi', note: { in: ['tested code', 'mint'] }, go: [['mw', 'req'], ['pi', 'msg', 600]] },
        { hi: 'who hub', hot: 'mw', note: { in: ['numbers first', 'mint'] }, go: [['mw', 'msg']] },
        { hi: 'far low', hot: 'nf nl', set: { far: { rows: [r('code', 'ok'), r('tests', 'ok')] }, low: { rows: [r('sizes', 'bad'), r('faults', 'bad')] } }, note: { far: ['written alone', 'sand'], low: ['written alone', 'sand'] }, go: [['nf', 'back'], ['nl', 'poison']] },
        { hi: 'near', hot: 'nf nl', note: { far: ['great', 'mint'], low: ['weak', 'danger'], near: ['reads both', 'sand'] } }] },
    { t: 'Ask before each round', obj: Object.assign({}, ROUNDS, { hub: ['Her map', 'form', { rows: map('ok', 'bad', 'bad') }] }),
      links: [MW, PI, PN, NF, NL], label: 'Two rounds on the map have no rule. Zoe sends the recruiter an email with questions for each round. The answer closes the gap of live coding. The gap of system design stays open, so she asks again.',
      beats: [
        { hi: 'far low', hot: 'nf nl', note: { far: ['no rule', 'danger'], low: ['no rule', 'danger'] } },
        { hi: 'who in', hot: 'mw pi', ask: 'May I use AI? Which language?', go: [['mw', 'req'], ['pi', 'req', 1000, 1]] },
        { hi: 'in far', hot: 'pi nf', set: { hub: { rows: map('ok', 'ok', 'bad') } }, note: { far: ['no AI, only Python', 'mint'] }, go: [['pi', 'back'], ['nf', 'back', 1000]] },
        { hi: 'who low', hot: 'mw pi', ask: 'And in system design?', note: { low: ['still open', 'sand'] }, go: [['mw', 'req'], ['pi', 'req', 1000, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w14d1', title: 'How AI interviews run', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.471, "beats": [{"t": 0.5, "d": 3.621, "text": "Zoe has built her helper, and now a recruiter sends her an email."}, {"t": 4.871, "d": 3.671, "text": "It names a take-home first, and then a row of live rounds."}, {"t": 9.292, "d": 2.879, "text": "So she draws a map, with one line for each round."}], "rule": ["insight", "Key idea", "Each round needs its own practice and has its own rules."]}, {"dur": 13.946, "beats": [{"t": 0.5, "d": 2.732, "text": "The email welcomes AI in the take-home."}, {"t": 3.982, "d": 3.7, "text": "But it says nothing about live coding or about system design."}, {"t": 8.431, "d": 4.215, "text": "One company bans AI, and another one requires it, so she cannot guess."}], "rule": ["warn", "The trap", "A rule for one round tells you nothing about the next round."]}, {"dur": 20.022, "beats": [{"t": 0.5, "d": 4.004, "text": "Then Zoe wonders what to practice: puzzles or real tasks."}, {"t": 5.254, "d": 5.789, "text": "Big tech still asks puzzles, and Google asked them in 7 of 9 reported interviews."}, {"t": 11.793, "d": 3.359, "text": "AI labs and payment companies lean toward real tasks."}, {"t": 15.902, "d": 2.82, "text": "So she splits her hours by the rounds that she will face."}], "rule": ["tip", "Tip", "Count your rounds first. Then split your hours."]}, {"dur": 19.212, "beats": [{"t": 0.5, "d": 3.722, "text": "In the coding round, the interviewer looks for code that Zoe checked herself."}, {"t": 4.972, "d": 3.782, "text": "In the design round, numbers come first, and then the failures."}, {"t": 9.504, "d": 3.652, "text": "Each interviewer writes a vote alone, before the team meets."}, {"t": 13.906, "d": 4.006, "text": "So a great coding round cannot rescue a weak design round."}], "rule": ["insight", "Key idea", "Each round is its own piece of evidence."]}, {"dur": 18.632, "beats": [{"t": 0.5, "d": 2.492, "text": "Two rounds on her map still have no rule."}, {"t": 3.742, "d": 3.323, "text": "So Zoe sends one email with short questions for each round."}, {"t": 7.815, "d": 5.233, "text": "The recruiter answers: no AI in live coding, and only Python."}, {"t": 13.799, "d": 3.534, "text": "One gap is left, so she asks again before the design round."}], "rule": ["next", "Rule", "Keep each answer in writing, and confirm the rule when the round starts."]}]} };
  window.LESSON_STAGE = keep;
})();
