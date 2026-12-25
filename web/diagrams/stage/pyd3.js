/* pyd3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd3 · Types and validation: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/pyd3.tour.json). A payment (in) goes through a check (rule) into the program (app), and a total comes out (out). */
(function () {
  var APP = 'Fee program';
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var ALL = [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]], BADLY = [['ir', 'poison'], ['ra', 'poison', 1000], ['ao', 'poison', 2000]];
  var OPEN = { state: 'open', arm: '-V' }, SHUT = { state: 'closed', arm: '-V' }, FIELDS = ['id', 'biller', 'amount', 'status'];
  var all = function (mark) { return FIELDS.map(function (f) { return row(f, mark); }); };
  var TALE = [
    { t: 'A hint stops nothing', label: 'A payment of 100 dollars comes in as text. The type hint does not stop it, and the total is 1001.5.', beats: [
      { in: ['Payment', 'Receipt', { lines: 3, total: '"100"' }], out: ['Total', 'Receipt', { lines: 2 }], hi: ['in'], hot: ['ia'], notes: { in: ['from a partner', 'sand'] }, go: [['ia', 'msg']] },
      { rule: ['Type hint', 'Gate', OPEN], hi: ['rule'], hot: ['ir', 'ra'], notes: { in: ['"100" is text', 'violet'], rule: ['checks nothing', 'danger'] }, go: [['ir', 'msg'], ['ra', 'msg', 1000]] },
      { out: ['Total', 'Receipt', { lines: 2, total: '1001.5' }], hi: ['out'], hot: ['ao'], notes: { out: ['"1001.5"', 'danger'] }, go: [['ao', 'poison']] }] },
    { t: 'A checker before the run', label: 'The call goes to the type checker mypy, which reports two errors before the program runs. After the repair, the total is 101.5.', beats: [
      { in: ['The call', 'Form', { rows: [row('"100"'), row('"1.5"')] }], rule: ['mypy', 'Lens', {}], out: ['Total', 'Receipt', { lines: 2 }], hi: ['rule'], hot: ['ir'], notes: { app: ['does not run yet', 'sand'] }, go: [['ir', 'msg']] },
      { in: ['The call', 'Form', { rows: [row('"100"', 'bad'), row('"1.5"', 'bad')] }], hi: ['in'], hot: ['ir'], notes: { rule: ['2 errors', 'danger'] }, go: [['ir', 'poison']] },
      { in: ['The call', 'Form', { rows: [row('100.0', 'ok'), row('1.5', 'ok')] }], out: ['Total', 'Receipt', { lines: 2, total: '101.5' }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['no issues', 'mint'], app: null, out: ['right', 'mint'] }, go: ALL }] },
    { t: 'A value or None', label: 'The name of a biller is None. Without a check the program stops, and with a check for None it writes unknown.', beats: [
      { in: ['Payment', 'Form', { rows: [row('id'), row('biller'), row('amount')] }], out: ['Name', 'Form', { rows: [{}, { short: true }] }], hi: ['in'], hot: ['ia'], notes: { in: ['str | None', 'violet'] }, go: [['ia', 'msg']] },
      { in: ['Payment', 'Form', { rows: [row('id'), row('None', 'bad'), row('amount')] }], hi: ['app'], hot: ['ia'], notes: { app: ['None has no upper()', 'danger'] }, go: [['ia', 'poison']] },
      { rule: ['is None?', 'Gate', OPEN], out: ['Name', 'Form', { rows: [row('UNKNOWN', 'ok')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['checks first', 'mint'], app: null, out: ['UNKNOWN', 'mint'] }, go: ALL }] },
    { t: 'Three records, one bad row', label: 'A payment has the word oops as its amount. A dataclass lets it in, and a Pydantic model stops it.', beats: [
      { in: ['Payment', 'Form', { rows: [row('id'), row('oops', 'bad')] }], out: ['Total', 'Receipt', { lines: 2 }], hi: ['in'], hot: ['ia'], notes: { in: ['amount "oops"', 'danger'] }, go: [['ia', 'poison']] },
      { rule: ['Dataclass', 'Gate', OPEN], hi: ['rule'], hot: ['ir', 'ra'], notes: { rule: ['no check', 'danger'], app: ['has a bad amount', 'danger'] }, go: [['ir', 'poison'], ['ra', 'poison', 1000]] },
      { rule: ['Pydantic', 'Gate', SHUT], hi: ['rule'], hot: ['ir'], notes: { rule: ['refused', 'mint'], app: ['stays clean', 'mint'] }, go: [['ir', 'poison']] }] },
    { t: 'A model with rules', label: 'A payment goes to the Payment model. The model converts the text of the amount, checks four fields, and gives a checked payment to the program.', beats: [
      { in: ['JSON', 'Receipt', { lines: 3, total: '"84.20"' }], rule: ['Pydantic', 'Form', { rows: all() }], out: ['Total', 'Receipt', { lines: 2 }], hi: ['rule'], hot: ['ir'], notes: { in: ['only text', 'sand'] }, go: [['ir', 'msg']] },
      { rule: ['Pydantic', 'Form', { rows: all('ok') }], hi: ['rule'], hot: ['ir'], notes: { rule: ['Decimal 84.20', 'violet'] } },
      { out: ['Total', 'Receipt', { lines: 2, total: '85.20' }], hi: ['app'], hot: ['ra', 'ao'], notes: { app: ['a checked payment', 'mint'] }, go: [['ra', 'back'], ['ao', 'back', 1000]] }] },
    { t: 'One error lists all faults', label: 'A bad payment breaks four rules of the model, and one error lists the four fields. The next payment passes.', beats: [
      { in: ['JSON', 'Receipt', { lines: 3, total: '-5' }], rule: ['Pydantic', 'Form', { rows: all('bad') }], out: ['Errors', 'Form', { rows: [{}, {}, {}, { short: true }] }], hi: ['rule'], hot: ['ir'], notes: { in: ['a bad payment', 'sand'], rule: ['4 errors', 'danger'] }, go: [['ir', 'poison']] },
      { out: ['Errors', 'Form', { rows: all('bad') }], hi: ['out'], hot: ['ra', 'ao'], notes: { out: ['loc, type, msg', 'violet'] }, go: [['ra', 'poison'], ['ao', 'poison', 1000]] },
      { in: ['JSON', 'Receipt', { lines: 3, total: '84.20' }], rule: ['Pydantic', 'Form', { rows: all('ok') }], out: ['Errors', 'Form', { rows: [row('none', 'ok')] }], hi: ['you'], hot: ['ya', 'ir', 'ra'], notes: { in: ['a new payment', 'sand'], rule: ['4 fields pass', 'mint'], out: null }, say: ['Now it is right.', 'ask'], go: [['ir', 'msg'], ['ra', 'back', 1000]] }] }
  ];
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // The five places are the same in the lessons about Python: in -(U)-> rule -(U)-> app -(U)-> out, and Victor -(-V)-> app.
  // ask: the bubble of Victor, [x, y, wrap width, tail]. right: a note ends before this x.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 196, in: [-176, -133], rule: [-64, -77], app: [34, -28], you: [146, -84], out: [146, 28], ask: [92, -184, 190, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], right: 168, in: [0, -137], rule: [124, -75], app: [0, -13], you: [-124, 49], out: [124, 49], ask: [-106, -25, 104, 'bl'] }
  };
  var SIZE = { Table: [4, 3] };   // the outline of these objects needs their size
  var NB = TALE.map(function (t) { return t.beats.length; });
  var STEPS = TALE.map(function (t, i) { return { t: t.t, short: TALE[i + 1] ? TALE[i + 1].t : '', sec: i }; });

  // The state at a beat: each beat keeps what the beats before it put there. A new thing at a place replaces the old one, and null takes it away.
  function state(s, b) {
    var now = { obj: {}, notes: {}, from: {}, app: TALE[s].app || APP };
    TALE[s].beats.slice(0, b + 1).forEach(function (B, i) {
      ['in', 'rule', 'out'].forEach(function (k) { if (k in B) { if (i && (!now.obj[k] || !B[k] || now.obj[k][0] !== B[k][0])) now.from[k] = i; now.obj[k] = B[k]; } });
      Object.keys(B.notes || {}).forEach(function (k) { now.notes[k] = B.notes[k] && { text: B.notes[k][0], tone: B.notes[k][1], from: i }; });
      if ('say' in B) now.say = B.say && { text: B.say[0], tone: B.say[1], from: i };
    });
    return now;
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], B = TALE[s].beats[b], now = state(s, b), hi = {}, O = { app: G.app(F.app[0], F.app[1]), you: G.person(F.you[0], F.you[1]) }, N = { app: now.app, you: 'Victor' };
    (B.hi || []).forEach(function (k) { hi[k] = true; });
    ['in', 'rule', 'out'].forEach(function (k) {
      var o = now.obj[k]; if (!o) return;
      var z = SIZE[o[1]] || [], f = o[2] || {}; O[k] = G[o[1].toLowerCase()](F[k][0], F[k][1], f.rows && o[1] === 'Table' ? f.rows : z[0], f.cols || z[1]); N[k] = o[0];
    });
    var hot = B.hot || [], link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'end', variant: hot.indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = (O.rule ? link('ir', 'in', 'rule') + link('ra', 'rule', 'app') : link('ia', 'in', 'app', { prefer: 'U' })) + link('ya', 'you', 'app', { heads: 'both' }) + link('ao', 'app', 'out');
    var thing = function (k) { var o = now.obj[k]; return o ? D[o[1]](Object.assign({}, o[2], { x: O[k].x, y: O[k].y, highlight: hi[k], enter: now.from[k] === b })) : ''; };
    var ents = thing('in') + thing('rule') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: 'tan', wears: 'jumper', face: phone ? 'right' : 'left', highlight: hi.you }) + thing('out');
    var under = function (k) { return G.under(O[k]) + (now.obj[k] && now.obj[k][1] === 'Lens' ? 16 : 0); };   // the lens has a handle below its outline
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: under(k), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; on the phone the notes of `in` stand at its left side, and the notes of `rule` over it
    Object.keys(now.notes).forEach(function (k) {
      var t = now.notes[k], o = O[k]; if (!t || !o) return;
      var w = (D.measure(t.text) * 11.5 * .9 / 10.5 + 16) / 2, x = o.x, y = under(k) + 23;
      if (phone && k === 'in') { x = o.x - (now.obj.in[1] === 'Container' ? 48 : 40) - w; y = o.y + 6; }
      if (phone && k === 'rule') y = o.y - (now.obj.rule[1] === 'Gate' && now.obj.rule[2].state === 'open' ? 46 : 34);
      if (!phone && k === 'rule') x = Math.min(x, -12 - w);
      over += '<g class="' + (t.from === b ? 'ido-enter' : '') + '">' + P({ x: Math.max(Math.min(x, F.right - w), F.viewBox[0] + 8 + w), y: y, text: t.text, tone: t.tone }) + '</g>';
    });
    if (now.say) over += S({ x: F.ask[0], y: F.ask[1], text: now.say.text, tone: now.say.tone, tail: F.ask[3], max: F.ask[2], hold: phone, enter: now.say.from === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + TALE[s].t + '. ' + TALE[s].label };
  }
  window.LESSON_STAGE = { id: 'pyd3', title: 'Types and validation', level: 'Beginner',
    legend: [['payment', '#efb041', 1], ['checked result', '#9fd28f'], ['wrong value', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.414, "beats": [{"t": 0.5, "d": 3.953, "text": "A partner sends payments, and the program of Victor adds a fee to each one."}, {"t": 5.203, "d": 4.079, "text": "The function has type hints, but Python lets a text go in as the amount."}, {"t": 10.032, "d": 4.082, "text": "Python joins the two texts, so the total is 1001.5."}], "rule": ["warn", "The trap", "Python ignores type hints when the code runs."]}, {"dur": 16.584, "beats": [{"t": 0.5, "d": 4.703, "text": "A type checker, such as mypy, reads the hints before the program runs."}, {"t": 5.953, "d": 3.94, "text": "It compares each call with the hints, and here it reports two errors."}, {"t": 10.642, "d": 4.642, "text": "Victor repairs the call, and now the total is 101.5."}], "rule": ["insight", "Key idea", "The checker reads your code. It never sees the data that arrives later."]}, {"dur": 15.909, "beats": [{"t": 0.5, "d": 3.654, "text": "The name of a biller can be a text, or it can be None."}, {"t": 4.904, "d": 4.452, "text": "With None, the call of upper() fails, and the program stops."}, {"t": 10.106, "d": 4.503, "text": "So the program checks for None first, and then it writes the word unknown."}], "rule": ["next", "Rule", "Check is None before you use a str | None."]}, {"dur": 16.687, "beats": [{"t": 0.5, "d": 4.038, "text": "A new payment arrives, and its amount is the word oops."}, {"t": 5.288, "d": 5.001, "text": "A typed dict and a dataclass both take this row, and they say nothing."}, {"t": 11.039, "d": 4.348, "text": "A Pydantic model checks each field, so the bad row stops at the door."}], "rule": ["tip", "Tip", "Use a dataclass for values that your own code builds."]}, {"dur": 16.477, "beats": [{"t": 0.5, "d": 4.372, "text": "The model is like a receiving desk: it opens each payment that comes in."}, {"t": 5.622, "d": 4.261, "text": "It turns the text \"84.20\" into a real Decimal, and checks each rule."}, {"t": 10.633, "d": 4.544, "text": "Only a checked payment goes into the program, with the right type in each field."}], "rule": ["insight", "Key idea", "The model converts what it safely can, and it refuses the rest."]}, {"dur": 15.071, "beats": [{"t": 0.5, "d": 4.432, "text": "Another payment breaks four rules, and the model raises one error for all of them."}, {"t": 5.682, "d": 4.078, "text": "The error names each bad field, and it says what is wrong there."}, {"t": 10.51, "d": 3.261, "text": "Victor sends the list back to the partner, and the next payment is right."}], "rule": ["next", "Rule", "Check outside data once, at the boundary, and pass checked objects inward."]}]} };
  window.LESSON_STAGE = keep;
})();
