/* w06d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d5 · Where RAG breaks: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w06d5.tour.json). Leo, the developer, -(-V)-> Bot -(U)-> Chat model. The way of the text is a ring on the grid:
   Bot -(-U)-> Search -(-V)-> Index -(U)-> text in the prompt -(V)-> Bot. The text in the prompt appears in step 2, because then Leo
   looks at it. In step 5 it is a table. In step 6 the search gets a gate: the filter by user. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under the name of its object.
  var FORM = {
    wide: { viewBox: [-270, -210, 492, 366], edge: [-264, 214],
      O: { app: G.app(42, -35), leo: G.person(168, -98), llm: G.model(168, 28), find: G.lens(-84, -98), vdb: G.vdb(-210, -35), txt: G.docs(-84, 28) },
      ask: [104, -178, 190, 'bl'], bot: [26, -126, 190, 'br'] },
    phone: { viewBox: [-180, -206, 360, 412], edge: [-174, 174],
      O: { app: G.app(0, -21), leo: G.person(-124, 41), llm: G.model(124, 41), find: G.lens(124, -83), vdb: G.vdb(0, -145), txt: G.docs(-124, -83) },
      ask: [-92, 177, 130, 'tl'], bot: [92, 177, 130, 'tr'] }
  };
  var STEPS = ['The bot gives an old time', 'Look at the prompt first', 'Two pages for one fact', 'A question with two facts', 'A row without its header', 'A staff page for a customer', 'Find the place that failed']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 4], RING = ['af', 'fi', 'it', 'ta'];
  var HOT = [[['cb'].concat(RING), ['cb'], ['bl']], [['it', 'ta'], ['it'], ['ta', 'bl']], [['fi'], ['it', 'ta', 'bl', 'cb'], RING.concat('bl', 'cb')],
    [['cb', 'af'], ['fi', 'it'], RING], [['cb', 'af', 'fi', 'it'], ['ta', 'bl', 'cb'], ['it', 'ta', 'bl', 'cb']], [['cb', 'af'], ['fi', 'it', 'ta', 'bl'], RING], [['it', 'ta'], ['ta', 'bl'], ['af', 'fi'], RING.concat('bl', 'cb')]];
  var HI = [[['app'], ['leo'], ['llm']], [['txt'], ['txt'], ['llm']], [['vdb'], ['llm'], ['vdb']], [['leo'], ['txt'], ['find']], [['txt'], ['txt'], ['txt']], [['leo'], ['txt', 'llm'], ['find']], [['txt'], ['llm'], ['vdb'], ['leo']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var table = s === 4, gate = s === 5 && at(2), seen = s > 0;
    if (table) O.txt = G.table(O.txt.x, O.txt.y, at(2) ? 1 : 0, 3);
    if (gate) O.find = G.gate(O.find.x, O.find.y);
    var N = { app: 'Support bot', leo: 'Leo', llm: 'Chat model', find: gate ? 'Filter and search' : 'Search', vdb: 'Index', txt: table ? at(2) ? 'Fee table' : 'One row' : 'Prompt text' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    if (!seen) delete O.txt;
    var links = link('cb', 'leo', 'app', 'both') + link('bl', 'app', 'llm', 'both') + link('af', 'app', 'find', seen ? 'end' : 'both') + link('fi', 'find', 'vdb', seen ? 'end' : 'both') + link('it', 'vdb', 'txt') + link('ta', 'txt', 'app');
    var bad = s < 2 || s === 2 && b < 2 || s === 4 && now(1), hit = s === 5 ? ['#EDB689'] : ['#A6D097'];
    var ents = D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: s === 2 && b < 2 ? ['#EDB689', '#A6D097'] : hit }) +
      (gate ? D.Gate({ x: O.find.x, y: O.find.y, state: 'closed', highlight: hi.find, enter: true }) : D.Lens({ x: O.find.x, y: O.find.y })) +
      (!seen ? '' : table ? D.Table({ x: O.txt.x, y: O.txt.y, rows: 1, cols: 3, header: at(2), hl: 0, highlight: hi.txt, enter: now(0) || now(2) }) : D.Docs({ x: O.txt.x, y: O.txt.y, count: s === 1 || s === 3 ? 4 : null, highlight: hi.txt, enter: s === 1 && now(0) })) +
      D.App({ x: O.app.x, y: O.app.y }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.leo.x, y: O.leo.y, role: 'customer', cut: 'short', glasses: true, wears: 'shirt', hair: '#8C9099', shirt: '#36425C', legs: '#2F3A52', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.leo });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object (phone: above the index, because the bot is under it), and it ends before the edge of the frame
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.edge[0] + w, Math.min(O[k].x, F.edge[1] - w)), y: phone && k === 'vdb' ? O.vdb.y - 44 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    // a dot runs along each link of the list, one after the other: 'id' forward, '-id' back
    var run = function (list) { list.forEach(function (x, i) { var back = x[0][0] === '-', id = back ? x[0].slice(1) : x[0]; pk += K({ id: 'p' + i, kind: x[1] }); anims.push([id, 'p' + i, { duration: 800, delay: 800 * i, back: back }]); }); };
    if (s === 0) {
      over += say(F.bot, 'Before 8 pm.', 'bad', 0);
      if (at(1)) over += say(F.ask, 'Issue 88: a wrong cutoff time', 'ask', 1);
      if (at(2)) over += note('llm', 'new rule, still 8 pm', 'danger', 2);
      if (now(0)) run([['cb', 'req'], ['af', 'req'], ['-af', 'msg'], ['bl', 'msg'], ['-bl', 'back'], ['-cb', 'back']]);
      if (now(2)) run([['bl', 'msg'], ['-bl', 'back']]);
    }
    if (s === 1) {
      over += say(F.ask, 'What did the model get?', 'ask', 0);
      if (at(1)) over += note('txt', 'an old page: 8 pm', 'danger', 1);
      if (at(2)) over += note('llm', 'not the fault', 'mint', 2);
      if (now(0)) run([['it', 'msg']]);
      if (now(2)) run([['ta', 'msg'], ['bl', 'msg']]);
    }
    if (s === 2) {
      over += say(F.ask, at(2) ? 'The test passes.' : 'Two pages for one time?', 'ask', at(2) ? 2 : 0);
      over += b < 2 ? note('vdb', '8 pm and 6 pm', 'danger', 0) : note('vdb', 'only 6 pm', 'mint', 2);
      if (now(1)) over += say(F.bot, '8 pm, or 6 pm.', 'bad', 1);
      if (at(2)) over += say(F.bot, 'Before 6 pm.', 'good', 2);
      if (now(1)) run([['it', 'msg'], ['ta', 'msg'], ['bl', 'msg'], ['-bl', 'back'], ['-cb', 'back']]);
      if (now(2)) run([['af', 'req'], ['fi', 'req'], ['it', 'msg'], ['ta', 'msg'], ['bl', 'msg'], ['-bl', 'back'], ['-cb', 'back']]);
    }
    if (s === 3) {
      over += say(F.ask, 'Issue 91: half of an answer', 'ask', 0);
      if (at(1)) over += b < 2 ? note('txt', 'one fact is missing', 'danger', 1) : note('txt', 'both facts', 'mint', 2);
      if (at(2)) over += note('find', 'two questions', 'violet', 2);
      if (now(0)) run([['cb', 'req'], ['af', 'req']]);
      if (now(1)) run([['fi', 'req'], ['it', 'msg']]);
      if (now(2)) run([['af', 'req'], ['fi', 'req'], ['it', 'msg'], ['ta', 'msg']]);
    }
    if (table) {
      over += say(F.ask, 'Issue 93: a wrong fee', 'ask', 0);
      over += b < 2 ? note('txt', at(1) ? '3 of what?' : 'Debit card, 3', at(1) ? 'danger' : 'sand', b) : note('txt', '3 is a fee in dollars', 'mint', 2);
      if (at(1)) over += b < 2 ? say(F.bot, 'It is free.', 'bad', 1) : say(F.bot, 'The fee is $3.', 'good', 2);
      if (now(0)) run([['cb', 'req'], ['af', 'req'], ['fi', 'req'], ['it', 'msg']]);
      if (now(1)) run([['ta', 'msg'], ['bl', 'msg'], ['-bl', 'back'], ['-cb', 'back']]);
      if (now(2)) run([['it', 'msg'], ['ta', 'msg'], ['bl', 'msg'], ['-bl', 'back'], ['-cb', 'back']]);
    }
    if (s === 5) {
      over += say(F.ask, 'Issue 95: a page of the staff', 'ask', 0);
      if (at(1)) over += b < 2 ? note('txt', 'only for the staff', 'danger', 1) : note('txt', 'pages for customers', 'mint', 2);
      if (at(2)) over += note('find', 'who can read it?', 'violet', 2);
      if (now(0)) run([['cb', 'req'], ['af', 'req']]);
      if (now(1)) run([['fi', 'req'], ['it', 'poison']]);
      if (now(2)) run([['af', 'req'], ['fi', 'req'], ['it', 'msg'], ['ta', 'msg']]);
    }
    if (s === 6) {
      over += say(F.ask, at(3) ? 'A test for each repair.' : 'Where is the right text?', 'ask', at(3) ? 3 : 0) + note('txt', 'read it first', 'violet', 0);
      if (at(1)) over += note('llm', phone ? 'instructions' : 'repair instructions', 'sand', 1);
      if (at(2)) over += note('vdb', phone ? 'missing? look here' : 'missing? look', 'sand', 2);
      if (now(0)) run([['it', 'msg']]);
      if (now(1)) run([['ta', 'msg'], ['bl', 'msg']]);
      if (now(2)) run([['af', 'req'], ['fi', 'req']]);
      if (now(3)) run([['af', 'req'], ['fi', 'req'], ['it', 'msg'], ['ta', 'msg'], ['bl', 'msg'], ['-bl', 'back'], ['-cb', 'back']]);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The support bot says 8 pm, but the limit is 6 pm. Leo, a developer, gets an issue. A stricter rule does not help.', 'The search brings text from the index to the model. All of it is from an old page.', 'The index holds an old page and a new page, so the answers change. With only the new page, the answer is right.', 'One question needs two facts, and the search brings only one of them. Two short questions bring both.', 'A row of a table without its header gives a wrong answer. With the header, the answer is right.', 'The search brings a staff page to a customer. A filter by user before the search keeps it out.', 'Leo looks for the fault: first in the prompt text, then in the index. Each repair gets a test.'][s] };
  }
  window.LESSON_STAGE = { id: 'w06d5', title: 'Where RAG breaks', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['texts', '#efb041', 1], ['staff text', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.262, "beats": [{"t": 0.5, "d": 4.956, "text": "A customer asks the bot for the cutoff time, and it says 8 pm."}, {"t": 6.206, "d": 4.11, "text": "But the limit is now 6 pm, so Leo, a developer, gets an issue."}, {"t": 11.067, "d": 2.895, "text": "He writes a stricter rule, and the model still says 8 pm."}], "rule": ["warn", "The trap", "The instructions are easy to edit, but the fault is often in another place."]}, {"dur": 13.512, "beats": [{"t": 0.5, "d": 3.27, "text": "So Leo looks at the text that the search brought to the model."}, {"t": 4.52, "d": 3.544, "text": "All four pieces come from one page, and one of them says 8 pm."}, {"t": 8.814, "d": 3.398, "text": "The model gets the old page, so it cannot know the new time."}], "rule": ["next", "Rule", "Read the text in the prompt before you change the instructions."]}, {"dur": 14.617, "beats": [{"t": 0.5, "d": 3.355, "text": "In the index, the old page lies next to the new page."}, {"t": 4.605, "d": 3.887, "text": "The search brings one page or the other, and the bot changes its answer."}, {"t": 9.242, "d": 4.075, "text": "Leo writes a test and deletes the old page, and then the test passes."}], "rule": ["insight", "Key idea", "Two pages for one fact give two answers. Keep one page."]}, {"dur": 16.295, "beats": [{"t": 0.5, "d": 5.197, "text": "The next question needs two facts: what a code means, and if AutoPay goes on."}, {"t": 6.447, "d": 4.043, "text": "The search brings four pieces, and one of the facts is at place 5."}, {"t": 11.24, "d": 3.755, "text": "Leo splits the question, and each short search brings its fact first."}], "rule": ["tip", "Tip", "Split the question, search for each half, and answer with all the pieces."]}, {"dur": 14.609, "beats": [{"t": 0.5, "d": 4.897, "text": "Then a customer asks for a debit card fee, and the search brings one table row."}, {"t": 6.147, "d": 3.158, "text": "The row says 3, but its header is in another piece."}, {"t": 10.055, "d": 3.254, "text": "With the header in each piece, the answer is right each time."}], "rule": ["warn", "The trap", "A piece of a table without its header is only a list of numbers."]}, {"dur": 15.661, "beats": [{"t": 0.5, "d": 4.457, "text": "A customer asks about a fee, and the bot shows a page of the staff."}, {"t": 5.707, "d": 4.309, "text": "The page went from the index into the prompt, and from there to the customer."}, {"t": 10.766, "d": 3.595, "text": "So the code now removes such pages before the search ranks the others."}], "rule": ["warn", "Rule", "Filter by user before the ranking. A rule in the prompt is not a control."]}, {"dur": 17.82, "beats": [{"t": 0.5, "d": 3.486, "text": "For the next wrong answer, Leo reads the text in the prompt first."}, {"t": 4.736, "d": 3.897, "text": "If the right text is there, he repairs the instructions of the model."}, {"t": 9.383, "d": 3.124, "text": "If the text is not there, he looks for it in the index."}, {"t": 13.257, "d": 3.263, "text": "And each repair gets a test, so that the fault cannot come back."}], "rule": ["next", "Rule", "First the prompt, then the index. Change something only after that."]}]} };
  window.LESSON_STAGE = keep;
})();
