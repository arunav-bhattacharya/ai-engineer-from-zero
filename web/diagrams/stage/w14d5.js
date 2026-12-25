/* w14d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d5 · Coding drill: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w14d5.tour.json).
   It shows how a drill works: Zoe -(-V)-> hub (her code) -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`; `in` is the interviewer or the clock.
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
  var OUT = { app: G.app, docs: G.docs, form: G.form, ledger: G.ledger, person: G.person, stopwatch: G.stopwatch, table: function (x, y, o) { return G.table(x, y, o.rows, o.cols); }, tool: G.tool };
  var DRAW = { app: D.App, docs: D.Docs, form: D.Form, ledger: D.Ledger, person: D.Person, stopwatch: D.Stopwatch, table: D.Table, tool: D.Tool };
  var TOP = { app: 44, docs: 34, form: 34, ledger: 36, person: 54, stopwatch: 40, table: 40, tool: 34 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOSS = ['Interviewer', 'person', { role: 'person', cut: 'short', hair: '#8C9099', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', glasses: true }];   // the same person in w14d1 to w14d5
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var BOT = { role: 'bot', face: 'right' };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'in', 'hub'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'far', 'near', 'end', 'U'], NL = ['nl', 'low', 'near', 'end', 'U'];
  var tests = function (a, b, c) { return [r('test 1', a), r('test 2', b), r('test 3', c)]; };
  var CODE = ['Her code', 'app'];
  var STEP = [
    { t: 'Four kinds of coding round', obj: { who: ZOE, hub: CODE, near: ['The tests', 'form', { rows: tests() }], far: ['An agent', 'person', BOT], low: ['A spec', 'docs'], in: BOSS },
      links: [MW, PI, PN, NF, NL], label: 'The interviewer gives Zoe real work: for example a spec that grows in levels, or an agent with wrong answers. She practices with four short drills, and each one has its own tests.',
      beats: [
        { hi: 'in who', hot: 'pi mw', note: { in: ['real work', 'sand'] }, go: [['pi', 'req'], ['mw', 'req', 1000, 1]] },
        { hi: 'far low', hot: 'nf nl', note: { low: ['grows in levels', 'violet'], far: ['wrong answers', 'danger'] }, go: [['nl', 'req'], ['nf', 'poison']] },
        { hi: 'near', hot: 'pn', note: { near: ['4 short drills', 'mint'] }, go: [['pn', 'msg', 0, 1]] }] },
    { t: 'One red test at a time', obj: { who: ZOE, hub: CODE, near: ['The tests', 'form', { rows: tests() }], far: ['The task', 'docs'], low: ['The clock', 'stopwatch', { value: .1 }], in: BOSS },
      links: [MW, PI, PN, NF, NL], label: 'Zoe reads the task first and says it back to the interviewer. She runs one test, and it fails. She writes the smallest code that passes it. Then she takes the next test and watches the clock.',
      beats: [
        { hi: 'far who', hot: 'mw pi', note: { far: ['read this first', 'sand'] }, go: [['mw', 'msg'], ['pi', 'msg', 1000, 1]] },
        { hi: 'near', hot: 'pn', set: { near: { rows: tests('bad') } }, note: { near: ['one red test', 'danger'] }, go: [['pn', 'req'], ['pn', 'poison', 1000, 1]] },
        { hi: 'hub near', hot: 'mw pn', set: { near: { rows: tests('ok') } }, note: { near: ['green', 'mint'], hub: ['small change', 'mint'] }, go: [['mw', 'msg'], ['pn', 'back', 1000]] },
        { hi: 'near low', hot: 'pn nl', set: { near: { rows: tests('ok', 'bad') }, low: { value: .5 } }, note: { near: ['the next test', 'sand'], low: ['half time', 'violet'] }, go: [['pn', 'req']] }] },
    { t: 'Read what the assistant writes', obj: { who: ZOE, hub: CODE, near: ['Assistant', 'person', BOT], far: ['Its import', 'form', { rows: [{}, {}] }], low: ['Current docs', 'docs'], in: BOSS }, at: { near: [[0, -58], [0, -54]] },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'end', 'V'], NL], label: 'An assistant writes a part of the code. Its import line has an old name that version 2 does not know. Zoe checks the current docs and finds the new name. The interviewer grades this review.',
      beats: [
        { hi: 'near', hot: 'pn', note: { near: ['may help', 'sand'] }, go: [['pn', 'req'], ['pn', 'msg', 1000, 1]] },
        { hi: 'far', hot: 'nf', set: { far: { rows: [r('import', 'ok'), r('name', 'bad')] } }, note: { far: ['an old name', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'low who', hot: 'nl mw', note: { low: ['the new name', 'mint'] }, go: [['nl', 'msg']] },
        { hi: 'in who', hot: 'mw pi', note: { in: ['grades the review', 'violet'] }, go: [['mw', 'msg'], ['pi', 'msg', 1000, 1]] }] },
    { t: 'Repair the tool first', obj: { who: ZOE, hub: CODE, near: ['The agent', 'person', BOT], far: ['Status tool', 'tool'], low: ['Payment list', 'table', { rows: 3, cols: 2 }], in: BOSS }, at: { near: [[0, -58], [0, -54]] },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'both', 'V'], ['nl', 'near', 'low', 'both', 'V']], label: 'The agent asks a status tool for a payment that does not exist. The tool returns None, and the agent says that the payment failed. Zoe repairs the tool: it returns a clear error. The agent then reads the payment list and names the real payment.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['returns None', 'sand'] }, go: [['nf', 'req'], ['nf', 'poison', 1000, 1]] },
        { hi: 'near', hot: 'pn', note: { near: ['says: it failed', 'danger'] }, go: [['pn', 'poison', 0, 1]] },
        { hi: 'who far', hot: 'mw nf', note: { near: null, far: ['a clear error', 'mint'] }, go: [['mw', 'msg'], ['nf', 'msg', 1000, 1]] },
        { hi: 'low near', hot: 'nl', set: { low: { hl: 1 } }, note: { low: ['real: PAY-0007', 'mint'], near: ['a true answer', 'mint'] }, go: [['nl', 'req'], ['nl', 'back', 1000, 1]] }] },
    { t: 'Four drills on the clock', obj: { who: ZOE, hub: CODE, near: ['The tests', 'form', { rows: tests() }], far: ['Model answer', 'docs'], low: ['Drill log', 'ledger', { rows: 2 }], in: ['The clock', 'stopwatch', { value: .1 }] },
      links: [MW, PI, PN, NF, ['nl', 'near', 'low', 'end', 'V']], label: 'Zoe runs a drill on a clock of 8 to 12 minutes. The script runs only the tests of this drill. A log keeps each try. Then she compares her code with the model answer.',
      beats: [
        { hi: 'in who', hot: 'mw pi', note: { in: ['8 to 12 min', 'violet'] }, go: [['mw', 'msg']] },
        { hi: 'near', hot: 'pn', set: { in: { value: .9 }, near: { rows: tests('ok', 'ok', 'ok') } }, note: { near: ['only this drill', 'sand'] }, go: [['pn', 'req']] },
        { hi: 'low', hot: 'nl', set: { low: { rows: 4 } }, note: { low: ['one line a try', 'mint'] }, go: [['nl', 'msg']] },
        { hi: 'far hub', hot: 'nf pn', note: { far: ['line by line', 'mint'] }, go: [['nf', 'msg'], ['pn', 'msg', 1000, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w14d5', title: 'Coding drill', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.042, "beats": [{"t": 0.5, "d": 3.961, "text": "In a coding round, the interviewer gives Zoe real work and a clock."}, {"t": 5.211, "d": 3.756, "text": "It can be a spec that grows in levels, or an agent with wrong answers."}, {"t": 9.717, "d": 4.025, "text": "So she practices with four short drills, and each one has its own tests."}], "rule": ["insight", "Key idea", "Practice each kind of round with a clock."]}, {"dur": 18.692, "beats": [{"t": 0.5, "d": 3.755, "text": "Zoe reads the task first, and she says it back in two sentences."}, {"t": 5.005, "d": 4.249, "text": "Then she runs one test, and it fails, because the code is not there yet."}, {"t": 10.004, "d": 3.368, "text": "She writes the smallest code that passes it, and the test turns green."}, {"t": 14.122, "d": 3.27, "text": "Then she takes the next test, and she keeps an eye on the clock."}], "rule": ["tip", "Tip", "Talk while you work, so that the interviewer hears your reasons."]}, {"dur": 17.976, "beats": [{"t": 0.5, "d": 3.456, "text": "In some rounds, an assistant may write a part of the code."}, {"t": 4.706, "d": 3.988, "text": "Here it writes an old name, and version 2 does not know it."}, {"t": 9.444, "d": 3.028, "text": "Zoe checks the current docs, and she finds the new name."}, {"t": 13.222, "d": 3.454, "text": "The interviewer grades this review, so she can explain each line."}], "rule": ["warn", "The trap", "\"The agent chose it\" is not an answer."]}, {"dur": 21.103, "beats": [{"t": 0.5, "d": 4.589, "text": "The agent asks for a payment that does not exist, and the tool returns None."}, {"t": 5.839, "d": 3.76, "text": "So the agent guesses, and it often says that the payment failed."}, {"t": 10.349, "d": 4.424, "text": "Zoe repairs the tool: now it returns a clear error and the next step."}, {"t": 15.522, "d": 4.281, "text": "With this error, the agent looks at the list, and it can name the real payment."}], "rule": ["insight", "Key idea", "Repair the tool first. Then add guards in code for the next fault."]}, {"dur": 18.148, "beats": [{"t": 0.5, "d": 3.388, "text": "Each drill has its own clock, from 8 to 12 minutes."}, {"t": 4.638, "d": 3.554, "text": "When Zoe stops, the script runs only the tests of this drill."}, {"t": 8.942, "d": 3.461, "text": "A log keeps each try, and it shows when she went over time."}, {"t": 13.153, "d": 3.695, "text": "Then she compares her code with the model answer, line by line."}], "rule": ["next", "Rule", "Open the model answer only after your own try."]}]} };
  window.LESSON_STAGE = keep;
})();
