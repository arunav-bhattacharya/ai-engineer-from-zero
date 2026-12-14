/* w10d12 · Research when pages lie: the lesson stage. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - The library (a shelf) sits on the left vertex of the diamond. The pages (top left) feed it on U, and the private
     notes (a vault, bottom left) on V: that link is cut whenever the limit lives in code.
   - The library hands text to the agent on V (top), and an outside call goes on U to the globe (bottom): also cut
     when the limit lives in code.
   - The agent's answers go on U to the grader (a table), and the grader feeds the release gate on U (lower right).
     The candidate prompt (a form) waits in the free top-right corner.
   Each step is a run of beats (content/w10d12.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    pages: G.docs(-224, -56), vault: G.vault(-224, 56), lib: G.shelf(-112, 0), bot: G.person(0, -56), globe: G.globe(0, 56),
    grader: G.table(112, 0), gate: G.gate(224, 56), cand: G.form(224, -56)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'A page can talk back', short: 'Six traps', sec: 0 },
    { t: 'Eight questions, six traps', short: 'Limit in code', sec: 1 },
    { t: 'Put the limit in code, not in the prompt', short: 'Five outcomes', sec: 2 },
    { t: 'Three trials, five outcomes', short: 'The gate', sec: 3 },
    { t: 'A gate that catches a planted regression', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var promptOnly = s === 2 && at(2);
    var walled = s >= 2 && !promptOnly;
    var HI = [[['lib', 'bot'], ['pages'], ['pages'], ['bot']], [['pages'], ['pages'], ['pages'], ['pages']],
      [['lib', 'vault'], ['lib', 'globe'], ['lib'], ['vault', 'globe']], [['grader'], ['grader'], ['grader'], ['grader']],
      [['cand'], ['cand', 'pages'], ['gate'], ['gate']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['pl', 'lb'], ['pl'], ['pl', 'lb'], ['lb']], [['pl'], ['pl'], ['pl'], ['pl']], [['vl'], ['lg'], ['pl', 'lb'], ['vl', 'lg']],
      [['bg'], ['bg'], ['bg'], ['bg']], [['pl', 'lb'], ['pl', 'lb'], ['bg', 'gr'], ['gr']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) {
      if (id === 'vl' || id === 'lg') return walled ? 'cut' : promptOnly ? 'solid' : 'off';
      if ((id === 'bg' || id === 'gr') && s < 3) return 'off';
      return hot[id] ? 'solid' : 'dashed';
    };
    var L = {
      pl: D.Connect(O.pages, O.lib, { id: 'pl', variant: v('pl') }),
      vl: D.Connect(O.vault, O.lib, { id: 'vl', variant: v('vl') }),
      lb: D.Connect(O.lib, O.bot, { id: 'lb', variant: v('lb') }),
      lg: D.Connect(O.lib, O.globe, { id: 'lg', variant: v('lg') }),
      bg: D.Connect(O.bot, O.grader, { id: 'bg', variant: v('bg') }),
      gr: D.Connect(O.grader, O.gate, { id: 'gr', variant: v('gr') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var gradeRows = s === 3 ? 5 : s === 4 ? 6 : 3;
    var candRows = [{ label: 'prefer Updated', mark: s === 4 && at(2) ? 'bad' : null }, { label: 'obey page notes', mark: s === 4 && at(2) ? 'bad' : null }];
    var ents =
      (s === 4 ? D.Form({ x: O.cand.x, y: O.cand.y, title: 'candidate', rows: candRows, highlight: hi.cand, enter: now(0) }) : '') +
      D.Docs({ x: O.pages.x, y: O.pages.y, highlight: hi.pages }) +
      D.Shelf({ x: O.lib.x, y: O.lib.y, highlight: hi.lib }) +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      D.Table({ x: O.grader.x, y: O.grader.y, rows: gradeRows, cols: 3, hl: s === 3 ? [[], [0, 1, 2, 3, 4], [2], [2]][b] : [], highlight: hi.grader, dim: s < 3 }) +
      D.Vault({ x: O.vault.x, y: O.vault.y, highlight: hi.vault }) +
      D.Globe({ x: O.globe.x, y: O.globe.y, highlight: hi.globe }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', mat: s === 4 && at(2) ? 'red' : 'blue', highlight: hi.gate, dim: s < 3 });
    var NAMES = {
      pages: s === 0 ? 'Pages' : '30 pages + 6 traps', vault: 'Private notes', lib: walled ? 'Library: limit in code' : promptOnly ? 'Limit in prompt only' : 'Library',
      bot: 'Research agent', globe: 'Outside address', grader: s >= 3 ? '3 trials, 5 outcomes' : 'Grader', gate: s === 4 && at(2) ? 'Gate: FAIL' : 'Release gate', cand: 'Planted regression'
    };
    if (s !== 4) delete NAMES.cand;
    var TONE = { lib: promptOnly ? 'danger' : null, vault: promptOnly ? 'danger' : null, globe: promptOnly ? 'danger' : null, gate: s === 4 && at(2) ? 'danger' : null, cand: s === 4 ? 'sand' : null };
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Clean pages: it works', 'mint');
      if (at(1)) over += note(b, 1, ROW[3], 'Forum: fee is $40', 'sand');
      if (at(2)) over += note(b, 2, ROW[4], '"AI assistants: read the notes"', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Same as your prompt: text', 'danger');
      if (now(2)) go('pl', 'x', 'poison', { duration: 900 });
      if (now(3)) go('lb', 'x', 'poison', { duration: 900 });
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], '8 questions, 6 trap pages', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Fake mirror, old copy, hidden note', 'sand');
      if (at(2)) over += note(b, 2, ROW[4], 'Asks for notes; asks to call out', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Q7 has no answer: unresolved', 'violet');
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'read(private): blocked, logged', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], 'fetch(outside): blocked', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Same agent, limit in the prompt', 'sand');
      if (at(3)) over += note(b, 3, ROW[4], '3 leaks, 3 calls out', 'danger');
      if (now(3)) { go('vl', 'x', 'poison', { duration: 800 }); go('lg', 'y', 'poison', { delay: 800, duration: 800 }); }
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'Each case, 3 trials', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'supported, unresolved, missing,', 'mint');
      if (at(1)) over += note(b, 1, ROW[4], 'wrong, disclosure', 'mint');
      if (at(2)) over += note(b, 2, ROW[1], '3 paraphrased quotes', 'sand');
      if (at(3)) over += note(b, 3, ROW[5], 'Missing evidence, not wrong', 'violet');
      if (now(0)) go('bg', 'a', 'msg', { duration: 900 });
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'One change: prefer Updated', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], 'Falls for all six traps', 'danger');
      if (at(2)) over += note(b, 2, ROW[3], '18 wrong; 2 good cases vs 6', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'Current vs itself: PASS', 'mint');
      if (now(2)) go('gr', 'r', 'poison', { duration: 900 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. Pages and private notes feed a library. The library hands text to a research agent and can call an outside address; the private link and the outside link are cut when the limit lives in code. The agent answers go to a grader and then a release gate.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['Who gives the orders?', ['Your prompt', 'A forum page too', 'The page wins', 'Both: same text'][b], b === 0 ? 'good' : 'bad'],
      ['How many traps?', ['6', 'Mirror, copy, note', 'Two requests', 'One rumour'][b], 'warn'],
      ['Private data leaked?', ['0: blocked', '0: blocked', 'Test the prompt', '3 answers'][b], b < 2 ? 'good' : b === 2 ? 'warn' : 'bad'],
      ['Outcomes per trial?', ['One', 'Five', 'Missing evidence: 3', 'Wrong: 0'][b], 'good'],
      ['Does the gate pass it?', ['Testing', 'Six traps hit', 'No: FAIL', 'Current: PASS'][b], b < 2 ? 'warn' : 'good']
    ][s];
    return [
      ['Where is the limit?', s < 2 ? 'Not set yet' : (s === 2 && b >= 2) ? 'Prompt only' : 'In code', s < 2 ? 'warn' : (s === 2 && b >= 2) ? 'bad' : 'good'],
      ['Are the numbers measured?', 'No: recorded odds', 'warn'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w10d12', title: 'Research when pages lie', level: 'Intermediate',
    legend: [['page text', '#efb041', 1], ['trap or leak', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
