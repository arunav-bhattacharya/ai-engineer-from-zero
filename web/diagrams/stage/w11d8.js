/* w11d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d8 · Inference optimization: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w11d8.tour.json). The math units are the hub. The memory of the chip (`mem`) sends the weights to them. Max (`who`) gets
   the words of the reply. Below stand the batch with its eight places (`low`) and one place that changes (`right`). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var FORM = {
    wide: { viewBox: [-254, -214, 492, 364], hub: [0, -26], who: [136, -94], mem: [-132, -92], low: [-132, 40], right: [122, 35], ask: [82, -178, 200, 'bl'] },
    phone: { viewBox: [-187, -206, 360, 384], hub: [0, 0], who: [112, -56], mem: [-104, -52], low: [-108, 54], right: [100, 50], ask: [40, -150, 200, 'bl'], move: { 3: { right: [104, 52] } } }
  };
  var STEPS = ['One trip for each token', 'Many users, one trip', 'The wait at noon', 'The knee and the price', 'Shorter trips, fewer trips', 'When the memory is full']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var ORDER = ['mem', 'who', 'hub', 'low', 'right'], GEO = {}, NAMEDY = { Odds: -18 };
  var ALWAYS = { who: ['Person', 'Max', { role: 'customer', beard: true, hair: '#241D1B', shirt: '#6484B4', skin: '#A97C5F' }], hub: ['Model', 'Math units', { mat: 'blue' }],
    mem: ['Gpu', 'Memory', { memory: [{ f: .35, mat: 'purple' }] }] };
  var UP = [0, -40], chain = [['mh', 'mem', 'hub'], ['hw', 'hub', 'who', 'both'], ['hl', 'low', 'hub', 'both'], ['hr', 'hub', 'right', 'both']];
  // the batch: eight places in four rows, and `busy` rows are taken
  var batch = function (name, busy) { return ['Table', name, function (b) { var n = busy[b], l = []; while (n--) l.push(n); return { rows: 4, cols: 2, header: false, hl: l }; }, [4, 2]]; };
  var MAP = [
    { links: chain, hot: [['hw'], ['mh', 'hw'], ['mh']], hi: [['who'], ['mem'], ['hub']],
      says: [[0, 'ask', 'Why is my payment pending?', 'ask']], notes: [[1, 'mem', '16 GB each time', 'violet', null, null, UP], [2, 'hub', 'wait for the memory', 'danger']],
      go: [[['hw', 'req', 0, true]], [['mh', 'mine'], ['hw', 'back', 1000]], [['mh', 'mine'], ['mh', 'mine', 500]]],
      label: 'Max asks the chat of his bank about his payment. For each token, all the weights travel from the memory to the math units, so the math units wait.' },
    { low: batch('Batch: 8 places', [4, 1, 4]), links: chain, hot: [['mh', 'hl'], ['mh', 'hl'], ['mh', 'hl']], hi: [['low'], ['low'], ['low']],
      notes: [[0, 'low', 'one trip for all 8', 'violet', 0], [1, 'low', '6 places are empty', 'danger', 1], [2, 'low', 'all places stay full', 'mint']],
      go: [[['mh', 'mine'], ['hl', 'back', 1000, true]], [['mh', 'mine'], ['hl', 'back', 1000, true]], [['hl', 'req'], ['mh', 'mine', 1000], ['hl', 'back', 2000, true]]],
      label: 'Eight users share one trip of the weights. In a fixed batch, two of eight places are busy until the longest reply ends. In a continuous batch, all places stay full.' },
    { low: batch('Batch: 8 places', [4, 4, 4]), right: ['Stopwatch', 'First word', function (b) { return { value: [.45, .7, .7][b] }; }], links: chain, hot: [['hl'], ['hw'], ['hw']], hi: [['who'], ['hub'], ['who']],
      notes: [[0, 'who', 'in the queue', 'danger', 1, null, [0, -52]], [1, 'right', 'queue + reading', 'sand'], [2, 'who', 'fast again', 'mint', null, null, [0, -52]]],
      go: [[['hl', 'back', 0, true]], [['hw', 'req', 0, true], ['hr', 'back', 1000]], [['hw', 'back'], ['hw', 'back', 400], ['hw', 'back', 800]]],
      label: 'All eight places are taken, so Max waits in the queue. Then the chip reads his question. The time to the first word is the queue plus the reading. After that, the words come fast.' },
    { low: batch('Batch: 8 places', [1, 4, 4]), links: chain, hot: [['hl'], ['hl', 'hr'], ['hl', 'hr']], hi: [['low'], ['right'], ['right']],
      right: ['Odds', 'Tokens in a second', function (b, phone) { return { axis: 'U', gap: 1.6, max: phone ? 24 : 38, pct: false, pick: b ? 1 : -1, mat: 'purple', bars: [['2', 62], ['8', 180], ['16', 182]].map(function (r, i) { return { label: r[0], p: i <= b ? r[1] / 182 : 0, t: '' }; }) }; }, [3, 1.6, 'U']],
      notes: [[0, 'low', '2 users', 'violet', 0], [1, 'low', '8 users: full', 'mint', 1], [2, 'low', '16 users: 8 wait', 'danger'], [2, 'right', 'first word: 3 s', 'danger']],
      go: [[['hl', 'req'], ['hl', 'back', 1000, true]], [['hl', 'req'], ['hl', 'req', 300], ['hr', 'back', 1000]], [['hl', 'req'], ['hl', 'req', 300], ['hr', 'back', 1000]]],
      label: 'A load test with 2, 8 and 16 users. The tokens in a second go up to eight users and then stay the same. With 16 users, eight of them wait, and the first word takes 3 seconds.' },
    { low: batch('Batch: 8 places', [4, 4, 4]), right: ['Model', 'Small model', { mat: 'orange' }, [], 1], links: chain, hot: [['mh'], ['hr'], ['mh', 'hr']], hi: [['mem'], ['right'], ['hub']],
      notes: [[0, 'mem', '4 bits: a quarter', 'mint', null, null, UP], [1, 'right', 'guesses 5 words', 'sand'], [2, 'hub', 'checks 5 in one trip', 'mint', null, null, [0, -34]]],
      go: [[['mh', 'mine']], [['hr', 'msg', 0, true], ['hr', 'msg', 300, true], ['hr', 'msg', 600, true]], [['mh', 'mine'], ['hw', 'back', 1000], ['hw', 'back', 1250], ['hw', 'back', 1500]]],
      label: 'Weights with four bits need a quarter of the bytes for each trip. A small model guesses the next five words, and the large model checks all five in one trip.' },
    { low: batch(function (b) { return b ? '32 users' : 'Batch'; }, [4, 4, 4]), right: ['Gpu', 'Second chip', { memory: [{ f: .2, mat: 'purple' }] }, [], 2], links: chain, hot: [['mh'], ['hl'], []], hi: [['mem'], ['low', 'mem'], ['right']],
      mem: ['Gpu', 'Memory', function (b) { return { memory: [{ f: .3, mat: 'purple' }, { f: [.12, .33, .33][b], mat: 'yellow' }] }; }],
      notes: [[0, 'mem', 'weights + notes', 'violet', 0, null, UP], [1, 'mem', '17 GB of notes', 'danger', null, null, UP], [2, 'right', 'a full copy', 'mint']],
      go: [[['mh', 'mine'], ['mh', 'msg', 700, true]], [['hl', 'req'], ['mh', 'msg', 1000, true]], []],
      label: 'The memory of the chip holds the weights and the notes about each reply. With 32 users, the notes are larger than the weights. A second chip with a full copy takes the next users.' }
  ];
  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var M = MAP[s], F0 = FORM[phone ? 'phone' : 'wide'], F = Object.assign({}, F0, (F0.move || {})[s]), hi = {}, O = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    M.hi[b].forEach(function (k) { hi[k] = true; });
    // an object: [kind, name, what it shows (or a function of the beat), the numbers of its outline, its first beat]
    var spec = {}; ORDER.forEach(function (k) { var c = M[k] || ALWAYS[k]; if (c && at(c[4] || 0)) spec[k] = c; });
    var keys = ORDER.filter(function (k) { return spec[k]; });
    keys.forEach(function (k) { O[k] = G[GEO[spec[k][0]] || spec[k][0].toLowerCase()].apply(null, F[k].concat(spec[k][3] || [])); });
    var links = M.links.map(function (l) { return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: M.hot[b].indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg : ''; }).join('');
    var ents = keys.map(function (k) {
      var c = spec[k], o = typeof c[2] === 'function' ? c[2](b, phone) : c[2];
      return D[c[0]](Object.assign({ x: F[k][0], y: F[k][1], highlight: hi[k], enter: !!c[4] && now(c[4]) }, c[0] === 'Person' ? { face: F[k][0] < F.hub[0] ? 'right' : 'left' } : {}, c[0] === 'Model' ? { glow: hi[k] } : {}, o));
    }).join('');
    var spot = function (k) { return G.under(O[k]) + (NAMEDY[spec[k][0]] || 0); };
    var over = keys.map(function (k) { return P({ x: O[k].x, y: spot(k), text: typeof spec[k][1] === 'function' ? spec[k][1](b) : spec[k][1], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], half = function (t) { return (D.measure(t) * 11.5 * .9 / 10.5 + 16) / 2; };
    // a note: [first beat, object, text, tone, last beat, place, place on the phone]. place: under the name, or [dx, dy] from the object
    (M.notes || []).forEach(function (q) {
      if (!at(q[0]) || q[4] != null && b > q[4]) return;
      var o = O[q[1]], pl = phone ? q[6] : q[5], x = o.x + (pl ? pl[0] : 0), y = pl ? o.y + pl[1] : spot(q[1]) + 23, h = half(q[2]), V = phone ? FORM.phone.viewBox : FORM.wide.viewBox;
      x = Math.max(V[0] + 10 + h, Math.min(V[0] + V[2] - 10 - h, x));
      over += '<g class="' + (now(q[0]) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q[2], tone: q[3] }) + '</g>';
    });
    // a bubble: [first beat, place, text, tone, last beat]
    (M.says || []).forEach(function (q) {
      if (!at(q[0]) || q[4] != null && b > q[4]) return;
      var w = F[q[1]]; over += S({ x: w[0], y: w[1], text: q[2], tone: q[3], tail: w[3], max: w[2], hold: phone, enter: now(q[0]) });
    });
    // the dots: [link, kind, delay, back]
    (M.go[b] || []).forEach(function (q, i) { pk += K({ id: 'p' + i, kind: q[1] }); anims.push([q[0], 'p' + i, { duration: 1000, delay: q[2] || 0, back: !!q[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + M.label };
  }
  window.LESSON_STAGE = { id: 'w11d8', title: 'Inference optimization', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['weights', '#b79ce6'], ['token', '#9fd28f'], ['guess', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.388, "beats": [{"t": 0.5, "d": 2.8, "text": "Max asks the chat of his bank about his payment."}, {"t": 4.05, "d": 4.283, "text": "For each token of the reply, the chip reads the full model from its memory."}, {"t": 9.083, "d": 3.005, "text": "That trip takes the time, so the math units wait."}], "rule": ["insight", "Key idea", "The memory sets the speed of a reply. The math is ready almost at once."]}, {"dur": 16.502, "beats": [{"t": 0.5, "d": 4.134, "text": "Eight users can share the same trip, and this group is called a batch."}, {"t": 5.384, "d": 4.49, "text": "A fixed batch waits for its longest reply, so many places stay empty."}, {"t": 10.624, "d": 4.578, "text": "A continuous batch gives a free place to the next user after each token."}], "rule": ["tip", "Look for", "Continuous batching: users join and leave after every step."]}, {"dur": 14.152, "beats": [{"t": 0.5, "d": 3.887, "text": "At noon all eight places are taken, so Max waits in the queue."}, {"t": 5.137, "d": 3.819, "text": "Then the chip reads his question, and only now comes the first word."}, {"t": 9.705, "d": 3.147, "text": "After that, his words come as fast as in the morning."}], "rule": ["insight", "Key idea", "The time to the first token is the queue plus the reading of the prompt."]}, {"dur": 14.875, "beats": [{"t": 0.5, "d": 3.019, "text": "A load test adds more users, step by step."}, {"t": 4.269, "d": 3.994, "text": "Up to eight users, the chip makes more and more tokens in a second."}, {"t": 9.013, "d": 4.562, "text": "With 16 users, the tokens stay the same, but the first word takes 3 seconds."}], "rule": ["warn", "The trap", "A test with one user hides the queue. Count only the replies that come in time."]}, {"dur": 13.473, "beats": [{"t": 0.5, "d": 3.794, "text": "Weights with four bits need only a quarter of the bytes for each trip."}, {"t": 5.044, "d": 2.781, "text": "A small model can also guess the next five words."}, {"t": 8.575, "d": 3.598, "text": "The large model checks all five in one trip, and keeps the good ones."}], "rule": ["tip", "Rule", "Read fewer bytes for each step, or take fewer steps."]}, {"dur": 14.663, "beats": [{"t": 0.5, "d": 4.066, "text": "The chip also keeps notes about each reply, and they grow with each token."}, {"t": 5.316, "d": 3.87, "text": "With 32 users, these notes need more memory than the weights."}, {"t": 9.936, "d": 3.427, "text": "Then a second chip with its own copy takes the next users."}], "rule": ["next", "Next", "Write down the knee of your server, and plan for fewer users."]}]} };
  window.LESSON_STAGE = keep;
})();
