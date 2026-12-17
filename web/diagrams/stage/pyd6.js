/* pyd6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd6 · Drills day: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The hub: your drills.py (an App). You (a Person), or the bills data (Docs), sit 10 cells up U. The runner, drill.py
   (a Tool), or the Payment model (a Form), sits 10 cells up V. The test (a Gate) sits 7 cells down U, clear of the
   code's name, and the result (a Receipt) 5 cells more; the log (a Receipt) faces it 12 cells down -V. The log step puts
   a Signpost 6 cells down U, with routes of 8 cells to an on-target drill (V) and a slow drill (U). The repeat step puts
   three Receipts on three spokes, 12 cells each.
   The stage centre is the hub (x -84): the drill loop is a diamond round it. Notes stand on the top band in two columns
   280 px either side of the hub; the repeat step's list and its moral stand on the centre line, over and under the stage.
   Each step is a run of beats (content/pyd6.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    app: G.app(-84, -14), nwP: G.person(-224, -84), nwD: G.docs(-224, -84),
    neT: G.tool(56, -84), neF: G.form(56, -84), neR: G.receipt(84, -98),
    gate: G.gate(14, 35), seR: G.receipt(84, 70), swR: G.receipt(-252, 70),
    or: G.signpost(0, 28), up: G.receipt(112, -28), dn: G.receipt(112, 84)
  };
  var CX = -84, LX = CX - 280, RX = CX + 280, TOP = [-150, -122];
  var SLOT = [[LX, TOP[0]], [LX, TOP[1]], [RX, TOP[0]], [RX, TOP[1]]];  // left column, then right column
  var STEPS = [
    { t: 'One drill, on the clock', short: 'Warm-up', sec: 0 },
    { t: 'Warm-up: ten one-minute drills', short: 'Core', sec: 1 },
    { t: 'Core: twelve drills on data', short: 'Stretch', sec: 2 },
    { t: 'Stretch: eight drills, up to async', short: 'The log', sec: 3 },
    { t: 'A slow pass goes on the list', short: 'Repeats', sec: 4 },
    { t: 'Repeat after a gap', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {}, E = [], over = '', pk = '', anims = [];
    var link = function (id, a, c, o) { L[id] = D.Connect(a, c, Object.assign({ id: id }, o || {})); };
    var put = function (o, svg, fade) { E.push([o.y, o.x, fade ? '<g opacity=".4">' + svg + '</g>' : svg]); };
    var name = function (o, text, tone) { over += P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var slot = function (i, text, tone, k) { over += note(SLOT[i][0], SLOT[i][1], text, tone, k); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1200 }, o || {})]); };
    var app = function (text, hi, tone) { put(O.app, D.App({ x: O.app.x, y: O.app.y, highlight: hi })); name(O.app, text, hi ? (tone || 'mint') : 'plain'); };
    var rec = function (o, total, text, hi, tone, lines, fade) { put(o, D.Receipt({ x: o.x, y: o.y, lines: lines || 2, total: total, highlight: hi }), fade); name(o, text, tone || (hi ? 'mint' : 'plain')); };
    var test = function (hi, text) {
      put(O.gate, D.Gate({ x: O.gate.x, y: O.gate.y, state: 'open', highlight: hi }));
      over += P({ x: O.gate.x - 46, y: O.gate.y + 67, text: text || 'the test', tone: hi ? 'mint' : 'plain' });
    };
    // the drill loop: a source up U, a helper up V, the test, the result, and the log down -V
    function loop(o) {
      link('sa', o.src, O.app, {}); link('ha', o.help, O.app, { variant: 'dashed' });
      link('ag', O.app, O.gate, {}); link('gr', O.gate, O.seR, {}); link('al', O.app, O.swR, { variant: o.log ? 'solid' : 'off' });
    }

    if (s === 0) {  // one drill on the clock
      loop({ src: O.nwP, help: O.neT, log: at(3) });
      put(O.nwP, D.Person({ x: O.nwP.x, y: O.nwP.y, role: 'engineer', face: 'right', highlight: now(1) })); name(O.nwP, 'you, typing', now(1) ? 'mint' : 'plain');
      put(O.neT, D.Tool({ x: O.neT.x, y: O.neT.y, highlight: now(0) })); name(O.neT, 'drill.py 7', now(0) ? 'mint' : 'plain');
      app('drills.py: d07', now(1));
      test(now(2), 'test_d07');
      rec(O.seR, at(3) ? 'PASS' : '?', at(3) ? 'd07: PASS in 0:38' : 'PASS or FAIL', at(3), null, 2, !at(2));
      rec(O.swR, '0:38', 'drill_log.jsonl', now(3), null, 3, !at(3));
      slot(0, 'd07: swap((1, 2)) returns (2, 1)', 'sand', 0); slot(1, '(target: 1 min)', 'violet', 0);
      if (at(1)) slot(2, 'the clock runs: 0:12 … 0:38', 'plain', 1);
      if (at(2)) slot(3, 'Return → pytest -k test_d07', 'mint', 2);
      if (now(0)) go('ha', 'd', 'msg', { duration: 1400 });
      if (now(1)) go('sa', 'w', 'write', { duration: 1400 });
      if (now(2)) { go('ag', 'q', 'req', { duration: 900 }); go('gr', 'r', 'back', { duration: 900, delay: 1000 }); }
      if (now(3)) go('al', 'l', 'write', { duration: 1200 });
    }
    if (s === 1 || s === 2 || s === 3) {  // the three tiers
      var tier = [null, ['warm-up', '1 min', 'd01 to d10'], ['core', '2 min', 'd11 to d22'], ['stretch', '3 min', 'd23 to d30']][s];
      var src = s === 2 ? O.nwD : O.nwP, help = s === 3 ? O.neF : O.neT;
      loop({ src: src, help: help, log: now(3) });
      if (s === 2) { put(O.nwD, D.Docs({ x: O.nwD.x, y: O.nwD.y, highlight: now(0) || now(1) })); name(O.nwD, 'BILLS · bills.json', now(0) || now(1) ? 'mint' : 'plain'); }
      else { put(O.nwP, D.Person({ x: O.nwP.x, y: O.nwP.y, role: 'engineer', face: 'right' })); name(O.nwP, 'you, typing'); }
      if (s === 3) { put(O.neF, D.Form({ x: O.neF.x, y: O.neF.y, title: 'Payment', rows: [{ label: 'id: P-1001', mark: 'ok' }, { label: 'amount > 0', mark: 'ok' }, { label: 'status', mark: 'ok' }], highlight: now(0) })); name(O.neF, 'd23: Payment', now(0) ? 'mint' : 'plain'); }
      else { put(O.neT, D.Tool({ x: O.neT.x, y: O.neT.y })); name(O.neT, 'drill.py ' + tier[0].replace('-', '')); }
      app('drills.py: ' + tier[2], !now(3));
      test(!now(3), 'the tests');
      rec(O.seR, 'PASS', now(3) ? tier[2] + ': all PASS' : 'PASS', true, null, 2);
      rec(O.swR, tier[1], 'the log', now(3), null, 3, !now(3));
      var notes = s === 1 ? [['d01 money(1234.5) → "$1,234.50"', 'sand'], ['d02 is_blank: True for None, "" and "   "', 'sand'], ['d04 mask(…) → "************1234"', 'sand']]
        : s === 2 ? [['d11 totals_by_biller(BILLS) → a dict', 'sand'], ['d12 sort_ids: amount, largest first, ties by id', 'sand'], ['d16 a frozen dataclass Bill · mark_paid', 'sand']]
        : [['d23 Payment: a Pydantic model, three rules', 'violet'], ['d27 log_block: "end pay", even on an error', 'violet'], ['d29 retry: waits 0.1 and 0.2 s, a fake sleep', 'violet'], ['d30 double_all with gather → [2, 4, 6]', 'violet']];
      notes.forEach(function (n, i) { if (at(i)) slot(i, n[0], now(i) ? n[1] : 'plain', i); });
      if (s < 3 && at(3)) slot(3, ['', 'ten drills · one minute each', 'twelve drills · two minutes each'][s], 'mint', 3);
      if (b < 3 || s === 3) { go('sa', 'w', 'write', { duration: 1000 }); go('ag', 'q', 'req', { duration: 900, delay: 1100 }); go('gr', 'r', 'back', { duration: 900, delay: 2100 }); }
      if (now(3) && s < 3) go('al', 'l', 'write', { duration: 1200 });
    }
    if (s === 4) {  // the log picks the slow drills
      link('fa', O.nwD, O.app, {}); link('ao', O.app, O.or, {});
      link('ou', O.or, O.up, { variant: at(1) ? 'solid' : 'off' }); link('od', O.or, O.dn, { variant: at(2) ? 'solid' : 'off' });
      put(O.nwD, D.Docs({ x: O.nwD.x, y: O.nwD.y, highlight: now(0) })); name(O.nwD, 'drill_log.jsonl', now(0) ? 'mint' : 'plain');
      app('drill.py --log', now(0));
      put(O.or, D.Signpost({ x: O.or.x, y: O.or.y, arms: [{ dir: 'V', label: 'on target', on: at(1) }, { dir: 'U', label: 'slow', on: at(2) }], highlight: now(1) || now(2) }));
      over += P({ x: O.or.x - 40, y: O.or.y + 70, text: 'best time vs target', tone: now(1) || now(2) ? 'mint' : 'plain' });  // clear of the signpost's base
      rec(O.up, '38 s', 'd07: 38 s · target 60 s', now(1), null, 2, !at(1));
      rec(O.dn, '240 s', at(3) ? 'd12: on the list for tomorrow' : 'd12: 240 s · target 120 s', now(2) || now(3), now(2) || now(3) ? 'danger' : null, 2, !at(2));
      // the drill on target faces the slow one; the moral goes on the side with fewer objects
      if (at(1)) slot(0, 'd07  best 38 s  (target 60 s)', 'mint', 1);
      if (at(2)) slot(2, 'd12  best 240 s  (target 120 s)', 'danger', 2);
      if (at(3)) slot(1, 'a slow pass: not automatic yet', 'violet', 3);
      if (now(0)) go('fa', 'w', 'write', { duration: 1400 });
      if (now(1)) { go('ao', 'a', 'req', { duration: 800 }); go('ou', 'x', 'back', { duration: 900, delay: 800 }); }
      if (now(2) || now(3)) { go('ao', 'a', 'req', { duration: 800 }); go('od', 'g', 'poison', { duration: 900, delay: 800 }); }
    }
    if (s === 5) {  // repeat after a gap
      var R3 = [[O.neR, 'after one day', 'the slow drills'], [O.seR, 'after three days', 'the list, plus five'], [O.swR, 'after a week', 'stretch, and the slow']];
      app('the list for tomorrow', now(3), 'violet');
      R3.forEach(function (r, i) {
        link('r' + i, O.app, r[0], { variant: at(i) ? 'solid' : 'off' });
        rec(r[0], ['1 day', '3 days', '7 days'][i], at(i) ? r[1] + ': ' + r[2] : r[1], now(i) || now(3), null, 2, !at(i));
        if (now(i)) go('r' + i, 'p' + i, 'write', { duration: 1200 });
      });
      over += note(CX, TOP[0], 'd12 · d19 · d26', 'sand', 0);
      if (at(3)) over += note(CX, 180, 'each gap: a harder recall, a longer memory', 'mint', 3);
      if (now(3)) R3.forEach(function (r, i) { go('r' + i, 'p' + i, 'write', { duration: 1200, delay: i * 500 }); });
    }
    E.sort(function (a, c) { return a[0] - c[0] || a[1] - c[1]; });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    return { links: links, ents: E.map(function (e) { return e[2]; }).join(''), packets: pk, over: over, anims: anims,
      label: 'A drills file on an isometric floor. You type into it while a runner shows the task and starts a clock, a gate stands for the test, a receipt shows pass or fail and the time, a log keeps every run, a signpost splits drills on target from slow ones, and three receipts show repeats after one day, three days and a week.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var ask = [['The task', 'You type', 'Return', 'The result'],
      ['d01', 'd02', 'd04', 'The tier'],
      ['d11', 'd12', 'd16', 'The tier'],
      ['d23', 'd27', 'd29', 'd30'],
      ['The log', 'd07', 'd12', 'The list'],
      ['One day', 'Three days', 'A week', 'Each gap']][s][b];
    var tr = s === 0 ? [['Reading the task', 'warn'], ['Recall, by hand', 'good'], ['The test decides', 'good'], ['A time to beat', 'good']][b]
      : s === 1 ? [['f-strings', 'good'], ['Truthiness', 'good'], ['Slicing', 'good'], ['The basics', 'good']][b]
      : s === 2 ? [['Dicts, loops', 'good'], ['sorted with a key', 'good'], ['Dataclasses', 'good'], ['Data work', 'good']][b]
      : s === 3 ? [['Pydantic', 'good'], ['Context managers', 'good'], ['Retries', 'good'], ['async, gather', 'good']][b]
      : s === 4 ? [['Best times', 'good'], ['Fast recall', 'good'], ['Slow recall', 'warn'], ['What to repeat', 'good']][b]
      : [['A first repeat', 'good'], ['A harder recall', 'good'], ['A lasting memory', 'good'], ['Effort that sticks', 'good']][b];
    var ok = s === 0 ? (b < 3 ? ['Not yet', 'warn'] : ['Yes: in 0:38', 'good'])
      : s < 4 ? (b < 3 ? ['When it passes', 'warn'] : ['When all pass', 'good'])
      : s === 4 ? (b === 1 ? ['Yes: on target', 'good'] : b >= 2 ? ['No: repeat it', 'bad'] : ['Check the log', 'warn'])
      : (b < 2 ? ['Not yet', 'warn'] : ['Yes: easy three times', 'good']);
    return [['What happens?', ask, 'warn'], ['What does it train?', tr[0], tr[1]], ['Is the drill done?', ok[0], ok[1]]];
  }
  window.LESSON_STAGE = {
    id: 'pyd6', title: 'Drills day', level: 'Beginner',
    legend: [['your code', '#efb041', 1], ['a test run', '#f3b47f'], ['a pass', '#9fd28f'], ['a slow drill', '#e5534b', 1]],
    viewBox: [-524, -168, 880, 372],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.428, "beats": [{"t": 0.5, "d": 3.753, "text": "drill.py 7 prints the d07 docstring, and (target: 1 min)."}, {"t": 5.003, "d": 4.178, "text": "The clock starts. You type the body in drills.py, and save."}, {"t": 9.931, "d": 3.389, "text": "Return runs test_d07 with pytest."}, {"t": 14.07, "d": 4.058, "text": "d07: PASS in 0:38. The time goes into the log."}], "rule": ["next", "Rule", "Type every drill. Never paste."]}, {"dur": 15.88, "beats": [{"t": 0.5, "d": 3.257, "text": "d01 money(1234.5) → \"$1,234.50\""}, {"t": 4.507, "d": 3.08, "text": "d02 is_blank: True for None, \"\" and \"   \""}, {"t": 8.337, "d": 3.579, "text": "d04 mask(\"4000123412341234\") → \"************1234\""}, {"t": 12.666, "d": 1.914, "text": "Ten drills, one minute each."}], "rule": ["tip", "Target", "One minute for each drill."]}, {"dur": 16.776, "beats": [{"t": 0.5, "d": 2.513, "text": "d11 totals_by_biller(BILLS) → a dict of totals"}, {"t": 3.763, "d": 4.446, "text": "d12 sort_ids: by amount, largest first, ties by id"}, {"t": 8.959, "d": 3.769, "text": "d16 a frozen dataclass Bill, and mark_paid → a copy"}, {"t": 13.479, "d": 1.997, "text": "Twelve drills, two minutes each."}], "rule": ["tip", "Target", "Two minutes for each drill."]}, {"dur": 17.752, "beats": [{"t": 0.5, "d": 3.387, "text": "d23 Payment: a Pydantic model with three rules"}, {"t": 4.637, "d": 3.938, "text": "d27 log_block: \"start pay\" and \"end pay\", even on an error"}, {"t": 9.326, "d": 3.157, "text": "d29 retry: waits of 0.1 and 0.2 seconds, through a fake sleep"}, {"t": 13.233, "d": 3.219, "text": "d30 double_all with gather → [2, 4, 6]"}], "rule": ["warn", "Rule", "Read the test before the solution."]}, {"dur": 13.881, "beats": [{"t": 0.5, "d": 1.555, "text": "drill.py --log reads drill_log.jsonl."}, {"t": 2.805, "d": 2.925, "text": "d07  best 38 s  (target 60 s)"}, {"t": 6.48, "d": 2.699, "text": "d12  best 240 s  (target 120 s)"}, {"t": 9.929, "d": 2.652, "text": "d12 goes on the list for tomorrow."}], "rule": ["insight", "Key idea", "A slow pass means that the recall is not automatic yet."]}, {"dur": 18.74, "beats": [{"t": 0.5, "d": 3.271, "text": "After one day: the slow drills again."}, {"t": 4.521, "d": 4.131, "text": "After three days: the same list, plus five random drills."}, {"t": 9.402, "d": 4.134, "text": "After a week: the stretch tier, and every drill still above its target."}, {"t": 14.286, "d": 3.154, "text": "Each gap makes the recall harder, and the memory longer."}], "rule": ["tip", "Analogy", "Scales for a musician: practice that frees the mind for the music."]}]} };
  window.LESSON_STAGE = keep;
})();
