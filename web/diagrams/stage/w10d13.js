/* w10d13: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d13 · Prompt experiments with a sealed test: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w10d13.tour.json).
   The engine and the places are those of scenes/w12d5.js. Steps 2 to 4 are the way of a new prompt: repair set (`far`) -(U)-> choice set (`near`) -(U)-> holdout (`hub`) -(U)-> live prompt (`in`).
   Steps 1 and 5 show the helper in use, with its queues. */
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
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'near', 'hub', 'end', 'U'], NF = ['nf', 'far', 'near', 'end', 'U'], NL = ['nl', 'low', 'near', 'end', 'U'], NS = ['nl', 'near', 'low', 'end', 'V'];
  var REP = ['Repair set', 'table', { rows: 3, cols: 2 }], CHO = ['Choice set', 'table', { rows: 3, cols: 2 }], HOLD = ['Holdout', 'vault'], LIVE = ['Live prompt', 'app'], Q = ['Queues', 'trays', { bins: [{ n: 1 }, { n: 2 }, { n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }] }];
  var SIDE = { wide: { who: [160, -63], in: [160, 63] } };   // the queues are narrow, so the right side goes one cell out
  var STEP = [
    { t: 'A perfect score proves little', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Prompt', 'form', { rows: [{}, {}] }], far: ['20 messages', 'table', { rows: 3, cols: 2 }], low: ['New messages', 'table', { rows: 3, cols: 2 }], in: Q }, at: { in: [[-68, 44], [0, -33]] }, move: SIDE,
      links: [MW, PI, PN, NF, NL], label: 'Zoe adds lines to the triage prompt of her helper until all twenty messages pass. On twenty new messages, the prompt gets thirteen, the same as the old prompt.',
      beats: [
        { hi: 'who near', hot: 'mw pi', note: { in: ['wrong queue', 'danger'] }, set: { near: { rows: [{}, {}, {}, {}] } }, go: [['pi', 'poison'], ['mw', 'req', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['20 of 20', 'sand'] }, go: [['nf', 'msg']] },
        { hi: 'low', hot: 'nl', note: { low: ['13 of 20', 'danger'] }, go: [['nl', 'poison']] }] },
    { t: 'Three sets, three jobs', obj: { who: ZOE, hub: HOLD, near: CHO, far: REP, low: ['Scores', 'form', { rows: [r('v2'), r('v3')] }], in: LIVE },
      links: [MW, PI, PN, NF, NS], label: 'A new prompt goes through three sets of cases. In the repair set, Zoe reads each failure. The choice set shows only a score. The holdout is sealed, and it opens once for the winner.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['read each failure', 'violet'] }, go: [['nf', 'msg']] },
        { hi: 'near low', hot: 'nl', set: { low: { rows: [r('19', 'ok'), r('13', 'bad')] } }, note: { near: ['only a score', 'sand'] }, go: [['nl', 'msg']] },
        { hi: 'hub', hot: 'pn', note: { hub: ['opens once', 'mint'] }, go: [['pn', 'req']] }] },
    { t: 'Limits before the first run', obj: { who: ZOE, hub: HOLD, near: CHO, far: REP, low: ['Budget', 'coins', { stacks: [3, 2] }], in: LIVE },
      links: [MW, PI, PN, NF, NL], label: 'Three limits stand before the first run. A new version must win by two cases on the choice set. An experiment has at most three rounds, and it costs at most one dollar.',
      beats: [
        { hi: 'near', hot: 'pn', note: { near: ['at least 2 more', 'mint'] }, go: [['pn', 'req']] },
        { hi: 'far who', hot: 'nf', note: { far: ['at most 3 rounds', 'sand'] }, go: [['nf', 'msg']] },
        { hi: 'low', hot: 'nl', note: { low: ['at most $1.00', 'violet'] }, go: [['nl', 'heavy']] }] },
    { t: 'No improvement is a result', obj: { who: ZOE, hub: HOLD, near: CHO, far: REP, low: ['Scores', 'form', { rows: [r('v4'), r('v5')] }], in: LIVE },
      links: [MW, PI, PN, NF, NS], label: 'Two new versions run on the choice set. One gets nineteen, the same as the current prompt, and the other gets sixteen. No version wins, so the holdout stays closed and the current prompt stays live.',
      beats: [
        { hi: 'near low', hot: 'nl', set: { low: { rows: [r('19'), r('v5')] } }, note: { near: ['19: a tie', 'sand'] }, go: [['nl', 'msg']] },
        { hi: 'low', hot: 'nl', set: { low: { rows: [r('19'), r('16', 'bad')] } }, note: { low: ['16: worse', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'hub in', hot: '', set: { in: { name: 'Live: v2 stays' } }, note: { hub: ['stays closed', 'mint'] } }] },
    { t: 'Approve, watch, go back', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Check', 'gauge', { value: .67 }], far: ['New messages', 'table', { rows: 3, cols: 2 }], low: ['Old versions', 'shelf'], in: Q }, move: SIDE,
      links: [['mw', 'who', 'hub', 'end'], PI, PN, NF, NL], label: 'Zoe approves the new prompt. After the release, a check runs six newer messages about refunds. The new prompt gets one right, and the old one gets four. So the old prompt comes back.',
      beats: [
        { hi: 'who hub', hot: 'mw', ask: 'I approve it.', note: { hub: ['v2 is live', 'mint'] }, go: [['mw', 'back']] },
        { hi: 'far', hot: 'nf', note: { far: ['about refunds', 'sand'] }, go: [['nf', 'req']] },
        { hi: 'near', hot: 'nf', set: { near: { value: .17 } }, note: { near: ['v2: 1 of 6', 'danger'], low: ['v1: 4 of 6', 'mint'] }, go: [['nf', 'poison']] },
        { hi: 'low hub', hot: 'nl pn', note: { hub: ['v1 is back', 'mint'] }, go: [['nl', 'back'], ['pn', 'back', 1000]] }] }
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
  window.LESSON_STAGE = { id: 'w10d13', title: 'Prompt experiments with a sealed test', level: 'Intermediate',
    legend: [['test run', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d13"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.509, "beats": [{"t": 0.5, "d": 4.539, "text": "Some messages land in the wrong queue, so Zoe adds lines to the prompt."}, {"t": 5.789, "d": 2.49, "text": "The 20 messages of her test all pass now."}, {"t": 9.029, "d": 4.18, "text": "Then 20 new messages come, and 7 of them still go wrong."}], "rule": ["insight", "Key idea", "A test says something only about messages that the prompt never saw."]}, {"dur": 13.767, "beats": [{"t": 0.5, "d": 3.753, "text": "Here, Zoe may read all that fails, and she repairs the prompt."}, {"t": 5.003, "d": 3.612, "text": "Here, she sees two numbers, and the better version goes on."}, {"t": 9.365, "d": 3.102, "text": "The vault opens for the winner, and then it closes again."}], "rule": ["warn", "Watch out", "A message that you read belongs to the repair set from then on."]}, {"dur": 14.351, "beats": [{"t": 0.5, "d": 3.688, "text": "On the choice set, a new version needs two more right answers."}, {"t": 4.938, "d": 3.45, "text": "The way through the sets is open 3 times, and not more."}, {"t": 9.138, "d": 3.913, "text": "Each run takes some coins, and the code counts them before the call."}], "rule": ["next", "Rule", "Write the three limits down before you see a score."]}, {"dur": 13.729, "beats": [{"t": 0.5, "d": 3.323, "text": "A friendlier tone changes nothing: the same score."}, {"t": 4.573, "d": 3.669, "text": "Without its line for unsure cases, the prompt does worse."}, {"t": 8.991, "d": 3.438, "text": "So nobody opens the vault, and the live prompt stays."}], "rule": ["tip", "Tip", "Record what you tried and what it scored, also when you change nothing."]}, {"dur": 17.781, "beats": [{"t": 0.5, "d": 3.252, "text": "A person looks at the scores and lets the new prompt go live."}, {"t": 4.502, "d": 3.471, "text": "Now customers write about refunds, a word that no set had."}, {"t": 8.723, "d": 4.23, "text": "The check finds it: 1 of 6 is right, and the old prompt had 4."}, {"t": 13.703, "d": 2.778, "text": "One switch, and the old version is back at work."}], "rule": ["next", "Rule", "Go back first. Then repair the prompt with the new messages."]}]} };
  window.LESSON_STAGE = keep;
})();
