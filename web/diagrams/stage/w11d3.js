/* w11d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d3 · When fine-tuning is worth it: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w11d3.tour.json). The support bot is the hub: Olivia, the policy text and the test questions stand on three sides. On the fourth
   side is the model, and behind it the place `src`, which changes: the training examples, the adapters, the trainer. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of Olivia, [x, y, wrap width, tail]. A note stands under the name of its object. The note of the tests stands at the left side of the form;
  // on the phone the notes of the model, of `src` and of the tests stand above their objects.
  var FORM = {
    wide: { viewBox: [-268, -192, 492, 360], bot: [34, 0], olivia: [146, -56], policy: [146, 56], model: [-78, -56], src: [-190, -112], test: [-78, 56], ask: [92, -150, 190, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], bot: [0, 3], olivia: [-126, 66], policy: [126, 66], model: [112, -53], src: [0, -109], test: [-112, -53], ask: [-86, 170, 150, 'tl'] }
  };
  var STEPS = ['A habit or a fact', 'When it pays off', 'First measure, then train', 'One adapter for each job', 'Where you can train', 'Check the claims']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['bo'], ['xm'], ['pb']], [['xm'], ['mb'], ['xm']], [['tb'], ['bo', 'pb'], ['xm']], [['mb'], ['xm'], ['xm']], [[], ['xm'], ['mb']], [['mb'], ['tb'], ['tb', 'bo']]];
  var HI = [[['olivia'], ['src'], ['policy']], [['model'], ['bot'], ['src']], [['test'], ['policy'], ['src']], [['model'], ['src'], ['model']], [['src'], ['src'], ['model']], [['model'], ['test', 'src'], ['test']]];
  // the kind of `src` and its name in each step and beat
  var SRC = [['table', 'Examples'], ['table', 'Examples'], ['table', 'Examples'], ['docs', 'Adapters'], ['gpu', 'Her training'], ['table', 'Its training']];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var rent = s === 4 && b === 0, kind = rent ? 'server' : SRC[s][0], X = F.src[0], Y = F.src[1], tests = s === 2 || s === 5;
    var O = { bot: G.app(F.bot[0], F.bot[1]), olivia: G.person(F.olivia[0], F.olivia[1]), policy: G.docs(F.policy[0], F.policy[1]), model: G.model(F.model[0], F.model[1]),
      src: kind === 'table' ? G.table(X, Y, 3, 2) : kind === 'server' ? G.server(X, Y, 40, 2) : G[kind](X, Y) };
    if (tests) O.test = G.form(F.test[0], F.test[1]);
    var N = { bot: 'Support bot', olivia: 'Olivia', policy: 'Policy text', model: s === 5 ? 'Model for sale' : 'The model', src: rent ? 'OpenAI training' : SRC[s][1], test: 'Test questions' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads, variant: rent && id === 'xm' ? 'cut' : HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('bo', 'olivia', 'bot', 'both') + link('pb', 'policy', 'bot', 'end') + link('mb', 'bot', 'model', 'both') + link('xm', 'src', 'model', 'end') + link('tb', 'test', 'bot', 'both');
    var ents = (kind === 'table' ? D.Table({ x: X, y: Y, rows: 3, cols: 2, highlight: hi.src }) : kind === 'docs' ? D.Docs({ x: X, y: Y, count: 3, highlight: hi.src }) :
      kind === 'server' ? D.Server({ x: X, y: Y, units: 2, mat: 'slab', leds: ['#e5534b', '#e5534b'], highlight: hi.src }) : D.Gpu({ x: X, y: Y, highlight: hi.src })) +
      D.Model({ x: O.model.x, y: O.model.y, mat: s === 5 ? 'orange' : 'blue', highlight: hi.model, glow: hi.model }) +
      (tests ? D.Form({ x: O.test.x, y: O.test.y, rows: s === 5 && b < 2 ? [{}, {}, {}, {}] : [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }], highlight: hi.test }) : '') +
      D.App({ x: O.bot.x, y: O.bot.y, highlight: hi.bot }) +
      D.Person({ x: O.olivia.x, y: O.olivia.y, role: 'customer', cut: 'bob', wears: 'cardigan', hair: '#7C3F2A', shirt: '#3F6B7A', legs: '#4A4F5E', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.olivia }) +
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
      over += say('Can we train the model?', 0);
      if (at(1)) over += note('src', 'habit: the labels', 'mint', 1);
      if (at(2)) over += note('policy', 'fact: the fee', 'violet', 2);
      if (now(0)) go('bo', 'q', 'req');
      if (now(1)) [0, 1, 2].forEach(function (i) { go('xm', 'e' + i, 'mine', { duration: 800, delay: 300 * i }); });
      if (now(2)) go('pb', 'f', 'msg');
    }
    if (s === 1) {
      over += note('model', 'one narrow job', 'mint', 0);
      if (at(1)) over += note('bot', 'a short prompt', 'mint', 1);
      if (at(2)) over += note('src', 'SFT, DPO or RFT', 'violet', 2);
      if (now(0) || now(2)) go('xm', 'e', 'mine');
      if (now(1)) { go('mb', 'q', 'req'); go('mb', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += note('test', '1. measure', 'violet', 0);
      if (at(1)) over += note('bot', '2. better prompt', 'sand', 1) + note('policy', '3. add facts', 'sand', 1);
      if (at(2)) over += note('src', '4. train, for a gap', 'mint', 2);
      if (now(0)) { go('tb', 'q', 'mine'); go('tb', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(1)) go('pb', 'f', 'msg');
      if (now(2)) go('xm', 'e', 'mine');
    }
    if (s === 3) {
      if (b < 2) over += note('model', 'frozen, for all three', 'violet', 0);
      if (at(1)) over += note('src', 'one for each job', 'mint', 1);
      if (at(2)) over += note('model', 'merged: test again', 'danger', 2);
      if (now(1)) go('xm', 'e', 'mine');
      if (now(2)) [0, 1, 2].forEach(function (i) { go('xm', 'e' + i, 'mine', { duration: 800, delay: 300 * i }); });
    }
    if (s === 4) {
      if (b === 0) over += note('src', 'shut down', 'danger', 0);
      if (at(1)) over += note('src', 'a Mac or a GPU', 'mint', 1);
      if (at(2)) over += note('model', 'stays with her', 'mint', 2);
      if (now(1)) go('xm', 'e', 'mine');
      if (now(2)) go('mb', 'q', 'req');
    }
    if (s === 5) {
      over += note('model', '88.8% right?', 'sand', 0);
      if (b === 1) over += note('test', 'scored by a model', 'danger', 1);
      if (at(1)) over += note('src', 'the test inside?', 'danger', 1);
      if (at(2)) over += note('test', 'her own, kept out', 'mint', 2);
      if (now(0)) go('mb', 'a', 'back', { back: true });
      if (now(2)) { go('tb', 'q', 'mine'); go('tb', 'a', 'back', { back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Olivia runs a support bot. Training examples teach its model a habit, the labels. The policy text gives the bot a fact, the late fee.', 'Training fits one narrow job. The bot then needs only a short prompt. The kind of examples decides the kind of training.',
        'Olivia measures the bot with test questions. Then she improves the prompt and adds the policy text. She trains last, and only for a gap.', 'Three adapters, one for each job, belong to one frozen model. A merge of all three needs a new test.',
        'The training service of OpenAI is shut down. Olivia trains an open model on her Mac or on a rented GPU, and the result stays with her.', 'A vendor shows a model that is 88.8 percent right. Olivia checks who scored it and if the test was in the training, and she runs her own test.'][s] };
  }
  window.LESSON_STAGE = { id: 'w11d3', title: 'When fine-tuning is worth it', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['training example or test', '#b79ce6'], ['policy text', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.08, "beats": [{"t": 0.5, "d": 4.933, "text": "The bot of Olivia picks wrong labels, and it also invents a late fee."}, {"t": 6.183, "d": 4.755, "text": "Training moves the weights a little for each example, so a label set becomes a habit."}, {"t": 11.687, "d": 4.093, "text": "A fee changes, so it stays in the policy that the bot reads for each question."}], "rule": ["insight", "Rule", "Fine-tune for habits, and use RAG for facts."]}, {"dur": 17.354, "beats": [{"t": 0.5, "d": 3.415, "text": "Training pays off for one narrow job that runs many times."}, {"t": 4.665, "d": 5.561, "text": "A small model then needs only a short prompt, so each call is cheaper and faster."}, {"t": 10.976, "d": 5.078, "text": "The data decides the kind of training: right examples, pairs of replies, or a grader."}], "rule": ["warn", "Watch out", "Pages of documents are not examples. Training needs an input and the exact output."]}, {"dur": 13.813, "beats": [{"t": 0.5, "d": 4.396, "text": "First, Olivia writes test questions, and she measures the bot as it is."}, {"t": 5.646, "d": 3.787, "text": "Then she improves the prompt, and she adds the policy if the bot needs facts."}, {"t": 10.183, "d": 2.33, "text": "She trains only for a gap that is still there."}], "rule": ["warn", "Rule", "Without a test, you cannot tell if the training helped."]}, {"dur": 17.215, "beats": [{"t": 0.5, "d": 4.651, "text": "Now Olivia has three jobs, and all three can share one frozen model."}, {"t": 5.901, "d": 4.711, "text": "Each job gets an adapter: a small file with its own test and its own version."}, {"t": 11.362, "d": 4.553, "text": "A merge puts all of them into one model, but it can do each job worse."}], "rule": ["tip", "Tip", "Start with separate adapters. You can take back one, and the others stay."]}, {"dur": 18.575, "beats": [{"t": 0.5, "d": 6.162, "text": "OpenAI rented out its training service, and in December 2026 it shut the service down."}, {"t": 7.412, "d": 5.453, "text": "So Olivia trains an open model, on her Mac or on a rented GPU."}, {"t": 13.615, "d": 3.66, "text": "The open model and the adapter that she trained stay with her."}], "rule": ["insight", "Key idea", "A vendor can withdraw what you rent. A file that you hold stays."]}, {"dur": 16.258, "beats": [{"t": 0.5, "d": 4.854, "text": "A vendor says that its small model is right in 88.8 percent of the cases."}, {"t": 6.104, "d": 4.451, "text": "But a second model gave the scores, and the test questions may be in the training."}, {"t": 11.305, "d": 3.652, "text": "So Olivia uses her own questions, and she keeps them out of the training."}], "rule": ["next", "Rule", "Ask who gave the scores, and if the training saw the test."]}]} };
  window.LESSON_STAGE = keep;
})();
