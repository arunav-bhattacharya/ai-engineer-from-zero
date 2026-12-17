/* w10d13: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d13 · Prompt experiments with a sealed test: the lesson stage. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis. The layout sits two rows up, so the
   canary label stays inside the viewBox.
   - One zigzag carries a candidate: tuning (table, top left) on U to selection (table), on V to the sealed final set
     (vault), on U to the approver (person), on U to the registry of versions (shelf, lower right).
   - The canary (gauge) hangs below the registry on -V, and the rollback travels back along that link.
   - The budget and round limit (coins) sit in the free lower-left corner.
   Each step is a run of beats (content/w10d13.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    tune: G.table(-224, -70), sel: G.table(-112, -14), fin: G.vault(0, -70), appr: G.person(112, -14), reg: G.shelf(224, 42),
    can: G.gauge(112, 98), coins: G.coins(-224, 42, [3, 2])
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'The cases that shaped the prompt cannot judge it', short: 'Three splits', sec: 0 },
    { t: 'Three splits, three jobs', short: 'The limits', sec: 1 },
    { t: 'A margin, a round limit and a budget', short: 'No improvement', sec: 2 },
    { t: 'No improvement is a result', short: 'Rollback', sec: 3 },
    { t: 'Approval, release and rollback', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var HI = [[['tune'], ['tune'], ['tune'], ['sel']], [['tune', 'sel'], ['tune'], ['sel'], ['fin']], [['coins'], ['sel'], ['coins'], ['coins']],
      [['sel'], ['sel'], ['sel'], ['fin']], [['appr'], ['can'], ['can'], ['reg', 'can']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[[], [], [], ['ts']], [['ts', 'sf'], [], ['ts'], ['sf']], [[], ['ts'], [], []], [['ts'], ['ts'], [], []],
      [['fa', 'ar'], ['rc'], ['rc'], ['rc']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) {
      if (s === 0 && id !== 'ts') return 'off';
      if (s === 3 && (id === 'sf' || id === 'fa' || id === 'ar')) return 'off';
      if (id === 'rc' && s < 4) return 'off';
      return hot[id] ? 'solid' : 'dashed';
    };
    var L = {
      ts: D.Connect(O.tune, O.sel, { id: 'ts', variant: v('ts') }),
      sf: D.Connect(O.sel, O.fin, { id: 'sf', variant: v('sf') }),
      fa: D.Connect(O.fin, O.appr, { id: 'fa', variant: v('fa') }),
      ar: D.Connect(O.appr, O.reg, { id: 'ar', variant: v('ar') }),
      rc: D.Connect(O.reg, O.can, { id: 'rc', variant: v('rc') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Table({ x: O.tune.x, y: O.tune.y, rows: 5, cols: 4, hl: s === 0 && at(1) ? [0, 1, 2, 3, 4] : [], highlight: hi.tune }) +
      D.Vault({ x: O.fin.x, y: O.fin.y, highlight: hi.fin }) +
      D.Table({ x: O.sel.x, y: O.sel.y, rows: 5, cols: 4, hl: s === 3 && at(1) ? [1] : [], highlight: hi.sel, dim: s === 0 && b < 3 }) +
      D.Person({ x: O.appr.x, y: O.appr.y, role: 'engineer', face: 'right', highlight: hi.appr, dim: s < 4 }) +
      D.Coins({ x: O.coins.x, y: O.coins.y, stacks: s === 2 && at(3) ? [3, 2] : [2], highlight: hi.coins }) +
      D.Shelf({ x: O.reg.x, y: O.reg.y, highlight: hi.reg, dim: s < 4 }) +
      D.Gauge({ x: O.can.x, y: O.can.y, value: s === 4 && at(2) ? 0.17 : 0.67, highlight: hi.can, dim: s < 4 });
    var NAMES = {
      tune: s === 0 ? 'Tuned: 20 cases' : 'Tuning set', sel: s === 0 ? 'New messages' : 'Selection set',
      fin: s === 3 && at(3) ? 'Final: still sealed' : 'Final: sealed, once', appr: 'Approver', reg: 'Registry: v1 to v5',
      can: s === 4 && at(2) ? 'Canary: 1 of 6' : 'Canary: newer traffic', coins: '3 rounds, $1.00'
    };
    var TONE = { tune: s === 0 && at(1) ? 'sand' : null, can: s === 4 && at(2) ? 'danger' : null, fin: s === 3 && at(3) ? 'violet' : null };
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Fix one failure at a time', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], '20 of 20 on its own cases', 'sand');
      if (at(2)) over += note(b, 2, ROW[3], 'Pasted exact phrases', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'New messages: 13, same as before', 'danger');
      if (now(3)) go('ts', 'q', 'msg', { duration: 900 });
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], '60 cases, three sets of 20', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'Tuning: every failure', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Selection: scores, no messages', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'Final: opened once per decision', 'mint');
      if (now(2)) go('ts', 'q', 'msg', { duration: 900 });
      if (now(3)) go('sf', 'q', 'msg', { duration: 900 });
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'Limits before the first run', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Margin: win by 2 cases', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'At most 3 rounds', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], '$1.00, checked before each call', 'mint');
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'Round 2: tone, no other line', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Tone 19 = 19; no other line 16', 'sand');
      if (at(2)) over += note(b, 2, ROW[4], 'No improvement: v2 stays', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'No decision, seal stays closed', 'violet');
      if (now(0)) go('ts', 'q', 'msg', { duration: 900 });
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'A person approves v2', 'mint');
      if (at(1)) over += note(b, 1, ROW[3], '6 newer refund messages', 'violet');
      if (at(2)) over += note(b, 2, ROW[4], 'v2 1 of 6, v1 4 of 6', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Roll back to v1; fix next round', 'sand');
      if (now(0)) { go('fa', 'a', 'msg', { duration: 800 }); go('ar', 'r', 'write', { delay: 800, duration: 800 }); }
      if (now(1)) go('rc', 'c', 'msg', { duration: 900 });
      if (now(3)) go('rc', 'k', 'back', { duration: 900, back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. A candidate prompt moves from a tuning table to a selection table, a sealed vault for the final set, an approver and a registry of versions. A canary gauge hangs below the registry. Coins for the budget sit at the lower left.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['How good is the new prompt?', ['Unknown', '20 of 20?', 'Memorised', '13: no better'][b], b < 2 ? 'warn' : 'bad'],
      ['Which set opens last?', ['Final', 'Not tuning', 'Not selection', 'Final, once'][b], 'good'],
      ['What stops a lucky win?', ['Limits', 'Margin of 2', 'Round limit', 'Budget'][b], 'good'],
      ['Was round 2 wasted?', ['Not yet known', 'No winner', 'No: a result', 'Seal kept'][b], b < 2 ? 'warn' : 'good'],
      ['Which prompt is live?', ['v2, approved', 'v2', 'v2, dropping', 'v1, rolled back'][b], ['good', 'good', 'bad', 'warn'][b]]
    ][s];
    return [
      ['Is the final set sealed?', s === 0 ? 'No final set yet' : 'Yes: once per decision', s === 0 ? 'bad' : 'good'],
      ['Are the numbers measured?', 'Stand-in model', 'warn'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w10d13', title: 'Prompt experiments with a sealed test', level: 'Intermediate',
    legend: [['candidate', '#efb041', 1], ['rollback', '#5d5466', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d13"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.88, "beats": [{"t": 0.5, "d": 4.814, "text": "A teammate tunes the triage prompt on twenty messages, one failure at a time."}, {"t": 6.064, "d": 4.495, "text": "By the end of the day, the prompt scores 20 of 20 on those messages."}, {"t": 11.31, "d": 3.74, "text": "One change pasted exact phrases from the failures into the prompt."}, {"t": 15.8, "d": 4.779, "text": "On new messages, the tuned prompt scores 13, the same as the old one."}], "rule": ["warn", "The trap", "A score on the tuning set flatters every change."]}, {"dur": 20.979, "beats": [{"t": 0.5, "d": 4.457, "text": "So the cases split into three sets of twenty, each with one job."}, {"t": 5.707, "d": 3.764, "text": "Tuning: read every failure, change the prompt, and run again."}, {"t": 10.22, "d": 4.759, "text": "Selection: compare the finalists by score only. No failing messages."}, {"t": 15.73, "d": 3.95, "text": "Final: sealed until a winner exists, and opened once per decision."}], "rule": ["next", "Rule", "Once you read a failing case, it tunes the prompt."]}, {"dur": 21.081, "beats": [{"t": 0.5, "d": 2.232, "text": "Three limits come before the first run."}, {"t": 3.482, "d": 6.393, "text": "A margin: a finalist must win by two cases. One flip on twenty cases is noise."}, {"t": 10.626, "d": 5.475, "text": "A round limit: three rounds at most. More rounds slowly tune the selection set too."}, {"t": 16.851, "d": 2.93, "text": "A budget: one dollar, checked before every scoring call."}], "rule": ["next", "Rule", "Set the limits before the first run."]}, {"dur": 21.844, "beats": [{"t": 0.5, "d": 4.273, "text": "Round two tries a friendlier tone, and a prompt without the other line."}, {"t": 5.523, "d": 5.378, "text": "The friendlier tone ties at 19. The other change drops to 16."}, {"t": 11.651, "d": 3.624, "text": "So the round records no improvement, and the current prompt stays."}, {"t": 16.025, "d": 4.519, "text": "No finalist means no decision, so the final set stays sealed."}], "rule": ["insight", "Key idea", "Record a no-improvement result as carefully as a win."]}, {"dur": 22.907, "beats": [{"t": 0.5, "d": 3.847, "text": "The winner waits until a person reads the scores and approves the release."}, {"t": 5.097, "d": 4.112, "text": "After the release, a canary check runs six newer messages about refunds."}, {"t": 9.959, "d": 5.591, "text": "The new prompt reads refund as a dispute. It gets one of six; the old one gets four."}, {"t": 16.3, "d": 5.307, "text": "The drop beats the margin, so the run rolls back. The fix goes through the three sets again."}], "rule": ["insight", "Key idea", "Roll back first; fix through the three splits next."]}]} };
  window.LESSON_STAGE = keep;
})();
