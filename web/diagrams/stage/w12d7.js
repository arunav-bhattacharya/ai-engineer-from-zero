/* w12d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d7 · Checkpoint: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w12d7.tour.json).
   The app is the hub, the checkpoint script or the helper: Zoe -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and
   `near` -(-V)-> `low`. The places are the same as in w12d2 to w12d6. Each step is data: objects, links and beats. */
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
  var OUT = { app: G.app, docs: G.docs, form: G.form, gate: G.gate, gauge: G.gauge, ledger: G.ledger, person: G.person, photo: G.photo, stopwatch: G.stopwatch, table: function (x, y, o) { return G.table(x, y, o.rows, o.cols); }, vdb: function (x, y) { return { x: x, y: y, a: 32, t: 30 }; } };
  var DRAW = { app: D.App, docs: D.Docs, form: D.Form, gate: D.Gate, gauge: D.Gauge, ledger: D.Ledger, person: D.Person, photo: D.Photo, stopwatch: D.Stopwatch, table: D.Table, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, docs: 32, form: 34, gate: 40, gauge: 42, ledger: 40, person: 62, photo: 40, stopwatch: 42, table: 44, vdb: 34 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], IP = ['pi', 'in', 'hub', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'];
  var STEP = [
    { t: 'Run it all again', obj: { who: ZOE, hub: ['checkpoint.sh', 'app', { mat: 'green' }], near: ['Eval suite', 'table', { rows: 4, cols: 3 }], far: ['The report', 'docs'], low: ['Clean data', 'vdb'], in: ['Money tests', 'form', { rows: [r('owner'), r('amount'), r('date')] }] }, at: { low: [null, [0, -36]] },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'end', 'V'], ['nl', 'low', 'near', 'end', 'U']], label: 'One script starts from clean data, runs the money tests, runs every eval task three times, and writes one report.',
      beats: [
        { hi: 'who', hot: 'mw', note: { hub: ['only old numbers', 'danger'] }, go: [['mw', 'req']] },
        { hi: 'low in', hot: 'pi', set: { in: { rows: [r('owner', 'ok'), r('amount', 'ok'), r('date', 'ok')] } }, note: { hub: null, low: ['start clean', 'violet'], in: ['22 passed', 'mint'] }, go: [['pi', 'back']] },
        { hi: 'near', hot: 'pn nl', set: { near: { status: ['ok', 'ok', 'ok', 'bad'] } }, note: { near: ['each task 3 times', 'sand'] }, go: [['nl', 'msg'], ['pn', 'req']] },
        { hi: 'far', hot: 'nf', note: { far: ['only this run', 'mint'] }, go: [['nf', 'back']] }] },
    { t: 'Numbers you can defend', obj: { who: ZOE, hub: ['checkpoint.sh', 'app', { mat: 'green' }], near: ['The report', 'docs'], far: ['pass^3', 'gauge', { value: 0 }], low: ['p95 time', 'stopwatch'], in: ['Must-pass tasks', 'gate', { state: 'closed' }] }, at: { low: [null, [0, -42]] },
      links: [MW, PI, PN, ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'The report holds the strict score of 87 percent, the must-pass tasks with no failure, and the p95 time. It names the run and the code that it tested.',
      beats: [
        { hi: 'far', hot: 'nf', set: { far: { value: .87, name: 'pass^3: 87%' } }, note: { far: ['pass every time', 'mint'] }, go: [['nf', 'back']] },
        { hi: 'in', hot: 'pi', set: { in: { state: 'open' } }, note: { in: ['none failed', 'mint'] }, go: [['pi', 'back']] },
        { hi: 'low', hot: 'nl', note: { low: ['the slow turns', 'violet'] }, go: [['nl', 'msg']] },
        { hi: 'near', hot: 'pn', note: { near: ['run id, commit', 'sand'] }, go: [['pn', 'mine']] }] },
    { t: 'Keep a failure log', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['FAILURES.md', 'form', { rows: [r('what'), r('cause'), r('fix'), r('guard')] }], far: ['Trace', 'ledger', { rows: 9 }], in: ['Eval task', 'form', { rows: [r('1'), r('2'), r('3')] }] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'U']], label: 'One entry of the failure log in four parts. The helper refuses one time in three. The trace shows an invented id. Zoe repairs the answer step, and the late-fee task guards it.',
      beats: [
        { hi: 'hub', hot: 'pn', set: { near: { rows: [r('what', 'ok'), r('cause'), r('fix'), r('guard')] } }, note: { hub: ['refuses 1 in 3', 'danger'] }, go: [['pn', 'poison']] },
        { hi: 'far near', hot: 'nf', set: { near: { rows: [r('what', 'ok'), r('cause', 'ok'), r('fix'), r('guard')] } }, note: { far: ['an invented id', 'violet'] }, go: [['nf', 'mine']] },
        { hi: 'who hub', hot: 'mw pn', set: { near: { rows: [r('what', 'ok'), r('cause', 'ok'), r('fix', 'ok'), r('guard')] } }, note: { hub: ['answer step fixed', 'mint'] }, go: [['mw', 'msg'], ['pn', 'back', 1000]] },
        { hi: 'in near', hot: 'pi', set: { near: { rows: [r('what', 'ok'), r('cause', 'ok'), r('fix', 'ok'), r('guard', 'ok')] }, in: { rows: [r('1', 'ok'), r('2', 'ok'), r('3', 'ok')] } }, note: { in: ['guards it', 'mint'] }, go: [['pi', 'req', 0, 1]] }] },
    { t: 'Save the evidence now', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['README', 'docs'], far: ['Recording', 'photo'], low: ['Scorecard', 'form', { rows: [{}, {}, {}] }], in: ['AI notes', 'ledger', { rows: 3 }] }, at: { low: [null, [0, -36]] },
      links: [MW, IP, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'Zoe saves three pieces of evidence: a recording of one payment, the scorecard, and notes of her AI sessions. Later, all three go into the README.',
      beats: [
        { hi: 'who far', hot: 'mw', note: { far: ['one payment', 'sand'] }, go: [['mw', 'msg']] },
        { hi: 'low', hot: 'nl', set: { low: { rows: [r('87%', 'ok'), r('91%', 'ok')] } }, note: { low: ['kept in the repo', 'mint'] } },
        { hi: 'in', hot: 'pi', set: { in: { rows: 9 } }, note: { in: ['asked, kept, cut', 'violet'] } },
        { hi: 'near', hot: 'pi pn nf nl', note: { near: ['all three, later', 'mint'] }, go: [['nf', 'msg'], ['nl', 'back'], ['pi', 'mine'], ['pn', 'mine', 1000]] }] },
    { t: 'At most three fixes', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['Gap table', 'table', { rows: 4, cols: 3 }], far: ['SCOPE.md', 'form', { rows: [r('safety'), r('policy'), r('speed')] }], low: ['Policy', 'gauge', { value: 0 }], in: ['Next', 'form', { rows: [r('1'), r('2'), r('3')] }] }, at: { low: [null, [0, -42]] },
      links: [MW, ['pi', 'hub', 'in', 'both'], ['pn', 'hub', 'near', 'both', 'V'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'end', 'V']], label: 'The gap table puts each number next to its target. Payment safety is met. Policy has 6 of 9 tasks, and the target is 90 percent. Zoe picks at most three fixes.',
      beats: [
        { hi: 'far near', hot: 'nf', note: { far: ['the targets', 'violet'] }, go: [['nf', 'msg']] },
        { hi: 'near', hot: 'pn', set: { near: { status: ['ok', '', '', ''] } }, note: { near: ['safety: 8 of 8', 'mint'] }, go: [['pn', 'back']] },
        { hi: 'low', hot: 'nl', set: { near: { status: ['ok', 'bad', '', ''] }, low: { value: .67, name: 'Policy: 6 of 9' } }, note: { low: ['target: 90%', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'who in', hot: 'pi mw', set: { in: { rows: [r('1', 'ok'), r('2', 'ok'), r('3', 'ok')] } }, note: { in: ['biggest cause first', 'mint'] }, go: [['mw', 'msg'], ['pi', 'msg', 1000]] }] }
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
    // an object or a link with a beat number comes in at that beat
    var from = A.from || {}, IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k] && !(from[k] > b); });
    IDS.forEach(function (k) { O[k] = OUT[A.obj[k][1]](F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return DRAW[kind](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + (kind === 'gate' ? 34 : 44); }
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
  window.LESSON_STAGE = { id: 'w12d7', title: 'Checkpoint', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['trace and notes', '#b79ce6'], ['failure', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.767, "beats": [{"t": 0.5, "d": 4.538, "text": "An interviewer asks how good the helper is, and Zoe has only old numbers."}, {"t": 5.788, "d": 4.444, "text": "So one script starts again from clean data, and it runs the money tests first."}, {"t": 10.982, "d": 2.867, "text": "Then it runs every eval task three times."}, {"t": 14.599, "d": 2.868, "text": "At the end, it writes one report for exactly this run."}], "rule": ["next", "Rule", "Measure from clean data, every time."]}, {"dur": 21.324, "beats": [{"t": 0.5, "d": 5.09, "text": "The report starts with the strict score: 87% of the tasks pass every time."}, {"t": 6.34, "d": 3.548, "text": "No must-pass task failed, and those tasks guard the money."}, {"t": 10.638, "d": 4.665, "text": "The p95 shows the slow turns, and an average hides them."}, {"t": 16.053, "d": 3.972, "text": "The report names its run and its code, so a teammate can run it again."}], "rule": ["insight", "Key idea", "A number that nobody can run again is only a claim."]}, {"dur": 19.162, "beats": [{"t": 0.5, "d": 4.037, "text": "The symptom: the helper refuses a late-fee question, one time in three."}, {"t": 5.287, "d": 4.289, "text": "The cause is in the trace: the model invented the id of a text."}, {"t": 10.326, "d": 3.108, "text": "Zoe repairs the answer step, and she writes down why."}, {"t": 14.184, "d": 3.678, "text": "The late-fee task now runs three times, and it guards the repair."}], "rule": ["warn", "The red flag", "The biggest red flag in an interview is no failure story at all."]}, {"dur": 19.936, "beats": [{"t": 0.5, "d": 4.115, "text": "A demo can break later, so Zoe records one payment with its approval."}, {"t": 5.365, "d": 2.821, "text": "She saves the scorecard of this run next to the code."}, {"t": 8.936, "d": 4.815, "text": "She keeps notes of her AI sessions: what she asked, kept and threw away."}, {"t": 14.501, "d": 4.135, "text": "Later, all three pieces go into the README of the project."}], "rule": ["tip", "Tip", "A screenshot outlives a broken demo."]}, {"dur": 19.976, "beats": [{"t": 0.5, "d": 3.705, "text": "Now Zoe puts each number next to the target from her scope page."}, {"t": 4.955, "d": 4.072, "text": "Payment safety is met, because all eight must-pass tasks pass."}, {"t": 9.777, "d": 4.635, "text": "Policy is not: 6 of 9 tasks pass, and the target is 90%."}, {"t": 15.162, "d": 3.514, "text": "She picks at most three fixes, and the biggest cause goes first."}], "rule": ["next", "Rule", "Tie each fix to the number that it must move."]}]} };
  window.LESSON_STAGE = keep;
})();
