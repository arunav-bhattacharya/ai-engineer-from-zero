/* pyd3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd3 · Types and validation: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The hub: payments.json from a partner -(U, 10 cells)-> Your code (Python), You -(-V, 10)-> Your code. On the code's
   U line: the add_fee function (a Tool), the None check (a Signpost, 6 cells, with routes of 8 cells to two Receipts), or the
   Pydantic model (a Gate at 7 cells, then the Payment Form at 12). On the code's -V line: the joined total (a Receipt)
   and the type checker (a Lens) at 10 cells, facing add_fee; the dataclass (a Form) and the list of errors (a Receipt)
   at 12, facing the Payment Form. In the step with three records, the TypedDict (a Form) takes the place of You on the V line.
   The stage centre is the middle of the objects (x -20). Notes stand in two columns 270 px either side of it, on the top
   band or beside the objects where the file leaves room, as pairs on one row; a step's odd note stands on the centre line.
   Each step is a run of beats (content/pyd3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    py: G.app(-84, -14), you: G.person(56, -84), file: G.docs(-224, -84),
    fn: G.tool(56, 56), sum: G.receipt(-224, 56), lens: G.lens(-224, 56),
    or: G.signpost(0, 28), up: G.receipt(112, -28), unk: G.receipt(112, 84),
    td: G.form(56, -84), dc: G.form(-252, 70), gate: G.gate(14, 35), pm: G.form(84, 70), errs: G.receipt(-252, 70)
  };
  var CX = -20, LX = CX - 270, RX = CX + 270, TOP = [-160, -132], MID = [-40, -10, 20, 50];
  var STEPS = [
    { t: 'Python ignores the hint', short: 'mypy', sec: 0 },
    { t: 'mypy reads the hints before a run', short: 'str | None', sec: 0 },
    { t: 'Narrow a str | None', short: 'Three records', sec: 1 },
    { t: 'Three records, one bad row', short: 'Pydantic', sec: 2 },
    { t: 'The receiving desk converts and checks', short: 'Errors', sec: 3 },
    { t: 'One error lists every problem', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var SHOW = [['file', 'py', 'you', 'fn', 'sum'], ['py', 'you', 'fn', 'lens'], ['py', 'you', 'or', 'up', 'unk'],
    ['file', 'py', 'td', 'dc', 'gate', 'pm'], ['file', 'py', 'you', 'gate', 'pm'], ['file', 'py', 'you', 'gate', 'pm', 'errs']];
  var HI = [[['file'], ['fn'], ['sum'], ['py']], [['lens'], ['lens'], ['lens'], ['fn']], [['or'], ['up'], ['py'], ['or']],
    [['file'], ['td'], ['dc'], ['gate']], [['gate'], ['pm'], ['pm'], ['py']], [['gate'], ['errs'], ['file'], ['errs']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    if (s === 0) show.sum = at(2);
    if (s === 3) { show.td = at(1); show.dc = at(2); show.gate = show.pm = at(3); }
    if (s === 5) show.errs = at(1);
    var shut = s === 3 || s === 5;   // the gate refuses bad data
    var L = {};
    if (show.file) L.fp = D.Connect(O.file, O.py, { id: 'fp', variant: s === 5 && now(2) ? 'dashed' : 'solid' });
    if (show.you) L.yp = D.Connect(O.you, O.py, { id: 'yp', heads: 'both', variant: 'dashed' });
    if (show.fn) L.pf = D.Connect(O.py, O.fn, { id: 'pf' });
    if (show.sum) L.ps = D.Connect(O.py, O.sum, { id: 'ps' });
    if (show.lens) L.lp = D.Connect(O.lens, O.py, { id: 'lp', busy: at(1) && !at(3) });
    if (show.or) {
      L.po = D.Connect(O.py, O.or, { id: 'po' });
      L.ou = D.Connect(O.or, O.up, { id: 'ou', variant: at(3) || now(1) ? 'solid' : 'off' });
      L.on = D.Connect(O.or, O.unk, { id: 'on', variant: at(3) ? 'solid' : 'off' });
    }
    if (show.td) L.pt = D.Connect(O.py, O.td, { id: 'pt' });
    if (show.dc) L.pd = D.Connect(O.py, O.dc, { id: 'pd' });
    if (show.gate) { L.pg = D.Connect(O.py, O.gate, { id: 'pg' }); L.gm = D.Connect(O.gate, O.pm, { id: 'gm', variant: shut ? 'off' : 'solid' }); }
    if (show.errs) L.pe = D.Connect(O.py, O.errs, { id: 'pe' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var pmRows = s === 5 ? [{ label: 'payment_id', mark: 'bad' }, { label: 'biller', mark: 'bad' }, { label: 'amount', mark: 'bad' }, { label: 'status', mark: 'bad' }]
      : s === 4 ? [{ label: 'payment_id', mark: at(2) ? 'ok' : undefined }, { label: 'biller', mark: at(2) ? 'ok' : undefined }, { label: 'amount', mark: at(2) ? 'ok' : undefined }, { label: 'status', mark: at(2) ? 'ok' : undefined }]
      : [{ label: 'id' }, { label: 'amount' }];
    var ents = (show.file ? D.Docs({ x: O.file.x, y: O.file.y, highlight: hi.file }) : '') +
      D.App({ x: O.py.x, y: O.py.y, highlight: hi.py }) +
      (show.you ? D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'left', highlight: hi.you }) : '') +
      (show.fn ? D.Tool({ x: O.fn.x, y: O.fn.y, highlight: hi.fn }) : '') +
      (show.sum ? D.Receipt({ x: O.sum.x, y: O.sum.y, lines: 2, total: '"1001.5"', highlight: hi.sum, enter: now(2) }) : '') +
      (show.lens ? D.Lens({ x: O.lens.x, y: O.lens.y, highlight: hi.lens, enter: now(0) }) : '') +
      (show.or ? D.Signpost({ x: O.or.x, y: O.or.y, arms: [{ dir: 'V', label: 'str', on: at(3) }, { dir: 'U', label: 'None', on: at(3) }], highlight: hi.or }) : '') +
      (show.up ? '<g opacity="' + (at(3) ? 1 : .45) + '">' + D.Receipt({ x: O.up.x, y: O.up.y, lines: 2, total: 'POWER CO', highlight: hi.up }) + '</g>' : '') +
      (show.unk ? '<g opacity="' + (at(3) ? 1 : .45) + '">' + D.Receipt({ x: O.unk.x, y: O.unk.y, lines: 2, total: 'UNKNOWN', highlight: hi.unk }) + '</g>' : '') +
      (show.td ? D.Form({ x: O.td.x, y: O.td.y, title: 'TypedDict', rows: [{ label: 'id' }, { label: 'oops', mark: 'ok' }], highlight: hi.td, enter: now(1) }) : '') +
      (show.dc ? D.Form({ x: O.dc.x, y: O.dc.y, title: 'dataclass', rows: [{ label: 'id' }, { label: 'oops', mark: 'ok' }], highlight: hi.dc, enter: now(2) }) : '') +
      (show.gate ? D.Gate({ x: O.gate.x, y: O.gate.y, arm: '-V', state: shut ? 'closed' : 'open', highlight: hi.gate, enter: s === 3 && now(3) }) : '') +
      (show.pm ? D.Form({ x: O.pm.x, y: O.pm.y, title: 'Payment', rows: pmRows, highlight: hi.pm }) : '') +
      (show.errs ? D.Receipt({ x: O.errs.x, y: O.errs.y, lines: 4, total: '4 errors', highlight: hi.errs, enter: now(1) }) : '');
    var NAMES = { py: 'Your code (Python)', you: 'You', file: 'payments.json · a partner', fn: 'add_fee()', sum: 'the total, as text',
      lens: 'mypy: a type checker', or: 'if biller is None', up: 'biller.upper()', unk: '"UNKNOWN"',
      td: 'TypedDict: takes "oops"', dc: 'dataclass: takes "oops"', gate: s === 3 ? 'Pydantic: refused' : 'the receiving desk', pm: s === 3 ? 'BaseModel' : 'Payment(BaseModel)',
      errs: 'e.errors()' };
    var over = Object.keys(NAMES).map(function (k) {
      if (!show[k]) return '';
      var o = O[k], text = NAMES[k], tone = hi[k] ? 'mint' : 'plain';
      if ((k === 'td' || k === 'dc' || k === 'sum') && hi[k]) tone = 'danger';
      if (k === 'gate') return P({ x: o.x - 46, y: o.y + 67, text: text, tone: s === 3 ? 'mint' : tone });
      return P({ x: o.x, y: G.under(o), text: text, tone: tone });
    }).join('');
    var pk = '', anims = [];
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var lt = function (i, text, tone, k) { return note(LX, TOP[i], text, tone, k); };
    var rt = function (i, text, tone, k) { return note(RX, TOP[i], text, tone, k); };
    var lm = function (i, text, tone, k) { return note(LX, MID[i], text, tone, k); };
    var rm = function (i, text, tone, k) { return note(RX, MID[i], text, tone, k); };
    if (s === 0) {
      // the file and the total fill the left side: the story faces the code on the top band, the analogy runs under the stage
      over += lt(0, 'A partner sends payments as JSON', 'sand', 0) + lt(1, 'Your code adds a fee to each one', 'sand', 0);
      if (at(1)) over += rt(0, 'def add_fee(amount: float, fee: float) -> float:', now(1) ? 'mint' : 'violet', 1);
      if (at(2)) over += rt(1, 'add_fee("100", "1.5") → "1001.5"', 'danger', 2);
      if (at(3)) over += note(LX, 170, 'type hints: labels on warehouse boxes', 'sand', 3) + note(RX, 170, 'nobody checks them at the door', 'sand', 3);
      if (now(0)) go('fp', 'f', 'write', { duration: 1400 });
      if (now(2)) { go('pf', 'c', 'req', { duration: 900 }); go('ps', 'r', 'poison', { duration: 900, delay: 1000 }); }
    }
    if (s === 1) {
      // the checker and its command face what it found; the clean run goes on the side with fewer objects, under the lens
      over += lm(0, 'a type checker reads the hints · runs nothing', 'violet', 0);
      if (at(1)) over += lm(1, 'uv run --with mypy mypy pya/hints_demo.py', now(1) ? 'mint' : 'plain', 1);
      if (at(2)) over += rm(0, 'line 7: Argument 1 has type "str" [arg-type]', 'danger', 2) + rm(1, 'Found 2 errors in 1 file', 'danger', 2);
      if (at(3)) over += note(LX, 136, 'add_fee(100.0, 1.5) → 101.5 · no issues', 'mint', 3);
      if (now(1) || now(2)) { go('lp', 'q', 'req', { duration: 1000 }); go('lp', 'a', at(2) ? 'poison' : 'back', { duration: 1000, back: true, delay: 1100 }); }
      if (now(3)) go('pf', 'c', 'req', { duration: 1100 });
    }
    if (s === 2) {
      // Kotlin faces Python on the top band; the bug (left) faces the fix (right), 282 px out to clear the two receipts
      var lo = function (i, text, tone, k) { return note(CX - 282, MID[i], text, tone, k); };
      var ro = function (i, text, tone, k) { return note(CX + 282, MID[i], text, tone, k); };
      over += note(CX - 282, TOP[0], 'Kotlin: String?', 'plain', 0) + note(CX + 282, TOP[0], 'Python: str | None', 'violet', 0);
      if (at(1)) over += lo(0, 'biller = None', 'sand', 1) + lo(1, 'biller.upper() → AttributeError', at(3) ? 'plain' : 'danger', 1);
      if (at(2)) over += lo(2, 'mypy: "None" has no attribute "upper"', 'danger', 2);
      if (at(3)) over += ro(0, 'if biller is None: return "UNKNOWN"', 'mint', 3) + ro(1, 'return biller.upper() → "POWER CO"', 'mint', 3);
      if (now(1)) { go('po', 'n', 'empty', { duration: 900 }); go('ou', 'x', 'poison', { duration: 900, delay: 900 }); }
      if (now(3)) { go('po', 'a', 'req', { duration: 900 }); go('ou', 'b', 'back', { duration: 900, delay: 900 }); go('on', 'c', 'back', { duration: 900, delay: 900 }); }
    }
    if (s === 3) {
      // the row faces the TypedDict on the top band; the dataclass faces Pydantic between the file and the forms
      over += lt(0, 'row = {"id": "B-107", "amount": "oops"}', 'sand', 0);
      if (at(1)) over += rt(0, 'TypedDict: a plain dict at run time', 'plain', 1);
      if (at(2)) over += lm(2, 'dataclass: checks no types', 'plain', 2);
      if (at(3)) over += rm(2, 'Pydantic: Input should be a valid number', 'mint', 3);
      if (now(0)) go('fp', 'f', 'poison', { duration: 1400 });
      if (now(1)) go('pt', 'r', 'poison', { duration: 1100 });
      if (now(2)) go('pd', 'r', 'poison', { duration: 1100 });
      if (now(3)) { go('pg', 'r', 'poison', { duration: 900 }); go('pg', 'n', 'back', { duration: 900, back: true, delay: 1000 }); }
    }
    if (s === 4) {
      // the desk faces the validate call on the top band; the rules face the dump; the left side, with one object, has the extra note
      over += lt(0, 'the receiving desk', 'sand', 0) + lt(1, 'each delivery, checked against the order form', 'sand', 0);
      if (at(1)) over += rt(0, 'Payment.model_validate_json(text)', now(1) ? 'mint' : 'plain', 1) + rt(1, '"84.20" → Decimal(\'84.20\')', 'violet', 1);
      if (at(2)) over += lm(2, 'payment_id: P- and four digits', 'plain', 2) + lm(3, 'biller: min_length=1 · amount: gt=0', 'plain', 2);
      if (at(3)) over += rm(2, 'p.model_dump_json() → JSON, Decimal as text', 'violet', 3);
      if (now(0)) go('fp', 'f', 'write', { duration: 1400 });
      if (now(1) || now(2)) { go('pg', 'r', 'req', { duration: 900 }); go('gm', 's', 'req', { duration: 900, delay: 900 }); }
      if (now(3)) { go('gm', 'j', 'back', { duration: 900, back: true }); go('pg', 'k', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 5) {
      // the bad record on the centre line; the error's shape faces its example, the broken JSON faces the way back
      over += note(CX, TOP[0], 'payment_id "1001" · biller "" · amount -5 · status "done"', 'sand', 0);
      if (at(1)) over += lt(1, 'loc · type · msg, for each field', 'violet', 1) + rt(1, '(\'amount\',) greater_than', 'danger', 1);
      if (at(2)) over += lm(2, 'a lost } → json_invalid', 'danger', 2);
      if (at(3)) over += rm(2, 'send the msg lines back to the model', 'mint', 3);
      if (now(0)) { go('pg', 'r', 'poison', { duration: 900 }); go('pg', 'n', 'back', { duration: 900, back: true, delay: 1000 }); }
      if (now(1)) go('pe', 'e', 'write', { duration: 1200 });
      if (now(2)) go('fp', 'f', 'poison', { duration: 1300 });
      if (now(3)) go('yp', 'm', 'msg', { duration: 1200, back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your Python code on an isometric floor, with payments from a partner. A fee function returns joined text because Python ignores hints, a lens stands for mypy, a signpost narrows a None, a TypedDict and a dataclass accept a bad amount while a Pydantic gate refuses it, a Payment form shows field rules, and a receipt lists four validation errors.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var ask = [['Payments arrive', 'Hints on add_fee', 'Text goes in', 'Labels on boxes'],
      ['Who reads the hints?', 'Run mypy', 'Two bad arguments', 'Real numbers'],
      ['A string or nothing', 'No biller', 'Before a run', 'A None check'],
      ['One bad row', 'A TypedDict', 'A dataclass', 'A Pydantic model'],
      ['The desk', 'JSON text in', 'The rules', 'JSON back'],
      ['Four broken rules', 'Each error', 'A lost brace', 'A retry']][s][b];
    var python = s === 0 ? [['A dict per payment', 'good'], ['Stores them, checks nothing', 'warn'], ['Joins two strings', 'bad'], ['Runs it all', 'warn']][b]
      : s === 1 ? [['mypy, before a run', 'good'], ['Reads every hint', 'good'], ['2 errors, line 7', 'good'], ['No issues', 'good']][b]
      : s === 2 ? [['str | None', 'good'], ['AttributeError', 'bad'], ['mypy: union-attr', 'good'], ['A plain str after the check', 'good']][b]
      : s === 3 ? [['A dict with "oops"', 'warn'], ['Takes it', 'bad'], ['Takes it', 'bad'], ['Refuses it', 'good']][b]
      : s === 4 ? [['A model with rules', 'good'], ['Decimal(\'84.20\')', 'good'], ['Every rule, every time', 'good'], ['Decimal as text', 'good']][b]
      : [['One ValidationError', 'good'], ['loc, type, msg', 'good'], ['json_invalid', 'good'], ['The msg lines', 'good']][b];
    var safe = s === 0 ? (b < 2 ? ['Not yet known', 'warn'] : ['No: "1001.5"', 'bad'])
      : s === 1 ? (b < 3 ? ['Caught before a run', 'good'] : ['Yes: 101.5', 'good'])
      : s === 2 ? (b < 3 ? ['No: it crashes', 'bad'] : ['Yes', 'good'])
      : s === 3 ? (b < 3 ? ['No: "oops" got in', 'bad'] : ['Yes: refused at the door', 'good'])
      : (s === 4 ? ['Yes: checked at the door', 'good'] : ['Yes: every fault listed', 'good']);
    return [['What happens?', ask, 'warn'], ['What does Python do?', python[0], python[1]], ['Is the data safe?', safe[0], safe[1]]];
  }
  window.LESSON_STAGE = {
    id: 'pyd3', title: 'Types and validation', level: 'Beginner',
    legend: [['a call', '#f3b47f'], ['a checked result', '#9fd28f'], ['bad data or an error', '#e5534b', 1], ['data in', '#efb041', 1]],
    viewBox: [-460, -181, 880, 372],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.063, "beats": [{"t": 0.5, "d": 4.806, "text": "A partner sends payments as JSON. Your code adds a fee to each one."}, {"t": 6.056, "d": 3.87, "text": "add_fee has hints: amount: float, fee: float, and -> float."}, {"t": 10.676, "d": 6.731, "text": "A caller passes \"100\" and \"1.5\". The call runs, and returns \"1001.5\"."}, {"t": 18.157, "d": 4.606, "text": "Type hints are labels on warehouse boxes. Nobody checks them at the door."}], "rule": ["tip", "Analogy", "Labels on warehouse boxes: useful, and nobody checks them at the door."]}, {"dur": 20.866, "beats": [{"t": 0.5, "d": 3.481, "text": "A type checker reads the same hints, and runs nothing."}, {"t": 4.731, "d": 2.875, "text": "uv run --with mypy mypy pya/hints_demo.py"}, {"t": 8.356, "d": 4.089, "text": "mypy reports two [arg-type] errors on line 7."}, {"t": 13.194, "d": 6.372, "text": "Fix the call to add_fee(100.0, 1.5). mypy finds no issues, and the total is 101.5."}], "rule": ["insight", "Key idea", "Python ignores type hints when the code runs. A type checker reads them before."]}, {"dur": 24.93, "beats": [{"t": 0.5, "d": 8.657, "text": "In Kotlin, String? means a string or null. In Python, the hint is str | None."}, {"t": 9.907, "d": 5.267, "text": "A payment arrives with no biller. biller.upper() raises an AttributeError."}, {"t": 15.924, "d": 2.436, "text": "mypy finds the same bug before a run: [union-attr]."}, {"t": 19.11, "d": 4.52, "text": "Check if biller is None first. After the check, the type is str."}], "rule": ["next", "Rule", "Check is None before you use a str | None."]}, {"dur": 21.719, "beats": [{"t": 0.5, "d": 3.697, "text": "One bad row arrives: the amount is \"oops\"."}, {"t": 4.947, "d": 5.45, "text": "A TypedDict takes it. At run time, a TypedDict stays a plain dict."}, {"t": 11.146, "d": 4.584, "text": "A dataclass takes it too. A dataclass checks no types."}, {"t": 16.48, "d": 3.938, "text": "Only the Pydantic model refuses the row, at the moment it arrives."}], "rule": ["warn", "The trap", "A dataclass or a TypedDict lets bad outside data in."]}, {"dur": 28.065, "beats": [{"t": 0.5, "d": 6.194, "text": "A Pydantic model is the receiving desk. It opens each delivery and checks it against the order form."}, {"t": 7.444, "d": 5.885, "text": "model_validate_json turns \"84.20\" into Decimal('84.20')."}, {"t": 14.079, "d": 6.743, "text": "Field rules: P- and four digits, a biller with one character or more, an amount above zero."}, {"t": 21.572, "d": 5.193, "text": "model_dump_json gives the JSON back, with the Decimal as a string."}], "rule": ["tip", "Analogy", "The receiving desk opens each delivery and checks it against the order form."]}, {"dur": 23.552, "beats": [{"t": 0.5, "d": 5.879, "text": "A payment breaks four rules. Pydantic raises one ValidationError: 4 errors."}, {"t": 7.129, "d": 4.247, "text": "e.errors() gives loc, type and msg for each one."}, {"t": 12.126, "d": 4.84, "text": "A lost brace gives json_invalid, through the same door."}, {"t": 17.716, "d": 4.536, "text": "Later, you send the msg lines back to a model, and it fixes its reply."}], "rule": ["next", "Rule", "Check outside data once, at the boundary, and pass checked objects inward."]}]} };
  window.LESSON_STAGE = keep;
})();
