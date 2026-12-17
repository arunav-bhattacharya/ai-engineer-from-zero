/* w14d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d8 · Career workshop: link every résumé line to a run. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - A zigzag from left to right: the résumé (docs), the evidence runs (form, top), ten postings (table, centre),
     the gap counts (coins, top) and the four-week plan (form, right).
   - The interviewer (person, lower left) asks the résumé a question. The globe (upper right, after the plan on V) is the
     network: the plan's link to it is cut in the last step, because the tool sends nothing.
   Each step is a run of beats (content/w14d8.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    resume: G.docs(-224, 0), asker: G.person(-112, 56), ev: G.form(-112, -56), post: G.table(0, 0), gaps: G.coins(112, -56, [6, 5, 4]),
    plan: G.form(224, 0), net: G.globe(336, -56)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'A résumé line is a claim; a run is its evidence', short: 'Link to a run', sec: 0 },
    { t: 'Link each statement to a run', short: 'Say synthetic', sec: 1 },
    { t: 'Say synthetic when the data is synthetic', short: 'Ten postings', sec: 2 },
    { t: 'Map ten postings to your evidence', short: 'Plan, send nothing', sec: 3 },
    { t: 'Three gaps, a four-week plan, and nothing sent', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var HI = [[['asker'], ['resume'], ['ev'], ['resume', 'ev']], [['resume', 'ev'], ['ev'], ['resume'], ['resume']],
      [['ev'], ['resume'], ['resume'], ['ev']], [['post'], ['post'], ['post'], ['gaps']], [['plan'], ['plan'], ['net'], ['plan']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['qa'], ['qa'], [], ['re']], [['re'], ['re'], ['re'], ['re']], [['re'], ['re'], ['re'], ['re']],
      [['ep'], ['ep'], ['ep'], ['pg']], [['gp'], ['gp'], [], ['gp']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) {
      if (id === 'pn') return s === 4 ? (at(2) ? 'cut' : 'dashed') : 'off';
      if (id === 'qa') return s === 0 ? (hot[id] ? 'solid' : 'dashed') : 'off';
      if ((id === 'ep' && s < 3) || ((id === 'pg' || id === 'gp') && s < 3)) return 'off';
      return hot[id] ? 'solid' : 'dashed';
    };
    var L = {
      qa: D.Connect(O.asker, O.resume, { id: 'qa', variant: v('qa') }),
      re: D.Connect(O.resume, O.ev, { id: 're', variant: v('re') }),
      ep: D.Connect(O.ev, O.post, { id: 'ep', variant: v('ep') }),
      pg: D.Connect(O.post, O.gaps, { id: 'pg', variant: v('pg') }),
      gp: D.Connect(O.gaps, O.plan, { id: 'gp', variant: v('gp') }),
      pn: D.Connect(O.plan, O.net, { id: 'pn', variant: v('pn') })
    };
    if (s !== 0) delete L.qa;
    if (s !== 4) delete L.pn;
    if (s < 3) { delete L.pg; delete L.gp; }   // the gaps and the plan come later
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var evRows = ['helper', 'retrieval', 'research', 'clean'].map(function (n) { return { label: n, mark: s >= 1 ? 'ok' : null }; });
    var planRows = ['tracing', 'cost', 'ci', 'review'].map(function (n, i) { return { label: n, mark: s === 4 && (i < 3 || at(1)) ? 'ok' : null }; });
    var gapsOn = s === 4 || (s === 3 && at(3));
    var ents =
      D.Docs({ x: O.resume.x, y: O.resume.y, highlight: hi.resume }) +
      D.Form({ x: O.ev.x, y: O.ev.y, title: 'evidence', rows: evRows, highlight: hi.ev }) +
      (s >= 3 ? D.Coins({ x: O.gaps.x, y: O.gaps.y, stacks: [6, 5, 4], highlight: hi.gaps, dim: !gapsOn, enter: s === 3 && now(3) }) : '') +
      D.Table({ x: O.post.x, y: O.post.y, rows: 5, cols: 3, status: s >= 3 && at(2) || s === 4 ? ['bad', 'bad', 'bad', 'bad', 'bad'] : null, highlight: hi.post, dim: s < 3 }) +
      D.Form({ x: O.plan.x, y: O.plan.y, title: 'plan', rows: planRows, highlight: hi.plan, dim: s < 4 }) +
      (s === 0 ? D.Person({ x: O.asker.x, y: O.asker.y, role: 'engineer', face: 'right', highlight: hi.asker }) : '') +
      (s === 4 ? D.Globe({ x: O.net.x, y: O.net.y, highlight: hi.net, enter: now(0) }) : '');
    var NAMES = {
      resume: 'Résumé', asker: 'Interviewer', ev: s >= 2 ? 'Runs: synthetic or own' : 'Evidence: runs', post: '10 postings',
      gaps: gapsOn ? 'Gaps: tracing, cost, CI' : 'Gaps', plan: 'Four-week plan', net: s === 4 && at(2) ? 'Nothing sent' : 'Network'
    };
    if (s !== 0) delete NAMES.asker;
    if (s < 3) delete NAMES.gaps;
    if (s !== 4) delete NAMES.net;
    var TONE = { resume: (s === 0 && now(1)) || (s === 1 && now(3)) || (s === 2 && now(1)) ? 'danger' : null, gaps: gapsOn ? 'sand' : null,
      net: s === 4 && at(2) ? 'violet' : null };
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'How did you measure that?', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'A chart; no data set', 'danger');
      if (at(2)) over += note(b, 2, ROW[1], 'Portfolio: runs in a clean folder', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'Each line gets a run', 'mint');
      if (now(0)) go('qa', 'q', 'msg', { duration: 900 });
      if (now(3)) go('re', 'l', 'msg', { duration: 900 });
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'A statement names one run', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], 'From a reviewed project', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Its numbers appear in the line', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], '40%? No run prints 40', 'danger');
      if (now(0)) go('re', 'l', 'msg', { duration: 900 });
      if (now(3)) go('re', 'x', 'poison', { duration: 900 });
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'Fake users, local pages', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], '10 of 10 reads as real users', 'danger');
      if (at(2)) over += note(b, 2, ROW[4], 'Say synthetic: three words', 'mint');
      if (at(3)) over += note(b, 3, ROW[1], 'Own code: no label', 'mint');
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'Ten synthetic postings', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'Covered: a run shows the skill', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Every posting has a gap', 'sand');
      if (at(3)) over += note(b, 3, ROW[4], 'Tracing 6, cost 5, CI 4', 'sand');
      if (now(0)) go('ep', 'e', 'msg', { duration: 900 });
      if (now(3)) go('pg', 'g', 'msg', { duration: 900 });
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'One week per gap, one run each', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], 'Last week: rerun and update', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'No network code; sockets blocked', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], 'Where to apply: your decision', 'sand');
      if (now(0)) go('gp', 'p', 'msg', { duration: 900 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. A résumé links to evidence runs. The runs meet ten postings, the uncovered skills become gap counts, and the gaps become a four-week plan. The link from the plan to the network is cut.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['Can you prove the line?', ['Asked', 'No', 'Runs exist', 'Link them'][b], b === 1 ? 'bad' : b === 0 ? 'warn' : 'good'],
      ['Does the number match?', ['Checking', 'Reviewed', 'In the line', 'No: 40'][b], b === 3 ? 'bad' : 'good'],
      ['Is the data named?', ['Synthetic', 'Not yet', 'Yes', 'Own: no label'][b], b === 1 ? 'bad' : 'good'],
      ['What blocks the most?', ['Counting', 'Covered skills', 'All have gaps', 'Tracing: 6'][b], b === 2 ? 'warn' : 'good'],
      ['Does it send anything?', ['No', 'No', 'No: cut', 'You decide'][b], 'good']
    ][s];
    return [
      ['Is each line backed?', s === 0 ? 'Not yet' : 'By a run', s === 0 ? 'warn' : 'good'],
      ['What is the next step?', s < 3 ? 'Fix the résumé' : s === 3 ? 'Find the gaps' : 'Four weeks', 'good'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w14d8', title: 'Career workshop: link every résumé line to a run', level: 'Intermediate',
    legend: [['runs', '#efb041', 1], ['failure', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.0, "beats": [{"t": 0.5, "d": 4.952, "text": "An interviewer points at one line of your résumé and asks: how did you measure that?"}, {"t": 6.202, "d": 4.088, "text": "You remember a chart. You do not remember the data set."}, {"t": 11.04, "d": 5.321, "text": "In the portfolio workshop, each project learned to print its result lines in a clean folder."}, {"t": 17.111, "d": 3.59, "text": "Now each résumé line gets a link to one of those runs."}], "rule": ["warn", "The trap", "A number from memory has no run behind it."]}, {"dur": 20.603, "beats": [{"t": 0.5, "d": 2.973, "text": "Each statement names one run from the evidence file."}, {"t": 4.223, "d": 4.086, "text": "The run must come from a project that passed the clean-folder check."}, {"t": 9.059, "d": 3.231, "text": "Every number in the statement must appear in the run's result line."}, {"t": 13.04, "d": 6.262, "text": "Improved accuracy by 40 percent? No run prints 40. That line fails."}], "rule": ["next", "Rule", "No run, no number."]}, {"dur": 21.297, "beats": [{"t": 0.5, "d": 4.896, "text": "The course projects run on synthetic data: fake users and local pages."}, {"t": 6.146, "d": 3.022, "text": "A reader who sees ten of ten cases pictures real users."}, {"t": 9.918, "d": 5.152, "text": "So a statement about a synthetic run says synthetic. Three words buy trust."}, {"t": 15.82, "d": 4.177, "text": "The portfolio check runs your real code, so its line needs no label."}], "rule": ["next", "Rule", "Name the data, so the reader knows what is real."]}, {"dur": 21.343, "beats": [{"t": 0.5, "d": 3.704, "text": "Ten synthetic postings, each with the skills that it requires."}, {"t": 4.954, "d": 3.658, "text": "A required skill is covered when at least one run shows it."}, {"t": 9.362, "d": 4.452, "text": "Every posting has a gap. No row is empty, and no row is full."}, {"t": 14.564, "d": 5.479, "text": "Count each missing skill: tracing blocks six postings, cost five, CI four."}], "rule": ["insight", "Key idea", "Plan from the gaps that block the most postings."]}, {"dur": 20.445, "beats": [{"t": 0.5, "d": 3.982, "text": "One week for each gap, and each week ends with a new run."}, {"t": 5.232, "d": 3.183, "text": "The last week reruns the checks and updates the résumé."}, {"t": 9.164, "d": 5.107, "text": "The tool has no network code. A test blocks every socket while it runs."}, {"t": 15.022, "d": 4.123, "text": "It drafts and plans. Where you apply stays your decision."}], "rule": ["insight", "Key idea", "The tool drafts and plans; you decide where to apply."]}]} };
  window.LESSON_STAGE = keep;
})();
