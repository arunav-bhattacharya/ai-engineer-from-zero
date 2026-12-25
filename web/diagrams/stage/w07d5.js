/* w07d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d5 · LLM as judge: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w07d5.tour.json). The judge is the hub in the middle (in step 1, a code check stands there first). The answers come from nw,
   the second input from sw (help page, labels, prompt, answer B), the verdict goes to ne, and Peter stands at se. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // Arms of 10 cells (wide) and 8.5 cells (phone) from the hub. say: the bubble of the bot, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -178, 492, 372], ax: 140, ay: 70, say: [-70, -146, 164, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], ax: 119, ay: 59.5, say: [-78, -140, 150, 'bl'] }
  };
  var STEPS = ['One invented sentence', 'Check the judge first', 'A better judge', 'When faults are rare', 'Which one is better?', 'Habits of a judge']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 4, 3];
  var NW = ['Help bot', '40 answers', 'Help bot', 'Answers', 'Answer A', 'Short answer'], SW = ['Help page', 'Labels', 'Prompt', 'Prompt', 'Answer B', 'Long answer'],
    NE = ['Verdict', 'Verdicts', 'Verdict', 'Failed answers', 'Winner', 'Winner'];
  var HOT = [[['in'], ['in', 'out'], ['in', 'sw', 'out']], [['pe'], ['in', 'out'], ['in', 'out']], [['sw', 'out'], ['in', 'out'], ['sw', 'out']], [['in'], ['out'], ['pe']],
    [['in', 'sw'], ['out'], ['in', 'sw'], ['out']], [['in', 'sw'], ['out'], ['pe']]];
  var HI = [['nw', 'hub', 'hub'], ['se', 'ne', 'ne'], ['sw', 'ne', 'sw'], ['nw', 'ne', 'se'], ['hub', 'nw', 'hub', 'ne'], ['hub', 'nw', 'se']];
  var row = function (l, m) { return { label: l, mark: m }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], X = F.ax, Y = F.ay, h = HI[s][b], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var bot = s === 0 || s === 2, code = s === 0 && b < 2, sheet = s === 2 || s === 3, pile = s === 3;
    var O = { hub: G[code ? 'app' : 'model'](0, 0), nw: G[bot ? 'person' : 'docs'](-X, -Y), ne: G[pile ? 'docs' : 'form'](X, -Y), se: G.person(X, Y),
      sw: s === 1 ? G.table(-X, Y, 4, 2) : G[sheet ? 'form' : 'docs'](-X, Y) };
    if (s === 1) O.sw = G.table(-X, Y, 3, 2)   // no header row;
    var N = { hub: code ? 'Code check' : 'Judge', nw: NW[s], ne: NE[s], se: 'Peter', sw: SW[s] };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('in', 'nw', 'hub') + link('out', 'hub', 'ne') + link('sw', 'sw', 'hub') + link('pe', 'se', 'hub', 'both');
    var rows = [
      [at(1) ? row(b === 1 ? 'pass' : 'fail', b === 1 ? 'ok' : 'bad') : {}],
      [row('faults', at(1) ? 'ok' : ''), row('good', at(2) ? 'bad' : '')],
      [b === 0 ? row('good') : b === 1 ? row('fail', 'bad') : row('pass', 'ok')], [],
      [row('A, B', at(3) ? 'ok' : ''), row('B, A', at(3) ? 'ok' : '')],
      [row('short', at(1) ? 'ok' : ''), row('long', '')]][s];
    var ents = (bot ? D.Person({ x: -X, y: -Y, role: 'bot', face: 'right', highlight: h === 'nw' }) : D.Docs({ x: -X, y: -Y, highlight: h === 'nw' })) +
      (pile ? D.Docs({ x: X, y: -Y, highlight: h === 'ne' }) : D.Form({ x: X, y: -Y, rows: rows, highlight: h === 'ne' })) +
      (code ? D.App({ x: 0, y: 0, highlight: h === 'hub' }) : D.Model({ x: 0, y: 0, mat: 'purple', highlight: h === 'hub', glow: h === 'hub', enter: s === 0 && now(2) })) +
      (s === 1 ? D.Table({ x: -X, y: Y, rows: 4, cols: 2, header: false, status: ['ok', 'bad', 'ok', 'bad'], highlight: h === 'sw' }) :
        sheet ? D.Form({ x: -X, y: Y, rows: [row('rule'), {}].concat(s === 3 || at(2) ? [row('example')] : []), highlight: h === 'sw' }) : D.Docs({ x: -X, y: Y, highlight: h === 'sw' })) +
      D.Person({ x: X, y: Y, role: 'person', cut: 'short', beard: true, hat: 'straw', hair: '#7A4A2C', shirt: '#5F6F52', skin: 'light', wears: 'shirt', hold: 'phone', face: 'left', highlight: h === 'se' });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: h === k ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1200 }, o || {})]); };
    var say = function (text, tone, k, max) { over += S({ x: max ? F.say[0] - 20 : F.say[0], y: F.say[1], text: text, tone: tone, tail: F.say[3], max: max || F.say[2], hold: phone, enter: now(k) }); };
    // a note stands under the name; the notes of an upper object stand over it (line: 0 or 1), because another object stands below
    var note = function (k, text, tone, from, line) {
      var up = k === 'ne' || k === 'nw';
      over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: O[k].x, y: up ? O[k].y - 30 - 23 * (line || 0) : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    if (s === 0) {
      say('The late fee is $30, and it doubles after 60 days.', 'bot', 0);
      note('sw', 'says only $30', 'sand', 0);
      if (b === 1) note('ne', '$30 is right', 'sand', 1);
      if (at(2)) note('ne', '60 days: invented', 'danger', 2);
      if (now(0)) go('in', 'a', 'back'); if (now(1)) { go('in', 'a', 'back'); go('out', 'r', 'mine', { delay: 1200 }); }
      if (now(2)) { go('in', 'a', 'back'); go('sw', 'h', 'msg'); go('out', 'r', 'mine', { delay: 1200 }); }
    }
    if (s === 1) {
      note('sw', '20 good, 20 bad', 'violet', 0); note('se', 'grades by hand', 'sand', 0);
      if (at(1)) note('ne', '19 of 20 faults', 'mint', 1, at(2) ? 1 : 0);
      if (at(2)) note('ne', '15 of 20 good', 'danger', 2, 0);
      if (now(1)) { go('in', 'a', 'back'); go('out', 'r', 'mine', { delay: 1200 }); } if (now(2)) go('out', 'r', 'mine');
    }
    if (s === 2) {
      if (at(1)) say('There is a fee if you pay late.', 'good', 1, 110);
      note('sw', b < 2 ? 'one clear rule' : 'and one example', b < 2 ? 'violet' : 'mint', b < 2 ? 0 : 2);
      note('ne', ['11 good, now 15', 'reason: no amount', 'passes now'][b], ['mint', 'danger', 'mint'][b], b);
      if (now(0) || now(2)) { go('sw', 'p', 'msg'); go('out', 'r', 'mine', { delay: 1200 }); } if (now(1)) { go('in', 'a', 'back'); go('out', 'r', 'mine', { delay: 1200 }); }
    }
    if (s === 3) {
      note('nw', '1,000, with 20 faults', 'sand', 0);
      if (at(1)) { note('ne', '18 real faults', 'mint', 1, 1); note('ne', '49 good answers', 'danger', 1, 0); }
      if (at(2)) note('se', 'reads all 67', 'sand', 2);
      if (now(0)) go('in', 'a', 'back'); if (now(1)) { go('out', 'r', 'back'); go('out', 'r2', 'poison', { delay: 500 }); }
    }
    if (s >= 4) over += S({ x: 0, y: F.say[1] + 4, text: 'Which answer is better?', tone: 'ask', tail: 'none', max: 200, hold: phone, enter: false });
    if (s === 4) {
      if (at(1)) note('nw', b < 2 ? 'comes first' : '1st, then 2nd', b < 2 ? 'danger' : 'violet', Math.min(b, 2));
      if (at(2)) note('sw', '2nd, then 1st', 'violet', 2);
      if (at(3)) note('ne', 'the same both times', 'mint', 3);
      if (now(0) || now(2)) { go('in', 'a', 'back'); go('sw', 'b', 'back', { delay: now(2) ? 0 : 500 }); } if (now(1) || now(3)) go('out', 'r', 'mine');
    }
    if (s === 5) {
      note('sw', 'the same fact', 'sand', 0);
      if (at(1)) note('nw', '31 of 36 times', 'mint', 1);
      if (at(2)) note('hub', 'measure again', 'violet', 2);
      if (now(0)) { go('in', 'a', 'back'); go('sw', 'b', 'back'); } if (now(1)) go('out', 'r', 'mine'); if (now(2)) go('pe', 'm', 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['An answer has the right fee and an invented sentence. A code check passes it. A judge compares it with the help page and fails it.', 'A person labels 40 answers. The judge finds 19 of 20 faults, and it passes 15 of 20 good answers.',
        'The prompt of the judge gets one clear rule and one example. A true answer with no amount fails first, and then it passes.', 'Of 1,000 answers, 20 have a fault. The judge fails 18 of them and 49 good answers, and Peter reads all 67.',
        'The judge compares answer A and answer B two times, and the order changes. The same winner both times wins.', 'The judge compares a short answer with a long one, and it chooses the short one 31 of 36 times.'][s] };
  }
  window.LESSON_STAGE = { id: 'w07d5', title: 'LLM as judge', level: 'Intermediate',
    legend: [['answer', '#9fd28f'], ['good answer that fails', '#e5534b', 1], ['help text or prompt', '#efb041', 1], ['verdict', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.217, "beats": [{"t": 0.5, "d": 3.46, "text": "Peter tests a help bot, and one answer has an invented sentence."}, {"t": 4.71, "d": 3.09, "text": "Simple code passes it, because the $30 is right."}, {"t": 8.55, "d": 4.367, "text": "A second model, the judge, reads the answer and the help page, and it says fail."}], "rule": ["insight", "Key idea", "Use a judge only for a rule that code cannot check."]}, {"dur": 14.658, "beats": [{"t": 0.5, "d": 3.802, "text": "The judge can be wrong too, so first a person grades 40 answers."}, {"t": 5.052, "d": 4.429, "text": "Then the judge grades the same 40, and it finds 19 of the 20 faults."}, {"t": 10.23, "d": 3.127, "text": "But it passes only 15 of the 20 good answers."}], "rule": ["tip", "Analogy", "Give a new helper apples that you already checked. Then count the two kinds of mistake apart."]}, {"dur": 16.677, "beats": [{"t": 0.5, "d": 5.436, "text": "Without a rule, the small judge passed 11 good answers, and a clear rule made it 15."}, {"t": 6.686, "d": 3.748, "text": "It also writes a reason, and here the reason shows a different rule."}, {"t": 11.184, "d": 4.193, "text": "One example in the prompt repairs this, and now the answer passes."}], "rule": ["tip", "Tip", "Show the judge an example. One more sentence in the prompt did not help."]}, {"dur": 14.635, "beats": [{"t": 0.5, "d": 3.925, "text": "Now the judge reads 1,000 answers, and only 20 have a fault."}, {"t": 5.175, "d": 4.193, "text": "It finds 18 of them, but it also fails 49 good answers."}, {"t": 10.118, "d": 3.217, "text": "So Peter must read 67 answers, and most of them are good."}], "rule": ["warn", "Watch out", "When faults are rare, a small false alarm rate makes a lot of work."]}, {"dur": 20.412, "beats": [{"t": 0.5, "d": 3.525, "text": "Sometimes no rule fits, so the judge compares two answers."}, {"t": 4.775, "d": 4.109, "text": "But a judge can prefer the first one, only because it comes first."}, {"t": 9.634, "d": 3.082, "text": "So ask two times, and change the order."}, {"t": 13.466, "d": 5.646, "text": "If the same answer wins both times, it wins, and if not, call it a tie."}], "rule": ["next", "Rule", "Compare two answers in both orders."]}, {"dur": 17.403, "beats": [{"t": 0.5, "d": 4.541, "text": "A judge can also prefer a long answer, or the style of its own model."}, {"t": 5.791, "d": 5.184, "text": "Our judge never chose the longer answer, and it took the short one 31 of 36 times."}, {"t": 11.725, "d": 4.378, "text": "So measure the habits of your judge, and measure again after each change."}], "rule": ["next", "Rule", "A judge is a measuring tool. Check the tool first, and then read its numbers."]}]} };
  window.LESSON_STAGE = keep;
})();
