/* w08d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d5 · Agent patterns: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w08d5.tour.json). The code of Nina is the hub: a customer -(-V)-> the code; the place `in` (the model, a form) -(-U)-> the code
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
  var STEPS = ['One prompt, four jobs', 'Four small steps in a chain', 'Routing and parallel calls', 'A lead splits the task', 'One writes, one judges', 'Check the plan in code', 'Count the failures', 'Which pattern do you need?']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  // name and kind of the object at each place, in each step
  var OBJ = [
    { far: ['One large prompt', 'form'], in: ['The model', 'model'] },
    { near: ['Label', 'model'], far: ['Find', 'model'], low: ['Write', 'model'], in: ['Log', 'form'] },
    { near: ['Router', 'model'], far: ['Billing prompt', 'model'], low: ['Payment prompt', 'model'], in: ['Three checks', 'form'] },
    { near: ['Lead model', 'model'], far: ['Worker: cost', 'model'], low: ['Worker: speed', 'model'], in: ['The parts', 'form'] },
    { near: ['Writer', 'model'], far: ['The rule', 'form'], low: ['Judge', 'scales'] },
    { near: ['Plan check', 'gate'], far: ['Planner', 'model'], low: ['Tools', 'tool'], in: ['The plan', 'form'] },
    { near: ['Plan check', 'gate'], far: ['Planner', 'model'], low: ['Payments', 'vdb'], in: ['Score', 'form'] },
    { near: ['One call', 'model'], far: ['Router', 'model'], in: ['Your tests', 'form'] }
  ];
  var HOT = [[['na'], ['af', 'ai'], ['ai', 'na']], [['an'], ['nf', 'nl'], ['ai']], [['an'], ['nf'], ['ai']], [['na'], ['an', 'ai'], ['nf', 'nl', 'an']],
    [['nl'], ['nl'], ['nl', 'an']], [['nf'], ['an', 'ai'], ['nf']], [['nf'], ['nl'], ['ai']], [['ai', 'an'], ['an'], ['nf']]];
  var HI = [[['nina'], ['far'], ['in']], [['near'], ['far', 'low'], ['in']], [['near'], ['far'], ['in']], [['nina'], ['near', 'in'], ['far', 'low']],
    [['near'], ['low', 'far'], ['near']], [['far'], ['near'], ['far']], [['far'], ['low'], ['in']], [['in'], ['near'], ['far']]];
  var r = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], N = OBJ[s], O = {}, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var pos = function (k) { return s === 0 && k === 'far' ? (phone ? [0, -111] : [-176, -105]) : F[k]; };
    O.app = G.app(F.app[0], F.app[1]); O.nina = G.person(F.nina[0], F.nina[1]);
    Object.keys(N).forEach(function (k) { var p = pos(k); O[k] = G[N[k][1]](p[0], p[1]); });
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed', prefer: phone && (s === 1 || s === 2 || s === 3 || s === 5) ? 'V' : 'U' }).svg : ''; };
    var links = link('na', 'nina', 'app') + (s === 7 ? link('ai', 'in', 'app', 'end') : link('ai', 'app', 'in', s === 0 ? 'both' : 'end')) + (s === 0 ? link('af', 'far', 'app', 'end') : '') +
      link('an', 'app', 'near') + (s === 4 || s === 5 || s === 6 ? link('nf', 'far', 'near', s === 4 ? 'end' : 'both') : link('nf', 'near', 'far')) + link('nl', 'near', 'low', s === 5 ? 'end' : 'both');
    var rows = { 0: ['label', 'find', 'write', 'check'].map(function (x) { return r(x); }),
      1: [r('label', at(2) ? 'ok' : null), r('payment', at(2) ? 'ok' : null), r('reply', at(2) ? 'ok' : null)],
      2: [r('polite?', at(2) ? 'ok' : null), r('promise?', at(2) ? 'bad' : null), r('clear?', at(2) ? 'ok' : null)],
      3: [r('cost', at(1) ? 'ok' : null), r('speed', at(1) ? 'ok' : null)], 4: [r('team decides', 'ok')],
      5: [r('pay $500', at(1) ? 'bad' : null), r('pay $400', at(1) ? 'bad' : null)], 6: [r('end state', at(1) ? 'ok' : null), r('errors', at(2) ? 'ok' : null), r('cost', at(2) ? 'ok' : null)],
      7: [r('refund', at(1) ? 'ok' : null), r('amount', at(1) ? 'ok' : null), r('new kind', at(2) ? 'bad' : null)] }[s];
    var draw = function (k) {
      var o = { x: O[k].x, y: O[k].y, highlight: hi[k] };
      switch (N[k][1]) {
        case 'model': o.glow = hi[k]; o.mat = s === 0 && b === 2 ? 'orange' : s === 3 && k !== 'near' ? 'green' : 'blue'; return D.Model(o);
        case 'form': o.rows = rows; return D.Form(o);
        case 'gate': o.state = s === 5 && at(1) ? 'closed' : 'open'; return D.Gate(o);
        case 'scales': o.tilt = b === 1 ? -1 : 0; o.left = 'orange'; o.right = 'green'; return D.Scales(o);
        case 'tool': o.dim = true; return D.Tool(o);
        default: return D.VectorDB(o);
      }
    };
    var ents = ['far', 'low', 'near'].filter(function (k) { return O[k]; }).map(draw).join('') + D.App({ x: O.app.x, y: O.app.y }) +
      D.Person({ x: O.nina.x, y: O.nina.y, role: 'customer', cut: 'bob', hair: '#6B4A32', shirt: '#7C6FA8', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.nina }) + (N.in ? draw('in') : '');
    var name = function (k) { return k === 'app' ? 'Code of Nina' : k === 'nina' ? 'A customer' : N[k][0]; };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: name(k), tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], kind = N[k][1], x = o.x, y = G.under(o) + 23;
      if (k === 'in') { x = o.x - 38 - wide(text) / 2; y = o.y + 44; }
      if (phone && k === 'near') y = o.y - (kind !== 'gate' ? 44 : s === 5 ? 60 : 72);
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'Can I get my money back?', 'ask', 0);
      if (b === 1) over += note('far', 'four jobs, one call', 'sand', 1);
      if (at(2)) over += note('far', 'which job failed?', 'danger', 2) + say(F.bot, 'A refund is your choice.', 'bad', 2);
      if (now(0)) go('na', 'q', 'req');
      if (now(1)) { go('af', 'p', 'msg'); go('ai', 'p2', 'msg', { delay: 1000 }); }
      if (now(2)) { go('ai', 'a', 'poison', { back: true }); go('na', 'a2', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += note('near', 'one word: payments', 'mint', 0);
      if (at(1)) over += note('far', 'two payments', 'mint', 1) + note('low', 'the reply', 'mint', 1);
      if (at(2)) over += note('in', 'a score for each', 'violet', 2);
      if (now(0)) { go('an', 'q', 'req'); go('an', 'l', 'back', { back: true, delay: 1000 }); }
      if (now(1)) { go('nf', 'q', 'req'); go('nl', 'q2', 'msg', { delay: 1000 }); }
      if (now(2)) [0, 1, 2].forEach(function (i) { go('ai', 'c' + i, 'msg', { duration: 900, delay: 250 * i }); });
    }
    if (s === 2) {
      over += say(F.ask, 'Why was I charged a late fee?', 'ask', 0) + note('near', 'label: billing', 'mint', 0);
      if (at(2)) over += note('in', 'it promises money', 'danger', 2);
      if (now(0)) { go('na', 'q', 'req'); go('an', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) { go('nf', 'q', 'req'); go('nf', 'd', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) [0, 1, 2].forEach(function (i) { go('ai', 'c' + i, 'msg', { duration: 900, delay: 250 * i }); });
    }
    if (s === 3) {
      over += say(F.ask, 'Is a bank payment better than a card?', 'ask', 0);
      if (at(1)) over += note('near', 'writes the list', 'violet', 1) + note('in', '4 parts at most', 'sand', 1);
      if (now(0)) go('na', 'q', 'req');
      if (now(1)) { go('an', 'q', 'req'); go('an', 'l', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) { go('nf', 'a', 'back', { back: true }); go('nl', 'a2', 'back', { back: true }); go('an', 'm', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += b < 2 ? note('near', 'draft 1', 'violet', 0) : note('near', 'draft 2', 'violet', 2);
      if (at(1)) over += b < 2 ? note('low', 'fail, with a reason', 'danger', 1) : note('low', 'pass', 'mint', 2);
      if (at(2)) over += say(F.bot, 'Our team decides in 3 days.', 'good', 2);
      if (now(0)) go('nl', 'd', 'msg');
      if (now(1)) go('nl', 'x', 'poison', { back: true });
      if (now(2)) { go('nl', 'd', 'msg'); go('an', 'a', 'back', { back: true, delay: 1000 }); go('na', 'a2', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 5) {
      over += say(F.ask, 'Pay $900 for me.', 'ask', 0);
      if (b < 2) over += note('far', 'writes the plan', 'violet', 0);
      if (at(1)) over += note('in', 'sum: $900', 'danger', 1);
      if (at(2)) over += note('near', 'nothing runs', 'danger', 2) + note('far', 'writes a new plan', 'violet', 2);
      if (now(0)) go('nf', 'p', 'mine');
      if (now(1)) go('an', 'p', 'mine', { back: true });
      if (now(2)) go('nf', 'x', 'poison', { back: true });
    }
    if (s === 6) {
      over += note('far', 'several runs', 'violet', 0);
      if (at(1)) over += note('low', 'is it there?', 'mint', 1);
      if (at(2)) over += note('near', 'count each no', 'sand', 2);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('nf', 'p' + i, 'mine', { duration: 900, delay: 300 * i }); });
      if (now(1)) go('nl', 'c', 'msg');
      if (now(2)) go('ai', 's', 'msg');
    }
    if (s === 7) {
      over += note('near', 'a clear rule', 'violet', 0);
      if (b === 1) over += note('in', 'all pass: stop here', 'mint', 1);
      if (at(2)) over += note('far', 'when a test fails', 'sand', 2);
      if (now(0)) { go('ai', 't', 'req', { back: false }); go('an', 't2', 'req', { delay: 1000 }); }
      if (now(1)) go('an', 'a', 'back', { back: true });
      if (now(2)) go('nf', 'q', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A customer asks for a refund. One large prompt does four jobs in one call, and the reply breaks a rule.', 'Small calls label the message, find the payment and write the reply. The log has a result for each step.',
        'A router labels the question, the billing prompt answers it, and three checks read the reply. One check finds a promise.', 'A lead model writes a list of parts, two workers answer them, and the lead joins the answers.',
        'A writer makes a draft, and a judge compares it with the rule. The second draft passes.', 'A planner writes a plan with payments of 500 and 400 dollars. The sum is over the limit, so no tool runs.',
        'Each task runs several times. The score has the end state, the errors and the cost.', 'One call with a clear rule passes the tests. A router comes only when a test fails.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d5', title: 'Agent patterns', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['plan', '#b79ce6'], ['prompt or text', '#efb041', 1], ['wrong or rejected', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.017, "beats": [{"t": 0.5, "d": 2.88, "text": "A customer asks the bill bot for a refund."}, {"t": 4.13, "d": 3.83, "text": "The code of Nina sends the message and one large prompt to the model."}, {"t": 8.711, "d": 5.006, "text": "One text comes back. It breaks a rule, and nothing shows why."}], "rule": ["warn", "The trap", "One call returns one text. It hides all steps before it."]}, {"dur": 15.034, "beats": [{"t": 0.5, "d": 3.908, "text": "Now the message goes to a small call that returns only a label."}, {"t": 5.158, "d": 4.409, "text": "The next call finds the two payments, and the last one writes the reply."}, {"t": 10.318, "d": 3.416, "text": "Each result goes into the log, so each step gets a score."}], "rule": ["insight", "Key idea", "Repair one step at a time, and count again after each change."]}, {"dur": 15.975, "beats": [{"t": 0.5, "d": 4.163, "text": "A question about a fee comes in, and the router returns the word billing."}, {"t": 5.413, "d": 4.264, "text": "The code picks the billing prompt. The payment prompt stays quiet."}, {"t": 10.427, "d": 4.248, "text": "Three checks read the reply at the same time, and one of them finds a promise."}], "rule": ["tip", "Tip", "Send an unknown label to a safe reply."]}, {"dur": 13.721, "beats": [{"t": 0.5, "d": 2.43, "text": "The next question has no list of steps."}, {"t": 3.68, "d": 4.082, "text": "The lead model writes the parts, and the code keeps four of them at most."}, {"t": 8.511, "d": 3.91, "text": "The workers answer at the same time, and the lead joins the answers."}], "rule": ["warn", "The cost", "The lead decides how many workers start. Limit the number in code."]}, {"dur": 14.8, "beats": [{"t": 0.5, "d": 2.169, "text": "The writer sends a draft to the judge."}, {"t": 3.419, "d": 4.089, "text": "The judge has the rule. It says fail, and it gives the reason."}, {"t": 8.258, "d": 5.242, "text": "The second draft passes. After 3 rounds, a person takes over."}], "rule": ["next", "Rule", "Grade some replies yourself, and compare them with the judge."]}, {"dur": 14.357, "beats": [{"t": 0.5, "d": 4.005, "text": "The planner writes a plan with two payments: $500 and $400."}, {"t": 5.255, "d": 2.39, "text": "The code adds them up, and the sum is over the limit."}, {"t": 8.394, "d": 4.662, "text": "The gate stays closed. No tool runs, and the reason goes back to the planner."}], "rule": ["insight", "Key idea", "Code checks only the rules that you wrote. Check the sum too."]}, {"dur": 11.854, "beats": [{"t": 0.5, "d": 1.964, "text": "Run each task several times."}, {"t": 3.214, "d": 2.991, "text": "Look at the end state: is the payment really there?"}, {"t": 6.955, "d": 3.599, "text": "Write down the rejected plans, the steps and the tokens."}], "rule": ["next", "Rule", "Name each kind of failure. Each one needs its own check."]}, {"dur": 13.235, "beats": [{"t": 0.5, "d": 4.195, "text": "Nina makes the rule in her large prompt clear, and she runs the tests again."}, {"t": 5.445, "d": 2.541, "text": "One call passes now, so she adds nothing."}, {"t": 8.736, "d": 3.199, "text": "A router comes only when a new kind of message fails the tests."}], "rule": ["insight", "Key idea", "Take the smallest pattern that passes your tests."]}]} };
  window.LESSON_STAGE = keep;
})();
