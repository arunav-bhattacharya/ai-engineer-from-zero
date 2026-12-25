/* w07d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d4 · Code checks: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w07d4.tour.json). The checks are the hub in the middle: Bill bot (nw) -> Checks -> Scorecard (ne); Victor (se) writes and reads the checks.
   The place sw changes from step to step: the help page, the test case, chunks, tests, the rule, the reference answer, the customer. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // Arms of 10 cells (wide) and 8.5 cells (phone) from the hub. say: the bubble of the bot, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -178, 492, 372], ax: 140, ay: 70, say: [-70, -146, 164, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], ax: 119, ay: 59.5, say: [-84, -140, 150, 'bl'] }
  };
  var STEPS = ['The answer that sounds right', 'The first check', 'Which rules can code read?', 'Test the check', 'Traps in the text', 'The score that likes copies', 'Stop it, or count it']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var SW = ['Help page', 'Test case', 'Chunks', 'Tests', 'Rule', 'Reference', 'Customer'];
  var HOT = [[['in'], ['sw'], []], [['vi', 'sw'], ['in', 'sw'], ['out']], [['vi'], ['in', 'sw'], ['out']], [['vi'], ['sw'], ['out']], [['in', 'sw'], ['sw'], ['vi']], [['sw'], ['in', 'out'], ['in', 'out']], [['in'], ['sw'], ['out']]];
  var HI = [['nw', 'sw', 'ne'], ['sw', 'hub', 'ne'], ['hub', 'sw', 'ne'], ['hub', 'sw', 'ne'], ['ne', 'hub', 'se'], ['sw', 'ne', 'ne'], ['nw', 'hub', 'ne']];
  var row = function (l, m) { return { label: l, mark: m }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], X = F.ax, Y = F.ay, h = HI[s][b], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var cust = s === 6, rule = s === 4;
    var O = { hub: G.app(0, 0), nw: G.person(-X, -Y), ne: G.form(X, -Y), se: G.person(X, Y), sw: G[cust ? 'person' : rule ? 'form' : 'docs'](-X, Y) };
    var N = { hub: 'Checks', nw: 'Bill bot', ne: 'Scorecard', se: 'Victor', sw: SW[s] };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('in', 'nw', 'hub') + link('out', 'hub', 'ne') + link('vi', 'se', 'hub', 'both') + (cust ? link('sw', 'hub', 'sw') : link('sw', 'sw', 'hub'));
    var rows = [
      [{}, {}],
      [row('fact', at(2) ? 'bad' : '')],
      [row('source', at(1) ? 'bad' : ''), row('fact', at(2) ? 'ok' : ''), row('format', at(2) ? 'ok' : ''), row('no card', at(2) ? 'ok' : '')],
      [row('good', at(2) ? 'ok' : ''), row('bad', at(2) ? 'ok' : ''), row('tricky', at(2) ? 'ok' : '')],
      [row(b < 2 ? '$3' : 'days', b === 1 ? 'bad' : 'ok')],
      [at(1) ? row('0.12', '') : {}, at(2) ? row('0.80', '') : {}],
      [row('source', at(2) ? 'ok' : ''), row('fact', at(2) ? 'ok' : ''), row('no card', at(2) ? 'bad' : '')]][s];
    var ents = D.Person({ x: O.nw.x, y: O.nw.y, role: 'bot', face: 'right', highlight: h === 'nw' }) +
      D.Form({ x: O.ne.x, y: O.ne.y, rows: rows, highlight: h === 'ne' }) + D.App({ x: 0, y: 0, highlight: h === 'hub' }) +
      (cust ? D.Person({ x: O.sw.x, y: O.sw.y, role: 'customer', cut: 'long', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light', face: 'right', highlight: h === 'sw' }) :
        rule ? D.Form({ x: O.sw.x, y: O.sw.y, rows: at(2) ? [row('2 days'), row('two days')] : [row('$3')], highlight: h === 'sw' }) :
          D.Docs({ x: O.sw.x, y: O.sw.y, count: s === 2 ? 4 : s === 3 ? 3 : null, highlight: h === 'sw' })) +
      D.Person({ x: O.se.x, y: O.se.y, role: 'person', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: '#B98A68', wears: 'jumper', legs: '#465069', hold: 'laptop', face: 'left', highlight: h === 'se' });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: h === k ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1200 }, o || {})]); };
    var say = function (text, tone, k) { over += S({ x: F.say[0], y: F.say[1], text: text, tone: tone, tail: F.say[3], max: !phone && text.length > 50 ? 184 : F.say[2], hold: phone, enter: now(k) }); };
    // a note stands under the name; the note of the scorecard stands over it, because Victor stands below
    var note = function (k, text, tone, from) { over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: O[k].x + (k === 'sw' && s === 1 ? 8 : 0), y: k === 'ne' ? O.ne.y - 30 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>'; };
    if (s === 0) {
      say('No, 9 pm is not late.', 'bot', 0);
      if (at(1)) note('sw', 'limit: 8 pm', 'sand', 1);
      if (at(2)) note('ne', 'nobody compares', 'danger', 2);
      if (now(0)) go('in', 'a', 'back'); if (now(1)) go('sw', 'c', 'msg');
    }
    if (s === 1) {
      say('No, 9 pm is not late.', 'bot', -1);
      note('sw', 'next business day', 'sand', 0);
      if (at(1)) note('hub', 'looks for the words', 'mint', 1);
      if (at(2)) note('ne', 'fail: words missing', 'danger', 2);
      if (now(0)) { go('vi', 'v', 'mine'); go('sw', 'c', 'msg', { delay: 1200 }); } if (now(1)) { go('in', 'a', 'back'); go('sw', 'c', 'msg'); } if (now(2)) go('out', 'r', 'mine');
    }
    if (s === 2) {
      if (at(1)) say('The late fee is $30 [5].', 'bot', 1);
      note('hub', 'one for each rule', 'violet', 0);
      if (at(1)) note('sw', 'no number 5', 'sand', 1);
      if (at(2)) note('ne', '1 fail is enough', 'danger', 2);
      if (now(0)) go('vi', 'v', 'mine'); if (now(1)) { go('in', 'a', 'back'); go('sw', 'c', 'msg'); } if (now(2)) go('out', 'r', 'mine');
    }
    if (s === 3) {
      note('hub', 'are they right?', 'violet', 0);
      if (at(1)) note('sw', 'good, bad, tricky', 'sand', 1);
      if (at(2)) note('ne', 'as he wants', 'mint', 2);
      if (now(0)) go('vi', 'v', 'mine'); if (now(1)) go('sw', 't', 'msg'); if (now(2)) go('out', 'r', 'mine');
    }
    if (s === 4) {
      say(b < 2 ? 'The late fee is $30 [1].' : 'It runs two days before the due date [2].', 'bot', b < 2 ? 0 : 2);
      if (b < 2) note('ne', b ? 'no match' : 'a false match', b ? 'mint' : 'danger', b);
      if (b === 1) note('hub', 'no digit next to it', 'mint', 1);
      if (b < 2) note('sw', 'looks for $3', 'sand', 0);
      if (at(2)) { note('sw', 'both are right', 'mint', 2); note('se', 'repairs the check', 'violet', 2); }
      if (now(0)) { go('in', 'a', 'back'); go('sw', 'f', 'msg'); } if (now(1)) go('sw', 'g', 'msg'); if (now(2)) go('vi', 'v', 'mine');
    }
    if (s === 5) {
      if (at(1)) say(b < 2 ? 'If you pay after the due date, we charge you thirty dollars.' : 'The late fee is $300.', b < 2 ? 'good' : 'bad', b);
      note('sw', 'says: $30', 'sand', 0);
      if (at(1)) note('ne', b < 2 ? 'right: only 0.12' : 'wrong: 0.80', 'danger', b);
      if (now(0)) go('sw', 'f', 'msg'); else { go('in', 'a', b < 2 ? 'back' : 'poison'); go('out', 'r', 'mine', { delay: 1200 }); }
    }
    if (cust) {
      say('Your card 4111 1111 1111 1111 is fine.', 'bad', 0);
      if (at(1)) { note('hub', b < 2 ? 'a guardrail' : 'an evaluator', b < 2 ? 'violet' : 'sand', b); note('sw', 'a safe message', 'mint', 1); }
      if (at(2)) note('ne', 'the build stops', 'danger', 2);
      if (now(0)) go('in', 'a', 'poison'); if (now(1)) go('sw', 'm', 'back'); if (now(2)) go('out', 'r', 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The bill bot says that a payment at 9 pm is not late. The help page says something else, and nobody compares the two.', 'The test case has the words that a right answer needs. The check does not find them, so the scorecard says fail.',
        'The checks have one line for each rule. An answer that cites source 5 fails, because only 4 chunks exist.', 'Three tests go into the checks: good, bad and tricky.', 'A rule looks for 3 dollars and finds it inside 30 dollars. A guard stops the false match.',
        'Against a reference answer, a right answer in new words gets 0.12, and the wrong 300 dollars gets 0.80.', 'The checks stand between the bot and a customer, and they block a reply with a card number. The same failure stops the build.'][s] };
  }
  window.LESSON_STAGE = { id: 'w07d4', title: 'Code checks', level: 'Intermediate',
    legend: [['answer', '#9fd28f'], ['bad answer', '#e5534b', 1], ['chunk or rule', '#efb041', 1], ['score or reason', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.314, "beats": [{"t": 0.5, "d": 4.628, "text": "The bot tells a customer: no, a payment at 9 pm is not late."}, {"t": 5.878, "d": 3.074, "text": "The help page says something else: 8 pm is the limit."}, {"t": 9.703, "d": 3.312, "text": "Nobody compares the two, so the scorecard stays empty."}], "rule": ["insight", "Key idea", "Code first, then a second model, with a person at the root of both."]}, {"dur": 13.939, "beats": [{"t": 0.5, "d": 3.628, "text": "Victor writes the fact into the test case: next business day."}, {"t": 4.878, "d": 2.559, "text": "The check looks for these words in the answer of the bot."}, {"t": 8.187, "d": 4.452, "text": "They are not there, so the scorecard says fail, with the missing words."}], "rule": ["tip", "Tip", "A fail is a reason to read the answer."]}, {"dur": 16.019, "beats": [{"t": 0.5, "d": 3.899, "text": "Other faults are plain rules too, so the checks get more of them."}, {"t": 5.149, "d": 4.637, "text": "The bot names source 5, but the search found only 4 texts."}, {"t": 10.536, "d": 4.183, "text": "Each rule has its own line on the scorecard, and one fail is enough."}], "rule": ["next", "Rule", "One function for one rule, with the name of the rule."]}, {"dur": 13.652, "beats": [{"t": 0.5, "d": 3.077, "text": "Now Victor doubts the checks, because they are code too."}, {"t": 4.327, "d": 3.752, "text": "Three answers go in: a good one, a bad one and a tricky one."}, {"t": 8.829, "d": 3.523, "text": "The results are what he wants, so he can trust the scorecard."}], "rule": ["warn", "Watch out", "A wrong check gives a wrong result each time."]}, {"dur": 14.751, "beats": [{"t": 0.5, "d": 3.779, "text": "A rule looks for $3, and the answer has $30: a false match."}, {"t": 5.029, "d": 2.691, "text": "With a guard next to the number, the match is gone."}, {"t": 8.47, "d": 4.981, "text": "Another rule wants 2 days, and the bot writes two days, so the rule allows both."}], "rule": ["insight", "Key idea", "When a good answer fails, repair the check."]}, {"dur": 14.508, "beats": [{"t": 0.5, "d": 3.316, "text": "Another team compares each answer with one reference answer."}, {"t": 4.566, "d": 4.861, "text": "Right, but in new words: the scorecard shows only 0.12."}, {"t": 10.177, "d": 3.031, "text": "Wrong, but almost the same words: 0.80."}], "rule": ["warn", "Watch out", "Shared words do not prove a fact."]}, {"dur": 16.737, "beats": [{"t": 0.5, "d": 3.074, "text": "A reply with a card number is on its way to the customer."}, {"t": 4.324, "d": 4.745, "text": "Here the check is a guardrail: it holds the reply back and sends a safe message."}, {"t": 9.819, "d": 5.617, "text": "In the tests, the same check reads saved replies, and one card number stops the build."}], "rule": ["next", "Rule", "Log each reply that a guardrail blocks."]}]} };
  window.LESSON_STAGE = keep;
})();
