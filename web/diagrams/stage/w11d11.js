/* w11d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d11 · Long context without quadratic cost: the stage is the map of the page. Seven steps, with the names and the order of the seven
   parts (content/w11d11.tour.json). The chat model is the hub, with the customer (`who`) and the contract (`doc`). The grid (`grid`) shows what
   each token reads: one row for each token, and page two is the third column. At the lower right (`right`) stand the layers or the test. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var FORM = {
    wide: { viewBox: [-255, -214, 492, 364], hub: [10, -34], who: [122, -90], doc: [-130, -104], grid: [-112, 27], right: [126, 24], ask: [76, -188, 170, 'bl'], move: { 5: { grid: [-140, 41] }, 6: { grid: [-126, 34] } } },
    phone: { viewBox: [-186, -206, 372, 384], hub: [10, -10], who: [122, -66], doc: [-108, -69], grid: [-94, 42], right: [112, 41], ask: [30, -152, 170, 'bl'] }
  };
  var STEPS = ['The cost of looking back', 'A window of recent tokens', 'Reach past the window', 'Window layers, global layers', 'One fact, three places', 'When to send the full text', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3, 3, 3];
  var ORDER = ['doc', 'who', 'hub', 'right', 'grid'], GEO = { PairGrid: 'pairGrid', Layers: 'slab' }, NAMEDY = { PairGrid: 0 };
  var ALWAYS = { who: ['Person', 'Customer', { role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light' }], hub: ['Model', 'Contract app', { mat: 'blue' }], doc: ['Docs', 'Contract', {}] };
  var chain = [['hw', 'hub', 'who', 'both'], ['dh', 'doc', 'hub'], ['hg', 'hub', 'grid', 'both'], ['hr', 'hub', 'right', 'both']];
  // the layers of a model: three slabs, one above the other
  var DRAW = { Layers: function (o) { return [28, 14, 0].map(function (d, i) { return D.Slab({ x: o.x, y: o.y + d, a: o.a, t: 6, mat: ['purple', 'blue', 'slab'][i], highlight: o.highlight && !i }); }).join(''); } };
  var size = function (phone) { return phone ? 56 : 72; };
  // the grid of n tokens: a token reads the last w tokens, and the first k ones too
  var grid = function (name, f) {
    return ['PairGrid', name, function (b, phone) {
      var q = f(b), n = q[0], w = q[1], k = q[2] || 0, m = [];
      for (var i = 0; i < n; i++) { m.push([]); for (var j = 0; j < n; j++) m[i].push(j > i ? 0 : j > i - w ? 1 : j < k ? 2 : 0); }
      return { n: n, c: size(phone) / n, pat: m, row: q[3] ? n - 1 : -1 };
    }, function (phone) { return [8, size(phone) / 8]; }];
  };
  var DOC = [0, -36];
  var MAP = [
    { grid: grid('Reads of each token', function (b) { return b > 2 ? [16, 99] : [8, 99, 0, 1]; }).concat([2]), links: chain, hot: [['hw', 'dh'], ['dh'], ['hg'], ['hg']], hi: [['doc'], ['doc'], ['grid'], ['grid']],
      says: [[0, 'ask', 'Can I keep a dog?', 'ask']], notes: [[1, 'doc', 'page two: no dogs', 'danger', null, DOC, DOC], [1, 'hub', 'finds no rule', 'danger', 1], [2, 'grid', 'one row: one token', 'violet', 2], [3, 'grid', 'almost 4 times', 'danger']],
      go: [[['hw', 'req', 0, true], ['dh', 'msg', 1000]], [['dh', 'msg']], [['hg', 'req']], [['hg', 'req'], ['hg', 'req', 300]]],
      label: 'A customer asks the contract app about a dog. The app finds no rule, but page two of the contract has one. A grid shows that each token reads all tokens before it, so twice the text is almost four times the work.' },
    { grid: grid('A window of 4', function () { return [12, 4, 0, 1]; }), links: chain, hot: [['hg'], ['hg'], ['dh']], hi: [['grid'], ['grid'], ['doc']],
      notes: [[0, 'grid', 'only the last 4', 'violet', 0], [1, 'grid', '42 reads, not 78', 'mint'], [2, 'doc', 'page two: not read', 'danger', null, DOC, DOC]],
      go: [[['hg', 'req']], [['hg', 'req']], [['dh', 'poison']]],
      label: 'With a window of four, each of twelve tokens reads only the last four tokens: 42 reads, not 78. The last token does not read page two.' },
    { grid: grid(function (b) { return b ? 'Window + first 2' : 'A window of 4'; }, function (b) { return [12, 4, b ? 2 : 0]; }), right: ['Layers', 'Layers', function (b, phone) { return { a: phone ? 42 : 52 }; }, function (phone) { return [phone ? 42 : 52, 34]; }], links: chain, hot: [['hr'], ['hg'], ['dh']], hi: [['right'], ['grid'], ['doc']],
      notes: [[0, 'right', 'a weak trace', 'sand'], [1, 'grid', 'keeps it stable', 'mint'], [2, 'doc', 'dog rule: still lost', 'danger', null, DOC, DOC]],
      go: [[['hr', 'msg'], ['hr', 'msg', 500]], [['hg', 'req']], [['dh', 'poison']]],
      label: 'Each layer gives a summary to the next layer, so a weak trace of page two can arrive. Each token also reads the first two tokens, which keeps the model stable. The dog rule is still outside.' },
    { grid: grid('Global layer', function () { return [12, 99, 0, 1]; }), right: ['PairGrid', 'Window layer', function (b, phone) { return { n: 6, c: phone ? 5.5 : 7, pat: [0, 1, 2, 3, 4, 5].map(function (i) { return [0, 1, 2, 3, 4, 5].map(function (j) { return j <= i && j > i - 2 ? 1 : 0; }); }) }; }, function (phone) { return [6, phone ? 5.5 : 7]; }], links: chain, hot: [['hw'], ['hr'], ['hg', 'dh']], hi: [['hub'], ['right'], ['grid', 'doc']],
      notes: [[0, 'hub', 'two kinds of layers', 'sand', 0], [1, 'right', '29 of 34 layers', 'violet'], [2, 'grid', '5 of 34 layers', 'mint'], [2, 'doc', 'page two: read', 'mint', null, DOC, DOC]],
      go: [[], [['hr', 'req']], [['dh', 'msg'], ['hg', 'req', 1000]]],
      label: 'A new model has 34 layers. In 29 window layers, each token reads only the last tokens, so their memory stays small. In 5 global layers, each token reads everything, also page two.' },
    { grid: grid(function (b) { return b < 2 ? 'What the server reads' : 'The full text'; }, function (b) { return [12, b === 1 ? 4 : 99, 0, 1]; }).concat([1]), right: ['Form', 'Test', function (b) { return { rows: ['start', 'middle', 'end'].map(function (t, i) { return { label: t, mark: b < 1 ? '' : b < 2 && i < 2 ? 'bad' : 'ok' }; }) }; }], links: chain, hot: [['dh', 'hr'], ['hr', 'hg'], ['hr', 'hg']], hi: [['right', 'doc'], ['right', 'grid'], ['right', 'grid']],
      notes: [[0, 'doc', 'one fact, 3 places', 'violet', null, DOC, DOC], [1, 'right', 'found: 1 of 3', 'danger', 1], [2, 'right', 'found: 3 of 3', 'mint']],
      go: [[['dh', 'msg'], ['dh', 'msg', 400], ['dh', 'msg', 800]], [['hg', 'req'], ['hr', 'poison', 1000, true]], [['hg', 'req'], ['hr', 'back', 1000, true]]],
      label: 'A test puts one fact at the start, in the middle and at the end of a contract. When the server cuts the text, the model finds only the last fact. With the full text, it finds all three.' },
    { grid: ['Form', 'For a summary', { rows: [{ label: 'all', mark: 'ok' }] }], right: ['Form', 'Search', function (b) { return { rows: [{ label: 'page 2', mark: b > 0 ? 'ok' : '' }] }; }, null, 1], links: chain, hot: [['dh', 'hg'], ['dh', 'hr'], ['hr', 'hw']], hi: [['doc', 'grid'], ['right'], ['hub']],
      notes: [[0, 'doc', 'the full text', 'violet', 0, DOC, DOC], [1, 'right', 'only one page', 'mint'], [2, 'hub', 'a short text', 'mint'], [2, 'who', 'gets the rule', 'mint', null, [0, -34], [0, -34]]],
      go: [[['dh', 'msg'], ['hg', 'back', 1000]], [['hr', 'req'], ['hr', 'back', 1000, true]], [['hr', 'msg', 0, true], ['hw', 'back', 1000]]],
      label: 'For a summary, all pages go into the model. For one rule, a search takes only page two, and the customer gets the rule.' },
    { grid: ['Form', 'Question at the end', { rows: [{ label: 'text' }, { label: 'ask' }] }], right: ['Form', 'Quote', function (b) { return { rows: [{ label: 'no dogs', mark: b > 1 ? 'ok' : '' }] }; }, null, 1], links: chain, hot: [['hg'], ['hr'], ['dh', 'hw']], hi: [['grid'], ['right'], ['doc']],
      notes: [[1, 'right', 'the exact words', 'violet', 1], [2, 'doc', 'the quote is there', 'mint', null, DOC, DOC]],
      go: [[['hg', 'req', 0, true]], [['hr', 'msg']], [['dh', 'req', 0, true], ['hw', 'back', 1000]]],
      label: 'The app sends the text first and the question after it. The model gives a quote. The app looks for the quote in the contract, and only then it answers.' }
  ];
  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var M = MAP[s], F0 = FORM[phone ? 'phone' : 'wide'], F = Object.assign({}, F0, (F0.move || {})[s]), hi = {}, O = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    M.hi[b].forEach(function (k) { hi[k] = true; });
    // an object: [kind, name, what it shows (or a function of the beat), the numbers of its outline, its first beat]
    var spec = {}; ORDER.forEach(function (k) { var c = M[k] || ALWAYS[k]; if (c && at(c[4] || 0)) spec[k] = c; });
    var keys = ORDER.filter(function (k) { return spec[k]; });
    keys.forEach(function (k) { O[k] = G[GEO[spec[k][0]] || spec[k][0].toLowerCase()].apply(null, F[k].concat(typeof spec[k][3] === 'function' ? spec[k][3](phone) : spec[k][3] || [])); });
    var links = M.links.map(function (l) { return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: M.hot[b].indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg : ''; }).join('');
    var ents = keys.map(function (k) {
      var c = spec[k], o = typeof c[2] === 'function' ? c[2](b, phone) : c[2];
      return (DRAW[c[0]] || D[c[0]])(Object.assign({ x: F[k][0], y: F[k][1], highlight: hi[k], enter: !!c[4] && now(c[4]) }, c[0] === 'Person' ? { face: F[k][0] < F.hub[0] ? 'right' : 'left' } : {}, c[0] === 'Model' ? { glow: hi[k] } : {}, o));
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
  window.LESSON_STAGE = { id: 'w11d11', title: 'Long context without quadratic cost', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['read', '#b79ce6'], ['page of the text', '#efb041', 1], ['lost', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d11"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.821, "beats": [{"t": 0.5, "d": 2.86, "text": "A customer asks a contract app about a dog."}, {"t": 4.11, "d": 3.909, "text": "The app finds no rule, but page two of the contract has one."}, {"t": 8.77, "d": 3.122, "text": "Inside the model, each token reads all tokens before it."}, {"t": 12.641, "d": 3.88, "text": "A text of double length makes this triangle almost four times as large."}], "rule": ["insight", "Key idea", "The number on the model card says what goes in. It does not say what the model finds."]}, {"dur": 13.637, "beats": [{"t": 0.5, "d": 3.613, "text": "A window layer reads only a short part before each token."}, {"t": 4.863, "d": 4.566, "text": "For 12 tokens, a window of 4 needs 42 reads, not 78."}, {"t": 10.178, "d": 2.159, "text": "Page two is now outside this part."}], "rule": ["warn", "The trap", "A window makes a long text cheap, and it forgets the start."]}, {"dur": 14.29, "beats": [{"t": 0.5, "d": 4.01, "text": "Each layer gives a summary to the next one, so a weak trace can arrive."}, {"t": 5.26, "d": 3.546, "text": "The model also keeps the first two tokens, and this holds it stable."}, {"t": 9.556, "d": 3.434, "text": "The dog rule stands right after them, so it is still lost."}], "rule": ["insight", "Key idea", "A summary of a summary loses the small details."]}, {"dur": 13.311, "beats": [{"t": 0.5, "d": 2.665, "text": "So many models use two kinds of layers."}, {"t": 3.915, "d": 4.214, "text": "In Gemma 3, 29 of 34 layers read only a window."}, {"t": 8.879, "d": 3.131, "text": "The other five read all tokens, so they can find page two."}], "rule": ["tip", "Rule", "Count the global layers in the config. They set how the cache grows."]}, {"dur": 13.393, "beats": [{"t": 0.5, "d": 4.219, "text": "The developer puts one fact at the start, in the middle and at the end."}, {"t": 5.469, "d": 3.509, "text": "When the server cuts the text, the model finds only the last one."}, {"t": 9.728, "d": 2.364, "text": "With the full text, the model finds all three."}], "rule": ["next", "Rule", "Test at the length that you plan to use, with your own text."]}, {"dur": 13.186, "beats": [{"t": 0.5, "d": 3.77, "text": "For a summary, all pages of the contract go into the model."}, {"t": 5.02, "d": 3.097, "text": "For one rule, a search takes only the right page."}, {"t": 8.867, "d": 3.019, "text": "The model gets a short text, and the customer gets the rule."}], "rule": ["tip", "Rule", "Send the full text when each page can matter. For one fact, use a search."]}, {"dur": 12.434, "beats": [{"t": 0.5, "d": 3.209, "text": "The app sends the text first, and the question after it."}, {"t": 4.459, "d": 2.181, "text": "The model gives the rule in its own words."}, {"t": 7.39, "d": 3.744, "text": "The app looks for this quote in the contract, and only then it answers."}], "rule": ["next", "Start here", "Take your longest text, and put one fact at the start, in the middle and at the end."]}]} };
  window.LESSON_STAGE = keep;
})();
