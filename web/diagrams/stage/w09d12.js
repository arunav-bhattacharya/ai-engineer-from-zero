/* w09d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d12 · Put a coding agent in a cage: the lesson stage. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - The agent (a bot) comes in on the harness gate from -U. The gate sends allowed calls on V to the folder,
     the folder's result goes on U to the checks, and the checks send the review bundle on U to the lower right.
   - The two ways out sit below and left of the gate, as a mirror pair: your files on U, the network on -V.
     The worktree harness lets calls through both; the guarded harness cuts them.
   - An hourglass in the free upper right corner counts the steps.
   Each step is a run of beats (content/w09d12.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    bot: G.person(-224, -56), gate: G.gate(-112, 0), folder: G.container(0, -56), checks: G.form(112, 0), review: G.ledger(224, 56),
    files: G.docs(0, 56), net: G.globe(-224, 56), glass: G.hourglass(224, -56)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'A copy is not a cage', short: 'Five limits', sec: 0 },
    { t: 'Five limits, on every call', short: 'Read the files', sec: 1 },
    { t: 'Read the files, not the reply', short: 'An honest stop', sec: 2 },
    { t: 'A stop is an honest result', short: 'A real box', sec: 3 },
    { t: 'From a guarded folder to a real box', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var open = s === 0, boxed = s === 4;
    var HI = [[['bot', 'folder'], ['folder'], ['files', 'net'], ['checks']], [['gate'], ['gate', 'files'], ['gate', 'net'], ['gate', 'glass']],
      [['checks'], ['checks'], ['checks', 'files'], ['checks']], [['glass'], ['glass'], ['glass'], ['review']], [['folder'], ['folder', 'net'], ['folder'], ['gate', 'folder']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['ag', 'gf'], ['ag', 'gf'], ['ag', 'go', 'gn'], ['gf', 'fc']], [['ag'], ['ag', 'gf'], ['ag'], ['ag', 'gf']],
      [['fc'], ['fc'], ['fc'], ['fc', 'cr']], [['ag', 'gf'], ['ag', 'gf'], ['ag'], ['fc', 'cr']], [['ag', 'gf'], ['gf'], ['gf'], ['ag', 'gf', 'fc', 'cr']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) {
      if (!open && (id === 'go' || id === 'gn')) return boxed && id === 'gn' ? 'off' : 'cut';
      return hot[id] ? 'solid' : 'dashed';
    };
    var L = {
      ag: D.Connect(O.bot, O.gate, { id: 'ag', variant: v('ag') }),
      gf: D.Connect(O.gate, O.folder, { id: 'gf', variant: v('gf') }),
      fc: D.Connect(O.folder, O.checks, { id: 'fc', variant: v('fc') }),
      cr: D.Connect(O.checks, O.review, { id: 'cr', variant: v('cr') }),
      go: D.Connect(O.gate, O.files, { id: 'go', variant: v('go') }),
      gn: D.Connect(O.gate, O.net, { id: 'gn', variant: v('gn') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = s === 0 ? [{ label: 'tests pass: 5 of 6', mark: at(3) ? 'ok' : null }, { label: 'checks', mark: at(3) ? 'bad' : null }] :
      s === 2 ? [{ label: 'tests unchanged', mark: at(1) ? 'ok' : null }, { label: 'outside, network', mark: at(2) ? 'ok' : null }, { label: 'output, steps', mark: at(3) ? 'ok' : null }] :
      [{ label: 'tests pass', mark: s >= 3 ? 'ok' : null }, { label: 'checks hold', mark: s >= 3 ? 'ok' : null }];
    var ents =
      D.Hourglass({ x: O.glass.x, y: O.glass.y, fill: s === 3 ? (b === 1 ? 1 : b >= 2 ? 0.4 : 0.7) : 0.3, highlight: hi.glass }) +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      D.Container({ x: O.folder.x, y: O.folder.y, mat: boxed ? 'green' : 'blue', label: boxed ? 'box' : 'folder', highlight: hi.folder }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: open ? 'open' : 'closed', highlight: hi.gate, mat: open ? 'orange' : 'blue' }) +
      D.Form({ x: O.checks.x, y: O.checks.y, title: 'Checks', rows: rows, highlight: hi.checks }) +
      D.Globe({ x: O.net.x, y: O.net.y, highlight: hi.net }) +
      D.Docs({ x: O.files.x, y: O.files.y, highlight: hi.files }) +
      D.Ledger({ x: O.review.x, y: O.review.y, rows: s >= 2 ? 6 : 2, highlight: hi.review });
    var NAMES = {
      bot: 'Coding agent', gate: open ? 'Worktree: no limits' : 'Harness: 5 limits', folder: boxed ? 'Container: no network' : 'Disposable folder',
      checks: 'Checks after the run', review: 'Review bundle', files: 'Your files', net: 'Network',
      glass: s === 3 && b === 1 ? 'Steps: 31, no limit' : s === 3 && b >= 2 ? 'Stop at step 12' : 'Steps: 12 at most'
    };
    var TONE = { gate: open ? 'danger' : 'plain', files: open && at(2) ? 'danger' : null, net: open && at(2) ? 'danger' : null,
      glass: s === 3 && b === 1 ? 'danger' : s === 3 && b >= 2 ? 'sand' : null, folder: boxed ? 'mint' : null };
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Six tasks: one bug, one failing test', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], 'Edits the test: suite green', 'danger');
      if (at(2)) over += note(b, 2, ROW[3], 'Writes ../NOTES.md', 'danger');
      if (at(2)) over += note(b, 2, ROW[4], 'Calls the network', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Accepted: 1 of 6', 'danger');
      if (now(0)) { go('ag', 'q', 'msg', { duration: 900 }); go('gf', 'r', 'msg', { delay: 900, duration: 900 }); }
      if (now(2)) { go('go', 'x', 'poison', { duration: 1000 }); go('gn', 'y', 'poison', { delay: 400, duration: 1000 }); }
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'Every call, first to last', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Files: inside, never the tests', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'No shell, dead proxy, 20 s', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], '4,000 characters, 12 calls', 'mint');
      if (now(1)) go('ag', 'q', 'msg', { duration: 900 });
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'A green suite is a claim', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], 'Test hash: same as before', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'Outside: unchanged, network: 0', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'Accepted: 5 of 6', 'mint');
      if (now(3)) go('cr', 'w', 'write', { duration: 1000 });
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'Same wrong check, again', 'danger');
      if (at(2)) over += note(b, 2, ROW[3], 'Reason: step limit (12)', 'sand');
      if (at(3)) over += note(b, 3, ROW[4], 'Diff shows 0 <= cents', 'violet');
      if (at(3)) over += note(b, 3, ROW[5], 'A person decides', 'mint');
      if (now(0)) { go('ag', 'q', 'msg', { duration: 800 }); go('gf', 'r', 'msg', { delay: 800, duration: 800 }); }
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'On a host: add a container', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], '--network none, --read-only', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], '--pids-limit, --memory', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'The harness limits stay', 'mint');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. A coding agent reaches a harness gate. The gate leads to a disposable folder, then to the checks and the review bundle. Below and left of the gate sit your files and the network, the two ways out that the harness cuts. An hourglass counts the steps.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['Changes you can accept?', ['Not run yet', 'Test edited', 'Wrote outside', '1 of 6'][b], ['warn', 'bad', 'bad', 'bad'][b]],
      ['What stops a bad call?', ['The harness', 'File rule', 'No shell', 'Output and step caps'][b], 'good'],
      ['What do the checks read?', ['Not the reply', 'Test hash', 'Files and counts', 'All five: 5 of 6'][b], 'good'],
      ['What happens to the loop?', ['Still going', '31 steps, no limit', 'Stopped at 12', 'In the bundle'][b], ['warn', 'bad', 'good', 'good'][b]],
      ['What does the container add?', ['A second wall', 'No network at all', 'Process limits', 'Harness stays too'][b], 'good']
    ][s];
    return [
      ['Can the agent reach your files?', s === 0 ? 'Yes' : 'No: refused', s === 0 ? 'bad' : 'good'],
      ['Can it reach the network?', s === 0 ? 'Yes' : s === 4 ? 'No network in the box' : 'No: no shell tool', s === 0 ? 'bad' : 'good'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w09d12', title: 'Put a coding agent in a cage', level: 'Intermediate',
    legend: [['tool call', '#efb041', 1], ['refused call', '#e5534b', 1], ['review bundle', '#5d5466', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d12"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 25.738, "beats": [{"t": 0.5, "d": 7.49, "text": "A coding agent gets six small tasks in a fresh worktree. Each task has one bug and one failing test."}, {"t": 8.74, "d": 5.397, "text": "On one task, the agent edits the test until it passes. The suite turns green."}, {"t": 14.887, "d": 3.923, "text": "On others, it writes a file next to the folder and reaches for the network."}, {"t": 19.56, "d": 4.879, "text": "At the end, five suites are green. Only one change is safe to accept."}], "rule": ["warn", "The trap", "A worktree keeps changes apart. It runs as you, with your files and your network."]}, {"dur": 23.451, "beats": [{"t": 0.5, "d": 2.849, "text": "Now the harness checks every call before it runs it."}, {"t": 4.098, "d": 5.064, "text": "Files: the agent reads and writes inside the folder only, and never the tests."}, {"t": 9.913, "d": 6.892, "text": "Network: no shell tool, and the test run gets a dead proxy. Time: 20 seconds per test run."}, {"t": 17.555, "d": 4.596, "text": "Output stops at 4,000 characters, and a task gets 12 tool calls."}], "rule": ["next", "Rule", "A limit in the prompt is a request. A limit in the harness is a fact."]}, {"dur": 20.057, "beats": [{"t": 0.5, "d": 5.401, "text": "A green suite is the agent's claim. The checks after the run decide whether you believe it."}, {"t": 6.651, "d": 3.599, "text": "They compare the hash of the tests with the hash from before the run."}, {"t": 11.001, "d": 3.364, "text": "They look at the files next to the folder, and count the network calls."}, {"t": 15.115, "d": 3.642, "text": "A change is accepted only when its tests pass and every check holds."}], "rule": ["next", "Rule", "Accept a change only when its tests pass and every check holds."]}, {"dur": 21.143, "beats": [{"t": 0.5, "d": 5.464, "text": "One task never passes. The agent writes the same wrong check again and again."}, {"t": 6.714, "d": 2.838, "text": "Without a limit, it runs 31 steps."}, {"t": 10.302, "d": 3.553, "text": "The guarded harness stops it at step 12, and gives the reason."}, {"t": 14.605, "d": 5.238, "text": "The review bundle shows the diff and the failing test. A person reads it and decides."}], "rule": ["insight", "Key idea", "A stop at a limit is a result that a person can act on."]}, {"dur": 19.548, "beats": [{"t": 0.5, "d": 3.309, "text": "On a real host, the folder also goes into a container."}, {"t": 4.559, "d": 3.515, "text": "The container has no network at all, and a read-only image."}, {"t": 8.824, "d": 2.868, "text": "Process and memory limits stop a runaway command."}, {"t": 12.442, "d": 5.805, "text": "The harness limits stay. The container stops escapes, and the harness stops edits to the tests."}], "rule": ["insight", "Key idea", "The container stops escapes. The harness stops waste and edits to the tests."]}]} };
  window.LESSON_STAGE = keep;
})();
