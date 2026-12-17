/* w14d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d7 · Final mock: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even). Links are 4 cells long.
   The loop is a zigzag on the left: the clock -(U)-> you -(V)-> the interviewer, and you -(U)-> the scorecard -(V)-> the
   mock log. In step 3 the interviewer is a robot: an AI interviewer for prep.
   Step 4, on the right: simulated customers -(U)-> the support bot -(V)-> a person (the handoff). Fake data: 200
   simulated customers, 121 broken promises before the fix, 0 after it, 163 handoffs.
   All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    clock: G.stopwatch(-336, -28), you: G.person(-224, 28), boss: G.person(-112, -28), card: G.form(-112, 84), log: G.ledger(0, 28),
    sims: G.person(112, -28), bot: G.person(224, 28), staff: G.person(336, -28)
  };
  var STEPS = [
    { t: 'A loop on the clock', short: 'Score with evidence', sec: 0 },
    { t: 'Score with evidence', short: 'An AI interviewer', sec: 1 },
    { t: 'An AI interviewer', short: 'Agents in simulation', sec: 2 },
    { t: 'Agents in simulation', short: 'After the mock', sec: 3 },
    { t: 'After the mock', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  function right(items, on, from) { return list(250, -160, items, on, from); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  var BASE = [['clock', 'you'], ['you', 'boss'], ['you', 'card'], ['card', 'log']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = {}, dim = {};
    var H = function (ks) { ks.forEach(function (k) { hi[k] = true; }); };
    if (s === 0) { dim.log = true; H([['you', 'boss'], ['clock'], ['card']][b]); }
    if (s === 1) H([['card'], ['card'], ['card']][b]);
    if (s === 2) { dim.clock = true; H([['boss'], ['boss', 'log'], ['card']][b]); }
    if (s === 3) { dim.clock = dim.you = dim.boss = dim.card = dim.log = true; H([['sims'], ['bot'], ['staff']][b]); }
    if (s === 4) { dim.clock = dim.boss = true; H([['log'], ['log'], ['clock']][b]); if (b === 2) dim.clock = false; }
    var L = {};
    BASE.forEach(function (c) {
      var id = c[0] + c[1];
      L[id] = D.Connect(O[c[0]], O[c[1]], { id: id, variant: dim[c[0]] || dim[c[1]] ? 'dashed' : 'solid' });
    });
    if (s === 3) {
      L.sb = D.Connect(O.sims, O.bot, { id: 'sb' });
      L.bs = D.Connect(O.bot, O.staff, { id: 'bs', variant: b < 2 ? 'dashed' : 'solid' });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var ax = ['breakdown', 'evals', 'security', 'trade-offs'];
    var marks = [null, null, null, null];
    if (s === 0 && at(2) || s === 2 && at(2)) marks = ['ok', 'ok', 'ok', 'ok'];
    if (s === 1) marks = [[null, null, null, null], ['ok', 'bad', 'ok', null], ['ok', 'bad', 'ok', 'ok']][b];
    if (s === 4) marks = ['ok', 'bad', 'ok', 'ok'];
    var ents =
      D.Stopwatch({ x: O.clock.x, y: O.clock.y, value: s === 0 ? [.1, .55, .95][b] : s === 4 && b === 2 ? .05 : .95, highlight: hi.clock, dim: dim.clock }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'right', highlight: hi.you, dim: dim.you }) +
      D.Person({ x: O.boss.x, y: O.boss.y, role: s === 2 ? 'bot' : 'teacher', face: 'left', highlight: hi.boss, dim: dim.boss }) +
      D.Form({ x: O.card.x, y: O.card.y, rows: marks.map(function (m) { return { mark: m }; }), highlight: hi.card, dim: dim.card }) +
      D.Ledger({ x: O.log.x, y: O.log.y, rows: s === 4 ? [4, 8, 8][b] : s === 2 && at(1) ? 6 : 4, highlight: hi.log, dim: dim.log });
    if (s === 3) ents += D.Person({ x: O.sims.x, y: O.sims.y, role: 'customer', face: 'right', highlight: hi.sims }) +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      D.Person({ x: O.staff.x, y: O.staff.y, role: 'person', face: 'left', highlight: hi.staff, dim: b < 2 });

    var nm = function (k, text, tone) { return dim[k] ? '' : P({ x: O[k].x, y: G.under(O[k]), text: text, tone: tone || (hi[k] ? 'mint' : 'plain') }); };
    var over = nm('clock', 'the clock') + nm('you', 'you') + nm('boss', s === 2 ? 'AI interviewer' : 'interviewer') +
      nm('card', 'scorecard') + nm('log', 'mock log');
    if (s === 3) over += nm('sims', 'simulated customers') + nm('bot', 'support bot') + (b < 2 ? '' : nm('staff', 'a person'));

    var m = mover();
    if (s === 0) {
      over += right([['screen · 5 min', 'violet'], ['design · 45 min', 'violet'], ['coding · 30 min', 'violet'], ['story · 10 min', 'violet']], now(0));
      if (now(0)) m.go('youboss', 'a', 'mine');
      if (now(1)) m.go('clockyou', 'c', 'req');
      if (at(2)) over += right([['scores · 10 min, before any model answer', 'mint']], now(2), 4);
      if (now(2)) m.go('youcard', 's', 'mine');
    }
    if (s === 1) {
      over += right([['design: 7 axes', 'violet']], now(0));
      over += list(-250, -160, [[ax.join(' · '), 'sand']], now(0));
      if (at(1)) over += right([['1 to 4, and one line of evidence', 'violet'], ['evals 2: no offline metric named', 'danger']], now(1), 1);
      if (now(1)) m.go('youcard', 's', 'mine');
      if (at(2)) over += right([['score first, then read the answer', 'mint']], now(2), 3);
    }
    if (s === 2) {
      over += enterG(now(0), D.Say({ x: -40, y: -150, text: 'How do you validate the judge?', from: 'bot', tail: 'bl', max: 220 }));
      if (now(0)) m.go('youboss', 'q', 'req', { back: true });
      if (at(1)) over += right([['model scores: 6 axes, logged', 'violet']], now(1), 1);
      if (now(1)) m.go('cardlog', 'l', 'mine');
      if (at(2)) over += right([['a rough signal: check its evidence', 'danger']], now(2), 2);
    }
    if (s === 3) {
      if (now(0)) m.go('sb', 'r', 'req');
      if (at(1)) over += enterG(now(1), D.Say({ x: 250, y: -150, text: b === 1 ? 'Your refund is confirmed.' : 'A person will help with your refund.', from: 'bot', verdict: b === 1 ? 'wrong' : 'right', tail: 'bl', max: 260 }));
      if (at(1)) over += P({ x: O.bot.x - 40, y: O.bot.y + 100, text: b < 2 ? '121 broken promises' : '0 broken promises · 163 handoffs', tone: b < 2 ? 'danger' : 'mint' });
      if (now(2)) m.go('bs', 'h', 'back');
      if (at(2)) over += list(-250, -160, [['refund requests: HANDOFF', 'mint']], now(2));
    }
    if (s === 4) {
      over += right([['one mock: a noisy signal', 'sand']], now(0));
      if (at(1)) over += right([['lowest average: design · evals', 'danger']], now(1), 1);
      if (now(1)) m.go('cardlog', 'l', 'mine');
      if (at(2)) over += right([['practice evals · book the next mock', 'mint']], now(2), 2);
      if (now(2)) m.go('clockyou', 'n', 'req');
    }
    return { links: links, ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A mock interview loop on an isometric floor: a clock times you, you answer an interviewer, and your scores go on a scorecard and then into a mock log. In one step the interviewer is a robot, an AI interviewer for practice. In another, simulated customers test a support bot that must hand refund requests to a person.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var run = s === 0 ? [['Four rounds', 'good'], ['Each on its clock', 'good'], ['Then the scores', 'good']][b]
      : [null, ['Your scorecard', 'good'], ['An AI interviewer', 'good'], ['A simulation', 'good'], ['The report', 'good']][s];
    var ev = s === 0 ? ['None yet', 'warn'] : s === 1 ? [['Seven axes', 'warn'], ['One line per score', 'good'], ['Written first', 'good']][b]
      : s === 2 ? [['Your answers', 'good'], ['Model scores', 'warn'], ['Checked by you', 'good']][b]
      : s === 3 ? [['200 simulated chats', 'good'], ['121 broken promises', 'bad'], ['0 after the fix', 'good']][b]
      : [['One mock: noisy', 'warn'], ['An average per axis', 'good'], ['The weakest axis', 'good']][b];
    var nx = s < 4 ? ['After the loop', 'warn'] : [['Log the scores', 'good'], ['Find the weakest axis', 'good'], ['Book the next mock', 'good']][b];
    return [['What runs now?', run[0], run[1]], ['What is the evidence?', ev[0], ev[1]], ['What comes next?', nx[0], nx[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w14d7', title: 'Final mock', level: 'Intermediate',
    legend: [['a question', '#f3b47f'], ['your scores', '#b79ce6'], ['a handoff', '#9fd28f']],
    viewBox: [-434, -180, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.051, "beats": [{"t": 0.5, "d": 6.185, "text": "A full mock runs the real day in order: a screen, a design round, a coding round and your project story."}, {"t": 7.435, "d": 5.769, "text": "Each round has its clock: the screen 5 minutes, design 45, coding 30 and the story 10."}, {"t": 13.954, "d": 3.797, "text": "Then 10 minutes for the scores, before you look at any model answer."}], "rule": ["tip", "Tip", "Keep every round on its clock."]}, {"dur": 22.629, "beats": [{"t": 0.5, "d": 6.353, "text": "Score each round on real axes. A design round has seven axes, from the breakdown to the trade-offs."}, {"t": 7.603, "d": 7.035, "text": "Each axis gets a score from 1 to 4 and one line of evidence. A score without evidence is only a feeling."}, {"t": 15.389, "d": 5.941, "text": "Score before you read any model answer. Otherwise, you grade yourself against what you just read."}], "rule": ["warn", "Watch out", "Score before you read any model answer."]}, {"dur": 24.417, "beats": [{"t": 0.5, "d": 8.815, "text": "For prep, an AI interviewer can play the other side. It asks one follow-up at a time, aimed at what you left out."}, {"t": 10.065, "d": 5.979, "text": "When you type done, the AI scores six axes with evidence, and it logs them next to your own scores."}, {"t": 16.794, "d": 6.323, "text": "Treat its scores as a rough signal. A model judge can pass a vague answer, so check each score against its evidence."}], "rule": ["warn", "Watch out", "Check each model score against its evidence."]}, {"dur": 23.098, "beats": [{"t": 0.5, "d": 6.336, "text": "A fintech story for the deep dive: test the agent against simulated customers before real customers see it."}, {"t": 7.586, "d": 5.845, "text": "200 simulated customers find a bot that promises refunds, and the bot has no refund tool."}, {"t": 14.181, "d": 7.618, "text": "The fix sends those requests to a person. More handoffs cost money, and broken promises cost trust."}], "rule": ["insight", "Key idea", "Keep a working path to a person."]}, {"dur": 20.577, "beats": [{"t": 0.5, "d": 6.507, "text": "One interview is a noisy signal. Only about 20% of people performed consistently across interviews."}, {"t": 7.757, "d": 4.401, "text": "So log the scores of every mock, and find the axis with the lowest average."}, {"t": 12.907, "d": 6.37, "text": "Practice that axis for a week. Then book the next mock, with a prompt that you did not see yet."}], "rule": ["tip", "Tip", "Run one mock a week until your first offer."]}]} };
  window.LESSON_STAGE = keep;
})();
