/* w04d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d2 · Few-shot examples: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w04d2.tour.json). The program is the hub: Jack -(-V)-> Program; Program -(U)-> Model; Rules -(U)-> Program; Examples -(-V)-> Program.
   In step 4 the two papers are the system prompt and the chat, and in step 6 the test changes take the place of the rules. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // say: the two bubbles of the model, [x, y, wrap width, tail]. note: the places of the notes of an object, [x, y, direction of the next note].
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 368], app: [-20, -28], jack: [120, 42], mod: [120, -98], rul: [-160, -98], ex: [-160, 42],
      say: [[98, -184, 200, 'none'], [98, -147, 200, 'br']], note: { mod: [120, -136, -1], rul: [-160, -128, -1], ex: [-160, 143, 1], app: [-20, 65, 1] } },
    phone: { viewBox: [-180, -160, 360, 372], app: [0, 0], jack: [-124, 62], mod: [124, 62], rul: [124, -62], ex: [-124, -62],
      say: [[84, 187, 170, 'none'], [84, 151, 170, 'tr']], note: { mod: [104, 138, 1], rul: [108, -94, -1], ex: [-100, -94, -1], app: [0, 93, 1] } }
  };
  var STEPS = ['Show one solved example', 'The model copies accidents', 'Add examples that differ', 'Two places for the examples', 'How many examples', 'A small test decides', 'When to use examples', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3, 3, 3, 3];
  // the drawing of each step: 0 one example, 1 the two places, 2 the accident, 3 two examples, 4 how many, 5 the test, 6 when, 7 the habits
  var DRAW = [0, 2, 3, 1, 4, 5, 6, 7];
  var HOT = [[['ja'], ['ra', 'am'], ['ea'], ['ea', 'am']], [['ra'], ['ea'], ['ra', 'ea', 'am']], [['ea'], ['am'], ['ea', 'am']], [['ea'], ['ea'], ['ea', 'am']], [['ea'], ['ea'], ['am']], [['ra'], ['ea', 'am'], ['am']], [['ra', 'am'], ['ea'], ['ea', 'am']], [['ea'], ['am'], ['am']]];
  var HI = [[['jack'], ['rul'], ['ex'], ['mod']], [['rul'], ['ex'], ['rul', 'ex']], [['ex'], ['mod'], ['ex', 'mod']], [['ex'], ['ex'], ['mod']], [['ex'], ['ex'], ['mod']], [['rul'], ['ex'], ['app']], [['rul'], ['ex'], ['ex']], [['ex'], ['mod'], ['app']]];
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var MIA = row('feat'), LEA = row('test'), BEN = row('fix'), ELI = row('docs');

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var no = s; s = DRAW[s];
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, test = s === 5, hasEx = s === 6 ? at(1) : s > 0 || at(2);
    var O = { app: g('app', 'app'), jack: g('person', 'jack'), mod: g('model', 'mod'), rul: g(test ? 'docs' : 'form', 'rul') };
    if (hasEx) O.ex = g('form', 'ex');
    var N = { app: 'Program', jack: 'Jack', mod: 'Model', rul: s === 1 ? (phone ? 'System' : 'System prompt') : test ? 'Test changes' : 'Rules', ex: s === 1 ? 'Chat' : s === 0 || s === 2 ? 'Good message' : 'Examples' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('ra', 'rul', 'app') + link('ea', 'ex', 'app') + link('ja', 'jack', 'app', 'both') + link('am', 'app', 'mod', 'both');
    var rules = s === 1 ? [{}, {}].concat([row('feat')]) : s === 0 && b < 1 ? [{ short: true }] : s === 0 ? [{}, {}, { short: true }, {}, {}] : [{}];
    var exs = s === 1 ? (at(1) ? [row('input', ''), row('reply', '')] : [{}]).concat(at(2) ? [row('new')] : [])
      : s < 3 ? [row('feat', s === 2 && at(1) ? 'bad' : ''), row('text'), row('ticket', s === 2 && at(2) ? 'bad' : '')] : s === 3 ? (at(1) ? [MIA, LEA, BEN, ELI] : [MIA, LEA]) : s === 6 ? (at(2) ? [row('close'), row('close'), row('close')] : [MIA, LEA]) : s === 7 ? [MIA, LEA] : s === 4 ? (b === 2 ? [] : b === 1 ? [MIA, LEA, BEN, ELI, {}] : [MIA, LEA, BEN]) : at(1) ? [MIA, LEA, BEN, ELI] : [MIA, LEA];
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
      if (b === 1) { over += say(0, 'add csv save button', 'bad', 1) + say(1, 'fix mail timing to 9am', 'bad', 1) + note('rul', 'ten rules in the prompt', 'sand', 1); ask('poison'); }
      if (at(2)) over += note('ex', 'one example of the right form', 'violet', 2);
      if (at(3)) { over += say(0, 'feat(export): CSV', 'good', 3) + say(1, 'feat(api): rename', 'good', 3); ask(); }
      if (now(0)) go('ja', 'm', 'req');
      if (now(2)) go('ea', 'e', 'msg');
    }
    if (s === 1) {
      over += note('rul', 'place 1: in the rules', 'violet', 0);
      if (at(1)) over += note('ex', 'place 2: an earlier turn', 'violet', 1);
      if (at(2)) over += note('app', 'the new change is last', 'mint', 2);
      if (now(0)) go('ra', 'e', 'msg');
      if (now(1)) go('ea', 'e', 'msg');
      if (now(2)) ask();
    }
    if (s === 2) {
      over += note('ex', 'new feature, with a ticket', 'sand', 0);
      if (at(1)) over += note('mod', 'right kind: 12 of 50', 'danger', 1);
      if (at(2)) over += note('mod', 'invented tickets: 24 of 100', 'danger', 2, 1);
      if (now(0)) go('ea', 'e', 'msg'); else ask('poison');
    }
    if (s === 3) {
      over += note('ex', b < 1 ? 'a test, no ticket' : 'four kinds of changes', 'violet', b < 1 ? 0 : 1);
      if (at(2)) { over += note('mod', 'four examples: 25 of 50', 'mint', 2) + note('mod', 'one example: 12 of 50', 'danger', 2, 1); ask(); }
      if (b < 2) go('ea', 'e', 'msg');
    }
    if (s === 4) {
      if (b < 2) over += note('ex', b ? 'Eugene Yan: 12 or more' : 'Anthropic: 3 to 5', 'violet', b);
      else over += note('ex', 'often none', 'violet', 2) + note('mod', 'it thinks first', 'sand', 2);
      if (b < 2) go('ea', 'e', 'msg'); else ask();
    }
    if (test) {
      over += note('rul', 'never in the prompt', 'sand', 0);
      if (now(1)) over += note('rul', 'and a rule about tickets', 'sand', 1) + note('mod', 'invented: 32, before 17', 'danger', 1);
      if (at(2)) over += note('app', 'check the ticket', 'mint', 2) + note('mod', 'invented: 0', 'mint', 2);
      if (now(0)) go('ra', 't', 'req'); else if (now(1)) { go('ea', 'e', 'msg'); go('am', 'a', 'poison', { back: true, delay: 1000 }); } else ask();
    }
    if (s === 6) {
      if (now(0)) { over += note('rul', 'one short rule', 'violet', 0); go('ra', 'r', 'msg'); go('am', 'q', 'req', { delay: 1000 }); }
      if (now(1)) { over += note('ex', 'different kinds', 'violet', 1); go('ea', 'e', 'msg'); }
      if (at(2)) { over += note('ex', 'the most similar ones', 'violet', 2); go('ea', 'e', 'msg'); go('am', 'q', 'req', { delay: 1000 }); }
    }
    if (s === 7) {
      over += note('ex', 'fake names and numbers', 'mint', 0);
      if (at(1)) over += note('mod', 'a new model: test again', 'sand', 1);
      if (at(2)) over += note('app', 'check the content', 'mint', 2);
      if (now(0)) go('ea', 'e', 'msg'); else ask();
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[no].t + '. ' +
      ['The program of Jack sends changes and rules to a model. With one good message as an example, the commit messages have the same form.', 'The solved examples stand in the system prompt or in the chat. The new change is last.', 'The good message is about a new feature and has a ticket. The model copies both.',
        'Four examples show four kinds. The right kind goes from 12 to 25 of 50.', 'Three sources give three numbers: 3 to 5, 12 or more, and often none.', 'Test changes stay out of the prompt. A rule makes the invented tickets worse, and a check in code removes them.', 'First the rule alone, then two examples that differ, then the most similar ones from many cases.', 'Fake names in the examples, a new test for each new model, and a check of the content.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d2', title: 'Few-shot examples', level: 'Beginner',
    legend: [['change', '#f3b47f'], ['commit message', '#9fd28f'], ['example', '#efb041', 1], ['copied fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.093, "beats": [{"t": 0.5, "d": 2.849, "text": "Jack wants one form for the commit messages of his team."}, {"t": 4.099, "d": 4.176, "text": "He gives the model ten rules, but each message has another form."}, {"t": 9.025, "d": 2.342, "text": "So he adds one good message to the prompt."}, {"t": 12.117, "d": 2.676, "text": "Now 98 of 100 messages have the right form."}], "rule": ["insight", "Key idea", "The model continues the pattern on the page. So show the form that you want."]}, {"dur": 12.593, "beats": [{"t": 0.5, "d": 3.697, "text": "This good message is about a new feature, and it names a ticket."}, {"t": 4.947, "d": 3.046, "text": "The model now calls almost each change a feature."}, {"t": 8.743, "d": 2.55, "text": "It also writes ticket numbers that do not exist."}], "rule": ["warn", "Rule", "The model copies everything in your examples. Choose them with care."]}, {"dur": 17.094, "beats": [{"t": 0.5, "d": 6.215, "text": "Jack adds a second message, about a test and with no ticket. That is not enough."}, {"t": 7.465, "d": 3.837, "text": "So he adds two more: a repair and a help page."}, {"t": 12.052, "d": 3.742, "text": "Now 25 of 50 kinds are right, and before it was 12."}], "rule": ["tip", "Tip", "Look at the wrong results first. Then show an example of each kind."]}, {"dur": 14.436, "beats": [{"t": 0.5, "d": 3.389, "text": "The examples can stand in the system prompt, next to the rules."}, {"t": 4.639, "d": 5.058, "text": "Or each one is an earlier turn of the chat: an input and its reply."}, {"t": 10.447, "d": 2.689, "text": "In both places, the new change comes last."}], "rule": ["warn", "The trap", "Do not end the list with a reply that you wrote. Current Claude models reject it."]}, {"dur": 14.396, "beats": [{"t": 0.5, "d": 4.667, "text": "How many examples does Jack need? Anthropic says three to five."}, {"t": 5.917, "d": 3.406, "text": "An engineer, Eugene Yan, uses at least twelve."}, {"t": 10.072, "d": 3.023, "text": "A model that thinks before it answers often needs none."}], "rule": ["insight", "Key idea", "They tested different models with different tasks. No number is right for each case."]}, {"dur": 15.99, "beats": [{"t": 0.5, "d": 3.878, "text": "Jack keeps some changes for a test, and they never go into the prompt."}, {"t": 5.128, "d": 4.408, "text": "He adds a rule about tickets, and the test shows more invented tickets than before."}, {"t": 10.286, "d": 4.404, "text": "So he takes the rule out, and a check in code compares each ticket with the change."}], "rule": ["next", "Rule", "Run the same test again when you change the prompt or the model."]}, {"dur": 14.231, "beats": [{"t": 0.5, "d": 2.585, "text": "First, Jack tries the rule with no example."}, {"t": 3.835, "d": 4.196, "text": "The form is easy to show, so he adds good messages of different kinds."}, {"t": 8.781, "d": 4.15, "text": "With hundreds of solved cases, the program picks the most similar ones."}], "rule": ["tip", "Tip", "A value that must be right needs a check, not one more example."]}, {"dur": 12.964, "beats": [{"t": 0.5, "d": 3.519, "text": "Jack uses fake names and fake numbers in his examples."}, {"t": 4.769, "d": 3.114, "text": "He tests the prompt again when the team takes a new model."}, {"t": 8.633, "d": 3.031, "text": "The form can be perfect, and the content can still be wrong."}], "rule": ["next", "Rule", "Trust the test, and not the form."]}]} };
  window.LESSON_STAGE = keep;
})();
