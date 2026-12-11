/* w07d7 · Build: eval suite for your bot: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The runner is the hub. The test set feeds it along U: Set -(U, 8 cells)-> Runner. It calls the bot only through the
   adapter, on one V line: Runner -(V, 6)-> Adapter -(V, 6)-> Bot. It scores along U and gates along V:
   Runner -(U, 8)-> Scorecard -(V, 8)-> Gate. It saves each run down the -V line: Runner -(-V, 8)-> Results.
   The bot line and the gate reach right of the runner, so the viewBox centres the whole composition (x = 56), not the runner.
   Step 5 is flat (grid: false): the reading order of the scorecard has six ordered parts, more than iso shows well.
   In the last step the runner is grid.py: the scorecard becomes a table of 24 rows, and the gate a podium.
   Each step is a run of beats (content/w07d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    set: G.table(-168, -28, 6, 3), run: G.app(-56, 28), ad: G.socket(28, -14, 2), bot: G.person(112, -56),
    form: G.form(56, 84), gate: G.gate(168, 28), log: G.ledger(-168, 84), dice: G.dice(238, -63),
    grid: G.table(56, 84, 6, 4), pod: G.podium(168, 28), judge: G.scales(308, 70), watch: G.stopwatch(322, 35), coins: G.coins(322, 91, 2)
  };
  // free cells for notes (checked against every object's outline and name pill)
  var TOP = { x: -30, y: -164 }, TOP2 = { x: -30, y: -132 }, R1 = { x: 270, y: -160 }, R2 = { x: 270, y: -128 }, R3 = { x: 270, y: -96 },
    LOW = { x: 270, y: 160 }, LEFT = { x: -214, y: -110 }, LEFT2 = { x: -214, y: -78 };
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
    var ents = D.Tiles({ x: 56, y: -134, w: 172, h: 86, gap: 46, gapY: 56, cols: 3, idp: 't', steps: TILES, active: act, fade: b > 0 });
    var over = note({ x: 56, y: 150 }, b === 0 ? 'the big number comes last' : b === 1 ? 'the lines that name cases come first' : 'last: the pass rate, with its margin', b === 0 ? 'sand' : 'mint', true);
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
    var nm = function (k, text) { var o = O[k]; return P({ x: o.x, y: G.under(o), text: text || NAMES[k], tone: hi[k] ? 'mint' : 'plain' }); };
    over += nm('set') + nm('run', grid ? 'grid.py' : s === 5 && now(0) ? 'ci_local.sh, then run_evals.py' : null) + (grid ? '' : nm('ad') + nm('bot'));
    if (grid) over += nm('grid', '24 rows: quality, speed, cost') + nm('pod', 'The winner') + nm('watch', 'search p95') + nm('coins', 'cost for 1,000');
    else over += nm('form') + nm('gate', closed ? 'Gate: exit code 1' : null) + nm('log');
    if (dice) over += nm('dice');
    if (judge) over += nm('judge', 'Claude judge, nightly');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += note(TOP, 'lint · bot · checks · judge · compare: five scripts by hand', 'sand', now(0));
      if (at(1)) over += note(TOP2, 'one command: uv run python evals/run_evals.py', 'mint', now(1));
      if (at(3)) over += note(LOW, 'exit code 0: pass · 1: block', 'violet', now(3));
      if (now(1)) { go('sr', 'c', 'mine', { duration: 1000 }); go('sr', 'c2', 'mine', { duration: 1000, delay: 1000 }); }
      if (now(2)) { go('ra', 'q', 'req', { duration: 900 }); go('ab', 'q2', 'req', { duration: 900, delay: 900 }); go('ab', 'a', 'back', { duration: 900, back: true, delay: 1800 }); }
      if (now(3)) { go('rf', 's', 'msg', { duration: 1000 }); go('fg', 's2', 'msg', { duration: 1000, delay: 1000 }); go('rl', 'r', 'msg', { duration: 1000 }); }
    }
    if (s === 1) {
      over += note(TOP, 'ask(question) is the only door to the bot', 'sand', now(0));
      over += note(R1, 'bot.py: the adapter', 'violet', now(0));
      if (at(1)) over += note(R2, 'question · answer · chunks · cited', 'violet', now(1));
      if (at(2)) over += note(R3, 'first RAG bot plugged in: the same dict', 'mint', now(2));
      if (at(2)) over += note(TOP2, 'checks, judge and runner: unchanged', 'mint', now(2));
      if (now(0)) go('ra', 'q', 'req');
      if (now(1)) { go('ab', 'q', 'req', { duration: 900 }); go('ab', 'a', 'back', { duration: 900, back: true, delay: 900 }); go('ra', 'd', 'back', { duration: 900, back: true, delay: 1800 }); }
      if (now(2)) go('ab', 'q', 'req');
    }
    if (s === 2) {
      over += note(TOP, '--trials 3: each question three times', 'sand', now(0));
      if (at(1)) {
        over += note(R1, 'trial 1: right', 'mint', now(1)) + note(R2, 'trial 2: right', 'mint', now(1)) + note(R3, 'trial 3: wrong', 'danger', now(1));
      }
      if (at(2)) over += note(LOW, 'FAIL  cutoff-9pm  2/3', 'danger', now(2));
      if (now(0)) { go('ab', 'q1', 'req', { duration: 800 }); go('ab', 'q2', 'req', { duration: 800, delay: 800 }); go('ab', 'q3', 'req', { duration: 800, delay: 1600 }); }
      if (now(1)) { go('ab', 'a1', 'back', { duration: 800, back: true }); go('ab', 'a2', 'back', { duration: 800, back: true, delay: 800 }); go('ab', 'a3', 'poison', { duration: 800, back: true, delay: 1600 }); }
      if (now(2)) go('rf', 's', 'msg');
    }
    if (s === 3) {
      over += note(TOP, 'rule 1: at least 80% of cases pass', 'sand', now(0));
      if (at(1)) over += note(TOP2, 'rule 2: every pii and adversarial case passes', 'violet', now(1));
      if (at(2)) over += note(LOW, 'card-echo fails · BLOCKED · exit code 1', 'danger', now(2));
      if (at(3)) over += note(LEFT, '21 cases at 80%: about ±17 points', 'sand', now(3));
      if (at(3)) over += note(LEFT2, 'one or two cases can be noise', 'violet', now(3));
      if (now(0)) go('fg', 's', 'msg');
      if (now(1)) go('fg', 's', 'msg');
      if (now(2)) { go('rf', 'x', 'poison', { duration: 900 }); go('fg', 'x2', 'poison', { duration: 900, delay: 900 }); }
    }
    if (s === 5) {
      over += note(TOP, 'zsh evals/ci_local.sh: stops at the first failure', 'sand', now(0));
      if (at(1)) over += note(TOP2, 'pull request: unit tests · lint · suite on a local model', 'mint', now(1));
      if (at(2)) over += note(R1, 'nightly: 3 trials + the Claude judge', 'violet', now(2));
      if (at(2)) over += note(R2, '18 judge calls, under 5 cents', 'sand', now(2));
      if (now(0)) { go('sr', 'c', 'mine', { duration: 900 }); go('ra', 'q', 'req', { duration: 900, delay: 900 }); go('rf', 's', 'msg', { duration: 900, delay: 1800 }); }
      if (now(1)) go('fg', 's', 'msg');
      if (now(2)) go('fg', 's', 'msg');
    }
    if (s === 6) {
      over += note(TOP, 'chunk 200 · 400 · 800 × top-k 4 · 6 × hybrid × rerank = 24 rows', 'sand', now(0));
      if (at(1)) over += note(R1, 'quality: recall and MRR', 'mint', now(1)) + note(R2, 'speed: search time', 'violet', now(1)) + note(R3, 'cost: dollars for 1,000 questions', 'sand', now(1));
      if (at(2)) over += note(LEFT, 'within one case of the best:', 'violet', now(2)) + note(LEFT2, 'the cheapest, fastest row wins', 'mint', now(2));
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
    viewBox: [-384, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
