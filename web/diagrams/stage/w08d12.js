/* w08d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d12 · Harness engineering: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w08d12.tour.json). The harness is the hub, with four arms: the tool, the customer (Kate, the developer on call, in the steps 1 and 4 and 7), the model, and one place that changes from step to step. */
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
  var OVER = { Form: 26, Ledger: 34, Stopwatch: 38, Server: 74, Person: 34 };
  var FORM = {
    wide: { viewBox: [-250, -178, 492, 338], left: -212, right: 212, edge: [-250, 242], at: { hub: [0, 0], tool: [-140, -70], kate: [140, -70], llm: [140, 70], x: [-140, 70] },
      say: { ask: [70, -146, 200, 'br'], bot: [0, -104, 190, 'none'] } },
    phone: { viewBox: [-180, -186, 360, 370], left: -172, right: 172, edge: [-180, 180], at: { hub: [0, 0], tool: [-126, -63], kate: [126, -63], llm: [126, 63], x: [-126, 63] },
      say: { ask: [66, -146, 170, 'br'], bot: [4, -100, 150, 'none'] } }
  };
  var KATE = ['Person', 'Kate', { role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true, face: 'left' }];
  var CUST = ['Person', 'Customer', { role: 'customer', hair: '#4A3B33', shirt: '#7FA487', skin: 'tan', face: 'left' }];
  var L = [['kh', 'kate', 'hub'], ['hm', 'hub', 'llm'], ['ht', 'hub', 'tool'], ['hx', 'hub', 'x', 'end']];
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var MAP = [
    function (b) { return {
      o: Object.assign({ hub: ['App', 'Bill app'], kate: b === 3 ? KATE : CUST, llm: ['Model', 'Model'], tool: ['Server', 'Payment service'] }, { x: b === 3 ? ['Ledger', 'Trace', {}] : ['Stopwatch', 'Clock of the run', {}] }),
      l: L, on: [['kh'], ['ht'], [], ['hx']], hi: ['kate', 'tool', 'x', 'x'],
      say: [['ask', 'Did both payments go through?', 'ask', 0, 2]],
      n: [['tool', 'no answer', 'danger', 1], ['x', 'nobody reads it', 'danger', 2, 2], ['hub', 'waits', 'sand', 2], ['x', '1 call, then nothing', 'danger', 3], ['kate', 'on call', 'mint', 3]],
      go: [[0, 'kh', 'req'], [1, 'ht', 'req']],
      label: 'A customer asks the bill app about two payments. The app calls the payment service, and no answer comes back. The clock of the run does not help, because the code waits. Kate, the developer on call, sees it in the trace.' }; },
    function () { return {
      o: { hub: ['App', 'Harness'], kate: CUST, llm: ['Model', 'Model'], tool: ['Server', 'Payment service'], x: ['Ledger', 'Trace', {}, 2] },
      l: L, on: [['hm'], ['hm', 'ht'], ['hx']], hi: ['llm', 'hub', 'x'],
      n: [['llm', 'picks the next step', 'violet', 0], ['hub', 'runs the step', 'mint', 1], ['x', 'one line for each call', 'sand', 2]],
      go: [[0, 'hm', 'mine', 1], [1, 'ht', 'req'], [1, 'ht', 'back', 1, 1100], [2, 'hx', 'msg']],
      label: 'The model picks the next step. The harness, the code around the model, calls the tool, and it writes each call into the trace.' }; },
    function () { return {
      o: { hub: ['App', 'Harness'], kate: CUST, llm: ['Model', 'Model'], tool: ['Server', 'Payment service'], x: ['Ledger', 'Trace', {}] },
      l: L, on: [['ht'], ['hm'], ['kh'], ['hx']], hi: ['tool', 'hub', 'kate', 'x'],
      say: [['bot', 'This data is not available now.', 'good', 2]],
      n: [['tool', 'at most 5 seconds', 'mint', 0], ['hub', 'writes FAILED', 'mint', 1], ['x', '2 tool errors', 'danger', 3]],
      go: [[0, 'ht', 'req'], [1, 'hm', 'poison'], [2, 'kh', 'back', 1], [3, 'hx', 'poison']],
      label: 'The harness waits at most 5 seconds for the payment service. Then it sends FAILED to the model, and the model tells the customer that the data is not available. The trace shows two tool errors.' }; },
    function (b, phone) { return {
      o: { hub: ['App', 'Harness'], kate: KATE, llm: ['Model', 'False model', { mat: 'slab' }], tool: ['Server', 'False service', { mat: 'slab' }], x: ['Form', 'Test', { rows: [row('ends in 5 s', b ? b === 1 ? 'bad' : 'ok' : null), row('says FAILED', b ? b === 1 ? 'bad' : 'ok' : null)] }] },
      l: [L[0], L[1], L[2], ['hx', 'hub', 'x', 'both']], on: [['kh'], ['ht'], ['ht', 'hx']], hi: ['tool', 'x', 'x'],
      n: [['tool', 'never answers', 'sand', 0], ['x', '1 failed', 'danger', 1, 1, phone ? '' : 'over'], ['x', '1 passed', 'mint', 2, null, phone ? '' : 'over'], ['hub', 'no limit: 60 seconds', 'danger', 1, 1], ['hub', 'with the limit', 'mint', 2]],
      go: [[0, 'kh', 'req'], [1, 'ht', 'req'], [2, 'ht', 'req'], [2, 'hx', 'msg', 0, 1100]],
      label: 'Kate builds a false payment service that never answers, and a false model. Without the limit, the test fails after 60 seconds. With the limit, the test passes.' }; },
    function (b) { return {
      o: { hub: ['App', 'Harness'], kate: CUST, llm: ['Model', 'Model', b === 1 ? { mat: 'orange' } : {}], tool: ['Server', 'Bill service'], x: ['Ledger', 'Trace', {}] },
      l: L, on: [['ht'], ['hm'], ['ht', 'hm', 'hx']], hi: ['tool', 'llm', 'hub'],
      n: [['tool', 'ok, but no amount', 'danger', 0], ['llm', '45.3% invented one', 'danger', 1, 1], ['hub', 'no data: FAILED', 'mint', 2], ['llm', 'does not guess', 'mint', 2], ['x', 'marked as failed', 'mint', 2]],
      go: [[0, 'ht', 'poison', 1], [1, 'hm', 'poison'], [2, 'hm', 'msg'], [2, 'hx', 'msg']],
      label: 'The bill service says ok, but it sends no amount. In a study, models invented an answer in 45.3 percent of such cases. The harness finds no data and writes FAILED.' }; },
    function (b, phone) { return {
      o: { hub: ['App', 'Harness', b === 1 ? { dim: true } : {}], kate: CUST, llm: ['Model', 'Model'], tool: ['Server', 'Payment service'], x: ['Form', 'Saved state', { rows: b ? [row('call 1', 'ok'), row('call 2')] : [row('call 1', 'ok')] }] },
      l: L, on: [['hx'], [], ['hx', 'hm'], ['ht']], hi: ['x', '', 'x', 'tool'],
      n: [['x', 'saved each time', 'mint', 0, 2, phone ? '' : 'over'], ['hub', 'stops at call 2', 'danger', 1, 1], ['hub', 'goes on at call 2', 'mint', 2], ['tool', 'paid only once', 'mint', 3]],
      go: [[0, 'hx', 'msg'], [2, 'hx', 'msg', 1], [2, 'hm', 'req', 0, 1100], [3, 'ht', 'req']],
      label: 'The harness saves the state before each call to the model. It stops at call 2, reads the saved state, and goes on at call 2. The payment service pays each payment number only once.' }; },
    function (b, phone) { return {
      o: { hub: ['App', 'Harness'], kate: KATE, llm: ['Model', 'Model', b === 2 ? { mat: 'orange' } : {}], tool: ['Server', 'Payment service'], x: ['Form', 'Fault test', { rows: ['silent', 'error', 'empty', 'crash'].map(function (t) { return row(t, b ? 'ok' : null); }) }] },
      l: [L[0], L[1], L[2], ['hx', 'hub', 'x', 'both']], on: [['ht'], ['hx'], ['hm']], hi: ['tool', 'x', 'llm'],
      n: [['tool', 'silent on purpose', 'danger', 0], ['x', '5 runs each', 'sand', 1, null, phone ? '' : 'over'], ['llm', '2 invented amounts', 'danger', 2]],
      go: [[0, 'ht', 'req'], [1, 'hx', 'msg'], [2, 'hm', 'poison', 1]],
      label: 'The payment service is silent on purpose. A fault test runs each fault 5 times, and each guard reacts. Two answers have an invented amount.' }; },
    function (b, phone) { return {
      o: b === 0 ? { hub: ['App', 'Your code'], llm: ['Model', 'Model'], x: ['Stopwatch', 'Time limit', {}] } : b === 1 ? { hub: ['App', 'Framework'], llm: ['Model', 'Model'], tool: ['Server', 'Your tools'], x: ['Form', 'Its limits', { rows: [row('steps'), row('time'), row('money')] }] } :
        { hub: ['App', 'Your harness'], llm: ['Model', 'Model'], tool: ['Server', 'Your tools'], x: ['Form', 'Each part', { rows: ['limits', 'FAILED', 'state', 'trace'].map(function (t) { return row(t, 'ok'); }) }] },
      l: L, on: [['hm'], ['hm', 'ht'], ['hm', 'ht', 'hx']], hi: ['x', 'x', 'hub'],
      n: [['llm', 'one call', 'sand', 0, 0], ['x', 'this is enough', 'mint', 0, 0], ['hub', 'has a harness', 'violet', 1, 1], ['x', 'read them first', 'danger', 1, 1, phone ? '' : 'over'], ['hub', 'your own loop', 'mint', 2]],
      go: [[0, 'hm', 'req'], [0, 'hm', 'back', 1, 1100], [1, 'hm', 'req'], [1, 'ht', 'req', 0, 1100], [2, 'hm', 'req'], [2, 'ht', 'req', 0, 1100], [2, 'hx', 'msg', 0, 2200]],
      label: 'Three cases. One model call with no tools needs only a time limit. A framework has its own harness with limits to read. Your own loop with tools needs limits, FAILED, a saved state and a trace.' }; }
  ];
  var NB = [4, 3, 4, 3, 3, 4, 3, 3];
  var STEPS = ['A clock that cannot help', 'The code around the model', 'A limit for each call', 'A test with a silent service', 'An ok with no data', 'Save before each call', 'Break it on purpose', 'When do you need a harness?']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  window.LESSON_STAGE = { id: 'w08d12', title: 'Harness engineering: the code around the agent loop', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['result or state', '#efb041', 1], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: draw };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d12"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.07, "beats": [{"t": 0.5, "d": 3.382, "text": "A customer asks the bill app if both payments went through."}, {"t": 4.632, "d": 3.4, "text": "The app sends a request to the payment service, and nothing comes back."}, {"t": 8.782, "d": 3.427, "text": "The clock of the run does not help, because the code cannot read it now."}, {"t": 12.958, "d": 2.811, "text": "Kate, the developer on call, finds this in the trace."}], "rule": ["warn", "The trap", "The code reads the run clock only before a model call. A silent tool blocks the code before that."]}, {"dur": 14.274, "beats": [{"t": 0.5, "d": 4.449, "text": "The harness sends all messages, and the model returns its next step."}, {"t": 5.699, "d": 3.715, "text": "Then the harness calls the tool and carries the result back to the model."}, {"t": 10.163, "d": 2.811, "text": "Each of these moves leaves one line in the trace."}], "rule": ["insight", "Key idea", "The model picks the next step. The harness decides how a run ends."]}, {"dur": 18.098, "beats": [{"t": 0.5, "d": 3.449, "text": "Now the harness waits only 5 seconds for each tool call."}, {"t": 4.699, "d": 3.716, "text": "Then it writes a result itself, and this result says FAILED."}, {"t": 9.165, "d": 3.672, "text": "So the model tells the customer that the data is not available now."}, {"t": 13.587, "d": 3.211, "text": "Two tool errors go into the trace, and Kate finds them there."}], "rule": ["next", "Rule", "Give each tool call its own limit. Count the tool errors in the trace."]}, {"dur": 17.417, "beats": [{"t": 0.5, "d": 2.949, "text": "Kate builds a false payment service that never answers."}, {"t": 4.199, "d": 5.687, "text": "She takes the limit away: the test waits 60 seconds, and then it is red."}, {"t": 10.636, "d": 5.481, "text": "She puts the limit back: FAILED arrives in time, and the test is green."}], "rule": ["tip", "Key idea", "A test proves something only if it can fail. Run it one time without the limit."]}, {"dur": 14.906, "beats": [{"t": 0.5, "d": 4.081, "text": "The bill service says that all is okay, but it sends no amount."}, {"t": 5.331, "d": 3.938, "text": "If this goes to the model as it is, the model can fill the gap itself."}, {"t": 10.019, "d": 3.586, "text": "So the harness changes it into FAILED on the way to the model."}], "rule": ["warn", "The trap", "An empty ok looks like success in your code, your trace and your dashboard."]}, {"dur": 17.507, "beats": [{"t": 0.5, "d": 3.349, "text": "Before each call to the model, the harness saves the state."}, {"t": 4.599, "d": 2.618, "text": "Then the program stops at call 2."}, {"t": 7.967, "d": 3.747, "text": "The new start reads the saved state and goes on at call 2."}, {"t": 12.463, "d": 3.744, "text": "A payment can run two times now, so it gets its own number."}], "rule": ["insight", "Key idea", "The step of the crash runs again. Make each tool safe to run two times."]}, {"dur": 13.932, "beats": [{"t": 0.5, "d": 3.027, "text": "Now Kate makes the payment service silent on purpose."}, {"t": 4.277, "d": 3.598, "text": "She runs each fault 5 times, and each guard must react."}, {"t": 8.625, "d": 4.007, "text": "But two answers had an invented amount, so check the answer too."}], "rule": ["next", "Rule", "Break each part on purpose, and run each fault more than one time."]}, {"dur": 14.436, "beats": [{"t": 0.5, "d": 3.19, "text": "One call goes to the model, and one clock watches it."}, {"t": 4.44, "d": 4.218, "text": "A framework calls your tools, and its own settings decide when the run ends."}, {"t": 9.408, "d": 3.728, "text": "Your own loop calls the tools, so all four parts are your work."}], "rule": ["next", "Rule", "Give each tool call a limit, and turn each failure into a clear FAILED."]}]} };
  window.LESSON_STAGE = keep;
})();
