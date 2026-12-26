/* w14d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d8 · Career workshop: link every résumé line to a run: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w14d8.tour.json).
   Zoe -(U)-> hub. In steps 1 to 3 the hub is her résumé, in step 4 her runs, in step 5 her plan.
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
  var OUT = { person: G.person, form: G.form, app: G.app, docs: G.docs, gate: G.gate, receipt: G.receipt, globe: G.globe, shelf: G.shelf, coins: function (x, y, o) { return G.coins(x, y, o.stacks); }, table: function (x, y, o) { return G.table(x, y, o.rows, o.cols); }, vdb: function (x, y) { return { x: x, y: y, a: 32, t: 30 }; } };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, docs: D.Docs, gate: D.Gate, receipt: D.Receipt, globe: D.Globe, shelf: D.Shelf, coins: D.Coins, table: D.Table, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { person: 54, form: 34, app: 44, docs: 34, gate: 34, receipt: 34, globe: 38, shelf: 40, coins: 50, table: 34, vdb: 40 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d10
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var CUST = { role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7F9158', skin: 'light', hold: 'phone' };
  var plan = function (a, b) { return [r('1', a), r('2', b), r('3', b), r('4', b)]; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'A number needs a run', at: { low: [[0, 106], [18, 106]] }, obj: { who: BOSS, hub: ['Résumé', 'docs'], near: ['The run', 'app'], far: ['The data', 'vdb'], low: ['Result line', 'receipt', { lines: 2, total: '8/8' }], in: ZOE },
      move: { phone: { ask: [-104, 8, 104, 'bl'] } },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'The interviewer asks Zoe how she measured a number on her résumé. Her memory is not enough. She links the line to a run that uses a known data set and prints the result line.',
      beats: [
        { hi: 'who hub', hot: 'mw', ask: 'How did you measure that?', go: [['mw', 'req']] },
        { hi: 'in', hot: 'pi', note: { in: ['a chart?', 'danger'] }, go: [['pi', 'poison']] },
        { hi: 'near low', hot: 'pn nl', note: { in: null, low: ['again: 8/8', 'mint'] }, go: [['nl', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'in far', hot: 'nf pn', note: { far: ['a known set', 'mint'] }, go: [['nf', 'msg'], ['pn', 'back', 1000]] }] },
    { t: 'No run, no number', at: { low: [[0, 101], [14, 101]] }, obj: { hub: ['Résumé', 'docs'], near: ['The check', 'gate', { state: 'closed' }], far: ['The run', 'receipt', { lines: 3, total: '0.94' }], low: ['New line', 'form', { rows: [r('40%'), {}] }], who: BOSS, in: ZOE },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'low', 'near', 'end', 'V']], label: 'A check stands between a new line and the résumé. The line says 40 percent, but the run printed 0.94, so the check stops it. With the number of the run, the line passes. The project of the run must work in a clean folder.',
      beats: [
        { hi: 'near hub', hot: 'pn', go: [['pn', 'req']] },
        { hi: 'low far', hot: 'nl nf', set: { low: { rows: [r('40%', 'bad'), {}] } }, note: { far: ['no 40 here', 'danger'] }, go: [['nl', 'poison'], ['nf', 'msg']] },
        { hi: 'low near', hot: 'nl pn', set: { low: { rows: [r('0.94', 'ok'), {}] }, near: { state: 'open' } }, note: { far: null, low: ['it matches', 'mint'] }, go: [['nl', 'back'], ['pn', 'back', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['clean folder', 'sand'] }, go: [['nf', 'msg']] }] },
    { t: 'Say that data is synthetic', obj: { who: BOSS, hub: ['Résumé', 'docs'], near: ['The run', 'app'], far: ['Fake users', 'person', { role: 'bot' }], low: ['Real user', 'person', CUST], in: ZOE }, at: { who: [[0, -58], [0, -58]] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'V']], label: 'The résumé says that 10 of 10 access cases hold. The interviewer thinks of real users, but the run used fake users. Zoe adds the words on synthetic users, and the interviewer trusts her.',
      beats: [
        { hi: 'hub near', hot: 'pn', note: { hub: ['10 of 10 hold', 'violet'] }, go: [['pn', 'msg']] },
        { hi: 'low far', hot: 'nf', note: { low: ['not tested', 'danger'], far: ['made up', 'sand'] }, go: [['nf', 'msg']] },
        { hi: 'in hub', hot: 'pi', note: { hub: ['+ synthetic users', 'mint'] }, go: [['pi', 'msg']] },
        { hi: 'who', hot: 'mw', note: { who: ['trusts her', 'mint'] }, go: [['mw', 'back', 0, 1]] }] },
    { t: 'Ten postings show the gaps', obj: { hub: ['Her runs', 'table', { rows: 3, cols: 3, status: ['ok', 'ok', 'ok'] }], near: ['The map', 'form', { rows: [{}, {}, {}] }], far: ['Ten postings', 'shelf'], low: ['The gaps', 'coins', { stacks: [6, 5, 4] }], who: ['Résumé', 'docs'], in: ZOE }, from: { low: 2 },
      links: [['mw', 'hub', 'who', 'end'], PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'A map compares the runs of Zoe with ten job postings. Each posting requires a skill that no run shows. The gaps stand as three stacks: tracing blocks six postings, cost control five and CI four.',
      beats: [
        { hi: 'hub far', hot: 'pn nf', go: [['pn', 'msg'], ['nf', 'req']] },
        { hi: 'near', hot: 'nf', set: { near: { rows: [r('rag', 'ok'), r('tracing', 'bad'), r('cost', 'bad')] } }, note: { near: ['a gap in each', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'low', hot: 'nl', note: { low: ['6, 5 and 4', 'violet'] }, go: [['nl', 'msg']] },
        { hi: 'far', hot: '', note: { far: ['only ten', 'sand'] } }] },
    { t: 'One new run each week', move: { phone: { who: [-114, 86] } }, obj: { hub: ['Four weeks', 'form', { rows: plan() }], near: ['A new run', 'app'], far: ['The gaps', 'coins', { stacks: [6, 5, 4] }], low: ['Résumé', 'docs'], who: ['Employers', 'globe'], in: ZOE }, at: { who: [[0, -46], [0, -46]] },
      links: [['mw', 'hub', 'who', 'none', '', '', 'cut'], PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'The plan has four weeks. Each gap gets one week and one new run. In the last week, Zoe adds the new lines to her résumé and checks all lines. The way from the tool to employers is cut, because the tool sends nothing.',
      beats: [
        { hi: 'far hub', hot: 'nf', note: { far: ['tracing first', 'violet'] }, go: [['nf', 'req']] },
        { hi: 'near', hot: 'pn', set: { hub: { rows: plan('ok') } }, note: { near: ['prints a result', 'mint'] }, go: [['pn', 'msg']] },
        { hi: 'low hub', hot: 'nl', set: { hub: { rows: plan('ok', 'ok') } }, note: { far: null, low: ['new lines', 'mint'] }, go: [['nl', 'msg']] },
        { hi: 'who in', hot: '', note: { who: ['nothing sent', 'sand'] } }] }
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
  window.LESSON_STAGE = { id: 'w14d8', title: "Career workshop: link every résumé line to a run", level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['proof', '#9fd28f'], ['data', '#efb041', 1], ['no proof', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.817, "beats": [{"t": 0.5, "d": 4.588, "text": "An engineer points at one line of Zoe's résumé and asks about its number."}, {"t": 5.838, "d": 3.475, "text": "She remembers a chart, but she does not remember the data."}, {"t": 10.063, "d": 4.484, "text": "So she links the line to a run, and writes the number that this run prints."}, {"t": 15.297, "d": 3.22, "text": "Now she can show the command, the result and the data."}], "rule": ["warn", "The trap", "A number from memory has no run behind it."]}, {"dur": 18.057, "beats": [{"t": 0.5, "d": 3.209, "text": "A script checks each line before it goes on the résumé."}, {"t": 4.459, "d": 4.359, "text": "This line says 40%, but the run behind it never printed a 40."}, {"t": 9.568, "d": 3.549, "text": "Zoe writes the line again, with the number that the run printed."}, {"t": 13.867, "d": 2.89, "text": "A run counts only if its project works in a clean folder."}], "rule": ["next", "Rule", "Every number in a line appears in the result line of its run."]}, {"dur": 19.542, "beats": [{"t": 0.5, "d": 3.854, "text": "One line says that 10 of 10 access cases hold."}, {"t": 5.104, "d": 4.118, "text": "The interviewer thinks of real users, but a program made these users up."}, {"t": 9.972, "d": 4.018, "text": "So Zoe adds three words to the line: on synthetic users."}, {"t": 14.739, "d": 3.503, "text": "She says it first, and the interviewer trusts the other lines too."}], "rule": ["next", "Rule", "Name the data, so that the reader knows what is real."]}, {"dur": 18.119, "beats": [{"t": 0.5, "d": 3.286, "text": "Then Zoe compares her runs with ten job postings."}, {"t": 4.536, "d": 3.332, "text": "Each posting requires at least one skill that no run shows."}, {"t": 8.618, "d": 3.704, "text": "Tracing blocks six postings, and cost control blocks five."}, {"t": 13.071, "d": 3.748, "text": "Ten postings are a small sample, so the counts only show a direction."}], "rule": ["insight", "Key idea", "Plan from the gaps that block the most postings."]}, {"dur": 18.004, "beats": [{"t": 0.5, "d": 4.346, "text": "Zoe gives one week to each gap, and the largest gap comes first."}, {"t": 5.596, "d": 2.953, "text": "Each week ends with a new run that prints its result."}, {"t": 9.299, "d": 3.603, "text": "In the last week, she adds the new lines and checks them all again."}, {"t": 13.651, "d": 3.052, "text": "The tool sends nothing, because Zoe decides where to apply."}], "rule": ["insight", "Key idea", "Reading leaves no run behind, so each week needs a result."]}]} };
  window.LESSON_STAGE = keep;
})();
