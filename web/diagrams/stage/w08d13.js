/* w08d13: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d13 · Know when a repair loop is stuck: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w08d13.tour.json). The bill app is the hub, with four arms: the check, Sam, the model and the draft of the payment request. */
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
    wide: { viewBox: [-250, -178, 492, 338], left: -212, right: 212, edge: [-250, 242], at: { hub: [0, 0], check: [-140, -70], sam: [140, -70], llm: [140, 70], draft: [-140, 70] },
      say: { ask: [70, -146, 200, 'br'], bot: [-4, -96, 180, 'none'] } },
    phone: { viewBox: [-180, -186, 360, 370], left: -172, right: 172, edge: [-180, 180], at: { hub: [0, 0], check: [-126, -63], sam: [126, -63], llm: [126, 63], draft: [-126, 63] },
      say: { ask: [66, -146, 170, 'br'], bot: [0, -92, 140, 'none'] } }
  };
  var SAM = ['Person', 'Sam', { role: 'customer', cut: 'short', hair: '#4A3325', beard: true, shirt: '#6F8F6B', skin: 'light', face: 'left' }];
  var L = [['sh', 'sam', 'hub'], ['hm', 'hub', 'llm'], ['hc', 'hub', 'check'], ['hd', 'hub', 'draft']];
  // the draft, with a cross at each field in `bad`
  var draft = function (bad) { return ['Form', 'Draft', { rows: ['amount', 'date', 'memo', 'account', 'approval'].map(function (t) { return { label: t, mark: !bad ? null : bad.indexOf(t) >= 0 ? 'bad' : 'ok' }; }) }]; };
  var objects = function (bad, open, orange) { return { hub: ['App', 'Bill app'], check: ['Gate', 'Check in code', { state: open ? 'open' : 'closed' }], sam: SAM, llm: ['Model', 'Model', orange ? { mat: 'orange' } : {}], draft: draft(bad) }; };
  var ALL = ['amount', 'date', 'memo', 'account', 'approval'], END = ['date', 'memo', 'approval'];
  var MAP = [
    function (b, phone) { return {
      o: objects(b ? ALL : null, false, b === 2), l: L, on: [['sh'], ['hm', 'hd'], ['hm']], hi: ['sam', 'draft', 'llm'],
      say: [['ask', 'Please pay my water bill.', 'ask', 0]],
      n: [['draft', '5 of 7 wrong', 'danger', 1, null, phone ? '' : 'over'], ['llm', 'only: "fix it"', 'danger', 2]],
      go: [[0, 'sh', 'req'], [1, 'hm', 'msg', 1], [1, 'hd', 'msg', 0, 1100], [2, 'hm', 'req']],
      label: 'Sam asks his bill app to pay the water bill. A model writes a draft of the payment request, and five of its seven fields are wrong. The app tells the model only: fix it.' }; },
    function (b) { return {
      o: objects(b ? ['memo', 'approval'] : ALL), l: L, on: [['hd', 'hc'], ['hc', 'hm'], []], hi: ['check', 'draft', 'check'],
      n: [['check', '5 open', 'danger', 0, 0], ['check', '5, 3, 2 open', 'mint', 1], ['hub', 'makes progress', 'mint', 2]],
      go: [[0, 'hd', 'msg', 1], [0, 'hc', 'msg', 0, 1100], [1, 'hm', 'msg', 1], [1, 'hc', 'back', 1, 1100]],
      label: 'A check in code counts the open defects after each draft. The count goes 5, 3, 2, so the loop makes progress.' }; },
    function (b, phone) { return {
      o: objects(['date', 'memo', 'approval'], false, true), l: L, on: [['hd'], ['hc'], []], hi: ['draft', 'check', 'hub'],
      n: [['draft', 'date: wrong again', 'danger', 0, null, phone ? '' : 'over'], ['check', '5, 3, 2, 3 open', 'danger', 1], ['hub', 'stops the loop', 'mint', 2]],
      go: [[0, 'hd', 'poison', 1], [1, 'hc', 'poison', 1]],
      label: 'In round three, the pay date is wrong again. The count goes from 2 to 3, and the app stops the loop.' }; },
    function (b) { return {
      o: objects(b < 2 ? ALL : ['approval']), l: L, on: [['hc', 'hm'], ['hm'], ['hm', 'hd']], hi: ['hub', 'llm', 'draft'],
      n: [['hub', 'sends a list', 'violet', 0], ['llm', 'what is right', 'mint', 1, 1], ['llm', '4 repairs, 1 call', 'mint', 2], ['check', '1 open', 'sand', 2]],
      go: [[0, 'hc', 'msg', 1], [0, 'hm', 'heavy', 0, 1100], [1, 'hm', 'heavy'], [2, 'hm', 'back', 1], [2, 'hd', 'back', 0, 1100]],
      label: 'The app sends the model a list with one record for each defect. The model repairs four defects in one call, and one defect stays open.' }; },
    function (b, phone) { return {
      o: objects(b < 2 ? ['approval'] : [], b === 2), l: L, on: [['hd'], ['sh'], ['sh', 'hd']], hi: ['draft', 'hub', 'sam'],
      say: [['bot', 'Do you approve this payment?', 'bot', 1], ['ask', 'Yes, I approve it.', 'ask', 2]],
      n: [['draft', 'no approval', 'danger', 0, 1, phone ? '' : 'over'], ['hub', 'blocked: waits', 'sand', 1, 1], ['draft', 'approved', 'mint', 2, null, phone ? '' : 'over'], ['check', '0 open', 'mint', 2]],
      go: [[1, 'sh', 'back', 1], [2, 'sh', 'req'], [2, 'hd', 'req', 0, 1100]],
      label: 'Only the approval is open. The app stops and asks Sam, and Sam approves. Then no defect is open.' }; },
    function (b, phone) { return {
      o: objects(b === 0 ? [] : b === 1 ? ['approval'] : END, b === 0, b === 2), l: L, on: [['hd'], ['sh'], ['hc']], hi: ['draft', 'sam', 'check'],
      n: [['draft', 'accepted', 'mint', 0, 0, phone ? '' : 'over'], ['sam', 'blocked: ask Sam', 'sand', 1], ['check', 'exhausted: stop', 'danger', 2]],
      go: [[0, 'hd', 'back', 1], [1, 'sh', 'msg', 1], [2, 'hc', 'poison', 1]],
      label: 'A run has three ends. Accepted: no defect is open. Blocked: ask Sam. Exhausted: the loop is stuck, and the draft does not go out.' }; },
    function (b, phone) { return {
      o: objects(b < 2 ? null : ['date', 'approval'], b === 0, b === 2), l: L, on: [['hc'], ['sh'], ['hm']], hi: ['check', 'sam', 'llm'],
      n: [['check', 'says yes or no', 'mint', 0], ['sam', 'a person looks', 'violet', 1], ['llm', 'the missing rule', 'mint', 2]],
      go: [[0, 'hc', 'msg'], [1, 'sh', 'msg', 1], [2, 'hm', 'heavy']],
      label: 'A loop helps when code can check the result. Without a check, a person looks. After two times fix it, send the missing rule.' }; }
  ];
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var STEPS = ['It is wrong, fix it', 'Count the open defects', 'When the loop is stuck', 'Send a defect list', 'Some defects need a person', 'Three ends of a run', 'When to use a loop, and dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  window.LESSON_STAGE = { id: 'w08d13', title: 'Know when a repair loop is stuck', level: 'Intermediate',
    legend: [['question or approval', '#f3b47f'], ['repaired', '#9fd28f'], ['draft or list', '#efb041', 1], ['defect', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: draw };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d13"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.529, "beats": [{"t": 0.5, "d": 3.421, "text": "Sam asks his bill app to pay the water bill."}, {"t": 4.671, "d": 4.488, "text": "A model writes the payment request, but 5 of its 7 fields are wrong."}, {"t": 9.909, "d": 4.32, "text": "The app tells the model only one line: it is wrong, fix it."}], "rule": ["warn", "The trap", "One line does not say what is wrong. So the model must guess."]}, {"dur": 13.368, "beats": [{"t": 0.5, "d": 3.988, "text": "After each new draft, a check in code counts the open defects."}, {"t": 5.238, "d": 3.142, "text": "The count goes from 5 to 3, and then to 2."}, {"t": 9.13, "d": 2.938, "text": "The number goes down, so the loop makes progress."}], "rule": ["insight", "Key idea", "The count comes from code. Do not ask the model if its draft is better."]}, {"dur": 12.017, "beats": [{"t": 0.5, "d": 2.571, "text": "In round three, the pay date is wrong again."}, {"t": 3.821, "d": 2.89, "text": "So the count goes up, from 2 to 3."}, {"t": 7.462, "d": 3.256, "text": "The app stops the loop, because an old defect came back."}], "rule": ["next", "Rule", "Stop when a defect comes back, or when the count stays flat for two rounds."]}, {"dur": 14.529, "beats": [{"t": 0.5, "d": 4.195, "text": "Now the app sends a list, with one record for each defect."}, {"t": 5.445, "d": 2.553, "text": "Each record says what is wrong, and what is right."}, {"t": 8.747, "d": 4.481, "text": "The model repairs 4 defects in one call, and 1 stays open."}], "rule": ["tip", "Start here", "Write each hint from the rule in code. A wrong hint misleads the model."]}, {"dur": 13.431, "beats": [{"t": 0.5, "d": 4.37, "text": "The last open defect is the approval, and no model can repair it."}, {"t": 5.62, "d": 3.407, "text": "So the loop stops at once, and the app asks Sam."}, {"t": 9.777, "d": 2.354, "text": "Sam approves, and no defect is open."}], "rule": ["next", "Rule", "Never fill a missing approval, key or fact. Name it, and ask the person."]}, {"dur": 16.096, "beats": [{"t": 0.5, "d": 4.4, "text": "If no defect is open, the draft is accepted and goes out."}, {"t": 5.65, "d": 4.665, "text": "If only a person can go on, the run is blocked, so ask this person."}, {"t": 11.064, "d": 3.731, "text": "If the loop is stuck, the run is exhausted, and its draft stays here."}], "rule": ["insight", "Key idea", "Only an accepted draft ships. The last draft of a stuck loop does not."]}, {"dur": 13.27, "beats": [{"t": 0.5, "d": 3.452, "text": "A loop helps when code can check the result, such as a test."}, {"t": 4.702, "d": 3.082, "text": "Without such a check, a person looks at the draft."}, {"t": 8.534, "d": 3.436, "text": "And after two times fix it, stop and send the missing rule."}], "rule": ["tip", "Tip", "The model is often not the problem. The message is."]}]} };
  window.LESSON_STAGE = keep;
})();
