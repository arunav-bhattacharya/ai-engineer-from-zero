/* Steps 2 to 8 */
(function () {
  var k = KIT, S = k.S, h = k.h, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  // the four moves as four rows: a small tab with the name of the move, then the sentence
  var MOVE = [['What', '#8DA3C4'], ['Why', '#7FA487'], ['Number', '#C9B07F'], ['Limit', '#C79C8C']];
  function four(x, y, ww, rows, H) { return rows.map(function (r, i) { return d.duo(x, y + i * (H || 96), ww, MOVE[i][0] + ': ' + r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, MOVE[i][1], { c: 'k' }, { on: r[5] || r[2], wait: r[4] }); }).join(''); }

  // step 2: the pull request with the question and the long answer
  S[2] = function () {
    var X = 324, W = 860, s = w.who('Zoe', 190, 280, 1.6, { on: 0, now: ['1@zoe', '3@zoe', '5@zoe'] });
    s += w.pr(X, 110, W, 126, 'Answer policy questions in the chat', 143, { on: 2, now: ['2@pull'], wait: '@pull' }) + w.txt(X + 24, 206, 'The bot reads the help pages. No cache.', { on: 2, wait: '@pull' }) + d.duo(X, 256, W, 'Teammate', 'Why no semantic cache here?', { on: 2, now: ['2@teammate', '4@same'], wait: '@teammate' }, '#84749B', { c: 'k' }, { on: 2, wait: '@why' });
    s += w.paper(X, 366, 560, 160, 'Zoe: 12 lines', '#C48C7D', { on: 3, now: ['3@twelve'], wait: '@twelve' }) + h.raw([0, 1, 2, 3].map(function (i) { return '<rect x="' + (X + 26) + '" y="' + (436 + i * 21) + '" width="' + [500, 470, 506, 330][i] + '" height="10" rx="5" fill="#E3D3CE"/>'; }).join(''), { on: 3, wait: '@lines' }) + w.tag('The same question again', 1040, 446, { on: 4, now: ['4@again'], wait: '@asks' });
    s += d.duo(96, 544, 532, 'She knows the words', 'She cannot yet explain them short', { on: 5, now: ['5@knows', '5@explain'], wait: '@knows' }, '#8DA3C4', { c: 'k' }, { on: 5, wait: '@explain' }) + w.tag('Interview soon', 190, 476, { on: 1, now: ['1@interview'], wait: '@interview' });
    return { s: s };
  };

  // step 3: the climbing wall
  S[3] = function () {
    var X4 = 760, W4 = 424, R = h.R, F = R.f, wp = h.at(R, 24, 40, 34), rp = h.at(R, 40, 44, 50);
    // Zoe on the wall, with the rope at her waist; she goes up at "climbs"
    var wall = '<g id="cl4"><path d="M' + (wp[0] + 5) + ',' + (wp[1] - 40 * F) + ' Q' + (rp[0] - 8) + ',' + (wp[1] - 38 * F) + ' ' + (rp[0] - 1) + ',' + (wp[1] - 54 * F) + '" fill="none" stroke="#8E4636" stroke-width="4.200" stroke-linecap="round"/>' + draw('Figure', wp[0], wp[1], F, Object.assign({}, k.CAST.Zoe, { pose: 'type' })).replace(/<ellipse class="iso-shadow"[^>]*>/, '') + '<path d="M' + (wp[0] - 9) + ',' + (wp[1] - 40 * F) + ' q8,4 17,0" fill="none" stroke="#8E4636" stroke-width="4.200" stroke-linecap="round"/></g>';
    // a rope with no knot: it hangs over her hands
    var hp = h.at(R, 23, -20, 42), ro = 'M' + (hp[0] - 20) + ',' + (hp[1] + 44) + ' C' + (hp[0] - 26) + ',' + (hp[1] + 10) + ' ' + (hp[0] - 16) + ',' + (hp[1] - 14) + ' ' + (hp[0] + 2) + ',' + (hp[1] - 12) + ' C' + (hp[0] + 16) + ',' + (hp[1] - 10) + ' ' + (hp[0] + 2) + ',' + (hp[1] + 22) + ' ' + (hp[0] + 10) + ',' + (hp[1] + 52), loose = '<path d="' + ro + '" fill="none" stroke="#8E4636" stroke-width="7.500" stroke-linecap="round"/><path d="' + ro + '" fill="none" stroke="#C48C7D" stroke-width="5.200" stroke-linecap="round"/><path d="' + ro + '" fill="none" stroke="#F1DAD2" stroke-width="1.200" stroke-dasharray="3 5" stroke-linecap="round"/>';
    var s = h.put('ClimbHall', R, 0, 0, 0, { on: 0 }) + h.raw(wall, { on: 0, off: 2 }) + h.inr(h.FRIEND, R, -6, -4, { on: 2, off: '4@so', now: ['2@friend'] }, { pose: 'type' }) + h.put('RopeHand', R, 14, -2, 26, { on: 2, off: '3@then', wait: '@knot' }) + h.inr('Zoe', R, 40, -16, { on: 2, now: ['3@she', '4@she', '5@she'] }, { flip: 1, pose: 'type' }) + h.raw(loose, { on: 3, off: '4@tied', wait: '@rope' }) + h.put('RopeHand', R, 20, -20, 28, { on: 4, wait: '@tied' });
    s += h.tag('Friend', 170, 612, { on: 2, off: '4@so', now: ['2@friend'] }) + h.tag('Zoe', 480, 612, { on: 0, now: ['1@zoe', '3@she', '4@she'] });
    s += d.duo(X4, 106, W4, 'Watched 10 times', 'It looked easy', { on: 2, now: ['2@ten'], wait: '@ten' }, '#8DA3C4', { c: 'k' }, { on: 2, wait: '@easy' }) + d.duo(X4, 212, W4, 'The rope in her hands', 'No knot', { on: 3, now: ['3@hands'], wait: '@hands' }, '#C79C8C', { c: 'badt' }, { on: 3, wait: '@not' });
    s += h.poster(X4, 318, W4, 196, 'The poster on the wall', { on: 4, now: ['4@poster'], wait: '@poster' }, 0, { on: 9 }, '') + d.duo(X4, 526, W4, 'Tied it alone', '10 seconds', { on: 5, now: ['5@ten'], wait: '@evenings' }, '#7FA487', { c: 'k' }, { on: 5, wait: '@ten' });
    return { s: s, go: { 1: function (mv) { var t = L(1, '@climbs', 0); k.fly('cl4', mv, [[0, [0, 34], 1], [t, [0, 34], 1, 'cubic-bezier(.45,0,.35,1)'], [t + 1000, [0, 0], 1]]); } } };
  };

  // step 4: the pairs
  S[4] = function () {
    return { s: d.table(96, 104, 1088, [132, 560], ['At the wall', 'In the drill'], [
      [['The friend shows the knot', 1, '@knot'], ['You read the card again', 1, '@read']], [['The rope in your own hands', 2, '@rope'], ['You answer from memory', 2, '@memory']], [['The poster', 3, '@poster'], ['The back of the card: last', 3, '@last']],
      [['The knot is always the same', 4, '@same'], ['A question has other words', 4, '@question']], [['', 5, 0], ['Learn the core, not a text', 5, '@core']]], { H: 86, HD: 58 }) };
  };

  // step 5: the quiz
  S[5] = function () {
    var X = 324, W = 860, s = w.who('Zoe', 190, 280, 1.6, { on: 0, now: ['1@zoe', '2@she', '3@she'] }), c = function (y, t, o, bad) { return w.cmd(X + 12, y, W - 24, t, o, bad); };
    s += w.term(X, 110, W, 390, 'Terminal', { on: 0 }) + c(184, '$ uv run python quiz.py --n 5', { on: 1, now: ['1@quiz'], wait: '@quiz' }) + c(230, '[1/5] Query expansion evidence', { on: 1, now: ['1@card'], wait: '@card' }) + c(268, '  Answer out loud, then press Return.', { on: 2, now: ['2@answers'], wait: '@answers' }) + c(306, '  Back: Helps weak retrievers, can hurt strong ones', { on: 2, now: ['2@back'], wait: '@back' });
    s += c(344, '  Did you get every point? [y/n] n', { on: 3, now: ['3@yes'], wait: '@say' }, 1) + c(402, '$ uv run python quiz.py --misses', { on: 4, now: ['4@list'], wait: '@list' }) + c(440, '1 miss(es)  Query expansion evidence', { on: 4, now: ['4@missed'], wait: '@missed' }, 1);
    s += w.tag('Limit: one minute', 190, 470, { on: 2, now: ['2@minute'], wait: '@minute' }) + w.tag('Be honest', 190, 520, { on: 3, now: ['3@honest'], wait: '@honest' }) + w.tag('Next time: the missed cards come first', 754, 550, { on: 5, now: ['5@first'], wait: '@next' }) + w.note(1184, 604, 'Real output, shortened', { on: 1, wait: '@card' }, 'end');
    return { s: s };
  };

  // step 6: four blocks in the glass of one minute
  S[6] = function () {
    var s = '', P = { x: 640, y: 262, rx: -12, ry: -4 }, M = [['a', 'What', 'one sentence', 'sky', 2, '@what'], ['b', 'Why', 'cost, speed, risk', 'mint', 3, '@why'], ['c', 'Number', 'or an example', 'sand', 4, '@number'], ['e', 'Limit', 'when not', 'violet', 5, '@limit']], pos = function (i) { return v.on(P, { x: -366 + i * 244, y: 6, z: -28 }); };
    s += w.txt(640, 122, 'One minute', { on: 1, now: [], wait: '@minute' }, { a: 'middle', s: 'font-weight:700' }) + v.scene(v.shade('f6f', 900, 80, .14) + v.glass('f6w', 1030, 210, '', { d: 92, r: 36, e: 10 }) + M.map(function (m) { return v.solid('f6' + m[0], m[1], 224, 130, m[3], { d: 50, fs: 40, r: 20, sub: m[2] }); }).join(''), { on: 0 }, 'f6z', [2600, '50% 38%']);
    s += d.duo(96, 440, 348, 'It saves a call', 'So it costs less', { on: 3, now: ['3@cost'], wait: '@cost' }, '#7FA487', { c: 'k' }, { on: 3, wait: '@cost' }) + d.duo(466, 440, 348, 'One of four was wrong', 'A number stays in the mind', { on: 4, now: ['4@number'], wait: '@number' }, '#C9B07F', { c: 'k' }, { on: 4, wait: '@example' }) + d.duo(836, 440, 348, 'Not for amounts', 'When you do not use it', { on: 5, now: ['5@limit', '5@wrong'], wait: '@wrong' }, '#84749B', { c: 'k' }, { on: 5, wait: '@not' });
    s += w.tag('Then stop', 640, 578, { on: 6, now: ['6@stop'], wait: '@stop' });
    function rest(n) { v.move('f6f', false, [[0, { x: P.x, y: 382, z: -80 }]]); v.move('f6w', false, [[0, P]]); M.forEach(function (m, i) { v.move('f6' + m[0], false, [[0, n >= m[4] ? pos(i) : GONE]]); }); }
    var go = { 0: function () { rest(0); }, 1: function () { rest(1); }, 6: function () { rest(6); }, 7: function () { rest(7); } };
    M.forEach(function (m, i) { go[m[4]] = function (mv) { rest(m[4]); if (mv) v.move('f6' + m[0], true, v.drop(pos(i), L(m[4], m[5], 0), 660, 150)); }; });
    return { s: s, go: go };
  };

  // step 7: the answer
  S[7] = function () {
    // the part of the minute that is gone: it grows with each move, and each larger part covers the one before
    var hand = function (m, o) { var a = m * 2 * Math.PI, x = 190 + 43 * Math.sin(a), y = 530 - 43 * Math.cos(a); return h.raw('<path d="M190,530 V487 A43,43 0 0 1 ' + x.toFixed(1) + ',' + y.toFixed(1) + ' Z" fill="#A9BBD6"/><path d="M190,530 L' + (190 + 37 * Math.sin(a)).toFixed(1) + ',' + (530 - 37 * Math.cos(a)).toFixed(1) + '" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/><circle cx="190" cy="530" r="4" fill="' + NAVY + '"/>', o); };
    var X = 324, W = 860, s = w.who('Zoe', 190, 280, 1.6, { on: 0, now: ['1@card'] }) + w.tag('Semantic cache?', 754, 128, { on: 1, now: ['1@semantic'], wait: '@semantic' });
    s += four(X, 156, W, [['it gives an old answer again', 'When a new question seems to mean the same', 2, '@old', '@new'], ['no call to the model', 'So it saves money and time', 3, '@call', '@saves'], ['1 of 4 old answers was wrong', 'In our small test', 4, '@four', '@test'], ['two questions can look the same', 'But need different answers: not for amounts', 5, '@two', '@different']], 106);
    s += h.clock(190, 530, 52, 0, { on: 1, wait: '@clock' }) + [[1, '@runs', .02], [2, '@what', .05], [2, '@old', .08], [2, '@question', .12], [3, '@why', .16], [3, '@model', .2], [3, '@money', .23], [4, '@number', .27], [4, '@four', .31], [4, '@one', .35], [5, '@limit', .38], [5, '@same', .42], [5, '@amounts', .46]].map(function (q) { return hand(q[2], { on: q[0], wait: q[1] }); }).join('') + w.tag('Less than 30 seconds', 754, 596, { on: 6, now: ['6@less'], wait: '@less' });
    return { s: s };
  };

  // step 8: the pull request again
  S[8] = function () {
    var X = 324, W = 860, s = w.who('Zoe', 190, 280, 1.6, { on: 0, now: ['1@zoe', '2@writes'] });
    s += w.pr(X, 110, W, 126, 'Answer policy questions in the chat', 143, { on: 1, now: ['1@pull'], wait: '@pull' }) + w.txt(X + 24, 206, 'The bot reads the help pages. No cache.', { on: 1, wait: '@pull' }) + d.duo(X, 254, W, 'Teammate', 'Why no semantic cache here?', { on: 1, wait: '@pull' }, '#84749B', { c: 'k' }, { on: 1, wait: '@pull' });
    // her first answer from step 2: a line goes through it at "deletes", and then it is gone
    var OLD = { on: 1, off: '1@lines', wait: '@pull' }, LEN = [500, 470, 506, 330];
    s += w.paper(X, 362, 560, 160, 'Zoe: 12 lines', '#C48C7D', Object.assign({ now: ['1@deletes'] }, OLD)) + h.raw(LEN.map(function (q, i) { return '<rect x="' + (X + 26) + '" y="' + (432 + i * 21) + '" width="' + q + '" height="10" rx="5" fill="#E3D3CE"/>'; }).join(''), OLD) + LEN.map(function (q, i) { return part('<path d="M' + (X + 18) + ',' + (437 + i * 21) + ' h' + (q + 16) + '" fill="none" stroke="#B4503A" stroke-width="3.500" stroke-linecap="round"/>', KP({ cls: 'draw keep', on: 1, off: '1@lines', wait: L(1, '@deletes', 0) + i * 110 })); }).join('');
    s += w.paper(X, 362, W, 206, 'Zoe', '#5E9698', { on: 2, now: ['2@writes'], wait: '@writes' }) + [['It gives an old answer to a similar question.', 2, '@old'], ['It saves a call.', 2, '@saves'], ['But in a test, 1 of 4 old answers was wrong.', 3, '@four'], ['This page shows amounts, so I say no.', 3, '@amounts']].map(function (q, i) { return w.txt(X + 24, 448 + i * 34, q[0], { on: q[1], wait: q[2] }); }).join('');
    s += w.ok(X + 20, 602, { on: 4, wait: '@approves' }) + w.txt(X + 48, 610, 'Approved', { on: 4, wait: '@approves' }, B) + w.tag('The same skill as in the interview', 900, 602, { on: 5, now: ['5@same'], wait: '@same' });
    return { s: s };
  };
})();
