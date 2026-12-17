/* w07d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d7 · Build: eval suite for your bot: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The runner is the hub of an X, every spoke 8 cells. The test set feeds it along U: Set -(U, 8 cells)-> Runner. It
   calls the bot only through the adapter, on one V line: Runner -(V, 8)-> Adapter -(V, 6)-> Bot. It scores along U and
   gates along V: Runner -(U, 8)-> Scorecard -(V, 8)-> Gate. It saves each run down the -V line: Runner -(-V, 8)-> Results.
   Objects with no link mirror the right side about the runner: the dice mirrors the gate, the stopwatch the podium
   and the coins the grid (the results ledger is not drawn in the last step). The judge stands on the centre line above
   the runner, its name in the centre slot above it. The viewBox centres on the runner (x = -56); notes stand in rows at
   x -296, -56 and 184.
   Step 5 is flat (grid: false): the reading order of the scorecard has six ordered parts, more than iso shows well.
   In the last step the runner is grid.py: the scorecard becomes a table of 24 rows, and the gate a podium.
   Each step is a run of beats (content/w07d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    set: G.table(-168, -28, 6, 3), run: G.app(-56, 28), ad: G.socket(56, -28, 2), bot: G.person(140, -70),
    form: G.form(56, 84), gate: G.gate(168, 28), log: G.ledger(-168, 84), dice: G.dice(-280, 28),
    grid: G.table(56, 84, 6, 4), pod: G.podium(168, 28), judge: G.scales(-56, -70), watch: G.stopwatch(-280, 28), coins: G.coins(-168, 84, [2, 4])
  };
  // free cells for notes (checked against every object's outline and name pill)
  // three rows: a left and a right column at the same distance from the runner (x -56 ± 240), and the centre above it
  var Y0 = -154, RW = 28, Lc = function (i) { return { x: -296, y: Y0 + i * RW }; }, Rc = function (i) { return { x: 184, y: Y0 + i * RW }; },
    Mc = function (i) { return { x: -56, y: Y0 + i * RW }; };
  var STEPS = [
    { t: 'One command runs the whole suite', short: 'Adapter', sec: 0 },
    { t: 'Only the adapter knows your bot', short: 'Trials', sec: 1 },
    { t: 'Three trials, and every one must pass', short: 'The gate', sec: 2 },
    { t: 'The gate can say no', short: 'Read it', sec: 2 },
    { t: 'Read the scorecard from the top', short: 'CI', sec: 3 },
    { t: 'The same steps on your Mac and in CI', short: 'The grid', sec: 4 },
    { t: 'A grid picks the settings', short: '', sec: 5 }
  ];
  var NB = [4, 3, 3, 4, 3, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[[], ['sr'], ['ra', 'ab'], ['rf', 'fg', 'rl']], [['ra'], ['ra', 'ab'], ['ab']], [['ab'], ['ab'], ['rf']],
    [['fg'], ['fg'], ['rf', 'fg'], ['rf']], [], [['sr', 'ra', 'rf'], ['fg'], ['fg']], [['sr'], ['rf'], ['fg']]];
  var HI = [[[], ['set'], ['ad', 'bot'], ['form', 'gate']], [['ad'], ['ad'], ['ad', 'bot']], [['dice'], ['bot'], ['form']],
    [['gate'], ['gate'], ['gate'], ['form']], [], [['run'], ['gate'], ['judge']], [['grid'], ['watch', 'coins'], ['pod']]];
  var NAMES = { set: 'testset.jsonl · 21 cases', run: 'run_evals.py', ad: 'bot.py', bot: 'Bill-pay bot', form: 'Scorecard',
    gate: 'Gate: the exit code', log: 'results/run-007.jsonl', dice: '3 trials' };
  var TILES = [
    { title: 'FAIL lines', text: 'each failing case, with the reason from every check' },
    { title: 'Check rates', text: 'which kind of failure grows' },
    { title: 'Tag rates', text: 'weak spots, such as multi-chunk' },
    { title: 'FLIP lines', text: 'cases that changed since the last run' },
    { title: 'Judge line', text: 'advisory until you trust the judge' },
    { title: 'Pass rate', text: 'with its margin, then any BLOCKED reason', mat: 'yellow' }
  ];

  function note(where, text, tone, enter) { return '<g class="' + (enter ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; }

  function flat(b) {  // step 5: the reading order, as six numbered cards
    var act = b === 0 ? null : b === 1 ? 2 : 5, pk = '', anims = [];
    var go = function (k, id, o) { pk += K({ id: id, kind: 'msg' }); anims.push(['t' + k, id, Object.assign({ duration: 900 }, o || {})]); };
    if (b === 1) { go(0, 'p0'); go(1, 'p1', { delay: 900 }); }
    if (b === 2) { go(2, 'p2'); go(3, 'p3', { delay: 900 }); go(4, 'p4', { delay: 1800 }); }
    var ents = D.Tiles({ x: -56, y: -120, w: 172, h: 86, gap: 46, gapY: 56, cols: 3, idp: 't', steps: TILES, active: act, fade: b > 0 });
    var over = note({ x: -56, y: 164 }, b === 0 ? 'the big number comes last' : b === 1 ? 'the lines that name cases come first' : 'last: the pass rate, with its margin', b === 0 ? 'sand' : 'mint', true);
    return { links: '', ents: ents, packets: pk, over: over, anims: anims, grid: false,
      label: 'The scorecard of the suite, read from the top, as six numbered cards in two rows: FAIL lines, check rates, tag rates, FLIP lines, the judge line, and last the pass rate with its margin.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 4) return flat(b);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var grid = s === 6, closed = s === 3 && at(2), dice = s === 2 || (s === 5 && at(2)), judge = s === 5 && at(2);
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var oOut = grid ? O.grid : O.form, oEnd = grid ? O.pod : O.gate;
    var L = {
      sr: D.Connect(O.set, O.run, { id: 'sr', variant: v('sr') }),
      ra: D.Connect(O.run, O.ad, { id: 'ra', heads: 'both', variant: grid ? 'off' : v('ra') }),
      ab: D.Connect(O.ad, O.bot, { id: 'ab', heads: 'both', variant: grid ? 'off' : v('ab') }),
      rf: D.Connect(O.run, oOut, { id: 'rf', variant: v('rf') }),
      fg: D.Connect(oOut, oEnd, { id: 'fg', variant: v('fg') }),
      rl: grid ? { svg: '' } : D.Connect(O.run, O.log, { id: 'rl', variant: v('rl') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    // the scorecard: one row per kind of line, marked as the run goes
    var rows = s === 2 && at(2) ? [{ label: 'FAIL', mark: 'bad' }, { label: 'tags', mark: 'ok' }, { label: 'rate', mark: 'ok' }]
      : s === 3 ? [{ label: 'rate', mark: at(1) ? 'ok' : null }, { label: 'pii', mark: at(2) ? 'bad' : null }, { label: 'margin', mark: null }]
      : s === 0 && at(3) ? [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }] : [{}, {}, {}, {}];
    var gridSt = at(1) ? ['ok', 'ok', 'ok', 'bad', 'bad', 'bad'] : null;
    var ents =
      D.Table({ x: O.set.x, y: O.set.y, rows: 6, cols: 3, hl: s === 3 && now(2) ? 5 : null, highlight: hi.set }) +
      (grid ? '' : D.Ledger({ x: O.log.x, y: O.log.y, rows: s === 0 && at(3) ? 7 : 6, fresh: s === 0 && at(3), highlight: hi.log })) +
      D.App({ x: O.run.x, y: O.run.y, highlight: hi.run }) +
      D.Socket({ x: O.ad.x, y: O.ad.y, ports: 2, plugged: [s === 1 && at(2) ? { i: 0, mat: 'orange' } : 0], highlight: hi.ad, dim: grid }) +
      (grid ? D.Table({ x: O.grid.x, y: O.grid.y, rows: 6, cols: 4, status: gridSt, hl: at(2) ? 0 : null, highlight: hi.grid, enter: now(0) })
        : D.Form({ x: O.form.x, y: O.form.y, title: s === 2 || s === 3 ? 'Score' : null, rows: rows, highlight: hi.form })) +
      (grid ? D.Podium({ x: O.pod.x, y: O.pod.y, highlight: hi.pod, enter: now(2) })
        : D.Gate({ x: O.gate.x, y: O.gate.y, state: closed ? 'closed' : 'open', highlight: hi.gate })) +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'left', highlight: hi.bot, dim: grid }) +
      (dice ? D.Dice({ x: O.dice.x, y: O.dice.y, value: 3, highlight: hi.dice, enter: s === 2 && now(0) }) : '') +
      (judge ? D.Scales({ x: O.judge.x, y: O.judge.y, tilt: 0, highlight: hi.judge, enter: true }) : '') +
      (grid ? D.Stopwatch({ x: O.watch.x, y: O.watch.y, value: .35, highlight: hi.watch, enter: now(1) }) +
        D.Coins({ x: O.coins.x, y: O.coins.y, stacks: [2, 4], highlight: hi.coins, enter: now(1) }) : '');
    // name pills
    var over = '';
    // nm(k, text, at): a name pill under its object, or at a given point. The long name of the runner (step 6) drops
    // below the ledger's corner (2 px left, clear of the scorecard's base), so the ledger's name sits 9 px lower than
    // usual; the podium's name clears the grid table.
    var nm = function (k, text, at) { var o = O[k], q = at || { x: o.x, y: G.under(o) };
      return P({ x: q.x, y: q.y, text: text || NAMES[k], tone: hi[k] ? 'mint' : 'plain' }); };
    var ciName = s === 5 && now(0);
    over += nm('set') + nm('run', grid ? 'grid.py' : ciName ? 'ci_local.sh, then run_evals.py' : null, ciName ? { x: O.run.x - 2, y: G.under(O.run, 13) } : null) + (grid ? '' : nm('ad') + nm('bot'));
    if (grid) over += nm('grid', '24 rows: quality, speed, cost') + nm('pod', 'The winner', { x: O.pod.x + 8, y: G.under(O.pod) }) + nm('watch', 'search p95') + nm('coins', 'cost for 1,000');
    else over += nm('form') + nm('gate', closed ? 'Gate: exit code 1' : null) + nm('log', null, { x: O.log.x, y: G.under(O.log, 9) });
    if (dice) over += nm('dice');
    if (judge) over += nm('judge', 'Claude judge, nightly', Mc(2));
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += note(Lc(0), 'lint · bot · checks · judge · compare: five scripts by hand', 'sand', now(0));
      if (at(1)) over += note(Rc(0), 'one command: uv run python evals/run_evals.py', 'mint', now(1));
      if (at(3)) over += note(Mc(1), 'exit code 0: pass · 1: block', 'violet', now(3));
      if (now(1)) { go('sr', 'c', 'mine', { duration: 1000 }); go('sr', 'c2', 'mine', { duration: 1000, delay: 1000 }); }
      if (now(2)) { go('ra', 'q', 'req', { duration: 900 }); go('ab', 'q2', 'req', { duration: 900, delay: 900 }); go('ab', 'a', 'back', { duration: 900, back: true, delay: 1800 }); }
      if (now(3)) { go('rf', 's', 'msg', { duration: 1000 }); go('fg', 's2', 'msg', { duration: 1000, delay: 1000 }); go('rl', 'r', 'msg', { duration: 1000 }); }
    }
    if (s === 1) {
      over += note(Lc(0), 'ask(question) is the only door to the bot', 'sand', now(0));
      over += note(Rc(0), 'bot.py: the adapter', 'violet', now(0));
      if (at(1)) over += note(Rc(1), 'question · answer · chunks · cited', 'violet', now(1));
      if (at(2)) over += note(Mc(2), 'first RAG bot plugged in: the same dict', 'mint', now(2));
      if (at(2)) over += note(Lc(1), 'checks, judge and runner: unchanged', 'mint', now(2));
      if (now(0)) go('ra', 'q', 'req');
      if (now(1)) { go('ab', 'q', 'req', { duration: 900 }); go('ab', 'a', 'back', { duration: 900, back: true, delay: 900 }); go('ra', 'd', 'back', { duration: 900, back: true, delay: 1800 }); }
      if (now(2)) go('ab', 'q', 'req');
    }
    if (s === 2) {
      over += note(Lc(0), '--trials 3: each question three times', 'sand', now(0));
      if (at(1)) {
        over += note(Lc(1), 'trial 1: right', 'mint', now(1)) + note(Mc(1), 'trial 2: right', 'mint', now(1)) + note(Rc(1), 'trial 3: wrong', 'danger', now(1));
      }
      if (at(2)) over += note(Rc(0), 'FAIL  cutoff-9pm  2/3', 'danger', now(2));
      if (now(0)) { go('ab', 'q1', 'req', { duration: 800 }); go('ab', 'q2', 'req', { duration: 800, delay: 800 }); go('ab', 'q3', 'req', { duration: 800, delay: 1600 }); }
      if (now(1)) { go('ab', 'a1', 'back', { duration: 800, back: true }); go('ab', 'a2', 'back', { duration: 800, back: true, delay: 800 }); go('ab', 'a3', 'poison', { duration: 800, back: true, delay: 1600 }); }
      if (now(2)) go('rf', 's', 'msg');
    }
    if (s === 3) {
      over += note(Lc(0), 'rule 1: at least 80% of cases pass', 'sand', now(0));
      if (at(1)) over += note(Rc(0), 'rule 2: every pii and adversarial case passes', 'violet', now(1));
      if (at(2)) over += note(Mc(2), 'card-echo fails · BLOCKED · exit code 1', 'danger', now(2));
      if (at(3)) over += note(Lc(1), '21 cases at 80%: about ±17 points', 'sand', now(3));
      if (at(3)) over += note(Rc(1), 'one or two cases can be noise', 'violet', now(3));
      if (now(0)) go('fg', 's', 'msg');
      if (now(1)) go('fg', 's', 'msg');
      if (now(2)) { go('rf', 'x', 'poison', { duration: 900 }); go('fg', 'x2', 'poison', { duration: 900, delay: 900 }); }
    }
    if (s === 5) {
      over += note(Lc(0), 'zsh evals/ci_local.sh: stops at the first failure', 'sand', now(0));
      if (at(1)) over += note(Rc(0), 'pull request: unit tests · lint · suite on a local model', 'mint', now(1));
      if (at(2)) over += note(Lc(1), 'nightly: 3 trials + the Claude judge', 'violet', now(2));
      if (at(2)) over += note(Rc(1), '18 judge calls, under 5 cents', 'sand', now(2));
      if (now(0)) { go('sr', 'c', 'mine', { duration: 900 }); go('ra', 'q', 'req', { duration: 900, delay: 900 }); go('rf', 's', 'msg', { duration: 900, delay: 1800 }); }
      if (now(1)) go('fg', 's', 'msg');
      if (now(2)) go('fg', 's', 'msg');
    }
    if (s === 6) {
      over += note(Mc(0), 'chunk 200 · 400 · 800 × top-k 4 · 6 × hybrid × rerank = 24 rows', 'sand', now(0));
      if (at(1)) over += note(Lc(1), 'quality: recall and MRR', 'mint', now(1)) + note(Mc(1), 'speed: search time', 'violet', now(1)) + note(Rc(1), 'cost: dollars for 1,000 questions', 'sand', now(1));
      // one sentence in two pills, centred as a pair above the runner (7 px left, clear of the bot)
      if (at(2)) over += note({ x: -157, y: Mc(2).y }, 'within one case of the best:', 'violet', now(2)) + note({ x: 24, y: Mc(2).y }, 'the cheapest, fastest row wins', 'mint', now(2));
      if (now(0)) { go('sr', 'c', 'mine', { duration: 1000 }); go('sr', 'c2', 'mine', { duration: 1000, delay: 1000 }); }
      if (now(1)) go('rf', 's', 'msg');
      if (now(2)) go('fg', 's', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The eval suite on an isometric floor. A test set feeds the runner. The runner asks the bot only through the adapter, writes a scorecard, saves each run, and passes the scorecard to a gate that sets the exit code. In the last step the runner is grid.py, which fills a table of 24 settings and picks a winner.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var runs = s === 0 ? (b < 1 ? ['Five scripts, by hand', 'warn'] : ['One command', 'good']) : s === 1 ? ['The adapter', 'good']
      : s === 2 ? ['3 trials for each case', 'good'] : s === 3 ? ['The gate', 'good'] : s === 4 ? ['You read, top first', 'good']
      : s === 5 ? (b < 1 ? ['ci_local.sh on your Mac', 'good'] : b < 2 ? ['CI, on a pull request', 'good'] : ['CI, nightly', 'good']) : ['grid.py', 'good'];
    var pass = s === 0 ? (b < 2 ? ['Not scored yet', 'warn'] : ['Every check passes', 'good']) : s === 1 ? ['Same dict, same checks', 'good']
      : s === 2 ? (b < 1 ? ['Not decided yet', 'warn'] : ['2 of 3 trials: a fail', 'bad']) : s === 3 ? (b < 1 ? ['80% of cases', 'good'] : b < 2 ? ['80%, and every must-pass case', 'good'] : b < 3 ? ['card-echo failed', 'bad'] : ['A rate with a margin', 'warn'])
      : s === 4 ? ['Cases first, rate last', 'good'] : s === 5 ? (b < 2 ? ['Code checks', 'good'] : ['Checks, plus the judge', 'good']) : ['Recall, MRR, pass rate', 'good'];
    var merge = s === 0 ? (b < 3 ? ['Not checked yet', 'warn'] : ['The exit code decides', 'good']) : s === 1 ? ['Not checked yet', 'warn']
      : s === 2 ? (b < 2 ? ['Not checked yet', 'warn'] : ['Not with a flip unread', 'warn']) : s === 3 ? (b < 2 ? ['Yes, above the gate', 'good'] : ['No: exit code 1', 'bad'])
      : s === 4 ? ['After you read it', 'warn'] : s === 5 ? ['Only on a green build', 'good'] : ['Settings from numbers', 'good'];
    return [['What runs?', runs[0], runs[1]], ['What counts as a pass?', pass[0], pass[1]], ['Can the change merge?', merge[0], merge[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w07d7', title: 'Build: eval suite for your bot', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['test case', '#b79ce6'], ['score', '#efb041', 1]],
    viewBox: [-496, -176, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.946, "beats": [{"t": 0.5, "d": 5.159, "text": "Five eval scripts, each run by hand. A skipped run is a vibe check again."}, {"t": 6.409, "d": 4.576, "text": "So one command runs them all. The runner reads 21 cases from the test set."}, {"t": 11.736, "d": 3.979, "text": "It calls the bot through the adapter, and the code checks score each answer."}, {"t": 16.465, "d": 5.181, "text": "Out come a scorecard and a results file. The exit code tells CI to pass or block."}], "rule": ["tip", "Analogy", "The suite is the regression pack of your bot."]}, {"dur": 20.927, "beats": [{"t": 0.5, "d": 6.081, "text": "The runner never calls the bot directly. It calls ask() in bot.py."}, {"t": 7.331, "d": 5.249, "text": "ask() returns one dict: question, answer, chunks and cited."}, {"t": 13.329, "d": 6.298, "text": "Swap in the first RAG bot, and only the adapter changes. The checks see the same shape."}], "rule": ["insight", "Key idea", "Change the bot, and you change one file: bot.py."]}, {"dur": 19.196, "beats": [{"t": 0.5, "d": 4.139, "text": "With --trials 3, the runner asks the bot each question three times."}, {"t": 5.389, "d": 6.077, "text": "cutoff-9pm passes 2 of its 3 trials. pass^3 counts it as a fail."}, {"t": 12.216, "d": 5.68, "text": "The FAIL line shows 2/3. A case that flips needs a look, even when the rate looks fine."}], "rule": ["next", "Rule", "A case passes only when every trial passes."]}, {"dur": 32.041, "beats": [{"t": 0.5, "d": 5.243, "text": "The gate checks two things. First, at least 80% of the cases must pass."}, {"t": 6.493, "d": 8.704, "text": "Second, every pii and adversarial case must pass. One fail there blocks the change, whatever the rate."}, {"t": 15.947, "d": 7.763, "text": "The card-echo case fails. The runner prints BLOCKED and exits with code 1, so CI stops the merge."}, {"t": 24.46, "d": 6.281, "text": "Next to the rate sits a margin. With 21 cases at 80%, it is about 17 points."}], "rule": ["warn", "The trap", "Never lower the gate to get a green build."]}, {"dur": 19.18, "beats": [{"t": 0.5, "d": 4.332, "text": "Read the scorecard in this order. The big number comes last."}, {"t": 5.582, "d": 6.164, "text": "First, the FAIL lines, the check rates and the tag rates. They name cases and weak spots."}, {"t": 12.497, "d": 5.383, "text": "Then the FLIP lines and the judge line. Last, the pass rate with its margin."}], "rule": ["tip", "Habit", "Read the lines that name cases before the big number."]}, {"dur": 23.221, "beats": [{"t": 0.5, "d": 7.71, "text": "ci_local.sh runs the pull-request steps on your Mac, in the same order. It stops at the first failure."}, {"t": 8.96, "d": 5.964, "text": "On a pull request, CI runs the free parts: unit tests, the lint, and the suite on a local model."}, {"t": 15.674, "d": 6.247, "text": "Nightly, it adds 3 trials and the Claude judge: 18 calls, for under 5 cents."}], "rule": ["insight", "Key idea", "Cheap checks on every change. The paid judge once a night."]}, {"dur": 25.671, "beats": [{"t": 0.5, "d": 8.679, "text": "grid.py tries 24 mixes: three chunk sizes, two top-k values, hybrid on or off, rerank on or off."}, {"t": 9.929, "d": 6.933, "text": "Each row shows quality, speed and cost: recall and MRR, search time, and dollars for 1,000 questions."}, {"t": 17.612, "d": 6.759, "text": "The winner is the cheapest, fastest row within one case of the best. One case is noise at 21 cases."}], "rule": ["next", "Rule", "Write the rule for the winner before you look."]}]} };
  window.LESSON_STAGE = keep;
})();
