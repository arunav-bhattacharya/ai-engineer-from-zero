/* pyd1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd1 · Reading Python as a Kotlin developer: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/pyd1.tour.json). A bill (in) goes through a rule of Python (rule) into the program (app), and a fee comes out (out). Victor reads. */
(function () {
  var APP = 'Late-fee program';
  var row = function (label, mark) { return { label: label, mark: mark }; };
  var TALE = [
    { t: 'Blocks without braces', label: 'A bill goes into a small Python program. The block for a bill that is on time does not run, and the fee is 6 dollars.', beats: [
      { in: ['Bill', 'Receipt', { lines: 3, total: '$400' }], out: ['Late fee', 'Receipt', { lines: 2 }], hi: ['you'], hot: ['ya'], say: ['Where are the braces?', 'ask'], go: [['ya', 'req']] },
      { rule: ['The if block', 'Gate', { state: 'closed', arm: '-V' }], hi: ['rule'], hot: ['ir'], notes: { rule: ['colon + indent', 'violet'] } },
      { rule: ['The if block', 'Gate', { state: 'open', arm: '-V' }], out: ['Late fee', 'Receipt', { lines: 2, total: '$6.00' }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { in: ['3 days late', 'sand'], rule: ['skipped', 'mint'] }, say: null, go: [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]] }] },
    { t: 'Types live on values', label: 'Two values go through the type check of Python. A text and a number do not add up, and minus 7 divided by 2 gives minus 4.', beats: [
      { in: ['Values', 'Form', { rows: [row('"1"'), row('1')] }], out: ['Result', 'Form', { rows: [{}, { short: true }] }], hi: ['in'], hot: ['ia'], notes: { in: ['any value', 'sand'] }, go: [['ia', 'msg']] },
      { rule: ['Type check', 'Lens'], out: ['Result', 'Form', { rows: [row('error', 'bad')] }], hi: ['rule'], hot: ['ir'], notes: { rule: ['text + number', 'danger'], out: ['TypeError', 'danger'] }, go: [['ir', 'poison']] },
      { in: ['Values', 'Form', { rows: [row('-7'), row('2')] }], out: ['Result', 'Form', { rows: [row('-4', 'ok')] }], hi: ['out'], hot: ['ir', 'ra', 'ao'], notes: { in: ['-7 // 2', 'violet'], rule: ['two numbers', 'mint'], out: ['Kotlin: -3', 'sand'] }, go: [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]] }] },
    { t: 'Arguments with a name', label: 'A call gives three numbers to the program. Without names, the cap goes to the place of the rate. A bare star asks for the name.', beats: [
      { in: ['The call', 'Form', { rows: [row('400'), row('3 days')] }], out: ['Late fee', 'Receipt', { lines: 2, total: '$6.00' }], hi: ['in'], hot: ['ia'], notes: { app: ['rate and cap', 'sand'] }, go: [['ia', 'msg']] },
      { in: ['The call', 'Form', { rows: [row('400'), row('3 days'), row('25', 'bad')] }], hi: ['app'], hot: ['ia', 'ao'], out: ['Late fee', 'Receipt', { lines: 2 }], notes: { in: ['25 is the cap', 'violet'], app: ['takes 25 as the rate', 'danger'], out: ['a wrong fee', 'danger'] }, go: [['ia', 'poison'], ['ao', 'poison', 1000]] },
      { in: ['The call', 'Form', { rows: [row('400'), row('3 days'), row('cap 25', 'ok')] }], rule: ['The bare *', 'Gate', { state: 'open', arm: '-V' }], out: ['Late fee', 'Receipt', { lines: 2, total: '$6.00' }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { in: ['cap=25.0', 'mint'], rule: ['checks the name', 'violet'], app: null, out: ['the right fee', 'mint'] }, go: [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]] }] },
    { t: 'Text and exact money', label: 'An amount goes through an f-string and becomes text for a customer. A Decimal keeps the amount exact.', beats: [
      { in: ['Amount', 'Coins', { stacks: [5, 3] }], out: ['Text', 'Receipt', { lines: 3 }], hi: ['in'], hot: ['ia'], notes: { in: ['1234.5', 'sand'] }, go: [['ia', 'msg']] },
      { rule: ['f-string', 'Tool', {}], out: ['Text', 'Receipt', { lines: 3, total: '1,234.50' }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['format :,.2f', 'violet'], out: ['$1,234.50', 'mint'] }, go: [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]] },
      { in: ['Amounts', 'Form', { rows: [row('"0.10"'), row('"0.20"')] }], rule: ['Decimal', 'Tool', { mat: 'purple' }], out: ['Sum', 'Receipt', { lines: 2, total: '$0.30' }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { in: ['text, not floats', 'sand'], rule: ['real money', 'violet'], out: ['exact: 0.30', 'mint'] }, go: [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]] }] },
    { t: 'When zero looks like nothing', label: 'A bill has a fee of zero. The line fee or 25 replaces the zero with 25, and the check for None keeps it.', beats: [
      { in: ['Bill', 'Receipt', { lines: 3, total: '$0' }], out: ['Late fee', 'Receipt', { lines: 2 }], hi: ['in'], hot: ['ia'], notes: { in: ['a real zero', 'sand'] }, go: [['ia', 'msg']] },
      { rule: ['fee or 25', 'Gate', { state: 'closed', arm: '-V' }], out: ['Late fee', 'Receipt', { lines: 2, total: '$25' }], hi: ['out'], hot: ['ir', 'ao'], notes: { rule: ['zero is false', 'danger'], out: ['a fee of 25', 'danger'] }, go: [['ir', 'msg'], ['ao', 'poison', 1000]] },
      { rule: ['is None?', 'Gate', { state: 'open', arm: '-V' }], out: ['Late fee', 'Receipt', { lines: 2, total: '$0' }], hi: ['rule'], hot: ['ir', 'ra', 'ao'], notes: { rule: ['zero is a value', 'mint'], out: ['the zero stays', 'mint'] }, go: [['ir', 'msg'], ['ra', 'msg', 1000], ['ao', 'back', 2000]] }] },
    { t: 'Loops and a scratchpad', app: 'Payment program', label: 'A payment goes into a loop. The range from 1 to 3 gives two tries, and the range from 1 to 4 gives three.', beats: [
      { in: ['Payment', 'Card', {}], rule: ['range(1, 3)', 'Form', { rows: [row('1'), row('2'), row('3')] }], hi: ['rule'], hot: ['ir'], say: ['I need three tries.', 'ask'], go: [['ir', 'msg']] },
      { rule: ['range(1, 3)', 'Form', { rows: [row('1', 'ok'), row('2', 'ok'), row('3', 'bad')] }], out: ['Tries', 'Form', { rows: [row('try 1', 'bad'), row('try 2', 'bad')] }], hi: ['out'], hot: ['ra', 'ao'], notes: { rule: ['stops before 3', 'danger'], out: ['only two tries', 'danger'] }, go: [['ra', 'msg'], ['ra', 'msg', 500], ['ao', 'poison', 1000]] },
      { rule: ['range(1, 4)', 'Form', { rows: [row('1', 'ok'), row('2', 'ok'), row('3', 'ok'), row('4', 'bad')] }], out: ['Tries', 'Form', { rows: [row('try 1', 'bad'), row('try 2', 'bad'), row('try 3', 'ok')] }], hi: ['you'], hot: ['ya', 'ra', 'ao'], say: ['It gives 1, 2, 3.', 'ask'], notes: { rule: ['stops before 4', 'mint'], out: ['three tries', 'mint'] }, go: [['ya', 'req'], ['ra', 'msg', 1000], ['ao', 'back', 2000]] }] }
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
  window.LESSON_STAGE = { id: 'pyd1', title: 'Reading Python as a Kotlin developer', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['value', '#efb041', 1], ['result', '#9fd28f'], ['error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.136, "beats": [{"t": 0.5, "d": 4.752, "text": "Victor writes Kotlin, and now he must read a small Python file about late fees."}, {"t": 6.002, "d": 4.269, "text": "A colon opens a block, and the indent shows which lines belong to it."}, {"t": 11.02, "d": 4.816, "text": "This bill is 3 days late: Python skips the block, and the fee is $6."}], "rule": ["insight", "Key idea", "The indent is part of the code. Use 4 spaces for each level."]}, {"dur": 16.978, "beats": [{"t": 0.5, "d": 3.775, "text": "A name in Python has no type, so it can point at any value."}, {"t": 5.025, "d": 4.092, "text": "But each value has a type: Python refuses to add the text \"1\" and the number 1."}, {"t": 9.866, "d": 5.812, "text": "Whole-number division rounds down, so -7 // 2 is -4, and Kotlin gives -3."}], "rule": ["warn", "The trap", "Python checks a type only when the line runs."]}, {"dur": 17.893, "beats": [{"t": 0.5, "d": 5.0, "text": "The late fee has two settings, a rate and a cap, and both are numbers."}, {"t": 6.25, "d": 5.283, "text": "A caller sends 25 as the cap, but Python reads it as the rate."}, {"t": 12.283, "d": 4.311, "text": "With a bare star, each caller must write the name, so nobody mixes them up."}], "rule": ["insight", "Key idea", "Two numbers of the same type need names."]}, {"dur": 16.343, "beats": [{"t": 0.5, "d": 3.777, "text": "The program has a number, but a customer wants to read a sentence."}, {"t": 5.027, "d": 4.559, "text": "An f-string puts the amount into the text, with a comma and two decimals."}, {"t": 10.336, "d": 4.707, "text": "A float has a tiny error, so real money needs a Decimal, built from text."}], "rule": ["warn", "The trap", "Decimal(0.1) copies the error of the float. Build it from text."]}, {"dur": 20.009, "beats": [{"t": 0.5, "d": 3.786, "text": "The next bill has a fee of zero, and zero is a real value."}, {"t": 5.036, "d": 7.744, "text": "But the code says: fee or 25. Zero counts as false, so the customer pays 25."}, {"t": 13.529, "d": 5.18, "text": "The check for None keeps the zero, because only None means that nothing is there."}], "rule": ["next", "Rule", "When zero is a real value, check is None."]}, {"dur": 16.262, "beats": [{"t": 0.5, "d": 4.423, "text": "A payment gets three tries, so Victor writes a range from 1 to 3."}, {"t": 5.673, "d": 4.379, "text": "But range leaves out its stop value, so the loop runs only two times."}, {"t": 10.802, "d": 4.16, "text": "He tests the line in the REPL: a range from 1 to 4 is right."}], "rule": ["next", "Rule", "Try one line in the REPL before it goes into a file."]}]} };
  window.LESSON_STAGE = keep;
})();
