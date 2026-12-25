/* w04d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d2 · Few-shot examples: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w04d2.tour.json). The program is the hub: Jack -(-V)-> Program; Program -(U)-> Model; Rules -(U)-> Program; Examples -(-V)-> Program.
   In step 2 the two papers are the system prompt and the chat, and in step 6 the test messages take the place of the rules. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // say: the two bubbles of the model, [x, y, wrap width, tail]. note: the places of the notes of an object, [x, y, direction of the next note].
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 368], app: [-20, -28], jack: [120, 42], mod: [120, -98], rul: [-160, -98], ex: [-160, 42],
      say: [[98, -184, 200, 'none'], [98, -147, 200, 'br']], note: { mod: [120, -136, -1], rul: [-160, -128, -1], ex: [-160, 143, 1], app: [-20, 65, 1] } },
    phone: { viewBox: [-180, -160, 360, 372], app: [0, 0], jack: [-124, 62], mod: [124, 62], rul: [124, -62], ex: [-124, -62],
      say: [[84, 187, 170, 'none'], [84, 151, 170, 'tr']], note: { mod: [104, 138, 1], rul: [108, -94, -1], ex: [-100, -94, -1], app: [0, 93, 1] } }
  };
  var STEPS = ['Show one solved example', 'Two places for the examples', 'The model copies accidents', 'Pick examples that differ', 'How many examples', 'A small test decides']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3, 3];
  var HOT = [[['ja'], ['ra', 'am'], ['ea'], ['ea', 'am']], [['ra'], ['ea'], ['ra', 'ea', 'am']], [['ea'], ['am'], ['ea', 'am']], [['ea'], ['ea'], ['ea', 'am']], [['ea'], ['ea'], ['am']], [['ra'], ['ea', 'am'], ['ea', 'am']]];
  var HI = [[['jack'], ['rul'], ['ex'], ['mod']], [['rul'], ['ex'], ['rul', 'ex']], [['ex'], ['mod'], ['ex', 'mod']], [['ex'], ['ex'], ['mod']], [['ex'], ['ex'], ['mod']], [['rul'], ['ex'], ['ex']]];
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var MIA = row('Mia'), LEA = row('Lea'), BEN = row('Ben'), ELI = row('Eli');

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, test = s === 5, hasEx = s > 0 || at(2);
    var O = { app: g('app', 'app'), jack: g('person', 'jack'), mod: g('model', 'mod'), rul: g(test ? 'docs' : 'form', 'rul') };
    if (hasEx) O.ex = g('form', 'ex');
    var N = { app: 'Program', jack: 'Jack', mod: 'Model', rul: s === 1 ? (phone ? 'System' : 'System prompt') : test ? 'Test messages' : 'Rules', ex: s === 1 ? 'Chat' : s < 3 ? 'Solved example' : 'Examples' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('ra', 'rul', 'app') + link('ea', 'ex', 'app') + link('ja', 'jack', 'app', 'both') + link('am', 'app', 'mod', 'both');
    var rules = s === 1 ? [{}, {}].concat([row('Mia')]) : s === 0 && b < 1 ? [{ short: true }] : s === 0 ? [{}, {}, { short: true }, {}, {}] : [{}];
    var exs = s === 1 ? (at(1) ? [row('Mia', ''), row('label', '')] : [{}]).concat(at(2) ? [row('new')] : [])
      : s < 3 ? [row('Mia'), row('absent'), row('call', s === 2 && at(2) ? 'bad' : '')] : s === 3 ? [MIA, LEA] : s === 4 ? (b === 2 ? [] : b === 1 ? [MIA, LEA, BEN, ELI, {}] : [MIA, LEA, BEN]) : [MIA, LEA].concat(at(1) ? [BEN] : [], at(2) ? [ELI] : []);
    var odd = s === 0 && b === 1 || s === 2 && at(1) || test && b === 1;
    var ents = (test ? D.Docs({ x: O.rul.x, y: O.rul.y, highlight: hi.rul }) : D.Form({ x: O.rul.x, y: O.rul.y, rows: rules, highlight: hi.rul })) +
      D.Model({ x: O.mod.x, y: O.mod.y, mat: odd ? 'orange' : 'blue', highlight: hi.mod, glow: hi.mod }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (O.ex ? D.Form({ x: O.ex.x, y: O.ex.y, rows: exs, highlight: hi.ex, enter: s === 0 && now(2) }) : '') +
      D.Person({ x: O.jack.x, y: O.jack.y, role: 'customer', cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', wears: 'hoodie', legs: '#4A5568', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.jack });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (i, text, tone, k) { var w = F.say[i]; return S({ x: w[0], y: w[1], text: text, tone: tone, tail: w[3], max: w[2], hold: phone, enter: now(k) }); };
    // line: 0 or 1, for a second note of the same object
    var note = function (k, text, tone, from, line) {
      var w = F.note[k], half = D.measure(text) * 11.5 * .9 / 10.5 / 2 + 8, edge = phone ? [-156, 156] : [-202, 180], x = Math.max(edge[0] + half, Math.min(edge[1] - half, w[0]));   // a long note does not pass the names
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: w[1] + w[2] * 23 * (line || 0), text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var ask = function (back) { go('am', 'q', 'req'); go('am', 'a', back || 'back', { back: true, delay: 1000 }); };
    if (s === 0) {
      if (b === 1) { over += say(0, 'Noah Injury Report', 'bad', 1) + say(1, 'Finn: missing trip', 'bad', 1) + note('rul', 'ten rules', 'sand', 1); ask('poison'); }
      if (at(2)) over += note('ex', 'message + label', 'violet', 2);
      if (at(3)) { over += say(0, 'Noah | injured | cancel', 'good', 3) + say(1, 'Tim | supplies | inform', 'good', 3); ask(); }
      if (now(0)) go('ja', 'm', 'req');
      if (now(2)) go('ea', 'e', 'msg');
    }
    if (s === 1) {
      over += note('rul', 'place 1: in the rules', 'violet', 0);
      if (at(1)) over += note('ex', 'place 2: an earlier turn', 'violet', 1);
      if (at(2)) over += note('app', 'the new message is last', 'mint', 2);
      if (now(0)) go('ra', 'e', 'msg');
      if (now(1)) go('ea', 'e', 'msg');
      if (now(2)) ask();
    }
    if (s === 2) {
      over += note('ex', 'this parent wants a call', 'sand', 0);
      if (at(1)) over += note('mod', '46 of 50: a third part', 'danger', 1);
      if (now(0)) go('ea', 'e', 'msg');
      if (now(1)) ask('poison');
      if (now(2)) { go('ea', 'e', 'poison'); go('am', 'q', 'poison', { delay: 1000 }); }
    }
    if (s === 3) {
      over += note('ex', b < 1 ? 'a second example' : 'one call, one without', b < 1 ? 'violet' : 'sand', b < 1 ? 0 : 1);
      if (at(2)) { over += note('mod', 'two examples: 36 of 50', 'mint', 2) + note('mod', 'one example: 1 of 50', 'danger', 2, 1); ask(); }
      if (b < 2) go('ea', 'e', 'msg');
    }
    if (s === 4) {
      if (b < 2) over += note('ex', b ? 'Eugene Yan: 12 or more' : 'Anthropic: 3 to 5', 'violet', b);
      else over += note('ex', 'often none', 'violet', 2) + note('mod', 'it thinks first', 'sand', 2);
      if (b < 2) go('ea', 'e', 'msg'); else ask();
    }
    if (test) {
      over += note('rul', 'never in the prompt', 'sand', 0);
      if (at(1)) over += note('ex', b < 2 ? 'a third, with a call' : 'a fourth, without a call', 'violet', b) +
        note('mod', b < 2 ? 'calls: 11 of 15' : 'calls: 10 of 15', 'mint', b, 1) + note('mod', b < 2 ? 'short labels: 24 of 50' : 'short labels: 43 of 50', b < 2 ? 'danger' : 'mint', b);
      if (now(0)) go('ra', 't', 'req'); else { go('ea', 'e', 'msg'); go('am', 'a', b < 2 ? 'poison' : 'back', { back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The program of Jack sends messages and rules to a model. With one solved example, the labels have the same form.', 'The solved example stands in the system prompt or in the chat. The new message is last.', 'The label of the example has a third part, and 46 of 50 new labels copy it.',
        'With a second, different example, 36 of 50 labels are right.', 'Three sources give three numbers: 3 to 5, 12 or more, and often none.', 'Test messages stay out of the prompt. With four examples, 43 of 50 short labels and 10 of 15 calls are right.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d2', title: 'Few-shot examples', level: 'Beginner',
    legend: [['message', '#f3b47f'], ['label', '#9fd28f'], ['example', '#efb041', 1], ['copied fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.943, "beats": [{"t": 0.5, "d": 3.31, "text": "Jack wants one short label for each message of the parents."}, {"t": 4.56, "d": 3.265, "text": "He gives the model ten rules, but each label has another form."}, {"t": 8.575, "d": 4.373, "text": "So he adds one solved example: a message with its right label."}, {"t": 13.698, "d": 2.945, "text": "Now 48 of 50 labels have the same form."}], "rule": ["insight", "Key idea", "The model continues the pattern on the page. So show the form that you want."]}, {"dur": 14.054, "beats": [{"t": 0.5, "d": 3.593, "text": "The example can stand in the system prompt, next to the rules."}, {"t": 4.843, "d": 3.777, "text": "Or it can be an earlier turn of the chat: a message and its reply."}, {"t": 9.371, "d": 3.383, "text": "In both places, the real message of the parent comes last."}], "rule": ["warn", "The trap", "Do not end the list with a reply that you wrote. Current Claude models reject it."]}, {"dur": 15.517, "beats": [{"t": 0.5, "d": 4.501, "text": "The example has a third part, call back, because that parent asked for a call."}, {"t": 5.751, "d": 4.977, "text": "Nobody asks for a call in the new messages, but 46 of 50 labels get a third part."}, {"t": 11.478, "d": 2.739, "text": "The model copied the form, together with the accident."}], "rule": ["warn", "Rule", "The model copies everything in your examples. Choose them with care."]}, {"dur": 15.035, "beats": [{"t": 0.5, "d": 3.942, "text": "Jack adds a second example, from a parent who wants no call."}, {"t": 5.192, "d": 4.179, "text": "The two examples differ in the third part, so it no longer looks like a rule."}, {"t": 10.121, "d": 3.614, "text": "Right labels go from 1 to 36 of 50."}], "rule": ["tip", "Tip", "Look at the wrong labels first. Then pick examples for those cases."]}, {"dur": 14.396, "beats": [{"t": 0.5, "d": 4.667, "text": "How many examples does Jack need? Anthropic says three to five."}, {"t": 5.917, "d": 3.406, "text": "An engineer, Eugene Yan, uses at least twelve."}, {"t": 10.072, "d": 3.023, "text": "A model that thinks before it answers often needs none."}], "rule": ["insight", "Key idea", "They tested different models with different tasks. No number is right for each case."]}, {"dur": 14.952, "beats": [{"t": 0.5, "d": 3.813, "text": "So Jack keeps some messages for a test, and they never go into the prompt."}, {"t": 5.063, "d": 4.392, "text": "A third example repairs the calls, but the right short labels go down to 24."}, {"t": 10.205, "d": 3.447, "text": "A fourth example, without a call, brings them up to 43."}], "rule": ["next", "Rule", "Run the same test again when you change the prompt or the model."]}]} };
  window.LESSON_STAGE = keep;
})();
