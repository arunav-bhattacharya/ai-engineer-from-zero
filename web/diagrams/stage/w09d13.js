/* w09d13: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d13 · Do instructions and skills help a coding agent? The lesson stage. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - The two switches sit on the left as a mirror pair: AGENTS.md on top, the money skill below. Both feed the trial
     runner (an app) on the left vertex of the diamond, from -U and from -V.
   - The runner sends each trial on V to the guarded harness (a gate), the harness writes on U to the trial table, and
     the table feeds the intervals (a gauge) on U in the lower right.
   - The free corners hold the recorded odds (dice, below the runner) and the budget for a live run (coins, top right).
   Each step is a run of beats (content/w09d13.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    rules: G.docs(-224, -56), skill: G.docs(-224, 56), runner: G.app(-112, 0), gate: G.gate(0, -56), table: G.ledger(112, 0),
    gauge: G.gauge(224, 56), dice: G.dice(0, 56), coins: G.coins(224, -56, [3, 2])
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'One good afternoon proves little', short: 'Four conditions', sec: 0 },
    { t: 'Four conditions, not two', short: 'The manifest', sec: 1 },
    { t: 'Record what each trial loaded', short: 'Intervals', sec: 2 },
    { t: 'Report rates with their intervals', short: 'A live run', sec: 3 },
    { t: 'From rehearsal to a live run', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var HI = [[['rules', 'skill'], ['runner'], ['rules', 'skill'], ['table']], [['rules', 'skill'], ['runner'], ['runner'], ['runner']],
      [['gate'], ['table'], ['table', 'rules'], ['table']], [['gauge'], ['gauge'], ['gauge'], ['gauge']], [['dice'], ['coins'], ['coins'], ['gate', 'table']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['rs', 'ks'], ['rg'], ['rs', 'ks'], []], [['rs', 'ks'], ['rs', 'ks'], ['rg', 'gt'], ['rs', 'ks']], [['rg', 'gt'], ['gt'], ['gt'], ['gt']],
      [['tg'], ['tg'], ['tg'], ['tg']], [['dr'], [], [], ['rg', 'gt', 'tg']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) { return hot[id] ? 'solid' : 'dashed'; };
    var L = {
      rs: D.Connect(O.rules, O.runner, { id: 'rs', variant: v('rs') }),
      ks: D.Connect(O.skill, O.runner, { id: 'ks', variant: v('ks') }),
      rg: D.Connect(O.runner, O.gate, { id: 'rg', variant: v('rg') }),
      gt: D.Connect(O.gate, O.table, { id: 'gt', variant: v('gt') }),
      tg: D.Connect(O.table, O.gauge, { id: 'tg', variant: v('tg') }),
      dr: D.Connect(O.dice, O.runner, { id: 'dr', variant: s === 4 && b === 0 ? 'solid' : 'dashed' })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var gv = s === 3 ? [0.6, 0.6, 0.5, 0.5][b] : s === 4 ? 0.5 : 0.3;
    var ents =
      D.Coins({ x: O.coins.x, y: O.coins.y, stacks: s === 4 && at(1) ? [3, 2] : [1], highlight: hi.coins }) +
      D.Docs({ x: O.rules.x, y: O.rules.y, highlight: hi.rules }) +
      D.App({ x: O.runner.x, y: O.runner.y, highlight: hi.runner }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', mat: 'blue', highlight: hi.gate }) +
      D.Ledger({ x: O.table.x, y: O.table.y, rows: s === 0 ? 1 : s === 1 ? (at(2) ? 6 : 2) : 8, highlight: hi.table }) +
      D.Docs({ x: O.skill.x, y: O.skill.y, highlight: hi.skill }) +
      D.Dice({ x: O.dice.x, y: O.dice.y, value: 3, highlight: hi.dice }) +
      D.Gauge({ x: O.gauge.x, y: O.gauge.y, value: gv, highlight: hi.gauge });
    var NAMES = {
      rules: 'AGENTS.md', skill: 'Money skill', runner: s === 0 ? 'One afternoon' : '4 conditions x 18', gate: 'Guarded harness',
      table: s === 2 && at(2) ? 'Row: tool, hashes' : 'Trial table', gauge: s >= 3 ? 'Rates + intervals' : 'Report',
      dice: 'Recorded odds', coins: s === 4 && at(1) ? 'Budget: approved?' : 'Live budget'
    };
    var TONE = { runner: s === 0 && at(2) ? 'danger' : null, gauge: s === 3 && at(2) ? 'sand' : null, coins: s === 4 && at(2) ? 'danger' : null };
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Two files change at once', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], 'Every task fixed, once', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], '"The skill works"', 'danger');
      if (at(3)) over += note(b, 3, ROW[1], 'No version, no file list', 'danger');
      if (now(1)) go('rg', 'q', 'msg', { duration: 900 });
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'Two switches: on or off', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'none, instructions, skill, both', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], '6 tasks x 3 repeats x 4 = 72', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'none vs both: a combined claim', 'sand');
      if (now(2)) { go('rg', 'q', 'msg', { duration: 800 }); go('gt', 'w', 'write', { delay: 800, duration: 800 }); }
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'Same harness, same checks', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'tool, version, condition', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'sha256 of each loaded file', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'success, turns, cost, seconds', 'mint');
      if (now(0)) go('rg', 'q', 'msg', { duration: 900 });
      if (now(1)) go('gt', 'w', 'write', { duration: 900 });
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'skill, both: 18 of 18', 'mint');
      over += note(b, 0, ROW[1], 'none 16, instructions 12', 'sand');
      if (at(2)) over += note(b, 2, ROW[3], '44% to 84% vs 67% to 97%', 'sand');
      if (at(3)) over += note(b, 3, ROW[4], 'No clear difference', 'violet');
      if (at(3)) over += note(b, 3, ROW[5], 'Clear lead: turns and cost', 'mint');
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'Odds from a table: a rehearsal', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], '72 live runs cost money', 'sand');
      if (at(2)) over += note(b, 2, ROW[4], 'No approval: live mode refuses', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Then: same tasks, same report', 'mint');
      if (now(0)) go('dr', 'q', 'msg', { duration: 900 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. An instructions file and a skill feed a trial runner. The runner sends each trial through the guarded harness to a trial table, which feeds a gauge of rates and intervals. Recorded odds sit below the runner, and the budget for a live run sits top right.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['What can the team claim?', ['Not yet', 'One good run', 'Not which file', 'Not reproducible'][b], b === 0 ? 'warn' : 'bad'],
      ['How many trials?', ['2 switches', '4 conditions', '72', '36 in the cheap test'][b], 'good'],
      ['What does a row keep?', ['Same checks', 'Tool and version', 'File hashes', 'The result'][b], 'good'],
      ['Is instructions worse?', ['12 of 18', 'Check the interval', 'Ranges overlap', 'No clear difference'][b], b < 2 ? 'warn' : 'good'],
      ['Can a live run start?', ['Rehearsal only', 'Needs a budget', 'No: refused', 'After approval'][b], ['warn', 'warn', 'bad', 'good'][b]]
    ][s];
    return [
      ['Which files changed?', s === 0 ? 'Both, at once' : 'Each mix tested', s === 0 ? 'bad' : 'good'],
      ['Are the numbers measured?', 'No: illustrative odds', 'warn'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w09d13', title: 'Do instructions and skills help a coding agent?', level: 'Intermediate',
    legend: [['trial', '#efb041', 1], ['trial row', '#5d5466', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d13"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 20.503, "beats": [{"t": 0.5, "d": 4.32, "text": "A teammate adds two files to the repo: house rules, and a skill for money."}, {"t": 5.57, "d": 2.932, "text": "The next afternoon, the coding agent fixes every task."}, {"t": 9.252, "d": 5.981, "text": "The teammate credits the skill. But two files changed, and the agent varies from run to run."}, {"t": 15.983, "d": 3.22, "text": "Nobody wrote down the tool version, or which files it loaded."}], "rule": ["warn", "The trap", "Two changes and one run cannot say which change helped."]}, {"dur": 23.662, "beats": [{"t": 0.5, "d": 4.245, "text": "The experiment has two switches: the instructions file, and the skill."}, {"t": 5.495, "d": 4.281, "text": "Four conditions cover every mix: none, instructions, skill, and both."}, {"t": 10.526, "d": 6.038, "text": "Each condition runs the six tasks three times. That makes 72 trials."}, {"t": 17.314, "d": 5.049, "text": "A cheap test with only none and both answers one question: do the two files help together?"}], "rule": ["next", "Rule", "Two switches need four conditions to separate their effects."]}, {"dur": 20.675, "beats": [{"t": 0.5, "d": 3.547, "text": "Every trial runs in the guarded harness, with the same checks as before."}, {"t": 4.797, "d": 4.225, "text": "Each trial writes one row: the tool, its version and the condition."}, {"t": 9.772, "d": 5.24, "text": "The row also keeps a short hash of each loaded file. An edited file gets a new hash."}, {"t": 15.762, "d": 3.613, "text": "Then the row adds the result: success, turns, cost and time."}], "rule": ["next", "Rule", "A result that you cannot reproduce is a rumour. Record the manifest."]}, {"dur": 24.909, "beats": [{"t": 0.5, "d": 6.545, "text": "The skill and both score 18 of 18. None scores 16, and instructions scores 12."}, {"t": 7.795, "d": 4.111, "text": "Did the house rules make the agent worse? Look at the intervals."}, {"t": 12.655, "d": 4.294, "text": "With 18 trials, the ranges for none and instructions overlap a lot."}, {"t": 17.699, "d": 5.91, "text": "So the honest report says: no clear difference. The clearest lead is in turns and cost."}], "rule": ["insight", "Key idea", "Show the interval next to each rate."]}, {"dur": 21.434, "beats": [{"t": 0.5, "d": 6.028, "text": "The recorded mode tests the method, with odds from a table. It says nothing about a real tool."}, {"t": 7.278, "d": 3.547, "text": "A live run spends money, so it needs a budget that the owner approves."}, {"t": 11.575, "d": 3.953, "text": "Without the approval flag and the tool command, the live mode refuses."}, {"t": 16.278, "d": 3.857, "text": "Then everything else stays the same: tasks, harness, checks and report."}], "rule": ["insight", "Key idea", "Rehearse for free, then spend on purpose."]}]} };
  window.LESSON_STAGE = keep;
})();
