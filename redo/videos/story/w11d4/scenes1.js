/* Steps 1 to 8: the long text, the memory, the bus and the optician, the map, the narrow path, one column and one row, the training. */
(function () {
  var S = KIT.S, k = KIT, t = k.l4, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, TEAL = t.TEAL, bold = t.bold, N = k.CAST.Nina, ln = t.ln;
  var ALL = function (v) { return Array.from({ length: 48 }, function (_, i) { return v; }); };

  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Nina', app: "The model on Nina's computer", x: 236, y: 118, w: 460, h: 500, nx: 146, ny: 460 });
    s += C.who({ on: 1, now: ['1@nina', '2@she'], wait: 0 });
    // three real rows of the training file, before the window comes
    s += [['Turn off autopay for gas.', 'autopay'], ['Line up a gas payment for tomorrow.', 'schedule_payment'], ['My card for rent expired.', 'card_update']].map(function (q, i) {
      var y = 130 + i * 108, W = 340 + i * 180; return part('<rect class="hl" x="230" y="' + (y - 6) + '" width="472" height="100" rx="13"/><rect class="sheet" x="236" y="' + y + '" width="460" height="88" rx="10"/>' + text(258, y + 36, q[0]), KP({ on: 1, off: '2@model', now: ['1@messages'], wait: k.when(1, '@messages') + i * 160 })) + part(k.mono(258, y + 70, k.tok.s(q[1])), KP({ on: 1, off: '2@model', wait: k.when(1, '@puts') + i * 200 }));
    }).join('');
    s += C.win({ on: 2, wait: '@model' }) + part(text(256, 204, 'Prompt: Label this bill-pay message.', { c: 'k' }), KP({ on: 2, wait: '@this' }));
    s += C.q(222, ['The rent bill has an extra', "fee I don't understand."], { on: 3, now: ['3@customer'], wait: '@customer' });
    s += C.a(314, ['Here are a few ways to label', 'this message, depending on', 'the context (e.g., a customer', 'service ticket, a chat log,', 'or a formal email):', 'Option 1: Standard …'], { on: 5, now: ['5@model'], wait: '@writes' });
    s += t.paper(730, 118, 450, 190, 'The six labels', '#5E9698', { on: 1, now: ['1@six'], wait: '@six' });
    s += [['payment_status', 756, 0], ['schedule_payment', 756, 1], ['cancel_payment', 756, 2], ['autopay', 1000, 0], ['late_fee', 1000, 1], ['card_update', 1000, 2]].map(function (q, i) { return part((i === 4 ? '<rect class="hl" x="988" y="219" width="136" height="36" rx="7"/>' : '') + k.mono(q[1], 209 + q[2] * 37, q[0]), KP({ on: 1, now: i === 4 ? ['4@label', '4@late'] : [], wait: k.when(1, '@six') + 120 * i })); }).join('');
    s += part(label(0, 350, 'A long text, but no label', [602, 350], { left: 730, from: [730, 350] }), { on: 5, now: ['5@no'], wait: '@no' });
    s += t.card(730, 392, 450, 184, { on: 6, now: ['6@test'], wait: '@test' }) + t.line(754, 432, 'Right labels: 0 of 48', { on: 6, wait: '@zero' }, bold) + part(t.squares(754, 448, ALL(1), 26), KP({ on: 6, wait: '@test+300' })) + t.note(754, 558, 'Real run on our computer: Qwen3.5-2B', { on: 6, wait: '@test+300' });
    s += t.tag(730, 618, 'How can it learn the habit?', { on: 7, now: ['7@habit'], wait: '@learn' });
    return { s: s };
  };

  S[2] = function () {
    var a = [['0.12', '-0.03', '0.41', '0.07'], ['-0.22', '0.15', '0.02', '-0.31'], ['0.09', '0.28', '-0.17', '0.05']], b = [['0.14', '-0.05', '0.40', '0.06'], ['-0.21', '0.13', '0.03', '-0.33'], ['0.11', '0.27', '-0.18', '0.04']], s = '', z = 66, gx = 330, gy = 142, H = 64, by = 456;
    var nums = function (q) { return q.map(function (row, i) { return row.map(function (v, j) { return text(gx + j * z + z / 2, gy + i * z + z / 2 + 7.5, v.replace('-', '−'), { a: 'middle', s: 'font-size:22px' }); }).join(''); }).join(''); };
    s += t.model(190, 268, .92, 'n2', { on: 1, now: ['1@model', '2@model'], wait: '@model' }) + part(label(190, 372, 'Model'), { on: 1, now: ['1@model'], wait: '@model' });
    s += part(arrow('M284,248 H306', [320, 248], NAVY), { on: 1, cls: 'draw keep', wait: '@numbers' });
    s += part('<rect class="hl" x="322" y="134" width="280" height="214" rx="10"/>' + t.grid(gx, gy, 3, 4, z), KP({ on: 1, now: ['1@numbers', '2@weights', '3@all'], wait: '@numbers' })) + part(nums(a), KP({ on: 1, off: '2@moves', wait: '@numbers' })) + part(nums(b), KP({ on: 2, wait: '@moves' }));
    s += part(label(462, 372, 'Weights'), { on: 1, now: ['1@weights', '2@weights', '3@all'], wait: '@weights' }) + t.note(604, 380, 'Example numbers', { on: 1, wait: '@numbers' }, 'start');
    s += part('<rect class="hl" x="80" y="112" width="220" height="52" rx="12"/><rect class="sheet" x="86" y="118" width="208" height="40" rx="9"/>' + text(190, 146, 'Message + label', { a: 'middle' }), KP({ on: 2, now: ['2@examples'], wait: '@training' })) + part(arrow('M190,166 V180', [190, 194], NAVY, { a: 90 }), { on: 2, cls: 'draw keep', wait: '@examples' });
    var rows = [['The weight', '4 bytes', '#8DA3C4', 3, '@weight', '@weight'], ['Its next move', '4 bytes', '#C3B6D3', 3, '@notes'], ['Notes on its past moves', '8 bytes', '#A394B8', 3, '@notes+300']];
    s += t.paper(660, 118, 520, 216, 'For each weight', NAVY, { on: 3, now: ['3@notes', '4@sixteen'], wait: '@computer' });
    s += rows.map(function (q, i) { var y = 208 + i * 36; return part('<rect x="686" y="' + (y - 17) + '" width="20" height="20" rx="4" fill="' + q[2] + '"/>' + text(720, y, q[0]) + text(1154, y, q[1], { a: 'end' }), KP({ on: 3, wait: q[4] })); }).join('');
    s += part('<path class="rule" d="M686,292 H1154"/>' + text(720, 320, 'Together', B) + text(1154, 320, '16 bytes', { a: 'end', s: bold }), KP({ on: 4, wait: '@sixteen' }));
    // the bar: 27 units for 1 GB
    s += t.line(284, by + 40, 'Full training', { on: 5, wait: '@small' }, bold, 'end') + part('<rect class="hl" x="292" y="' + (by - 8) + '" width="880" height="' + (H + 16) + '" rx="8"/>' + t.mem(by, H, [[8, '#8DA3C4'], [8, '#C3B6D3'], [16, '#A394B8']]), KP({ on: 5, now: ['5@thirty'], wait: '@needs' }));
    s += [[8, '8 GB', 4], [8, '8 GB', 12], [16, '16 GB', 21]].map(function (q) { return part(text(t.X0 + q[2] * t.PX, by + 40, q[1], { a: 'middle' }), KP({ on: 5, wait: '@needs+200' })); }).join('');
    s += part(text(1164, by - 14, '32 GB', { a: 'end', s: bold }), KP({ on: 5, wait: '@thirty' }));
    s += part('<rect x="' + (t.X0 + 26.8 * t.PX) + '" y="' + by + '" width="' + (5.2 * t.PX) + '" height="' + H + '" fill="none" stroke="#A06353" stroke-width="3"/>', KP({ on: 6, wait: '@twenty+500' })) + t.limit(by - 30, by + H + 28, { on: 6, wait: '@twenty' });
    s += part(label(t.X0 + 26.8 * t.PX, by + H + 48, 'Her computer: 27 GB'), { on: 6, now: ['6@twenty'], wait: '@twenty' }) + t.tag(300, by + H + 48, 'It does not fit', { on: 6, now: ['6@only'], wait: '@only' });
    s += t.note(300, 622, 'Estimate: 2 billion weights × 16 bytes', { on: 5, wait: '@needs' });
    return { s: s, go: { 2: function (mv) { k.pulse('n2', mv, [k.when(2, '@training')]); } } };
  };

  S[3] = function () {
    var R = { x: 372, y: 350, f: 1.25 }, s = t.thing('StopStreet', R, 0, 0, { on: 0 }), b = at(R, -82, 22), p = at(R, 116, -16), q = at(R, 146, -34);
    s += part(k.halo(b[0], b[1], 140, 74) + draw('SchoolBus', b[0], b[1], R.f * .94, { kids: 3 }), KP({ on: 2, now: ['2@bus'], wait: '@bus' }));
    s += part(draw('StopPole', p[0], p[1], R.f), KP({ on: 0 })) + part(k.halo(q[0], q[1], 34, 16) + draw('Figure', q[0], q[1], R.f, Object.assign({ pose: 'stand', flip: 1 }, N)), KP({ on: 0, now: ['1@nina', '2@she'] })) + part(label(q[0] + 20, q[1] + 90, 'Nina'), { on: 1, now: ['1@nina'], wait: '@nina' });
    s += t.paper(740, 118, 440, 268, 'What Nina sees', '#8793AC', { on: 2, now: ['2@number'], wait: '@bus' }) + part(t.busFront(930, 288, .9, 7), KP({ on: 2, wait: '@bus' })) + part(label(0, 224, 'Number?', [962, 224], { left: 1044, from: [1044, 224] }), { on: 2, now: ['2@number'], wait: '@number' });
    s += t.mark(756, 432, 'bad', { on: 3, wait: '@nobody' }) + t.line(784, 440, 'Surgery, only for a bus number', { on: 3, wait: '@operates' });
    s += part(k.halo(186, 566, 84, 40) + draw('EyeShop', 186, 566, 1.2, {}), KP({ on: 4, now: ['4@optician', '5@optician'], wait: '@goes' })) + part(label(0, 590, 'Optician', null, { left: 296 }), { on: 4, now: ['4@optician'], wait: '@optician' });
    s += part('<ellipse class="halo" cx="840" cy="544" rx="62" ry="56"/>' + t.eye(840, 544, 1), KP({ on: 5, now: ['5@eye'], wait: '@change' })) + part(label(860, 622, 'Her eye: no change'), { on: 5, now: ['5@eye'], wait: '@eye' });
    s += part('<ellipse class="halo" cx="1070" cy="544" rx="52" ry="50"/>' + t.lens(1070, 548, 1.1, '#3A4F7E'), KP({ on: 5, now: ['5@small'], wait: '@small' })) + part(label(1070, 622, 'In front of it'), { on: 5, now: ['5@front'], wait: '@small' });
    return { s: s };
  };

  // the room of the eye test: the chair, the person with or without a frame, the optician
  var A = at(t.ROOM, -22, -18), O = at(t.ROOM, 36, -22);
  var seat = function (f, o) { return part(k.halo(A[0], A[1], 58, 28) + draw('EyeSeat', A[0], A[1], 1.48, Object.assign({ who: N }, f)), KP(o)); };
  var doc = function (f, o) { return part(k.halo(O[0], O[1], 36, 17) + draw('Optician', O[0], O[1], 1.48, Object.assign({ flip: 1 }, f)), KP(o)); };

  S[4] = function () {
    var fx = 960, fy = 180, L = [760, 353, 400, 216], s = t.thing('EyeRoom', t.ROOM, 0, 0, { on: 0 });
    var wall = at(t.ROOM, 59, 66, 55), lt = function (b, o) { return part(t.letters(L[0], L[1], L[2], L[3], b, b, .86), Object.assign({ cls: 'keep plain' }, o)); }, fr = function (n, o) { return part('<ellipse class="halo" cx="' + fx + '" cy="' + fy + '" rx="140" ry="66"/>' + t.frame(fx, fy, .92, n), KP(o)); };
    s += part('<ellipse class="halo" cx="' + wall[0] + '" cy="' + wall[1] + '" rx="46" ry="52"/>', { on: 0, now: ['3@letters'], cls: 'plain' });
    s += seat({}, { on: 0, off: '1@frame' }) + seat({ frame: 1 }, { on: 1, off: '4@lens', now: ['1@nose', '2@nina', '3@she'], wait: '@frame' }) + seat({ frame: 2 }, { on: 4, off: '7@glasses', now: ['5@her', '6@she'], wait: '@lens' }) + seat({ glasses: 1 }, { on: 7, now: ['7@eye'], wait: '@glasses' });
    s += doc({}, { on: 0, off: '4@optician', now: ['1@optician'] }) + doc({ lens: 1 }, { on: 4, now: ['4@optician', '5@optician'], wait: '@optician' });
    s += part(label(0, 590, 'Nina', [A[0], A[1] + 10], { left: 250 }), { on: 1, off: '7@eye', now: ['2@nina', '3@she'], wait: '@her' }) + part(label(0, 590, 'Her eye: no change', [A[0], A[1] + 10], { right: 334 }), { on: 7, now: ['7@eye'], wait: '@eye' });
    s += part(label(0, 590, 'Optician', [O[0], O[1] + 6], { left: 352 }), { on: 1, off: '4@better', now: ['1@optician'], wait: '@optician' }) + part(label(0, 590, 'Better or worse?', [O[0], O[1] + 6], { left: 352 }), { on: 4, now: ['4@better'], wait: '@better' });
    s += fr(0, { on: 1, off: '4@lens', now: ['1@frame', '2@lens'], wait: '@frame' }) + fr(1, { on: 4, off: '5@next', now: ['4@lens'], wait: '@lens' }) + fr(2, { on: 5, off: '7@glasses', now: ['5@next', '6@steps'], wait: '@next' }) + part('<ellipse class="halo" cx="' + fx + '" cy="' + fy + '" rx="110" ry="50"/>' + t.glasses(fx, fy, 1.4), KP({ on: 7, now: ['7@glasses'], wait: '@glasses' }));
    s += part(label(fx, 274, 'Empty test frame'), { on: 1, off: '4@lens', now: ['1@empty', '2@no'], wait: '@empty' }) + part(label(fx, 274, 'One thin lens'), { on: 4, off: '5@next', now: ['4@thin'], wait: '@lens' }) + part(label(fx, 274, 'The next lens'), { on: 5, off: '7@glasses', now: ['5@next'], wait: '@next' }) + part(label(fx, 274, 'Her glasses'), { on: 7, now: ['7@glasses'], wait: '@glasses' });
    s += t.line(fx, 339, 'What Nina sees', { on: 2, wait: '@sees' }, bold, 'middle') + lt(7, { on: 2, off: '4@better', wait: '@sees' }) + lt(4.4, { on: 4, off: '5@next', wait: '@better' }) + lt(2.4, { on: 5, off: '6@read', wait: '@next' }) + lt(0, { on: 6, wait: '@read' });
    var btn = function (x, w, s, o, f) { return part('<rect x="' + x + '" y="591" width="' + w + '" height="44" rx="9" fill="' + (f ? NAVY : '#fff') + '" stroke="' + (f ? NAVY : '#C3CAD8') + '" stroke-width="1.6"/><text x="' + (x + w / 2) + '" y="621" text-anchor="middle" style="' + (f ? 'fill:#fff;' + bold : '') + '">' + s + '</text>', KP(o)); };
    s += btn(760, 192, 'Better', { on: 4, off: '5@answer', wait: '@better' }) + btn(968, 192, 'Worse', { on: 4, wait: '@worse' }) + btn(760, 192, 'Better', { on: 5, wait: '@answer' }, 1);
    return { s: s };
  };

  S[5] = function () {
    var X = 85, W = 430, X2 = 660, W2 = 520, y0 = 224, g = 104, s = t.card(X, 112, W, 520, { on: 1, wait: 0 }) + t.card(X2, 112, W2, 520, { on: 1, wait: '@model' }) + t.line(X + 120, 154, 'The eye test', { on: 1, wait: 0 }, bold) + t.line(X2 + 98, 154, "Nina's model", { on: 1, wait: '@model' }, bold) + part(label(0, 148, 'LoRA', null, { right: X2 + W2 - 20 }), { on: 1, now: ['1@lora'], wait: '@lora' });
    var ic = [t.eye(X + 60, y0, .72), t.glasses(X + 56, y0 + g, .58), '<rect class="sheet" x="' + (X + 34) + '" y="' + (y0 + 2 * g - 32) + '" width="52" height="64" rx="5"/><text x="' + (X + 60) + '" y="' + (y0 + 2 * g + 1) + '" text-anchor="middle" style="font-size:30px;font-weight:650">E</text><text x="' + (X + 60) + '" y="' + (y0 + 2 * g + 24) + '" text-anchor="middle" style="font-size:20px;font-weight:650">H T</text>', t.lens(X + 58, y0 + 3 * g + 6, .8, '#3A4F7E')];
    var ir = [t.tr(X2 + 50, y0, .46, k.net()), t.chip(X2 + 50, y0 + g, .95), '<rect class="sheet" x="' + (X2 + 22) + '" y="' + (y0 + 2 * g - 25) + '" width="56" height="50" rx="7"/>' + ln('M' + (X2 + 31) + ',' + (y0 + 2 * g - 11) + ' h38 m-38,11 h26', '#A7B0C2', 3) + ln('M' + (X2 + 31) + ',' + (y0 + 2 * g + 13) + ' h20', GREEN, 5), '<rect class="sheet" x="' + (X2 + 22) + '" y="' + (y0 + 3 * g - 25) + '" width="56" height="50" rx="7"/>' + ln('M' + (X2 + 31) + ',' + (y0 + 3 * g - 14) + ' v28 h38', '#A7B0C2', 2.4) + ln('M' + (X2 + 36) + ',' + (y0 + 3 * g - 10) + ' q6,18 30,20', NAVY, 3)];
    var rows = [['Her eye', 'The model', 'with all its weights', 2, '@eye', '@model', ['2@model', '3@frozen']], ['The glasses', 'Adapter', 'a few new numbers', 4, '@glasses', '@adapter', ['4@adapter']], ['The letters on the wall', 'Examples', 'messages with a label', 5, '@letters', '@training', ['5@training']], ['Better or worse?', 'Loss', 'how far from the label', 6, '@better', '@loss', ['6@loss']]];
    rows.forEach(function (q, i) {
      var y = y0 + i * g, n = q[3];
      s += part('<rect class="hl" x="' + (X + 104) + '" y="' + (y - 26) + '" width="' + (W - 116) + '" height="52" rx="8"/>' + ic[i] + text(X + 120, y + 8, q[0]), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 + 88) + '" y="' + (y - 26) + '" width="' + (W2 - 100) + '" height="52" rx="8"/>' + ir[i] + text(X2 + 98, y + 8, q[1], B), KP({ on: n, now: q[6], wait: q[5] })) + part(text(X2 + 230, y + 8, q[2]), KP({ on: n, off: i ? 99 : '3@frozen', wait: q[5] }));
      s += part(arrow('M' + (X + W + 12) + ',' + y + ' H' + (X2 - 28), [X2 - 14, y], NAVY), { on: n, cls: 'draw keep', wait: q[5] });
    });
    s += part(t.lock(X2 + 242, y0 - 2, 1.15) + text(X2 + 266, y0 + 8, 'Frozen: no change'), KP({ on: 3, wait: '@frozen+450' }));
    return { s: s };
  };

  // a list of numbers as a column of 8 cells
  var col = function (x, y, c, z) { return t.grid(x, y, 8, 1, z || 26, c); }, LIST = ['#D6CDE3', '#EAE4F1', '#C3B6D3', '#E0D8EA'], OUT = ['#B9C9E4', '#DCE5F2', '#A9BBD8'];

  S[6] = function () {
    var s = '', y1 = 126, y2 = 410, m1 = y1 + 104, m2 = y2 + 104, q = function (o) { return Object.assign({ cls: 'draw keep' }, o); }, ha = function (x, y, w, h) { return '<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="8"/>'; };
    var mid = (m1 + m2) / 2, zero = Array.from({ length: 8 }, function () { return ['0', '0']; });
    s += part(ha(132, mid - 104, 26, 208) + col(132, mid - 104, LIST), KP({ on: 3, now: ['3@message', '5@list'], wait: '@message' })) + part(label(146, mid + 134, 'Message'), { on: 3, now: ['3@message'], wait: '@message' });
    s += part(ha(320, y1, 208, 208) + t.grid(320, y1, 8, 8, 26), KP({ on: 2, now: ['2@grids', '3@grid'], wait: '@layers' })) + part(label(424, y1 + 244, 'Weights: frozen'), { on: 2, now: ['2@weights'], wait: '@weights' });
    s += part(arrow('M166,' + (mid - 60) + ' H238 V' + m1 + ' H298', [312, m1], NAVY), q({ on: 3, wait: '@list' })) + part(arrow('M536,' + m1 + ' H656', [670, m1], NAVY), q({ on: 3, wait: '@makes' })) + part(ha(680, y1, 26, 208) + col(680, y1, OUT), KP({ on: 3, now: ['3@new', '6@result'], wait: '@new' }));
    s += part(ha(320, m2 - 26, 208, 52) + t.grid(320, m2 - 26, 2, 8, 26, t.TC), KP({ on: 4, now: ['4@thin', '1@numbers'], wait: '@thin' })) + part(ha(576, y2, 52, 208) + t.grid(576, y2, 8, 2, 26, t.TC), KP({ on: 4, off: '7@each', now: ['4@thin'], wait: '@thin+250' })) + part(ha(576, y2, 52, 208) + t.grid(576, y2, 8, 2, 26, ['#FFFFFF', '#F4F9F8'], zero), KP({ on: 7, now: ['7@b'], wait: '@each' }));
    s += part(label(424, m2 + 58, 'A'), { on: 4, now: ['4@a#2'], wait: '@a#2' }) + part(label(548, y2 + 22, 'B'), { on: 4, now: ['4@b', '7@b'], wait: '@b' });
    s += part(arrow('M166,' + (mid + 60) + ' H238 V' + m2 + ' H298', [312, m2], TEAL), q({ on: 5, wait: '@also' })) + part(arrow('M536,' + m2 + ' H554', [568, m2], TEAL), q({ on: 5, wait: '@through' })) + part(arrow('M636,' + m2 + ' H656', [670, m2], TEAL), q({ on: 5, wait: '@gives' }));
    s += part(ha(680, y2, 26, 208) + col(680, y2, t.TC), KP({ on: 5, off: '7@correction', now: ['5@correction', '6@correction'], wait: '@small' })) + part(ha(680, y2, 26, 208) + t.grid(680, y2, 8, 1, 26, ['#FFFFFF', '#F4F9F8'], zero), KP({ on: 7, now: ['7@correction'], wait: '@correction' })) + part(label(0, y2 + 186, 'Correction', null, { left: 730 }), { on: 5, off: '7@correction', now: ['5@correction', '6@correction'], wait: '@correction' }) + part(label(0, y2 + 186, 'Correction: 0', null, { left: 730 }), { on: 7, now: ['7@correction'], wait: '@correction' });
    s += part(arrow('M714,' + m1 + ' H850 V' + (mid - 40), [850, mid - 28], NAVY, { a: 90 }), q({ on: 6, wait: '@adds' })) + part(arrow('M714,' + m2 + ' H850 V' + (mid + 40), [850, mid + 28], TEAL, { a: -90 }), q({ on: 6, wait: '@correction' })) + part(t.plus(850, mid), KP({ on: 6, wait: '@adds' })) + part(arrow('M880,' + mid + ' H964', [978, mid], NAVY), q({ on: 6, wait: '@result' })) + part(col(990, mid - 104, OUT), KP({ on: 6, wait: '@result+300' })) + part(label(1003, mid + 134, 'Result'), { on: 6, now: ['6@result'], wait: '@result+300' });
    s += part(label(0, 150, 'Where do they go?', null, { left: 85 }), { on: 1, off: 2, now: ['1@where'], wait: 0 }) + t.adapter(420, 330, 1.7, { on: 1, off: '2@layers', now: ['1@numbers'], wait: 0 });
    s += part('<ellipse class="halo" cx="1080" cy="566" rx="88" ry="38"/>' + t.frame(1080, 566, .54, 0), KP({ on: 7, now: ['7@empty'], wait: '@empty' })) + part(label(1080, 626, 'Empty test frame'), { on: 7, now: ['7@empty'], wait: '@empty' });
    s += t.note(1180, 142, 'A small drawing: a real grid is much larger', { on: 2, wait: '@large' }, 'end');
    return { s: s };
  };

  S[7] = function () {
    var a = [.1, 0, -.1, .2], b = [1, 2, 0, -1], z = 64, gx = 186, gy = 214, f = function (v) { v = Math.round(v * 10) / 10; return Object.is(v, -0) ? '0' : String(v).replace('-', '−'); }, s = '', i, j;
    s += part('<rect class="hl" x="' + (gx - 7) + '" y="' + (gy - 7) + '" width="' + (4 * z + 14) + '" height="' + (4 * z + 14) + '" rx="9"/>' + t.grid(gx, gy, 4, 4, z, ['#F4F6FA', '#EDF1F7']), KP({ on: 2, now: ['2@grid', '4@sixteen'], wait: '@grid' }));
    s += part(label(gx + 2 * z, gy + 4 * z + 34, '16 numbers'), { on: 2, now: ['2@sixteen'], wait: '@sixteen' });
    var hl = function (x, y, w, h) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="9"/>'; };
    s += part(hl(98, gy, z, 4 * z) + t.grid(98, gy, 4, 1, z, t.TC, b.map(function (v) { return [f(v)]; })), KP({ on: 3, now: ['3@column', '4@column'], wait: '@column' })) + part(hl(gx, 128, 4 * z, z) + t.grid(gx, 128, 1, 4, z, t.TC, [a.map(f)]), KP({ on: 3, now: ['3@row', '4@row'], wait: '@row' }));
    s += part(label(0, gy + 4 * z + 88, 'Only 8 numbers are stored', null, { left: 98 }), { on: 3, now: ['3@eight'], wait: '@eight' });
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) s += part(text(gx + j * z + z / 2, gy + i * z + z / 2 + 8, f(a[j] * b[i]), { a: 'middle' }), KP({ on: 4, wait: k.when(4, '@each') + (i * 4 + j) * 170 }));
    // a real grid, in scale: 300 units for 4,096 numbers, so 8 columns are 0.6 units wide
    var X = 720, Y = 150, W = 300;
    s += part(hl(X, Y, W, W) + '<rect x="' + X + '" y="' + Y + '" width="' + W + '" height="' + W + '" fill="#C3D0E4" stroke="#3A4866" stroke-opacity=".5" stroke-width="1.2"/>', KP({ on: 5, now: ['5@grid', '6@numbers'], wait: '@grid' })) + part(text(X + W / 2, Y - 14, '4,096 columns', { a: 'middle' }), KP({ on: 5, wait: '@columns' })) + part(text(X + W + 22, Y + W / 2 + 8, '4,096 rows'), KP({ on: 5, wait: '@rows' }));
    s += part(label(X + W / 2, Y + W + 74, '16,777,216 numbers'), { on: 6, now: ['6@seventeen'], wait: '@seventeen' });
    s += part('<rect x="' + (X - 22) + '" y="' + Y + '" width=".6" height="' + W + '" fill="#2F6F72"/><rect x="' + X + '" y="' + (Y + W + 20) + '" width="' + W + '" height=".6" fill="#2F6F72"/>', KP({ on: 7, wait: '@pairs' }));
    s += part(label(0, Y + W + 128, '65,536 numbers', null, { left: X - 22 }), { on: 7, now: ['7@sixty'], wait: '@sixty' }) + part(label(0, Y + W + 128, 'Only 0.4%', null, { left: X + 210 }), { on: 7, now: ['7@half'], wait: '@half' });
    s += t.note(X + W + 22, Y + W + 16, 'The thin lines:', { on: 7, wait: '@pairs' }) + t.note(X + W + 22, Y + W + 42, '8 pairs, in scale', { on: 7, wait: '@pairs' });
    s += part(label(0, 148, 'So few numbers?', null, { left: 85 }), { on: 1, off: '2@small', now: ['1@numbers'], wait: 0 }) + t.adapter(200, 330, 1.2, { on: 1, off: '2@small', now: ['1@numbers'], wait: 0 }) + part(t.grid(340, 200, 10, 10, 26), KP({ on: 1, off: '2@small', now: [], wait: 0 }));
    return { s: s };
  };

  S[8] = function () {
    var s = '', rows = [['Turn off autopay for gas.', 'autopay'], ["There's a penalty on my water bill.", 'late_fee'], ['My card for rent expired.', 'card_update']], X = 85;
    s += t.paper(X, 118, 540, 226, '192 messages with the right label', '#5E9698', { on: 1, now: ['1@labels', '2@messages'], wait: '@labels' });
    rows.forEach(function (q, i) { var y = 214 + i * 40; s += part(text(X + 26, y, q[0]), KP({ on: 2, wait: k.when(2, '@messages') + i * 150 })) + part('<text class="mono" x="' + (X + 516) + '" y="' + y + '" text-anchor="end" fill="#067D17" style="font-size:21px">' + q[1] + '</text>', KP({ on: 2, wait: k.when(2, '@label') + i * 120 })); });
    s += t.note(X + 26, 332, 'Three of them, shortened', { on: 2, wait: '@messages' });
    s += t.model(190, 500, .95, 'n8', { on: 1, now: ['2@model'], wait: 0 }) + part(t.lock(142, 594, 1.1) + text(160, 604, 'Frozen'), KP({ on: 1, wait: 0 })) + t.adapter(330, 500, 1.2, { on: 1, now: ['1@adapter', '4@adapter'], wait: '@adapter' }) + part(label(330, 600, 'Adapter'), { on: 1, now: ['1@adapter', '4@adapter'], wait: '@adapter' });
    s += part(arrow('M190,352 V400', [190, 414], NAVY, { a: 90 }), { on: 2, cls: 'draw keep', wait: '@saw' });
    s += part(arrow('M374,476 H446', [460, 476], NAVY), { on: 3, cls: 'draw keep', wait: '@measures' }) + part('<rect class="hl" x="464" y="450" width="162" height="96" rx="14"/><rect class="sheet" x="471" y="457" width="148" height="82" rx="10"/>' + text(545, 506, 'Loss', { a: 'middle', s: bold }), KP({ on: 3, now: ['3@loss'], wait: '@loss' }));
    s += part(arrow('M464,522 H390', [376, 522], TEAL, { a: 180 }), { on: 4, cls: 'draw keep', wait: '@moves' });
    // the real loss: 50 units for 1
    var v = [5.959, .101, .243, .164, .158], st = ['1', '25', '50', '75', '100'], x0 = 712, by = 500, PX = 46, gp = 92, W = [[5, '@six', ['5@six']], [6, '@zero', ['6@zero']], [7, '@after', []], [7, '@after+250', []], [7, '@after+500', []]];
    s += t.paper(670, 118, 510, 500, 'The loss on new messages', NAVY, { on: 5, now: ['5@loss'], wait: '@messages' }) + part(ln('M' + (x0 - 14) + ',' + by + ' H1156', '#A7B0C2', 1.8) + text(925, by + 68, 'Step of the training', { a: 'middle', c: 'k' }), KP({ on: 5, wait: '@messages' }));
    v.forEach(function (q, i) { var x = x0 + i * gp, h = q * PX; s += part('<rect class="hl" x="' + (x - 4) + '" y="' + (by - h - 36) + '" width="70" height="' + (h + 72) + '" rx="8"/><rect x="' + (x + 8) + '" y="' + (by - h) + '" width="46" height="' + h + '" fill="' + (i === 1 ? GREEN : '#8DA3C4') + '"/>' + text(x + 31, by - h - 10, q.toFixed(2), { a: 'middle', s: bold }) + text(x + 31, by + 30, st[i], { a: 'middle' }), KP({ on: W[i][0], now: W[i][2], wait: W[i][1] })); });
    s += t.note(696, 600, 'Real run: 48 messages that it did not train on', { on: 5, wait: '@messages' });
    return { s: s, go: { 2: function (mv) { k.pulse('n8', mv, [k.when(2, '@saw')]); } } };
  };
})();
