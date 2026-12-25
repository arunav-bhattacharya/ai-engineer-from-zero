/* w08d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d5 · Agent patterns: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w08d5.tour.json). Your code is the hub: Nina -(-V)-> Your code; the place `in` (the model, a form or the plan) -(-U)-> Your code
   -(-U)-> the place `near` -(-U)-> `far`, and `near` -(-V)-> `low`. Each step fills these places with the parts of one pattern. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, the note of `in` at its left side,
  // and on the phone the note of `near` above it.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], app: [34, 0], nina: [146, -56], in: [146, 56], near: [-64, -49], far: [-176, -105], low: [-176, 7],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], app: [0, 29], nina: [-126, 92], in: [126, 92], near: [0, -83], far: [-112, -139], low: [112, -139],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var STEPS = ['One prompt, four jobs', 'Your code fixes the shape', 'A lead splits the task', 'Write, grade, try again', 'Check the plan first', 'Count the failures']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 4, 3, 4, 3, 3];
  // name and kind of the object at each place, in each step
  var OBJ = [
    { far: ['One big prompt', 'form'], in: ['The model', 'model'] },
    { near: ['Router', 'model'], far: ['Billing prompt', 'model'], low: ['Payments prompt', 'model'], in: ['Three checks', 'form'] },
    { near: ['Lead model', 'model'], far: ['Worker: cost', 'model'], low: ['Worker: speed', 'model'], in: ['Answer', 'form'] },
    { near: ['Writer', 'model'], far: ['Code check', 'gate'], low: ['Judge', 'scales'], in: ['Facts', 'form'] },
    { near: ['Plan check', 'gate'], far: ['Planner', 'model'], low: ['Tools', 'tool'], in: ['The plan', 'form'] },
    { near: ['Plan check', 'gate'], far: ['Planner', 'model'], low: ['Payments', 'vdb'], in: ['Score', 'form'] }
  ];
  var HOT = [[['na'], ['af', 'ai'], ['ai', 'na']], [['an'], ['nf'], ['ai'], ['ai']], [['na'], ['an'], ['nf', 'nl', 'an']],
    [['ai', 'an'], ['nf'], ['nl'], ['an', 'na']], [['nf'], ['an', 'ai'], ['nf']], [['nf'], ['nl'], ['ai']]];
  var HI = [[['nina'], ['far'], ['far']], [['near'], ['far'], ['in'], ['in']], [['nina'], ['near'], ['far', 'low']],
    [['near'], ['far'], ['low'], ['near']], [['far'], ['near'], ['far']], [['far'], ['low'], ['in']]];
  var r = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], N = OBJ[s], O = {}, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var pos = function (k) { return s === 0 && k === 'far' ? (phone ? [0, -111] : [-190, -112]) : F[k]; };
    O.app = G.app(F.app[0], F.app[1]); O.nina = G.person(F.nina[0], F.nina[1]);
    Object.keys(N).forEach(function (k) { var p = pos(k); O[k] = G[N[k][1]](p[0], p[1]); });
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed', prefer: phone && (s === 1 || s === 2 || s === 4) ? 'V' : 'U' }).svg : ''; };
    var links = link('na', 'nina', 'app') + (s === 3 ? link('ai', 'in', 'app', 'end') : link('ai', 'app', 'in', s === 0 ? 'both' : 'end')) + (s === 0 ? link('af', 'far', 'app', 'end') : '') +
      link('an', 'app', 'near') + (s > 3 ? link('nf', 'far', 'near') : link('nf', 'near', 'far')) + link('nl', 'near', 'low', s === 4 ? 'end' : 'both');
    var rows = { 0: ['label', 'look up', 'write', 'check'].map(function (x) { return r(x); }),
      1: [r('polite?', at(3) ? 'ok' : null), r('promise?', at(3) ? 'bad' : null), r('clear?', at(3) ? 'ok' : null)],
      2: [r('cost', at(2) ? 'ok' : null), r('speed', at(2) ? 'ok' : null)], 3: [r('$100', 'ok'), r('the 15th', 'ok')],
      4: [r('balance', at(1) ? 'ok' : null), r('pay $900', at(1) ? 'bad' : null)], 5: [r('end state', at(1) ? 'ok' : null), r('errors', at(2) ? 'ok' : null), r('cost', at(2) ? 'ok' : null)] }[s];
    var draw = function (k) {
      var o = { x: O[k].x, y: O[k].y, highlight: hi[k] };
      switch (N[k][1]) {
        case 'model': o.glow = hi[k]; o.mat = s === 0 && b === 2 ? 'orange' : s === 2 && k !== 'near' ? 'green' : 'blue'; return D.Model(o);
        case 'form': o.rows = rows; return D.Form(o);
        case 'gate': o.state = s === 4 && at(1) ? 'closed' : 'open'; return D.Gate(o);
        case 'scales': o.tilt = b === 2 ? -1 : 0; o.left = 'orange'; o.right = 'green'; return D.Scales(o);
        case 'tool': o.dim = true; return D.Tool(o);
        default: return D.VectorDB(o);
      }
    };
    var ents = ['far', 'low', 'near'].filter(function (k) { return N[k]; }).map(draw).join('') + D.App({ x: O.app.x, y: O.app.y }) +
      D.Person({ x: O.nina.x, y: O.nina.y, role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.nina }) + draw('in');
    var name = function (k) { return k === 'app' ? 'Your code' : k === 'nina' ? 'Nina' : N[k][0]; };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: name(k), tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], kind = N[k][1], x = o.x, y = G.under(o) + 23;
      if (k === 'in') { x = o.x - 38 - wide(text) / 2; y = o.y + 44; }
      if (phone && k === 'near') y = o.y - (kind !== 'gate' ? 44 : s === 4 ? 60 : 72);
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'Why was I charged a late fee?', 'ask', 0);
      if (b === 1) over += note('far', 'four jobs, one call', 'sand', 1);
      if (at(2)) over += note('far', 'which job failed?', 'danger', 2) + say(F.bot, 'I have waived your late fee!', 'bad', 2);
      if (now(0)) go('na', 'q', 'req');
      if (now(1)) { go('af', 'p', 'msg'); go('ai', 'p2', 'msg', { delay: 1000 }); }
      if (now(2)) { go('ai', 'a', 'poison', { back: true }); go('na', 'a2', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += say(F.ask, 'Why was I charged a late fee?', 'ask', -1) + note('near', 'label: billing', 'mint', 0);
      if (b === 2) over += note('in', 'wait for 1, pay for 3', 'sand', 2);
      if (at(3)) over += note('in', 'it promises a waiver', 'danger', 3);
      if (now(0)) { go('an', 'q', 'req'); go('an', 'l', 'back', { back: true, delay: 1000 }); }
      if (now(1)) { go('nf', 'q', 'req'); go('nf', 'd', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) [0, 1, 2].forEach(function (i) { go('ai', 'c' + i, 'msg', { duration: 900, delay: 250 * i }); });
    }
    if (s === 2) {
      over += say(F.ask, 'Is a bank payment better than a card?', 'ask', 0);
      if (at(1)) over += note('near', 'picks the parts', 'violet', 1);
      if (at(2)) over += note('in', 'one merged answer', 'mint', 2);
      if (now(0)) go('na', 'q', 'req');
      if (now(1)) go('an', 'q', 'req');
      if (now(2)) { go('nf', 'a', 'back', { back: true }); go('nl', 'a2', 'back', { back: true }); go('an', 'm', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 3) {
      over += b < 3 ? note('near', 'draft 1', 'violet', 0) : note('near', 'draft 2', 'violet', 3);
      if (at(1)) over += note('far', 'under 80 words', 'mint', 1);
      if (at(2)) over += b < 3 ? note('low', 'FAIL: no date', 'danger', 2) : note('low', 'PASS', 'mint', 3);
      if (at(3)) over += say(F.bot, 'We pay $100.00 on the 15th.', 'good', 3);
      if (now(0)) { go('ai', 'f', 'msg', { back: true }); go('an', 'f2', 'msg', { delay: 1000 }); }
      if (now(1)) go('nf', 'd', 'msg');
      if (now(2)) { go('nl', 'd', 'msg'); go('nl', 'x', 'poison', { back: true, delay: 1000 }); }
      if (now(3)) { go('an', 'a', 'back', { back: true }); go('na', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += say(F.ask, 'Pay $900 on January 15.', 'ask', 0);
      if (b < 2) over += note('far', 'writes every step', 'violet', 0);
      if (at(1)) over += note('in', 'the limit is $500', 'danger', 1);
      if (at(2)) over += note('near', 'nothing runs', 'danger', 2) + note('far', 'writes plan 2', 'violet', 2);
      if (now(0)) go('nf', 'p', 'mine');
      if (now(1)) go('an', 'p', 'mine', { back: true });
      if (now(2)) go('nf', 'x', 'poison', { back: true });
    }
    if (s === 5) {
      over += note('far', 'several runs', 'violet', 0);
      if (at(1)) over += note('low', 'is it there?', 'mint', 1);
      if (at(2)) over += note('near', 'count each no', 'sand', 2);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('nf', 'p' + i, 'mine', { duration: 900, delay: 300 * i }); });
      if (now(1)) go('nl', 'c', 'msg');
      if (now(2)) go('ai', 's', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Nina asks your code about a late fee. One big prompt does four jobs in one call, and the reply is wrong.', 'A router labels the question, the billing prompt answers it, and three checks read the draft. One check finds a promise.',
        'A lead model picks two parts, two workers answer them, and the lead merges the answers.', 'A writer makes a draft. Code counts its words, and a judge grades it. The second draft passes.',
        'A planner writes a plan for Nina with a payment of 900 dollars. The plan check stops it, because the limit is 500, and no tool runs.', 'Each task runs several times. The score has the end state, the errors and the cost.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d5', title: 'Agent patterns', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['plan', '#b79ce6'], ['prompt or draft', '#efb041', 1], ['wrong or rejected', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.089, "beats": [{"t": 0.5, "d": 2.745, "text": "Nina asks the bill bot about a late fee."}, {"t": 3.995, "d": 3.486, "text": "One big prompt labels, looks up, writes and checks."}, {"t": 8.231, "d": 3.558, "text": "The reply is wrong, and nobody can see which job failed."}], "rule": ["insight", "Key idea", "Split the work into small calls. Then you can see which one fails."]}, {"dur": 17.081, "beats": [{"t": 0.5, "d": 3.904, "text": "Now a small first call returns one word: billing."}, {"t": 5.154, "d": 2.93, "text": "Your code sends the question to the billing prompt."}, {"t": 8.834, "d": 3.015, "text": "Then three checks read the draft at the same time."}, {"t": 12.599, "d": 3.182, "text": "One check finds a promise, so the draft does not go out."}], "rule": ["warn", "Watch out", "Parallel checks cut the wait. You still pay for each call."]}, {"dur": 14.099, "beats": [{"t": 0.5, "d": 3.897, "text": "Nina asks for more: compare a bank payment with a card payment."}, {"t": 5.147, "d": 3.381, "text": "A lead model picks the parts itself: cost and speed."}, {"t": 9.277, "d": 3.521, "text": "Two workers answer at the same time, and the lead merges the answers."}], "rule": ["warn", "The cost", "Research systems of this shape used about 15 times the tokens of a chat."]}, {"dur": 15.743, "beats": [{"t": 0.5, "d": 3.648, "text": "For her next payment, a writer drafts a short reply."}, {"t": 4.898, "d": 2.316, "text": "Code counts the words first, for free."}, {"t": 7.964, "d": 2.92, "text": "Then a judge finds that the draft has no date."}, {"t": 11.633, "d": 2.81, "text": "The writer tries again, and round 2 passes."}], "rule": ["next", "Rule", "Set a cap. After 3 rounds with no pass, a person takes over."]}, {"dur": 15.471, "beats": [{"t": 0.5, "d": 4.9, "text": "Now Nina wants to pay $900, so a planner writes every step first."}, {"t": 6.15, "d": 4.206, "text": "Code reads the plan, but the limit for a payment is $500."}, {"t": 11.106, "d": 3.064, "text": "So nothing runs, and the planner writes a new plan."}], "rule": ["insight", "Key idea", "A model is a weak checker of its own plan. Plain code is exact."]}, {"dur": 12.643, "beats": [{"t": 0.5, "d": 3.102, "text": "Now run each task several times, and keep a score."}, {"t": 4.352, "d": 2.874, "text": "Look at the end state: is the payment really there?"}, {"t": 7.976, "d": 3.367, "text": "Count the rejected plans, and then the steps and the tokens."}], "rule": ["next", "Rule", "Name each kind of failure. Each one needs its own check."]}]} };
  window.LESSON_STAGE = keep;
})();
