/* Steps 1 to 8: the long answer, the quiz, the knot, the core of an answer, the four moves, the inside of a model. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, L = h.L, tok = k.tok, M = { a: 'middle' };

  S[1] = function () {
    var X = 740, s = h.talk(h.G, { on: 0, now: ['2@somebody'] }, { on: 0, now: ['1@zoe', '4@she', '5@she'] });
    s += h.tag('Interviewer', 210, 612, { on: 0, now: ['2@somebody'] }) + h.tag('Zoe', 540, 612, { on: 0, now: ['1@zoe', '4@she', '5@she'] });
    s += h.card(X, 112, 440, ['What is a semantic cache?'], { on: 0, now: ['2@asks'] });
    s += h.paper(X, 200, 440, 250, 'Her answer', h.RED, { on: 3, now: ['3@answer'] }) + h.raw([0, 1, 2, 3, 4, 5].map(function (i) { return h.bar(X + 26, 290 + i * 24, [380, 350, 388, 330, 370, 210][i], '#E3C3B9'); }).join(''), { on: 3, wait: '@long' }) + h.tag('No number', X + 350, 230, { on: 3, now: ['3@number'], wait: '@number' });
    s += h.clock(800, 540, 56, 0, { on: 0 }) + h.clock(800, 540, 56, 1, { on: 4, wait: '@minute' }) + h.txt(880, 530, 'One minute', { on: 4, wait: '@minute' }, B) + h.txt(880, 566, 'for each question', { on: 4, wait: '@each' });
    s += h.tag('How?', 1130, 540, { on: 5, now: [5, 6], wait: '@how' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 330, W = 520, i;
    s += h.fig('Zoe', 180, 380, 1.9, { on: 0, now: ['1@zoe', '3@she'] }, { pose: 'type' });
    s += h.win(X, 116, W, 380, 'Quiz', 'code', { on: 0, now: ['1@quiz', '6@quiz'] }) + h.txt(X + 26, 206, 'Card 1 of 5', { on: 2, wait: '@card' }, h.L && {}) + h.cell(X + 26, 224, W - 52, 70, 'What is a semantic cache?', { on: 2, wait: '@card' }, '#EEF1F7', '#8793AC', B);
    s += h.txt(X + 26, 346, '1  answer out loud', { on: 3, wait: '@memory' }) + h.ok(X + W - 40, 338, { on: 3, wait: '@loud' }) + h.txt(X + 26, 392, '2  look at the back', { on: 3, wait: '@check' }) + h.ok(X + W - 40, 384, { on: 3, wait: '@check' }) + h.txt(X + 26, 456, 'Your time', { on: 0 }, B) + h.mono(X + W - 110, 456, '21 s', { on: 6, wait: '@time' });
    s += h.tag('Retrieval practice', X + W / 2, 550, { on: 4, now: ['4@retrieval'], wait: '@retrieval' }) + h.card(90, 500, 200, ['Next time', 'faster'], { on: 5, now: ['5@faster'], wait: '@faster' }, GREEN);
    s += h.paper(890, 116, 290, 380, 'Next session', h.RED, { on: 0, now: ['7@next'] }) + [['missed card', 1], ['missed card', 1], ['slow card', 1], ['other card', 0], ['other card', 0]].map(function (q, j) { return h.cell(916, 200 + j * 56, 238, 44, q[0], { on: j < 3 ? 7 : 0, wait: j < 2 ? '@missed' : j < 3 ? '@slow' : undefined }, q[1] ? '#F6E9E4' : '#F7F8FB', q[1] ? h.RED : '#C3CAD8'); }).join('') + h.note(1035, 540, 'Example number', { on: 6, wait: '@time' }, 'middle');
    return { s: s };
  };

  var X4 = 780, W4 = 400;
  S[3] = function () {
    var s = h.put('ClimbHall', h.R, 0, 0, 0, { on: 0 }) + h.inr(h.FRIEND, h.R, -6, -4, { on: 0, off: '4@so', now: ['2@friend', '6@friend'] }, { pose: 'type' }) + h.put('RopeHand', h.R, 14, -2, 26, { on: 2, off: '4@so', wait: '@knot' }) + h.inr('Zoe', h.R, 40, -16, { on: 0, now: ['1@zoe', '3@she', '4@she', '5@she', '7@yourself'] }, { flip: 1, pose: 'type' }) + h.put('RopeHand', h.R, 20, -20, 28, { on: 4, wait: '@tied' });
    s += h.tag('Friend', 170, 612, { on: 0, off: '4@so', now: ['2@friend'] }) + h.tag('Zoe', 480, 612, { on: 0, now: ['1@zoe', '3@she', '4@she'] });
    s += h.poster(X4, 116, W4, 250, 'The poster on the wall', { on: 0, now: ['4@poster'] }, 0, { on: 9 }, '');
    s += h.frames([[X4, 390, W4, 60], [X4, 464, W4, 60]]) + h.card(X4, 390, W4, ['Watched ten times: no knot'], { on: 3, now: ['3@not', '6@watching'], wait: '@hands' }, h.RED) + h.card(X4, 464, W4, ['Tied it alone: ten seconds'], { on: 5, now: ['5@ten', '7@tying'], wait: '@ten' }, GREEN);
    s += h.tag('Read = watch', X4 + 92, 572, { on: 6, now: ['6@read'], wait: '@read' }) + h.tag('Answer = tie', X4 + 300, 572, { on: 7, now: ['7@answer'], wait: '@answer' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 90, W = 460, Z = 620, V = 560, c = [Z + V / 2, 296];
    s += h.paper(X, 116, W, 330, 'A text learned by heart', h.RED, { on: 0, now: ['1@list'] }) + h.raw([0, 1, 2, 3, 4].map(function (i) { return h.bar(X + 26, 214 + i * 30, [400, 380, 396, 360, 250][i], '#E3C3B9'); }).join(''), { on: 0 }) + h.cell(X + 26, 370, W - 52, 54, 'And why is that?', { on: 2, now: ['2@question'], wait: '@question' }, '#EEF1F7', '#8793AC') + h.no(X + W - 40, 146, { on: 2, wait: '@breaks' });
    s += h.paper(Z, 116, V, 330, 'The core', GREEN, { on: 3, now: ['3@core'] }) + h.raw('<circle cx="' + c[0] + '" cy="' + c[1] + '" r="50" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="3"/>' + text(c[0], c[1] - 4, '2 or 3', { a: 'middle', s: B.s }) + text(c[0], c[1] + 26, 'points', M), { on: 3, wait: '@core' });
    [['short', Z + 26, 206], ['example', Z + 374, 206], ['new question', Z + 26, 376], ['more detail', Z + 374, 376]].forEach(function (q, i) { var w = 160, cx = q[1] + w / 2, dx = cx < c[0] ? -1 : 1, dy = q[2] < c[1] ? -1 : 1; s += h.cell(q[1], q[2], w, 48, q[0], { on: 3, wait: L(3, '@builds') + i * 220 }) + h.ar([[c[0] + dx * 44, c[1] + dy * 34], [c[0] + dx * 86, c[1] + dy * 58]], { on: 3, wait: L(3, '@builds') + i * 220 }); });
    s += h.fig('Zoe', 150, 590, 1.5, { on: 0, now: ['1@she', '3@she'] }, {}, 0) + h.cell(250, 500, 420, 74, '1  Answer from memory', { on: 4, now: ['4@answer'], wait: '@answer' }, '#EAF1E8', GREEN, B) + h.ar([[680, 537], [750, 537]], { on: 4, wait: '@then' }) + h.cell(760, 500, 420, 74, '2  Then check', { on: 4, now: ['4@check'], wait: '@check' }, '#EEF1F7', '#8793AC', B) + h.frames([[250, 500, 420, 74], [760, 500, 420, 74]]);
    return { s: s };
  };

  // the four moves for one card, with the clock of the minute
  h.moves = function (d, clock) {
    var s = '', X = 340, W = 840, t = [['Define it', ['It reuses an old answer when a new', 'question seems to mean the same.']], ['Why it matters', ['It skips a call to the model:', 'it saves money and time.']], ['One number', ['In our lab, 1 of 4 matches was wrong,', 'at a loose limit of 0.75.']], ['The limit', ['Only simple questions with low risk.', 'Zoe counts the wrong matches.']]];
    t.forEach(function (q, i) { var y = 180 + i * 108, o = d[i]; s += h.box(X, y, W, 94, { on: 0, now: o ? o.now : [] }) + h.num(X + 38, y + 47, i + 1) + h.txt(X + 78, y + 55, q[0], o && o.t ? o.t : { on: 0 }, B) + q[1].map(function (u, j) { return o ? h.txt(X + 290, y + 40 + j * 34, u, o.b[j]) : ''; }).join(''); });
    return s;
  };
  S[5] = function () {
    var s = '';
    s += h.cell(340, 108, 840, 56, 'What is a semantic cache?', { on: 0, now: ['1@card', '1@cache'] }, '#EEF1F7', '#8793AC', B);
    s += h.moves([{ now: ['3@defines'], b: [{ on: 4, wait: '@reuses' }, { on: 4, wait: '@question' }] }, { now: ['5@why'], b: [{ on: 6, wait: '@skips' }, { on: 6, wait: '@saves' }] }]);
    s += h.clock(190, 200, 74, 0, { on: 0 }) + h.clock(190, 200, 74, .22, { on: 4, wait: '@same' }) + h.clock(190, 200, 74, .48, { on: 6, wait: '@time' }) + h.txt(190, 312, 'One minute', { on: 1, wait: '@clock' }, { a: 'middle', s: B.s }) + h.fig('Zoe', 190, 540, 2, { on: 0, now: ['2@zoe', '3@she', '5@she'] });
    return { s: s };
  };
  S[6] = function () {
    var s = '', z = { on: 0 };
    s += h.cell(340, 108, 840, 56, 'What is a semantic cache?', { on: 0, now: ['2@card'] }, '#EEF1F7', '#8793AC', B);
    s += h.moves([{ now: ['5@define'], b: [z, z] }, { now: ['5@why'], b: [z, z] }, { now: ['1@number', '5@number'], b: [{ on: 2, wait: '@bad' }, { on: 2, wait: '@wrong' }] }, { now: ['3@trade', '5@trade'], b: [{ on: 4, wait: '@simple' }, { on: 4, wait: '@counts' }] }]);
    s += h.clock(190, 200, 74, .48, { on: 0 }) + h.clock(190, 200, 74, .72, { on: 2, wait: '@wrong' }) + h.clock(190, 200, 74, .94, { on: 4, wait: '@matches' }) + h.txt(190, 312, 'One minute', { on: 0 }, { a: 'middle', s: B.s }) + h.fig('Zoe', 190, 540, 2, { on: 0, now: ['1@she', '3@she', '4@she'] });
    return { s: s };
  };

  var vec = function (x, y, c) { return [0, 1, 2, 3, 4].map(function (i) { return '<rect x="' + x + '" y="' + (y + i * 20) + '" width="34" height="17" rx="3" fill="' + c + '" fill-opacity="' + [.9, .45, .7, .3, .8][(i * 3 + Math.round(x)) % 5] + '"/>'; }).join(''); };
  S[7] = function () {
    var s = '', w = ['Pay', 'my', 'water', 'bill'], X = 90, c = ['#8DA3C4', '#7FB3AC', '#A9B27E', '#C48C7D'];
    s += h.card(X, 108, 400, ['Walk me through a transformer'], { on: 0, now: ['1@inside', '4@transformer'] }) + h.txt(530, 146, 'The idea and its cost, not the math', { on: 2, wait: '@idea' }, B) + h.fig('Zoe', 1120, 186, 1.05, { on: 0, now: ['2@zoe', '3@she'] }, {}, 0);
    w.forEach(function (t, i) { var x = X + i * 100; s += h.cell(x, 220, 88, 48, t, { on: 0, now: ['5@token'] }, '#fff', c[i]) + h.ar([[x + 44, 274], [x + 44, 304]], { on: 5, wait: '@becomes' }) + h.raw(vec(x + 27, 312, c[i]), { on: 5, wait: L(5, '@list') + i * 150 }); });
    s += h.txt(X + 194, 452, 'a list of numbers for each token', { on: 5, wait: '@numbers' }, M);
    s += h.ar([[496, 360], [556, 360]], { on: 6, wait: '@go' }) + [2, 1, 0].map(function (i) { return h.box(570 + i * 14, 216 - i * 10 + 20, 180, 230, { on: 0, now: i ? [] : ['6@blocks'] }); }).join('') + h.txt(660, 350, 'Block', { on: 0 }, { a: 'middle', s: B.s }) + h.txt(660, 384, '32 times', { on: 6, wait: '@equal' }, M) + h.note(660, 496, 'Llama 3 8B', { on: 6, wait: '@equal' }, 'middle');
    s += h.paper(820, 212, 360, 260, 'Inside one block', h.PLUM, { on: 8, now: ['7@block'] }) + h.cell(846, 296, 308, 66, ['Attention', 'reads the earlier tokens'], { on: 8, now: ['8@attention'], wait: '@attention' }, '#F3EEF6', h.PLUM, B) + h.ar([[1000, 366], [1000, 388]], { on: 9, wait: '@then' }) + h.cell(846, 392, 308, 66, ['Small network', 'each token alone'], { on: 9, now: ['9@network'], wait: '@small' }, '#E6F0EF', h.TEAL, B);
    s += h.ar([[1000, 480], [1000, 520], [830, 520], [830, 566], [772, 566]], { on: 10, wait: '@end' }) + h.cell(520, 536, 244, 60, 'next token: now', { on: 10, now: ['10@next'], wait: '@next' }, '#EAF1E8', GREEN, B) + h.txt(500, 574, 'the last list picks', { on: 10, wait: '@last' }, h.END) + h.frames([[520, 536, 244, 60]]) + h.note(X, 492, 'Example words', { on: 0 });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 90, i;
    s += h.card(X, 108, 520, ['How big is the KV cache?'], { on: 0, now: ['1@cache'] }) + h.fig('Zoe', 1110, 190, .98, { on: 0, now: ['5@zoe'] }, {}, 0);
    s += h.paper(X, 200, 620, 262, 'Two sets of numbers for each earlier token', h.PLUM, { on: 2, now: ['2@memory', '3@keeps'] }) + h.txt(X + 26, 318, 'keys', { on: 3, wait: '@two' }) + h.txt(X + 26, 388, 'values', { on: 3, wait: '@two' });
    for (i = 0; i < 9; i++) s += h.raw('<rect x="' + (X + 118 + i * 52) + '" y="294" width="42" height="36" rx="6" fill="#A595BE"/><rect x="' + (X + 118 + i * 52) + '" y="364" width="42" height="36" rx="6" fill="#CFC5DE"/>', { on: 3, wait: L(3, '@each') + i * 160 });
    s += h.txt(X + 594, 440, 'not computed again', { on: 3, wait: '@again' }, h.END);
    s += h.paper(740, 200, 440, 262, 'It grows', h.TEAL, { on: 4, now: ['4@grows'] }) + h.txt(766, 316, 'length of the text', { on: 4, wait: '@length' }) + h.ar([[970, 308], [1148, 308]], { on: 4, wait: '@length' }) + h.txt(766, 396, 'number of users', { on: 4, wait: '@users' }) + h.ar([[970, 388], [1148, 388]], { on: 4, wait: '@users' });
    s += h.frames([[X, 500, 620, 94], [740, 500, 440, 94]]) + h.card(X, 500, 620, ['Llama 3.1 8B, one full request: 16 GiB', '128k tokens, 128 KiB for each one'], { on: 6, now: ['6@sixteen'], wait: '@llama' }, h.PLUM) + h.card(740, 500, 440, ['The answer', 'idea, one number, cost'], { on: 7, now: ['7@idea', '7@number', '7@cost'], wait: '@give' }, GREEN);
    return { s: s };
  };
})();
