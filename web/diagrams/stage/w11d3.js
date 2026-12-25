/* w11d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d3 · When fine-tuning is worth it: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w11d3.tour.json). The support bot is the hub: a person (the manager, a customer or Olivia), the help docs and the test questions stand on three sides. On the fourth
   side is the model, and behind it the place `src`, which changes: the training examples or the adapters. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of Olivia, [x, y, wrap width, tail]. A note stands under the name of its object. The note of the tests stands at the left side of the form;
  // on the phone the notes of the model, of `src` and of the tests stand above their objects.
  var FORM = {
    wide: { viewBox: [-268, -192, 492, 360], bot: [34, 0], olivia: [146, -56], policy: [146, 56], model: [-78, -56], src: [-190, -112], test: [-78, 56], ask: [92, -150, 190, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], bot: [0, 3], olivia: [-126, 66], policy: [126, 66], model: [112, -53], src: [0, -109], test: [-112, -53], ask: [-86, 170, 150, 'tl'] }
  };
  var STEPS = ['A habit or a fact', 'What a training changes', 'The fee needs one line', 'Test, then prompt', 'When it pays off', 'Your data picks the method', 'Adapters, and a place to train', 'Check the score, then decide']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 2, 3, 3, 3];
  var HOT = [[['bo'], ['xm'], ['pb']], [['xm'], ['xm'], ['mb']], [['bo', 'pb'], ['pb', 'mb'], ['pb']], [['tb'], ['tb', 'mb'], []], [['mb'], ['mb']], [['xm'], ['xm'], ['xm']], [['mb'], ['xm'], ['xm']], [['mb'], ['tb'], ['tb', 'mb']]];
  var HI = [[['olivia'], ['src'], ['policy']], [['src'], ['src'], ['model']], [['olivia'], ['policy'], ['policy']], [['test'], ['bot'], ['src']], [['model'], ['bot']], [['src'], ['src'], ['src']], [['model'], ['src'], ['src']], [['model'], ['src'], ['test']]];
  // the person of each step
  var WHO = { m: ['Manager', { cut: 'short', wears: 'blazer', hair: '#2B211E', shirt: '#5B6E94', legs: '#39435A', skin: 'tan' }], c: ['Customer', { cut: 'bun', wears: 'cardigan', hair: '#4A2C20', shirt: '#A8763E', legs: '#4A4F5E', skin: 'light' }], o: ['Olivia', { cut: 'bob', wears: 'cardigan', hair: '#7C3F2A', shirt: '#3F6B7A', legs: '#4A4F5E', skin: 'light' }] }, IS = 'mocooooo';
  // the kind of `src` and its name in each step and beat
  var SRC = [['table', 'Examples'], ['table', 'Training file'], ['table', 'Examples'], ['table', 'Examples'], ['table', 'Examples'], ['table', 'Your data'], ['docs', 'Adapters'], ['table', 'Its training']];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var who = WHO[IS[s]], rent = false, kind = rent ? 'server' : SRC[s][0], X = F.src[0], Y = F.src[1], tests = s === 3 || s === 7;
    var O = { bot: G.app(F.bot[0], F.bot[1]), olivia: G.person(F.olivia[0], F.olivia[1]), policy: G.docs(F.policy[0], F.policy[1]), model: G.model(F.model[0], F.model[1]),
      src: kind === 'table' ? G.table(X, Y, 3, 2) : kind === 'server' ? G.server(X, Y, 40, 2) : G[kind](X, Y) };
    if (tests) O.test = G.form(F.test[0], F.test[1]);
    var N = { bot: 'Support bot', olivia: who[0], policy: 'Help docs', model: s === 7 ? 'Model for sale' : 'The model', src: rent ? 'OpenAI training' : SRC[s][1], test: 'Test questions' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads, variant: rent && id === 'xm' ? 'cut' : HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('bo', 'olivia', 'bot', 'both') + link('pb', 'policy', 'bot', 'end') + link('mb', 'bot', 'model', 'both') + link('xm', 'src', 'model', 'end') + link('tb', 'test', 'bot', 'both');
    var ents = (kind === 'table' ? D.Table({ x: X, y: Y, rows: 3, cols: 2, highlight: hi.src }) : kind === 'docs' ? D.Docs({ x: X, y: Y, count: 3, highlight: hi.src }) :
      kind === 'server' ? D.Server({ x: X, y: Y, units: 2, mat: 'slab', leds: ['#e5534b', '#e5534b'], highlight: hi.src }) : D.Gpu({ x: X, y: Y, highlight: hi.src })) +
      D.Model({ x: O.model.x, y: O.model.y, mat: s === 7 ? 'orange' : 'blue', highlight: hi.model, glow: hi.model }) +
      (tests ? D.Form({ x: O.test.x, y: O.test.y, rows: s === 7 && b < 2 ? [{}, {}, {}, {}] : [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }], highlight: hi.test }) : '') +
      D.App({ x: O.bot.x, y: O.bot.y, highlight: hi.bot }) +
      D.Person(Object.assign({ x: O.olivia.x, y: O.olivia.y, role: 'customer', face: phone ? 'right' : 'left', highlight: hi.olivia }, who[1])) +
      D.Docs({ x: O.policy.x, y: O.policy.y, highlight: hi.policy });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (text, k) { return S({ x: F.ask[0], y: F.ask[1], text: text, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], x = o.x, y = G.under(o) + 23;
      if (k === 'test') { if (phone) y = o.y - 32; else { x = o.x - 34 - wide(text) / 2; y = o.y + 22; } }
      if (phone && k === 'model') y = o.y - 36;
      if (phone && k === 'src') y = o.y - (rent ? 54 : 38);
      if (phone) x = Math.max(-168 + wide(text) / 2, Math.min(168 - wide(text) / 2, x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say('Shall we train our own model?', 0);
      if (at(1)) over += note('src', 'labels: a habit', 'mint', 1);
      if (at(2)) over += note('policy', 'the fee: a fact', 'violet', 2);
      if (now(0)) go('bo', 'q', 'req');
      if (now(1)) go('xm', 'e', 'mine');
      if (now(2)) go('pb', 'f', 'msg');
    }
    if (s === 1) {
      over += note('src', at(1) ? 'message + label' : '192 lines', at(1) ? 'mint' : 'violet', at(1) ? 1 : 0);
      if (at(2)) over += note('model', 'no source', 'danger', 2);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('xm', 'e' + i, 'mine', { duration: 800, delay: 300 * i }); });
      if (now(1)) go('xm', 'e', 'mine');
      if (now(2)) { go('mb', 'q', 'req'); go('mb', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += say('What is the late fee?', 0);
      if (at(1)) over += note('policy', at(2) ? 'new fee: $20' : 'the fee: $15', 'mint', at(2) ? 2 : 1);
      if (now(0)) { go('bo', 'q', 'req'); go('pb', 'q2', 'req', { back: true, delay: 1000 }); }
      if (now(1)) { go('pb', 'f', 'msg'); go('mb', 'f2', 'msg', { delay: 1000 }); }
      if (now(2)) go('pb', 'f', 'msg');
    }
    if (s === 3) {
      over += note('test', at(1) ? '46 of 48' : '48 messages', at(1) ? 'mint' : 'violet', at(1) ? 1 : 0);
      if (at(1)) over += note('bot', 'better prompt', 'mint', 1);
      if (at(2)) over += note('src', 'they wait', 'sand', 2);
      if (now(0) || now(1)) { go('tb', 'q', 'mine'); go('tb', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += note('model', 'one small job', 'mint', 0);
      if (at(1)) over += note('bot', 'a short line', 'mint', 1);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('mb', 'q' + i, 'req', { duration: 800, delay: 300 * i }); });
      if (now(1)) { go('mb', 'q', 'req'); go('mb', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 5) {
      over += note('src', ['message + label', 'better + worse', 'points'][b], ['mint', 'violet', 'sand'][b], b);
      go('xm', 'e', 'mine');
    }
    if (s === 6) {
      over += note('model', 'does not change', 'violet', 0);
      if (at(1)) over += note('src', at(2) ? 'on your disk' : 'one for each job', 'mint', at(2) ? 2 : 1);
      if (now(0)) go('mb', 'q', 'req');
      if (now(1)) [0, 1, 2].forEach(function (i) { go('xm', 'e' + i, 'mine', { duration: 800, delay: 300 * i }); });
    }
    if (s === 7) {
      over += note('model', '88.8% right?', 'sand', 0);
      if (at(1)) over += note('src', 'the test inside?', 'danger', 1);
      if (at(2)) over += note('test', 'her own test', 'mint', 2);
      if (now(0)) go('mb', 'a', 'back', { back: true });
      if (now(2)) { go('tb', 'q', 'mine'); go('mb', 'q2', 'req', { delay: 1000 }); go('mb', 'a', 'back', { back: true, delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A manager asks for an own model. Training examples teach the model of the bot a habit, the labels. The help docs give the bot a fact, the late fee.',
        'The training file goes to the model. Each line holds a message and its label. The bot asks the changed model, and the answer has no source.',
        'A customer asks for the late fee. The bot reads the line in the help docs and sends it to the model. A new fee changes only the docs.',
        'The bot runs 48 test messages. A better prompt gives more right labels, and the training examples wait.',
        'One small job runs very often. The trained model needs only a short line in the prompt.',
        'Three forms of data go to the model: a message and its label, a better and a worse reply, or points for each try.',
        'Three adapters, one for each job, belong to one base model that does not change. They stay on your own disk.',
        'A vendor offers a model that is 88.8 percent right. Nobody knows if the test was in its training, so Olivia runs her own test.'][s] };
  }
  window.LESSON_STAGE = { id: 'w11d3', title: 'When fine-tuning is worth it', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['training example or test', '#b79ce6'], ['policy text', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.904, "beats": [{"t": 0.5, "d": 3.096, "text": "The manager wants to train the model of the support bot."}, {"t": 4.346, "d": 4.049, "text": "The wrong labels are a habit, so training examples can repair them."}, {"t": 9.145, "d": 3.459, "text": "The late fee is a fact, so it comes from the help docs."}], "rule": ["insight", "Rule", "Ask first: will the right answer be another one next year?"]}, {"dur": 12.958, "beats": [{"t": 0.5, "d": 2.795, "text": "The training file goes to the model, line by line."}, {"t": 4.045, "d": 2.772, "text": "Each line holds a message and the label that a person gave."}, {"t": 7.566, "d": 4.092, "text": "The bot then asks the changed model, and no document stands behind the answer."}], "rule": ["warn", "Watch out", "A weight has no source that you can show to a customer."]}, {"dur": 13.074, "beats": [{"t": 0.5, "d": 3.808, "text": "A question about the fee comes in, and the bot looks into the help docs."}, {"t": 5.058, "d": 3.595, "text": "The line with the fee goes to the model, together with the question."}, {"t": 9.403, "d": 2.371, "text": "When the fee changes, only the document changes."}], "rule": ["tip", "Tip", "Check the number in the answer against the document."]}, {"dur": 16.104, "beats": [{"t": 0.5, "d": 3.42, "text": "Test messages with the right labels stand next to the bot."}, {"t": 4.67, "d": 5.153, "text": "A better prompt gives 46 right labels of 48, and before it was 35."}, {"t": 10.573, "d": 4.231, "text": "The examples for a training wait, until the test shows what is left."}], "rule": ["next", "Rule", "Do not tune the prompt with the test messages."]}, {"dur": 10.522, "beats": [{"t": 0.5, "d": 3.99, "text": "One small job runs very often, and its rules stay the same."}, {"t": 5.24, "d": 3.983, "text": "A trained model needs only a short line, so each call is cheaper."}], "rule": ["tip", "Tip", "Count the next training too. The base model goes away one day."]}, {"dur": 12.285, "beats": [{"t": 0.5, "d": 2.72, "text": "A message with its label teaches the model to copy."}, {"t": 3.97, "d": 2.942, "text": "A better and a worse reply teach it a tone."}, {"t": 7.662, "d": 3.324, "text": "A program that gives points teaches it to reach a goal."}], "rule": ["warn", "Watch out", "Pages of help text are not examples."]}, {"dur": 15.588, "beats": [{"t": 0.5, "d": 3.369, "text": "All three jobs share one base model that does not change."}, {"t": 4.619, "d": 3.897, "text": "Each job has its own adapter, and each one has its own test."}, {"t": 9.266, "d": 5.022, "text": "The hosted training of OpenAI is closed, so the files on your own disk matter."}], "rule": ["insight", "Key idea", "You can replace one adapter, and the other jobs do not notice."]}, {"dur": 15.107, "beats": [{"t": 0.5, "d": 4.266, "text": "A vendor offers a model with 88.8 percent right labels."}, {"t": 5.516, "d": 4.224, "text": "A second model gave this score, and nobody knows what the training saw."}, {"t": 10.49, "d": 3.317, "text": "So Olivia believes only a result on her own messages."}], "rule": ["next", "Rule", "Compare two models only on the same test."]}]} };
  window.LESSON_STAGE = keep;
})();
