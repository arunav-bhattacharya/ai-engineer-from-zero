/* w14d9 · Design case practice: five designs and one talk. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - A zigzag from left to right: the five cases (docs), the 20-minute timer (stopwatch, top), the design in five parts
     (form, centre), the score out of 10 (gauge, top) and the ten-minute talk (podium, right).
   - Two objects below the centre, a mirror pair: the earlier lessons (ledger, lower left) send their credits to the
     design, and a weak first draft (receipt, lower right) comes in for scoring in the last step.
   Each step is a run of beats (content/w14d9.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    cases: G.docs(-224, 0), timer: G.stopwatch(-112, -56), design: G.form(0, 0), score: G.gauge(112, -56), talk: G.podium(224, 0),
    earlier: G.ledger(-112, 56), weak: G.receipt(112, 56)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'Five small designs beat one big one', short: 'Five parts', sec: 0 },
    { t: 'Five parts in every design', short: 'Credit once', sec: 1 },
    { t: 'Two cases you already met', short: 'Three new cases', sec: 2 },
    { t: 'Three new cases: fact check, code review, workflow', short: 'Weak draft, talk', sec: 3 },
    { t: 'A weak design and a ten-minute talk', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var HI = [[['timer'], ['timer'], ['cases'], ['talk']], [['design'], ['design'], ['design'], ['score']],
      [['earlier'], ['earlier'], ['design'], ['earlier']], [['design'], ['design'], ['design'], ['design']], [['weak'], ['talk'], ['talk'], ['talk']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['ct'], ['ct'], ['ct', 'td'], ['sk']], [['td'], ['ds'], ['ds'], ['ds']], [['ed'], ['ed'], ['ed'], ['ed']],
      [['td'], ['td'], ['td'], ['ds']], [['wd'], ['sk'], ['sk'], ['sk']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var L = {
      ct: D.Connect(O.cases, O.timer, { id: 'ct', variant: hot.ct ? 'solid' : 'dashed' }),
      td: D.Connect(O.timer, O.design, { id: 'td', variant: hot.td ? 'solid' : 'dashed' }),
      ds: D.Connect(O.design, O.score, { id: 'ds', variant: hot.ds ? 'solid' : 'dashed' }),
      sk: D.Connect(O.score, O.talk, { id: 'sk', variant: hot.sk ? 'solid' : 'dashed' }),
      ed: D.Connect(O.earlier, O.design, { id: 'ed', variant: hot.ed ? 'solid' : 'dashed' }),
      wd: D.Connect(O.weak, O.design, { id: 'wd', variant: hot.wd ? 'solid' : 'dashed' })
    };
    if (s < 2) delete L.ed;
    if (s !== 4) delete L.wd;
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var weakNow = s === 4 && b === 0;
    var mark = function (i) {
      if (weakNow) return [null, 'bad', null, 'bad'][i] || (i === 0 ? 'bad' : null);
      if (s === 1) return b === 0 ? null : 'ok';
      if (s >= 2) return 'ok';
      return null;
    };
    var rows = ['assume', 'flow', 'tests', 'fail, cost'].map(function (n, i) { return { label: n, mark: mark(i) }; });
    var gaugeV = weakNow ? 0.2 : s === 0 ? 0.1 : s === 1 ? [0.3, 0.5, 0.75, 0.8][b] : 1;
    var ents =
      D.Docs({ x: O.cases.x, y: O.cases.y, highlight: hi.cases }) +
      D.Stopwatch({ x: O.timer.x, y: O.timer.y, value: s === 0 ? [0.05, 0.6, 0.3, 0.3][b] : 0.25, highlight: hi.timer }) +
      D.Gauge({ x: O.score.x, y: O.score.y, value: gaugeV, highlight: hi.score, dim: s === 0 }) +
      D.Form({ x: O.design.x, y: O.design.y, title: 'design', rows: rows, highlight: hi.design }) +
      (s >= 2 ? D.Ledger({ x: O.earlier.x, y: O.earlier.y, rows: 5, highlight: hi.earlier, enter: s === 2 && now(0) }) : '') +
      (s === 4 ? D.Receipt({ x: O.weak.x, y: O.weak.y, lines: 3, total: 'draft', highlight: hi.weak, enter: now(0) }) : '') +
      D.Podium({ x: O.talk.x, y: O.talk.y, highlight: hi.talk, dim: s > 0 && s < 4 });
    var NAMES = {
      cases: '5 cases', timer: '20 minutes each', design: 'Five parts', score: weakNow ? 'Weak: 2 of 10' : s >= 1 ? 'Pass: 7 of 10, no 0' : 'Score',
      talk: 'Talk: 10 minutes', earlier: s === 2 && at(3) ? 'Credits: 110 to 70 min' : 'Earlier lessons', weak: 'First draft'
    };
    if (s < 2) delete NAMES.earlier;
    if (s !== 4) delete NAMES.weak;
    var TONE = { score: weakNow ? 'danger' : null, earlier: s === 2 && at(3) ? 'mint' : null, timer: s === 0 && now(1) ? 'danger' : null };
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
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. Five cases pass a 20-minute timer into a design in five parts. A gauge scores it out of 10, and the best design goes to a ten-minute talk. Earlier lessons send credits to the design, and a weak first draft comes in for scoring.' };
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
      ['Is the draft ready?', ['No: 2 of 10', 'Talk next', 'Three parts', 'Numbers said'][b], b === 0 ? 'bad' : 'good']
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
