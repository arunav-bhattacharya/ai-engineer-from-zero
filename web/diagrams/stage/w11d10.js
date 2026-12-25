/* w11d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d10 · KV cache blocks and FlashAttention: the stage is the map of the page. Five steps, with the names and the order of the five
   parts (content/w11d10.tour.json). The server is the hub. The memory (`mem`) is a tray whose parts change in each step. Leo (`who`)
   stands at the upper right, and at the lower right (`right`) and the upper left (`list`) stand the answers and the block table. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var FORM = {
    wide: { viewBox: [-246, -214, 492, 364], hub: [28, -30], who: [154, -93], mem: [-114, 41], list: [-112, -100], right: [140, 26], ask: [86, -186, 170, 'bl'] },
    phone: { viewBox: [-190, -206, 372, 384], hub: [34, -13], who: [130, -61], mem: [-107, 58], list: [-84, -72], right: [124, 32], ask: [38, -150, 170, 'bl'], move: { 4: { who: [138, -65], right: [134, 37] } } }
  };
  var STEPS = ['A cache for each token', 'Reserved, but empty', 'One block at a time', 'One block for three', 'One tile after the other']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3];
  var ORDER = ['list', 'who', 'hub', 'right', 'mem'], GEO = {}, NAMEDY = { Budget: -32 };
  var ALWAYS = { who: ['Person', 'Leo', { role: 'customer', cut: 'short', hair: '#8C9099', shirt: '#36425C', legs: '#2F3A52', skin: 'light', glasses: true }], hub: ['App', 'Server', {}] };
  var chain = [['hw', 'hub', 'who', 'both'], ['hm', 'hub', 'mem', 'both'], ['hl', 'hub', 'list'], ['hr', 'right', 'hub', 'both']];
  // the memory: seven cells. parts(b) gives what is in them
  var mem = function (name, parts) { return ['Budget', name, function (b) { return { cap: 7, parts: parts(b) }; }, [7]]; };
  var one = function (mats) { return mats.map(function (m) { return m ? { n: 1, mat: m } : { n: 1, empty: true }; }); };
  var held = function (m) { return [{ n: .2, mat: m }, { n: .383, mat: m, dim: true }]; };
  var MAP = [
    { mem: mem('GPU memory', function (b) { return [{ n: 4, mat: 'purple', label: 'model' }].concat(b > 1 ? [{ n: 3, mat: 'yellow', label: 'cache' }] : []); }),
      links: chain, hot: [['hw'], ['hm'], ['hm']], hi: [['who'], ['mem'], ['mem']],
      says: [[0, 'ask', 'Is my water bill paid?', 'ask']], notes: [[0, 'hub', 'busy, please wait', 'danger', 1], [1, 'mem', 'model: 42.5 of 80 GB', 'violet', 1], [2, 'mem', 'the rest: KV cache', 'sand']],
      go: [[['hw', 'req', 0, true], ['hw', 'poison', 1000]], [['hm', 'mine', 0, true]], [['hm', 'msg'], ['hm', 'msg', 400]]],
      label: 'Leo asks if his water bill is paid, and the app says: busy, please wait. The model fills 42.5 of 80 GB. The rest of the memory goes to the KV cache.' },
    { mem: mem('KV cache', function () { var l = []; for (var i = 0; i < 12; i++) l = l.concat(held(['blue', 'orange', 'green', 'purple'][i % 4])); return l; }), links: chain, hot: [['hm'], ['hw'], ['hm']], hi: [['mem'], ['who'], ['mem']],
      notes: [[0, 'mem', '8,192 tokens each', 'sand', 0], [1, 'mem', '12 requests: full', 'danger', 1], [1, 'who', 'number 13', 'danger'], [2, 'mem', 'most of it is empty', 'danger']],
      go: [[['hm', 'msg'], ['hm', 'msg', 400]], [['hw', 'req', 0, true], ['hw', 'poison', 1000]], []],
      label: 'The server reserves 8,192 tokens for each request, so 12 requests fill the KV cache. Leo has number 13. Most of the reserved memory is empty.' },
    { mem: mem('KV cache', function (b) { return b ? one(['green', 'green', 'blue', 'orange', 'blue', 'orange', 'green']) : one(['green', 'green', 'blue', 'orange']); }), list: ['Form', 'Block table', { rows: [{ label: '0 : 0' }, { label: '1 : 1' }, { label: '2 : 6' }] }, [], 1],
      links: chain, hot: [['hm'], ['hl'], ['hm', 'hw']], hi: [['mem'], ['list'], ['who', 'mem']],
      notes: [[0, 'mem', '16 tokens in a block', 'violet', 1], [1, 'list', 'keeps the order', 'violet', null, [0, -44], [0, -44]], [2, 'mem', '65 requests fit', 'mint'], [2, 'who', 'gets a place', 'mint']],
      go: [[['hm', 'msg'], ['hm', 'msg', 400], ['hm', 'msg', 800]], [['hl', 'mine']], [['hw', 'req', 0, true], ['hm', 'msg', 1000], ['hw', 'back', 2000]]],
      label: 'Each request gets blocks of 16 tokens, one after the other. The blocks stand anywhere in the KV cache, and a block table keeps the order. Now 65 requests fit.' },
    { mem: mem('KV cache', function (b) { return one(['yellow', 'yellow', 'yellow'].concat(b ? ['blue', 'orange'] : [])); }), right: ['Docs', '3 answers', {}], links: chain, hot: [['hr', 'hm'], ['hm'], ['hm']], hi: [['right'], ['hub'], ['mem']],
      notes: [[0, 'mem', '3 blocks for all', 'violet', 0], [1, 'mem', '2 copies', 'sand', 1], [2, 'mem', '5 blocks, not 9', 'mint']],
      go: [[['hr', 'req'], ['hm', 'req', 1000]], [['hm', 'msg'], ['hm', 'msg', 400]], []],
      label: 'Three answers to one question share the same three blocks. Before an answer writes into a shared block, the server makes a copy. At the end, the server holds five blocks, not nine.' },
    { mem: mem('Large memory', function (b) { return one([0, 1, 2, 3, 4, 5, 6].map(function (i) { return b && i === (b > 1 ? 6 : 3) ? 'green' : 'yellow'; })); }), hub: ['Model', 'Chip', { mat: 'blue' }], right: ['Table', 'Fast memory', { rows: 3, cols: 2, header: false, hl: [0, 1, 2] }, [3, 2], 1],
      links: chain, hot: [['hm'], ['hm', 'hr'], ['hr']], hi: [['hub'], ['right'], ['right']],
      notes: [[0, 'hub', 'scores each pair', 'sand', 0], [1, 'right', 'one tile at a time', 'violet', 1], [2, 'right', 'largest + sum', 'mint'], [2, 'hub', 'exact result', 'mint']],
      go: [[['hm', 'msg', 0, true]], [['hm', 'msg', 0, true], ['hr', 'msg', 1000, true]], [['hr', 'back']]],
      label: 'The chip gives a score to each pair of tokens. FlashAttention takes one tile at a time from the large memory into the small, fast memory. It keeps the largest score and the sum so far, and the result is exact.' }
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
  window.LESSON_STAGE = { id: 'w11d10', title: 'KV cache blocks and FlashAttention by hand', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['block of tokens', '#efb041', 1], ['refused', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.603, "beats": [{"t": 0.5, "d": 4.945, "text": "Leo asks his bill app a short question, and the app says: please wait."}, {"t": 6.195, "d": 3.157, "text": "The model takes only about half of the memory of the chip."}, {"t": 10.102, "d": 4.201, "text": "The rest goes to the KV cache, a store with an entry for each token."}], "rule": ["insight", "Key idea", "Plan the memory for the weights and the KV cache together."]}, {"dur": 16.323, "beats": [{"t": 0.5, "d": 3.489, "text": "The server reserves about 8,000 tokens for each request."}, {"t": 4.739, "d": 4.504, "text": "So 12 requests fill the memory, and Leo has number 13."}, {"t": 9.992, "d": 5.031, "text": "But a usual request needs only 1,500 tokens, so most of it stays empty."}], "rule": ["warn", "The trap", "Reserved memory blocks other requests, also when it holds nothing."]}, {"dur": 15.235, "beats": [{"t": 0.5, "d": 4.19, "text": "Now a request gets small blocks of 16 tokens, one after the other."}, {"t": 5.44, "d": 4.15, "text": "The blocks stand anywhere in the memory, and a block table keeps the order."}, {"t": 10.34, "d": 3.595, "text": "With this rule, 65 requests fit, and Leo gets his answer."}], "rule": ["insight", "Key idea", "Only the last block of each request has empty places."]}, {"dur": 15.612, "beats": [{"t": 0.5, "d": 5.217, "text": "Three answers to one question start with the same text, so they share the same blocks."}, {"t": 6.467, "d": 3.928, "text": "Before an answer writes into a shared block, the server makes a copy."}, {"t": 11.145, "d": 3.167, "text": "At the end, the server holds 5 blocks, not 9."}], "rule": ["tip", "Rule", "Copy a shared block only when a request must change it."]}, {"dur": 15.868, "beats": [{"t": 0.5, "d": 3.932, "text": "To use the cache, the chip gives a score to each pair of tokens."}, {"t": 5.182, "d": 4.094, "text": "FlashAttention takes one tile at a time into the small, fast memory."}, {"t": 10.025, "d": 4.543, "text": "It keeps the largest score and the sum so far, and the result is exact."}], "rule": ["next", "Rule", "Blocks and tiles do not make a long request smaller. Set a maximum context."]}]} };
  window.LESSON_STAGE = keep;
})();
