/* Steps 12, 13 and 16 to 21 (14 and 15: scenes3.js): the full job (one email, a message with no bill, the rules, the test), a server that ignores the schema, when to use a schema, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd;
  var mix = t.mix;
  var MAIL = ['#EFEAF5', '#A08FB5'], CLS = ['#DCE5F4', '#8DA3C4'], GRN = ['#E3EFE3', '#7FA487'], EDGE = '#8DA3C4';

  // step 12: the call, the terminal, and the way of one email into the table
  S[12] = function () {
    k.dir = 'bills';
    var s = '', X = 96, W = 508, R = 628, RW = 568, Y = 106, a = function (i) { return Y + 78 + i * 36; }, FY = 510, v = k.studio, P = { x: 1058, y: FY + 16, rx: -14, ry: -20, s: .96 }, over = function (d) { return v.on(P, { x: 0, y: -73 - d, z: -42 }); }, w5 = L(5, '@adds', 0), O = { x: 740, y: FY - 6, z: 40, s: .8 };
    s += w.ide(X, Y, W, 238, 'extract_openai.py', { on: 0, now: ['2@call'] }) + ['resp = client.responses.' + C.f('parse') + '(', '    ' + C.p('model') + '=' + C.s('"qwen3.5:4b"') + ',', '    ' + C.p('input') + '=message,', '    ' + C.p('text_format') + '=PaymentRequest)'].map(function (h, i) { return w.src(X + 12, a(i), W - 24, i + 1, h, { on: 2, now: i === 2 ? ['2@email'] : i === 3 ? ['2@class'] : ['2@call'], wait: L(2, '@call') + i * 120 }); }).join('');
    s += w.term(R, Y, RW, 238, 'Terminal', { on: 1, now: ['1@runs'], wait: 0 }) + w.typ('ty12', R + 12, a(0), RW - 24, '$ uv run python extract_openai.py', { on: 1, now: ['1@runs'], wait: 0 }, 160, 44) + [['intent=pay_bill', '3@object'], ['amount=120.5', '4@amount'], ['date=2026-11-20', '4@date']].map(function (q, i) { return w.cmd(R + 12, a(i + 1), RW - 24, q[0], { on: 3, now: ['3@field', q[1]], wait: L(3, '@object') + i * 200 }); }).join('');
    s += w.block(X, FY - 74, 160, 56, 'Email', MAIL[0], MAIL[1], { on: 1, now: ['1@email', '2@email'], wait: '@email' }, 'message') + w.block(X, FY + 18, 160, 56, 'Class', CLS[0], CLS[1], { on: 2, now: ['2@class'], wait: '@class' }, 'source');
    s += w.ar('M266,' + (FY - 46) + ' C306,' + (FY - 46) + ' 296,' + (FY - 14) + ' 334,' + (FY - 14), [346, FY - 14], { on: 2, wait: '@server' }) + w.ar('M266,' + (FY + 46) + ' C306,' + (FY + 46) + ' 296,' + (FY + 14) + ' 334,' + (FY + 14), [346, FY + 14], { on: 2, wait: '@server' });
    s += w.win(358, FY - 90, 200, 198, 'Server', 'ollama', { on: 2, now: ['2@server'], wait: '@server' }) + k.llm(458, FY + 30, .74, 'n9', { on: 2, wait: '@server' }, 0);
    s += w.ar('M568,' + FY + ' H606', [618, FY], { on: 3, now: ['3@reply'], wait: '@comes' }, GREEN) + w.card(630, FY - 64, 220, ['Object', '120.5', '2026-11-20'], { on: 3, now: ['3@object'], wait: '@object' }, GREEN);
    s += w.ar('M860,' + FY + ' H906', [918, FY], { on: 5, now: ['5@adds'], wait: '@adds' }, GREEN) + v.scene(v.shade('g10s', 330, 36, .13) + t.slotbox('g10b', 246, 146, 84, 'payments', 190) + '<div class="a t" id="g10r" style="left:-108px;top:-20px;width:216px;height:40px;line-height:40px;border-radius:11px;text-align:center;white-space:pre;background:#E4F4EB;color:#17382A;font-size:21px;font-weight:600">120.5   2026-11-20</div>' + v.solid('g10c', '120.5', 150, 50, 'mint', { d: 18, fs: 24 }), { on: 1, wait: '@again' }, 'g10', [2200, '80% 60%']);
    s += w.ok(944, FY + 118, { on: 5, wait: '@no' }) + w.txt(968, FY + 126, 'No error', { on: 5, wait: '@no' }, w.G) + w.note(X, FY + 126, 'Real run, shortened', { on: 3, wait: '@object' });
    return k.typed({ s: s, go: t.act(5, [
      { id: 'g10s', at: function () { return { x: P.x, y: P.y + 88, z: -120 }; } }, { id: 'g10b', at: function () { return P; } },
      { id: 'g10r', at: function (n) { return n > 4 && v.on(P, { x: 0, y: 18, z: 2 }); }, m: { 5: function () { var q = v.on(P, { x: 0, y: 18, z: 2 }); return [[0, mix(q, { o: 0 })], [w5 + 1450, mix(q, { o: 0 })], [w5 + 1700, q]]; } } },
      { id: 'g10c', at: function () { return 0; }, m: { 5: function () { return [[0, mix(O, { o: 0 })], [w5, mix(O, { o: 0 })], [w5 + 150, O, v.IO], [w5 + 850, over(70)], [w5 + 980, over(70), v.IN], [w5 + 1500, over(-46)], [w5 + 1560, mix(over(-46), { o: 0 })]]; } } }
    ]) }, 5);
  };

  // step 13: a message with no bill
  S[13] = function () {
    var s = '', X = 96, fx = function (i) { return 744 + (i % 5) * 98; }, fy = function (i) { return 154 + Math.floor(i / 5) * 92; }, box = function (i, f, o, c, z) { return '<rect x="' + (fx(i) - 42) + '" y="' + (fy(i) - 36) + '" width="84" height="72" rx="8" fill="' + f + '" fill-opacity="' + o + '" stroke="' + c + '" stroke-width="' + z + '"/>'; }, ten = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], TY = 408;
    var form = function (i) { return box(i, '#fff', 1, '#AEB8CB', 1.5) + '<g transform="translate(' + fx(i) + ' ' + fy(i) + ')"><path d="M-42,-28 a8,8 0 0 1 8,-8 H34 a8,8 0 0 1 8,8 v1 H-42 Z" fill="' + NAVY + '"/><path d="M-30,-8 h26 M-30,12 h26" stroke="#C9D1DF" stroke-width="6" stroke-linecap="round"/>' + (i < 2 ? '' : '<path d="M8,-8 h20 M8,12 h20" stroke="#8DA3C4" stroke-width="6" stroke-linecap="round"/>') + '</g>'; };
    s += w.win(X, 110, 300, 158, 'Email', 'message', { on: 0, now: ['1@message', '2@it'] }) + w.txt(X + 26, 206, 'What is the capital', { on: 1, wait: '@questions' }) + w.txt(X + 26, 240, 'of Australia?', { on: 1, wait: '@questions' });
    s += w.ar('M406,190 H446', [458, 190], { on: 2, wait: 0 }) + k.llm(548, 178, .8, 'n10', { on: 2, now: ['6@model'], wait: 0 }, 'Model') + w.ar('M636,190 H674', [686, 190], { on: 3, wait: '@ten' }, GREEN) + ten.map(function (i) { return part(form(i), KP({ on: 3, wait: L(3, '@ten') + i * 80 })); }).join('');
    s += part(label(0, 326, 'Shape: 10 of 10', null, { left: 702 }), { on: 3, now: ['3@shape'], wait: '@shape' });
    s += ten.map(function (i) { return part(box(i, i < 2 ? '#5C8A67' : '#A06353', .13, i < 2 ? GREEN : BAD, 2.2), KP({ on: 4, wait: L(4, '@two') + i * 60 })); }).join('') + part(label(0, 326, 'Values: 2 of 10', null, { left: 930 }), { on: 4, now: ['4@two'], wait: '@two' }) + w.txt(X, 334, 'Right here: no amount and no date', { on: 4, wait: '@empty' }, w.G);
    s += w.term(X, TY - 24, 748, 124, 'Terminal: another run, shortened', { on: 5, now: ['5@run'], wait: '@run' }) + w.cmd(X + 12, TY + 56, 724, 'intent=pay_bill <tspan fill="#FFA39A">amount=400.0 pay_date=2019-06-23</tspan>', { on: 5, now: ['5@four', '6@invented'], wait: '@reply' }, 1) + part(label(0, TY + 84, 'No error', null, { left: 880 }), { on: 6, now: ['6@error'], wait: '@error' });
    s += part(label(0, TY + 28, 'Invented', null, { left: 880 }), { on: 6, now: ['6@invented'], wait: '@invented' });
    s += t.duo(X, 540, 748, 'Each box is full, but the number is a guess', 'Like the card of the neighbor', { on: 7, now: ['7@box'], wait: '@box' }, BAD, 0, { on: 7, wait: '@full' }) + w.note(880, 612, 'Real runs (qwen3.5:4b)', { on: 3, wait: '@ten' });
    return { s: s };
  };

  // step 16: three rules, and two replies that they check
  S[16] = function () {
    var s = '', X = 96, W = 1088, Y = 108, HD = 92, H = 66, C1 = 506, C2 = 850, y = function (i) { return Y + HD + 2 + i * H + H / 2; }, IY = 432;
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 0 })) + w.txt(X + 26, Y + 40, 'The rules of Helen', { on: 0 }, B);
    [['1. Is the amount above zero?', 3, '@is'], ['2. Is the date a real date?', 3, '@is#2'], ['3. Are both in the message?', 4, '@message']].forEach(function (r, i) {
      if (i) s += part('<path d="M' + (X + 24) + ',' + (y(i) - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y(i) - 25) + '" width="370" height="50" rx="8"/>' + text(X + 26, y(i) + 8, r[0]), KP({ on: r[1], now: [r[1] + r[2], i === 2 ? '5@third' : i === 1 ? '7@second' : '3@is'], wait: r[2] }));
    });
    var head = function (x, a, b, o) { return part('<rect class="hl" x="' + (x - 14) + '" y="' + (Y + 8) + '" width="320" height="76" rx="8"/>' + text(x, Y + 37, a, B) + text(x, Y + 71, b, { c: 'k' }), KP(o)); };
    var res = function (x, i, ok, tx, o) { return part((ok ? k.tick(x + 10, y(i)) : k.xmark(x + 10, y(i))) + text(x + 36, y(i) + 8, tx, { s: ok ? w.G.s : w.BAD.s }), KP(o)); };
    s += head(C1, 'The question', '400.0 and 2019-06-23', { on: 1, now: ['5@amount'], wait: '@values' }) + res(C1, 0, 1, 'Yes', { on: 5, wait: '@amount' }) + res(C1, 1, 1, 'Yes', { on: 5, wait: L(5, '@amount') + 250 }) + res(C1, 2, 0, 'No: stop', { on: 5, wait: '@not' });
    s += head(C2, 'Pay 120.50 next Friday', '120.5 and “next Friday”', { on: 6, now: ['6@reply', '7@friday'], wait: '@second' }) + res(C2, 0, 1, 'Yes', { on: 7, wait: '@puts' }) + res(C2, 1, 0, 'No: stop', { on: 7, wait: '@second' }) + res(C2, 2, 1, 'Yes', { on: 7, wait: L(7, '@second') + 300 });
    s += w.ide(X, IY, W, 152, 'business_rules.py', { on: 2, now: ['2@rules'], wait: '@writes' }) + w.src(X + 12, IY + 78, W - 24, 21, C.k('if') + ' ' + C.s('f"{') + 'req.amount:g' + C.s('}"') + ' ' + C.k('not in') + ' message:', { on: 2, now: ['5@third'], wait: '@three' }) + w.src(X + 12, IY + 116, W - 24, 22, '    problems.' + C.f('append') + '(' + C.s('"amount is not in the message"') + ')', { on: 2, now: ['5@stops'], wait: L(2, '@three') + 250 });
    s += w.note(X, 620, 'Real replies on our computer (qwen3.5:4b)', { on: 5, wait: '@amount' });
    return { s: s };
  };

  // step 17: the two tables, the test, and its real result
  S[17] = function () {
    k.dir = 'bills';
    var s = '', X = 96, R = 440, RW = 744, Y = 106, IY = 304, IW = 762, TX = 878, TW = 306, ln = function (i, h, o) { return w.src(X + 12, IY + 78 + i * 38, IW - 24, i + 1, h, o); };
    s += t.db(X, Y, 316, 168, 'payments', [['amount', 24], ['date', 150]], { on: 0, now: ['6@payments'] }) + w.txt(X + 24, Y + 128, '120.5', { on: 0 }) + w.txt(X + 150, Y + 128, '2026-11-20', { on: 0 });
    s += t.db(R, Y, RW, 168, 'review', [['message', 24], ['problem', 420]], { on: 2, now: ['2@table', '2@review'], wait: '@table' }) + part('<rect class="hl" x="' + (R + 12) + '" y="' + (Y + 97) + '" width="' + (RW - 24) + '" height="44" rx="8"/>' + text(R + 24, Y + 128, 'What is the capital of …') + text(R + 420, Y + 128, 'amount is not in the …', w.BAD), KP({ on: 2, now: ['6@reply'], wait: '@review' }));
    s += part('<rect class="bad" x="' + R + '" y="' + (Y + 40) + '" width="430" height="58" rx="18"/>' + text(R + 24, Y + 77, 'A reply with a problem: where to?', w.BAD), KP({ on: 1, off: '2@table', wait: '@reply' }));
    s += w.txt(R + 24, Y + 138, 'amount 400.0, date 2019-06-23: invented', { on: 1, off: '2@table', now: ['1@problem'], wait: '@problem' }, w.BAD);
    s += w.ide(X, IY, IW, 250, 'test_save_reply.py', { on: 3, now: ['3@test'], wait: '@test' }) + ln(0, C.k('def') + ' ' + C.f('test_no_bill') + '():', { on: 3, wait: '@test' }) + ln(1, '    db = open_db(' + C.s('":memory:"') + ')', { on: 3, wait: L(3, '@test') + 200 }) + ln(2, '    ' + C.k('assert') + ' save(db, ' + C.s('"What is the capital of Australia?"') + ',', { on: 4, now: ['4@gives'], wait: '@test' }) + ln(3, '                reply(' + C.n('400.0') + ', ' + C.s('"2019-06-23"') + ')) == ' + C.s('"review"'), { on: 4, now: ['4@four', '4@review'], wait: '@four' });
    s += w.term(TX, IY, TW, 140, 'Shortened', { on: 5, now: ['5@runs'], wait: '@runs' }) + w.typ('ty17', TX + 12, IY + 70, TW - 24, '$ uv run pytest', { on: 5, now: ['5@pytest'], wait: '@runs' }, L(5, '@tests', 0), 46) + w.cmd(TX + 12, IY + 108, TW - 24, '2 passed in 0.56s', { on: 5, now: ['5@pass'], wait: '@both' });
    s += w.ok(X + 12, 600, { on: 6, wait: '@bill' }) + w.txt(X + 36, 608, 'Each bill: payments', { on: 6, wait: '@bill' }, w.G) + w.ok(X + 320, 600, { on: 6, wait: '@doubtful' }) + w.txt(X + 344, 608, 'Each doubtful reply: review', { on: 6, wait: '@doubtful' }, w.G);
    s += w.who('Helen', TX + 62, 566, 1.12, { on: 3, now: ['3@helen', '5@she'], wait: '@helen' }) + part(k.halo(TX + 218, 566, 36, 17) + k.draw('Figure', TX + 218, 566, 1.12, { pose: 'phone', top: '#6484B4', topD: '#4D6C9A', hair: '#33302F', skin: '#8F6750', skinD: '#7C5743' }) + label(TX + 218, 606, 'A person looks'), { on: 2, now: ['2@person', '6@person'], wait: '@person' });
    return k.typed({ s: s }, 6);
  };

  // step 18: three addresses of one server, and the loop with the error text
  S[18] = function () {
    var s = '', X = 96, W = 620, R = 760, RW = 424, Y = 106, LY = 330;
    s += w.win(X, Y, W, 208, 'Our server: three web addresses', 'ollama', { on: 0, now: ['1@server', '2@server'] });
    [['/v1/chat/completions', 1], ['/v1/responses', 1], ['/v1/messages', 0]].forEach(function (q, i) { var y = Y + 84 + i * 46, o = { on: 2, wait: L(2, '@three') + i * 200 }; s += w.chip(X + 24, y, 270, q[0], o) + w.txt(X + 316, y + 8, 'schema', o, { c: 'k' }) + (q[1] ? w.ok(X + 420, y, { on: 2, wait: '@addresses+700' }) + w.txt(X + 444, y + 8, '10 of 10', { on: 2, wait: '@addresses+700' }, w.G) : w.no(X + 420, y, { on: 2, wait: '@ignored' }) + w.txt(X + 444, y + 8, '0 of 10', { on: 2, wait: '@ignored' }, w.BAD)); });
    s += t.duo(R, Y, RW, 'The reply: normal text', 'No error comes', { on: 3, now: ['3@normal', '3@error'], wait: '@normal' }, BAD, 0, { on: 3, wait: '@no' });
    s += t.duo(R, Y + 114, RW, 'Pydantic finds it', 'The shape is wrong', { on: 4, now: ['4@pydantic'], wait: '@pydantic' }, GREEN, 0, { on: 4, wait: '@shape' });
    // the loop
    s += w.block(X, LY + 30, 250, 72, 'Your code', CLS[0], CLS[1], { on: 5, now: ['5@code'], wait: '@code' }, 'source') + w.block(X + 838, LY + 30, 250, 72, 'Model', '#EDF1F8', '#8DA3C4', { on: 5, now: ['5@model'], wait: '@model' }, 'llm');
    s += w.ar('M356,' + (LY + 50) + ' H912', [924, LY + 50], { on: 5, now: ['5@sends'], wait: '@sends' }, BAD) + part(text(640, LY + 38, 'The error text', { a: 'middle' }), KP({ on: 5, wait: '@error' })) + w.ar('M924,' + (LY + 84) + ' H368', [356, LY + 84], { on: 5, now: ['5@tries'], wait: '@tries' }, GREEN, { a: 180 }) + part(text(640, LY + 114, 'A new reply', { a: 'middle' }), KP({ on: 5, wait: '@again' }));
    [['Reply 1', '3 fields wrong', '@three', BAD], ['Reply 2', '1 field wrong', '@reply#2', BAD], ['Reply 3', 'Right', '@reply#3', GREEN]].forEach(function (q, i) { var x = X + i * 380; s += t.duo(x, 482, 328, q[0], q[1], { on: 6, now: ['6' + q[2]], wait: q[2] }, q[3], q[3] === GREEN ? w.G : w.BAD) + (i ? w.ar('M' + (x - 44) + ',529 H' + (x - 22), [x - 10, 529], { on: 6, wait: q[2] }) : ''); });
    s += w.note(X, 620, 'Real runs on our computer (qwen3.5:4b)', { on: 2, wait: '@ignored' }) + part(label(0, 618, 'Stop after 3 tries', null, { right: 1184 }), { on: 7, now: ['7@three'], wait: '@three' });
    return { s: s };
  };

  // step 19: three questions from top to bottom, and the best choice at the right
  S[19] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Does code read the reply?', 'Or does a person read it?', 'No', 'Normal text', 'A person can read it', 2, 3, '@code', '@not', '@text', GREEN],
      ['Is the data in a fixed form?', 'For example, a file from a bank', 'Yes', 'Normal code, no model', 'The same result each time', 4, 5, '@file', '@yes', '@code', GREEN],
      ['Must code act on free text?', 'For example, an email', 'Yes', 'Send a schema', 'And check the values with rules', 6, 7, '@email', '@yes', '@check', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['Yes', 'No'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 20: two columns. Each rule has its reason under it
  S[20] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Write the class one time', 'For the call and for the check', 2, '@write', '@call'],
      ['Permit null', 'And say when to use it', 3, '@permit', '@tell'],
      ['Save the raw reply in the log', 'You need it to find a mistake', 4, '@save', '@need'],
      ['Test a message that does not fit', 'There the model invents values', 5, '@test', '@invents']]],
      ['Do not', '#F6E9E3', [
      ['Trust the shape', 'The value can still be wrong', 6, '@trust', '@shape'],
      ['Move money with no check', 'It needs a rule and a person', 7, '@move', '@rule'],
      ['Try again without a limit', 'Each try costs time', 8, '@try', '@costs'],
      ['Write names into the schema', 'A server can store the schema', 9, '@write', '@store']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 21: the whole trip, and the task for the project of the viewer
  S[21] = function () {
    var s = '', M = 252, A = 96, AW = 1088, TY = 424, v = k.studio, A1 = { x: 1088, y: M - 70, rx: -14, ry: -18 }, A2 = { x: 1088, y: M + 64, rx: -14, ry: -18 }, ov = function (P, d) { return v.on(P, { x: 0, y: -37 - d, z: -31 }); }, dive = function (P, a) { var u = ov(P, 34); return [[0, mix(u, { x: u.x - 110, o: 0 })], [a, mix(u, { x: u.x - 110, o: 0 }), v.OUT], [a + 520, u], [a + 760, u, v.IN], [a + 1150, ov(P, -36)], [a + 1200, mix(ov(P, -36), { o: 0 })]]; }, o1 = function (d, n) { return { on: 1, now: n || [], wait: d }; };
    s += w.block(A, M - 74, 136, 56, 'Email', MAIL[0], MAIL[1], { on: 0, now: ['2@email'] }, 'message') + w.block(A, M + 18, 136, 56, 'Schema', CLS[0], CLS[1], { on: 0, now: ['2@schema'] }, 'document');
    s += w.ar('M240,' + (M - 46) + ' C276,' + (M - 46) + ' 262,' + (M - 14) + ' 292,' + (M - 14), [304, M - 14], { on: 2, wait: '@go' }) + w.ar('M240,' + (M + 46) + ' C276,' + (M + 46) + ' 262,' + (M + 14) + ' 292,' + (M + 14), [304, M + 14], { on: 2, wait: '@go' });
    s += w.win(314, M - 104, 172, 208, 'Server', 'ollama', o1(200, ['2@server#2'])) + k.llm(400, M + 22, .8, 'n16', o1(300), 0) + part(text(400, M + 136, 'Holds the shape', { a: 'middle' }), KP({ on: 2, wait: '@holds' }));
    var g = function (x, a, i, o, b, o2) { return w.win(x, M - 104, 172, 208, a, i, o) + part(b.map(function (q, j) { return text(x + 86, M + 6 + j * 34, q, { a: 'middle' }); }).join(''), KP(o2)); };
    s += w.ar('M494,' + M + ' H516', [528, M], { on: 3, wait: 0 }) + g(538, 'Pydantic', 'pydantic', o1(500, ['3@pydantic']), ['Checks the', 'shape'], { on: 1, wait: 900 }) + w.ar('M718,' + M + ' H740', [752, M], { on: 3, wait: '@rules' }) + g(762, 'Rules', 'code', o1(700, ['3@rules']), ['Check the', 'values'], { on: 1, wait: 1100 });
    s += v.scene(t.slotbox('g17p', 178, 74, 62, 'payments', 130) + t.slotbox('g17r', 178, 74, 62, 'review', 130) + v.solid('g17a', '', 96, 40, 'mint', { d: 16 }) + v.solid('g17b', '', 96, 40, 'clay', { d: 16 }), o1(900), 'g17', [2200, '85% 30%']);
    s += w.ar('M942,' + (M - 20) + ' C976,' + (M - 20) + ' 952,' + (M - 72) + ' 980,' + (M - 72), [992, M - 72], { on: 4, now: ['4@good'], wait: '@goes' }, GREEN) + w.ar('M942,' + (M + 20) + ' C976,' + (M + 20) + ' 952,' + (M + 72) + ' 980,' + (M + 72), [992, M + 72], { on: 4, now: ['4@doubtful'], wait: '@doubtful' }, BAD) + part(text(1093, M + 136, 'A person looks', { a: 'middle' }), KP({ on: 4, wait: '@person' }));
    s += part(k.paper(A, TY, AW, 206, 'Your turn: one prompt in your own project', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Find “reply in JSON”', 'In a prompt of your own', 5, '@find', '@prompt'], ['Run it 20 times', 'Count the replies that work', 6, '@run', '@count'], ['Send a schema', 'Count again, check the values', 7, '@send', '@count']].forEach(function (q, i) { var x = A + 26 + i * 354; s += t.num(x + 16, TY + 104, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 112, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + (0), TY + 156, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, dy: 6, go: t.act(7, [{ id: 'g17p', at: function () { return A1; } }, { id: 'g17r', at: function () { return A2; } },
      { id: 'g17a', at: function () { return 0; }, m: { 4: function () { return dive(A1, L(4, '@goes', 0)); } } }, { id: 'g17b', at: function () { return 0; }, m: { 4: function () { return dive(A2, L(4, '@doubtful', 0)); } } }]) };
  };
})();
