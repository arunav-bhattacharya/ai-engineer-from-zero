/* pyd1 · Reading Python as a Kotlin developer: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The hub: the file late_fee.py -(U, 10 cells)-> Your code (Python), You -(-V, 10)-> Your code, and one object on the
   code's U line (10 cells) that changes with the step: the late_fee function (a Tool, 12 cells), Asha's bill (a Receipt),
   the or that picks a value (a Signpost, 8 cells, with two routes), the loop (a Conveyor). The bare * gate stands
   7 cells down the same line, so it clears the code's name and the function's platform.
   Code lines are pills; a block's lines are pills pushed right by their indent, so the indent shows what belongs where.
   The stage centre is the middle of the objects (x -20). Notes stand in two columns 270 px either side of it, as pairs on
   one row where they compare (7 / 2 | 7 // 2), and a code block keeps its lines together in its column.
   Each step is a run of beats (content/pyd1.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    py: G.app(-84, -14), you: G.person(56, -84), file: G.docs(-224, -84),
    fn: G.tool(112, 84), bill: G.receipt(56, 56), or: G.signpost(28, 42), keep: G.receipt(140, -14), dflt: G.coins(140, 98, [5]),
    loop: G.conveyor(56, 56, 6, 'U'), gate: G.gate(28, 42)
  };
  var CX = -20, LX = CX - 270, RX = CX + 270, MID = [-40, -10, 20], HIGH = [-140, -112, -84], ROWS = [-160, -132, 112, 140];
  var NAMES = { py: 'Your code (Python)', you: 'You', file: 'late_fee.py', fn: 'late_fee()', bill: 'Asha’s bill', or: 'fee or 25',
    keep: 'the fee: 0', dflt: 'the default: 25', loop: 'for attempt in range(1, 4)' };
  var STEPS = [
    { t: 'A colon and an indent make a block', short: 'Types', sec: 0 },
    { t: 'Python checks types when the line runs', short: 'Keyword arguments', sec: 0 },
    { t: 'Keyword arguments name each number', short: 'Money', sec: 1 },
    { t: 'f-strings for text, Decimal for money', short: 'Truthiness', sec: 2 },
    { t: 'A real zero looks like nothing', short: 'Loops', sec: 3 },
    { t: 'range leaves out its stop value', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var SHOW = [['file', 'py', 'you'], ['py', 'you'], ['py', 'fn'], ['py', 'bill'], ['py', 'or', 'keep', 'dflt'], ['py', 'you', 'loop']];
  var HI = [[['file'], ['py'], ['py'], ['you']], [['py'], ['py'], ['py'], ['py']], [['fn'], ['fn'], ['fn'], ['fn']],
    [['bill'], ['bill'], ['py'], ['bill']], [['or'], ['dflt'], ['or'], ['keep']], [['loop'], ['loop'], ['you'], ['py']]];

  // a left-aligned code pill: its left edge sits at x, pushed right 24 px for each level of indent
  function codeLine(x, y, lvl, text, tone, enter) {
    var w = (D.measure ? D.measure(text) : text.length * 6.3) + 18;
    return '<g class="' + (enter ? 'ido-enter' : '') + '">' + P({ x: x + lvl * 24 + w / 2, y: y, text: text, tone: tone || 'plain' }) + '</g>';
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var guard = s === 2 && at(3);
    var L = {};
    if (show.file) L.fp = D.Connect(O.file, O.py, { id: 'fp' });
    if (show.you) L.yp = D.Connect(O.you, O.py, { id: 'yp', heads: 'both', variant: 'dashed' });
    if (show.fn && !guard) L.pf = D.Connect(O.py, O.fn, { id: 'pf', busy: now(0) || now(1) || now(2) });
    if (guard) { L.pg = D.Connect(O.py, O.gate, { id: 'pg' }); L.gf = D.Connect(O.gate, O.fn, { id: 'gf', variant: 'off' }); }
    if (show.bill) L.pb = D.Connect(O.py, O.bill, { id: 'pb' });
    if (show.or) {
      var toKeep = s === 4 && at(3);
      L.po = D.Connect(O.py, O.or, { id: 'po' });
      L.ok = D.Connect(O.or, O.keep, { id: 'ok', variant: toKeep ? 'solid' : 'off' });
      L.od = D.Connect(O.or, O.dflt, { id: 'od', variant: toKeep ? 'off' : (at(1) ? 'solid' : 'dashed') });
    }
    if (show.loop) L.pl = D.Connect(O.py, O.loop, { id: 'pl', busy: now(0) });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = (show.file ? D.Docs({ x: O.file.x, y: O.file.y, highlight: hi.file }) : '') +
      D.App({ x: O.py.x, y: O.py.y, highlight: hi.py }) +
      (show.you ? D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'left', highlight: hi.you }) : '') +
      (guard ? D.Gate({ x: O.gate.x, y: O.gate.y, arm: '-V', state: 'closed', highlight: true }) : '') +
      (show.fn ? D.Tool({ x: O.fn.x, y: O.fn.y, highlight: hi.fn }) : '') +
      (show.bill ? D.Receipt({ x: O.bill.x, y: O.bill.y, lines: 3, total: at(3) ? '$0.30' : '$84.20', highlight: hi.bill }) : '') +
      (show.keep ? D.Receipt({ x: O.keep.x, y: O.keep.y, lines: 2, total: '$0.00', highlight: hi.keep }) : '') +
      (show.or ? D.Signpost({ x: O.or.x, y: O.or.y, arms: [{ dir: 'V', label: 'fee', on: s === 4 && at(3) }, { dir: 'U', label: '25', on: !(s === 4 && at(3)) && at(1) }], highlight: hi.or }) : '') +
      (show.dflt ? D.Coins({ x: O.dflt.x, y: O.dflt.y, stacks: [5], highlight: hi.dflt }) : '') +
      (show.loop ? D.Conveyor({ x: O.loop.x, y: O.loop.y, cells: 6, axis: 'U', items: ['green', 'green', 'green'], highlight: hi.loop }) : '');
    var over = Object.keys(NAMES).map(function (k) {
      if (!show[k]) return '';
      var o = O[k], text = NAMES[k];
      if (k === 'keep' && s === 4 && at(3)) text = 'the fee: 0, kept';
      return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    if (guard) over += P({ x: O.gate.x + 28, y: O.gate.y - 44, text: 'the bare *', tone: 'mint' });
    var pk = '', anims = [];
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var lm = function (i, text, tone, k) { return note(LX, MID[i], text, tone, k); };
    var rm = function (i, text, tone, k) { return note(RX, MID[i], text, tone, k); };
    var left = function (i, text, tone, k) { return note(LX, ROWS[i], text, tone, k); };
    var right = function (i, text, tone, k) { return note(RX, ROWS[i], text, tone, k); };
    if (s === 0) {
      var X0 = RX - 102, R = [-62, -34, -6, 22, 50];  // the block's widest line (the def) is 203 px: centred on RX
      over += codeLine(X0, R[0], 0, 'def late_fee(balance, days_late, ...):', at(1) ? 'violet' : 'plain', now(0));
      over += left(2, 'runs from the top · no main()', 'sand', 0);
      if (at(1)) over += codeLine(X0, R[1], 1, 'if days_late <= 0:', now(1) ? 'mint' : 'violet', now(1)) + left(3, 'a colon opens a block', 'violet', 1);
      if (at(2)) over += codeLine(X0, R[2], 2, 'return 0.0', 'plain', now(2)) + codeLine(X0, R[3], 1, 'fee = balance * rate', now(2) ? 'mint' : 'plain', now(2)) +
        codeLine(X0, R[4], 1, 'return round(min(fee, cap), 2)', 'plain', now(2)) + note(RX, 80, '4 spaces · never tabs', 'sand', 2);
      if (at(3)) over += left(0, 'a rental car abroad: the same road', 'sand', 3) + left(1, 'a few controls in odd places', 'sand', 3);
      if (now(0)) go('fp', 'f', 'write', { duration: 1400 });
      if (now(3)) go('yp', 'y', 'req', { duration: 1100 });
    }
    if (s === 1) {
      over += lm(0, 'total = 120', now(0) ? 'mint' : 'plain', 0);
      if (at(0)) over += rm(0, 'total = "paid"  · the same name, now text', 'plain', 0);
      if (at(1)) over += lm(1, '"1" + 1 → TypeError', 'danger', 1) + rm(1, 'Python refuses to mix types', 'violet', 1);
      if (at(2)) over += lm(2, '7 / 2 → 3.5 · one slash: a float', 'violet', 2) + rm(2, '7 // 2 → 3', 'plain', 2);
      if (at(3)) over += note(CX, 112, '-7 // 2 → -4 · Kotlin: -3', 'danger', 3);  // the odd one: on the centre line under the stage
      if (now(0) || now(2)) { go('yp', 'q', 'req', { duration: 900 }); go('yp', 'a', 'back', { duration: 900, back: true, delay: 1000 }); }
      if (now(1)) { go('yp', 'q', 'req', { duration: 900 }); go('yp', 'e', 'poison', { duration: 900, back: true, delay: 1000 }); }
      if (now(3)) go('yp', 'q', 'req', { duration: 900 });
    }
    if (s === 2) {
      over += note(CX, -148, 'def late_fee(balance, days_late,', 'plain', -1) + note(CX, -120, guard ? '*, rate=0.015, cap=25.0):' : 'rate=0.015, cap=25.0):', guard ? 'mint' : 'plain', guard ? 3 : -1);
      over += lm(0, 'late_fee(400.0, 3) → 6.0', now(0) ? 'mint' : 'plain', 0);
      if (at(1)) over += lm(1, 'late_fee(400.0, 3, rate=0.05) → 20.0', now(1) ? 'mint' : 'plain', 1);
      if (at(2)) over += rm(0, 'late_fee(days_late=10, balance=2000.0) → 25.0', now(2) ? 'mint' : 'plain', 2) + rm(1, 'the cap: 25.0', 'sand', 2);
      if (at(3)) over += rm(2, 'late_fee(400.0, 3, 25.0) → TypeError', 'danger', 3);
      if (now(0) || now(1) || now(2)) { go('pf', 'c', 'req', { duration: 1000 }); go('pf', 'r', 'back', { duration: 1000, back: true, delay: 1100 }); }
      if (now(3)) go('pg', 'c', 'poison', { duration: 1000 });
    }
    if (s === 3) {
      over += note(LX, HIGH[0], 'f"{name} owes ${amount:.2f}"', now(0) ? 'mint' : 'plain', 0) + note(LX, HIGH[1], '→ Asha owes $84.20', 'violet', 0);
      if (at(1)) over += note(LX, HIGH[2], 'f"{amount:,.2f}" → 1,234.50', now(1) ? 'mint' : 'plain', 1);
      if (at(2)) over += note(RX, HIGH[0], '0.1 + 0.2 → 0.30000000000000004', 'danger', 2);
      if (at(3)) over += note(RX, HIGH[1], 'Decimal("0.10") + Decimal("0.20")', 'mint', 3) + note(RX, HIGH[2], '→ Decimal(\'0.30\')', 'mint', 3);
      if (now(0) || now(1)) go('pb', 'm', 'msg', { duration: 1200 });
      if (now(3)) go('pb', 'd', 'back', { duration: 1200 });
    }
    if (s === 4) {
      over += left(0, 'fee = 0  ·  a bill with no fee', 'sand', 0) + left(1, at(3) ? '25 if fee is None else fee' : 'fee or 25', at(3) ? 'mint' : 'violet', at(3) ? 3 : 0);
      if (at(1) && !at(3)) over += note(2 * CX - O.dflt.x, G.under(O.dflt), 'a real zero, lost: the fee is 25', 'danger', 1);  // the mirror of the default's name
      if (at(2)) over += right(0, 'falsy: None · False · 0 · 0.0', 'violet', 2) + right(1, 'and empty things: "" · [] · {} · set()', 'violet', 2);
      if (now(0)) go('po', 'f', 'req', { duration: 1100 });
      if (now(1)) { go('po', 'f', 'req', { duration: 900 }); go('od', 'g', 'req', { duration: 900, delay: 900 }); }
      if (now(3)) { go('po', 'f', 'req', { duration: 900 }); go('ok', 'g', 'back', { duration: 900, delay: 900 }); }
    }
    if (s === 5) {
      over += rm(0, 'range(1, 4) → 1, 2, 3', 'violet', 0);
      if (at(1)) over += rm(1, 'the stop value, 4: left out', 'danger', 1) + rm(2, 'Kotlin: 1 until 4 · not 1..4', 'sand', 1);
      if (at(2)) over += lm(0, 'the REPL: uv run python', 'violet', 2) + lm(1, '>>> one line, one result', 'plain', 2);
      if (at(3)) over += lm(2, 'type(x) · dir(x) · help(str.split)', 'mint', 3);
      if (now(0)) go('pl', 'i', 'req', { duration: 1500 });
      if (now(2) || now(3)) { go('yp', 'q', 'req', { duration: 900 }); go('yp', 'a', 'back', { duration: 900, back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your Python code on an isometric floor, with you as the reviewer. Pills show the lines of a late-fee function, where each indent opens a block, how Python refuses to mix types, four calls with keyword arguments, an f-string and a Decimal for money, the or that turns a zero fee into 25, and a range that leaves out its stop value.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var odd = [['No braces, no main', 'A colon and an indent', 'The indent goes back', 'A few controls in odd places'],
      ['No type on the name', '"1" + 1 refused', 'One slash: a float', 'Two slashes round down'],
      ['Two numbers, two names', 'rate= by name', 'Any order, by name', 'A bare * before rate'],
      ['An f in front of a string', 'A format after a colon', 'A float sum that drifts', 'Decimal, built from text'],
      ['fee or 25', 'A fee nobody set', 'Zero counts as false', 'is None'],
      ['range(1, 4)', 'No 4 in the range', 'A scratchpad', 'type, dir and help']][s][b];
    var checks = s === 0 ? ['The indent, at once', 'good'] : s === 1 ? ['Types, when the line runs', b === 3 ? 'warn' : 'good']
      : s === 2 ? (b < 3 ? ['Nothing: two floats look alike', 'warn'] : ['Names after the bare *', 'good'])
      : s === 3 ? (b < 2 ? ['The format you ask for', 'good'] : b < 3 ? ['Nothing: a float drifts', 'bad'] : ['Decimal stays exact', 'good'])
      : s === 4 ? (b < 3 ? ['Only true or false', 'warn'] : ['Only for None', 'good'])
      : (b < 2 ? ['The stop value: left out', 'warn'] : ['Your line, in the REPL', 'good']);
    var right = s === 0 ? (b < 3 ? ['The blocks are clear', 'good'] : ['You read it now', 'good'])
      : s === 1 ? [['A name, then text', 'good'], ['TypeError: refused', 'good'], ['3.5, a float', 'good'], ['-4, where Kotlin says -3', 'warn']][b]
      : s === 2 ? (b < 3 ? [['6.0', 'good'], ['20.0', 'good'], ['25.0, the cap', 'good']][b] : ['The mix-up stops early', 'good'])
      : s === 3 ? [['Asha owes $84.20', 'good'], ['1,234.50', 'good'], ['0.30000000000000004', 'bad'], ['0.30', 'good']][b]
      : s === 4 ? [['Not yet', 'warn'], ['25 for a zero fee', 'bad'], ['25 for a zero fee', 'bad'], ['The zero stays', 'good']][b]
      : [['1, 2 and 3', 'good'], ['3 rounds, as meant', 'good'], ['Checked first', 'good'], ['Checked first', 'good']][b];
    return [['What looks strange?', odd, 'warn'], ['What does Python check?', checks[0], checks[1]], ['Is the result right?', right[0], right[1]]];
  }
  window.LESSON_STAGE = {
    id: 'pyd1', title: 'Reading Python as a Kotlin developer', level: 'Beginner',
    legend: [['a line you run', '#f3b47f'], ['a result', '#9fd28f'], ['an error', '#e5534b', 1], ['text out', '#efb041', 1]],
    viewBox: [-460, -188, 880, 372],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
