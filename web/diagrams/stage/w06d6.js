/* w06d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d6 · Build: improve your bot: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w06d6.tour.json). Helen -(-V)-> Bot -(U)-> Model. The pieces of a turn are a ring on the grid:
   Bot -(-U)-> Rewriter -(-V)-> Filter and search -(U)-> Gate 1 -(V)-> Bot. In steps 3 and 4 the ring is a test: the same questions go to
   two searches, and the score stands at the place of the model. In step 5 the log stands at the place of gate 1. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under the name of its object.
  var FORM = {
    wide: { viewBox: [-270, -210, 492, 366], edge: [-264, 214],
      at: { app: [42, -35], cust: [168, -98], llm: [168, 28], up: [-84, -98], far: [-210, -35], low: [-84, 28] },
      ask: [104, -178, 190, 'bl'], bot: [26, -126, 190, 'br'] },
    phone: { viewBox: [-180, -206, 360, 400], edge: [-174, 174],
      at: { app: [0, -21], cust: [-124, 41], llm: [124, 41], up: [124, -83], far: [0, -145], low: [-124, -83] },
      ask: [-92, 154, 130, 'tl'], bot: [92, 154, 130, 'tr'] }
  };
  var STEPS = ['Six pieces, never together', 'One turn, two gates', 'Numbers before and after', 'Keyword or hybrid', 'One line per turn']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 4, 4, 3, 3], ALL = ['ca', 'al', 'au', 'uf', 'fl', 'la'];
  var HOT = [[[], [], ALL], [['ca', 'au'], ['uf'], ['fl', 'la'], ['al', 'ca']], [['fu', 'fl'], ['ua', 'la', 'al'], ['ua', 'la', 'al'], ['fl', 'la', 'al']],
    [['ca'], ['fu', 'ua'], ['fl', 'la', 'al']], [['ag'], ['ag', 'au'], ['ag']]];
  var HI = [[['up', 'far', 'low'], ['cust'], ['app']], [['up'], ['far'], ['low'], ['llm']], [['far', 'cust'], ['llm'], ['llm'], ['low']], [['cust'], ['up'], ['low']], [['low'], ['up'], ['low']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var test = s === 2 || s === 3, log = s === 4, g = function (kind, k) { return G[kind](F.at[k][0], F.at[k][1]); };
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g(test ? 'gauge' : 'model', 'llm'), up: g(test ? 'lens' : 'model', 'up'), far: g(test ? 'docs' : 'vdb', 'far'), low: g(test ? 'lens' : log ? 'ledger' : 'gate', 'low') };
    var N = { app: test ? 'Your test' : 'Your bot', cust: 'Helen', llm: test ? 'Score' : 'Chat model', up: s === 2 ? 'First search' : s === 3 ? 'Keyword' : 'Rewriter', far: test ? 'Questions' : 'Filter, search', low: s === 2 ? 'New search' : s === 3 ? 'Hybrid' : log ? 'Log' : 'Gate 1' };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('ca', 'cust', 'app', 'both') + link('al', 'app', 'llm', test ? 'end' : 'both') +
      (test ? link('fu', 'far', 'up') + link('ua', 'up', 'app') + link('fl', 'far', 'low') + link('la', 'low', 'app')
        : link('au', 'app', 'up', log ? 'both' : 'end') + link('uf', 'up', 'far', log ? 'both' : 'end') + (log ? link('ag', 'app', 'low') : link('fl', 'far', 'low') + link('la', 'low', 'app')));
    var p = function (k, o) { return Object.assign({ x: O[k].x, y: O[k].y, highlight: hi[k] }, o || {}); };
    var ents = (test ? D.Form(p('far', { y: O.far.y - 30, title: 'Test', rows: [{}, {}, {}], enter: s === 2 && now(0) })) : D.VectorDB(p('far', { highlight: hi.far && !(phone && s === 0), hit: s === 1 && at(1) ? ['#A6D097'] : null }))) +
      (test ? D.Lens(p('up', { highlight: false })) + D.Lens(p('low', { highlight: false, mat: 'green' })) : D.Model(p('up', { mat: 'purple', glow: hi.up })) +
        (log ? D.Ledger(p('low', { rows: 5 + b, enter: now(0) })) : D.Gate(p('low', { state: s === 1 && at(3) || s === 0 ? 'open' : 'closed' })))) +
      D.App(p('app')) + (test ? D.Gauge(p('llm', { value: s === 3 ? [.5, .85, .15][b] : b < 3 ? .5 : .3, enter: s === 2 && now(0) })) : D.Model(p('llm', { glow: hi.llm }))) +
      D.Person(p('cust', { role: 'customer', cut: 'bob', glasses: true, wears: 'cardigan', hair: '#C3C6CB', shirt: '#7C93A3', skin: 'light', face: phone ? 'right' : 'left' }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object (phone: above the search, because the bot is under it), and it ends before the edge of the frame
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.edge[0] + w, Math.min(O[k].x, F.edge[1] - w)), y: phone && k === 'far' && !test ? O.far.y - 44 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    // a dot runs along each link of the list, one after the other: 'id' forward, '-id' back
    var run = function (list) { list.forEach(function (x, i) { var back = x[0][0] === '-', id = back ? x[0].slice(1) : x[0]; pk += K({ id: 'p' + i, kind: x[1] }); anims.push([id, 'p' + i, { duration: 800, delay: 800 * (x[2] == null ? i : x[2]), back: back }]); }); };
    if (s === 0) {
      ['up', 'far', 'low'].forEach(function (k) { over += note(k, 'test passed', 'mint', 0); });
      if (at(1)) over += say(F.ask, 'And on weekends?', 'ask', 1) + (b < 2 ? note('app', 'never as one', 'danger', 1) : note('app', 'runs all pieces', 'mint', 2));
      if (now(2)) run([['ca', 'req'], ['au', 'req'], ['uf', 'req'], ['fl', 'msg'], ['la', 'msg'], ['al', 'msg'], ['-al', 'back'], ['-ca', 'back']]);
    }
    if (s === 1) {
      over += say(F.ask, 'And on weekends?', 'ask', 0) + note('up', 'full question', 'violet', 0);
      if (at(1)) over += note('far', 'what she can read', 'sand', 1);
      if (at(2)) over += note('low', 'similar enough?', 'sand', 2);
      if (at(3)) over += note('llm', 'gate 2: names ok', 'mint', 3) + say(F.bot, 'Next business day.', 'good', 3);
      if (now(0)) run([['ca', 'req'], ['au', 'req']]);
      if (now(1)) run([['uf', 'req']]);
      if (now(2)) run([['fl', 'msg'], ['la', 'msg']]);
      if (now(3)) run([['al', 'msg'], ['-al', 'back'], ['-ca', 'back']]);
    }
    if (s === 2) {
      over += say(F.ask, 'What does R02 mean?', 'ask', 0) + note('far', 'same for both', 'sand', 0);
      if (at(1)) over += b < 2 ? note('llm', 'in the first 4?', 'violet', 1) : note('llm', 'how high?', 'violet', 2);
      if (at(3)) over += note('low', 'plus one piece', 'mint', 3);
      if (now(0)) run([['fu', 'req', 0], ['fl', 'req', 0]]);
      if (now(1) || now(2)) run([['ua', 'msg', 0], ['la', 'msg', 0], ['al', 'back', 1]]);
      if (now(3)) run([['fl', 'req'], ['la', 'msg'], ['al', 'back']]);
    }
    if (s === 3) {
      over += say(F.ask, 'What is the fee for an overdue bill?', 'ask', 0);
      if (at(1)) over += note('up', at(2) ? '5 of 8' : 'finds nothing', 'danger', 1);
      if (now(1)) over += say(F.bot, 'I do not know.', 'bad', 1);
      if (at(2)) over += note('low', '8 of 8', 'mint', 2) + say(F.bot, 'The late fee is $25.', 'good', 2);
      if (now(0)) run([['ca', 'req']]);
      if (now(1)) run([['fu', 'req'], ['ua', 'poison']]);
      if (now(2)) run([['fl', 'req'], ['la', 'msg'], ['al', 'back']]);
    }
    if (log) {
      over += say(F.ask, 'And on weekends?', 'ask', -1) + note('low', at(2) ? 'chunks, seconds' : 'one line per turn', at(2) ? 'mint' : 'sand', at(2) ? 2 : 0);
      if (at(1)) over += note('up', 'wrong topic?', 'danger', 1) + say(F.bot, 'Close it on Monday.', 'bad', 1);
      if (now(0) || now(2)) run([['ag', 'msg']]);
      if (now(1)) run([['-au', 'req'], ['ag', 'msg']]);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The pieces of the bot passed their own tests. One program now runs them as one bot.', 'The question of Helen goes to the rewriter, to the filter and the search, and to gate 1. Then the model answers with the names of its chunks, and gate 2 checks them.', 'The first search and the new search get the same questions, and a score compares them.', 'A question says overdue, and the docs say late. The keyword search finds nothing, and hybrid search finds the right text.', 'Each turn writes one line into a log. The line shows the question that the search got, the chunks, the gate and the seconds.'][s] };
  }
  window.LESSON_STAGE = { id: 'w06d6', title: 'Build: improve your bot', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['texts', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.648, "beats": [{"t": 0.5, "d": 3.261, "text": "Six pieces of your bot each passed their own test."}, {"t": 4.511, "d": 3.038, "text": "But Helen meets the whole bot, and nobody ran the pieces together."}, {"t": 8.299, "d": 4.049, "text": "So one new program now calls all the pieces, one after the other."}], "rule": ["insight", "Key idea", "Good pieces do not prove a good bot. Run the whole turn."]}, {"dur": 19.141, "beats": [{"t": 0.5, "d": 4.272, "text": "Helen types a follow-up, and the rewriter makes a full question from it."}, {"t": 5.522, "d": 3.912, "text": "The filter keeps the chunks that she can read, and the search ranks them."}, {"t": 10.183, "d": 3.129, "text": "Gate 1 stops the turn if no chunk is similar enough."}, {"t": 14.062, "d": 3.778, "text": "The model names its chunks, and gate 2 checks these names."}], "rule": ["warn", "The trap", "A bad rewrite at the start changes everything that the search sees."]}, {"dur": 19.677, "beats": [{"t": 0.5, "d": 5.581, "text": "Is this bot better? Give the first search and the new search the same questions."}, {"t": 6.831, "d": 3.832, "text": "One number says how often the right text is in the first 4."}, {"t": 11.413, "d": 3.744, "text": "A second number says how high the right text stands."}, {"t": 15.907, "d": 2.47, "text": "Then add one piece at a time, and count again."}], "rule": ["next", "Rule", "Add one feature at a time, and measure after each. Keep what moved the numbers."]}, {"dur": 17.231, "beats": [{"t": 0.5, "d": 3.607, "text": "Now Helen says overdue, but the docs say late."}, {"t": 4.857, "d": 4.145, "text": "The keyword search finds nothing, so the bot does not know the answer."}, {"t": 9.753, "d": 6.179, "text": "Hybrid search finds the right text for 8 of 8 questions, and keyword search for 5."}], "rule": ["insight", "Key idea", "Hybrid search wins where the words of the user and the docs differ."]}, {"dur": 14.111, "beats": [{"t": 0.5, "d": 2.821, "text": "Each turn also writes one line into a log."}, {"t": 4.071, "d": 3.863, "text": "If Helen gets a wrong answer, the line shows what the search really got."}, {"t": 8.683, "d": 4.127, "text": "It also shows the chunks, the gate that refused, and the seconds."}], "rule": ["tip", "Tip", "Keep the log. Your test set grows from it."]}]} };
  window.LESSON_STAGE = keep;
})();
