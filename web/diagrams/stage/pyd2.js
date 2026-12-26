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
    { t: 'The list that disappeared', label: 'The method sort gives None as its result. The function sorted gives a new list with the largest bill first.', beats: [
      { in: BILLS, rule: ['bills.sort()', 'Tool', { mat: 'orange' }], out: ['Result', 'Form', WAIT], hi: ['rule'], hot: ['ir'], say: ['The largest first, please.', 'ask'], go: [['ir', 'heavy']] },
      { out: ['Result', 'Form', { rows: [row('None', 'bad')] }], hi: ['out'], hot: ['ra', 'ao'], notes: { in: ['sorted in place', 'sand'], out: ['only None', 'danger'] }, go: [['ra', 'poison'], ['ao', 'poison', 1000]] },
      { rule: ['sorted(bills)', 'Tool', { mat: 'green' }], out: ['Result', 'Form', { rows: [row('1,250', 'ok'), row('91.10', 'ok'), row('84.20', 'ok'), {}] }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { in: ['stays as it was', 'sand'], out: ['a new list', 'mint'] }, go: ALL }] },
    { t: 'Take a piece of a list', label: 'Six bills go into a slice, and the items 1 and 2 come out.', beats: [
      { in: BILLS, out: ['Answer', 'Form', WAIT], hi: ['in'], hot: ['ia'], say: ['A few are enough.', 'ask'], go: [['ia', 'heavy']] },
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
    { t: 'Sort by a field, and make pairs', label: 'The function sorted compares the amounts and puts the bill of 1,250 dollars first. Two lists go into zip. With strict, the shorter list gives an error.', beats: [
      { in: BILLS, out: ['List', 'Form', WAIT], rule: ['sorted', 'Tool', { mat: 'purple' }], hi: ['rule'], hot: ['ir'], notes: { rule: ['key: amount', 'violet'] }, go: [['ir', 'heavy']] },
      { out: ['List', 'Form', { rows: [row('1,250', 'ok'), row('91.10', 'ok'), row('84.20', 'ok'), {}] }], hi: ['out'], hot: ['ra', 'ao'], notes: { out: ['largest first', 'mint'] }, go: [['ra', 'msg'], ['ao', 'back', 1000]] },
      { in: ['Two lists', 'Docs', { count: 2 }], rule: ['zip', 'Gate', { state: 'closed', arm: '-V' }], out: ['Pairs', 'Form', { rows: [row('error', 'bad')] }], hi: ['rule'], hot: ['ir'], notes: { in: ['3 ids, 2 amounts', 'sand'], rule: ['strict=True', 'violet'], out: ['ValueError', 'danger'] }, say: null, go: [['ir', 'poison']] }] },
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

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.454, "beats": [{"t": 0.5, "d": 4.572, "text": "The report must have the largest bill first, so Victor calls sort."}, {"t": 5.822, "d": 3.522, "text": "The bills are in order now, but the result of the call is None."}, {"t": 10.094, "d": 4.06, "text": "The function sorted leaves the bills alone and hands him a new list."}], "rule": ["warn", "Watch out", "A stored None gives no error. It only looks like an empty list."]}, {"dur": 15.983, "beats": [{"t": 0.5, "d": 2.982, "text": "The first screen has room for a few bills only."}, {"t": 4.232, "d": 4.418, "text": "A slice names two places, and the item at the second place stays out."}, {"t": 9.4, "d": 5.283, "text": "So 1:3 gives two items, and never an error, even when the list is short."}], "rule": ["tip", "Tip", "A negative place counts from the end: -1 is the last item."]}, {"dur": 15.812, "beats": [{"t": 0.5, "d": 4.366, "text": "This bill has an id, a biller and an amount, but no status."}, {"t": 5.616, "d": 4.325, "text": "Brackets close the gate: the program stops, and the error names the key."}, {"t": 10.691, "d": 3.821, "text": "The method get lets the bill through, with a value that Victor chose."}], "rule": ["next", "Rule", "Brackets for a key that must exist. The method get for the others."]}, {"dur": 15.031, "beats": [{"t": 0.5, "d": 4.857, "text": "Somebody needs only the ids, and only of the bills that are due."}, {"t": 6.107, "d": 3.284, "text": "The filter of the comprehension lets four of six bills through."}, {"t": 10.141, "d": 3.59, "text": "From each one, only the id arrives in the new list."}], "rule": ["tip", "Tip", "Read the loop first, then the filter, then the front."]}, {"dur": 14.84, "beats": [{"t": 0.5, "d": 3.492, "text": "A key tells sorted what to compare, here the amount."}, {"t": 4.742, "d": 3.072, "text": "The largest amount, 1,250 dollars, comes first."}, {"t": 8.564, "d": 4.976, "text": "Zip puts ids and amounts together. With strict, a missing amount gives an error."}], "rule": ["warn", "Watch out", "Without strict, zip stops at the shorter list and says nothing."]}, {"dur": 13.179, "beats": [{"t": 0.5, "d": 2.473, "text": "Six loose dicts come from the file."}, {"t": 3.723, "d": 3.261, "text": "The dataclass gives each of them the same named fields."}, {"t": 7.734, "d": 4.145, "text": "The amount \"oops\" also passes, because nobody checks the type."}], "rule": ["next", "Next", "In the next lesson, the shape of a bill checks its own values."]}]} };
  window.LESSON_STAGE = keep;
})();
