/* w10d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d5 · Cost control and model routing: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w10d5.tour.json).
   The engine and the places are those of scenes/w12d5.js. A singer asks at `who`, Olivia pays at `in`. The app stands at `hub`, the router at `near`,
   the large model at `far` and the small model at `low`. */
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
  FORM.wide.viewBox = [-272, -208, 492, 370]; FORM.wide.who = [160, -63]; FORM.wide.in = [160, 63];
  var OLIVIA = ['Olivia', 'person', { role: 'customer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan' }];
  var SINGER = ['A singer', 'person', { role: 'customer', cut: 'short', hair: '#3A2C26', shirt: '#7088A8', skin: 'dark', wears: 'tee' }];
  var STUDENT = { name: 'A student', role: 'customer', cut: 'pony', hair: '#5B4032', shirt: '#B98D5E', skin: 'light', wears: 'hoodie' }, MOTHER = { name: 'A mother', role: 'customer', cut: 'long', hair: '#5B3A2A', shirt: '#A8705E', skin: 'light', wears: 'cardigan' };
  var APP = ['Choir app', 'app'], BIG = ['Large model', 'model'], SMALL = ['Small model', 'model'];
  var rule = function (a, b, c, d) { return { rows: [r('why', a), r('compare', b), r('explain', c)].concat(d ? [r('child', d)] : []) }; }, ROUTER = ['Router', 'form', rule()];
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'none'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'], LINKS = [MW, PI, PN, NF, NL];
  var STEP = [
    { t: 'One price for each question', obj: { who: SINGER, in: OLIVIA, hub: APP, near: ['Choir page', 'docs'], far: BIG, low: SMALL }, links: LINKS,
      label: 'A singer asks when the rehearsal starts. A large and a small model give the same right answer, but a token of the large one costs 20 times more. For a harder question of a student, the small model gives a false reason.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'When does the rehearsal start?', go: [['mw', 'req']] },
        { hi: 'far in', hot: 'pn nf', note: { far: ['says 7: cost 20', 'sand'] }, go: [['pn', 'req'], ['nf', 'req', 1000]] },
        { hi: 'low', hot: 'pn nl', note: { low: ['says 7: cost 1', 'mint'] }, go: [['pn', 'req'], ['nl', 'req', 1000]] },
        { hi: 'who low', hot: 'mw pn nl', set: { who: STUDENT }, ask: 'Why must I pay 13 dollars?', note: { low: ['a false reason', 'danger'], far: ['right reason', 'mint'] }, go: [['nl', 'poison', 0, 1], ['pn', 'poison', 1000, 1], ['mw', 'poison', 2000, 1]] }] },
    { t: 'Two questions on the phone', obj: { who: SINGER, in: OLIVIA, hub: APP, near: ROUTER, far: BIG, low: SMALL }, links: LINKS,
      label: 'Olivia knows a front desk that asks two questions. The router in the app does the same with a rule. An easy question goes to the small model, and a question with the word why goes to the large model.',
      beats: [
        { hi: 'in', hot: '', note: { in: ['2 questions', 'violet'] } },
        { hi: 'near', hot: 'pn', note: { near: ['the rule is free', 'violet'] }, go: [['pn', 'req']] },
        { hi: 'who low', hot: 'mw pn nl', ask: 'When does the rehearsal start?', note: { low: ['easy', 'mint'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nl', 'req', 2000]] },
        { hi: 'who far', hot: 'mw pn nf', set: { who: STUDENT, near: rule('ok') }, ask: 'Why must I pay 13 dollars?', note: { far: ['hard', 'sand'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'req', 2000]] }] },
    { t: 'The way up', obj: { who: SINGER, in: OLIVIA, hub: APP, near: ROUTER, far: BIG, low: SMALL }, links: LINKS,
      label: 'The small model says that it is not sure, so the large model gets the question. For the question of a mother, the small model is wrong and sounds sure, so the large model never sees it.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'Is 7:30 fine for the concert?', go: [['mw', 'req']] },
        { hi: 'low', hot: 'pn nl', note: { low: ['NOT SURE', 'sand'] }, go: [['pn', 'req'], ['nl', 'req', 1000]] },
        { hi: 'far in', hot: 'nl nf', note: { far: ['no: come at 6', 'mint'], in: ['pays for both', 'sand'] }, go: [['nl', 'back', 0, 1], ['nf', 'req', 1000]] },
        { hi: 'who low', hot: 'mw pn nl', set: { who: MOTHER }, ask: 'What does my daughter of 14 pay?', note: { low: ['sure, but wrong', 'danger'], far: ['never asked', 'danger'], in: null }, go: [['nl', 'poison', 0, 1], ['pn', 'poison', 1000, 1], ['mw', 'poison', 2000, 1]] }] },
    { t: 'Check the easy ones too', obj: { who: ['Questions', 'docs'], in: OLIVIA, hub: ['The test', 'form', { rows: [r('right'), r('wrong'), r('cost')] }], near: ROUTER, far: BIG, low: SMALL }, links: [['mw', 'who', 'hub', 'end'], ['pi', 'in', 'hub', 'end'], PN, NF, NL],
      label: 'Olivia sends 24 questions with known answers through each way. The small model alone gives 4 wrong answers, the large one none. The router gives 2 wrong answers for 43 percent of the cost. With two more words in its rule, it gives none on the same questions.',
      beats: [
        { hi: 'in who', hot: 'mw pi', go: [['mw', 'msg']] },
        { hi: 'low far', hot: 'pn nl nf', note: { low: ['4 wrong: cost 5', 'danger'], far: ['0 wrong: cost 100', 'sand'] }, go: [['pn', 'req'], ['nl', 'req', 1000], ['nf', 'req', 1000]] },
        { hi: 'near', hot: 'pn', note: { near: ['2 wrong: cost 43', 'danger'] }, go: [['pn', 'poison', 0, 1]] },
        { hi: 'near who', hot: 'mw pn', set: { near: rule(null, null, null, 'ok') }, note: { near: ['0 wrong: cost 49', 'mint'], who: ['try new ones', 'sand'] }, go: [['pn', 'back', 0, 1]] }] },
    { t: 'Do not pay two times', obj: { who: ['Singers', 'person', SINGER[2]], in: OLIVIA, hub: ['Answer store', 'trays', { bins: [{ n: 1 }, { n: 2 }, { n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }] }], near: ROUTER, far: BIG, low: SMALL }, links: [MW, ['pi', 'hub', 'in', 'none'], PN, NF, NL],
      label: 'A store gives many singers the same first answer without a model. At 80 percent of the limit for the day, Olivia gets a message. At 100 percent, the way to the large model closes, and the small model answers all questions.',
      beats: [
        { hi: 'who hub', hot: 'mw', ask: 'When do we come?', note: { hub: ['no model call', 'mint'] }, go: [['mw', 'req'], ['mw', 'back', 1000, 1]] },
        { hi: 'in', hot: 'pn', note: { in: ['80%: a message', 'sand'], hub: null }, go: [['pn', 'msg', 0, 1]] },
        { hi: 'far', hot: '', note: { far: ['100%: closed', 'danger'] } },
        { hi: 'low who', hot: 'mw pn nl', set: { who: STUDENT }, ask: 'Why must I pay 13 dollars?', note: { low: ['a false reason', 'danger'] }, go: [['nl', 'poison', 0, 1], ['pn', 'poison', 1000, 1], ['mw', 'poison', 2000, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w10d5', title: 'Cost control and model routing', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good answer', '#9fd28f'], ['data', '#efb041', 1], ['wrong answer', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.818, "beats": [{"t": 0.5, "d": 3.621, "text": "A singer asks the assistant of a choir when the rehearsal starts."}, {"t": 4.871, "d": 3.66, "text": "A large model says seven, and Olivia pays for this answer."}, {"t": 9.281, "d": 4.405, "text": "A small model says seven too, and each token costs 20 times less."}, {"t": 14.436, "d": 4.082, "text": "But when a student asks about the fee, the small model gives a false reason."}], "rule": ["insight", "Key idea", "The small model is too weak for some questions, and the large one is too expensive for the others."]}, {"dur": 18.061, "beats": [{"t": 0.5, "d": 4.977, "text": "Olivia calls the animal doctor, and the front desk asks two questions about her dog."}, {"t": 6.227, "d": 3.687, "text": "A router is such a desk in the app, with one simple rule."}, {"t": 10.664, "d": 2.819, "text": "The question about the rehearsal goes to the small model."}, {"t": 14.233, "d": 2.528, "text": "The question with the word why goes to the large model."}], "rule": ["tip", "Rule", "Send easy questions to the small model, and hard ones to the large model."]}, {"dur": 18.086, "beats": [{"t": 0.5, "d": 3.465, "text": "A singer asks if 7:30 is early enough for the concert."}, {"t": 4.715, "d": 2.647, "text": "The small model is not sure, and it says so."}, {"t": 8.112, "d": 4.316, "text": "So the large model gets the question, and the choir pays for both answers."}, {"t": 13.178, "d": 3.607, "text": "A mother gets a wrong answer that sounds sure, so nothing goes up."}], "rule": ["warn", "The trap", "A wrong answer raises no error."]}, {"dur": 19.831, "beats": [{"t": 0.5, "d": 3.574, "text": "Olivia takes 24 questions, and she knows the right answers."}, {"t": 4.824, "d": 4.466, "text": "The small model alone gives 4 wrong answers, and the large one gives none."}, {"t": 10.04, "d": 4.183, "text": "The router costs less than half, but 2 wrong answers come through."}, {"t": 14.972, "d": 3.558, "text": "Two new words in the rule stop both, and new questions must prove it."}], "rule": ["insight", "Key idea", "The bill does not show a wrong answer. Only a test does."]}, {"dur": 17.751, "beats": [{"t": 0.5, "d": 4.463, "text": "Many singers ask the same question, and a store gives them the first answer."}, {"t": 5.713, "d": 3.731, "text": "At 80 percent of the limit for the day, Olivia gets a message."}, {"t": 10.195, "d": 2.788, "text": "At 100 percent, the way to the large model closes."}, {"t": 13.733, "d": 2.718, "text": "The limit protects the money, but not the answers."}], "rule": ["next", "Rule", "Give each day a limit, and send a message before it is full."]}]} };
  window.LESSON_STAGE = keep;
})();
