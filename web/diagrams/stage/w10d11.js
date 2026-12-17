/* w10d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d11 · Research with an evidence ledger: the lesson stage. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - The agent (top) and the 30 pages (bottom) sit on the left as a mirror pair. Both feed the ledger table on the
     left vertex of the diamond: the agent writes rows, the pages give the quotes.
   - The ledger sends each row on V to the checker (a gate). Accepted rows go on U to the verdict (scales), and the
     verdict goes on U to the reviewer in the lower right. Rejected rows go on V from the checker to a pile, top right.
   Each step is a run of beats (content/w10d11.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    bot: G.person(-224, -56), pages: G.docs(-224, 56), ledger: G.table(-112, 0), gate: G.gate(0, -56), scales: G.scales(112, 0),
    rev: G.person(224, 56), pile: G.receipt(112, -112)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'An answer with links is not yet evidence', short: 'One row each', sec: 0 },
    { t: 'One row per piece of evidence', short: 'Four checks', sec: 1 },
    { t: 'Four checks for every row', short: 'Verdicts', sec: 2 },
    { t: 'Supported, refuted, unresolved', short: 'Review', sec: 3 },
    { t: 'A ledger that a reviewer can trust', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var checking = s >= 2;
    var HI = [[['bot'], ['ledger'], ['ledger', 'pages'], ['pages']], [['ledger'], ['ledger'], ['ledger'], ['bot', 'ledger']],
      [['gate'], ['gate', 'pages'], ['gate', 'pages'], ['gate']], [['scales'], ['scales'], ['pages'], ['scales', 'rev']], [['scales'], ['pile'], ['rev'], ['rev']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['bl'], ['bl'], ['pl'], ['pl']], [['bl'], ['pl'], ['pl'], ['bl']], [['lg'], ['lg', 'gp'], ['lg', 'gp'], ['lg', 'gp']],
      [['gs'], ['gs'], ['gs'], ['gs', 'sr']], [['gs', 'sr'], ['gp'], ['sr'], ['gs', 'sr']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) {
      if (!checking && (id === 'lg' || id === 'gs' || id === 'gp' || id === 'sr')) return s === 0 && id === 'lg' ? 'solid' : 'off';
      return hot[id] ? 'solid' : 'dashed';
    };
    var L = {
      bl: D.Connect(O.bot, O.ledger, { id: 'bl', variant: v('bl') }),
      pl: D.Connect(O.pages, O.ledger, { id: 'pl', variant: v('pl') }),
      lg: D.Connect(O.ledger, O.gate, { id: 'lg', variant: v('lg') }),
      gs: D.Connect(O.gate, O.scales, { id: 'gs', variant: v('gs') }),
      gp: D.Connect(O.gate, O.pile, { id: 'gp', variant: v('gp') }),
      sr: D.Connect(O.scales, O.rev, { id: 'sr', variant: v('sr') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rejected = s === 2 ? b : s > 2 ? 4 : 0;
    var hl = s === 0 ? (at(1) ? [1, 2, 3, 4] : []) : s === 2 ? [[], [2], [0], [3]][b] : [];
    var ents =
      D.Receipt({ x: O.pile.x, y: O.pile.y, lines: Math.max(1, Math.min(rejected, 4)), total: rejected + ' rejected', highlight: hi.pile, dim: rejected === 0 }) +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: checking ? 'closed' : 'open', mat: checking ? 'blue' : 'orange', highlight: hi.gate }) +
      D.Table({ x: O.ledger.x, y: O.ledger.y, rows: 6, cols: s >= 1 ? 3 : 2, hl: hl, highlight: hi.ledger }) +
      D.Scales({ x: O.scales.x, y: O.scales.y, tilt: s === 3 && at(2) ? 0 : s >= 3 ? 0.4 : 0, highlight: hi.scales, dim: s < 3 }) +
      D.Docs({ x: O.pages.x, y: O.pages.y, highlight: hi.pages }) +
      D.Person({ x: O.rev.x, y: O.rev.y, role: 'engineer', face: 'left', highlight: hi.rev });
    var NAMES = {
      bot: 'Research agent', pages: '30 pages, versions', ledger: s === 0 ? '12 answers' : 'Evidence ledger', gate: checking ? '4 checks' : 'No checks yet',
      scales: s >= 3 ? 'Verdict per claim' : 'Verdicts', rev: 'Reviewer', pile: 'Rejected rows'
    };
    var TONE = { gate: checking ? 'plain' : 'danger', ledger: s === 0 && at(1) ? 'danger' : null, pile: rejected ? 'sand' : null };
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], '12 claims, 12 tidy answers', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], 'Quote not on its page', 'danger');
      if (at(2)) over += note(b, 2, ROW[4], 'Real but empty; old version', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Two pages disagree', 'danger');
      if (now(0)) go('bl', 'q', 'msg', { duration: 900 });
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'One row per piece of evidence', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'claim, page, version', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'exact quote, stance', 'mint');
      if (at(3)) over += note(b, 3, ROW[1], 'An editor works too', 'violet');
      if (now(2)) go('pl', 'q', 'msg', { duration: 900 });
      if (now(3)) go('bl', 'w', 'write', { duration: 900 });
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], '1 page and version exist', 'mint');
      if (at(1)) over += note(b, 1, ROW[3], '2 word for word: made-up fails', 'sand');
      if (at(2)) over += note(b, 2, ROW[4], '3 current: stale fails', 'sand');
      if (at(3)) over += note(b, 3, ROW[5], '4 carries the claim: empty fails', 'sand');
      if (b >= 1) go('lg', 'q', 'msg', { duration: 800 });
      if (b >= 1) go('gp', 'x', 'poison', { delay: 800, duration: 800 });
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'From accepted rows only', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Supported, refuted', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'Blog: waives. Official: no.', 'sand');
      if (at(3)) over += note(b, 3, ROW[5], 'C07 unresolved: a person decides', 'violet');
      if (now(0)) go('gs', 'a', 'back', { duration: 900 });
      if (now(3)) go('sr', 'r', 'msg', { duration: 900 });
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'Verdict to rows to one version', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], 'Each rejection has a reason', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Unresolved is a result', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], '5 supported, 4 refuted, 3 open', 'mint');
      if (now(3)) { go('gs', 'a', 'back', { duration: 800 }); go('sr', 'r', 'msg', { delay: 800, duration: 800 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. A research agent and a stack of pages feed an evidence ledger. The ledger sends rows to a checker gate. Accepted rows reach a scale for the verdict and then a reviewer; rejected rows go to a pile.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['How many quotes hold up?', ['Not checked', 'One is made up', 'Two more fail', 'And a conflict'][b], b === 0 ? 'warn' : 'bad'],
      ['What does a row hold?', ['One piece of evidence', 'Claim, page, version', 'Quote and stance', 'Same for a person'][b], 'good'],
      ['Rows rejected so far?', ['0', '1: made up', '2: and stale', '4: and two empty'][b], b === 0 ? 'warn' : 'good'],
      ['Who settles C07?', ['Not yet', 'Not the checker', 'Two real sources', 'A person'][b], b < 3 ? 'warn' : 'good'],
      ['Can a reviewer check it?', ['Yes: rows', 'Yes: reasons', 'Yes', 'In minutes'][b], 'good']
    ][s];
    return [
      ['Is each quote on its page?', s < 2 ? 'Not checked yet' : 'Checked, word for word', s < 2 ? 'warn' : 'good'],
      ['Which page version?', s === 0 ? 'Not recorded' : 'In every row', s === 0 ? 'bad' : 'good'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w10d11', title: 'Research with an evidence ledger', level: 'Intermediate',
    legend: [['row', '#efb041', 1], ['accepted', '#9fd28f'], ['rejected', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d11"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 26.813, "beats": [{"t": 0.5, "d": 6.926, "text": "A research agent checks twelve claims about the bills. It returns tidy answers, each with a link and a quote."}, {"t": 8.175, "d": 5.838, "text": "One quote is not on its page. The agent paraphrased, then added quotation marks."}, {"t": 14.764, "d": 5.865, "text": "One quote is real, but it says nothing about the claim. Another comes from an old version of the page."}, {"t": 21.379, "d": 4.135, "text": "And two pages disagree with each other. The report still looks finished."}], "rule": ["warn", "The trap", "A citation looks like proof. Check each quote before you trust it."]}, {"dur": 23.387, "beats": [{"t": 0.5, "d": 2.603, "text": "The ledger keeps one row for each piece of evidence."}, {"t": 3.853, "d": 3.713, "text": "A row names the claim, the page and the page version."}, {"t": 8.316, "d": 6.619, "text": "Then it holds the exact quote, copied and never retyped, and its stance: supports or refutes."}, {"t": 15.685, "d": 6.402, "text": "A person can write a row in an editor. An agent can write one too. The checker treats them the same."}], "rule": ["next", "Rule", "Store the page version with the quote. Pages change."]}, {"dur": 24.199, "beats": [{"t": 0.5, "d": 4.876, "text": "The checker runs four checks on every row. First: the page and the version exist."}, {"t": 6.126, "d": 5.773, "text": "Second: the quote appears word for word on that version. A made-up quote fails here."}, {"t": 12.649, "d": 4.585, "text": "Third: that version is the current one. A quote from an old version fails here."}, {"t": 17.984, "d": 4.915, "text": "Fourth: the quote carries the words of the claim. A real but empty quote fails here."}], "rule": ["next", "Rule", "A real quote is necessary, not enough."]}, {"dur": 26.601, "beats": [{"t": 0.5, "d": 2.806, "text": "The accepted rows give each claim one verdict."}, {"t": 4.056, "d": 6.914, "text": "Supported: an accepted support, and no accepted refute. Refuted: the reverse."}, {"t": 11.72, "d": 6.956, "text": "A blog says Aqua Water waives the first late fee. Aqua Water's own page says it offers no waivers."}, {"t": 19.426, "d": 5.875, "text": "Both rows pass, so the claim stays unresolved. A person weighs the two sources."}], "rule": ["insight", "Key idea", "The checker never picks a side in a conflict."]}, {"dur": 23.913, "beats": [{"t": 0.5, "d": 4.603, "text": "Now every verdict points to rows, and every row points to one page version."}, {"t": 5.853, "d": 5.479, "text": "Every rejected row carries its reason, so a reviewer checks the report in minutes."}, {"t": 12.082, "d": 5.174, "text": "An unresolved claim is a result. Saying that nothing was found beats a guess."}, {"t": 18.006, "d": 4.607, "text": "Five claims are supported, four are refuted, and three stay unresolved."}], "rule": ["insight", "Key idea", "Copy quotes; never retype them."]}]} };
  window.LESSON_STAGE = keep;
})();
