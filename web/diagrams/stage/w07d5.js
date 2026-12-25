/* w07d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d5 · LLM as judge: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w07d5.tour.json). The judge is the hub in the middle (in step 1, a code check stands there first). The answers come from nw,
   the second input from sw (help page, labels, prompt, answer B), the verdict goes to ne, and Olivia stands at se.
   Inside, s is the case of a step: 0 to 5 as drawn first, 6 the prompt and the verdict, 7 when to use a judge. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // Arms of 10 cells (wide) and 8.5 cells (phone) from the hub. say: the bubble of the bot, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -178, 492, 372], ax: 140, ay: 70, say: [-70, -146, 164, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], ax: 119, ay: 59.5, say: [-78, -140, 150, 'bl'] }
  };
  var STEPS = ['What code cannot see', 'One rule, one verdict', 'Check the judge first', 'A better judge', 'When faults are rare', 'Which one is better?', 'Habits of a judge', 'When to use a judge, dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var CASE = [0, 6, 1, 2, 3, 4, 5, 7], NBC = [3, 3, 3, 3, 4, 3, 3, 3], NB = CASE.map(function (c) { return NBC[c]; });
  var NW = ['Help bot', '40 answers', 'Help bot', 'Answers', 'Answer A', 'Short answer', 'Help bot', 'Answers'], SW = ['Help page', 'Labels', 'Prompt', 'Prompt', 'Answer B', 'Long answer', 'Prompt', 'Your rule'],
    NE = ['Verdict', 'Verdicts', 'Verdict', 'Failed answers', 'Winner', 'Winner', 'Verdict', 'Verdict'];
  var HOT = [[['in'], ['in', 'out'], ['in', 'sw', 'out']], [['pe'], ['in', 'out'], ['in', 'out']], [['sw', 'out'], ['in', 'out'], ['sw', 'out']], [['in'], ['out'], ['pe']],
    [['in', 'sw'], ['out'], ['in', 'sw'], ['out']], [['in', 'sw'], ['out'], ['pe']], [['pe', 'sw'], ['in'], ['out']], [['in', 'out'], ['in', 'sw', 'out'], ['pe']]];
  var HI = [['nw', 'hub', 'hub'], ['se', 'ne', 'ne'], ['sw', 'ne', 'sw'], ['nw', 'ne', 'se'], ['hub', 'nw', 'hub', 'ne'], ['hub', 'nw', 'se'], ['sw', 'nw', 'ne'], ['hub', 'hub', 'se']];
  var row = function (l, m) { return { label: l, mark: m }; };

  function scene(step, b, phone) {
    var s = CASE[step];
    if (b == null || b >= NBC[s]) b = NBC[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], X = F.ax, Y = F.ay, h = HI[s][b], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var bot = s === 0 || s === 2 || s === 6, code = s === 0 && b < 2 || s === 7 && b < 1, sheet = s === 2 || s === 3 || s === 6 || s === 7, pile = s === 3;
    var O = { hub: G[code ? 'app' : 'model'](0, 0), nw: G[bot ? 'person' : 'docs'](-X, -Y), ne: G[pile ? 'docs' : 'form'](X, -Y), se: G.person(X, Y),
      sw: s === 1 ? G.table(-X, Y, 4, 2) : G[sheet ? 'form' : 'docs'](-X, Y) };
    if (s === 1) O.sw = G.table(-X, Y, 3, 2)   // no header row;
    var N = { hub: code ? 'Code check' : 'Judge', nw: NW[s], ne: NE[s], se: 'Olivia', sw: SW[s] };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('in', 'nw', 'hub') + link('out', 'hub', 'ne') + link('sw', 'sw', 'hub') + link('pe', 'se', 'hub', 'both');
    var rows = [
      [at(1) ? row(b === 1 ? 'pass' : 'fail', b === 1 ? 'ok' : 'bad') : {}],
      [row('faults', at(1) ? 'ok' : ''), row('good', at(2) ? 'bad' : '')],
      [b === 0 ? row('good') : b === 1 ? row('fail', 'bad') : row('pass', 'ok')], [],
      [row('A, B', at(3) ? 'ok' : ''), row('B, A', at(3) ? 'ok' : '')],
      [row('short', at(1) ? 'ok' : ''), row('long', '')],
      [at(2) ? row('fail', 'bad') : {}], [row('pass', 'ok'), row('fail', 'bad')]][s];
    var ents = (bot ? D.Person({ x: -X, y: -Y, role: 'bot', face: 'right', highlight: h === 'nw' }) : D.Docs({ x: -X, y: -Y, highlight: h === 'nw' })) +
      (pile ? D.Docs({ x: X, y: -Y, highlight: h === 'ne' }) : D.Form({ x: X, y: -Y, rows: rows, highlight: h === 'ne' })) +
      (code ? D.App({ x: 0, y: 0, highlight: h === 'hub' }) : D.Model({ x: 0, y: 0, mat: 'purple', highlight: h === 'hub', glow: h === 'hub', enter: s === 0 && now(2) })) +
      (s === 1 ? D.Table({ x: -X, y: Y, rows: 4, cols: 2, header: false, status: ['ok', 'bad', 'ok', 'bad'], highlight: h === 'sw' }) :
        sheet ? D.Form({ x: -X, y: Y, rows: s === 6 ? [row('rule'), row('source'), at(1) ? row('answer') : {}] : [row('rule'), {}].concat(s === 3 || at(2) ? [row('example')] : []), highlight: h === 'sw' }) : D.Docs({ x: -X, y: Y, highlight: h === 'sw' })) +
      D.Person({ x: X, y: Y, role: 'person', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', hold: 'phone', face: 'left', highlight: h === 'se' });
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
    if (s === 4 || s === 5) over += S({ x: 0, y: F.say[1] + 4, text: 'Which answer is better?', tone: 'ask', tail: 'none', max: 200, hold: phone, enter: false });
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
    if (s === 6) {
      note('sw', 'one rule', 'violet', 0);
      if (at(1)) say('The late fee is $30, and it doubles after 60 days.', 'bot', 1);
      if (at(2)) note('ne', 'invented', 'danger', 2);
      if (now(0)) go('sw', 'p', 'msg'); if (now(1)) go('in', 'a', 'back'); if (now(2)) go('out', 'r', 'mine');
    }
    if (s === 7) {
      note('hub', b < 1 ? 'an amount, a link' : 'a rule in words', b < 1 ? 'sand' : 'violet', Math.min(b, 1));
      if (at(2)) note('se', 'talk first', 'sand', 2);
      if (now(0)) { go('in', 'a', 'back'); go('out', 'r', 'mine', { delay: 1200 }); } if (now(1)) { go('in', 'a', 'back'); go('sw', 'p', 'msg'); go('out', 'r', 'mine', { delay: 1200 }); } if (now(2)) go('pe', 'm', 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[step].t + '. ' +
      ['An answer has the right fee and an invented sentence. A code check passes it. A judge compares it with the help page and fails it.', 'A person labels 40 answers. The judge finds 19 of 20 faults, and it passes 15 of 20 good answers.',
        'The prompt of the judge gets one clear rule and one example. A true answer with no amount fails first, and then it passes.', 'Of 1,000 answers, 20 have a fault. The judge fails 18 of them and 49 good answers, and Olivia reads all 67.',
        'The judge compares answer A and answer B two times, and the order changes. The same winner both times wins.', 'The judge compares a short answer with a long one, and it chooses the short one 31 of 36 times.',
        'The judge gets one rule, the help text, the question and the answer. It sends back a reason and the verdict fail.', 'A code check fits an amount or a link. A judge fits a rule in words. If the team has no shared rule, it talks about the rule first.'][s] };
  }
  window.LESSON_STAGE = { id: 'w07d5', title: 'LLM as judge', level: 'Intermediate',
    legend: [['answer', '#9fd28f'], ['good answer that fails', '#e5534b', 1], ['help text or prompt', '#efb041', 1], ['verdict', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.02, "beats": [{"t": 0.5, "d": 4.688, "text": "The help bot of Olivia sends an answer, and one sentence in it is invented."}, {"t": 5.938, "d": 3.878, "text": "The code check reads it and says pass, because the $30 is right."}, {"t": 10.566, "d": 5.154, "text": "Now a judge stands in the middle, and it also gets the help page. It says fail."}], "rule": ["insight", "Key idea", "Use a judge only for a rule that code cannot check."]}, {"dur": 11.927, "beats": [{"t": 0.5, "d": 3.136, "text": "Olivia sends one rule and the help text to the judge."}, {"t": 4.386, "d": 2.66, "text": "The question and the answer of the bot come next."}, {"t": 7.796, "d": 2.831, "text": "The judge writes its reason, and then the verdict."}], "rule": ["tip", "Tip", "For a second rule, write a second judge."]}, {"dur": 14.279, "beats": [{"t": 0.5, "d": 4.482, "text": "Olivia grades 40 answers by hand, before the judge sees them."}, {"t": 5.732, "d": 4.29, "text": "Then the judge grades them too, and 19 of the 20 faults are in its list."}, {"t": 10.772, "d": 2.207, "text": "But five good answers are there as well."}], "rule": ["next", "Rule", "Report two numbers: faults found, and good answers passed."]}, {"dur": 14.283, "beats": [{"t": 0.5, "d": 3.968, "text": "One clear rule in the prompt, and four more good answers pass."}, {"t": 5.218, "d": 2.988, "text": "The reason under a verdict shows a rule that nobody wrote."}, {"t": 8.956, "d": 4.027, "text": "So Olivia puts one example into the prompt, and the answer passes."}], "rule": ["tip", "Tip", "After each change, grade all your labeled answers again."]}, {"dur": 13.166, "beats": [{"t": 0.5, "d": 3.249, "text": "A thousand answers come in, and only 20 have a fault."}, {"t": 4.499, "d": 4.447, "text": "The judge sends 18 of them to the list, together with 49 good ones."}, {"t": 9.696, "d": 2.17, "text": "Olivia must read all 67."}], "rule": ["warn", "Watch out", "A small rate of false alarms can still make a lot of work."]}, {"dur": 17.073, "beats": [{"t": 0.5, "d": 4.0, "text": "No rule fits, so the judge gets two answers at the same time."}, {"t": 5.25, "d": 3.219, "text": "It can choose answer A only because it comes first."}, {"t": 9.219, "d": 3.191, "text": "So Olivia changes the order and asks again."}, {"t": 13.16, "d": 2.613, "text": "The winner counts only if it wins both times."}], "rule": ["next", "Rule", "One win for each answer is a tie."]}, {"dur": 12.427, "beats": [{"t": 0.5, "d": 2.781, "text": "Two answers have the same fact, but one is longer."}, {"t": 4.031, "d": 3.219, "text": "Our judge took the short one 31 of 36 times."}, {"t": 8.001, "d": 3.127, "text": "Another model can do the opposite, so measure your own."}], "rule": ["next", "Rule", "Check the tool first, and then read its numbers."]}, {"dur": 11.286, "beats": [{"t": 0.5, "d": 2.812, "text": "For an amount or a link, use the code check."}, {"t": 4.062, "d": 2.174, "text": "For a rule in words, use the judge."}, {"t": 6.986, "d": 2.999, "text": "And if your team does not share one rule, talk about it first."}], "rule": ["insight", "Key idea", "A judge can only be as clear as your rule."]}]} };
  window.LESSON_STAGE = keep;
})();
