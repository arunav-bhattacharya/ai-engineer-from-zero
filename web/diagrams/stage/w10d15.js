/* w10d15: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d15 · Cost per successful task: the lesson stage. One story in five steps, one step for each part of the page.
   1. The place: your courier depot. Each parcel must reach a door.
   2. The people: Nina, the dispatcher (your code, which counts), Omar with the small van (the small model) and Sara with
      the large van (the large model, 20 times the price for each litre).
   3. The stake: the boss asks which van costs less for each parcel that arrives.
   4. The search: Nina follows one trip with three stops. Each stop carries the full catalogue again.
   5. The first fix that fails: a cost for each trip, or for the good trips only. The cheap van looks cheap.
   6. The turn: all the fuel of all the trips, divided by the parcels at the door; the catalogue stays at the depot.
   7. The return: the same question, a report with ranges, and then the agent of the learner.

   The floor (x = 14i, y = 7j, i + j even) is a mirror image about x = 0. Nina stands on the centre line at the back, the
   door on the centre line at the front. The catalogue is back left, the fuel bill back right. The small van is on the
   left, the large van on the right.
   Van and FrontDoor are copies from the shared store of objects (iso-objects, things-jvm.js).
   The numbers are the runs of w10/cost_per_success.py in the lesson (qwen3.5:4b and qwen3.5:9b on the test Mac).
   Each step is a run of beats (content/w10d15.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  'use strict';
  // ---- copies from the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism;
  var INK = '#211e1b', SHADOW = '#6b5236';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  // (x, y) moved u px along U (down-right), v px along V (up-right), z px up
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var NS = ' vector-effect="non-scaling-stroke"';
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  // Van: a delivery van with its side to the front (mat: the body). Outline G.van(x, y); floor at y + 40.
  function Van(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 30, hv = 14, s = '', c, m = o.mat || { top: '#e6f0fb', side: '#9cc4ee' }, g;
    if (o.highlight) s += ring(x, y + 40, hu + 12, hv + 8);
    s += '<ellipse cx="' + n(x) + '" cy="' + n(y + 38) + '" rx="42" ry="20" fill="' + SHADOW + '" opacity=".18" filter="url(#ido-blur-md)"/>';
    c = Q(x, y, hu + 4, 0); s += prism(Q(x, y, -5, 0)[0], Q(x, y, -5, 0)[1], hu - 5, hv, 33, m, { shadow: false, sw: 1.5 });
    c = Q(x, y, hu - 2, 0); s += prism(c[0], c[1] + 14, 8, hv, 19, m, { shadow: false, sw: 1.5 });
    g = '<rect x="-29" y="6" width="32" height="15" rx="2" fill="#fff" stroke="' + INK + '" stroke-width="1.1"' + NS + '/><circle cx="-13" cy="13.5" r="5" fill="#f0796d" stroke="' + INK + '" stroke-width="1"' + NS + '/><circle cx="-13" cy="13.5" r="1.8" fill="#ffe9a8"/><rect x="7" y="5" width="11" height="10" rx="1.4" fill="#cfe6f1" stroke="' + INK + '" stroke-width="1.1"' + NS + '/>';
    [-20, 20].forEach(function (q) { g += '<circle cx="' + q + '" cy="33.6" r="6.6" fill="#39414b" stroke="' + INK + '" stroke-width="1.4"' + NS + '/><circle cx="' + q + '" cy="33.6" r="2.6" fill="#cdd5df"/>'; });
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    return wrapG('ido-van', s, o);
  }
  G.van = function (x, y) { return { x: x, y: y, a: 46, t: 40, hu: 34, hv: 16 }; };
  // FrontDoor: a front door in its frame, with a mat (open, parcel: a parcel on the mat). Outline G.frontDoor(x, y); floor at y + 66.
  function FrontDoor(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 22, hv = 3, h = 66, s = '';
    if (o.highlight) s += ring(x, y + h, hu + 9, 20);
    s += prism(x, y, hu, hv, h, { top: '#e8d4b4', side: '#d0b083' }, { sdy: 4, sw: 1.5 });
    var g = '<rect x="-16" y="7" width="32" height="' + (h - 7) + '" fill="' + (o.open ? '#ffe9b8' : '#4f8f6b') + '" stroke="' + INK + '" stroke-width="1.3"' + NS + '/>';
    if (!o.open) g += '<rect x="-11" y="12" width="22" height="16" rx="1" fill="#cfe6f1" stroke="' + INK + '" stroke-width="1.1"' + NS + '/><path d="M0,12 V28" stroke="' + INK + '" stroke-width="1"' + NS + '/><rect x="-11" y="35" width="22" height="18" rx="1" fill="none" stroke="' + INK + '" stroke-opacity=".55" stroke-width="1.1"' + NS + '/><circle cx="12" cy="36" r="2.2" fill="#efb041" stroke="' + INK + '" stroke-width="1"' + NS + '/>';
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    if (o.open) { var a = Q(x, y + 7, -16, -hv), b = Q(x, y + 7, -16, -hv - 24); s += '<path d="' + poly([a, b, [b[0], b[1] + h - 7], [a[0], a[1] + h - 7]]) + '" fill="#4f8f6b" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/><circle cx="' + n(b[0] + 5) + '" cy="' + n(b[1] + 26) + '" r="2.2" fill="#efb041" stroke="' + INK + '" stroke-width="1"/>'; }
    var m = Q(x, y + h, 0, -14); s += '<path d="' + poly([Q(m[0], m[1], -15, -7), Q(m[0], m[1], -15, 7), Q(m[0], m[1], 15, 7), Q(m[0], m[1], 15, -7)]) + '" fill="#b98a6a" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    if (o.parcel) { var q = Q(x, y + h, 2, -14, 13); s += prism(q[0], q[1], 9, 8, 13, { top: '#f3d3a4', side: '#dcae72' }, { shadow: false, sw: 1.3 }) + '<path d="M' + P(Q(q[0], q[1], 0, -8)) + ' L' + P(Q(q[0], q[1], 0, 8)) + '" stroke="#e5534b" stroke-width="2.4"/>'; }
    return wrapG('ido-frontdoor', s, o);
  }
  G.frontDoor = function (x, y) { return { x: x, y: y, a: 14, t: 66, parts: [{ hu: 22, hv: 3, t: 66 }] }; };
  // ---- copies from the store iso-objects: end ----

  var Pill = D.Pill, K = D.Packet;
  var LARGE = { top: '#fff3d6', side: '#f6cd82' };   // the large van: butter, so the two vans differ at a glance
  var O = {
    nina: G.person(0, -126), docs: G.docs(-154, -133), bill: G.receipt(154, -147),
    small: G.van(-182, -21), large: G.van(182, -21), door: G.frontDoor(0, 14)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'Count every trip, and divide by the parcels that arrive', short: 'One trip, three stops', sec: 0 },
    { t: 'Each stop carries the whole load again', short: 'A messy address', sec: 1 },
    { t: 'The cheap van gets lost on the messy address', short: 'A heavy catalogue', sec: 2 },
    { t: 'Leave the heavy catalogue at the depot', short: 'The report', sec: 3 },
    { t: 'Write the report with every trip in it', short: '', sec: 4 }
  ];
  var NB = [5, 5, 5, 5, 5];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + Pill({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  // the note of each beat: [row, text, tone]; a note stays for the rest of its step
  var NOTES = [
    [[0, 'Nina pays for all the fuel', 'mint'], [1, 'Omar: small, Sara: large', 'sand'], [3, 'Cost per parcel at the door?', 'violet'], [4, '74,868 / 22 = 3,403', 'mint'], [5, 'Fuel = tokens, parcel = pass', 'violet']],
    [[0, 'One trip, 3 stops', 'sand'], [1, 'The catalogue rides each time', 'danger'], [3, 'Each call: all messages again', 'violet'], [4, 'Input: 1,208, 1,375, 1,451', 'sand'], [5, 'Output: under 100 each', 'mint']],
    [[0, 'Simple: 10 of 10', 'mint'], [1, 'Messy: Omar 1 of 10', 'danger'], [3, 'Omar 13,320, Sara 3,462', 'sand'], [4, 'Sara: 20 times the price', 'sand'], [5, 'Count what you pay for', 'violet']],
    [[0, 'Docs in each call', 'danger'], [1, 'Input: 72,698 to 27,746', 'mint'], [3, 'Per pass: less than half', 'mint'], [4, 'Cut too far: more failures', 'danger'], [5, 'Test after each cut', 'violet']],
    [[0, 'The report', 'violet'], [1, 'Per run 2,496; failed dropped 2,330', 'danger'], [3, 'Honest: 3,403 per pass', 'mint'], [4, '3 runs: write ranges', 'sand'], [5, 'The same answer each time', 'mint']]
  ];

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}; [
      [['nina'], ['small', 'large'], ['door'], ['bill'], ['small', 'door']],
      [['small'], ['docs'], ['small'], ['bill'], ['docs']],
      [['door'], ['small'], ['bill'], ['large'], ['bill']],
      [['docs'], ['docs'], ['door'], ['small'], ['nina']],
      [['nina'], ['bill'], ['bill'], ['nina'], ['door']]
    ][s][b].forEach(function (k) { hi[k] = true; });
    var hot = {}; [
      [['ns'], ['ns', 'nl'], ['sd', 'ld'], ['nb'], ['sd']],
      [['ns'], ['ds'], ['ds'], ['nb'], ['ds']],
      [['sd', 'ld'], ['sd'], ['nb'], ['ld'], ['nb']],
      [['ds'], [], ['sd'], ['sd'], ['ns']],
      [['nb'], ['nb'], ['nb'], ['ns', 'nl'], ['sd', 'ld']]
    ][s][b].forEach(function (k) { hot[k] = true; });
    var carries = s < 3 || (s === 3 && b === 0);   // the catalogue rides in the small van
    var lost = s === 2 && (b === 1 || b === 2);
    var L = {}, link = function (id, p, q) { L[id] = D.Connect(p, q, { id: id, variant: hot[id] ? 'solid' : 'dashed' }); };
    link('ns', O.nina, O.small); link('nl', O.nina, O.large); link('sd', O.small, O.door); link('ld', O.large, O.door); link('nb', O.nina, O.bill);
    if (carries) link('ds', O.docs, O.small);
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var total = [at(3) ? '74,868' : '', '', at(2) ? '13,320' : '', at(1) ? '29,898' : '', at(2) ? '3,403' : ''][s];
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, count: 7, highlight: hi.docs, dim: !carries }) +
      D.Person({ x: O.nina.x, y: O.nina.y, role: 'engineer', face: 'left', highlight: hi.nina }) +
      D.Receipt({ x: O.bill.x, y: O.bill.y, lines: s === 1 ? 3 : 4, total: total, highlight: hi.bill }) +
      Van({ x: O.small.x, y: O.small.y, highlight: hi.small, dim: lost && b === 1 }) +
      Van({ x: O.large.x, y: O.large.y, mat: LARGE, highlight: hi.large }) +
      FrontDoor({ x: O.door.x, y: O.door.y, open: s === 0 ? at(3) : s !== 1, parcel: s !== 1 && !lost, highlight: hi.door });
    var N = { nina: 'Nina: your code', docs: 'Catalogue: help docs', bill: 'Fuel bill: tokens', small: 'Omar: small model', large: 'Sara: large model', door: 'Door: a pass' };
    if (s === 0 && b <= 1) { N = { nina: 'Nina', docs: 'Catalogue', bill: 'Fuel bill', small: 'Omar', large: 'Sara', door: 'Door' }; }
    var TONE = { small: lost ? 'danger' : null };
    var over = Object.keys(N).map(function (k) { return Pill({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') }); }).join('');
    NOTES[s].forEach(function (q, k) { if (at(k)) over += note(b, k, ROW[q[0]], q[1], q[2]); });
    var pk = '', anims = [];
    var go = function (id, kind, delay, duration) { if (!L[id]) return; var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, { delay: delay, duration: duration }]); };
    var PK = [
      [['ns', 'req'], ['nl', 'req'], ['sd', 'back'], ['nb', 'write'], ['sd', 'back']],
      [['ns', 'req'], ['ds', 'heavy'], ['ds', 'heavy'], ['nb', 'write'], ['ds', 'heavy']],
      [['ld', 'back'], ['sd', 'poison'], ['nb', 'write'], ['ld', 'back'], null],
      [['ds', 'heavy'], null, ['sd', 'back'], ['sd', 'poison'], ['ns', 'req']],
      [null, ['nb', 'write'], ['nb', 'write'], ['nl', 'req'], ['sd', 'back']]
    ][s][b];
    if (PK) go(PK[0], PK[1], 600, 1200);
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric courier depot. Nina stands at the back in the middle, with a heavy catalogue on her left and the fuel bill on her right. The small van of Omar stands on the left, the large van of Sara on the right. A front door waits at the front.' };
  }

  function scene(s, b) { if (b == null || b >= NB[s]) b = NB[s] - 1; return iso(s, b); }
  // the same three questions in each step; the third one is the risk
  function chips(s) {
    return [
      ['What do you count?', ['All fuel / parcels', 'Each stop', 'Lost trips too', 'The load', 'Every trip, 3 times'][s], 'good'],
      ['What do you see?', ['3,403 per pass', 'Input grows each stop', 'Messy: 4 times the tokens', 'Less than half', 'Ranges, not one number'][s], ['good', 'warn', 'warn', 'good', 'good'][s]],
      ['What can go wrong?', ['A cost per trip', 'A heavy prompt', 'A price per token only', 'A cut too far', 'Failed runs dropped'][s], 'bad']];
  }
  window.LESSON_STAGE = {
    id: 'w10d15', title: 'Cost per successful task', level: 'Intermediate',
    legend: [['trip', '#f3b47f', 1], ['lost trip', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d15"] = { stage: window.LESSON_STAGE, tour: {"voices": [], "steps": [{"dur": 35.227, "beats": [{"t": 0.5, "d": 6.538, "text": "You run a courier depot. Nina sends out each parcel, and she pays for all the fuel."}, {"t": 7.288, "d": 6.154, "text": "Omar drives the small van. Sara drives the large van, and her fuel costs much more."}, {"t": 13.692, "d": 5.385, "text": "The boss asks one question: which van costs less for each parcel that arrives?"}, {"t": 19.327, "d": 7.692, "text": "Nina adds the fuel of every trip, also the lost trips. Then she divides by the parcels at the door."}, {"t": 27.269, "d": 7.308, "text": "In your code, fuel is tokens, and a parcel at the door is a run that passes its check."}], "silent": true, "rule": ["insight", "Key idea", "Cost per success: all runs, divided by the runs that pass."]}, {"dur": 33.304, "beats": [{"t": 0.5, "d": 7.308, "text": "Nina follows one trip. The van has three stops, and it comes back to the depot after each one."}, {"t": 8.058, "d": 6.538, "text": "At each stop, the van carries the full catalogue again, and the notes of the stops before."}, {"t": 14.846, "d": 6.154, "text": "In your code, each model call sends the prompt, the tools and the whole history again."}, {"t": 21.25, "d": 4.615, "text": "One messy run had 3 calls: 1,208, 1,375 and 1,451 input tokens."}, {"t": 26.115, "d": 6.538, "text": "The output was under 100 tokens each time. So the heavy load costs again at each stop."}], "silent": true, "rule": ["warn", "The trap", "Each call pays for the whole message list again."]}, {"dur": 34.073, "beats": [{"t": 0.5, "d": 4.231, "text": "Most addresses are simple, and both vans find them each time."}, {"t": 4.981, "d": 7.692, "text": "Then comes a messy address, with half a name and no street number. Omar delivers it 1 time in 10."}, {"t": 12.923, "d": 6.538, "text": "Each lost trip still burns fuel. So one delivered parcel cost Omar 13,320 tokens, and Sara 3,462."}, {"t": 19.712, "d": 7.308, "text": "But the fuel of Sara costs 20 times more. In dollars, Omar is still 15 to 18 times cheaper."}, {"t": 27.269, "d": 6.154, "text": "So the cheap van is cheaper only for what you count: tokens and seconds, or dollars."}], "silent": true, "rule": ["next", "Rule", "Compare models per success, not per call."]}, {"dur": 34.842, "beats": [{"t": 0.5, "d": 7.692, "text": "Nina looks in the van of Omar. A heavy catalogue rides along on each trip, and no stop needs it."}, {"t": 8.442, "d": 6.538, "text": "She leaves it at the depot. The input of 30 trips falls from 72,698 to 27,746 tokens."}, {"t": 15.231, "d": 6.538, "text": "The deliveries stay about the same, and the tokens for each parcel fall by more than half."}, {"t": 22.019, "d": 7.692, "text": "But a cut can go too far. Take out a page that a stop needs, and that stop fails more."}, {"t": 29.962, "d": 4.231, "text": "So after each cut, Nina runs all the test trips again."}], "silent": true, "rule": ["insight", "Key idea", "Cut the prompt to what the task needs. Then test again."]}, {"dur": 31.381, "beats": [{"t": 0.5, "d": 5.0, "text": "Now Nina writes the report for the boss, and she checks each number."}, {"t": 5.75, "d": 5.0, "text": "Per trip, a parcel looks cheap: 2,496 tokens. Without the lost trips, 2,330."}, {"t": 11.0, "d": 5.769, "text": "With every trip counted, one delivered parcel cost 3,403 tokens. That is the honest number."}, {"t": 17.019, "d": 6.923, "text": "She runs all the trips 3 times, and writes ranges for the deliveries, the tokens and the seconds."}, {"t": 24.192, "d": 6.538, "text": "The boss asks again, and the same report answers. What does one success cost in your agent?"}], "silent": true, "rule": ["next", "Rule", "Never drop the failed runs. Report ranges, not one run."]}]} };
  window.LESSON_STAGE = keep;
})();
