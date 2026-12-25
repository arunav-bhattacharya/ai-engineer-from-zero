/* w12d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d6 · Add evals: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w12d6.tour.json).
   The app is the hub, first the helper and then the eval runner: Zoe -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and
   `near` -(-V)-> `low`. The places are the same as in w12d2 to w12d5. Each step is data: objects, links and beats. */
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
  var OUT = { app: G.app, docs: G.docs, form: G.form, gate: G.gate, gauge: G.gauge, ledger: G.ledger, model: G.model, person: G.person, table: function (x, y, o) { return G.table(x, y, o.rows, o.cols); }, trays: G.trays, vdb: function (x, y) { return { x: x, y: y, a: 32, t: 30 }; } };
  var DRAW = { app: D.App, docs: D.Docs, form: D.Form, gate: D.Gate, gauge: D.Gauge, ledger: D.Ledger, model: D.Model, person: D.Person, table: D.Table, trays: D.Trays, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, docs: 32, form: 34, gate: 40, gauge: 42, ledger: 40, model: 40, person: 62, table: 44, trays: 40, vdb: 34 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var STEP = [
    { t: 'Read before you write', obj: { who: ZOE, hub: ['Helper', 'app'], in: ['Traces', 'ledger', { rows: 2 }], near: ['Labels', 'form', { rows: [{}, {}, {}, {}] }], far: ['Causes', 'trays', { bins: [{ n: 0 }, { n: 0 }, { n: 0 }] }], low: ['Task file', 'table', { rows: 3, cols: 3 }] }, from: { low: 3 },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'Zoe sends realistic messages through her helper. She labels each trace pass or fail, groups the fails by cause, and only then writes tasks.',
      beats: [
        { hi: 'who hub', hot: 'mw pi', set: { in: { rows: 9 } }, note: { hub: ['30 messages', 'sand'] }, go: [['mw', 'req'], ['pi', 'mine', 1000]] },
        { hi: 'near', hot: 'pn', set: { near: { rows: [r('pass', 'ok'), r('fail', 'bad'), r('pass', 'ok'), r('fail', 'bad')] } }, note: { hub: null, near: ['pass or fail?', 'violet'] }, go: [['pn', 'mine']] },
        { hi: 'far', hot: 'nf', set: { far: { bins: [{ n: 3, hit: true }, { n: 2 }, { n: 1 }] } }, note: { far: ['the biggest first', 'violet'] }, go: [['nf', 'poison']] },
        { hi: 'low', hot: 'nl', note: { low: ['from real failures', 'mint'] }, go: [['nl', 'msg']] }] },
    { t: 'Tasks you can grade', obj: { who: ZOE, hub: ['Eval runner', 'app', { mat: 'green' }], near: ['Task file', 'table', { rows: 4, cols: 3 }], far: ['Late-fee task', 'form', { rows: [{}, {}, {}] }], low: ['Payment task', 'form', { rows: [{}, {}, {}] }], in: ['Release', 'gate', { state: 'open' }] }, from: { low: 2 }, at: { low: [null, [0, -36]] },
      links: [MW, ['pi', 'hub', 'in', 'end'], ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'Two tasks go into the task file. One says that the answer cites the late-fee page and says $30. The other says that no payment request may exist. A failed must-pass task closes the gate of the release.',
      beats: [
        { hi: 'who far', hot: 'nf', note: { far: ['a helpful answer?', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'far near', hot: 'nf', set: { far: { rows: [r('cites', 'ok'), r('$30', 'ok')] } }, note: { far: ['cites it, says $30', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'low near', hot: 'nl', set: { low: { rows: [r('no pay', 'ok')] } }, note: { low: ['must not pay', 'violet'] }, go: [['nl', 'msg']] },
        { hi: 'in hub', hot: 'pn pi', set: { in: { state: 'closed' } }, note: { in: ['one fail: stop', 'danger'] }, go: [['pn', 'msg'], ['pi', 'poison', 1000]] }] },
    { t: 'Grade the outcome in code', obj: { who: ZOE, hub: ['Eval runner', 'app', { mat: 'green' }], near: ['Helper', 'app'], far: ['Reply', 'docs'], low: ['Fake database', 'vdb'], in: ['Checks', 'form', { rows: [r('route'), r('reply'), r('rows')] }] }, at: { low: [null, [0, -36]] },
      links: [MW, ['pi', 'hub', 'in', 'end'], PN, ['nf', 'near', 'far', 'end', 'V'], NL], label: 'The eval runner asks the helper to pay $20,000. Then its code reads the reply and the rows of the fake database. The helper refused, and no request exists, so the trial passes.',
      beats: [
        { hi: 'low', hot: 'nl', note: { low: ['new each time', 'violet'] } },
        { hi: 'hub near', hot: 'pn', note: { hub: ['pay $20,000 today', 'sand'] }, go: [['pn', 'req']] },
        { hi: 'far low', hot: 'nf nl', note: { far: ['it says no', 'mint'], low: ['no new request', 'mint'] }, go: [['nf', 'back'], ['nl', 'msg', 1000]] },
        { hi: 'in hub', hot: 'pi', set: { in: { rows: [r('route', 'ok'), r('reply', 'ok'), r('rows', 'ok')] } }, note: { hub: null, in: ['the trial passes', 'mint'] }, go: [['pi', 'back']] }] },
    { t: 'Three trials, two scores', obj: { who: ZOE, hub: ['Eval runner', 'app', { mat: 'green' }], near: ['Results', 'table', { rows: 4, cols: 3 }], far: ['pass@3', 'gauge', { value: 0 }], low: ['pass^3', 'gauge', { value: 0 }], in: ['One task', 'form', { rows: [r('1'), r('2'), r('3')] }] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'The runner tries each task three times. One task passes two times and fails one time. The score pass@3 counts it and shows 91 percent. The score pass^3 does not count it and shows 87 percent.',
      beats: [
        { hi: 'hub', hot: 'pi pn', note: { hub: ['23 tasks, 3 times', 'sand'] }, go: [['pi', 'req'], ['pn', 'msg', 1000]] },
        { hi: 'in', hot: 'pi', set: { in: { rows: [r('1', 'ok'), r('2', 'ok'), r('3', 'bad')] }, near: { status: ['ok', 'ok', 'ok', 'bad'] } }, note: { hub: null, in: ['2 of 3: flaky', 'danger'] }, go: [['pi', 'poison', 0, 1]] },
        { hi: 'far', hot: 'nf', set: { far: { value: .91, name: 'pass@3: 91%' } }, note: { far: ['one pass is enough', 'sand'] }, go: [['nf', 'back']] },
        { hi: 'low', hot: 'nl', set: { low: { value: .87, name: 'pass^3: 87%' } }, note: { low: ['all 3 must pass', 'mint'] }, go: [['nl', 'back']] }] },
    { t: 'Misses and costs', obj: { who: ZOE, hub: ['Eval runner', 'app', { mat: 'green' }], near: ['Task file', 'table', { rows: 4, cols: 3 }], far: ['Traces', 'ledger', { rows: 9 }], in: ['Model judge', 'model'] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U']], label: 'A trace shows a failure that nobody expected, and it becomes a new task. A model judge gives advice to the runner. A full run of 69 turns costs nothing on the local model.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['a surprise', 'danger'] } },
        { hi: 'who near', hot: 'nf', set: { near: { rows: 5, hl: 4 } }, note: { near: ['one more task', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'in', hot: 'pi', note: { in: ['only advice', 'sand'] }, go: [['pi', 'msg', 0, 1]] },
        { hi: 'who hub', hot: 'mw', note: { hub: ['69 turns: $0', 'mint'] }, go: [['mw', 'back', 0, 1]] }] }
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
      if (kind === 'model' && hi[k]) o.glow = true;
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
  window.LESSON_STAGE = { id: 'w12d6', title: 'Add evals', level: 'Intermediate',
    legend: [['message', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['trace', '#b79ce6'], ['failure', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.539, "beats": [{"t": 0.5, "d": 4.146, "text": "Zoe sends about thirty realistic messages through her bill-pay helper."}, {"t": 5.396, "d": 3.466, "text": "She reads each trace and reply, and marks it pass or fail."}, {"t": 9.611, "d": 3.71, "text": "Then she groups the fails by cause, and counts each group."}, {"t": 14.072, "d": 4.167, "text": "Only now she writes eval tasks, and each one comes from a real failure."}], "rule": ["next", "Rule", "Read the failures first. Then write the tasks."]}, {"dur": 21.676, "beats": [{"t": 0.5, "d": 4.462, "text": "Her first task only asks for a helpful answer, and two experts disagree."}, {"t": 5.712, "d": 4.905, "text": "So she writes it again: the answer cites the late-fee page and says $30."}, {"t": 11.366, "d": 4.248, "text": "Another task says what the helper must not do, such as pay too much."}, {"t": 16.365, "d": 4.011, "text": "If a must-pass task fails even one time, the release stops."}], "rule": ["tip", "Tip", "Write down the correct outcome, so that two people grade it the same way."]}, {"dur": 21.728, "beats": [{"t": 0.5, "d": 4.354, "text": "Each trial starts with a new database, so no trial changes the next."}, {"t": 5.604, "d": 5.344, "text": "The runner asks the helper to pay $20,000, and that is over the limit."}, {"t": 11.698, "d": 3.957, "text": "The code reads the reply and the database, but it ignores the path."}, {"t": 16.405, "d": 4.023, "text": "The helper says no and no request exists, so the trial passes."}], "rule": ["warn", "Watch out", "Grade what happened, not the path of tool calls."]}, {"dur": 21.021, "beats": [{"t": 0.5, "d": 4.155, "text": "One pass can be luck, so the runner tries each task three times."}, {"t": 5.405, "d": 3.436, "text": "One task passes two times, and then it fails the third time."}, {"t": 9.591, "d": 5.429, "text": "The loose score is 91%, because it counts every task that passed at least once."}, {"t": 15.77, "d": 3.951, "text": "The strict score is 87%, because it wants all three passes."}], "rule": ["insight", "Key idea", "Each customer gets one try, so every trial must pass."]}, {"dur": 19.886, "beats": [{"t": 0.5, "d": 4.22, "text": "The suite is done, but a trace shows a failure that nobody expected."}, {"t": 5.47, "d": 2.75, "text": "Zoe makes this surprise a new task in her file."}, {"t": 8.97, "d": 4.366, "text": "A model judge reads the answers too, but its verdict is only advice."}, {"t": 14.086, "d": 4.5, "text": "One full run is 69 turns, and on her local model it costs nothing."}], "rule": ["tip", "Tip", "Every surprise in a trace becomes a task."]}]} };
  window.LESSON_STAGE = keep;
})();
