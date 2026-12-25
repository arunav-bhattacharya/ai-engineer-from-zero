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
