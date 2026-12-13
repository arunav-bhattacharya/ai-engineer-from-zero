/* w13d4 · Write the README (capstone): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The README (a clipboard form) sits where two axis lines cross. The reviewer is 12 cells up the -U line. Along the V line
   behind it run readme_check.py and the eval results file, so the numbers flow from the file to the page; the clean clone
   sits 6 cells down the same line in front. A stopwatch marks the one minute; a signpost shows the router limitation.
   The README stands on the stage centre line (the viewBox is centred on it); the reviewer and the eval results file are
   a mirror pair about it, the stopwatch stands on the centre line above it, the signpost mirrors readme_check.py, and
   the notes stand in two columns at the README's x ± 280, above the reviewer and the table.
   Each step is a run of beats (content/w13d4.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { user: G.person(-280, -56), page: G.form(-112, 28), tool: G.tool(-28, -14), table: G.table(56, -56, 4, 3),
    watch: G.stopwatch(-112, -70), clone: G.docs(-196, 70), sign: G.signpost(-28, 70) };
  var CX = -112, ROWS = [-152, -126, -100];   // the README's x (the stage centre line); the note rows, above the reviewer and the table (step 2 uses all three, the others the lower two)
  var LN = function (i) { return { x: CX - 280, y: ROWS[i] }; }, RN = function (i) { return { x: CX + 280, y: ROWS[i] }; };   // the two columns of notes
  var STEPS = [
    { t: 'Most reviewers never run your code', short: 'Question order', sec: 0 },
    { t: 'Sections follow the questions of a reviewer', short: 'Count and baseline', sec: 1 },
    { t: 'A number needs its count and a baseline', short: 'A script writes it', sec: 2 },
    { t: 'A script writes the results block', short: 'Name each limit', sec: 2 },
    { t: 'Name each limit by an input', short: 'A clean clone', sec: 3 },
    { t: 'A clean clone finds the forgotten step', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['user'], ['user', 'page'], ['page'], ['watch']], [['page'], ['user'], ['page'], ['page']], [['page'], ['table'], ['table'], ['table']],
    [['tool'], ['page'], ['tool'], ['table']], [['page'], ['sign'], ['page'], ['page']], [['page'], ['clone'], ['clone'], ['user']]];
  var HOT = [[[], ['uc'], [], []], [[], ['uc'], [], ['uc']], [[], [], [], []], [['tt'], ['tp'], ['tp'], ['tt', 'tp']], [[], [], [], []],
    [[], ['pc'], ['pc'], ['uc']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var gen = s > 3 || (s === 3 && at(1));   // the results block is generated from here on
    var L = {
      uc: D.Connect(O.user, O.page, { id: 'uc', heads: 'end', variant: v('uc') }),
      tt: D.Connect(O.table, O.tool, { id: 'tt', heads: 'end', variant: s < 3 ? 'off' : v('tt') }),
      tp: D.Connect(O.tool, O.page, { id: 'tp', heads: 'end', variant: s < 3 ? 'off' : v('tp') })
    };
    if (s === 5) L.pc = D.Connect(O.page, O.clone, { id: 'pc', heads: 'end', variant: v('pc') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = [{ label: 'results', mark: gen ? 'ok' : (s === 2 ? 'bad' : '') }, { label: 'how', mark: s > 1 ? 'ok' : '' },
      { label: 'run', mark: s === 5 && at(1) ? 'ok' : '' }, { label: 'limits', mark: s > 4 || (s === 4 && at(1)) ? 'ok' : '' }];
    var ents = D.Table({ x: O.table.x, y: O.table.y, rows: 4, cols: 3, status: ['ok', 'ok', 'bad', 'ok'], highlight: hi.table, dim: s < 2 }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool, dim: s < 3, enter: s === 3 && now(0) }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.user });
    if (s === 0) ents = D.Stopwatch({ x: O.watch.x, y: O.watch.y, value: [.15, .4, .7, .98][b], highlight: hi.watch }) + ents;
    ents += D.Form({ x: O.page.x, y: O.page.y, rows: rows, highlight: hi.page });
    if (s === 4) ents += D.Signpost({ x: O.sign.x, y: O.sign.y, arms: [{ dir: 'V', label: 'policy' }, { dir: 'U', label: 'account', on: true }],
      highlight: hi.sign, enter: now(0) });
    if (s === 5) ents += D.Docs({ x: O.clone.x, y: O.clone.y, highlight: hi.clone, enter: now(0) });
    var over = P({ x: O.user.x - 66, y: O.user.y + 20, text: 'a reviewer', tone: tone('user') }) +
      P({ x: O.page.x + 8, y: G.under(O.page) + 2, text: 'README.md', tone: tone('page') }) +
      P({ x: O.table.x + 72, y: O.table.y + 30, text: 'eval results file', tone: tone('table') });
    if (s >= 3) over += P({ x: O.tool.x + 80, y: O.tool.y + 36, text: 'readme_check.py', tone: tone('tool') });
    if (s === 0) over += P({ x: O.watch.x - 74, y: O.watch.y + 14, text: 'one minute', tone: tone('watch') });
    if (s === 4) over += P({ x: O.sign.x + 4, y: G.under(O.sign) + 2, text: 'the router: one label', tone: tone('sign') });
    if (s === 5) over += P({ x: O.clone.x - 4, y: G.under(O.clone) + 4, text: 'a clean clone', tone: tone('clone') });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(LN(1), 'one minute, then a decision', 'sand', 0);
      if (at(1)) over += note(LN(2), 'the README is the project', 'violet', 1);
      if (at(2)) over += note(RN(1), 'GitHub: .github/, then root, then docs/', 'mint', 2);
      if (at(3)) over += note(RN(2), 'the test: judge it in 60 seconds', 'sand', 3);
      if (now(1)) go('uc', 'r', 'req');
    }
    if (s === 1) {
      over += note(RN(0), 'nine parts, in question order', 'violet', 0);
      if (at(1)) { over += note(LN(0), 'what does it do? does it work?', 'ink', 1); over += note(LN(1), 'how good? how does it work?', 'ink', 1); over += note(LN(2), 'can I run it? where does it fail?', 'ink', 1); }
      if (at(2)) over += note(RN(1), 'Results before How it works', 'mint', 2);
      if (at(3)) over += note(RN(2), 'first screen: summary, fake data, GIF', 'sand', 3);
      if (now(1) || now(3)) go('uc', 'r', 'req');
    }
    if (s === 2) {
      over += note(LN(1), '"Accuracy 92%" alone', 'danger', 0);
      if (at(1)) over += note(LN(2), 'count · trials · baseline · commit', 'mint', 1);
      if (at(2)) over += note(RN(1), '1 task of 15: almost 7 points', 'sand', 2);
      if (at(3)) over += note(RN(2), '42/50 vs 46/50: the ranges overlap', 'violet', 3);
    }
    if (s === 3) {
      over += note(LN(1), 'reads the newest eval file', 'violet', 0);
      if (at(1)) over += note(LN(2), 'rewrites the block between markers', 'mint', 1);
      if (at(2)) over += note(RN(1), 'checks sections, links, TODOs, keys', 'mint', 2);
      if (at(3)) over += note(RN(2), 'commit the README with its scorecard', 'sand', 3);
      if (now(0) || now(3)) go('tt', 'f', 'msg');
      if (now(1) || now(3)) go('tp', 'n', 'msg', { delay: now(3) ? 1000 : 0 });
      if (now(2)) go('tp', 'n', 'back', { back: true });
    }
    if (s === 4) {
      over += note(LN(1), 'model card: use, limits, results', 'violet', 0);
      if (at(1)) over += note(LN(2), 'asks and acts at once: one path only', 'danger', 1);
      if (at(2)) over += note(RN(1), '"May have bugs": says nothing', 'danger', 2);
      if (at(3)) over += note(RN(2), 'a chatbot answer can bind the company', 'sand', 3);
    }
    if (s === 5) {
      over += note(LN(1), 'a hand install never reaches the page', 'danger', 0);
      if (at(1)) over += note(LN(2), 'a new folder: follow Run it exactly', 'mint', 1);
      if (at(2)) over += note(RN(1), 'no keys until .envrc exists', 'sand', 2);
      if (at(3)) over += note(RN(2), 'a fresh AI chat explains it back', 'violet', 3);
      if (now(1) || now(2)) go('pc', 'c', 'req');
      if (now(3)) go('uc', 'r', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The capstone README as a clipboard on an isometric floor. A reviewer reads it. Behind it, readme_check.py takes the numbers from the eval results file and writes them into the page. Later steps add a signpost for the router limitation and a clean clone that follows the setup steps.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['Not yet', 'warn'], ['Not shown', 'warn'], ['Not tested', 'warn']],
      [b < 3 ? ['Not yet', 'warn'] : ['In question order', 'good'], ['Not shown', 'warn'], ['Not tested', 'warn']],
      [['In question order', 'good'], b < 1 ? ['A bare 92%', 'warn'] : ['Count and baseline', 'good'], ['Not tested', 'warn']],
      [['In question order', 'good'], b < 1 ? ['Typed by hand', 'warn'] : ['From the eval file', 'good'], ['Not tested', 'warn']],
      [['In question order', 'good'], ['From the eval file', 'good'], ['Not tested', 'warn']],
      [['In question order', 'good'], ['From the eval file', 'good'], b < 1 ? ['Not tested', 'warn'] : ['From a clean clone', 'good']]
    ][s];
    return [['Can a stranger judge it?', C[0][0], C[0][1]], ['Do the numbers hold up?', C[1][0], C[1][1]], ['Does the setup work?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w13d4', title: 'Write the README', level: 'Intermediate',
    legend: [['reader', '#f3b47f'], ['numbers', '#9fd28f'], ['check', '#efb041', 1], ['broken', '#e5534b', 1]],
    viewBox: [-552, -186, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
