/* Steps 10 to 16: who made the decision, out loud, the story from the job, what stays private, which proof, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.h, b = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = '#C07F6E', put = b.put, off = b.off, up = b.up, CAM = b.CAM, C = k.tokd;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }, each = function (n, f) { var go = {}; N(n).forEach(function (i) { go[i] = function (mv) { f(i, mv); }; }); return go; };
  var head = function (x, y, s, q, a) { return part(text(x, y, s, { a: a || 'middle', s: B.s }), KP(q)); };

  S[10] = function () {
    var s = '', X = 640, W = 544, z = t.G;
    s += part('<g transform="translate(16 34) scale(.76)">' + t.talk({ on: 0, now: ['1@questions'] }, { on: 0, now: ['3@zoe', '6@she'] }).split('<g class="part ').filter(function (q) { return !/>(Zoe|Interviewer)</.test(q); }).join('<g class="part ') + '</g>', { on: 0, cls: 'keep' }) + t.tag('Interviewer', 208, 500, { on: 0, now: ['1@questions'] }) + t.tag('Zoe', 384, 500, { on: 0, now: ['3@zoe', '6@she'] });
    s += u.duo(X, 112, W, '“Who made this decision?”', 'The interviewer', { on: 1, now: ['1@who'], wait: '@who' }, '#8DA3C4') + u.duo(X, 226, W, '“We did it like this.”', 'Nobody knows her part', { on: 2, now: ['2@weak'], wait: '@weak' }, RED) + w.no(X + W - 32, 256, { on: 2, wait: '@weak' });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="334" width="' + (W + 12) + '" height="150" rx="18"/><rect class="sheet" x="' + X + '" y="340" width="' + W + '" height="138" rx="16"/><path d="M' + (X + 13) + ',360 v98" stroke="#3E8E5F" stroke-width="5" stroke-linecap="round"/>' + text(X + 24, 380, '“I did. The model can only ask for a', B) + text(X + 24, 414, 'payment, because money moves.”', B), KP({ on: 3, now: ['3@did'], wait: '@did' })) + w.txt(X + 24, 454, 'The price: one more click', { on: 4, now: [], wait: '@price' }, { c: 'k' }) + w.ok(X + W - 32, 372, { on: 3, wait: '@did' });
    s += [['Why AI here?', 96, 250, 5, '@why'], ['What if it is wrong?', 362, 262, 5, '@wrong']].map(function (r) { return part('<rect class="hl" x="' + (r[1] - 6) + '" y="534" width="' + (r[2] + 12) + '" height="68" rx="18"/><rect class="sheet" x="' + r[1] + '" y="540" width="' + r[2] + '" height="56" rx="16"/>' + text(r[1] + r[2] / 2, 576, r[0], { a: 'middle', s: B.s }), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })); }).join('') + u.duo(X, 516, W, '“I did not measure this.”', 'An honest line is good too', { on: 6, now: ['6@honest'], wait: '@honest' }, '#CDB88E');
    return { s: s, dy: 2 };
  };

  S[11] = function () {
    k.dir = 'bill-helper';
    var s = '', base = 420, F = [['a11', '13', 13, v.KIND.hot, 190, 2, '@counts'], ['b11', '0', .7, 'mint', 300, 3, '@fillers'], ['c11x', '4', 4, 'slate', 490, 2, '@counts'], ['d11', '5', 5, 'mint', 600, 3, '@five']], CP = function (c) { return P(c[4], base - c[2] * 9); }, T3 = [['30 s', 'The first call', 110, 'sky', '@thirty'], ['2 min', 'The start', 190, 'mint', '@two'], ['5 min', '“Tell me more”', 290, 'violet', '@five']], TP = function (i) { return P(790 + [0, 118, 290][i] , 220); };
    s += head(245, 142, 'Fillers', { on: 2, wait: '@script' }) + head(545, 142, '“I”', { on: 2, wait: '@script' }) + part('<path d="M120,' + (base + 2) + ' H370 M420,' + (base + 2) + ' H670" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 2, wait: '@script' })) + v.scene(F.map(function (c) { return v.solid(c[0], c[2] < 1 ? '' : c[1], 92, c[2] * 18, c[3], { d: 56, fs: 34, r: c[2] < 1 ? 6 : 16 }); }).join('') + T3.map(function (r, i) { return v.solid('t11' + i, r[0], [88, 128, 196][i], 84, r[3], { d: 60, fs: 29, r: 22 }); }).join(''), { on: 0 }, 'c11', CAM);
    s += [[190, 'First try', 2], [300, 'Later', 3], [490, 'First try', 2], [600, 'Later', 3]].map(function (r) { return w.txt(r[0], base + 38, r[1], { on: r[2], wait: r[2] === 2 ? '@counts' : '@tries' }, { a: 'middle', c: 'k' }); }).join('') + head(300, base - 34, '0', { on: 3, wait: '@fillers' }) + head(980, 142, 'Three lengths', { on: 5, wait: '@three' });
    // first the story on paper, and then Zoe says it to her laptop, which records it
    var LX = 868, LY = 226, REC = { on: 1, off: 5, now: ['1@records', '3@listens'], wait: '@records' }, wave = N(25).map(function (i) { var q = 7 + 21 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .53)); return 'M' + (LX + 34 + i * 10) + ',' + (LY + 98 - q) + ' v' + 2 * q; }).join(' ');
    s += w.paper(96, 118, 530, 380, 'The story, on paper', '#8FAFE3', { on: 0, off: 2, now: ['1@story'] }) + ['The problem', 'What I built', 'My key decision', 'What broke', 'The number', 'The next step'].map(function (q, i) { return w.txt(124, 222 + i * 46, (i + 1) + '.  ' + q, { on: 0, off: 2 }); }).join('');
    s += w.who('Zoe', 772, 330, 1.7, { on: 1, off: 5, now: ['1@zoe', '3@she'], wait: '@zoe' }) + w.laptop(LX, LY, 308, REC, '<path d="' + wave + '" stroke="#5E86CF" stroke-width="4.500" stroke-linecap="round"/>' + text(LX + 28, LY + 160, 'story.m4a', { c: 'k' }));
    s += part(text(LX + 60, LY + 48, 'Recording', { s: B.s }) + '<circle cx="' + (LX + 38) + '" cy="' + (LY + 40) + '" r="9" fill="#D2553F"/>', KP({ on: 1, off: '3@listens', now: [], wait: '@records' })) + part(text(LX + 60, LY + 48, 'Zoe listens', { s: B.s }) + '<path d="M' + (LX + 31) + ',' + (LY + 30) + ' l16,10 l-16,10 Z" fill="#4C7A57"/>', KP({ on: 3, off: 5, now: [], wait: '@listens' }));
    s += u.duo(720, 496, 464, '“It was a very nice project.”', 'No fact in it: she cuts it', { on: 4, off: 5, now: ['4@sentence'], wait: '@cuts' }, '#C07F6E') + part('<path d="M744,532 H1100" stroke="#B24A31" stroke-width="3" stroke-linecap="round"/>', KP({ on: 4, off: 5, wait: '@fact' }));
    s += part(label(952, 520, 'The text can miss an “um”'), { on: 2, off: 3, now: ['2@miss'], wait: '@miss' });
    s += w.term(96, 492, 580, 132, 'Terminal', { on: 2, now: ['2@text'], wait: 0 }) + w.cmd(108, 562, 556, '$ uv run python \\', { on: 2, now: ['2@script'], wait: '@speech' }) + w.cmd(108, 598, 556, '    fillers.py story.m4a', { on: 2, now: ['2@script'], wait: '@speech' });
    s += T3.map(function (r, i) { return u.duo(720, 300 + i * 106, 464, r[1], ['Who are you, what did you build?', 'All six sentences', 'One part in detail'][i], { on: i === 1 ? 5 : 6, now: [i === 1 ? '5@two' : i ? '6@long' : '6@short'], wait: i === 1 ? '@two' : i ? '@long' : '@short' }, ['#8FAFE3', '#7FA487', '#BBA7DB'][i]); }).join('');
    return { s: s, dy: 2, go: each(7, function (n, mv) { F.forEach(function (c) { put(c[0], n >= c[5] ? CP(c) : off(CP(c))); if (n === c[5]) v.move(c[0], mv, v.drop(CP(c), Math.max(100, L(n, c[6]) - 200), 620, 90)); }); T3.forEach(function (r, i) { put('t11' + i, n >= 5 ? TP(i) : off(TP(i))); if (n === 5) v.move('t11' + i, mv, v.drop(TP(i), L(5, r[4]) - 100, 600, 90)); }); }) };
  };

  S[12] = function () {
    var s = '', D = [['Situation', 'sand', 2, '@situation', 'A customer can pay two times', 'After a time-out'], ['Task', 'sky', 3, '@task', '“I wrote the code that tries again.”', 'Her part of the work'], ['Action', 'violet', 4, '@action', '“I gave each payment its own key.”', 'A second try does not pay again'], ['Result', 'mint', 5, '@result', 'No double payment in 3 months', 'And how she knows it']], Y = function (i) { return 160 + i * 124; }, AT = function (i) { return P(268, Y(i)); };
    s += u.duo(500, 113, 684, '“Tell me a story from your job.”', 'The interviewer', { on: 1, off: 2, now: ['1@story'], wait: '@story' }, '#8DA3C4') + v.scene(D.map(function (r, i) { return v.solid('e12' + i, String(i + 1), 290, 92, 'slate', { d: 66, fs: 38, r: 26 }) + v.solid('d12' + i, '<span style="font-weight:800;font-size:44px">' + r[0][0] + '</span>' + r[0].slice(1), 290, 92, r[1], { d: 66, fs: 32, r: 26 }); }).join(''), { on: 0 }, 'c12', CAM) + D.map(function (r, i) { return u.duo(500, Y(i) - 47, 684, r[4], r[5], { on: r[2], now: [r[2] + r[3]], wait: L(r[2], r[3]) + 500 }, ['#CDB88E', '#8FAFE3', '#BBA7DB', '#7FA487'][i]); }).join('');
    return { s: s, dy: 2, go: each(7, function (n, mv) { D.forEach(function (r, i) { put('d12' + i, n >= r[2] ? AT(i) : off(AT(i))); put('e12' + i, n >= 1 && n < r[2] ? AT(i) : off(AT(i))); if (n === 1) v.move('e12' + i, mv, v.drop(AT(i), L(1, '@four') - 300 + i * 160, 560, 90)); if (n === r[2] && mv) { var a = Math.max(80, L(n, r[3]) - 100), way = b.hid([[0, AT(i)], [a, AT(i), v.IO], [a + 260, Object.assign({}, AT(i), { z: 60 }), v.IO], [a + 740, AT(i)]]); v.move('e12' + i, true, way); v.tint('e12' + i, 'd12' + i, way, a, 280); } if (n === 6) up(mv, 'd12' + i, AT(i), L(6, '@letters') + i * 180, 70); }); }) };
  };

  // step 13: the names go out, the pattern stays
  S[13] = function () {
    var s = '', D = [['PayHub', 'A system', '@name'], ['4.2 million', 'A real number', '@number'], ['March 2025', 'An incident', '@date']], AT = function (i) { return P(250 + i * 260, 250); }, KP3 = P(980, 250);
    s += w.txt(96, 142, '“Our service PayHub had 4.2 million payments a day. After March 2025 …”', { on: 1, off: '4@now', wait: '@first' }, B) + w.txt(96, 142, '“A payment service at large scale. After a time-out, a customer can pay twice.”', { on: 4, now: [], wait: L(4, '@now') + 250 }, B);
    s += v.scene(D.map(function (r, i) { return v.solid('n13' + i, r[0], 230, 96, 'sand', { d: 66, fs: 30, r: 24, sub: r[1] }) + v.solid('x13' + i, r[0], 230, 96, v.KIND.hot, { d: 66, fs: 30, r: 24, sub: r[1] }); }).join('') + v.solid('k13', 'A key for each payment', 330, 96, 'mint', { d: 66, fs: 28, r: 24, sub: 'The pattern' }), { on: 0 }, 'c13', CAM);
    s += w.term(96, 350, 700, 180, 'confidential_check.py', { on: 3, now: ['3@script'], wait: '@script' }) + ['line 1: a name that looks internal', 'line 1: a real-looking volume', 'line 1: a dated event'].map(function (q, i) { return w.cmd(108, 420 + i * 40, 676, q, { on: 3, now: ['3@marks'], wait: L(3, '@marks') + i * 260 }); }).join('');
    s += u.duo(830, 350, 354, 'They belong to the company', 'So she does not tell them', { on: 2, now: ['2@company'], wait: '@belong' }, RED) + u.duo(830, 466, 354, 'The pattern', 'This is what they ask for', { on: 5, now: ['5@pattern'], wait: '@pattern' }, '#7FA487') + part(label(640, 594, '“My own project does the same, and I can show you the code.”'), { on: 6, now: ['6@bridge'], wait: '@bridge' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { D.forEach(function (r, i) { var p = AT(i), o = P(p.x, 420, { rz: (i - 1) * 14, z: -80 }); put('n13' + i, n === 1 ? p : off(p)); put('x13' + i, n === 2 || n === 3 ? p : off(p)); if (n === 1) v.move('n13' + i, mv, v.drop(p, L(1, r[2]) - 100, 600, 80)); if (n === 2 && mv) { var a = L(2, '@belong') + i * 220, way = [[0, p], [a, p, v.IO], [a + 260, Object.assign({}, p, { z: 60 }), v.IO], [a + 760, p]]; v.move('n13' + i, true, way); v.tint('n13' + i, 'x13' + i, way, a, 280); } if (n === 4) v.move('x13' + i, mv, [[0, p], [L(4, '@now') + i * 140, p, v.IN], [L(4, '@now') + i * 140 + 700, off(Object.assign({}, o, { y: 200, s: .5 }))]]); }); put('k13', n >= 5 ? KP3 : off(KP3)); if (n === 5) v.move('k13', mv, v.slide(KP3, L(5, '@key') - 100, 700, 220)); }) };
  };

  S[14] = function () {
    return { s: u.when([
      ['Can you open a file?', 'Of your own project', 'Yes', 'Keep the sentence', 'Write the file name next to it', 2, '@open', 2, '@keep', '@write', GREEN],
      ['Do you only remember it?', 'A number in your head', 'Yes', 'Measure it again', 'Or say: a rough number', 3, '@remember', 3, '@measure', '@rough', NAVY],
      ['Is it from your company?', 'A name, a number', 'Yes', 'Tell the pattern', 'And not the name', 4, '@company', 4, '@tell', '@pattern', NAVY]
    ]) + u.duo(146, 506, 1038, '“My helper passes 91% of the tests.”', 'One sentence of your story', { on: 1, off: 5, now: ['1@sentence'], wait: '@story' }, '#8DA3C4') + u.duo(146, 506, 1038, 'No fact and no reason?', 'Take the sentence out', { on: 5, now: ['5@fact'], wait: '@fact' }, RED, 0, { on: 5, wait: '@take' }), dy: 4 };
  };

  S[15] = function () {
    return { s: u.dos([
      ['Start with the people', 'They have the problem', 1, '@people', '@problem'],
      ['Say the size of your test', 'With each number', 2, '@size', '@each'],
      ['Tell one failure', 'And the test that guards it', 3, '@failure', '@guards'],
      ['Say “I” for your part', 'And name the part of others', 4, '@part', '@others']], [
      ['Start with a list of tools', 'It gives no reason', 5, '@list', '@tools'],
      ['Hide what still fails', 'Say it before they ask', 6, '@hide', '@fails'],
      ['Learn the text by heart', 'Learn the order and the proofs', 7, '@heart', '@order']]), dy: 4 };
  };

  S[16] = function () {
    var s = '', TY = 420, V = [124, 520, 860], D = [['Problem', 'mint', 2], ['Built', 'sky', 2], ['Decision', 'sky', 2], ['Failure', 'violet', 2], ['Numbers', 'sand', 2], ['Next step', 'mint', 2]], F = ['', 'Code', 'Record', 'Log, test', 'Test run', 'Failed tasks'], X = function (i) { return 176 + i * 186; }, AT = function (i) { return P(X(i), 196); }, PR = function (i) { return P(X(i), 288); };
    s += v.scene(D.map(function (r, i) { return v.solid('d16' + i, r[0], 158, 96, r[1], { d: 66, fs: 27, r: 22 }) + (F[i] ? v.solid('p16' + i, F[i], 150, 44, 'slate', { d: 56, fs: 22, r: 13 }) : ''); }).join(''), { on: 0 }, 'c16', CAM) + part(label(640, 368, 'A hard question? Open the file'), { on: 4, now: ['4@question'], wait: '@hard' });
    s += part(k.paper(96, TY - 12, 1088, 218, 'Your turn: six sentences', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Sentence', 'I did. A person approves.', 'Yours', 5, 6, '@write'], ['File', 'docs/adr/0001-workflow-…', '?', 5, 7, '@file'], ['Can you open it?', 'Yes', '?', 5, 7, '@none']].forEach(function (r, i) { s += w.txt(V[i], TY + 92, r[0], { on: r[3], wait: L(5, '@turn') + i * 160 }, { c: 'k' }) + w.txt(V[i], TY + 136, r[1], { on: r[3], wait: L(5, '@turn') + 300 + i * 160 }) + w.txt(V[i], TY + 180, r[2], { on: r[4], wait: r[5] }, i ? { c: 'badt', s: w.bold } : B); });
    return { s: s, dy: 4, go: each(8, function (n, mv) { D.forEach(function (r, i) { put('d16' + i, AT(i)); if (n === 1) v.move('d16' + i, mv, v.drop(AT(i), 100 + i * 150, 600, 90)); if (n === 2) up(mv, 'd16' + i, AT(i), L(2, i ? '@built' : '@problem') + Math.max(0, i - 1) * 150, 60); if (F[i]) { put('p16' + i, n >= 3 ? PR(i) : off(PR(i))); if (n === 3) v.move('p16' + i, mv, v.slide(PR(i), L(3, '@proof') + (i - 1) * 170, 560, 140)); if (n === 4) up(mv, 'p16' + i, PR(i), L(4, '@open') + i * 110, 50); } }); }) };
  };
})();
