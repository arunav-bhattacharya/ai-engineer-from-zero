/* w09d16: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d16 · Fix one branch, keep the rest: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w09d16.tour.json). The memo is the hub: the source step and the other steps give it their results, and the check and Sam read it. */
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
    wide: { viewBox: [-245, -178, 492, 352], left: -212, right: 212, edge: [-245, 247], at: { hub: [0, 0], src: [-140, -70], sam: [140, -70], check: [140, 70], x: [-140, 70] },
      say: { ask: [70, -146, 200, 'br'], bot: [-4, -96, 180, 'none'] } },
    phone: { viewBox: [-180, -186, 360, 370], left: -172, right: 172, edge: [-180, 180], at: { hub: [0, 0], src: [-126, -63], sam: [126, -63], check: [126, 63], x: [-126, 63] },
      say: { ask: [66, -146, 170, 'br'], bot: [0, -92, 140, 'none'] } }
  };
  var SAM = ['Person', 'Sam', { role: 'customer', cut: 'short', hair: '#4A3325', beard: true, shirt: '#6F8F6B', skin: 'light', face: 'left' }];
  // src: the step with the old source, hub: the memo, check: the check; `bad` holds the ones that are too old
  var objects = function (o) {
    var bad = o.bad || [], mat = function (k, good) { return { mat: bad.indexOf(k) >= 0 ? 'orange' : good }; };
    return { hub: ['App', o.hub || 'Memo step', mat('hub', 'blue')], src: o.src || ['Tool', 'Source: yes', mat('src', 'green')], sam: SAM,
      check: ['Gate', 'Check', { state: o.open ? 'open' : 'closed' }], x: o.x || ['Docs', '3 other steps', { count: 3 }] };
  };
  var L = [['mh', 'src', 'hub', 'end'], ['mx', 'x', 'hub', 'end'], ['mc', 'hub', 'check'], ['ms', 'hub', 'sam']];
  var KEYS = ['Vault', 'Cache', {}], row = function (label, mark) { return { label: label, mark: mark }; };
  var MAP = [
    function (b) { return {
      o: objects({ bad: b ? ['src', 'hub'] : [] }), l: L, on: [['ms'], ['mh'], ['mc']], hi: ['sam', 'src', 'check'],
      say: [['ask', 'One day late: is there a fee?', 'ask', 0]],
      n: [['src', 'old source', 'danger', 1], ['hub', 'wrong too', 'danger', 1], ['check', 'finds the fault', 'mint', 2]],
      go: [[0, 'ms', 'req', 1], [1, 'mh', 'poison'], [2, 'mc', 'poison']],
      label: 'Sam asks about a late fee. A helper works in six steps: a source step, three other steps, the memo and the check. The source is too old, so the memo is wrong too.' }; },
    function (b) { return {
      o: objects({ bad: b ? ['src', 'hub'] : ['src'] }), l: L, on: [['mh'], ['mh', 'mc'], ['mx']], hi: ['src', ['hub', 'check'], 'x'],
      n: [['src', 'start here', 'danger', 0], ['hub', 'too old', 'danger', 1], ['check', 'too old', 'danger', 1], ['x', 'can stay', 'mint', 2]],
      go: [[0, 'mh', 'poison'], [1, 'mh', 'poison'], [1, 'mc', 'poison', 0, 1100], [2, 'mx', 'back']],
      label: 'Start at the source step and follow the arrows. They reach the memo and the check. The three other steps can stay.' }; },
    function (b) { return {
      o: objects({ x: KEYS }), l: L, on: [[], ['mh', 'mc'], ['mx']], hi: ['src', ['src', 'hub', 'check'], 'x'],
      n: [['src', 'a key for its input', 'violet', 0, 0], ['src', 'new key: runs', 'sand', 1], ['hub', 'new key: runs', 'sand', 1], ['check', 'new key: runs', 'sand', 1], ['x', '3 old results', 'mint', 2]],
      go: [[1, 'mh', 'msg'], [1, 'mc', 'msg', 0, 1100], [2, 'mx', 'back']],
      label: 'Each step has a key. The repair changes the key of the source step, the memo step and the check, so these three run. The cache gives the results of the other three.' }; },
    function (b) { return {
      o: objects({ bad: b === 2 ? ['src', 'hub'] : [] }), l: L, on: [['mh', 'mc'], ['mx'], ['mx', 'mh', 'mc']], hi: [['src', 'hub', 'check'], 'x', 'x'],
      n: [['hub', '3 calls, not 6', 'mint', 0, 0], ['x', '2 of them run too', 'danger', 1, 1], ['hub', '5 steps run', 'danger', 1, 1], ['x', 'the plan is wrong', 'danger', 2], ['hub', 'all 6 run', 'danger', 2]],
      go: [[0, 'mh', 'msg'], [0, 'mc', 'msg', 0, 1100], [1, 'mx', 'heavy'], [2, 'mx', 'poison'], [2, 'mc', 'poison', 0, 1100]],
      label: 'The repair needs 3 calls in place of 6. A library can run 5 steps. If the plan is wrong, all 6 steps run again.' }; },
    function (b, phone) { return {
      o: objects({ hub: 'Memo', bad: b ? ['hub'] : [], open: b < 2, x: ['Form', 'The pass', { rows: b < 2 ? [row('passed', 'ok')] : [row('passed', 'ok'), row('memo', 'bad'), row('sources', 'ok'), row('check', 'ok')] }] }),
      l: [L[0], ['mx', 'hub', 'x'], L[2], L[3]], on: [['mc'], ['ms'], ['mx']], hi: ['hub', 'x', 'x'],
      n: [['check', 'passes the memo', 'mint', 0, 0], ['hub', 'one more line', 'danger', 0], ['x', 'still says yes', 'danger', 1, 1, phone ? '' : 'over'], ['x', 'another hash', 'mint', 2, null, phone ? '' : 'over'], ['sam', 'nobody checked it', 'danger', 1, 1], ['sam', 'no unchecked memo', 'mint', 2]],
      go: [[0, 'mc', 'back', 1], [1, 'ms', 'poison'], [2, 'mx', 'msg']],
      label: 'The check passes the memo, and then the memo gets one more line. A simple pass still says yes. A pass with the hash of the memo does not match, so the app does not send the memo.' }; },
    function (b) { return {
      o: objects({ hub: b < 2 ? 'Memo' : 'Merge step', bad: b === 1 ? ['hub'] : [], src: ['Tool', 'Step A', { mat: 'green' }], x: ['Tool', 'Step B', { mat: 'purple' }] }), l: L, on: [['mh', 'mx'], ['mh', 'mx'], ['mh', 'mx']], hi: [['src', 'x'], 'src', 'hub'],
      n: [['src', 'its change is lost', 'danger', 1, 1], ['x', 'writes all of it', 'danger', 1, 1], ['src', 'only a draft', 'mint', 2], ['x', 'only a draft', 'mint', 2], ['hub', 'keeps both', 'mint', 2]],
      go: [[0, 'mh', 'msg'], [0, 'mx', 'msg'], [1, 'mh', 'poison'], [1, 'mx', 'heavy', 0, 700], [2, 'mh', 'back'], [2, 'mx', 'back']],
      label: 'Step A and step B change the same memo. If each one writes the full memo, one change is lost. With two drafts and a merge step, both changes stay.' }; }
  ];
  var NB = [3, 3, 3, 3, 3, 3];
  var STEPS = ['One old source', 'Follow the arrows', 'A key for each step', 'What you really save', 'A pass for one memo', 'Two changes, one memo']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  window.LESSON_STAGE = { id: 'w09d16', title: 'Fix one branch, keep the rest', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['new result', '#efb041', 1], ['old or wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: draw };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d16"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.387, "beats": [{"t": 0.5, "d": 4.183, "text": "Sam asks about a late fee, and a helper answers in six steps."}, {"t": 5.433, "d": 3.079, "text": "One step uses an old source, so the memo is wrong too."}, {"t": 9.262, "d": 3.824, "text": "The check finds the fault. Must all six steps run again?"}], "rule": ["warn", "The trap", "A full new run also pays again for the steps that are good."]}, {"dur": 13.094, "beats": [{"t": 0.5, "d": 2.824, "text": "Start at the wrong step, and follow the arrows."}, {"t": 4.074, "d": 3.189, "text": "They reach the memo and the check, so these results are too old."}, {"t": 8.014, "d": 3.78, "text": "The other three steps never read the old source, so they can stay."}], "rule": ["insight", "Key idea", "An arrow means that one step reads the result of another one. A fault moves along the arrows."]}, {"dur": 14.65, "beats": [{"t": 0.5, "d": 3.959, "text": "Each step gets a key, a short code made from all that it reads."}, {"t": 5.209, "d": 3.745, "text": "The repair changes the key of the wrong step, then the memo and the check."}, {"t": 9.704, "d": 3.646, "text": "The other three keys are the same, so the cache gives the old results."}], "rule": ["insight", "Key idea", "If one letter that a step reads changes, its key changes, and the step runs again."]}, {"dur": 14.328, "beats": [{"t": 0.5, "d": 4.078, "text": "This repair needs three calls, and a full run needs six."}, {"t": 5.328, "d": 4.351, "text": "But a library can run two good steps again, so five steps run."}, {"t": 10.43, "d": 2.599, "text": "And if the plan itself is wrong, you save nothing."}], "rule": ["tip", "Start here", "Find out what your framework runs again after a fix, before you write your own runner."]}, {"dur": 14.155, "beats": [{"t": 0.5, "d": 3.177, "text": "The check passes the memo, and then one more line comes in."}, {"t": 4.427, "d": 3.922, "text": "A simple pass still says yes, so nobody checks the new line."}, {"t": 9.099, "d": 3.756, "text": "So the pass keeps the hash of the memo, and the app compares it."}], "rule": ["next", "Rule", "A pass counts only for the exact text that the check read."]}, {"dur": 14.24, "beats": [{"t": 0.5, "d": 3.481, "text": "Now two steps change the same memo at the same time."}, {"t": 4.731, "d": 3.74, "text": "Each one writes the full memo back, so the first change is lost."}, {"t": 9.221, "d": 3.719, "text": "With two drafts and one merge step, both changes stay."}], "rule": ["next", "Rule", "Each branch sends only a draft. One merge step writes the memo."]}]} };
  window.LESSON_STAGE = keep;
})();
