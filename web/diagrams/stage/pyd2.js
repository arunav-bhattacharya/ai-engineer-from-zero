/* pyd2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd2 · Data every day: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The hub: the file bills.json -(U, 10 cells)-> Your code (Python), You -(-V, 10)-> Your code, and one object on the
   code's U line (10 cells) that changes with the step: the list of bills (a Table), one bill as a dict (a Form),
   the comprehension (a Conveyor, then an if Gate 8 cells on), the numbered pairs (a Table), the sort (a Podium), and the Bill
   dataclass (a Form). On the code's -V line (10 cells): the masked card (a Card), and later the report (a Receipt).
   The stage centre is the middle of the objects (x -20). Notes stand in two columns 270 px either side of it: beside the
   objects (MID), or in the corner bands (TOP, LOW) when the file and the card fill the left side. A step's contrast sits
   on one row: the bug faces its fix. A step's odd note stands on the centre line.
   Each step is a run of beats (content/pyd2.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    py: G.app(-84, -14), you: G.person(56, -84), file: G.docs(-224, -84),
    tab: G.table(56, 56, 6, 3), card: G.card(-224, 56), form: G.form(56, 56),
    belt: G.conveyor(56, 56, 6, 'U'), gate: G.gate(168, 112), pairs: G.table(56, 56, 6, 2), pod: G.podium(56, 56),
    rep: G.receipt(-224, 56)
  };
  var CX = -20, LX = CX - 270, RX = CX + 270, MID = [-40, -10, 20], TOP = [-160, -132], LOW = [140, 168], HIGH = [-150, -122, -94, -66];
  var STEPS = [
    { t: 'A slice takes a piece and never fails', short: 'Dicts', sec: 0 },
    { t: 'A missing key: a bug or a default', short: 'Comprehensions', sec: 1 },
    { t: 'One line filters and maps', short: 'enumerate and zip', sec: 2 },
    { t: 'enumerate numbers, zip pairs', short: 'Sorting', sec: 3 },
    { t: 'sort() returns None', short: 'JSON', sec: 4 },
    { t: 'JSON in, a dataclass out', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var SHOW = [['file', 'py', 'you', 'tab', 'card'], ['py', 'you', 'form'], ['py', 'you', 'belt', 'gate'], ['py', 'you', 'pairs'],
    ['py', 'you', 'tab', 'pod'], ['file', 'py', 'form', 'rep']];
  var HI = [[['file'], ['tab'], ['card'], ['py']], [['form'], ['form'], ['form'], ['py']], [['py'], ['belt'], ['gate'], ['py']],
    [['you'], ['pairs'], ['pairs'], ['pairs']], [['tab'], ['tab'], ['pod'], ['pod']], [['file'], ['form'], ['rep'], ['form']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    if (s === 0 && !at(2)) show.card = false;
    if (s === 4) { show.tab = !at(2); show.pod = at(2); }
    if (s === 5) { show.form = at(1); show.rep = at(2); }
    var L = {};
    if (show.file) L.fp = D.Connect(O.file, O.py, { id: 'fp' });
    if (show.you) L.yp = D.Connect(O.you, O.py, { id: 'yp', heads: 'both', variant: 'dashed' });
    if (show.tab) L.pt = D.Connect(O.py, O.tab, { id: 'pt', variant: s === 4 && at(1) ? 'off' : 'solid' });
    if (show.card) L.pc = D.Connect(O.py, O.card, { id: 'pc' });
    if (show.form) L.pf = D.Connect(O.py, O.form, { id: 'pf' });
    if (show.belt) {
      L.pb = D.Connect(O.py, O.belt, { id: 'pb', busy: now(1) });
      if (at(2)) L.bg = D.Connect(O.belt, O.gate, { id: 'bg' });
    }
    if (show.pairs) L.pp = D.Connect(O.py, O.pairs, { id: 'pp' });
    if (show.pod) L.pd = D.Connect(O.py, O.pod, { id: 'pd' });
    if (show.rep) L.pr = D.Connect(O.py, O.rep, { id: 'pr' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    // the belt: 3 bills; once the filter runs, the due ones are green and the paid one grey
    var beltItems = at(2) ? ['green', 'slab', 'green'] : ['orange', 'orange', 'orange'];
    var pairStatus = s === 3 && at(2) ? ['ok', 'ok', 'ok', 'ok', 'ok', 'bad'] : null;
    var formRows = s === 1
      ? [{ label: 'id' }, { label: 'biller' }, { label: 'amount' }, { label: 'status', mark: now(1) ? 'bad' : at(2) ? 'ok' : undefined }]
      : [{ label: 'id', mark: 'ok' }, { label: 'biller', mark: 'ok' }, { label: at(3) ? 'amount: "oops"' : 'amount', mark: at(3) ? 'bad' : 'ok' }, { label: 'status', mark: 'ok' }];
    var ents = (show.file ? D.Docs({ x: O.file.x, y: O.file.y, highlight: hi.file }) : '') +
      D.App({ x: O.py.x, y: O.py.y, highlight: hi.py }) +
      (show.you ? D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'left', highlight: hi.you }) : '') +
      (show.tab ? D.Table({ x: O.tab.x, y: O.tab.y, rows: 6, cols: 3, hl: s === 0 ? (now(1) ? [5] : at(2) ? [1, 2] : []) : [], dim: s === 4 && at(1), highlight: hi.tab }) : '') +
      (show.card ? D.Card({ x: O.card.x, y: O.card.y, last4: '1234', highlight: hi.card, enter: now(2) }) : '') +
      (show.form ? D.Form({ x: O.form.x, y: O.form.y, title: s === 1 ? 'bill' : 'Bill', rows: formRows, highlight: hi.form, enter: s === 5 && now(1) }) : '') +
      (show.gate && at(2) ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'open', highlight: hi.gate, enter: now(2) }) : '') +
      (show.belt ? D.Conveyor({ x: O.belt.x, y: O.belt.y, cells: 6, axis: 'U', items: beltItems, highlight: hi.belt }) : '') +
      (show.pairs ? D.Table({ x: O.pairs.x, y: O.pairs.y, rows: 6, cols: 2, hl: now(1) ? [0, 1, 2, 3, 4, 5] : [], status: pairStatus, highlight: hi.pairs }) : '') +
      (show.pod ? D.Podium({ x: O.pod.x, y: O.pod.y, highlight: hi.pod, enter: now(2) }) : '') +
      (show.rep ? D.Receipt({ x: O.rep.x, y: O.rep.y, lines: 4, total: '$1,545.28', highlight: hi.rep, enter: now(2) }) : '');
    var NAMES = { py: 'Your code (Python)', you: 'You', file: 'bills.json', tab: s === 4 ? 'bills = bills.sort()' : 'bills: a list of 6',
      card: 'the card, masked', form: s === 1 ? 'one bill: a dict' : 'Bill: a frozen dataclass', belt: 'for b in bills', gate: 'if b["status"] == "due"',
      pairs: 'enumerate and zip', pod: 'sorted, the largest first', rep: 'the report: 5 open, $1,545.28' };
    var over = Object.keys(NAMES).map(function (k) {
      if (!show[k] || (k === 'gate' && !at(2))) return '';
      var o = O[k], text = NAMES[k];
      return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : k === 'tab' && s === 4 && at(1) ? 'danger' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var lm = function (i, text, tone, k) { return note(LX, MID[i], text, tone, k); };
    var rm = function (i, text, tone, k) { return note(RX, MID[i], text, tone, k); };
    var lh = function (i, text, tone, k) { return note(LX, HIGH[i], text, tone, k); };
    var rh = function (i, text, tone, k) { return note(RX, HIGH[i], text, tone, k); };
    if (s === 0) {
      // four corners round the hub: the questions | the index, the card's mask (by the card) | the drawer; the slice on the centre line
      over += note(LX, TOP[0], 'Which bills are open?', 'sand', 0) + note(LX, TOP[1], 'How much do they add up to?', 'sand', 0);
      if (at(1)) over += note(RX, TOP[0], 'items[-1] → the last item', now(1) ? 'mint' : 'plain', 1) + note(RX, TOP[1], 'no items[items.size - 1]', 'sand', 1);
      if (at(2)) over += note(CX, 154, 'items[1:3] → items 1 and 2', 'violet', 2) + note(LX, LOW[0], 'card[-4:] → "1234"', 'violet', 2) +
        note(LX, LOW[1], '"*" * 12 + card[-4:] → a masked card', 'mint', 2);
      if (at(3)) over += note(RX, LOW[0], 'a kitchen drawer: lists are spoons', 'sand', 3) + note(RX, LOW[1], 'dicts are jars · tuples are sealed packets', 'sand', 3);
      if (now(0)) go('fp', 'f', 'write', { duration: 1400 });
      if (now(1)) { go('pt', 'q', 'req', { duration: 900 }); go('pt', 'a', 'back', { duration: 900, back: true, delay: 1000 }); }
      if (now(2)) go('pc', 'm', 'write', { duration: 1200 });
    }
    if (s === 1) {
      over += lm(0, 'bill = {"id": "B-101", "amount": 84.2, ...}', now(0) ? 'mint' : 'plain', 0) + lm(1, 'a dict · like MutableMap', 'violet', 0);
      if (at(1)) over += rm(0, 'bill["status"] → KeyError', 'danger', 1);
      if (at(2)) over += rm(1, 'bill.get("status", "due") → "due"', 'mint', 2);
      if (at(3)) over += note(LX, 136, 'set(billers) → 4 billers, no duplicates', 'violet', 3) + note(RX, 136, '(biller, amount): a tuple can be a key', 'violet', 3);
      if (now(0)) go('pf', 'r', 'req', { duration: 1100 });
      if (now(1)) { go('pf', 'q', 'req', { duration: 900 }); go('pf', 'e', 'poison', { duration: 900, back: true, delay: 1000 }); }
      if (now(2)) { go('pf', 'q', 'req', { duration: 900 }); go('pf', 'a', 'back', { duration: 900, back: true, delay: 1000 }); }
    }
    if (s === 2) {
      // the Kotlin chain and the generator face the comprehension, row for row, high: the gate reaches the bottom edge
      over += lh(0, 'Kotlin: bills.filter { … }.map { it.id }', 'plain', 0) + lh(1, 'Python: one comprehension', 'violet', 0);
      over += rh(0, '[b["id"]  · what each bill becomes', now(2) ? 'mint' : 'plain', 0) +
        rh(1, 'for b in bills  · the loop', now(1) ? 'mint' : 'plain', 0) +
        rh(2, 'if b["status"] == "due"]  · the filter', now(2) ? 'mint' : 'plain', 0);
      if (at(2)) over += rh(3, '→ [\'B-101\', \'B-103\', \'B-105\', \'B-106\']', 'mint', 2);
      if (at(3)) over += lh(2, 'sum(b["amount"] for b in bills if …)', 'violet', 3) + lh(3, 'a generator: no list built · 1545.28', 'mint', 3);
      if (now(1)) go('pb', 'i', 'req', { duration: 1500 });
      if (now(2)) { go('pb', 'i', 'req', { duration: 900 }); go('bg', 'j', 'req', { duration: 900, delay: 900 }); }
      if (now(3)) { go('bg', 'k', 'back', { duration: 900, back: true }); go('pb', 'l', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 3) {
      // the task over the stage, enumerate | zip, the fix under the stage
      over += note(CX, -150, 'Number the bills 1 to 6 for a call', 'sand', 0);
      if (at(1)) over += lm(0, 'for i, bill in enumerate(bills, start=1):', now(1) ? 'mint' : 'plain', 1) + lm(1, '1 B-101 · 2 B-102 · 3 B-103 …', 'violet', 1);
      if (at(2)) over += rm(0, 'dict(zip(ids, amounts))', 'plain', 2) + rm(1, '6 ids, 5 amounts → 5 pairs, no error', 'danger', 2);
      if (at(3)) over += note(CX, 150, 'zip(ids, amounts, strict=True) → ValueError', 'mint', 3);
      if (now(0)) go('yp', 'q', 'req', { duration: 1100 });
      if (now(1)) go('pp', 'n', 'write', { duration: 1300 });
      if (now(2)) go('pp', 'z', 'req', { duration: 1300 });
      if (now(3)) { go('pp', 'z', 'req', { duration: 900 }); go('pp', 'e', 'poison', { duration: 900, back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += lm(0, 'bills = bills.sort()', 'danger', 0);
      if (at(1)) over += lm(1, 'sort() returns None · the list is gone', 'danger', 1);
      if (at(2)) over += rm(0, 'sorted(bills, key=lambda b: b["amount"],', 'mint', 2) + rm(1, 'reverse=True) → a new list', 'mint', 2);
      if (at(3)) over += rm(2, '1st: B-105 · Card Co · 1,250.00', 'violet', 3) + lm(2, 'min and max take the same key=', 'sand', 3);
      if (now(0)) go('pt', 's', 'req', { duration: 1100 });
      if (now(1)) go('yp', 'e', 'poison', { duration: 1100 });
      if (now(2)) { go('pd', 's', 'req', { duration: 900 }); go('pd', 'a', 'back', { duration: 900, back: true, delay: 1000 }); }
    }
    if (s === 5) {
      // JSON in (over the file) | the dataclass out; the right side has one object, so it takes the odd note
      over += lh(0, 'json.loads(path.read_text())', now(0) ? 'mint' : 'plain', 0) + lh(1, '→ a list of 6 dicts · null → None', 'violet', 0);
      if (at(1)) over += rh(0, 'Bill(**row) · @dataclass(frozen=True)', now(1) ? 'mint' : 'plain', 1);
      if (at(3)) over += rh(1, 'Bill(..., amount="oops") → no error', 'danger', 3) + rh(2, 'a dataclass does not check types', 'sand', 3);
      if (now(0)) go('fp', 'f', 'write', { duration: 1400 });
      if (now(1)) go('pf', 'b', 'write', { duration: 1200 });
      if (now(2)) go('pr', 'r', 'write', { duration: 1200 });
      if (now(3)) go('pf', 'x', 'poison', { duration: 1200 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your Python code on an isometric floor, with a file of six fake bills. A table of bills shows slices, a masked card, a form shows a dict with a missing key, a belt behind an if gate shows a comprehension, numbered pairs show enumerate and zip, a podium shows a sort with a key, and a frozen Bill form shows a dataclass that takes a bad amount without a word.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var ask = [['Which bills are open?', 'The last item', 'A piece and a mask', 'Spoons, jars, packets'],
      ['One bill', 'A missing key', 'An optional key', 'Unique and sealed'],
      ['The due ids', 'The loop', 'The filter', 'The total'],
      ['Numbers for a call', 'Each with its bill', 'Two lists in pairs', 'Lists of different lengths'],
      ['Largest first', 'Where did the list go?', 'A new list', 'The top bill'],
      ['Read the file', 'A shape for each bill', 'The report', 'A bad amount']][s][b];
    var gives = s === 0 ? [['A list of 6 dicts', 'good'], ['items[-1]', 'good'], ['A slice, never an error', 'good'], ['The right tool for each job', 'good']][b]
      : s === 1 ? [['A dict', 'good'], ['KeyError', 'bad'], ['The default', 'good'], ['A set and a tuple', 'good']][b]
      : s === 2 ? [['One line', 'good'], ['for b in bills', 'good'], ['if b["status"] == "due"', 'good'], ['A generator', 'good']][b]
      : s === 3 ? [['Not yet', 'warn'], ['enumerate', 'good'], ['zip: stops in silence', 'bad'], ['strict=True: an error', 'good']][b]
      : s === 4 ? [['sort() in place', 'warn'], ['None', 'bad'], ['sorted(key=...)', 'good'], ['B-105, 1,250.00', 'good']][b]
      : [['Dicts with no types', 'warn'], ['A frozen dataclass', 'good'], ['5 open, $1,545.28', 'good'], ['No check at all', 'bad']][b];
    var right = s === 0 ? (b < 2 ? ['Not yet', 'warn'] : ['Yes', 'good'])
      : s === 1 ? [['Yes', 'good'], ['Loud, on purpose', 'good'], ['Yes', 'good'], ['Yes', 'good']][b]
      : s === 2 ? (b < 2 ? ['Not yet', 'warn'] : ['Yes, in one line', 'good'])
      : s === 3 ? [['Not yet', 'warn'], ['Yes', 'good'], ['No: a bill is lost', 'bad'], ['The bug shows at once', 'good']][b]
      : s === 4 ? (b < 2 ? ['No: the list is gone', 'bad'] : ['Yes', 'good'])
      : (b < 3 ? ['Yes', 'good'] : ['No: "oops" went in', 'bad']);
    return [['What does the teammate need?', ask, 'warn'], ['What does Python give?', gives[0], gives[1]], ['Is the answer right?', right[0], right[1]]];
  }
  window.LESSON_STAGE = {
    id: 'pyd2', title: 'Data every day', level: 'Beginner',
    legend: [['a line you run', '#f3b47f'], ['a result', '#9fd28f'], ['an error', '#e5534b', 1], ['data in', '#efb041', 1]],
    viewBox: [-460, -177, 880, 372],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 30.289, "beats": [{"t": 0.5, "d": 7.043, "text": "A teammate sends bills.json: six fake bills from four billers. Which bills are open, and what is the total?"}, {"t": 8.293, "d": 6.252, "text": "A list keeps values in order. items[-1] is the last item, with no size sums."}, {"t": 15.295, "d": 6.627, "text": "A slice takes a piece and leaves out the stop index. card[-4:] gives the last four digits."}, {"t": 22.672, "d": 6.317, "text": "The data tools are a kitchen drawer: lists are spoons, dicts are jars with labels, tuples are sealed packets."}], "rule": ["tip", "Analogy", "A kitchen drawer: spoons, jars, sealed packets and a bowl."]}, {"dur": 24.326, "beats": [{"t": 0.5, "d": 6.124, "text": "Python reads each JSON object as a dict, like MutableMap in Kotlin."}, {"t": 7.374, "d": 4.43, "text": "One bill has no status key. bill[\"status\"] raises a KeyError."}, {"t": 12.555, "d": 4.885, "text": "bill.get(\"status\", \"due\") gives the default. Use it when the key is optional."}, {"t": 18.189, "d": 4.837, "text": "A set drops duplicates. A tuple is sealed, so it can be a dict key."}], "rule": ["next", "Rule", "d[key] when a missing key is a bug, d.get(key, default) when it is optional."]}, {"dur": 23.802, "beats": [{"t": 0.5, "d": 4.817, "text": "Kotlin writes filter, then map. Python writes one comprehension."}, {"t": 6.067, "d": 3.986, "text": "Read it from the middle: for b in bills is the loop."}, {"t": 10.804, "d": 6.114, "text": "if b[\"status\"] == \"due\" is the filter. b[\"id\"] at the front is what each bill becomes."}, {"t": 17.668, "d": 4.834, "text": "Inside sum(), with no brackets, a generator adds the amounts and builds no list."}], "rule": ["insight", "Key idea", "Read a comprehension from the middle out."]}, {"dur": 22.838, "beats": [{"t": 0.5, "d": 4.216, "text": "The teammate wants the bills numbered 1 to 6 for a call with a customer."}, {"t": 5.466, "d": 5.425, "text": "enumerate(bills, start=1) gives each number with its bill. You keep no counter."}, {"t": 11.641, "d": 5.103, "text": "zip pairs two lists. A plain zip stops in silence at the shorter list."}, {"t": 17.495, "d": 4.043, "text": "With strict=True, zip raises a ValueError when the lengths differ."}], "rule": ["warn", "The trap", "A plain zip stops in silence at the shorter list."]}, {"dur": 25.394, "beats": [{"t": 0.5, "d": 5.039, "text": "Largest first, please. You write bills = bills.sort()."}, {"t": 6.289, "d": 5.504, "text": "sort() changes the list in place and returns None. The list is gone."}, {"t": 12.543, "d": 5.354, "text": "sorted(bills, key=lambda b: b[\"amount\"], reverse=True) returns a new list."}, {"t": 18.647, "d": 5.447, "text": "B-105, the Card Co bill of 1,250.00, comes first. min and max take the same key=."}], "rule": ["next", "Rule", "In-place methods return None. Never assign their result."]}, {"dur": 25.037, "beats": [{"t": 0.5, "d": 4.894, "text": "json.loads turns the text of the file into a list of dicts."}, {"t": 6.144, "d": 4.585, "text": "Bill(**row) unpacks each dict into a frozen dataclass."}, {"t": 11.48, "d": 5.145, "text": "The report: 5 open bills, and a total of $1,545.28."}, {"t": 17.374, "d": 6.362, "text": "But Bill(amount=\"oops\") goes in without a word. A dataclass does not check types."}], "rule": ["warn", "The trap", "A dataclass does not check its types. Pydantic does."]}]} };
  window.LESSON_STAGE = keep;
})();
