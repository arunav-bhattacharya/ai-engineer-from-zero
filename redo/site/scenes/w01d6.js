/* w01d6 · Evals in one picture: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The hub has the shape of w01d2: Customer -(-V, 10 cells)-> FAQ bot. The test set feeds the bot along U (10 cells),
   and the bot feeds the grader along U (10 cells). The grader is a Gate: open for a pass, closed for a fail.
   From the grader, the payments DB or the LLM judge sits on its V line (10 cells), and the human reviewer on its -V line (8 cells).
   Notes and scores are pills: a column at the bottom left, and one at the top right in the steps with no right-hand object.
   Each step is a run of beats (content/w01d6.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    cust: G.person(56, -84), app: G.app(-84, -14), cases: G.docs(-224, -84),
    gate: G.gate(56, 56), right: G.model(196, -14), db: { x: 196, y: -14, a: 34, t: 30 }, human: G.person(-56, 112)
  };
  var CUST_SAY = { x: 188, y: -162 }, BOT_SAY = { x: 206, y: -114 }, BOT_SAY2 = { x: 206, y: -62 };
  var LX = -300, LY = [36, 66, 96, 126, 156], RX = 262, RY = [-40, -10, 20, 50];
  var STEPS = [
    { t: 'One passing run proves little', short: 'Five parts', sec: 0 },
    { t: 'An eval has five parts', short: 'The outcome', sec: 1 },
    { t: 'Grade the outcome, the real end state', short: 'Three graders', sec: 1 },
    { t: 'Use the cheapest grader that works', short: 'Two counts', sec: 2 },
    { t: 'pass@k goes up, and pass^k goes down', short: 'Read first', sec: 2 },
    { t: 'Read the outputs before you measure', short: '', sec: 3 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var SHOW = [['cust', 'app'], ['cases', 'app', 'gate'], ['cust', 'app', 'gate', 'db'], ['app', 'gate', 'right', 'human'], ['cases', 'app', 'gate'], ['you', 'cases', 'app']];
  var HI = [[['cust'], ['app'], ['app'], []], [['cases'], ['app'], ['gate'], ['gate']], [['app'], ['app'], ['gate', 'db'], ['gate']],
    [['gate'], ['right'], ['human'], ['right']], [['gate'], ['gate'], ['gate'], []], [['you'], ['cases'], ['you'], ['cases']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    if (s === 3) { if (!at(1)) show.right = false; if (!at(2)) show.human = false; }
    var L = {};
    if (show.cust || show.you) L.ca = D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: 'dashed' });
    if (show.cases) L.da = D.Connect(O.cases, O.app, { id: 'da' });
    if (show.gate) L.ag = D.Connect(O.app, O.gate, { id: 'ag', busy: (s === 1 && b === 1) || (s === 4 && b === 0) });
    if (show.db) L.gd = D.Connect(O.gate, O.db, { id: 'gd', variant: at(2) ? 'solid' : 'off' });
    if (show.right) L.gr = D.Connect(O.gate, O.right, { id: 'gr', heads: 'both' });
    if (show.human) L.gh = D.Connect(O.gate, O.human, { id: 'gh', heads: 'both' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var pass = (s === 1 && at(2)) || (s === 2 && at(3)) || s === 3 || (s === 4 && b === 1);
    var ents = (show.cases ? D.Docs({ x: O.cases.x, y: O.cases.y, count: s === 5 ? 5 : 20, highlight: hi.cases }) : '') +
      (show.db ? D.Cylinder({ x: O.db.x, y: O.db.y, rx: 34, h: 30, highlight: hi.db }) : '') +
      (show.right ? D.Model({ x: O.right.x, y: O.right.y, mat: 'purple', highlight: hi.right, glow: hi.right }) : '') +
      (show.gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: pass ? 'open' : 'closed', highlight: hi.gate }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (show.human ? D.Person({ x: O.human.x, y: O.human.y, role: 'engineer', face: 'right', highlight: hi.human }) : '') +
      (show.cust ? D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust }) : '') +
      (show.you ? D.Person({ x: O.cust.x, y: O.cust.y, role: 'engineer', face: 'left', highlight: hi.you }) : '');
    var names = {
      cust: 'Customer', you: 'You', app: s === 2 ? 'Payment agent' : 'FAQ bot', cases: s === 5 ? 'Last week: 5 replies' : 'Test set: cases.jsonl',
      gate: s === 3 ? 'Code check' : 'Grader', db: 'Payments DB', right: 'LLM judge', human: 'Human review'
    };
    var over = Object.keys(names).map(function (k) {
      if (!show[k]) return '';
      var o = O[k === 'you' ? 'cust' : k]; return P({ x: o.x, y: G.under(o), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k, who) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 300, enter: now(k), who: who }); };
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var left = function (i, text, tone, k) { return note(LX, LY[i], text, tone, k); };
    var right = function (i, text, tone, k) { return note(RX, RY[i], text, tone, k); };
    if (s === 0) {
      over += say(CUST_SAY, 'What is the late fee?', 'ask', 0);
      over += say(BOT_SAY, 'The late fee is $25.', 'good', 1) + (at(1) ? say(BOT_SAY2, 'You will pay $25 if you are late.', 'good', 1) : '');
      if (at(2)) over += left(0, 'assertEquals on the full reply', 'ink', 2) + left(1, 'run 1: pass', 'mint', 2) + left(2, 'run 2: fail', 'danger', 2);
      if (at(3)) over += left(3, 'many cases, several runs of each', 'violet', 3);
      if (now(0)) { go('ca', 'q', 'req', { duration: 1000 }); go('ca', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(1)) { go('ca', 'q', 'req', { duration: 900 }); go('ca', 'a', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 1) {
      over += note(-224, -142, 'task: What is the late fee?', 'sand', 0);
      if (at(1)) over += left(0, 'trial 1 · trial 2 · trial 3', 'violet', 1);
      if (at(2)) over += note(186, 92, 'grader: does the reply have "25"?', 'mint', 2);
      if (at(3)) over += left(1, 'transcript: the full record of a trial', 'sand', 3) + left(2, 'score: 18 of 20 cases, up from 15', 'mint', 3);
      if (now(0)) go('da', 't', 'write');
      if (now(1)) { go('ag', 'r1', 'msg', { duration: 900 }); go('ag', 'r2', 'msg', { duration: 900, delay: 450 }); go('ag', 'r3', 'msg', { duration: 900, delay: 900 }); }
    }
    if (s === 2) {
      over += say(CUST_SAY, 'Pay my bill on the 15th.', 'ask', -1);
      over += say(BOT_SAY, 'Your payment is scheduled for the 15th.', at(3) ? 'good' : 'bot', 0);
      if (at(1)) over += left(0, 'a claim: it passes nothing yet', 'sand', 1);
      if (at(2)) over += left(1, 'the outcome: the real end state', 'violet', 2);
      if (at(3)) over += left(2, 'a payment for the 15th: found → pass', 'mint', 3);
      if (now(0)) { go('ca', 'a', 'back', { back: true }); }
      if (now(1)) go('ag', 'c', 'msg');
      if (now(2)) go('gd', 'q', 'req', { back: false });
      if (now(3)) go('gd', 'r', 'back', { back: true });
    }
    if (s === 3) {
      over += left(0, 'code: mentions 25 dollars? valid JSON?', 'mint', 0);
      if (at(1)) over += note(RX, -150, 'LLM judge: a second model', 'violet', 1) + note(RX, -120, 'rubric: tone, completeness', 'violet', 1);
      if (at(2)) over += left(1, 'human review: slow, finds new failures', 'sand', 2);
      if (at(3)) over += left(2, 'check the judge: 100 to 200 of your labels', 'ink', 3);
      if (now(0)) go('ag', 'o', 'msg');
      if (now(1)) go('gr', 'j', 'msg', { duration: 1100 });
      if (now(2)) go('gh', 'h', 'msg', { duration: 1100 });
      if (now(3)) { go('gh', 'l', 'write', { duration: 1100, back: true }); go('gr', 'l2', 'write', { duration: 1100, delay: 1100 }); }
    }
    if (s === 4) {
      over += right(0, 'trial 1: pass', 'mint', 0) + right(1, 'trial 2: pass', 'mint', 0) + right(2, 'trial 3: fail', 'danger', 0);
      if (at(1)) over += left(0, 'pass@3: at least one passed → pass', 'mint', 1);
      if (at(2)) over += left(1, 'pass^3: all three passed? no → fail', 'danger', 2);
      if (at(3)) over += left(2, '75% per trial: pass@3 about 98%', 'violet', 3) + left(3, '75% per trial: pass^3 about 42%', 'violet', 3);
      if (now(0)) { go('ag', 'r1', 'msg', { duration: 900 }); go('ag', 'r2', 'msg', { duration: 900, delay: 450 }); go('ag', 'r3', 'msg', { duration: 900, delay: 900 }); }
    }
    if (s === 5) {
      var grp = at(1);
      var notes = [['1 · late fee: 35 dollars', 'num'], ['2 · cutoff: 6 pm', 'num'], ['3 · fine', ''], ['4 · the wrong document', 'doc'], ['5 · late fee: 35 dollars', 'num']];
      notes.forEach(function (n, i) { over += left(i, n[0], grp ? (n[1] === 'num' ? 'danger' : n[1] === 'doc' ? 'sand' : 'plain') : 'plain', 0); });
      if (at(1)) over += right(0, 'wrong number: 3 replies', 'danger', 1) + right(1, 'wrong document: 1 reply', 'sand', 1);
      if (at(2)) over += right(2, 'fix first: the wrong number', 'mint', 2);
      if (at(3)) over += note(-224, -142, '{"must_contain": "25"}', 'mint', 3);
      if (now(0)) go('ca', 'n', 'msg', { back: true });
      if (now(3)) go('da', 't', 'write', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An eval on an isometric floor. A test set feeds the FAQ bot of a made-up company, and a grader gate checks each output. In later steps, the grader checks a payments database, an LLM judge and a human reviewer join, and pills count trials and failure notes.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var runs = s === 0 ? (b < 3 ? ['1 question, 2 runs', 'warn'] : ['Many cases, several runs', 'good']) : s === 1 ? (b < 1 ? ['1 task', 'warn'] : ['3 trials per task', 'good'])
      : s === 2 ? ['1 agent trial', 'good'] : s === 3 ? ['The same outputs', 'good'] : s === 4 ? ['3 trials of 1 case', 'good'] : ['5 real replies', 'good'];
    var grade = s === 0 ? (b < 2 ? ['By eye', 'warn'] : b < 3 ? ['An exact assert', 'bad'] : ['A grader', 'good']) : s === 1 ? (b < 2 ? ['Not yet', 'warn'] : ['Code: has "25"', 'good'])
      : s === 2 ? (b < 2 ? ['The claim', 'bad'] : ['The database', 'good']) : s === 3 ? [['Code first', 'good'], ['Code, then a judge', 'good'], ['Code, judge, people', 'good'], ['A judge, checked by you', 'good']][b]
      : s === 4 ? ['Pass or fail per trial', 'good'] : (b < 3 ? ['Notes first, no scores', 'warn'] : ['A test per failure type', 'good']);
    var score = s === 0 ? (b < 2 ? ['A gut feeling', 'warn'] : b < 3 ? ['One right reply fails', 'bad'] : ['Not yet', 'warn']) : s === 1 ? (b < 3 ? ['Not yet', 'warn'] : ['18 of 20, up from 15', 'good'])
      : s === 2 ? (b < 3 ? ['Not yet', 'warn'] : ['Pass: the payment exists', 'good']) : s === 3 ? ['Plain pass or fail', 'good']
      : s === 4 ? [['2 of 3 trials', 'warn'], ['pass@3: pass', 'good'], ['pass^3: fail', 'bad'], ['About 98% vs 42%', 'warn']][b]
      : (b < 2 ? ['Not yet', 'warn'] : ['Fix the biggest type', 'good']);
    return [['What runs?', runs[0], runs[1]], ['How is it graded?', grade[0], grade[1]], ['What does the score say?', score[0], score[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w01d6', title: 'Evals in one picture', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['output', '#efb041', 1], ['task', '#5d5466', 1]],
    viewBox: [-478, -190, 880, 392],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
