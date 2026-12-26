/* w10d15: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d15 · Cost per successful task: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w10d15.tour.json). The bill app is the hub, with four arms: Rosa, the model, the token count, and one place that is the check,
   the help pages or the large model. */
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
  var OVER = { Form: 26 };
  var FORM = {
    wide: { viewBox: [-250, -178, 492, 338], left: -212, right: 212, edge: [-250, 242], at: { hub: [0, 0], y: [-140, -70], rosa: [140, -70], llm: [140, 70], x: [-140, 70] },
      say: { ask: [70, -146, 200, 'br'], bot: [-4, -96, 170, 'none'] } },
    phone: { viewBox: [-180, -186, 360, 370], left: -172, right: 172, edge: [-180, 180], at: { hub: [0, 0], y: [-126, -63], rosa: [126, -63], llm: [126, 63], x: [-126, 63] },
      say: { ask: [66, -146, 170, 'br'], bot: [0, -92, 140, 'none'] } }
  };
  var ROSA = ['Person', 'Rosa', { role: 'customer', cut: 'bob', hair: '#5A3A28', shirt: '#8A5A6B', skin: 'light', face: 'left' }];
  var CHECK = ['Gate', 'Check in code', { state: 'closed' }], SMALL = ['Model', 'Small model'], LARGE = ['Model', 'Large model', { mat: 'purple' }];
  var objects = function (y, llm, x) { return { hub: ['App', 'Bill app'], y: y, rosa: ROSA, llm: llm || SMALL, x: x || ['Ledger', 'Token count', {}] }; };
  var L = [['ah', 'rosa', 'hub'], ['hm', 'hub', 'llm'], ['hy', 'hub', 'y'], ['hx', 'hub', 'x', 'end']];
  var MAP = [
    function (b) { return {
      o: objects(CHECK, b < 2 ? (b ? ['Model', 'Small model', { mat: 'orange' }] : SMALL) : LARGE), l: L, on: [['ah'], ['hm', 'ah'], ['hm']], hi: ['rosa', 'llm', 'llm'],
      say: [['ask', 'Did my water payment go through?', 'ask', 0], ['bot', 'Yes, it went through.', 'bad', 1, 1]],
      n: [['llm', 'cheap, but wrong', 'danger', 1, 1], ['llm', 'a higher price', 'sand', 2]],
      go: [[0, 'ah', 'req'], [1, 'hm', 'poison', 1], [1, 'ah', 'poison', 1, 1100], [2, 'hm', 'heavy', 1]],
      label: 'Rosa asks if her water payment went through. The small model says yes, but the payment failed. A large model is right more often, at a higher price.' }; },
    function () { return {
      o: objects(CHECK), l: L, on: [['hm'], ['hy'], ['hx']], hi: ['hub', 'y', 'x'],
      n: [['hub', '30 tries', 'violet', 0], ['y', '22 pass, 8 fail', 'mint', 1], ['x', '3,403 for one', 'mint', 2]],
      go: [[0, 'hm', 'req'], [0, 'hm', 'back', 1, 1100], [1, 'hy', 'msg'], [2, 'hx', 'heavy']],
      label: 'The test runs 30 tries. The check passes 22 answers, and 8 are wrong. All tokens, divided by 22, give 3,403 tokens for one right answer.' }; },
    function () { return {
      o: objects(CHECK), l: L, on: [['hx'], ['hy'], ['hx']], hi: ['x', 'y', 'x'],
      n: [['y', '22 pass, 8 fail', 'sand', 0, 0], ['x', '2,496: too low', 'danger', 0, 0], ['y', '8 left out', 'danger', 1, 1], ['x', '2,330: too low', 'danger', 1, 1], ['x', '3,403: all tries', 'mint', 2], ['y', 'all 30 count', 'mint', 2]],
      go: [[0, 'hx', 'poison'], [1, 'hy', 'poison', 1], [2, 'hx', 'heavy']],
      label: 'Three numbers from the same 30 tries: 2,496 tokens for each try, 2,330 without the failed tries, and 3,403 for one right answer when all tries count.' }; },
    function (b) { return {
      o: objects(['Docs', 'Help pages', b === 2 ? { dim: true } : {}]), l: L, on: [['hm'], ['hy', 'hm'], ['hx']], hi: ['llm', 'y', 'x'],
      n: [['llm', '3 calls', 'violet', 0], ['y', 'in each call', 'danger', 1, 1], ['y', 'taken out', 'mint', 2], ['x', '3,403 to 1,385', 'mint', 2]],
      go: [[0, 'hm', 'msg'], [0, 'hm', 'msg', 0, 500], [0, 'hm', 'msg', 0, 1000], [1, 'hy', 'heavy', 1], [1, 'hm', 'heavy', 0, 1100], [2, 'hx', 'msg']],
      label: 'The app calls the model three times for one question. Each call reads the help pages again. Without the pages, one right answer costs less than half of the tokens.' }; },
    function () { return {
      o: objects(LARGE), l: L, on: [['hm'], ['hx', 'hm', 'hy'], ['hm', 'hy']], hi: ['llm', 'x', 'llm'],
      n: [['llm', 'often fails', 'danger', 0, 0], ['llm', '13,320 tokens', 'danger', 1, 1], ['y', '3,462 tokens', 'mint', 1, 1], ['x', 'for one right answer', 'sand', 1, 1], ['llm', 'wins in dollars', 'mint', 2], ['y', '20 times the price', 'danger', 2]],
      go: [[0, 'ah', 'req'], [0, 'hm', 'poison', 1, 1100], [1, 'hm', 'heavy', 1], [1, 'hy', 'msg', 1], [2, 'hm', 'back', 1]],
      label: 'For the question of Rosa, one right answer costs the small model 13,320 tokens and the large model 3,462. But a token of the large model costs 20 times more, so the small model wins in dollars.' }; },
    function (b, phone) { return {
      o: objects(CHECK, SMALL, ['Form', 'Report', { rows: ['right', 'tokens', 'seconds', 'price'].map(function (t) { return { label: t, mark: b === 2 ? 'ok' : null }; }) }]), l: L, on: [['hy'], ['hm'], ['hx']], hi: ['y', 'hub', 'x'],
      n: [['y', 'knows the answer', 'mint', 0], ['hub', '3 runs, not 1', 'violet', 1], ['x', 'a range', 'mint', 2, null, phone ? '' : 'over']],
      go: [[0, 'hy', 'msg'], [1, 'hm', 'req'], [1, 'hm', 'back', 1, 1100], [2, 'hx', 'msg']],
      label: 'Each question has a check that knows the right answer. The test runs three times. The report gives the right answers, the tokens, the seconds and the price.' }; },
    function (b, phone) { return {
      o: objects(CHECK, b === 2 ? LARGE : SMALL, ['Form', 'Same tasks', { rows: ['simple', 'messy', 'none'].map(function (t) { return { label: t, mark: b ? 'ok' : null }; }) }]), l: L, on: [['hy'], ['hx', 'hm'], ['hx', 'hm']], hi: ['y', 'x', 'llm'],
      n: [['y', 'normal tests', 'mint', 0, 0], ['x', 'before and after', 'sand', 1, 1, phone ? '' : 'over'], ['x', 'three times', 'violet', 2, null, phone ? '' : 'over'], ['llm', 'a new model', 'sand', 2]],
      go: [[0, 'hy', 'msg'], [1, 'hx', 'msg'], [1, 'hm', 'req', 0, 900], [2, 'hm', 'req'], [2, 'hm', 'back', 1, 1100]],
      label: 'A small change of the text needs only the normal tests. A cut in the prompt needs the same tasks before and after. Another model needs the full test, three times.' }; }
  ];
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var STEPS = ['A cheap wrong answer', 'Count every try', 'Two numbers that look better', 'Each call reads everything again', 'Small model or large one', 'Check, repeat, report', 'When to measure it']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  window.LESSON_STAGE = { id: 'w10d15', title: 'Cost per successful task', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['right answer', '#9fd28f'], ['tokens', '#efb041', 1], ['wrong answer', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: draw };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d15"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.05, "beats": [{"t": 0.5, "d": 3.323, "text": "Rosa asks her bill app if her water payment went through."}, {"t": 4.573, "d": 3.261, "text": "A small, cheap model answers yes, and this is wrong."}, {"t": 8.584, "d": 3.167, "text": "A large model is right more often, but it has a higher price."}], "rule": ["warn", "The trap", "The price of a token is not the price of a right answer."]}, {"dur": 14.862, "beats": [{"t": 0.5, "d": 3.106, "text": "The test asks three questions, ten times each."}, {"t": 4.356, "d": 3.894, "text": "The check passes 22 answers, and 8 answers are wrong."}, {"t": 9.0, "d": 4.562, "text": "Divide all the tokens by the 22 right answers, also the tokens of the wrong ones."}], "rule": ["insight", "Key idea", "Cost per successful task = the tokens of all runs / the runs that pass."]}, {"dur": 14.966, "beats": [{"t": 0.5, "d": 4.406, "text": "2,496 tokens is the price of a try, not of a right answer."}, {"t": 5.656, "d": 4.364, "text": "2,330 is too low, because eight failed tries are missing in the sum."}, {"t": 10.771, "d": 2.895, "text": "With all tries in it, the number is 3,403."}], "rule": ["warn", "The trap", "The failed runs are often the longest ones. Without them, the number looks a third lower."]}, {"dur": 15.906, "beats": [{"t": 0.5, "d": 3.421, "text": "For the question of Rosa, the app calls the model three times."}, {"t": 4.671, "d": 3.416, "text": "The seven help pages travel with each of these calls."}, {"t": 8.837, "d": 5.769, "text": "Olivia takes them out, and the price falls from 3,403 to 1,385 tokens."}], "rule": ["tip", "Start here", "Cut the prompt to what the task needs. Then run the test again."]}, {"dur": 15.87, "beats": [{"t": 0.5, "d": 4.125, "text": "The question of Rosa is hard, and the small model often fails."}, {"t": 5.375, "d": 4.04, "text": "So its right answer needs about four times the tokens of the large model."}, {"t": 10.165, "d": 4.405, "text": "But its tokens are twenty times cheaper, so in dollars it wins."}], "rule": ["insight", "Key idea", "Count tokens on your own hardware. Count dollars when you pay for each token."]}, {"dur": 14.357, "beats": [{"t": 0.5, "d": 3.752, "text": "A wrong answer can look clean, so each question needs a check."}, {"t": 5.002, "d": 3.957, "text": "Run the test three times, because the numbers change from run to run."}, {"t": 9.71, "d": 3.347, "text": "Then report the right answers, the tokens, the seconds and the price."}], "rule": ["next", "Rule", "Count every run, divide by the runs that pass, and give a range."]}, {"dur": 14.041, "beats": [{"t": 0.5, "d": 3.17, "text": "A small change of the text needs only your normal tests."}, {"t": 4.42, "d": 4.22, "text": "A cut in the prompt needs the same tasks, before and after it."}, {"t": 9.39, "d": 3.351, "text": "Another model needs the full test, three times on each side."}], "rule": ["tip", "Rule", "Write the model, the date and the number of runs beside each number."]}]} };
  window.LESSON_STAGE = keep;
})();
