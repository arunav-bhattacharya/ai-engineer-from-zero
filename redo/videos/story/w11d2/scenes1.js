/* Steps 2 to 5, 7, 8 and 9: what a weight costs, the T-shirts (one time), what stands for what, four weights by hand, what you lose, the speed, the label */
(function () {
  var k = KIT, S = k.S, Z = k.qz, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#CDB88E'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#F0808A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes, kw: kw, st: st };
  // a row with a name, a bar and a value
  var bar = function (x, y, W, name, val, f, c, op, nw) { nw = nw || 190; return part(text(x, y + 26, name) + '<rect x="' + (x + nw) + '" y="' + y + '" width="' + (W - nw) + '" height="38" rx="10" fill="#EDF1F8"/><rect class="hl" x="' + (x + nw - 5) + '" y="' + (y - 5) + '" width="' + (W - nw + 10) + '" height="48" rx="13"/><rect x="' + (x + nw) + '" y="' + y + '" width="' + (W - nw) * f + '" height="38" rx="10" fill="' + c + '"/>' + text(x + W + 18, y + 27, val, B), KP(op)); };
  t.bar = bar;

  S[2] = function () {
    var s = '', X = 330;
    s += w.who('Jack', 190, 330, 1.8, { on: 0, now: ['1@jack', '1@he'] });
    s += w.paper(X, 112, 854, 150, 'The model: 8 billion weights', '#84749B', { on: 1, now: ['2@model', '2@weights'], wait: '@builds' }) + ['0.0213', '-0.31', '0.12', '0.05', '0.27', '...'].map(function (q, i) { return part(k.mono(X + 26 + i * 138, 232, q), KP({ on: 2, wait: L(2, '@model') + i * 200 })); }).join('');
    s += k.duo(X, 288, 415, 'One weight', '16 bits = 2 bytes', { on: 3, now: ['3@weight', '3@bytes'], wait: '@normal' }, '#8DA3C4') + k.duo(X + 439, 288, 415, 'One weight', 'about 4 bits', { on: 5, now: ['5@four'], wait: '@four' }, '#7FA487');
    s += bar(X, 414, 710, '8 billion × 2', '16 GB', 1, '#8DA3C4', { on: 4, now: ['4@sixteen'], wait: '@make' }) + bar(X, 476, 710, 'With 4 bits', '5 GB', 5 / 16, '#7FA487', { on: 5, now: ['5@five'], wait: '@five' });
    s += w.txt(X, 584, '4 bits: only 16 different values', { on: 6, now: ['6@sixteen'], wait: '@sixteen' }, B) + part([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(function (i) { return '<rect x="' + (X + 410 + i * 27) + '" y="562" width="21" height="30" rx="6" fill="' + BLUE[0] + '" stroke="' + BLUE[1] + '" stroke-width="1.4"/>'; }).join(''), KP({ on: 6, wait: '@values' }));
    return { s: s, dy: 2 };
  };

  // step 3: the list of Jack, the shop, the chart
  S[3] = function () {
    Z.H = { x: 1010, y: 280, f: 1 }; var s = '', Y = 412, W = 460, SZ = [5, 3, 4];
    s += w.who('Jack', 190, 296, 1.7, { on: 0, now: ['1@jack', '2@jack'] }) + w.txt(296, 180, 'Player 1, around the chest:', { on: 1, wait: '@player' }) + part('<rect class="hl" x="290" y="196" width="190" height="62" rx="14"/><rect x="296" y="202" width="178" height="50" rx="10" fill="' + BLUE[0] + '" stroke="' + BLUE[1] + '" stroke-width="1.4"/>' + text(385, 235, '101.4 cm', { a: 'middle', s: 'font-weight:650' }), KP({ on: 1, now: ['1@measures', '2@number', '4@measure'], wait: '@measures' })) + part('<path d="M290,227 H480" stroke="' + CLAY + '" stroke-width="3"/>', KP({ on: 4, wait: '@lost' }));
    s += w.paper(96, Y, W, 172, 'The list of Jack', '#93AB90', { on: 2, now: ['2@writes', '2@size'], wait: '@shop' }) + part(text(122, Y + 104, 'Player', { c: 'k' }) + text(122, Y + 148, 'Size', { c: 'k' }) + [0, 1, 2].map(function (i) { return text(280 + i * 110, Y + 104, i + 1, { a: 'middle' }); }).join(''), KP({ on: 2, wait: '@writes' })) + SZ.map(function (q, i) { return part(text(280 + i * 110, Y + 148, q, { a: 'middle', s: 'font-weight:650' }), KP({ on: 2, wait: L(2, '@size') + i * 220 })); }).join('');
    s += Z.shop({ on: 1, now: ['3@shop'], wait: '@shirts' }, 1);
    // the player with the tape around the chest, and later the shirt that is a little loose
    s += part(k.draw('Figure', 690, 376, 2.2, { who: 'cu15' }), { on: 1, off: 4, now: ['1@player', '1@measures'], wait: '@player' }) + part('<path d="M668,244 q22,11 44,0" fill="none" stroke="#2F6FD6" stroke-width="6" stroke-linecap="round"/>', KP({ on: 1, off: 4, wait: '@measures' }));
    s += part(k.draw('TeeShirt', 690, 240, 1, { c: 'teal', no: '5', s: 1.6 }), { on: 4, now: ['4@shirt'], wait: 0 }) + part(k.label(690, 366, 'A little loose'), { on: 4, now: ['4@loose'], wait: '@loose' });
    s += w.paper(620, Y, 564, 172, 'The size chart of the shop', '#A06353', { on: 3, now: ['3@chart'], wait: '@chart' }) + part(text(646, Y + 104, 'Size', { c: 'k' }) + text(646, Y + 148, 'cm', { c: 'k' }) + [1, 2, 3, 4, 5].map(function (i) { return text(710 + i * 88, Y + 104, i, { a: 'middle' }); }).join(''), KP({ on: 3, wait: '@chart' })) + part([86, 91, 96, 100, 104].map(function (q, i) { return text(798 + i * 88, Y + 148, q, { a: 'middle', s: 'font-weight:650' }); }).join(''), KP({ on: 3, wait: '@centimeters' }));
    s += w.txt(96, 620, 'Size 5 is made for 104 cm: a little loose. The 101.4 is gone.', { on: 4, now: ['4@loose', '4@lost'], wait: '@loose' }, B) + part(k.small(1184, 620, 'Example numbers', 'end'), KP({ on: 1, wait: '@measures' }));
    return { s: s };
  };

  S[4] = function () {
    var s = '', Q = [['The exact measure', '101.4 cm', 'The weight', '0.12', 1, '@measure', '@weight', []], ['The size', 'Size 5', 'A small whole number', '3', 1, '@size', '@small', ['3@steps']], ['The size chart', 'Size 5 means 104 cm', 'The scale', 'One step means 0.044', 2, '@chart', '@scale', ['3@steps']]];
    Q.forEach(function (q, i) { var y = 112 + i * 112; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duo(726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]].concat(q[7]), wait: q[6] }, '#8DA3C4'); });
    s += w.txt(150, 482, 'Quantization: exact numbers become a few fixed steps', { on: 3, now: ['3@quantization'], wait: '@quantization' }, B);
    s += w.block(150, 520, 490, 72, 'A shirt: one small error', SAND[0], SAND[1], { on: 4, now: ['4@shirt'], wait: '@shirt' }) + w.block(656, 520, 490, 72, 'A model: billions. Test it', BAD[0], BAD[1], { on: 4, now: ['4@model', '4@test'], wait: '@model' });
    return { s: s, dy: 2 };
  };

  // step 5: four weights by hand
  S[5] = function () {
    var s = '', X = 96, W = 1088, C = [440, 660, 880, 1100], V = ['0.12', '-0.31', '0.05', '0.27'], Q = ['3', '-7', '1', '6'], R = ['0.13', '-0.31', '0.04', '0.27'], cell = function (x, y, q, c, op) { return part('<rect class="hl" x="' + (x - 86) + '" y="' + (y - 40) + '" width="172" height="64" rx="14"/><rect x="' + (x - 80) + '" y="' + (y - 34) + '" width="160" height="52" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.4"/>' + text(x, y, q, { a: 'middle', s: 'font-weight:650' }), KP(op)); };
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="98" rx="12"/>', KP({ on: 1, wait: 0 })) + w.txt(X + 22, 169, 'Weight', { on: 1, wait: '@weights' }, B) + V.map(function (q, i) { return cell(C[i] - 30, 169, q, BLUE, { on: 1, now: i === 1 ? ['1@largest', '2@divide'] : i === 0 ? ['5@weight'] : [], wait: L(1, '@four') + i * 180 }); }).join('');
    s += w.paper(X, 236, W, 116, 'The step', '#A06353', { on: 2, now: ['2@step', '4@scale'], wait: '@numbers' }) + w.txt(X + 26, 332, '0.31 / 7 = 0.044', { on: 2, wait: '@divide' }, B) + w.txt(X + 340, 332, 'the small numbers go from -7 to 7', { on: 2, wait: '@minus' });
    s += part('<rect class="sheet" x="' + X + '" y="378" width="' + W + '" height="98" rx="12"/>', KP({ on: 3, wait: 0 })) + w.txt(X + 22, 424, 'In the file', { on: 3, now: ['4@file'], wait: '@divide' }, B) + part(k.small(X + 22, 456, 'weight / 0.044'), KP({ on: 3, wait: '@divide' })) + Q.map(function (q, i) { return cell(C[i] - 30, 435, q, SAND, { on: 3, now: [['3@three', '3@minus', '3@one', '3@six'][i], '4@numbers'], wait: ['@three', '@minus', '@one', '@six'][i] }); }).join('');
    s += part('<rect class="sheet" x="' + X + '" y="502" width="' + W + '" height="98" rx="12"/>', KP({ on: 5, wait: 0 })) + w.txt(X + 22, 548, 'Comes back', { on: 5, wait: '@back' }, B) + part(k.small(X + 22, 580, 'number × 0.044'), KP({ on: 5, wait: '@multiplies' })) + R.map(function (q, i) { return cell(C[i] - 30, 559, q, i === 1 ? OK : i === 3 ? OK : BAD, { on: 5, now: i === 0 ? ['5@three'] : [], wait: i ? L(5, '@three') + 300 + i * 160 : '@three' }); }).join('');
    return { s: s, dy: 2 };
  };

  // step 7: our speech test, and the study
  S[7] = function () {
    var s = '', X = 96, W = 1088, R = 652;
    s += w.win(X, 112, W, 224, 'One speech model, 20 recordings', 'chat', { on: 1, now: ['1@twenty'], wait: '@recordings' }) + k.duo(X + 24, 180, 508, '32 bits', '7 of 284 words wrong', { on: 1, now: ['2@thirty'], wait: '@forms' }, '#8DA3C4', 0, { on: 2, wait: '@bits' }) + k.duo(X + 556, 180, 508, '8 bits', '7 of 284 words wrong', { on: 1, now: ['2@eight'], wait: L(1, '@forms') + 250 }, '#7FA487', 0, { on: 2, wait: '@eight' }) + w.txt(640, 312, 'The same text in 20 of 20', { on: 2, now: ['2@same'], wait: '@same' }, { a: 'middle', s: w.G.s });
    s += w.paper(X, 362, W, 164, 'A large study: language models', '#84749B', { on: 3, now: ['3@study'], wait: '@study' }) + w.row(X, 464, 620, '8 bits', 'lost 0 to 3 percent', { on: 3, now: ['3@eight'], wait: '@eight' }) + w.row(X, 510, 620, '4 bits', 'close to 8 bits', { on: 4, now: ['4@four', '4@close'], wait: '@close' }) + w.block(776, 440, 384, 66, 'A good start: 4 bits', OK[0], OK[1], { on: 4, now: ['4@start'], wait: '@start' });
    s += w.block(X, 552, W, 60, 'Not sure for your job? Test with 20 of your own questions', SAND[0], SAND[1], { on: 5, now: ['5@test', '5@questions'], wait: '@job' });
    return { s: s, dy: 0 };
  };

  // step 8: the speed
  S[8] = function () {
    var s = '', X = 96, W = 1088, fl = function (y, n, name, c, op) { var q = ''; for (var i = 0; i < n; i++) q += '<rect x="' + (516 + i * 30) + '" y="' + y + '" width="22" height="30" rx="6" fill="' + c + '"/>'; return part(text(516, y - 12, name) + q, KP(op)); };
    s += w.block(X, 112, 320, 200, 'The memory', BLUE[0], BLUE[1], { on: 1, now: ['1@file', '2@memory'], wait: '@small' }) + w.block(904, 112, 280, 200, 'The chip', VIO[0], VIO[1], { on: 1, now: ['1@faster', '2@chip', '2@token'], wait: '@faster' });
    s += fl(160, 11, '16 bits: many bytes', CLAY, { on: 2, now: [], wait: '@reads' }) + fl(264, 4, '4 bits: few bytes', '#7FA487', { on: 3, now: [], wait: '@fewer' }) + w.ar('M430,212 H882', [894, 212], { on: 2, wait: '@reads' });
    s += w.paper(X, 344, W, 250, 'Tokens per second, one 8B model', '#8DA3C4', { on: 4, now: ['4@test'], wait: '@test' }) + bar(X + 26, 420, 860, '16 bits', '29', 29 / 72, CLAY, { on: 4, now: ['4@twenty'], wait: '@sixteen' }) + bar(X + 26, 476, 860, '8 bits', '51', 51 / 72, '#8DA3C4', { on: 4, now: [], wait: L(4, '@sixteen') - 700 }) + bar(X + 26, 532, 860, 'about 4', '72', 1, '#7FA487', { on: 4, now: ['4@seventy'], wait: '@four' });
    s += part(k.small(1160, 390, 'llama.cpp table', 'end'), KP({ on: 4, wait: '@test' }));
    return { s: s, dy: 2 };
  };

  // step 9: the label of a real model
  S[9] = function () {
    var s = '', X = 96, W = 640, R = 760, RW = 424;
    s += w.term(X, 112, W, 292, 'Terminal', { on: 1, now: ['1@ollama'], wait: '@ollama' }) + w.cmd(X + 14, 194, W - 28, '$ ollama show qwen3.5:4b', { on: 2, now: ['2@show'], wait: '@ollama' }) + w.cmd(X + 14, 240, W - 28, '  parameters      ' + yes('4.5B'), { on: 2, now: ['2@weights', '3@weights'], wait: '@number' }) + w.cmd(X + 14, 282, W - 28, '  quantization    ' + yes('nvfp4'), { on: 2, now: ['2@form', '3@form'], wait: '@form' }) + w.cmd(X + 14, 324, W - 28, '$ ollama list', { on: 5, now: [], wait: 0 }) + w.cmd(X + 14, 366, W - 28, '  qwen3.5:4b      ' + yes('4.0 GB'), { on: 5, now: ['5@file', '6@file'], wait: '@file' });
    s += k.duo(R, 112, RW, 'Ollama', 'It runs models on your computer', { on: 1, now: ['1@program'], wait: '@program' }, '#8DA3C4') + k.duo(R, 216, RW, '4.5B', '4.5 billion weights', { on: 3, now: ['3@weights'], wait: '@billion' }, '#84749B') + k.duo(R, 320, RW, 'fp4', '4 bits for each weight', { on: 3, now: ['3@bits'], wait: '@four' }, '#7FA487');
    s += w.block(X, 440, 532, 72, '4.5 × 4 / 8 = 2.3 GB', BLUE[0], BLUE[1], { on: 4, now: ['4@multiply', '4@gigabytes', '6@calculate'], wait: '@multiply' }) + w.block(652, 440, 532, 72, 'The real file: 4.0 GB', SAND[0], SAND[1], { on: 5, now: ['5@real', '6@size'], wait: '@real' });
    s += w.txt(X, 566, 'Why? The list of words and the part for pictures stay in 16 bits: about 1.9 GB', { on: 5, now: ['5@words'], wait: '@parts' });
    return { s: s, dy: 2 };
  };
})();
