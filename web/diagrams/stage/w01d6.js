/* w01d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d6 · Evals in one picture: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w01d6.tour.json). The chat bot is the hub: Tom -(-V)-> Chat bot; the place `in` (instructions or the list of questions) -(-U)-> Chat bot
   -(-U)-> Grader -(-U)-> the place `far` (help text, replies, score, wrong replies or the judge). In step 6 a person joins at `low`. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, and the note of `in` at its left side; on the phone the notes of `far` stand at its left side.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], bot: [34, 0], tom: [146, -56], in: [146, 56], grd: [-64, -49], far: [-176, -105], low: [-176, 7],
      ask: [92, -178, 190, 'bl'], say: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], bot: [0, -13], tom: [-124, 49], in: [124, 49], grd: [110, -68], far: [-14, -130],
      ask: [-106, -25, 104, 'bl'], say: [0, 150, 120, 'tl'],
      six: { bot: [126, 56], in: [-126, 56], grd: [0, -7], far: [-126, -70], low: [126, -70] } }
  };
  var STEPS = ['A change that looked fine', 'The same questions each time', 'A rule decides', 'Two ways to count', 'Read each miss', 'Choose the grader']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 4, 4, 3];
  var FAR = ['Help text', 'Replies', 'Score', 'Score', 'Wrong replies', 'Second model'], IN = ['Instructions', 'Questions', 'Questions', 'Questions', 'Instructions', 'Questions'];
  var HOT = [[['tb'], ['bf', 'tb'], ['ib'], ['ib']], [['ib'], [], ['ib', 'bf']], [['bg'], ['bg'], ['bg', 'gf']], [['gf'], ['gf'], ['gf'], ['tb']],
    [['gf'], [], ['ib'], ['ib', 'bg']], [['bg'], ['gf'], ['gl']]];
  var HI = [[['tom'], ['far'], ['in'], ['in']], [['in'], ['in'], ['far']], [['grd'], ['grd'], ['far']], [['far'], ['far'], ['far'], ['tom']],
    [['far'], ['far'], ['in'], ['grd']], [['grd'], ['far'], ['low']]];
  var row = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], six = s === 5, H = phone && six ? F.six : F, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](H[k][0], H[k][1]); }, paper = s === 0 || s === 1 || s === 4;
    if (!phone && !paper && !six) H = Object.assign({}, F, { far: [-190, -112] });   // a form is narrow: it stands farther out, so the drawing stays in the middle
    var O = { bot: g('app', 'bot'), in: g('form', 'in'), far: g(paper ? 'docs' : six ? 'model' : 'form', 'far') };
    if (H.tom) O.tom = g('person', 'tom');
    if (s > 1) O.grd = g('gate', 'grd');
    if (six) O.low = g('person', 'low');
    var N = { bot: 'Chat bot', tom: 'Tom', in: IN[s], far: FAR[s], grd: six ? 'Code' : 'Grader', low: 'A person' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('tb', 'tom', 'bot', 'both') + link('ib', 'in', 'bot') + (s === 0 ? link('bf', 'far', 'bot') : s === 1 ? link('bf', 'bot', 'far') : '') +
      link('bg', 'bot', 'grd') + link('gf', 'grd', 'far') + link('gl', 'grd', 'low');
    var inRows = s === 0 ? [row('facts')].concat(at(2) ? [row('short')] : []) : s === 4 ? [row('facts'), row('short')].concat(at(2) ? [row('unsure')] : [])
      : s === 1 && b < 1 ? [{}, {}, { short: true }, {}] : [row('$25'), row('5 p.m.'), row('no rule'), row('no rule')];
    var farRows = s === 2 ? (at(2) ? [row('fee', 'ok'), row('student', 'bad'), row('card', 'bad')] : [{}, {}, { short: true }]) : [row('try 1', 'ok'), row('try 2', 'bad'), row('try 3', 'ok')];
    var far = O.far, open = s === 2 && b < 2 || s === 4 && at(3) || six;
    var ents = (paper ? D.Docs({ x: far.x, y: far.y, count: s === 0 ? 3 : s === 1 ? (at(2) ? 24 : 1) : 4, highlight: hi.far }) :
      six ? D.Model({ x: far.x, y: far.y, mat: 'purple', highlight: hi.far, glow: hi.far, enter: now(1) }) : D.Form({ x: far.x, y: far.y, title: s === 3 ? 'card' : '', rows: farRows, highlight: hi.far })) +
      (O.grd ? D.Gate({ x: O.grd.x, y: O.grd.y, state: open ? 'open' : 'closed', highlight: hi.grd, enter: s === 2 && now(0) }) : '') +
      (O.low ? D.Person({ x: O.low.x, y: O.low.y, role: 'engineer', face: phone ? 'left' : 'right', highlight: hi.low }) : '') +
      D.App({ x: O.bot.x, y: O.bot.y, highlight: hi.bot }) +
      (O.tom ? D.Person({ x: O.tom.x, y: O.tom.y, role: 'customer', cut: 'short', hair: '#6B4A35', shirt: '#5E9698', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.tom }) : '') +
      D.Form({ x: O.in.x, y: O.in.y, rows: inRows, highlight: hi.in });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    // line: 0 or 1, for a second note of the same object
    var note = function (k, text, tone, from, line) {
      var o = O[k], x = o.x, y = G.under(o) + 23 * (1 + (line || 0));
      if (phone && k === 'far' && !six) { x = o.x - 34 - wide(text) / 2; y = o.y + 4 + 23 * (line || 0); }
      if (k === 'in') { x = o.x - 38 - wide(text) / 2; y = o.y + 44; }   // the form is tall: its note stands at its left side
      if (phone) x = Math.min(x, 164 - wide(text) / 2);
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'Do students pay a lower fee?', 'ask', 0);
      if (at(1)) over += say(F.say, 'No, the late fee is always $25.', 'bad', 1) + note('far', 'no rule for students', 'danger', 1);
      if (at(2)) over += b < 3 ? note('in', 'one new line', 'violet', 2) : note('in', 'tried: 2 questions', 'sand', 3);
      if (now(0)) go('tb', 'q', 'req');
      if (now(1)) go('tb', 'a', 'back', { back: true });
      if (now(2)) go('ib', 'i', 'msg');
    }
    if (s === 1) {
      over += b < 1 ? note('in', '8 questions', 'violet', 0) : note('in', 'each has a right reply', 'mint', 1);
      if (at(2)) over += note('far', '3 tries for each', 'sand', 2);
      if (now(0)) go('ib', 'i', 'msg');
      if (now(2)) [0, 1, 2].forEach(function (i) { go('ib', 'q' + i, 'req', { duration: 700, delay: 300 * i }); go('bf', 'r' + i, 'msg', { duration: 900, delay: 700 + 300 * i }); });
    }
    if (s === 2) {
      if (at(1)) over += note('grd', 'has "25": pass', 'mint', 1);
      if (at(2)) over += note('far', 'old: 24 of 24', 'mint', 2) + note('far', 'new: 20 of 24', 'danger', 2, 1);
      if (now(0) || now(1)) go('bg', 'r', 'msg');
      if (now(2)) { go('bg', 'r', 'msg'); go('gf', 'p', 'back', { delay: 1000 }); }
    }
    if (s === 3) {
      if (at(1)) over += note('far', 'pass@3: pass', 'mint', 1);
      if (at(2)) over += note('far', 'pass^3: fail', 'danger', 2, 1);
      if (at(3)) over += say(F.ask, 'Is there a fee for credit cards?', 'ask', 3);
      if (now(0)) go('gf', 'p', 'back');
      if (now(3)) go('tb', 'q', 'req');
    }
    if (s === 4) {
      if (at(1)) over += note('far', 'all invent a rule', 'danger', 1);
      if (at(2)) over += note('in', 'a second line', 'violet', 2);
      if (at(3)) over += note('grd', '24 of 24 pass', 'mint', 3) + say(F.ask, 'Do students pay a lower fee?', 'ask', 3) + say(F.say, 'I do not know.', 'good', 3);
      if (now(0)) go('gf', 'm', 'poison');
      if (now(2)) go('ib', 'i', 'msg');
      if (now(3)) { go('ib', 'i', 'req'); go('bg', 'r', 'back', { delay: 1000 }); }
    }
    if (six) {
      over += note('grd', 'a number, a format', 'mint', 0);
      if (at(1)) over += note('far', 'the tone', 'violet', 1);
      if (at(2)) over += note('low', phone ? 'new faults' : 'new kinds of faults', 'sand', 2);
      if (now(0)) go('bg', 'r', 'msg');
      if (now(1)) go('gf', 'r', 'msg');
      if (now(2)) go('gl', 'r', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Tom asks the chat bot a question, and the bot makes up a rule that is not in the help text. The instructions of the bot have one new line.', 'A list of eight questions goes into the chat bot, and each question gives three replies.',
        'A grader looks at each reply. With the new line, 20 of 24 replies pass.', 'One question gets right, wrong, right. It passes pass at 3, and it fails pass to the power 3.',
        'Four wrong replies show the same fault. The instructions get a second line, and all 24 replies pass.', 'Three graders look at the replies: code, a second model and a person.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d6', title: 'Evals in one picture', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['right reply', '#9fd28f'], ['text or reply', '#efb041', 1], ['wrong reply', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.315, "beats": [{"t": 0.5, "d": 5.093, "text": "Tom asks the chat bot of PayRiver: do students pay a lower late fee?"}, {"t": 6.343, "d": 3.947, "text": "The bot says no, but the help text has no rule about students."}, {"t": 11.04, "d": 4.473, "text": "Last week, somebody added one line: always give a short, clear answer."}, {"t": 16.263, "d": 3.752, "text": "They tried two questions, both replies looked fine, and the change went live."}], "rule": ["warn", "The trap", "Two good replies can be luck."]}, {"dur": 14.778, "beats": [{"t": 0.5, "d": 4.25, "text": "So the company writes a list: the question of Tom, and seven more."}, {"t": 5.5, "d": 3.467, "text": "Next to each question, it writes what a right reply must have."}, {"t": 9.717, "d": 3.76, "text": "Each question runs three times, because one good reply can be luck."}], "rule": ["insight", "Key idea", "Use the same questions on every run. Only then can you compare two scores."]}, {"dur": 15.941, "beats": [{"t": 0.5, "d": 3.69, "text": "Now a grader looks at each reply, and it says pass or fail."}, {"t": 4.94, "d": 4.091, "text": "It does not compare full sentences: the number 25 is enough."}, {"t": 9.781, "d": 4.86, "text": "With the old instructions, all 24 replies pass, and with the new line, only 20."}], "rule": ["tip", "Tip", "Look for the one thing that a right reply must have."]}, {"dur": 22.795, "beats": [{"t": 0.5, "d": 3.917, "text": "One question is about credit cards, and it gets right, wrong, right."}, {"t": 5.167, "d": 4.761, "text": "At least one try is right, so it passes the first count, pass@3."}, {"t": 10.678, "d": 5.747, "text": "But not all three are right, so it fails the second count, pass^3."}, {"t": 17.175, "d": 4.32, "text": "Tom asks only one time, so the second count is the honest one."}], "rule": ["insight", "Key idea", "More tries push pass@k up and pass^k down. So first ask how a score was counted."]}, {"dur": 22.566, "beats": [{"t": 0.5, "d": 4.28, "text": "The score does not say why, so the company reads the four wrong replies."}, {"t": 5.53, "d": 5.629, "text": "All four have the same fault: the help text has no answer, and the bot invents one."}, {"t": 11.909, "d": 4.95, "text": "So a second line goes in: if the text does not say it, say so."}, {"t": 17.61, "d": 3.656, "text": "The same questions run again, and now all 24 replies are right."}], "rule": ["next", "Rule", "Read real outputs first. Then write graders for the failures that you find."]}, {"dur": 15.376, "beats": [{"t": 0.5, "d": 3.462, "text": "Code is the cheapest grader, and it checks a number or a format."}, {"t": 4.712, "d": 4.494, "text": "A second model can judge the tone, but first compare it with your own grades."}, {"t": 9.956, "d": 4.12, "text": "A person is slow, but only a person finds new kinds of faults."}], "rule": ["warn", "Rule", "For an agent, check the end state in the database. A claim of success passes nothing."]}]} };
  window.LESSON_STAGE = keep;
})();
