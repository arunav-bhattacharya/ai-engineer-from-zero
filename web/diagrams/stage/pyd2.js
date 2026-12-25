/* pyd2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd2 · Data every day: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/pyd2.tour.json). The six bills (in) go through a tool of Python (rule) into the program (app), and a result comes out (out). */
(function () {
  var APP = 'Bill report';
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var BILLS = ['bills.json', 'Docs', { count: 6 }], WAIT = { rows: [{}, {}, { short: true }] };
  var ALL = [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]];
  var TALE = [
    { t: 'Take a piece of a list', label: 'Six bills go into a slice, and the items 1 and 2 come out.', beats: [
      { in: BILLS, out: ['Answer', 'Form', WAIT], hi: ['in'], hot: ['ia'], say: ['Which bills are open?', 'ask'], go: [['ia', 'heavy']] },
      { rule: ['Slice', 'Tool', { mat: 'purple' }], hi: ['rule'], hot: ['ir'], notes: { in: ['a list of 6', 'sand'], rule: ['bills[1:3]', 'violet'] }, go: [['ir', 'heavy']] },
      { out: ['Piece', 'Form', { rows: [row('item 1', 'ok'), row('item 2', 'ok')] }], hi: ['out'], hot: ['ra', 'ao'], notes: { out: ['no item 3', 'mint'] }, go: [['ra', 'msg'], ['ao', 'back', 1000]] }] },
    { t: 'Read a value by its key', label: 'One bill has no status. A read with brackets stops with a KeyError, and a read with get gives the default due.', beats: [
      { in: ['One bill', 'Form', { rows: [row('id'), row('biller'), row('amount')] }], out: ['Status', 'Form', WAIT], hi: ['in'], hot: ['ia'], notes: { in: ['a dict', 'sand'] }, go: [['ia', 'msg']] },
      { rule: ['bill["status"]', 'Gate', { state: 'closed', arm: '-V' }], hi: ['rule'], hot: ['ir'], notes: { in: ['no status', 'violet'], rule: ['KeyError', 'danger'] }, go: [['ir', 'poison']] },
      { rule: ['bill.get()', 'Gate', { state: 'open', arm: '-V' }], out: ['Status', 'Form', { rows: [row('due', 'ok')] }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['has a default', 'mint'], out: ['"due"', 'mint'] }, go: ALL }] },
    { t: 'Filter and map in one line', label: 'Six bills go into a funnel, the comprehension. Four bills pass the filter, and a list with four ids comes out.', beats: [
      { in: BILLS, out: ['Ids', 'Form', WAIT], hi: ['out'], hot: ['ao'], say: ['I need the ids that are due.', 'ask'] },
      { rule: ['Comprehension', 'Funnel', { in: 6, out: 4 }], hi: ['rule'], hot: ['ir'], notes: { in: ['6 bills', 'sand'], rule: ['4 are due', 'violet'] }, go: [['ir', 'heavy']] },
      { out: ['Ids', 'Form', { rows: [row('B-101', 'ok'), row('B-103', 'ok'), row('B-105', 'ok'), row('B-106', 'ok')] }], hi: ['out'], hot: ['ra', 'ao'], notes: { out: ['a new list', 'mint'] }, go: [['ra', 'msg'], ['ao', 'back', 1000]] }] },
    { t: 'Numbers and pairs', label: 'The bills go through enumerate and come out with a number. Two lists of different lengths stop at a strict zip.', beats: [
      { in: BILLS, out: ['List', 'Form', WAIT], hi: ['out'], hot: ['ao'], say: ['Number them, please.', 'ask'] },
      { rule: ['enumerate', 'Tool', { mat: 'purple' }], out: ['List', 'Form', { rows: [row('1 B-101', 'ok'), row('2 B-102', 'ok'), row('3 B-103', 'ok'), {}] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['starts at 1', 'violet'], out: ['numbered', 'mint'] }, go: ALL },
      { in: ['Two lists', 'Docs', { count: 2 }], rule: ['zip', 'Gate', { state: 'closed', arm: '-V' }], out: ['Pairs', 'Form', { rows: [row('error', 'bad')] }], hi: ['rule'], hot: ['ir'], notes: { in: ['3 ids, 2 amounts', 'sand'], rule: ['strict=True', 'violet'], out: ['ValueError', 'danger'] }, say: null, go: [['ir', 'poison']] }] },
    { t: 'Sort the right way', label: 'The method sort gives None as its result. The function sorted gives a new list with the largest bill first.', beats: [
      { in: BILLS, rule: ['bills.sort()', 'Tool', { mat: 'orange' }], out: ['Result', 'Form', WAIT], hi: ['rule'], hot: ['ir'], say: ['The largest first, please.', 'ask'], go: [['ir', 'heavy']] },
      { out: ['Result', 'Form', { rows: [row('None', 'bad')] }], hi: ['out'], hot: ['ra', 'ao'], notes: { in: ['sorted in place', 'sand'], out: ['only None', 'danger'] }, go: [['ra', 'poison'], ['ao', 'poison', 1000]] },
      { rule: ['sorted(bills)', 'Tool', { mat: 'green' }], out: ['Result', 'Form', { rows: [row('1,250', 'ok'), row('91.10', 'ok'), row('84.20', 'ok'), {}] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { in: ['stays as it was', 'sand'], out: ['a new list', 'mint'] }, go: ALL }] },
    { t: 'From JSON to objects', label: 'The bills go through a dataclass and become objects with named fields. A bill with a wrong amount goes through too.', beats: [
      { in: BILLS, out: ['Bill', 'Form', WAIT], hi: ['in'], hot: ['ia'], notes: { in: ['6 loose dicts', 'sand'] }, go: [['ia', 'heavy']] },
      { rule: ['Dataclass', 'Gate', { state: 'open', arm: '-V' }], out: ['Bill', 'Form', { title: 'Bill', rows: [row('id'), row('amount'), row('status')] }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['fixed fields', 'violet'], out: ['an object', 'mint'] }, go: ALL },
      { out: ['Bill', 'Form', { title: 'Bill', rows: [row('id'), row('oops', 'bad'), row('status')] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { in: ['amount "oops"', 'danger'], rule: ['no type check', 'danger'], out: ['a wrong bill', 'danger'] }, go: [['ir', 'poison'], ['ra', 'poison', 1000], ['ao', 'poison', 2000]] }] }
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
  window.LESSON_STAGE = { id: 'pyd2', title: 'Data every day', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['bills', '#efb041', 1], ['result', '#9fd28f'], ['error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.412, "beats": [{"t": 0.5, "d": 4.751, "text": "A teammate sends Victor six bills, and asks which of them are still open."}, {"t": 6.001, "d": 4.103, "text": "In Python, the bills are a list, and a slice takes a piece of it."}, {"t": 10.854, "d": 4.258, "text": "The slice 1:3 leaves out its stop, so it gives items 1 and 2."}], "rule": ["tip", "Tip", "A negative index counts from the end, so -1 is the last item."]}, {"dur": 16.439, "beats": [{"t": 0.5, "d": 3.359, "text": "Each bill is a dict, and a key leads to each value."}, {"t": 4.609, "d": 4.904, "text": "One bill has no status, so bill[\"status\"] stops with a KeyError."}, {"t": 10.263, "d": 4.876, "text": "With get, Victor names a default, and the program reads \"due\"."}], "rule": ["next", "Rule", "Use brackets when a missing key is a bug, and get when the key is optional."]}, {"dur": 14.009, "beats": [{"t": 0.5, "d": 3.444, "text": "The teammate wants the ids of all bills that are due."}, {"t": 4.694, "d": 3.889, "text": "A comprehension walks over the six bills, and its filter keeps four of them."}, {"t": 9.333, "d": 3.376, "text": "Then it takes only the id of each bill, and a new list comes out."}], "rule": ["insight", "Key idea", "Read a comprehension from the middle: the loop, the filter, then the result."]}, {"dur": 16.192, "beats": [{"t": 0.5, "d": 3.231, "text": "For a phone call, the teammate wants a number in front of each bill."}, {"t": 4.481, "d": 5.443, "text": "The function enumerate gives the number and the bill together, so Victor needs no counter."}, {"t": 10.674, "d": 4.218, "text": "The function zip pairs two lists, and strict stops when one list is shorter."}], "rule": ["warn", "The trap", "A plain zip stops in silence at the shorter list."]}, {"dur": 16.08, "beats": [{"t": 0.5, "d": 4.157, "text": "The largest bill must come first, so Victor calls sort on the list."}, {"t": 5.407, "d": 4.765, "text": "But sort changes the list in place and returns None, so his result is empty."}, {"t": 10.922, "d": 3.857, "text": "The function sorted returns a new list, with the largest bill at the top."}], "rule": ["next", "Rule", "Methods that change a list in place return None. Never assign their result."]}, {"dur": 15.485, "beats": [{"t": 0.5, "d": 4.357, "text": "The bills now go through more code, and a dict has no fixed shape."}, {"t": 5.607, "d": 3.848, "text": "A dataclass turns each row into a bill object with named fields."}, {"t": 10.205, "d": 3.98, "text": "But it does not check the types, so a wrong amount still goes in."}], "rule": ["warn", "The trap", "A dataclass does not check its types. Pydantic does."]}]} };
  window.LESSON_STAGE = keep;
})();
