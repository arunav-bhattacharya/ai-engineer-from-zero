/* w07d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d6 · Evaluating RAG: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w07d6.tour.json). The bot is the hub: Jack -(-V)-> Bot -(U)-> Model; Bot -(-U)-> the place `mid` -(-U)-> the place `far`.
   mid: the four texts, the list of the texts that a question needs, the claims, the two scores, the limit, the new questions.
   far: the search, the four texts or the help pages. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note of `far` stands above it; the other notes stand under the name of their object.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 208, app: [34, 0], cust: [146, -56], llm: [146, 56], mid: [-64, -49], far: [-176, -105],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], right: 170, app: [0, -13], cust: [-124, 49], llm: [124, 49], mid: [124, -75], far: [0, -137],
      ask: [-106, -25, 104, 'bl'], bot: [84, 152, 150, 'tr'], low: [-16, 164, 130, 'tr'] }
  };
  var STEPS = ['Five thousand or ten thousand', 'Score the search', 'Score the answer', 'Read the two scores', 'When no text fits', 'More questions from your chunks']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['al', 'ca'], ['mf', 'al']], [['am'], ['mf'], ['mf']], [['am'], ['mf'], ['mf']], [['am'], ['mf'], ['al']], [['ca', 'mf'], ['ca'], []], [['mf', 'al'], ['ca'], ['am']]];
  var HI = [[['cust'], ['llm'], ['far', 'llm']], [['mid'], ['mid'], ['far']], [['mid'], ['far'], ['far']], [['mid'], ['far'], ['llm']], [['cust'], ['mid'], ['mid']], [['llm'], ['cust'], ['mid']]];
  var MID = ['Four texts', 'Texts it needs', 'Claims', 'Two scores', 'The limit', 'New questions'], FAR = ['Search', 'Search', 'Four texts', 'Search', 'Search', 'Help pages'];
  var ASK = ['How much can I pay at once?', 'How far ahead, and how much at once?', 'How far ahead, and how much at once?', 'How far ahead, and how much at once?', 'Will it rain tomorrow?', 'I need more test questions.'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    if (!phone && s === 5) F = Object.assign({}, F, { far: [-190, -112] });   // farther out, so the drawing stays in the middle
    var mk = ['docs', 'form', 'form', 'form', 'gate', 'form'][s], fk = ['vdb', 'vdb', 'docs', 'vdb', 'vdb', 'docs'][s];
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); };
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), mid: g(mk, 'mid'), far: g(fk, 'far') };
    var N = { app: 'Help bot', cust: s === 5 ? 'You' : 'Customer', llm: 'Model', mid: MID[s], far: FAR[s] };
    var link = function (id, a, z) { return D.Connect(O[a], O[z], { id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + link('am', 'app', 'mid') + link('mf', 'mid', 'far');
    var rows = { 1: [{ label: 'ahead', mark: at(1) ? 'ok' : null }, { label: 'limits', mark: at(1) ? 'bad' : null }],
      2: [{ label: '60 days', mark: at(1) ? 'ok' : null }, { label: '$5,000', mark: at(2) ? 'ok' : null }],
      3: [{ label: 'search', mark: at(2) ? 'ok' : 'bad' }, { label: 'answer', mark: 'bad' }], 5: at(1) ? [{ mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }, { mark: 'ok' }] : [{}, {}, { short: true }, {}] }[s];
    var draw = function (kind, k) {
      var o = { x: O[k].x, y: O[k].y, highlight: hi[k], enter: k === 'mid' && now(0) && s > 1 };
      return kind === 'vdb' ? D.VectorDB(o) : kind === 'docs' ? D.Docs(Object.assign(o, { count: s === 5 ? 8 : 4 })) : kind === 'gate' ? D.Gate(Object.assign(o, { state: at(1) ? 'closed' : 'open' })) : D.Form(Object.assign(o, { rows: rows }));
    };
    var ents = draw(fk, 'far') + draw(mk, 'mid') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: s === 0 && at(1) ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (t) { return D.measure(t) * 11.5 * .9 / 10.5 + 16; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var up = phone && k === 'mid' && mk === 'form', x = O[k].x + (up ? 16 : 0), y = up ? O.mid.y - 24 : k === 'far' ? O.far.y - (fk === 'form' ? 20 : fk === 'vdb' ? 46 : 38) : G.under(O[k]) + 23;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.min(x, F.right - wide(text) / 2), y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    over += say(F.ask, ASK[s], 'ask', s === 0 || s > 3 ? 0 : -1);
    if (s === 0) {
      if (at(1)) over += say(F.low || F.bot, 'Up to $5,000.', 'bad', 1) + (b < 2 ? note('far', 'help page: $10,000', 'mint', 1) : note('far', 'missed the page?', 'sand', 2) + note('llm', 'used it badly?', 'sand', 2));
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('mf', 't', 'msg', { back: true });
    }
    if (s === 1) {
      if (at(1)) over += note('mid', phone ? '1 of 2' : 'only 1 of 2 came', 'danger', 1);
      if (at(2)) over += note('far', 'recall: 1/2', 'violet', 2);
      if (now(1)) go('mf', 't', 'msg', { back: true });
      if (now(2)) go('mf', 'r', 'mine');
    }
    if (s === 2) {
      over += say(F.bot, '60 days ahead. For AutoPay, up to $5,000.', 'bot', -1);
      if (at(1)) over += b < 2 ? note('far', '60 days: found', 'mint', 1) : note('far', '$5,000: found', 'mint', 2) + note('mid', phone ? '2 of 2' : 'faithful, but wrong', 'danger', 2);
      if (now(0)) go('am', 'c', 'back');
      if (at(1)) go('mf', 'c', 'back');
    }
    if (s === 3) {
      if (at(1)) over += b < 2 ? note('far', 'repair this first', 'violet', 1) : note('llm', 'repair this half', 'violet', 2);
      if (now(0)) go('am', 'r', 'mine');
      if (now(1)) go('mf', 'r', 'mine');
      if (now(2)) go('al', 'r', 'mine');
    }
    if (s === 4) {
      over += note('far', 'only weak texts', 'sand', 0);
      if (at(1)) over += say(F.bot, 'I do not know.', 'good', 1);
      if (at(1)) over += b < 2 ? note('mid', 'weak texts stop', 'mint', 1) : note('mid', 'not too high', 'danger', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('mf', 't', 'msg', { back: true, delay: 1000 }); }
      if (now(1)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 5) {
      over += note('llm', 'writes questions', 'violet', 0);
      if (at(1)) over += note('mid', phone ? 'no copies' : 'copies go out', 'sand', 1);
      if (at(2)) over += note('far', 'right text known', 'mint', 2);
      if (now(0)) { go('mf', 't', 'msg', { back: true }); go('al', 'q', 'req', { back: true, delay: 1000 }); }
      if (now(1)) go('ca', 'q', 'req', { back: true });
      if (now(2)) go('am', 'q', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A customer asks a help bot for the limit of one payment. The bot says $5,000, and the help page says $10,000. The search or the model can be the cause.',
        'The list of the texts that the question needs has two lines. The search brought one of them, so the recall is one half.',
        'The answer has two claims. Both stand in the four texts, but the amount is only about AutoPay.',
        'A sheet holds the score of the search and the score of the answer. If the search is bad, it comes first. If only the answer is bad, the model or its prompt comes next.',
        'The customer asks about the weather. The search has only weak texts, a limit stops them, and the bot says that it does not know.',
        'The model writes new questions from the help pages. Code drops the copies, and you read a sample.'][s] };
  }
  window.LESSON_STAGE = { id: 'w07d6', title: 'Evaluating RAG', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['texts', '#efb041', 1], ['score', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.142, "beats": [{"t": 0.5, "d": 2.993, "text": "A customer types a question about the limit for one payment."}, {"t": 4.242, "d": 4.362, "text": "The bot says $5,000, but the help page says $10,000."}, {"t": 9.354, "d": 3.488, "text": "Did the search miss this page, or did the model use it badly?"}], "rule": ["warn", "The trap", "One score for the full bot shows that something is wrong. It does not show where."]}, {"dur": 15.231, "beats": [{"t": 0.5, "d": 3.246, "text": "Every test question has a list with its right texts."}, {"t": 4.496, "d": 4.899, "text": "The question of the customer needs two texts, and the search brought only one."}, {"t": 10.145, "d": 3.786, "text": "So the recall is one half, and no chat model had to run."}], "rule": ["insight", "Key idea", "Look at the search first. The model cannot use a text that it never saw."]}, {"dur": 17.475, "beats": [{"t": 0.5, "d": 5.117, "text": "Now the answer gets its own score, and code cuts it into its claims."}, {"t": 6.367, "d": 3.5, "text": "The first claim, 60 days, stands in the texts."}, {"t": 10.618, "d": 5.558, "text": "The second one, $5,000, stands there too, but only for AutoPay."}], "rule": ["insight", "Key idea", "Faithful is not correct. Also check the facts that a right answer must have."]}, {"dur": 14.747, "beats": [{"t": 0.5, "d": 3.537, "text": "One sheet has the score of the search and the score of the answer."}, {"t": 4.787, "d": 3.708, "text": "Both halves have a bad score, so the first repair is in the search."}, {"t": 9.245, "d": 4.202, "text": "If only the answer has a bad score, the repair is in the prompt or the model."}], "rule": ["warn", "Watch out", "A right answer after a bad search is luck. Repair the search too."]}, {"dur": 16.323, "beats": [{"t": 0.5, "d": 3.956, "text": "Then the customer asks about the weather, and no help text fits."}, {"t": 5.206, "d": 4.774, "text": "A limit stops the weak texts, and the bot says that it does not know."}, {"t": 10.731, "d": 4.292, "text": "If this limit is too high, it also stops the texts for real questions."}], "rule": ["tip", "Tip", "Count the real questions with a right text, and the strange ones with no text."]}, {"dur": 12.718, "beats": [{"t": 0.5, "d": 3.678, "text": "You need more test questions, so a model writes some from each text."}, {"t": 4.928, "d": 2.361, "text": "Code drops the copies, and you read a sample."}, {"t": 8.04, "d": 3.378, "text": "Now you can test each change of the search with many questions."}], "rule": ["next", "Rule", "Tune on one half of the texts, and report on the other half."]}]} };
  window.LESSON_STAGE = keep;
})();
