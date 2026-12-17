/* w14d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d9 · Design case practice: five designs and one talk. All seven steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - A zigzag from left to right: the five cases (docs), the 20-minute timer (stopwatch, top), the design in five parts
     (form, centre), the score out of 10 (gauge, top) and the ten-minute talk (podium, right).
   - Two objects below the centre, a mirror pair: the earlier lessons (ledger, lower left) send their credits to the
     design, and a weak first draft (receipt, lower right) comes in for scoring in the last step.
   - The last two steps are the two extra cases. The lower pair changes: a vector database and a filter for the search
     case, a researcher and an agent for the paper case. The last beat goes back to the timer of the first step.
   Each step is a run of beats (content/w14d9.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    cases: G.docs(-224, 0), timer: G.stopwatch(-112, -56), design: G.form(0, 0), score: G.gauge(112, -56), talk: G.podium(224, 0),
    earlier: G.ledger(-112, 56), weak: G.receipt(112, 56),
    db: G.vdb(-112, 56), filter: G.gate(112, 56), boss: G.person(-112, 56), agent: G.person(112, 56)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'Five small designs beat one big one', short: 'Five parts', sec: 0 },
    { t: 'Five parts in every design', short: 'Credit once', sec: 1 },
    { t: 'Two cases you already met', short: 'Three new cases', sec: 2 },
    { t: 'Three new cases: fact check, code review, workflow', short: 'Weak draft, talk', sec: 3 },
    { t: 'A weak design and a ten-minute talk', short: 'Extra: big search', sec: 4 },
    { t: 'The size of the vectors decides the design', short: 'Extra: paper to code', sec: 5 },
    { t: 'The checks come first, and the agent cannot change them', short: '', sec: 6 }
  ];
  var NB = [4, 4, 4, 4, 4, 5, 5];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var HI = [[['timer'], ['timer'], ['cases'], ['talk']], [['design'], ['design'], ['design'], ['score']],
      [['earlier'], ['earlier'], ['design'], ['earlier']], [['design'], ['design'], ['design'], ['design']], [['weak'], ['talk'], ['talk'], ['talk']],
      [['timer'], ['db'], ['db'], ['filter'], ['filter']], [['cases'], ['agent'], ['boss'], ['design'], ['timer']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['ct'], ['ct'], ['ct', 'td'], ['sk']], [['td'], ['ds'], ['ds'], ['ds']], [['ed'], ['ed'], ['ed'], ['ed']],
      [['td'], ['td'], ['td'], ['ds']], [['wd'], ['sk'], ['sk'], ['sk']],
      [['ct'], ['ed'], ['ed'], ['wd'], ['ed', 'wd']], [['ct', 'td'], ['wd'], ['ed'], ['wd'], ['ds']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var L = {
      ct: D.Connect(O.cases, O.timer, { id: 'ct', variant: hot.ct ? 'solid' : 'dashed' }),
      td: D.Connect(O.timer, O.design, { id: 'td', variant: hot.td ? 'solid' : 'dashed' }),
      ds: D.Connect(O.design, O.score, { id: 'ds', variant: hot.ds ? 'solid' : 'dashed' }),
      sk: D.Connect(O.score, O.talk, { id: 'sk', variant: hot.sk ? 'solid' : 'dashed' }),
      ed: D.Connect(s === 5 ? O.db : s === 6 ? O.boss : O.earlier, O.design, { id: 'ed', variant: hot.ed ? 'solid' : 'dashed' }),
      wd: D.Connect(s === 5 ? O.filter : s === 6 ? O.agent : O.weak, O.design, { id: 'wd', variant: hot.wd ? 'solid' : 'dashed' })
    };
    if (s < 2) delete L.ed;
    if (s < 4) delete L.wd;
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var weakNow = s === 4 && b === 0;
    var mark = function (i) {
      if (weakNow) return [null, 'bad', null, 'bad'][i] || (i === 0 ? 'bad' : null);
      if (s === 1) return b === 0 ? null : 'ok';
      if (s === 5) return [at(1), at(4), false, at(3)][i] ? 'ok' : null;
      if (s === 6) return [at(0), at(3), at(2), at(3)][i] ? 'ok' : null;
      if (s >= 2) return 'ok';
      return null;
    };
    var rows = ['assume', 'flow', 'tests', 'fail, cost'].map(function (n, i) { return { label: n, mark: mark(i) }; });
    var gaugeV = weakNow ? 0.2 : s === 0 ? 0.1 : s === 1 ? [0.3, 0.5, 0.75, 0.8][b] : s >= 5 ? (at(4) ? 1 : 0.3) : 1;
    var ents =
      D.Docs({ x: O.cases.x, y: O.cases.y, highlight: hi.cases }) +
      D.Stopwatch({ x: O.timer.x, y: O.timer.y, value: s === 0 ? [0.05, 0.6, 0.3, 0.3][b] : s >= 5 ? [0.05, 0.2, 0.4, 0.6, 0.8][b] : 0.25, highlight: hi.timer }) +
      D.Gauge({ x: O.score.x, y: O.score.y, value: gaugeV, highlight: hi.score, dim: s === 0 }) +
      D.Form({ x: O.design.x, y: O.design.y, title: 'design', rows: rows, highlight: hi.design }) +
      (s === 5 ? D.VectorDB({ x: O.db.x, y: O.db.y, highlight: hi.db, enter: now(0) }) + D.Gate({ x: O.filter.x, y: O.filter.y, state: at(4) ? 'open' : 'closed', highlight: hi.filter, enter: now(0) }) : '') +
      (s === 6 ? D.Person({ x: O.boss.x, y: O.boss.y, role: 'teacher', face: 'right', highlight: hi.boss, enter: now(0) }) + D.Person({ x: O.agent.x, y: O.agent.y, role: 'bot', face: 'left', hold: 'laptop', highlight: hi.agent, enter: now(0) }) : '') +
      (s >= 2 && s < 5 ? D.Ledger({ x: O.earlier.x, y: O.earlier.y, rows: 5, highlight: hi.earlier, enter: s === 2 && now(0) }) : '') +
      (s === 4 ? D.Receipt({ x: O.weak.x, y: O.weak.y, lines: 3, total: 'draft', highlight: hi.weak, enter: now(0) }) : '') +
      D.Podium({ x: O.talk.x, y: O.talk.y, highlight: hi.talk, dim: s > 0 && s !== 4 });
    var NAMES = {
      cases: '5 cases', timer: '20 minutes each', design: 'Five parts', score: weakNow ? 'Weak: 2 of 10' : s >= 1 ? 'Pass: 7 of 10, no 0' : 'Score',
      talk: 'Talk: 10 minutes', earlier: s === 2 && at(3) ? 'Credits: 110 to 70 min' : 'Earlier lessons', weak: 'First draft'
    };
    if (s < 2 || s > 4) delete NAMES.earlier;
    if (s === 5) { NAMES.cases = 'Extra: big search'; NAMES.db = at(1) ? '30 million vectors' : 'Vector database'; NAMES.filter = 'Filter by group'; }
    if (s === 6) { NAMES.cases = 'Extra: paper to code'; NAMES.boss = 'Researcher'; NAMES.agent = 'Agent'; }
    if (s !== 4) delete NAMES.weak;
    var TONE = { score: weakNow ? 'danger' : null, earlier: s === 2 && at(3) ? 'mint' : null, timer: s === 0 && now(1) ? 'danger' : null, filter: s === 5 && now(3) ? 'danger' : null, agent: s === 6 && now(1) ? 'danger' : null };
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'A prompt and a 20-minute timer', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Boxes first; no test at the end', 'danger');
      if (at(2)) over += note(b, 2, ROW[1], 'Five cases, 20 minutes each', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'Plus a talk: 110 minutes', 'sand');
      if (now(0)) go('ct', 'c', 'msg', { duration: 900 });
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'Assumptions, flow, tests', 'mint');
      if (at(0)) over += note(b, 0, ROW[1], 'Failures and cost', 'mint');
      if (at(1)) over += note(b, 1, ROW[3], '1 point: the general signal', 'violet');
      if (at(2)) over += note(b, 2, ROW[4], '2 points: the point of the case', 'violet');
      if (at(3)) over += note(b, 3, ROW[5], 'Pass at 7 of 10, no part at 0', 'sand');
      if (now(1)) go('ds', 'p', 'msg', { duration: 900 });
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'Incident, docs bot: met earlier', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'A passed design counts once', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Scored again before credit', 'sand');
      if (at(3)) over += note(b, 3, ROW[4], 'Both credits: 70 minutes', 'mint');
      if (now(1)) go('ed', 'e', 'msg', { duration: 900 });
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'Fact check: unresolved, not guessed', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], 'Code review: a human approves', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Workflow: code checks the totals', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'Model: language; code: exact', 'sand');
      if (now(3)) go('ds', 'p', 'msg', { duration: 900 });
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'No assumptions, tests or cost', 'danger');
      if (at(1)) over += note(b, 1, ROW[3], 'Three timed parts, 10 min', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'Numbers, flow, tests and cost', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'Say every number out loud', 'sand');
      if (now(0)) go('wd', 'w', 'poison', { duration: 900 });
      if (now(1)) go('sk', 't', 'msg', { duration: 900 });
    }
    if (s === 5) {
      over += note(b, 0, ROW[0], '10 million documents', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], '3 chunks each: 30 million', 'mint');
      if (at(2)) over += note(b, 2, ROW[2], '1 bit: about 30 times smaller', 'sand');
      if (at(3)) over += note(b, 3, ROW[3], 'Filter last: an empty page', 'danger');
      if (at(4)) over += note(b, 4, ROW[4], 'Filter first, in the database', 'mint');
      if (now(0)) go('ct', 'c', 'msg', { duration: 900 });
      if (now(1)) go('ed', 'v', 'msg', { delay: 1800, duration: 900 });
      if (now(4)) go('wd', 'f', 'msg', { duration: 900 });
    }
    if (s === 6) {
      over += note(b, 0, ROW[0], 'From a paper to the same result', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Own checks: each run looks good', 'danger');
      if (at(2)) over += note(b, 2, ROW[1], 'Checks first, then locked', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'Small run, then the full run', 'mint');
      if (at(4)) over += note(b, 4, ROW[5], 'What do you write first?', 'sand');
      if (now(0)) { go('ct', 'c', 'msg', { duration: 900 }); go('td', 'd', 'msg', { delay: 900, duration: 900 }); }
      if (now(1)) go('wd', 'w', 'poison', { duration: 900 });
      if (now(2)) go('ed', 'a', 'msg', { delay: 900, duration: 900 });
      if (now(3)) go('wd', 'w', 'msg', { duration: 900 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. Five cases pass a 20-minute timer into a design in five parts. A gauge scores it out of 10, and the best design goes to a ten-minute talk. Earlier lessons send credits to the design, and a weak first draft comes in for scoring. Two extra cases follow: a big search with a filter, and an agent with checks that a researcher approves.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['Is there a plan?', ['A timer', 'No', 'Five cases', '110 minutes'][b], b === 1 ? 'bad' : 'good'],
      ['Does it pass?', ['Five parts', '1 per signal', '2 per point', '7 and no 0'][b], 'good'],
      ['Is it credited?', ['Two cases', 'Once', 'If it passes', '70 minutes'][b], 'good'],
      ['Who does what?', ['Code checks', 'A human approves', 'Code totals', 'Model: language'][b], 'good'],
      ['Is the draft ready?', ['No: 2 of 10', 'Talk next', 'Three parts', 'Numbers said'][b], b === 0 ? 'bad' : 'good'],
      ['What decides it?', ['10 million docs', '30 million vectors', '1 bit, less detail', 'An empty page', 'Filter first'][b], b === 3 ? 'bad' : 'good'],
      ['Who owns the checks?', ['Nobody yet', 'The agent', 'A researcher', 'Code compares', 'Not the agent'][b], ['warn', 'bad', 'good', 'good', 'good'][b]]
    ][s];
    return [
      ['How long is a case?', '20 minutes', 'good'],
      ['What is the shape?', s === 0 ? 'Not fixed' : 'Five parts', s === 0 ? 'warn' : 'good'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w14d9', title: 'Design case practice: five designs and one talk', level: 'Intermediate',
    legend: [['designs', '#efb041', 1], ['failure', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.862, "beats": [{"t": 0.5, "d": 3.363, "text": "An interviewer reads a prompt and starts a 20-minute timer."}, {"t": 4.613, "d": 5.216, "text": "The first five minutes go to boxes and arrows. The timer ends before a single test."}, {"t": 10.579, "d": 3.915, "text": "So this lesson practises five short cases, 20 minutes each."}, {"t": 15.244, "d": 5.319, "text": "A ten-minute talk closes it: 110 minutes in all, split over a few sittings."}], "rule": ["warn", "The trap", "Boxes and arrows use up the timer before tests and cost."]}, {"dur": 23.323, "beats": [{"t": 0.5, "d": 5.755, "text": "Every design has the same five parts: assumptions, flow, tests, failures and cost."}, {"t": 7.005, "d": 6.441, "text": "Each part scores 0, 1 or 2. One point for the general signal, such as a number."}, {"t": 14.196, "d": 3.593, "text": "Two points when the part also makes the point that this case needs."}, {"t": 18.539, "d": 3.484, "text": "A design passes at 7 of 10, with no part at 0."}], "rule": ["next", "Rule", "Same five parts, same order, every time."]}, {"dur": 19.728, "beats": [{"t": 0.5, "d": 4.673, "text": "Two cases come in earlier lessons: the incident, and the docs bot."}, {"t": 5.923, "d": 2.339, "text": "A design that passed there counts once here."}, {"t": 9.012, "d": 4.902, "text": "The checker scores it again first. A finished lesson alone gives no credit."}, {"t": 14.665, "d": 3.763, "text": "With both credits, the practice drops from 110 minutes to 70."}], "rule": ["next", "Rule", "A credit needs a design that passes, not only a finished lesson."]}, {"dur": 21.262, "beats": [{"t": 0.5, "d": 5.181, "text": "Fact check: check each fee claim against the table, and say unresolved when no row supports it."}, {"t": 6.431, "d": 3.768, "text": "Code review: run the tests first, and a human approves each comment."}, {"t": 10.95, "d": 4.453, "text": "Workflow: code checks the totals, and a crash resumes at the last finished step."}, {"t": 16.152, "d": 3.81, "text": "In all three, the model does the language and code does the exact part."}], "rule": ["insight", "Key idea", "Say first which part the model does and which part code does."]}, {"dur": 22.677, "beats": [{"t": 0.5, "d": 5.364, "text": "A typical first attempt scores 2 of 10: no assumptions, no tests, no cost."}, {"t": 6.614, "d": 3.281, "text": "The talk has three timed parts, and ten minutes at most."}, {"t": 10.645, "d": 4.769, "text": "Problem and numbers, then flow and the main failure, then tests and cost."}, {"t": 16.164, "d": 5.213, "text": "Say every number out loud. A design without a number sounds like an opinion."}], "rule": ["insight", "Key idea", "A design without a number sounds like an opinion."]}, {"dur": 33.688, "beats": [{"t": 0.5, "d": 5.769, "text": "The interviewer starts the timer again. The case: one search box over 10 million documents."}, {"t": 6.519, "d": 5.0, "text": "Calculate before you draw. Three chunks for each document make 30 million vectors."}, {"t": 11.769, "d": 6.923, "text": "Keep one bit for each number, and the vectors are about 30 times smaller. They also lose detail."}, {"t": 18.942, "d": 9.231, "text": "The usual error is a filter after the search. The 10 best results can all be secret, and the user gets an empty page."}, {"t": 28.423, "d": 4.615, "text": "So the database filters first. The next case has a different trap."}], "silent": true, "rule": ["next", "Rule", "Calculate the size before you draw a box."]}, {"dur": 34.842, "beats": [{"t": 0.5, "d": 6.923, "text": "The last case is hard: an agent reads a paper, and writes code that gets the same result."}, {"t": 7.673, "d": 6.154, "text": "If the agent chooses its own checks at the end, each run looks like a success."}, {"t": 14.077, "d": 5.769, "text": "So the checks come first. A researcher approves them, and the agent cannot change them."}, {"t": 20.096, "d": 5.769, "text": "A small run comes before the full run. Code compares the numbers with the paper."}, {"t": 26.115, "d": 8.077, "text": "The timer stops, and the design has its numbers and its tests. What do you write first in your own design?"}], "silent": true, "rule": ["insight", "Key idea", "\"Not reproduced\" is also a result."]}]} };
  window.LESSON_STAGE = keep;
})();
