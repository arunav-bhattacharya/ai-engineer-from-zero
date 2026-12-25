/* w13d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d6 · Fix what evals found: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w13d6.tour.json).
   Zoe -(-V)-> hub in each step. The hub is the tool or the page of the step: compare.py, the helper, the eval runner, the failure log;
   hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`; `who` and `in` stand at the right of the hub. The places are the same as in
   w12d2 to w13d2. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var OUT = { app: G.app, coins: function (x, y, o) { return G.coins(x, y, o.stacks); }, form: G.form, gate: G.gate, gauge: G.gauge, ledger: G.ledger, model: G.model, person: G.person, signpost: G.signpost, table: function (x, y, o) { return G.table(x, y, o.rows, o.cols); }, tool: G.tool };
  var DRAW = { app: D.App, coins: D.Coins, form: D.Form, gate: D.Gate, gauge: D.Gauge, ledger: D.Ledger, model: D.Model, person: D.Person, signpost: D.Signpost, table: D.Table, tool: D.Tool };
  var TOP = { app: 44, coins: 46, form: 34, gate: 40, gauge: 42, ledger: 40, model: 40, person: 62, signpost: 34, table: 44, tool: 34 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], IP = ['pi', 'in', 'hub', 'end'];
  var STEP = [
    { t: 'Price every failure', obj: { who: ZOE, hub: ['compare.py', 'app', { mat: 'green' }], near: ['Open failures', 'form', { rows: [r('late fee', 'bad'), r('maximum', 'bad'), r('Bitcoin', 'bad')] }], far: ['How often', 'gauge', { value: .2 }], low: ['Its cost', 'coins', { stacks: [3, 6] }], in: ['The order', 'form', { rows: [r('1'), r('2'), r('3')] }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], at: { low: [null, [0, -34]] }, label: 'Three failures are open: the late fee, the maximum payment and Bitcoin. A script multiplies how often each one fails by its cost, and puts the most expensive one first.',
      beats: [
        { hi: 'near', hot: 'mw', note: { near: ['three are open', 'danger'] }, go: [['mw', 'msg']] },
        { hi: 'far', hot: 'nf', set: { far: { value: .9 } }, note: { far: ['1 in 3, or always', 'violet'] }, go: [['nf', 'msg']] },
        { hi: 'low hub', hot: 'nl pn', note: { low: ['times the price', 'violet'] }, go: [['nl', 'msg'], ['pn', 'msg', 1000]] },
        { hi: 'in', hot: 'pi', set: { in: { rows: [r('$20'), r('$20'), r('$6.67')] } }, note: { in: ['highest first', 'mint'] }, go: [['pi', 'back']] }] },
    { t: 'Missing or broken rule', obj: { who: ZOE, hub: ['Helper', 'app'], near: ['The prompt', 'form', { rows: [r('allowed?', 'bad'), r('real ids', 'ok')] }], far: ['Router', 'signpost'], low: ['Answer step', 'model'], in: ['Id check', 'gate', { state: 'closed' }] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'Zoe asks if she can pay with Bitcoin, and the router takes the wrong path, because the prompt has no rule for it. One new rule repairs that. The answer step breaks a rule that exists, so a check in code gives it one more try.',
      beats: [
        { hi: 'who far', hot: 'mw nf', ask: 'Can I pay with Bitcoin?', set: { far: { on: 1 } }, note: { far: ['the wrong path', 'danger'] }, go: [['mw', 'req'], ['nf', 'poison', 1000]] },
        { hi: 'near', hot: 'nf', set: { near: { rows: [r('allowed?', 'ok'), r('real ids', 'ok')] }, far: { on: 0 } }, note: { near: ['one new rule', 'mint'], far: ['the right path', 'mint'] }, go: [['nf', 'back']] },
        { hi: 'low', hot: 'nl', set: { low: { mat: 'orange' } }, note: { low: ['breaks a rule', 'danger'] }, go: [['nl', 'msg']] },
        { hi: 'in', hot: 'pi', note: { in: ['one more try', 'mint'] }, go: [['pi', 'poison'], ['pi', 'back', 1000, 1]] }] },
    { t: 'One change, one baseline', obj: { who: ZOE, hub: ['Eval runner', 'app', { mat: 'green' }], near: ['New run', 'table', { rows: 3, cols: 3 }], far: ['Baseline', 'table', { rows: 3, cols: 3, status: ['ok', 'ok', 'bad'] }], low: ['The flips', 'form', { rows: [r('fixed'), r('fixed'), r('broke')] }], in: ['One change', 'tool'] },
      links: [MW, IP, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'both', 'U'], ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -42]] }, label: 'Zoe makes one change and runs the same tasks again. The new run stands next to the baseline: 13 of 15 after 12 of 15. The list of flips shows two fixes and one new break.',
      beats: [
        { hi: 'in', hot: 'pi', note: { in: ['only this one', 'violet'] }, go: [['pi', 'msg']] },
        { hi: 'near far', hot: 'pn nf', set: { near: { status: ['ok', 'bad', 'ok'] } }, note: { far: ['12 of 15', 'sand'], near: ['13 of 15', 'mint'] }, go: [['pn', 'msg'], ['nf', 'msg', 1000]] },
        { hi: 'low', hot: 'nl', set: { low: { rows: [r('fixed', 'ok'), r('fixed', 'ok'), r('broke', 'bad')] } }, note: { low: ['one new break', 'danger'] }, go: [['nl', 'poison']] }] },
    { t: 'Keep every fixed failure', obj: { who: ZOE, hub: ['Eval runner', 'app', { mat: 'green' }], near: ['The suite', 'table', { rows: 3, cols: 3 }], far: ['Real traces', 'ledger', { rows: 8 }], low: ['The prompt', 'form', { rows: [r('rules'), r('examples')] }], in: ['Each change', 'gate', { state: 'closed' }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'none', 'V', '', 'cut']], at: { low: [null, [0, -42]] }, label: 'The suite runs at each change, with every failure that was fixed. New tasks come from real traces. No message of the suite goes into the prompt.',
      beats: [
        { hi: 'near in', hot: 'pn pi', set: { in: { state: 'open' }, near: { status: ['ok', 'ok', 'ok'] } }, note: { in: ['tested again', 'mint'] }, go: [['pn', 'msg'], ['pi', 'back', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['30 traces', 'violet'], near: ['8 new tasks', 'violet'] }, go: [['nf', 'mine']] },
        { hi: 'near', hot: 'pn', set: { near: { status: ['ok', 'bad', 'ok'] } }, note: { near: ['the score can drop', 'sand'] }, go: [['pn', 'poison']] },
        { hi: 'low', hot: '', note: { low: ['never copy a task', 'danger'] } }] },
    { t: 'Log the numbers', obj: { who: ZOE, hub: ['Failure log', 'form', { rows: [r('symptom'), r('cause'), r('fix'), r('guard')] }], near: ['The result', 'gauge', { value: .4 }], far: ['Before', 'table', { rows: 3, cols: 1, status: ['ok', 'ok', 'bad'] }], low: ['After', 'table', { rows: 3, cols: 1 }], in: ['README', 'form', { rows: [r('what', 'ok'), r('results'), r('limits', 'ok')] }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'Zoe writes the symptom, the cause, the fix and the guard into the failure log. Before the fix, 2 of 3 trials pass, and after it 3 of 3. The same numbers go into the README, with the count of the tasks.',
      beats: [
        { hi: 'who hub', hot: 'mw', set: { hub: { rows: [r('symptom', 'ok'), r('cause', 'ok'), r('fix', 'ok'), r('guard', 'ok')] } }, note: { hub: ['four lines', 'violet'] }, go: [['mw', 'msg']] },
        { hi: 'far low', hot: 'nf nl', set: { low: { status: ['ok', 'ok', 'ok'] }, near: { value: .12 } }, note: { far: ['2 of 3', 'danger'], low: ['3 of 3', 'mint'] }, go: [['nf', 'msg'], ['nl', 'back', 1000]] },
        { hi: 'near', hot: 'pn', note: { near: ['87% on 15 tasks', 'mint'] }, go: [['pn', 'msg']] },
        { hi: 'in', hot: 'pi', set: { in: { rows: [r('what', 'ok'), r('results', 'ok'), r('limits', 'ok')] } }, note: { hub: null, in: ['the same words', 'mint'] }, go: [['pi', 'msg']] }] }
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
      if (kind === 'signpost') o.arms = ['-U', phone ? 'V' : '-V', phone ? 'U' : 'V'].map(function (d, i) { return { dir: d, on: o.on === i }; });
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
  window.LESSON_STAGE = { id: 'w13d6', title: 'Fix what evals found', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['trace', '#b79ce6'], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.677, "beats": [{"t": 0.5, "d": 4.417, "text": "Zoe's evals show three failures, and she can fix only one at a time."}, {"t": 5.667, "d": 4.655, "text": "The late-fee answer fails one time in three, and the other two fail each time."}, {"t": 11.072, "d": 4.427, "text": "So a script multiplies how often a task fails by what the failure costs."}, {"t": 16.249, "d": 2.128, "text": "The most expensive failure comes first."}], "rule": ["insight", "Key idea", "Count times cost decides the order."]}, {"dur": 19.14, "beats": [{"t": 0.5, "d": 4.335, "text": "The Bitcoin question takes the wrong path, because nobody wrote a rule for it."}, {"t": 5.585, "d": 3.146, "text": "So the cheapest fix is one new rule in the prompt."}, {"t": 9.481, "d": 3.873, "text": "The invented source is different: the rule is there, and the model breaks it."}, {"t": 14.104, "d": 3.736, "text": "Code already catches that, so it now gives the model one more try."}], "rule": ["tip", "Rule", "Write a missing rule into the prompt. Catch a broken rule in code."]}, {"dur": 14.968, "beats": [{"t": 0.5, "d": 4.371, "text": "Zoe changes only one thing, and runs the same tasks again."}, {"t": 5.621, "d": 3.257, "text": "Then she puts the new run next to the old one, her baseline."}, {"t": 9.628, "d": 4.04, "text": "The score goes up by one, but it can hide two fixes and a new break."}], "rule": ["warn", "Rule", "Read the flips before the score."]}, {"dur": 19.462, "beats": [{"t": 0.5, "d": 4.376, "text": "The fixed failure stays in the suite, and it is tested again at each change."}, {"t": 5.626, "d": 4.452, "text": "Zoe also reads thirty real traces, and she makes eight new tasks."}, {"t": 10.828, "d": 3.363, "text": "The score can drop then, because new tasks find new failures."}, {"t": 14.941, "d": 3.221, "text": "But no task goes into the prompt, or the test means nothing."}], "rule": ["warn", "The trap", "A model that has seen the answers always looks better."]}, {"dur": 20.118, "beats": [{"t": 0.5, "d": 4.21, "text": "Zoe writes four lines: the symptom, the cause, the fix and the guard."}, {"t": 5.46, "d": 4.174, "text": "Then she adds the trials: two of three before, and three of three after."}, {"t": 10.384, "d": 4.119, "text": "She gives each score its size, so she names the fifteen tasks too."}, {"t": 15.253, "d": 3.566, "text": "The same sentence goes into the README, and later into an interview."}], "rule": ["insight", "Key idea", "A score without the count of its tasks says little."]}]} };
  window.LESSON_STAGE = keep;
})();
