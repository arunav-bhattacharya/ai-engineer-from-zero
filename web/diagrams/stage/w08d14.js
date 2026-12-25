/* w08d14: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d14 · Harness, loop and graph: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w08d14.tour.json). The app is the hub, with four arms: the check, the customer, the model, and one place that changes from step to step.
   Step 4 is a stack of the five layers. */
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
    return { links: links, ents: ents + (M.ents || ''), packets: pk, over: over + (M.over || ''), anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + M.label };
  }
  var OVER = { Form: 26, App: 36 };
  var FORM = {
    wide: { viewBox: [-250, -178, 492, 338], left: -212, right: 212, edge: [-250, 242], at: { hub: [0, 0], check: [-140, -70], emma: [140, -70], llm: [140, 70], x: [-140, 70] },
      say: { ask: [70, -146, 200, 'br'], bot: [-4, -96, 150, 'none'] }, stack: [-4, 78, 46] },
    phone: { viewBox: [-180, -186, 360, 370], left: -172, right: 172, edge: [-180, 180], at: { hub: [0, 0], check: [-126, -63], emma: [126, -63], llm: [126, 63], x: [-126, 63] },
      say: { ask: [66, -146, 170, 'br'], bot: [0, -92, 140, 'none'] }, stack: [-4, 92, 25] }
  };
  var EMMA = ['Person', 'Customer', { role: 'customer', cut: 'crop', hair: '#C3B8A6', shirt: '#6F8F6B', skin: 'light', face: 'left' }];
  var L = [['eh', 'emma', 'hub'], ['hm', 'hub', 'llm'], ['hc', 'hub', 'check'], ['hx', 'x', 'hub', 'end']];
  var objects = function (hub, open, x, llm) { return { hub: ['App', hub], check: ['Gate', 'Check in code', { state: open ? 'open' : 'closed' }], emma: EMMA, llm: llm || ['Model', 'Model'], x: x }; };
  var contract = ['Form', 'Run contract', { rows: ['task', 'checks', 'never', 'limits'].map(function (t) { return { label: t }; }) }];
  // step 4: the layers, from the bottom to the top
  var LAYERS = [['Contract', 'slab', 'says "done"'], ['Checks', 'green', 'find faults'], ['Loop', 'blue', 'sends back'], ['Graph', 'purple', 'fixed order'], ['Gate', 'orange', 'a person']], SHOWN = [2, 4, 5];
  function layers(b, phone) {
    var Q = FORM[phone ? 'phone' : 'wide'].stack, n = SHOWN[b], t = 12, gap = phone ? 32 : 30, y = Q[1] - (n - 1) * (t + gap), over = '';
    LAYERS.slice(0, n).forEach(function (q, i) {
      var w = (D.measure(q[2]) * 11.5 * .9 / 10.5 + 16) / 2;
      over += '<g class="' + (i >= (SHOWN[b - 1] || 0) ? 'ido-enter' : '') + '">' + D.Pill({ x: Q[0] - 2 * Q[2] - (phone ? 8 : 30) - w, y: Q[1] - i * (t + gap) + t / 2, text: q[2], tone: ['mint', 'mint', 'mint', 'mint', 'sand'][i] }) + '</g>';
    });
    return { o: {}, l: [], on: [], hi: [], over: over,
      ents: D.Stack({ x: Q[0], y: y, hu: Q[2], hv: Q[2], t: t, gap: gap, hot: 0, layers: LAYERS.slice(0, n).reverse().map(function (q) { return { name: q[0], mat: q[1] }; }) }),
      label: 'Five layers, one on the other: the contract, the checks, the loop, the graph and the approval gate.' };
  }
  var MAP = [
    function (b, phone) { return {
      o: objects('Bill app', b === 2, ['Receipt', 'Water bill', {}], ['Model', 'Model', b ? { mat: 'orange' } : {}]), l: L, on: [['eh'], ['hm', 'hx'], ['hc', 'eh']], hi: ['emma', 'x', 'check'],
      say: [['ask', 'Did my payment go through?', 'ask', 0], ['bot', 'It failed. Pay $41.75 to City Power.', 'bad', 1]],
      n: [['x', 'from Metro Water', 'mint', 1, null, phone ? '' : 'over'], ['check', 'says yes', 'danger', 2]],
      go: [[0, 'eh', 'req'], [1, 'hm', 'poison', 1], [2, 'hc', 'poison'], [2, 'eh', 'poison', 1, 1100]],
      label: 'A customer asks if a payment went through. The answer says: pay 41.75 dollars to City Power. The bill is from Metro Water, but the check says yes.' }; },
    function (b, phone) { return {
      o: objects('Bill app', false, contract), l: L, on: [['hx'], ['hx', 'hc'], ['hx']], hi: ['x', 'check', 'hub'],
      n: [['x', 'what done means', 'violet', 0, null, phone ? '' : 'over'], ['check', 'all must pass', 'mint', 1], ['hub', 'at most 3 attempts', 'sand', 2]],
      go: [[0, 'hx', 'msg'], [1, 'hx', 'msg'], [1, 'hc', 'msg', 0, 1100], [2, 'hx', 'msg']],
      label: 'The code reads the run contract before the run. The contract lists the required checks, the forbidden actions and the limits.' }; },
    function (b, phone) { return {
      o: objects('Harness', false, ['App', 'Next step', { mat: 'green' }]), l: [L[0], L[1], L[2], ['hx', 'hub', 'x', 'end']], on: [['hm'], ['hc', 'hm'], ['hx']], hi: ['hub', 'check', 'x'],
      n: [['llm', 'tools and limits', 'mint', 0, 0], ['check', 'sends it back', 'violet', 1], ['llm', 'tries again', 'mint', 1], ['x', 'waits', 'sand', 2, null, phone ? '' : 'over']],
      go: [[0, 'hm', 'msg'], [1, 'hc', 'poison', 1], [1, 'hm', 'poison', 0, 1100], [2, 'hx', 'back']],
      label: 'The harness gives the model tools and limits. The check sends a wrong answer back, and the model tries again. The next step waits for the result.' }; },
    layers,
    function (b, phone) { return {
      o: objects('Harness', b === 2, ['Docs', '40 answers', { count: 40 }]), l: L, on: [['hx', 'hc'], ['hc'], ['hc']], hi: ['x', 'check', 'check'],
      n: [['x', 'judged by us', 'mint', 0], ['check', '6 good ones stop', 'sand', 1, 1], ['check', '12 bad ones pass', 'danger', 2]],
      go: [[0, 'hx', 'msg'], [0, 'hc', 'msg', 0, 1100], [1, 'hc', 'back', 1], [2, 'hc', 'poison', 1]],
      label: 'The check gets 40 answers that a person judged. It stops 6 good ones, and it passes 12 bad ones.' }; },
    function (b, phone) { return {
      o: objects('Harness', b === 2, ['Docs', '12 bad answers', { count: 12 }], ['Model', 'Judge', { mat: 'purple' }]), l: L, on: [['hx', 'hc'], ['hc'], ['hm']], hi: [['check', 'x'], 'check', 'llm'],
      n: [['check', 'reads the facts', 'violet', 0], ['check', '3 of 12 stopped', 'mint', 1, null, 'second'], ['llm', 'reads the rest', 'violet', 2], ['hub', 'some still pass', 'danger', 2]],
      go: [[0, 'hx', 'msg'], [0, 'hc', 'msg', 0, 1100], [1, 'hc', 'back', 1], [2, 'hm', 'msg'], [2, 'hm', 'back', 1, 1200]],
      label: 'A second check in code reads the facts in the sentence, and it stops 3 of the 12 bad answers that passed. The judge, a second model, reads the rest, and some still pass.' }; },
    function (b, phone) { return {
      o: objects('Harness', false, ['App', 'Next step', { mat: 'green' }]), l: [L[0], L[1], L[2], ['hx', 'hub', 'x', 'end']], on: [['hm'], ['hc', 'hm'], ['hx']], hi: ['hub', 'check', 'x'],
      n: [['hub', 'tools: a harness', 'mint', 0, 0], ['check', 'repair: a loop', 'violet', 1, 1], ['x', 'waits: a graph', 'sand', 2, null, phone ? '' : 'over']],
      go: [[0, 'hm', 'msg'], [1, 'hc', 'poison', 1], [1, 'hm', 'poison', 0, 1100], [2, 'hx', 'back']],
      label: 'Tools need a harness with limits. A fault that the model can repair needs a loop. Steps that wait for each other need a graph.' }; }
  ];
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var STEPS = ['Right amount, wrong company', 'Say what done means', 'Harness, loop and graph', 'One layer at a time', 'Two kinds of mistakes', 'Read the sentence too', 'When to use which, dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  window.LESSON_STAGE = { id: 'w08d14', title: 'Harness, loop and graph: build an agent in order', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['right answer', '#9fd28f'], ['contract or answers', '#efb041', 1], ['wrong answer', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: draw };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d14"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.75, "beats": [{"t": 0.5, "d": 3.408, "text": "A customer asks the bill app if a payment went through."}, {"t": 4.658, "d": 3.574, "text": "The reply has the right amount, but it names the wrong company."}, {"t": 8.982, "d": 3.468, "text": "The check in the app says yes, so the customer sees it."}], "rule": ["warn", "The trap", "A check sees only what it reads. This one reads the fields, and not the sentence."]}, {"dur": 11.795, "beats": [{"t": 0.5, "d": 2.65, "text": "Before the run, the code loads a contract."}, {"t": 3.9, "d": 2.668, "text": "The contract lists the checks that must pass."}, {"t": 7.318, "d": 3.177, "text": "It also lists what is forbidden, and when the run must stop."}], "rule": ["insight", "Key idea", "The contract decides when the task is done, and not the model."]}, {"dur": 13.297, "beats": [{"t": 0.5, "d": 2.888, "text": "The harness gives the model its tools and its limits."}, {"t": 4.138, "d": 3.649, "text": "The loop sends a wrong answer back to the model, with the reason."}, {"t": 8.537, "d": 3.46, "text": "The graph puts steps in order, so the next step waits for the result."}], "rule": ["tip", "Start here", "Find the part where a failure lives, and fix it there."]}, {"dur": 14.823, "beats": [{"t": 0.5, "d": 4.664, "text": "Start with one question and its contract, and then add the checks."}, {"t": 5.914, "d": 3.023, "text": "Then comes the loop, and only after it the graph."}, {"t": 9.687, "d": 3.836, "text": "The approval gate is last, because the time of a person is expensive."}], "rule": ["next", "Rule", "Add a new layer only when the layer under it works on real runs."]}, {"dur": 14.2, "beats": [{"t": 0.5, "d": 3.551, "text": "Now the check gets 40 answers that we already judged."}, {"t": 4.801, "d": 3.262, "text": "It stops 6 good answers, only because of their format."}, {"t": 8.813, "d": 4.087, "text": "And 12 bad answers pass, because each one hides its fault in the text."}], "rule": ["insight", "Key idea", "Count both mistakes: good answers that stop, and bad answers that pass."]}, {"dur": 15.419, "beats": [{"t": 0.5, "d": 3.724, "text": "A second check in code compares the facts in the sentence with the tools."}, {"t": 4.974, "d": 4.131, "text": "It finds 3 of the 12 hidden faults, with no model."}, {"t": 9.856, "d": 4.263, "text": "The judge, a second model, reads the rest, and it can be wrong too."}], "rule": ["next", "Rule", "Mark some answers yourself first. Then measure each check on them."]}, {"dur": 10.524, "beats": [{"t": 0.5, "d": 2.302, "text": "Tools need a harness, with a limit for each call."}, {"t": 3.552, "d": 2.571, "text": "A fault that the model can repair needs a loop."}, {"t": 6.873, "d": 2.351, "text": "Steps that wait for each other need a graph."}], "rule": ["tip", "Rule", "Add only the part that repairs a fault that you have."]}]} };
  window.LESSON_STAGE = keep;
})();
