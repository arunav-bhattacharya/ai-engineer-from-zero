/* w02d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d6 · Picking a model: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w02d6.tour.json). The bot or the test script is the hub, with four arms: a person, two models, and one place that changes from step to step. */
(function () {
  var D = window.IsoDiagram, G = D.geo;
  // the parts of a step: o = objects {id: [kind, name, options, first beat, place]}, l = links [id, from, to, heads, bend], on = the links that
  // work in each beat, hi = the blue objects in each beat, n = notes [object, text, tone, first beat, last beat, side], say = bubbles
  // [place, text, tone, first beat, last beat], go = dots [beat, link, kind, back, delay]
  function draw(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], M = MAP[s](b, phone), O = {}, hi = {}, over = '', pk = '', anims = [], at = Object.assign({}, F.at, M.at);
    [].concat(M.hi[b] || []).forEach(function (k) { hi[k] = true; });
    var ids = Object.keys(M.o).filter(function (k) { return b >= (M.o[k][3] || 0); });
    ids.forEach(function (k) { var o = M.o[k], p = at[o[4] || k], g = o[0].charAt(0).toLowerCase() + o[0].slice(1); O[k] = G[g](p[0], p[1]); });
    var on = [].concat(M.on[b] || []);
    var links = M.l.map(function (l) { return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', prefer: l[4], variant: on.indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg : ''; }).join('');
    var ents = ids.slice().sort(function (p, q) { return O[p].y - O[q].y; }).map(function (k) {
      var o = M.o[k]; return D[o[0]](Object.assign({ x: O[k].x, y: O[k].y, highlight: hi[k], enter: o[3] > 0 && o[3] === b }, hi[k] && o[0] === 'Model' ? { glow: true } : {}, o[2]));
    }).join('');
    ids.forEach(function (k) { if (!M.o[k][1]) return; var h = (D.measure(M.o[k][1]) * 11.5 * .9 / 10.5 + 16) * .6; over += D.Pill({ x: Math.max(F.edge[0] + h, Math.min(F.edge[1] - h, O[k].x)), y: G.under(O[k]), text: M.o[k][1], tone: hi[k] ? 'mint' : 'plain' }); });
    (M.n || []).forEach(function (q) {
      if (b < q[3] || q[4] != null && b > q[4] || !O[q[0]]) return;
      var o = O[q[0]], w = (D.measure(q[1]) * 11.5 * .9 / 10.5 + 16) / 2, up = q[5] === 'over', side = q[5] === 'left' ? -1 : q[5] === 'right' ? 1 : 0;
      var x = side ? o.x + side * (36 + w) : o.x, y = up ? o.y - (OVER[M.o[q[0]][0]] || 34) : side ? o.y + 18 : G.under(o) + 23 * (q[5] === 'second' ? 2 : 1);
      over += '<g class="' + (q[3] === b ? 'ido-enter' : '') + '">' + D.Pill({ x: Math.max(F.left + w, Math.min(F.right - w, x)), y: y, text: q[1], tone: q[2] }) + '</g>';
    });
    (M.say || []).forEach(function (q) {
      if (b < q[3] || q[4] != null && b > q[4]) return;
      var p = F.say[q[0]]; over += D.Say({ x: p[0], y: p[1], max: p[2], tail: p[3], text: q[1], tone: q[2], hold: phone, enter: q[3] === b });
    });
    (M.go || []).forEach(function (q) {
      if (q[0] !== b) return;
      var id = 'p' + anims.length; pk += D.Packet({ id: id, kind: q[2] }); anims.push([q[1], id, { duration: 1100, back: !!q[3], delay: q[4] || 0 }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + M.label };
  }
  var OVER = { Form: 26, Ledger: 34, Stopwatch: 38, Server: 74, Person: 34, Docs: 40, Gate: 60, Podium: 48, Hourglass: 58 };
  var FORM = {
    wide: { viewBox: [-250, -178, 492, 338], left: -212, right: 212, edge: [-250, 242], at: { hub: [0, 0], tool: [-140, -70], kate: [140, -70], llm: [140, 70], x: [-140, 70] },
      say: { ask: [70, -146, 200, 'br'], bot: [0, -104, 190, 'none'] } },
    phone: { viewBox: [-180, -186, 360, 370], left: -172, right: 172, edge: [-180, 180], at: { hub: [0, 0], tool: [-126, -63], kate: [126, -63], llm: [126, 63], x: [-126, 63] },
      say: { ask: [66, -146, 170, 'br'], bot: [4, -100, 150, 'none'] } }
  };
  var LEO = ['Person', 'Leo', { role: 'engineer', cut: 'short', glasses: true, hair: '#8C9099', shirt: '#36425C', legs: '#2F3A52', skin: 'light', face: 'right', wears: 'shirt' }, 0, 'tool'];
  var CUST = ['Person', 'Customer', { role: 'customer', hair: '#4A3B33', shirt: '#7FA487', skin: 'tan', face: 'right' }, 0, 'tool'];
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var two = function (a, b, oa, ob) { return { m1: ['Model', a, oa || {}, 0, 'kate'], m2: ['Model', b, ob || {}, 0, 'llm'] }; };
  var L = [['p', 'who', 'hub'], ['a', 'hub', 'm1'], ['c', 'hub', 'm2'], ['x', 'hub', 'x']];
  var FIVE = ['quality', 'cost', 'wait', 'window', 'privacy'];
  var MAP = [
    function (b, phone) { return {
      o: Object.assign({ who: LEO, hub: ['App', 'Support bot'], x: ['Form', 'Five points', { rows: FIVE.map(function (r) { return row(r); }) }] }, two('Claude Haiku', 'Claude Opus')),
      l: L, on: [['a', 'c'], ['x'], ['a', 'c']], hi: [['m1', 'm2'], ['who', 'x'], ['x']],
      n: [['m1', '$3.50 a month', 'sand', 0], ['m2', '$140 a month', 'sand', 0], ['hub', 'no best on all five', 'violet', 2]],
      go: [[0, 'a', 'req'], [0, 'c', 'req'], [1, 'x', 'msg', 1], [2, 'a', 'msg'], [2, 'c', 'msg']],
      label: 'The support bot can send its questions to Claude Haiku or to Claude Opus. Leo fills a form with five points: quality, cost, wait, window and privacy. No model is the best on all five.' }; },
    function (b) { return {
      o: { who: ['Gate', 'Hard limits', { state: 'closed' }, 0, 'tool'], hub: ['App', 'Support bot'], m1: ['Model', 'Claude', b > 0 ? { dim: true } : {}, 0, 'kate'], m2: ['Model', 'Local qwen', {}, 0, 'llm'], x: ['Model', 'nomic', b > 2 ? { dim: true } : {}, 0, 'x'] },
      l: L, on: [['p'], [], ['c'], ['x']], hi: ['who', 'who', 'm2', ''],
      n: [['hub', 'has a name in it', 'sand', 0, 0], ['m1', 'no agreement: out', 'danger', 1], ['m2', 'stays inside', 'mint', 2], ['x', 'only numbers: out', 'danger', 3]],
      go: [[0, 'p', 'req', 1], [2, 'c', 'req'], [2, 'c', 'back', 1, 1100], [3, 'x', 'req'], [3, 'x', 'poison', 1, 1100]],
      label: 'The bot checks each model at a gate with the hard limits. Claude is out, because the company has no agreement with the vendor. The local qwen model stays in the network. The nomic model gives back only numbers, so it is out.' }; },
    function (b) { return {
      o: Object.assign({ who: LEO, hub: ['Form', 'Public test', { rows: [row('order 1', b ? 'ok' : null), row('order 2', b ? 'ok' : null), row('order 3', b ? 'ok' : null), row('order 4', b ? 'ok' : null)] }], x: ['Docs', 'Training data', { count: 12 }] }, two('qwen3.5:4b', 'qwen3.5:9b')),
      l: L, on: [['a', 'c'], ['p', 'a', 'c'], ['x']], hi: ['hub', '', 'x'],
      n: [['m1', '4 of 4', 'sand', 1], ['m2', '4 of 4', 'sand', 1], ['who', 'no difference', 'danger', 1], ['x', 'memory, not skill', 'danger', 2]],
      go: [[0, 'a', 'req'], [0, 'c', 'req'], [1, 'a', 'back', 1], [1, 'c', 'back', 1], [2, 'x', 'poison']],
      label: 'One public test goes to two models, and each one gets 4 of 4. So Leo sees no difference. If the test is also in the training data, the score shows memory and not skill.' }; },
    function (b, phone) { return {
      o: Object.assign({ who: ['Person', 'Voter', CUST[2], 0, 'tool'], hub: ['App', 'Arena'], x: ['Podium', 'Rating', {}] }, two('Model A', 'Model B')),
      l: L, on: [['a', 'c'], ['p', 'x'], ['x']], hi: [['m1', 'm2'], 'who', 'x'],
      n: [['who', 'likes answer A', 'sand', 1], ['x', '7 points = 51 of 100', 'danger', 2, null, phone ? '' : 'over']],
      go: [[0, 'a', 'req'], [0, 'c', 'req'], [1, 'p', 'msg'], [1, 'x', 'msg', 0, 1100]],
      label: 'On Arena, one question goes to two models with hidden names. A person votes for one answer, and the vote goes into the rating. A lead of 7 points wins 51 of 100 votes.' }; },
    function (b) { return {
      o: Object.assign({ who: LEO, hub: ['App', 'Test script'], x: ['Docs', '8 messages', { count: 8 }] }, two('qwen3.5:4b', 'qwen3.5:9b')),
      l: L, on: [['x', 'a', 'c'], ['a', 'c'], ['p']], hi: ['x', 'hub', 'who'],
      n: [['m1', '6 of 8', 'danger', 1], ['m2', '7 of 8', 'mint', 1], ['hub', 'reply = label?', 'violet', 1], ['who', 'repairs the prompt', 'mint', 2]],
      go: [[0, 'x', 'msg', 1], [0, 'a', 'req', 0, 1100], [0, 'c', 'req', 0, 1100], [1, 'a', 'back', 1], [1, 'c', 'back', 1], [2, 'p', 'poison', 1]],
      label: 'The test script sends eight messages to two models and compares each reply with the label. The small model gets 6 of 8, the larger one 7 of 8. The wrong lines go to Leo, and he repairs the prompt.' }; },
    function (b) { return {
      o: Object.assign({ who: ['Form', 'settings.py', { rows: [row('MODEL', b > 1 ? 'ok' : null), row('EFFORT', b > 1 ? 'ok' : null)] }, 0, 'tool'], hub: ['App', 'Test script'], x: ['Docs', '20 messages', { count: 20 }] }, two('qwen3.5:4b', 'qwen3.5:9b')),
      l: L, on: [['x'], ['a', 'c'], ['p'], ['p', 'a']], hi: ['x', 'm1', 'who', 'hub'],
      n: [['x', '8 old, 12 new', 'sand', 0], ['m1', '19, 19, 19', 'mint', 1], ['m2', '20, 20, 20', 'mint', 1], ['who', 'qwen3.5:4b', 'mint', 2], ['hub', 'runs again', 'violet', 3]],
      go: [[0, 'x', 'msg', 1], [1, 'a', 'back', 1], [1, 'c', 'back', 1], [2, 'p', 'msg', 1], [3, 'p', 'msg'], [3, 'a', 'req', 0, 1100]],
      label: 'The list now has twenty messages. In three runs, the small model gets 19 of 20 each time, and the larger one gets 20. The name of the small model goes into the settings file. Each change starts the test again.' }; },
    function (b) { return {
      o: Object.assign({ who: CUST, hub: ['App', 'Support bot'], x: ['Ledger', 'Bill', {}] }, two('Claude Haiku', 'Claude Opus')),
      l: L, on: [['p', 'a', 'c'], ['a', 'c'], ['x']], hi: [['m1', 'm2'], ['m1', 'm2'], 'x'],
      n: [['m1', b < 1 ? '$0.10 for 1M in' : '$0.50 for 1M out', 'sand', 0, 1], ['m2', b < 1 ? '$4 for 1M in' : '$20 for 1M out', 'sand', 0, 1], ['m1', '$3.50', 'mint', 2], ['m2', '$140', 'danger', 2], ['x', '10,000 questions', 'sand', 0]],
      go: [[0, 'p', 'req'], [0, 'a', 'req', 0, 1100], [0, 'c', 'req', 0, 1100], [1, 'a', 'back', 1], [1, 'c', 'back', 1], [2, 'x', 'msg']],
      label: 'The question goes to the vendor as input tokens, and the answer comes back as output tokens. Output costs five times as much. For 10,000 questions, the bill is $3.50 for Claude Haiku and $140 for Claude Opus.' }; },
    function (b, phone) { return {
      o: b < 3 ? { who: CUST, hub: ['App', 'Support bot'], m1: ['Model', 'It thinks', { mat: 'orange' }, 0, 'kate'], m2: ['Ledger', 'Bill', {}, 1, 'llm'], x: ['Hourglass', 'Wait', {}] } :
        { who: LEO, hub: ['App', 'Test script'], m1: ['Model', 'No thinking', {}, 0, 'kate'], m2: ['Model', 'With thinking', { mat: 'orange' }, 0, 'llm'], x: ['Docs', '20 messages', { count: 20 }] },
      l: L, on: [['a'], ['c'], ['p', 'x'], ['x', 'a', 'c']], hi: ['m1', 'm2', 'x', 'hub'],
      n: [['m1', 'hidden text', 'sand', 0, 2], ['m2', 'more output', 'danger', 1, 2], ['x', '29 s, not 1 s', 'danger', 2, 2, phone ? '' : 'over'], ['m1', 'one pick', 'mint', 3], ['m2', 'a different pick', 'mint', 3]],
      go: [[0, 'a', 'req'], [1, 'c', 'msg'], [2, 'p', 'back', 1], [3, 'x', 'msg', 1], [3, 'a', 'req', 0, 1100], [3, 'c', 'req', 0, 1100]],
      label: 'With effort on, the model first writes hidden text. The bill counts it as output, and the customer waits 29 seconds and not 1 second. So the test script tests the model with no thinking and with thinking as two different picks.' }; }
  ];
  var NB = [3, 4, 3, 3, 3, 4, 3, 4];
  var STEPS = ['Two prices, one job', 'Hard limits come first', 'What benchmarks can tell you', 'What people vote for', 'Your own test decides', 'New messages, the same test', 'What a paid model costs', 'Effort is a part of the pick']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  window.LESSON_STAGE = { id: 'w02d6', title: 'Picking a model', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['test data or cost', '#efb041', 1], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: draw };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.876, "beats": [{"t": 0.5, "d": 4.014, "text": "The bot can send its questions to a small model or to a large one."}, {"t": 5.264, "d": 4.209, "text": "Before Leo connects one, he fills a form with five points for this task."}, {"t": 10.224, "d": 4.352, "text": "The form goes to each model, and no model is the best on all five."}], "rule": ["insight", "Key idea", "Write down what the task needs before you read the name of a model."]}, {"dur": 19.068, "beats": [{"t": 0.5, "d": 3.236, "text": "A message with a name leaves the bot and comes to a gate."}, {"t": 4.486, "d": 3.309, "text": "The way to the vendor is closed, because no agreement exists."}, {"t": 8.545, "d": 3.992, "text": "The way to the local model is open, so the message stays in the network."}, {"t": 13.287, "d": 4.48, "text": "The embedding model gives back only numbers, so the bot has no answer to show."}], "rule": ["next", "Rule", "Check the hard limits before you compare quality."]}, {"dur": 15.164, "beats": [{"t": 0.5, "d": 2.716, "text": "The same public test goes to both models."}, {"t": 3.966, "d": 4.57, "text": "Both send back a full score, so Leo learns nothing about the difference."}, {"t": 9.286, "d": 4.578, "text": "If the test is also in the training data, a model sends back what it remembers."}], "rule": ["warn", "Watch out", "A benchmark can give you names for your list. It cannot test your task."]}, {"dur": 15.233, "beats": [{"t": 0.5, "d": 3.761, "text": "On Arena, one question goes to two models, and their names are hidden."}, {"t": 5.011, "d": 3.646, "text": "A person picks one of the two answers, and this vote goes into the rating."}, {"t": 9.407, "d": 4.526, "text": "A lead of 7 points in the rating is a win in 51 of 100 votes."}], "rule": ["warn", "Watch out", "A vote shows which answer people like, not which model does your task."]}, {"dur": 14.876, "beats": [{"t": 0.5, "d": 3.948, "text": "The test script takes the messages from a list and sends them to both models."}, {"t": 5.198, "d": 4.38, "text": "Each reply comes back to the script, which holds it next to the label of Leo."}, {"t": 10.328, "d": 3.248, "text": "The wrong lines go to Leo, and he repairs the prompt."}], "rule": ["next", "Rule", "Read each wrong answer before you change the model."]}, {"dur": 17.448, "beats": [{"t": 0.5, "d": 3.48, "text": "Twelve new messages join the eight old ones in the list."}, {"t": 4.73, "d": 4.197, "text": "In three runs, the small model gets 19 of 20 each time."}, {"t": 9.677, "d": 2.549, "text": "Its name moves into the settings file of the bot."}, {"t": 12.976, "d": 3.172, "text": "A later change of the name or the prompt starts the script again."}], "rule": ["insight", "Key idea", "New messages show if the prompt is good, or only good for the old ones."]}, {"dur": 16.176, "beats": [{"t": 0.5, "d": 4.291, "text": "The question and its context travel to the vendor as input tokens."}, {"t": 5.541, "d": 4.801, "text": "The answer travels back as output tokens, and each one costs five times as much."}, {"t": 11.092, "d": 3.784, "text": "The bill adds the two sides, once for each question of the month."}], "rule": ["next", "Rule", "Count the tokens on both sides, because each side has its own price."]}, {"dur": 17.497, "beats": [{"t": 0.5, "d": 4.542, "text": "With effort on, the model first writes text that never reaches the bot."}, {"t": 5.792, "d": 2.367, "text": "The bill counts this hidden text as output."}, {"t": 8.909, "d": 2.518, "text": "The customer waits until the hidden text is complete."}, {"t": 12.177, "d": 4.02, "text": "So the script tests each model with each effort level that Leo can use."}], "rule": ["insight", "Key idea", "A model with more effort is a different pick, so give it its own test."]}]} };
  window.LESSON_STAGE = keep;
})();
