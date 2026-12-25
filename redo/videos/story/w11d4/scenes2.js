/* Steps 9 to 15: before and after, two kinds of lens, the rank, the memory again, only its own model, the merge and the limit, the prompt first. */
(function () {
  var S = KIT.S, k = KIT, t = k.l4, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, TEAL = t.TEAL, bold = t.bold, N = k.CAST.Nina, ln = t.ln;
  // the real run: which of the 48 messages got a wrong label with the adapter
  var WRONG = {}; [1, 5, 7, 20, 25, 26, 30, 35].forEach(function (i) { WRONG[i] = 1; });
  var BAD = Array.from({ length: 48 }, function (_, i) { return WRONG[i] ? 1 : 0; }), q = function (o) { return Object.assign({ cls: 'draw keep' }, o); };

  S[9] = function () {
    var s = '', C = k.chatPlace({ name: 'Nina', app: "The model on Nina's computer", x: 236, y: 118, w: 460, h: 500, nx: 146, ny: 460 });
    s += C.who({ on: 0, now: [], wait: 0 }) + C.win({ on: 0, wait: 0 }) + part(text(256, 204, 'Prompt: Label this bill-pay message.', { c: 'k' }), KP({ on: 0 }));
    s += C.q(222, ['The rent bill has an extra', "fee I don't understand."], { on: 1, now: ['1@message'], wait: '@message' });
    s += t.note(256, 330, 'With the adapter', { on: 1, wait: '@adapter' }) + C.a(342, ['late_fee'], { on: 2, now: ['2@label'], wait: '@answers' });
    s += t.note(256, 418, 'Without the adapter', { on: 6, wait: '@away' }) + C.a(430, ['Here are a few ways to label', 'this message, depending on', 'the context (e.g., a customer …'], { on: 6, now: ['6@writes'], wait: '@writes' });
    s += t.card(730, 118, 450, 104, { on: 1, now: ['1@model', '7@weights'], wait: 0 }) + part(t.tr(806, 170, .6, k.net()), KP({ on: 1, wait: 0 })) + t.adapter(898, 170, .92, { on: 1, off: '6@away', now: ['1@adapter'], wait: '@adapter' });
    s += t.line(954, 178, 'Model + adapter', { on: 1, off: '6@away', wait: '@adapter' }, bold) + t.line(884, 178, 'The model alone', { on: 6, off: '7@weights', wait: '@away+450' }, bold) + part(t.lock(892, 168, 1.15) + text(916, 178, 'Weights: no change', B), KP({ on: 7, wait: '@weights+450' }));
    s += t.card(730, 240, 450, 172, { on: 3, now: ['3@test'], wait: '@test' }) + t.line(754, 278, 'Right labels: 40 of 48', { on: 3, wait: '@forty' }, bold) + part(t.squares(754, 294, BAD, 26), KP({ on: 3, wait: '@forty' })) + t.note(754, 398, 'Real run, the same 48 messages', { on: 3, wait: '@forty' });
    s += t.card(730, 430, 450, 148, { on: 4, now: ['4@mistakes'], wait: '@mistakes' }, RED) + t.line(754, 466, 'All 8 mistakes: “Stop paying … on', { on: 4, wait: '@kind' }) + t.line(754, 496, 'its own each month.”', { on: 4, wait: '@kind' });
    s += part(text(754, 530, 'Right:', { c: 'k' }) + k.mono(850, 530, 'autopay'), KP({ on: 4, wait: '@stop' })) + part(text(754, 561, 'Reply:', { c: 'k' }) + k.mono(850, 561, 'cancel_payment'), KP({ on: 4, wait: '@stop+300' }));
    s += t.tag(730, 614, 'Add more examples of this kind', { on: 5, now: ['5@examples'], wait: '@more' });
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = [440, 822], Y = [112, 384], z = 2.05, a = [180, 486], o = [322, 500];
    var panel = function (i, j, title, bx, by, lens, n, w, now, o) { var x = X[i], y = Y[j], c = ['#3A4F7E', '#A06353', '#72824E']; return t.line(x, y + 26, title, { on: n, wait: w }, bold) + part('<rect class="hl" x="' + (x - 7) + '" y="' + (y + 35) + '" width="240" height="194" rx="14"/>' + t.letters(x, y + 42, 226, 180, bx, by, .74), KP({ on: n, now: now, wait: w })) + lens.map(function (m, e) { return part(t.lens(x + 268 + e * 44 - (lens.length > 2 ? 10 : 0), y + 112, .72, c[m]), KP({ on: n, wait: w })); }).join(''); };
    s += part(k.halo(a[0], a[1], 78, 38) + draw('EyeSeat', a[0], a[1], z, { who: N, frame: 1 }), KP({ on: 0, off: '2@lens', now: [] })) + part(k.halo(a[0], a[1], 78, 38) + draw('EyeSeat', a[0], a[1], z, { who: N, frame: 2 }), KP({ on: 2, now: ['3@nina'], wait: '@lens' }));
    s += part(k.halo(o[0], o[1], 48, 23) + draw('Optician', o[0], o[1], z, { flip: 1, lens: 1 }), KP({ on: 0, now: ['4@optician'] }));
    s += part(label(170, 590, 'Nina'), { on: 1, now: ['3@nina'], wait: 0 }) + part(label(322, 590, 'Optician'), { on: 1, now: ['4@optician'], wait: 0 });
    s += panel(0, 0, 'No lens', 6, 6, [], 1, 0, ['1@enough']) + panel(1, 0, 'First kind: against the blur', 3.8, 0, [0], 2, '@first', ['2@better', '3@lines']);
    s += part(label(0, 330, 'Not sharp', [X[1] + 197, 296], { right: X[1] + 366, from: [X[1] + 238, 314] }), { on: 3, now: ['3@lines'], wait: '@lines' });
    s += panel(0, 1, 'Second kind: one direction', 0, 0, [0, 1], 4, '@second', ['4@clear']) + t.mark(X[0] + 290, Y[1] + 190, 'ok', { on: 4, wait: '@clear' });
    s += panel(1, 1, 'Third kind: no better', 0, 0, [0, 1, 2], 5, '@third', ['5@third']);
    s += t.note(440, 634, 'A drawing, not a real eye test', { on: 1, wait: 0 });
    return { s: s };
  };

  S[11] = function () {
    var x = 85, y = 118, w = 1095, bx = 500, F = 400 / .047446, s = '', py = [214, 296, 378, 460];
    // before the table: the kinds of lens and the word rank
    s += part('<ellipse class="halo" cx="256" cy="270" rx="150" ry="70"/>' + t.lens(196, 278, 1.3, '#3A4F7E') + t.lens(316, 278, 1.3, '#A06353'), KP({ on: 1, off: '3@column', now: ['1@kinds'], wait: 0 })) + part(label(256, 372, 'Two kinds of lens'), { on: 1, off: '3@column', now: ['1@kinds'], wait: 0 });
    s += part(arrow('M420,270 H530', [544, 270], NAVY), q({ on: 1, off: '3@column', wait: '@called' })) + part('<ellipse class="halo" cx="640" cy="270" rx="80" ry="66"/><rect x="584" y="228" width="112" height="84" rx="12" fill="#E4F0EF" stroke="' + TEAL + '" stroke-width="2.6"/>' + ln('M602,248 V292', TEAL, 7) + ln('M615,248 H634', TEAL, 7) + ln('M650,248 V292', TEAL, 7) + ln('M663,248 H682', TEAL, 7), KP({ on: 1, off: '3@column', now: ['1@rank'], wait: '@called' })) + part(label(640, 372, 'Rank 2'), { on: 1, off: '3@column', now: ['1@rank'], wait: '@rank' });
    s += part('<text x="740" y="262" style="font-size:30px;font-weight:650">Low-Rank Adaptation</text>', KP({ on: 2, off: '3@column', wait: '@low' })) + t.line(740, 300, 'A few kinds of change', { on: 2, off: '3@column', wait: '@few' });
    // the table with the real loss
    s += part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="396" rx="12"/><path class="rule" d="M' + x + ',172 H' + (x + w) + '"/>' + text(115, 154, 'Rank', B) + text(236, 154, 'Pairs', B), KP({ on: 3, wait: '@column' })) + t.line(bx, 154, 'Loss at the end', { on: 4, wait: '@test' }, bold) + t.line(1150, 154, 'Numbers', { on: 4, wait: '@test' }, bold, 'end');
    var pairs = function (n, Y) { var i, g = ''; for (i = 0; i < n; i++) g += ln('M' + (242 + i * 58) + ',' + (Y - 18) + ' v36', TEAL, 6) + ln('M' + (254 + i * 58) + ',' + (Y - 18) + ' h30', TEAL, 6); return g; };
    var rows = [[1, .022938, '512', 3, '@one', 5, '@stops', ['3@one', '5@one']], [2, 0, '1,024', 3, '@two', 6, '@down', ['3@two', '6@two']], [4, 0, '2,048', 7, '@four', 7, '@down', ['7@four', '8@rank']]];
    s += part(text(115, py[0] + 8, 'Start') + '<rect x="' + bx + '" y="' + (py[0] - 20) + '" width="400" height="40" rx="4" fill="#C3CAD8"/>' + text(bx + 414, py[0] + 8, '0.047'), KP({ on: 4, wait: '@task' }));
    rows.forEach(function (r, i) {
      var Y = py[i + 1]; s += part('<rect class="hl" x="97" y="' + (Y - 34) + '" width="1071" height="68" rx="9"/>' + text(115, Y + 8, String(r[0]), B) + pairs(r[0], Y), KP({ on: r[3], now: r[7], wait: r[4] }));
      s += part((r[1] ? '<rect x="' + bx + '" y="' + (Y - 20) + '" width="' + r[1] * F + '" height="40" rx="4" fill="#C07F6E"/>' : ln('M' + bx + ',' + (Y - 20) + ' v40', GREEN, 4)) + text(bx + r[1] * F + 14, Y + 8, r[1].toFixed(3), B), KP({ on: r[5], wait: r[6] })) + part(text(1150, Y + 8, r[2], { a: 'end' }), KP({ on: r[5], wait: i === 2 ? '@twice' : r[6] }));
    });
    s += t.note(85, 546, 'Real run of our small test: 400 steps, a task that needs two kinds of change', { on: 4, wait: '@test' });
    s += t.tag(85, 604, 'More rank than the task needs: no better', { on: 8, now: ['8@higher'], wait: '@higher' });
    return { s: s };
  };

  S[12] = function () {
    var Y = [136, 232, 328, 424], H = 52, s = '', nm = function (i, n, o) { return t.line(284, Y[i] + 34, n, o, bold, 'end'); }, hl = function (i, w) { return '<rect class="hl" x="293" y="' + (Y[i] - 7) + '" width="' + (w + 14) + '" height="' + (H + 14) + '" rx="8"/>'; }, X = t.X0, P = t.PX;
    s += nm(0, 'Full training', { on: 0 }) + part(hl(0, 32 * P) + t.mem(Y[0], H, [[8, '#8DA3C4'], [8, '#C3B6D3'], [16, '#A394B8']]) + text(X + 4 * P, Y[0] + 34, 'Weights', { a: 'middle' }) + text(X + 12 * P, Y[0] + 34, 'Next moves', { a: 'middle' }) + text(X + 21 * P, Y[0] + 34, 'Notes', { a: 'middle' }), KP({ on: 0, now: ['1@memory'] })) + part(text(X + 32 * P - 14, Y[0] + 34, '32 GB', { a: 'end', s: bold }), KP({ on: 0 }));
    s += t.limit(118, 500, { on: 0 }) + part(label(X + 26.8 * P, 524, 'Her computer: 27 GB'), { on: 0, now: ['1@computer'] });
    s += nm(1, 'LoRA', { on: 2, wait: '@frozen' }) + part(hl(1, 4.288 * P) + t.mem(Y[1], H, [[4, '#8DA3C4']]), KP({ on: 2, now: ['2@frozen', '4@four'], wait: '@frozen' })) + t.line(560, Y[1] + 20, '2 bytes for each frozen weight, no notes', { on: 2, wait: '@two' });
    s += part('<rect x="' + (X + 4 * P) + '" y="' + Y[1] + '" width="' + .288 * P + '" height="' + H + '" fill="' + TEAL + '"/>', KP({ on: 3, wait: '@adapter' })) + part(text(560, Y[1] + 50, 'Adapter: 0.9% of the numbers'), KP({ on: 3, wait: '@adapter' })) + t.line(X + 4.288 * P + 14, Y[1] + 34, '4.3 GB', { on: 4, wait: '@four' }, bold);
    s += nm(2, 'QLoRA', { on: 5, wait: '@qlora' }) + part(hl(2, 1.488 * P) + t.mem(Y[2], H, [[1.2, '#8DA3C4'], [.288, TEAL]]), KP({ on: 5, now: ['5@qlora'], wait: '@stores' })) + t.line(X + 1.488 * P + 14, Y[2] + 34, '1.5 GB', { on: 5, wait: '@one' }, bold) + t.line(560, Y[2] + 34, '4 bits for each frozen weight', { on: 5, wait: '@shorter' });
    s += nm(3, 'Our real run', { on: 6, wait: '@results' }) + part(hl(3, 14.72 * P) + t.mem(Y[3], H, [[14.72, '#C7CDD9']]) + text(X + 14, Y[3] + 34, 'QLoRA + results inside the layers'), KP({ on: 6, now: ['6@real', '7@fits'], wait: '@results' })) + t.line(X + 14.72 * P + 14, Y[3] + 34, '14.7 GB at the peak', { on: 6, wait: '@fifteen' }, bold);
    s += t.tag(300, 524, 'It fits', { on: 7, now: ['7@fits'], wait: '@fits' }) + t.mark(420, 524, 'ok', { on: 7, wait: '@fits+200' });
    s += t.note(300, 586, 'Rows 1 to 3 are estimates for a model of 2 billion weights.', { on: 2, wait: 0 }) + t.note(300, 614, 'All bars have the same scale. Real run: Qwen3.5-2B in 4 bits.', { on: 6, wait: '@real' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 560, W = 620, yy = [324, 432, 540];
    s += t.paper(X, 118, W, 178, 'The adapter: one small file', TEAL, { on: 1, now: ['1@file', '6@name'], wait: 0 }) + part(t.chip(X + 50, 212, .8) + k.mono(X + 86, 220, 'adapters.safetensors'), KP({ on: 1, wait: '@file' })) + part(text(X + W - 26, 220, '67 MB', { a: 'end', s: bold }), KP({ on: 1, wait: '@sixty' }));
    s += part('<rect class="hl" x="' + (X + 14) + '" y="244" width="' + (W - 28) + '" height="42" rx="7"/>' + text(X + 26, 273, 'For the model', { c: 'k' }) + '<text class="mono" x="' + (X + 186) + '" y="273" style="font-size:21px">Qwen3.5-2B-4bit</text>', KP({ on: 6, now: ['6@name'], wait: '@name' }));
    // left: Nina and her father with the same glasses
    s += part(k.halo(160, 318, 44, 20) + draw('Figure', 160, 318, 2.05, Object.assign({ pose: 'stand', glasses: 1 }, N)), KP({ on: 1, now: ['2@her'], wait: 0 })) + part(label(160, 358, 'Nina'), { on: 1, now: ['2@ninas'], wait: 0 }) + part('<rect class="hl" x="253" y="161" width="230" height="164" rx="14"/>' + t.letters(260, 168, 216, 150, 0, 0, .62), KP({ on: 2, now: ['2@right'], wait: '@glasses' })) + t.mark(476, 168, 'ok', { on: 2, wait: '@right' });
    s += part(k.halo(160, 566, 66, 32) + draw('Armchair', 160, 566, 1.9, { who: Object.assign({ glasses: 1 }, t.DAD), tone: 'navy' }), KP({ on: 2, now: ['2@father'], wait: '@father' })) + part(label(160, 626, 'Her father'), { on: 2, now: ['2@father'], wait: '@father' }) + part(t.letters(260, 420, 216, 150, 5, 5, .62), KP({ on: 2, wait: '@see' })) + t.mark(476, 420, 'bad', { on: 2, wait: '@see+300' });
    var rows = [['Its own model', 'It works', 3, '@adapter', '@own', 'ok', NAVY], ['A grid of another size', '<tspan style="font-family:JetBrains Mono;font-size:20px;font-weight:500">does not match model parameter shape</tspan>', 4, '@different', '@error', 'bad', RED], ['Another model, the same size', 'No error, but the replies can be wrong', 5, '@same', '@no', 'bad', RED]];
    rows.forEach(function (r, i) { var y = yy[i], w = i === 2 ? '@replies' : r[4]; s += t.card(X, y, W, 92, { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[6]) + part(t.tr(X + 62, y + 46, .5, k.net()) + text(X + 116, y + 38, r[0], B), KP({ on: r[2], wait: r[3] })) + part(text(X + 116, y + 72, r[1]), KP({ on: r[2], wait: r[4] })) + t.mark(X + W - 34, y + 30, r[5], { on: r[2], wait: w }); });
    return { s: s };
  };

  // a model whose dots became teal: the correction is in its weights
  var merged = function (x, y, z) { return t.tr(x, y, z, k.net().replace(/fill="#8DA3C4"/g, 'fill="' + TEAL + '"')); };

  S[14] = function () {
    var s = '', XL = 85, XR = 645, W = 535, a = 212, b = 330, ch = [350, 440, 530];
    s += t.card(XL, 112, W, 300, { on: 1, wait: 0 }) + t.line(XL + 26, 150, 'Beside the model', { on: 1, wait: 0 }, bold) + part('<ellipse class="halo" cx="190" cy="' + b + '" rx="70" ry="56"/>' + t.tr(190, b, .84, k.net()), KP({ on: 1, now: ['2@one'], wait: 0 }));
    s += part(t.eye(190, a, .8) + t.glasses(350, a, .95), KP({ on: 1, wait: '@glasses' })) + t.line(430, a + 8, 'Glasses', { on: 1, wait: '@glasses' });
    s += ch.map(function (x, i) { return t.adapter(x, b - 8, .95, { on: i ? 2 : 1, now: ['2@adapters'], wait: i ? k.when(2, '@many') + i * 200 : '@adapter' }) + part(text(x, b + 52, 'Job ' + (i + 1), { a: 'middle' }), KP({ on: 2, wait: k.when(2, '@each') + i * 150 })); }).join('');
    s += t.card(XR, 112, W, 300, { on: 3, now: ['3@merge'], wait: '@add' }) + t.line(XR + 26, 150, 'Merge', { on: 3, wait: '@merge' }, bold);
    s += part(t.tr(740, b, .84, k.net()), KP({ on: 3, wait: '@weights' })) + part('<text x="822" y="' + (b + 9) + '" text-anchor="middle" style="font-size:30px;font-weight:650">+</text>' + t.chip(870, b, .95), KP({ on: 3, wait: '@correction' })) + part(arrow('M912,' + b + ' H970', [984, b], NAVY), q({ on: 3, wait: '@one' })) + part(merged(1070, b, .84), KP({ on: 3, wait: '@one+300' }));
    s += part(t.eye(740, a, .8), KP({ on: 4, now: [], wait: '@laser' })) + part(ln('M780,' + a + ' H868', '#A06353', 3.4) + '<rect x="868" y="' + (a - 13) + '" width="70" height="26" rx="6" fill="#5A6884"/><rect x="860" y="' + (a - 7) + '" width="10" height="14" rx="2" fill="#2B3650"/>', KP({ on: 4, wait: '@laser' })) + t.line(958, a + 8, 'Laser surgery', { on: 4, wait: '@laser' });
    // the limit
    s += t.tag(85, 450, 'The limit of the picture', { on: 5, now: ['5@limit'], wait: '@picture' });
    var ly = 532, L = [742, 850, 958, 1066];
    s += part(t.eye(150, ly, .95), KP({ on: 6, wait: '@glasses' })) + part(t.lensSide(262, ly, 1.1), KP({ on: 6, wait: '@glasses' })) + part(arrow('M470,' + (ly - 14) + ' H302', [288, ly - 14], '#8792A8', { a: 180 }) + arrow('M470,' + (ly + 14) + ' H302', [288, ly + 14], '#8792A8', { a: 180 }), q({ on: 6, wait: '@light' })) + t.line(484, ly + 8, 'Light', { on: 6, wait: '@light' }) + part(label(250, 624, 'Glasses: before the eye'), { on: 6, now: ['6@before'], wait: '@before' });
    s += L.map(function (x, i) { return part('<rect class="sheet" x="' + x + '" y="' + (ly - 60) + '" width="84" height="120" rx="10"/>' + t.grid(x + 18, ly - 50, 3, 3, 16), KP({ on: 6, wait: k.when(6, '@but') + i * 80 })) + part(t.chip(x + 42, ly + 32, .72), KP({ on: 6, wait: k.when(6, '@adds') + i * 180 })) + (i ? part(arrow('M' + (x - 23) + ',' + ly + ' H' + (x - 14), [x - 3, ly], NAVY, { k: .8 }), q({ on: 6, wait: k.when(6, '@but') + i * 80 })) : ''); }).join('') + part(label(946, 624, 'LoRA: inside each layer'), { on: 6, now: ['6@inside'], wait: '@inside' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', x0 = 330, U = 6.4, Y = [206, 260, 314], bar = function (i, n, v, c, o, w) { return part('<rect class="hl" x="97" y="' + (Y[i] - 26) + '" width="616" height="52" rx="8"/>' + text(x0 - 16, Y[i] + 8, n, { a: 'end' }), KP(o)) + part((v ? '<rect x="' + x0 + '" y="' + (Y[i] - 17) + '" width="' + v * U + '" height="34" rx="4" fill="' + c + '"/>' : ln('M' + x0 + ',' + (Y[i] - 17) + ' v34', RED, 4)) + text(x0 + v * U + 12, Y[i] + 8, String(v), B), KP({ on: o.on, wait: w })); };
    s += t.paper(85, 118, 640, 238, 'Right labels, of 48', NAVY, { on: 1, now: [], wait: 0 }) + bar(0, 'One line of prompt', 0, RED, { on: 1, now: [], wait: 0 }, 0) + bar(1, 'Long prompt', 37, '#8DA3C4', { on: 2, now: ['2@prompt'], wait: '@prompt' }, '@thirty') + bar(2, 'Adapter + one line', 40, TEAL, { on: 3, now: ['3@adapter'], wait: '@adapter' }, '@forty');
    s += t.paper(760, 118, 420, 238, 'The longer prompt', '#8793AC', { on: 1, now: ['1@longer', '2@rule'], wait: '@longer' }) + ['autopay: wants automatic', 'monthly payments turned on,', 'off or changed', 'late_fee: asks about or …'].map(function (l, i) { return t.line(786, 214 + i * 34, l, { on: i ? 1 : 1, wait: '@longer+' + (200 + i * 150) }); }).join('');
    s += t.note(85, 388, 'Real runs: Qwen3.5-2B, 48 messages. A gap of 3 is small.', { on: 3, wait: '@forty' });
    var ly = 494;
    s += t.model(176, ly, .9, 'n15', { on: 4, now: ['4@model', '5@model'], wait: '@model' }) + part(t.lock(100, 600, 1.15) + text(120, 610, 'No change'), KP({ on: 4, wait: '@change' }));
    s += t.adapter(318, ly, 1.2, { on: 5, now: ['5@add'], wait: '@add' }) + part(label(318, 602, 'Adapter'), { on: 5, now: ['5@add'], wait: '@add' }) + part(t.eye(466, ly, .95) + t.glasses(584, ly, .95), KP({ on: 5, wait: '@beside' })) + part(label(532, 602, 'Only for her eyes'), { on: 5, now: ['5@own'], wait: '@only' });
    s += k.code(690, 412, 490, 'Your turn', [['RANK=1 python lora_toy.py', ['6@one']], ['RANK=2 python lora_toy.py', ['6@two']]], { on: 6, wait: '@run', rows: 44 }) + t.tag(690, 622, 'Compare the loss', { on: 6, now: ['6@compare'], wait: '@compare' });
    return { s: s };
  };
})();
