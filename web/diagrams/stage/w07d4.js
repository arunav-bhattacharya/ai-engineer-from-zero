/* w07d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d4 · Code checks: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w07d4.tour.json). The checks are the hub in the middle: Bill bot (nw) -> Checks -> Scorecard (ne); Victor (se) writes and reads the checks.
   The place sw changes from step to step: chunks, tests, the rule, the reference answer, the customer. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // Arms of 10 cells (wide) and 8.5 cells (phone) from the hub. say: the bubble of the bot, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -178, 492, 372], ax: 140, ay: 70, say: [-70, -146, 164, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], ax: 119, ay: 59.5, say: [-84, -140, 150, 'bl'] }
  };
  var STEPS = ['A wrong citation', 'Rules that code can check', 'One check, one rule', 'Traps in the text', 'A reference answer', 'Stop it or count it']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 4, 4];
  var SW = ['Chunks', 'Chunks', 'Tests', 'Rule', 'Reference', 'Customer'];
  var HOT = [[['in'], ['sw'], ['out']], [['vi'], ['in', 'sw'], ['in', 'out']], [['vi'], ['out'], ['sw']], [['in', 'sw'], ['sw'], ['vi']], [['sw'], ['in', 'out'], ['in', 'out'], []], [['in'], ['sw'], ['out'], ['out']]];
  var HI = [['nw', 'sw', 'ne'], ['se', 'hub', 'ne'], ['hub', 'ne', 'sw'], ['ne', 'hub', 'se'], ['sw', 'ne', 'ne', 'hub'], ['hub', 'sw', 'ne', 'ne']];
  var row = function (l, m) { return { label: l, mark: m }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], X = F.ax, Y = F.ay, h = HI[s][b], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var cust = s === 5, rule = s === 3;
    var O = { hub: G.app(0, 0), nw: G.person(-X, -Y), ne: G.form(X, -Y), se: G.person(X, Y), sw: G[cust ? 'person' : rule ? 'form' : 'docs'](-X, Y) };
    var N = { hub: 'Checks', nw: 'Bill bot', ne: 'Scorecard', se: 'Victor', sw: SW[s] };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('in', 'nw', 'hub') + link('out', 'hub', 'ne') + link('vi', 'se', 'hub', 'both') + (cust ? link('sw', 'hub', 'sw') : link('sw', 'sw', 'hub'));
    var rows = [
      [row('source', at(2) ? 'bad' : '')],
      [row('format', at(1) ? 'ok' : ''), row('source', at(1) ? 'ok' : ''), row('fact', at(1) ? 'ok' : ''), row('no card', at(2) ? 'bad' : '')],
      [row('source', at(1) ? 'ok' : ''), row('fact', at(1) ? 'bad' : ''), row('no card', at(1) ? 'ok' : '')],
      [row(b < 2 ? '$3' : 'days', b === 1 ? 'bad' : 'ok')],
      [row('right', at(1) ? 'bad' : ''), row('wrong', at(2) ? 'ok' : '')],
      [row('source', at(2) ? 'ok' : ''), row('fact', at(2) ? 'ok' : ''), row('no card', at(2) ? 'bad' : '')]][s];
    if (s === 4) rows = [row('0.12', ''), row('0.80', '')].slice(0, Math.max(0, Math.min(2, b))).concat([{}, {}].slice(0, 2 - Math.min(2, b)));
    var ents = D.Person({ x: O.nw.x, y: O.nw.y, role: 'bot', face: 'right', highlight: h === 'nw' }) +
      D.Form({ x: O.ne.x, y: O.ne.y, rows: rows, highlight: h === 'ne' }) + D.App({ x: 0, y: 0, highlight: h === 'hub' }) +
      (cust ? D.Person({ x: O.sw.x, y: O.sw.y, role: 'customer', cut: 'long', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light', face: 'right', highlight: h === 'sw' }) :
        rule ? D.Form({ x: O.sw.x, y: O.sw.y, rows: at(2) ? [row('2 days'), row('two days')] : [row('$3')], highlight: h === 'sw' }) :
          D.Docs({ x: O.sw.x, y: O.sw.y, count: s < 2 ? 4 : s === 2 ? 3 : null, highlight: h === 'sw' })) +
      D.Person({ x: O.se.x, y: O.se.y, role: 'person', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: '#B98A68', wears: 'jumper', legs: '#465069', hold: 'laptop', face: 'left', highlight: h === 'se' });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: h === k ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1200 }, o || {})]); };
    var say = function (text, tone, k) { over += S({ x: F.say[0], y: F.say[1], text: text, tone: tone, tail: F.say[3], max: !phone && text.length > 50 ? 184 : F.say[2], hold: phone, enter: now(k) }); };
    // a note stands under the name; the note of the scorecard stands over it, because Victor stands below
    var note = function (k, text, tone, from) { over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: O[k].x, y: k === 'ne' ? O.ne.y - 30 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>'; };
    if (s === 0) {
      say('The late fee is $30 [5].', 'bot', 0);
      if (at(1)) note('sw', 'only 4 chunks', 'sand', 1);
      if (at(2)) note('ne', '[5] does not exist', 'danger', 2);
      if (now(0)) go('in', 'a', 'back'); if (now(1)) go('sw', 'c', 'msg'); if (now(2)) go('out', 'r', 'mine');
    }
    if (s === 1) {
      if (at(1)) say(b < 2 ? 'The late fee is $30 [1].' : 'Your card 4111 1111 1111 1111 is fine.', 'bot', b);
      note('se', 'failure list', 'violet', 0);
      if (at(1)) { note('hub', 'plain rules', 'mint', 1); note('sw', 'real sources', 'sand', 1); }
      if (at(2)) note('ne', 'a card number', 'danger', 2);
      if (now(0)) go('vi', 'v', 'mine'); if (now(1)) { go('in', 'a', 'back'); go('sw', 'c', 'msg'); } if (now(2)) { go('in', 'a', 'poison'); go('out', 'r', 'mine', { delay: 1200 }); }
    }
    if (s === 2) {
      say('There is a late fee [1].', 'bot', 0);
      note('hub', 'one rule, one reason', 'violet', 0);
      if (at(1)) note('ne', 'missing: $30', 'danger', 1);
      if (at(2)) note('sw', 'good, bad, tricky', 'mint', 2);
      if (now(0)) go('vi', 'v', 'mine'); if (now(1)) go('out', 'r', 'mine'); if (now(2)) go('sw', 't', 'msg');
    }
    if (s === 3) {
      say(b < 2 ? 'The late fee is $30 [1].' : 'It runs two days before the due date [2].', 'bot', b < 2 ? 0 : 2);
      if (b < 2) note('ne', b ? 'no match' : 'a false match', b ? 'mint' : 'danger', b);
      if (b === 1) note('hub', 'no digit next to it', 'mint', 1);
      if (b < 2) note('sw', 'looks for $3', 'sand', 0);
      if (at(2)) { note('sw', 'both are right', 'mint', 2); note('se', 'repairs the check', 'violet', 2); }
      if (now(0)) { go('in', 'a', 'back'); go('sw', 'f', 'msg'); } if (now(1)) go('sw', 'g', 'msg'); if (now(2)) go('vi', 'v', 'mine');
    }
    if (s === 4) {
      if (at(1)) say(b < 2 ? 'If you pay after the due date, we charge you thirty dollars.' : 'The late fee is $300.', b < 2 ? 'good' : 'bad', Math.min(b, 2));
      note('sw', 'says: $30', 'sand', 0);
      if (at(1)) note('ne', b < 2 ? 'right: only 0.12' : 'wrong: 0.80', 'danger', Math.min(b, 2));
      if (at(3)) note('hub', 'guard the amount', 'mint', 3);
      if (now(0)) go('sw', 'f', 'msg'); if (now(1) || now(2)) { go('in', 'a', b < 2 ? 'back' : 'poison'); go('out', 'r', 'mine', { delay: 1200 }); }
    }
    if (cust) {
      say('Your card 4111 1111 1111 1111 is fine.', 'bad', 0);
      note('hub', b < 2 ? 'a guardrail' : 'an evaluator', b < 2 ? 'violet' : 'sand', b < 2 ? 0 : 2);
      if (at(1)) note('sw', 'a safe message', 'mint', 1);
      if (at(2)) note('ne', b < 3 ? '1 failure' : 'the build stops', b < 3 ? 'sand' : 'danger', b);
      if (now(0)) go('in', 'a', 'poison'); if (now(1)) go('sw', 'm', 'back'); if (now(2)) go('out', 'r', 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The bill bot cites source 5, but the search sent only 4 chunks. The checks mark the source as wrong on the scorecard.', 'The checks look at the format, the source, the fact and the card number.',
        'One check fails, so the case fails. Three tests go into the checks: good, bad and tricky.', 'A rule looks for 3 dollars and finds it inside 30 dollars. A guard stops the false match.',
        'Against a reference answer, a right answer in new words gets 0.12, and the wrong 300 dollars gets 0.80.', 'The checks stand between the bot and a customer, and they block a reply with a card number. The same failure stops the build.'][s] };
  }
  window.LESSON_STAGE = { id: 'w07d4', title: 'Code checks', level: 'Intermediate',
    legend: [['answer', '#9fd28f'], ['bad answer', '#e5534b', 1], ['chunk or rule', '#efb041', 1], ['score or reason', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.111, "beats": [{"t": 0.5, "d": 5.661, "text": "The bot of Victor says that the late fee is 30 dollars, and it cites source 5."}, {"t": 6.911, "d": 2.071, "text": "But the search sent only 4 chunks."}, {"t": 9.732, "d": 4.079, "text": "A few lines of code catch this fault, free and the same each time."}], "rule": ["insight", "Key idea", "Code first, judge second, with a human at the root of both."]}, {"dur": 14.063, "beats": [{"t": 0.5, "d": 4.042, "text": "Victor looks at his groups of failures, and many of them are plain rules."}, {"t": 5.292, "d": 3.275, "text": "Code can check the format, the source and the facts that must appear."}, {"t": 9.317, "d": 3.446, "text": "Code also finds what must never appear, such as a card number."}], "rule": ["tip", "Tip", "For agents, check the end state, not the order of tool calls."]}, {"dur": 13.802, "beats": [{"t": 0.5, "d": 3.918, "text": "Each check is one small function with one rule, and it gives a reason."}, {"t": 5.168, "d": 3.037, "text": "A case passes only if every check passes."}, {"t": 8.955, "d": 3.546, "text": "A check can have bugs too, so Victor tests it with three answers."}], "rule": ["warn", "Watch out", "A buggy check reports wrong verdicts with full confidence."]}, {"dur": 16.75, "beats": [{"t": 0.5, "d": 5.291, "text": "One rule looks for $3, and it also finds it inside $30."}, {"t": 6.541, "d": 4.864, "text": "A guard repairs this: no digit can stand before or after the number."}, {"t": 12.155, "d": 3.295, "text": "When a check fails a good answer, Victor repairs the check."}], "rule": ["insight", "Key idea", "A check that fails a good answer is a wrong check."]}, {"dur": 19.624, "beats": [{"t": 0.5, "d": 4.741, "text": "Some cases have a reference answer, and a score counts the shared words."}, {"t": 5.991, "d": 3.395, "text": "A right answer in new words gets only 0.12."}, {"t": 10.136, "d": 3.833, "text": "The wrong answer, $300, gets 0.80."}, {"t": 14.719, "d": 3.605, "text": "So the score is a signal, and a code check must guard the fact."}], "rule": ["warn", "Watch out", "Word overlap and embeddings miss flipped facts."]}, {"dur": 17.44, "beats": [{"t": 0.5, "d": 3.414, "text": "The card check can also run before the customer sees the reply."}, {"t": 4.664, "d": 3.119, "text": "Then it is a guardrail, and it blocks the reply."}, {"t": 8.533, "d": 4.16, "text": "After the replies, the same check is an evaluator that counts the failures."}, {"t": 13.443, "d": 2.697, "text": "One leaked card number is enough to stop the build."}], "rule": ["next", "Rule", "Log each time that a guardrail fires. A false alarm is a bug in production."]}]} };
  window.LESSON_STAGE = keep;
})();
