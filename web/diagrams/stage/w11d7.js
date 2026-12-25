/* w11d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d7 · Review: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w11d7.tour.json).
   The place `hub` is her own model (step 4: the label job, step 5: the training run, step 6: half a page). Olivia (`who`) stands at its right side, over the
   customer or the test (`right`). At its left side is the chain `src` -> `mid`, and below it the place `low`, which changes from step to step.
   `cut`: the link that stops to work from the second beat of the step. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of Olivia, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-268, -208, 492, 360], hub: [34, 0], who: [146, -56], right: [146, 56], mid: [-78, -56], src: [-190, -112], low: [-78, 56], ask: [92, -150, 190, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 3], who: [-126, 66], right: [126, 66], mid: [112, -53], src: [0, -109], low: [-112, -53], ask: [-92, 170, 150, 'tl'] }
  };
  var WHO = ['Olivia', { role: 'customer', cut: 'bob', wears: 'cardigan', hair: '#7C3F2A', shirt: '#3F6B7A', legs: '#4A4F5E', skin: 'light' }];
  var STEPS = ['Three questions, three screens', 'Screen two: the wait times', 'How many customers fit?', 'Screen three: the shutdown list', 'A run that goes on after a crash', 'Half a page']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 4, 3];
  // a note of `src`, `mid` and `low` stands this far above its object on the phone, and a note of `low` this far left of it on a laptop
  var UP = { table: 38, brick: 34, docs: 38, gpu: 40, form: 32, model: 36, stopwatch: 26, globe: 44 }, LEFT = { gpu: 50, docs: 36, stopwatch: 28, globe: 36 };
  var rows = ['table', 'Clean rows', { rows: 3, cols: 2 }, [3, 2]], add = ['brick', 'Adapter', { k: 2, mat: 'green' }, [2]], model = ['model', 'Her own model', { mat: 'blue' }];
  var user = ['person', 'A customer', { role: 'person', face: 'left' }];
  var marks = [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }];
  var chain = [['sm', 'src', 'mid'], ['mh', 'mid', 'hub'], ['oh', 'who', 'hub'], ['rh', 'right', 'hub', 'both'], ['lh', 'low', 'hub']];
  var MAP = [
    { src: rows, mid: add, hub: model, right: user, low: ['form', 'Test questions', function (b) { return { rows: b ? marks : [{}, {}, {}, {}] }; }], links: chain,
      hot: [['oh'], ['lh'], ['sm', 'mh'], ['rh']], hi: [['who'], ['low', 'hub'], ['src', 'mid'], ['right', 'hub']],
      notes: [[1, 'low', '1. a long prompt', 'violet'], [2, 'mid', '2. a habit', 'mint'], [3, 'hub', '3. how fast?', 'mint']], says: [[0, 'Our own model for the labels?']],
      go: [[['oh', 'req']], [['lh', 'mine']], [['sm', 'msg'], ['mh', 'back', 900]], [['rh', 'req'], ['rh', 'back', 900, true]]],
      label: 'Olivia asks if the company needs its own model. She tests a good prompt first, then she trains an adapter on clean rows, and then the model serves a customer.' },
    { src: rows, mid: add, hub: model, right: user, low: ['stopwatch', ['Time of each stage', 'Timer'], function (b) { return { value: b ? .7 : .2 }; }], links: chain,
      hot: [['rh'], ['lh'], ['oh', 'rh']], hi: [['right'], ['low'], ['who', 'hub']],
      notes: [[0, 'hub', 'a slow first word', 'danger', 1], [1, 'low', 'the prompt is long', 'violet', null, 'a long prompt'], [2, 'hub', 'a shorter prompt', 'mint']], says: [],
      go: [[['rh', 'req']], [['lh', 'mine']], [['oh', 'mine'], ['rh', 'back', 900, true]]],
      label: 'A customer waits a long time for the first word. A stopwatch measures each stage and finds the long prompt. Olivia makes the prompt shorter, and the first word comes fast.' },
    { src: rows, mid: add, hub: ['model', 'Gemma 3 4B', { mat: 'blue' }], right: user, low: ['gpu', 'GPU memory', {}], links: chain,
      hot: [['rh', 'lh'], ['lh'], ['lh', 'rh']], hi: [['right', 'low'], ['low'], ['hub', 'low']],
      notes: [[0, 'low', 'weights + notes', 'sand', 0], [0, 'hub', '32k tokens of text', 'sand', 1], [1, 'low', 'cache: 4,352 MiB', 'danger', 1], [2, 'low', 'cache: 756 MiB', 'mint'], [2, 'hub', 'window layers', 'mint']], says: [],
      go: [[['rh', 'req'], ['lh', 'mine', 900, true]], [['lh', 'heavy', 0, true]], [['lh', 'back', 0, true], ['rh', 'back', 900, true]]],
      label: 'A customer sends a long text of 32 thousand tokens. The cache in the memory of the GPU needs 4,352 MiB if each layer keeps all of it, and 756 MiB if most layers keep only a window.' },
    { src: add, mid: model, hub: ['app', 'Label job', {}], right: user, low: ['globe', 'Vendor model', {}],
      links: [['sm', 'src', 'mid'], ['mh', 'mid', 'hub', 'both'], ['oh', 'who', 'hub'], ['rh', 'right', 'hub', 'both'], ['lh', 'low', 'hub', 'both']],
      cut: 'lh', hot: [['lh'], ['lh'], ['sm', 'mh', 'rh']], hi: [['low'], ['low'], ['src', 'mid']],
      notes: [[0, 'low', 'on the list?', 'sand', 0], [1, 'low', 'stops in January', 'danger', null, 'stops: 2027'], [2, 'mid', 'stays', 'mint']], says: [],
      go: [[['lh', 'req', 0, true], ['lh', 'back', 900]], [], [['mh', 'req', 0, true], ['mh', 'back', 900]]],
      label: 'The label job calls a model of the vendor, and the vendor sets the date on which it stops, for example in January 2027. Her own model and its adapter stay.' },
    { src: ['docs', 'Support logs', {}], mid: rows, hub: ['gpu', 'Training run', {}], right: ['form', 'Test rows', function (b) { return { rows: b > 2 ? marks : [{}, {}, {}, {}] }; }], low: ['docs', 'Saved file', {}],
      links: [['sm', 'src', 'mid'], ['mh', 'mid', 'hub'], ['oh', 'who', 'hub'], ['rh', 'hub', 'right', 'both'], ['lh', 'hub', 'low', 'both']],
      hot: [['mh', 'lh'], [], ['lh'], ['rh', 'oh']], hi: [['low'], ['hub'], ['low', 'hub'], ['who', 'right']],
      notes: [[0, 'low', 'each 20 steps', 'violet', 1], [1, 'hub', 'stops at step 45', 'danger', 1], [2, 'low', 'step 40', 'mint'], [2, 'hub', 'goes on', 'mint']], says: [[3, 'Is it better than the old one?']],
      go: [[['mh', 'msg'], ['lh', 'mine', 900]], [], [['lh', 'back', 0, true]], [['rh', 'mine'], ['rh', 'back', 900, true]]],
      label: 'A training run saves a file each 20 steps. It stops at step 45, and a new try loads the file of step 40 and goes on. Olivia uses the new adapter only if it gets a better score on the test rows.' },
    { src: add, mid: model, hub: ['app', 'Label job', {}], right: ['form', 'Half a page', function (b) { return { rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }] }; }], low: ['globe', 'Vendor model', {}],
      links: [['sm', 'src', 'mid'], ['mh', 'mid', 'hub', 'both'], ['oh', 'who', 'hub', 'both'], ['rh', 'hub', 'right'], ['lh', 'low', 'hub', 'both']],
      hot: [['oh', 'rh'], ['sm', 'mh'], ['lh']], hi: [['who', 'right'], ['src', 'mid', 'hub'], ['low']],
      notes: [[0, 'who', 'three numbers', 'violet'], [1, 'mid', 'does the labels', 'mint'], [2, 'low', 'hard questions', 'sand']], says: [],
      go: [[['oh', 'req'], ['rh', 'mine', 900]], [['sm', 'back'], ['mh', 'back', 900]], [['lh', 'req', 0, true], ['lh', 'back', 900]]],
      label: 'Olivia writes half a page with three lines. The label job moves to her own model with its adapter, and the hard questions stay with the model of the vendor.' }
  ];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide']), M = MAP[s], hi = {}, O = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    M.hi[b].forEach(function (k) { hi[k] = true; });
    if (F.move && F.move[s]) Object.assign(F, F.move[s]);
    var keys = ['src', 'who', 'mid', 'hub', 'low', 'right'].filter(function (k) { return M[k] || k === 'who'; });
    var spec = function (k) { return M[k] || ['person', WHO[0], {}]; };
    keys.forEach(function (k) { var g = spec(k)[3] || []; O[k] = G[spec(k)[0]].apply(null, [F[k][0], F[k][1]].concat(g)); });
    var links = M.links.map(function (l) { return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: M.cut === l[0] && b >= 1 ? 'cut' : M.hot[b].indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg; }).join('');
    var ents = keys.map(function (k) {
      var c = spec(k), kind = c[0], o = typeof c[2] === 'function' ? c[2](b, phone) : c[2] || {};
      o = Object.assign({ x: F[k][0], y: F[k][1], highlight: hi[k] }, k === 'who' ? Object.assign({ face: phone ? 'right' : 'left' }, WHO[1]) : o);
      if (kind === 'model') o.glow = hi[k];
      return D[kind.charAt(0).toUpperCase() + kind.slice(1)](o);
    }).join('');
    // the place of a name: under the object; a chart is not upright, so its name stands a little off the outline
    var spot = function (k) { var o = O[k]; return spec(k)[0] === 'odds' ? [o.x - 20, o.y + 57] : [o.x, G.under(o)]; };
    var over = keys.map(function (k) { var c = spot(k), t = spec(k)[1]; return P({ x: c[0], y: c[1], text: typeof t === 'string' ? t : t[phone ? 1 : 0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    // a note: [beat, place, text, tone, last beat, text on the phone]
    (M.notes || []).forEach(function (q) {
      if (!at(q[0]) || q[4] != null && b > q[4]) return;
      var k = q[1], o = O[k], kind = spec(k)[0], text = phone && q[5] || q[2], c = spot(k), x = c[0], y = c[1] + 23;
      if (phone && (k === 'src' || k === 'mid' || k === 'low')) { x = o.x; y = o.y - (UP[kind] || 38); }
      if (!phone && k === 'mid') { x = o.x + 28 + wide(text) / 2; y = o.y - 18; }
      if (!phone && k === 'low' && kind !== 'odds') { x = o.x - (LEFT[kind] || 36) - wide(text) / 2; y = o.y + 30; }
      if (!phone && k === 'low' && kind === 'odds') { x = o.x - 54 - wide(text) / 2; y = o.y - 12; }   // beside the first bar
      if (k === 'who') { x = o.x; y = o.y - (phone ? 42 : 48); }   // over the head
      if (phone) x = Math.max(-168 + wide(text) / 2, Math.min(168 - wide(text) / 2, x));
      over += '<g class="' + (now(q[0]) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: q[3] }) + '</g>';
    });
    // a bubble: [beat, text, last beat]
    (M.says || []).forEach(function (q) {
      var w = F.ask;
      if (at(q[0]) && (q[2] == null || b <= q[2])) over += S({ x: w[0], y: w[1], text: q[1], tone: 'ask', tail: w[3], max: w[2], hold: phone, enter: now(q[0]) });
    });
    // the dots: [link, kind, delay, back]
    (M.go[b] || []).forEach(function (q, i) { pk += K({ id: 'p' + i, kind: q[1] }); anims.push([q[0], 'p' + i, { duration: 900, delay: q[2] || 0, back: !!q[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + M.label };
  }
  window.LESSON_STAGE = { id: 'w11d7', title: 'Review', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer or adapter', '#9fd28f'], ['row of data', '#efb041', 1], ['retired', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.513, "beats": [{"t": 0.5, "d": 3.532, "text": "Olivia asks if the label job needs a model of its own."}, {"t": 4.782, "d": 2.984, "text": "A test run says how good it is, first with a long prompt."}, {"t": 8.516, "d": 3.427, "text": "For the last mistakes, clean rows train an adapter."}, {"t": 12.693, "d": 3.519, "text": "Now a customer can use it, and the next question is the speed."}], "rule": ["next", "Rule", "Send facts with the question. Train only habits."]}, {"dur": 12.957, "beats": [{"t": 0.5, "d": 2.918, "text": "One customer waits long for the first word."}, {"t": 4.168, "d": 3.772, "text": "Olivia looks at the time of each stage, and the reading takes most of it."}, {"t": 8.69, "d": 2.966, "text": "She cuts the prompt, and the first word comes fast."}], "rule": ["tip", "Tip", "Slow words after the first one have another cause: the weights travel too slowly."]}, {"dur": 14.851, "beats": [{"t": 0.5, "d": 3.814, "text": "The card holds the weights one time, and notes for each customer."}, {"t": 5.064, "d": 4.204, "text": "If all layers keep the full text, the notes of one customer are very large."}, {"t": 10.018, "d": 3.533, "text": "With a window in most layers, they are almost six times smaller."}], "rule": ["insight", "Key idea", "Memory = the weights + the notes of all customers."]}, {"dur": 14.1, "beats": [{"t": 0.5, "d": 3.016, "text": "The label job also calls a model of the vendor."}, {"t": 4.266, "d": 4.33, "text": "On the list, this model has a date in January, and then the calls fail."}, {"t": 9.346, "d": 3.454, "text": "The model of Olivia and its adapter have no such date."}], "rule": ["warn", "Watch out", "Read the list of your vendor before you write a model name into code."]}, {"dur": 15.951, "beats": [{"t": 0.5, "d": 2.625, "text": "The training saves a file every 20 steps."}, {"t": 3.875, "d": 2.339, "text": "At step 45, the computer stops."}, {"t": 6.964, "d": 3.807, "text": "The next try takes the file of step 40, so only five steps are lost."}, {"t": 11.521, "d": 3.13, "text": "At the end, the new adapter must beat the old one in the test."}], "rule": ["next", "Rule", "A heartbeat without a saved file does not help."]}, {"dur": 13.35, "beats": [{"t": 0.5, "d": 4.054, "text": "Olivia writes three lines: how good, how fast, how long."}, {"t": 5.304, "d": 4.043, "text": "The label job moves to her own model, and the adapter goes with it."}, {"t": 10.097, "d": 1.953, "text": "The hard questions stay with the vendor."}], "rule": ["next", "Rule", "One number for each line, and one line for the risk."]}]} };
  window.LESSON_STAGE = keep;
})();
