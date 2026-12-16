/* w11d12 · A voice agent loop: the lesson stage. One story in five steps, one step for each part of the page.
   1. The place: the phone line of your bill service. Nora calls from a loud street, and your voice agent answers.
   2. The people: Nora and Sam, two callers.
   3. The stake: Nora owes $80.33, and the text says $8033.
   4. The search: you follow one sentence, from her phone to the money.
   5. The first fix that fails: a check of the records. It stops $8033, and it lets $14.97 of Sam pass.
   6. The turn: your code says the values back, and only a yes of the caller moves money.
   7. The return: Nora in the same street. She interrupts, and her early yes does not pay. Then the code of the learner.
   The amounts are from labs/w11/voice_heard.jsonl: bill 4999 ($80.33 heard as $8033) and bill 3961 ($40.97 heard as $14.97).

   The floor (x = 14i, y = 7j, i + j even): the model is at the back, on the centre line. Speech to text and your code are a
   mirror pair, the caller and the bill records are a pair, and the loudspeaker and the money are the pair in front.
   Horn is a copy from the shared store of objects (iso-objects, things-jvm.js).
   Each step is a run of beats (content/w11d12.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  'use strict';
  var D = window.IsoDiagram, G = D.geo, Pill = D.Pill, K = D.Packet;
  // ---- copy from the store iso-objects: begin ----
  var prism = D.prism, cylG = D.cyl, INK = '#211e1b', DARK = { top: '#3d3947', side: '#2b2833' };
  var n = function (v) { return Math.round(v * 100) / 100; }, P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var cyl = function (x, y, r, h, top, side) { return cylG(x, y, r, h, { top: top, side: side }, { shadow: true, sw: 1.3 }); };
  function ring(x, fy, hu, hv) {
    var Q = function (u, v) { return P([x + u + v, fy + u / 2 - v / 2]); };
    return '<path d="M' + [Q(-hu, -hv), Q(-hu, hv), Q(hu, hv), Q(hu, -hv)].join(' L') + ' Z" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o.enter ? ' ido-enter' : '') + '"' + (o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  function Horn(o) {
    o = o || {}; var x = o.x, y = o.y, s = '';
    if (o.highlight) s += ring(x, y + 60, 20, 20);
    s += cyl(x, y + 56, 12, 4, DARK.top, DARK.side) + '<path d="M' + P([x, y + 56]) + ' V' + n(y + 16) + '" stroke="' + INK + '" stroke-width="5.4"/><path d="M' + P([x, y + 56]) + ' V' + n(y + 16) + '" stroke="#8b929c" stroke-width="2.8"/>';
    s += '<path d="M' + P([x + 13, y + 8]) + ' L' + P([x - 12, y - 2]) + ' L' + P([x - 12, y + 30]) + ' L' + P([x + 13, y + 20]) + ' Z" fill="#f0a077" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/><rect x="' + n(x + 12) + '" y="' + n(y + 6) + '" width="10" height="16" rx="2.4" fill="#57606b" stroke="' + INK + '" stroke-width="1.5"/><ellipse cx="' + n(x - 12) + '" cy="' + n(y + 14) + '" rx="6.6" ry="16.4" fill="#f8d2b8" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="' + n(x - 11) + '" cy="' + n(y + 14) + '" rx="2.6" ry="6.6" fill="#57606b"/>';
    if (o.on) s += '<path d="M' + P([x - 23, y + 4]) + ' q-6,10 0,20 M' + P([x - 30, y - 2]) + ' q-9,16 0,32" fill="none" stroke="#e0762f" stroke-width="2.6" stroke-linecap="round"/>';
    return wrapG('ido-horn', s, o);
  }
  G.horn = function (x, y) { return { x: x, y: y, a: 34, t: 62, hu: 16, hv: 14 }; };
  // ---- copy from the store: end ----

  var O = {
    who: G.person(-224, 14), ears: G.mic(-112, -42), model: G.person(0, -98), code: G.gate(112, -42),
    rec: G.ledger(224, 14), horn: G.horn(-112, 70), paid: G.coins(112, 70, [6])
  };
  var ROW = [[-212, -204], [-212, -174], [-212, -144], [212, -204], [212, -174], [212, -144]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'Only text reaches the money', short: 'The wait', sec: 0 },
    { t: 'Four waits come before the first word', short: 'A wrong amount', sec: 1 },
    { t: 'A clean sentence has a wrong amount', short: 'The read-back', sec: 2 },
    { t: 'Only Sam knows that $14.97 is wrong', short: 'Interruption', sec: 3 },
    { t: 'A yes counts only for what Nora heard', short: '', sec: 4 }
  ];
  var NB = [5, 5, 5, 5, 5];

  // what each beat names (it has the accent), and which links are in use
  var HI = [
    [['who'], ['ears'], ['model'], ['code'], ['horn']],
    [['who'], ['ears', 'model'], ['who'], ['horn'], ['who']],
    [['ears'], ['ears'], ['ears'], ['rec'], ['who']],
    [['who'], ['rec'], ['horn'], ['code'], ['paid']],
    [['who'], ['horn'], ['who'], ['code'], ['paid']]
  ];
  var HOT = [
    [['ce'], ['ce'], ['em'], ['mc'], ['cv', 'vc']],
    [[], ['em', 'mc', 'cv'], [], ['cv', 'vc'], ['vc']],
    [['ce'], [], [], ['cr'], ['vc']],
    [['ce'], ['cr'], ['cv', 'vc'], ['ce', 'em', 'mc', 'cv'], ['cr', 'rp']],
    [['cv', 'vc', 'ce'], ['ce'], ['vc'], ['cv', 'vc'], ['cr', 'rp']]
  ];
  // the notes: [beat, place, words, tone]
  var NOTES = [
    [[0, 0, 'Nora: "I want to pay"', 'sand'], [1, 1, 'Sound becomes text', 'mint'], [2, 3, 'The model picks the tool', 'mint'], [3, 4, 'Your code reads the values', 'mint'], [4, 2, 'Text becomes sound', 'mint']],
    [[0, 0, 'Pause: 0.8 seconds', 'sand'], [1, 1, 'Then hear, write, speak', 'sand'], [2, 3, 'Full answer first: silence', 'danger'], [3, 4, 'First sentence: speak it now', 'mint']],
    [[0, 0, 'Said: eighty thirty-three', 'sand'], [0, 1, 'Text: $8033', 'danger'], [1, 3, 'Short form: 29 of 48 wrong', 'danger'], [2, 4, 'With "dollars": 96 of 96 right', 'mint'], [3, 2, 'Record: $80.33 is due', 'mint'], [4, 5, 'Is the check sufficient?', 'sand']],
    [[0, 0, 'Said: forty ninety-seven', 'sand'], [0, 1, 'Text: $14.97', 'danger'], [1, 3, 'Less than $40.97: it passes', 'danger'], [2, 4, 'Read-back: Sam says no', 'mint'], [3, 2, 'New text: $40.97', 'mint'], [4, 5, 'Read-back: Sam says yes', 'mint']],
    [[0, 0, 'Nora: "No, wait!"', 'sand'], [1, 1, '200 ms of voice: stop', 'mint'], [2, 3, 'Heard: the amount', 'mint'], [2, 4, 'Not heard: the bill number', 'danger'], [3, 2, 'Early yes: no payment', 'danger'], [4, 5, 'Full read-back, then yes', 'mint']]
  ];
  // the dots: [beat, link, kind, delay in ms, way back]
  var GO = [
    [[0, 'ce', 'req', 0], [1, 'ce', 'req', 0], [2, 'em', 'msg', 0], [3, 'mc', 'msg', 0], [4, 'cv', 'msg', 0], [4, 'vc', 'req', 1500]],
    [[1, 'em', 'msg', 600], [1, 'mc', 'msg', 1500], [1, 'cv', 'msg', 2400], [3, 'cv', 'msg', 0], [3, 'vc', 'req', 1400], [3, 'cv', 'msg', 1400], [4, 'vc', 'req', 0]],
    [[0, 'ce', 'req', 0], [3, 'cr', 'msg', 0], [3, 'cr', 'back', 1000, true]],
    [[0, 'ce', 'req', 0], [1, 'cr', 'msg', 0], [1, 'cr', 'back', 1000, true], [2, 'cv', 'msg', 0], [2, 'vc', 'req', 1400], [3, 'ce', 'req', 0], [3, 'em', 'msg', 900], [3, 'mc', 'msg', 1800], [3, 'cv', 'msg', 2700], [4, 'cr', 'write', 0], [4, 'rp', 'write', 1000]],
    [[0, 'cv', 'msg', 0], [0, 'vc', 'req', 1300], [0, 'ce', 'req', 2600], [1, 'ce', 'req', 0], [3, 'cv', 'msg', 0], [3, 'vc', 'req', 1400], [4, 'cr', 'write', 0], [4, 'rp', 'write', 1000]]
  ];

  function iso(s, b) {
    var hi = {}, hot = {}, at = function (k) { return b >= k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    HOT[s][b].forEach(function (k) { hot[k] = true; });
    var sam = s === 3 || (s === 2 && b === 4), done = s >= 3 && b === 4;
    // the records and the money stay dim until the story uses them: the floor is a mirror pair in each step
    var seeRec = s > 2 || (s === 2 && at(3)), seePaid = s > 2;
    var v = function (id) { return hot[id] ? 'solid' : (id === 'cr' && !seeRec) || (id === 'rp' && !seePaid) ? 'off' : 'dashed'; };
    var ends = { ce: ['who', 'ears'], em: ['ears', 'model'], mc: ['model', 'code'], cv: ['code', 'horn'], vc: ['horn', 'who'] };
    ends.cr = ['code', 'rec']; ends.rp = ['rec', 'paid'];
    var links = Object.keys(ends).map(function (k) { return D.Connect(O[ends[k][0]], O[ends[k][1]], { id: k, variant: v(k) }).svg; }).join('');
    var talk = (s === 0 && b === 0) || ((s === 2 || s === 3) && b === 0) || (s === 3 && b === 3) || (s === 4 && b < 2);
    var voice = (s === 0 && b === 4) || (s === 1 && b >= 3) || (s === 3 && (b === 2 || b === 3)) || (s === 4 && (b === 0 || b === 3));
    var ents =
      D.Person({ x: O.model.x, y: O.model.y, role: 'bot', highlight: hi.model }) +
      D.Mic({ x: O.ears.x, y: O.ears.y, waves: talk, highlight: hi.ears }) +
      D.Gate({ x: O.code.x, y: O.code.y, state: done ? 'open' : 'closed', highlight: hi.code }) +
      D.Person({ x: O.who.x, y: O.who.y, role: sam ? 'person' : 'customer', hold: 'phone', face: 'right', highlight: hi.who }) +
      D.Ledger({ x: O.rec.x, y: O.rec.y, highlight: hi.rec, dim: !seeRec }) +
      Horn({ x: O.horn.x, y: O.horn.y, on: voice, highlight: hi.horn }) +
      D.Coins({ x: O.paid.x, y: O.paid.y, stacks: [6], dim: !done, highlight: hi.paid });
    var NAMES = { who: sam ? 'Sam' : 'Nora', ears: 'Speech to text', model: 'Model: picks a tool', code: 'Your code', horn: 'Text to speech', rec: 'Bill records' };
    NAMES.paid = done ? (s === 3 ? 'Paid: $40.97' : 'Paid: $80.33') : 'Paid: nothing';
    var over = Object.keys(NAMES).map(function (k) { return Pill({ x: O[k].x, y: G.under(O[k]), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    NOTES[s].forEach(function (m) { if (at(m[0])) over += '<g class="' + (m[0] === b ? 'ido-enter' : '') + '">' + Pill({ x: ROW[m[1]].x, y: ROW[m[1]].y, text: m[2], tone: m[3] }) + '</g>'; });
    var pk = '', anims = [];
    GO[s].forEach(function (g, i) {
      if (g[0] !== b) return;
      pk += K({ id: 'k' + i, kind: g[2] });
      anims.push([g[1], 'k' + i, { duration: g[1] === 'cv' ? 1300 : 900, delay: g[3], back: !!g[4] }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. A caller with a phone is at the left. Her words go to a microphone for speech to text, to the model at the back, and to a gate for your code. A loudspeaker sends the reply back to the caller. From the gate, a link goes to the book of bill records, and then to the money.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  // three fixed questions; the last one is the risk
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var pays = s >= 3 && b === 4;
    var hears = [
      ['Nothing yet', 'Nothing yet', 'Nothing yet', 'Nothing yet', 'The reply'],
      ['Nothing', 'Nothing', 'Nothing', 'First sentence', 'First sentence'],
      ['Nothing yet', 'Nothing yet', 'Nothing yet', 'A new question', 'A new question'],
      ['Nothing yet', 'Nothing yet', 'Both values', 'The new values', 'The new values'],
      ['The amount', 'The amount', 'The amount', 'Both values', 'Both values']
    ][s][b];
    var risk = [['A misheard word', 'warn'], ['A long silence', b > 2 ? 'good' : 'warn'], ['A wrong amount', b > 2 ? 'warn' : 'bad'],
      [['Too small, not seen', 'Too small, not seen', 'Sam corrects it', 'None left', 'None left'][b], b < 2 ? 'bad' : 'good'],
      [['Yes to half', 'Yes to half', 'Yes to half', 'Stopped', 'None left'][b], b < 3 ? 'bad' : 'good']][s];
    return [['What does the caller hear?', hears, /^Nothing/.test(hears) ? 'warn' : 'good'],
      ['Can money move?', pays ? 'Yes, after the yes' : 'No, not yet', pays ? 'good' : 'warn'],
      ['What is the risk?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d12', title: 'A voice agent loop', level: 'Intermediate',
    legend: [['sound', '#efb041', 1], ['text', '#5d5466', 1]],
    viewBox: [-320, -232, 640, 412],   // narrower than the other stages, so the labels are larger on a phone
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
