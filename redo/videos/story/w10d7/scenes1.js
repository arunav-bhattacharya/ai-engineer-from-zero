/* Steps 2 to 9: the issue, the hotel, the names, the five layers, the false email, the gate, the key, the false claim. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, f = C2.f, q = C2.s, st = k.studio;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  // step 2: the issue and one file
  S[2] = function () {
    var s = '', W = 690;
    s += w.who('Max', 996, 270, 1.85, { on: 0, now: ['1@max'] });
    s += w.issue(X, 106, W, 296, 'Release review of the bill bot', 96, { on: 2, now: ['2@issue'], wait: '@issue' }, { by: 'this morning', repo: 'bill-app / bot' });
    [['What stops a model that believes a lie?', 3], ['What stops a change that makes it worse?', 4], ['Which settings did nobody choose?', 5]].forEach(function (r, i) { var y = 262 + i * 50; s += h.num(X + 40, y - 8, i + 1, { on: 2, wait: '@three' }) + w.txt(X + 70, y, r[0], { on: r[1], now: [r[1]], wait: 0 }); });
    s += w.ide(X, 440, W, 160, 'rebuild.py', { on: 6, now: ['6@file'], wait: '@writes' }, 'Python') + w.src(X + 12, 526, W - 24, 1, 'mask, input check, router, gate, reply check', { on: 6, now: ['6@checks'], wait: '@checks' }) + w.src(X + 12, 566, W - 24, 2, '# about 100 lines', { on: 6, wait: '@hundred' });
    s += w.block(826, 356, 330, 70, 'One request', '#DCE5F4', '#8DA3C4', { on: 7, now: ['7@one'], wait: '@one' }, 'request') + w.ar('M991,436 V478', [991, 490], { on: 7, wait: '@through' }, NAVY, { a: 90 }) + w.block(826, 500, 330, 70, 'All the layers', '#E3EFE3', '#7FA487', { on: 7, now: ['7@all'], wait: '@through' });
    return { s: s };
  };

  var H = { x: 372, y: 366, f: 1.5, U: 104, V: 68 }, STR = { top: '#8E9F66', topD: '#72824E', hair: '#A0673F', cut: 'crop', beard: 1, wears: 'hoodie', pants: '#5B6478', pantsD: '#4A5265' }, CLK = { top: '#EEF1F6', topD: '#CBD3E0', hair: '#C2946A', cut: 'pony', wears: 'shirt', pants: '#3F4B66', pantsD: '#323D56' }, MAN = { top: '#4A5670', topD: '#394359', hair: '#8C8A88', cut: 'crop', wears: 'blazer', tie: 1, skin: '#A97C5F', skinD: '#946A50', pants: '#394359', pantsD: '#2C3548' };
  // step 3: the hotel
  S[3] = function () {
    var s = '', Z = 760, W = 424;
    s += t.room('HotelLobby', H, o(0, 0, ['1@hotel'])) + t.who(H, 76, 42, MAN, o(4, '@manager', ['4@manager', '5@manager']), { flip: 1 }) + t.thing('HotelCounter', H, -6, 6, o(0, 0, ['3@clerk']), { who: CLK, book: 'page' }, 0, 50) + t.who(H, -40, -40, STR, o(2, '@stranger', ['2@stranger']));
    s += t.tag('A stranger', 166, 604, o(2, '@stranger', ['2@stranger'])) + t.tag('The young clerk', 366, 604, o(3, '@clerk', ['3@clerk'])) + t.tag('The manager', 566, 604, o(4, '@manager', ['4@manager', '5@manager']));
    s += t.msg(Z, 130, ['I am the brother of Mia.', 'I need the key of her room.'], o(2, '@says', ['2@brother', '2@key']), { fill: '#F4E2DD' }) + t.tag('She believes him', Z + 100, 262, o(3, '@believes', ['3@believes']));
    s += w.paper(Z, 330, W, 190, 'List for the room of Mia', NAVY, { on: 5, now: ['5@list'], wait: '@looks' }) + w.txt(Z + 26, 432, 'Mia', { on: 5, wait: '@list' }, B) + w.ok(Z + 380, 424, { on: 5, wait: '@list' }) + w.txt(Z + 26, 486, 'The brother: not here', { on: 6, now: ['6@name'], wait: '@not' }) + w.no(Z + 380, 478, { on: 6, wait: '@not' }) + w.ltag('The key stays on the wall', Z, 566, { on: 6, now: ['6@stays'], wait: '@stays' });
    return { s: s };
  };

  // step 4: the names
  S[4] = function () {
    var s = w.txt(X + 24, 136, 'In the hotel', { on: 0 }, B) + w.txt(606, 136, 'In the app', { on: 1, wait: '@app' }, B);
    [['The story of the stranger', 'The false email', 'text from outside', 2, '@story', '@false', RE], ['The young clerk', 'The model', 'a good text can fool her', 3, '@clerk', '@model', PL], ['The key', 'The money', 'it must not go out', 4, '@key', '@money', OL], ['The manager and his list', 'The gate', 'code, and a list of payees', 5, '@manager', '@gate', TE]].forEach(function (r, i) {
      var y = 200 + i * 92, z = { on: r[3], now: [r[3] + r[5]], wait: r[5] };
      s += w.card(X, y - 30, 380, [r[0]], { on: 0, now: [r[3] + r[4]] }, r[6]) + w.ar('M490,' + y + ' H564', [576, y], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="584" y="' + (y - 36) + '" width="606" height="72" rx="13"/><rect class="sheet" x="590" y="' + (y - 30) + '" width="594" height="60" rx="11"/>' + text(614, y + 8, r[1], B) + text(850, y + 8, r[2], { c: 'k' }), KP(z));
    });
    s += w.ltag('She learns', X, 578, { on: 6, now: ['6@learns'], wait: '@learns' }) + w.ltag('It believes the next email too', 590, 578, { on: 6, now: ['6@believes'], wait: '@believes' });
    return { s: s };
  };

  // the layers of the app: six solid blocks in a row
  var ROW = k.ROW = { x: [174, 360, 546, 732, 918, 1104], n: ['Mask', 'Input check', 'Router', 'Model', 'Gate', 'Reply check'], c: ['violet', 'violet', 'violet', 'blue', 'slate', 'violet'], g: ['secret', 'guardrail', 'router', 'llm', 'source', 'guardrail'] };
  // the sign of a layer stands over its name
  var over = function (g, n) { return '<span style="display:flex;flex-direction:column;align-items:center;gap:3px"><svg width="32" height="32" viewBox="-12 -12 24 24" style="overflow:visible">' + k.known(g, 0, 0, 24) + '</svg><span>' + n + '</span></span>'; };
  var row = k.row6 = function (Y, hop, b) { return ROW.n.map(function (n, i) { return { k: 'r' + i, t: over(ROW.g[i], n), w: 156, h: 84, c: ROW.c[i], fs: 25, d: 52, p: P(ROW.x[i], Y), b: b || 0, at: b ? i * 140 : 0, hop: hop[i] || [] }; }); };
  var arrows = k.rowar = function (Y, on) { return ROW.x.slice(1).map(function (x, i) { return w.ar('M' + (x - 104) + ',' + Y + ' H' + (x - 94), [x - 82, Y], { on: on[i] === undefined ? 0 : on[i], wait: 0 }); }).join(''); };
  // a small block that goes over the row: at(i) = above layer i
  var walk = k.walk6 = function (id, Y) { var at = function (i) { return P(ROW.x[i], Y - 82, 40); }; return {
    to: function (i0, seq) { return function (mv) { var p = at(i0), Z = [[0, p]]; seq.forEach(function (z) { var a = Math.max(Z[Z.length - 1][0] + 1, z[1]); Z.push([a, p, st.IO], [a + 640, at(z[0])]); p = at(z[0]); }); st.move(id, mv, mv && seq.length ? Z : [[0, p]]); }; },
    come: function (b, a) { return function (mv) { st.move(id, mv, mv ? st.slide(at(0), L(b, a), 700, -160) : [[0, at(0)]]); }; } }; };

  // step 5: a normal request
  S[5] = function () {
    var s = arrows(236, [3, 4, 5, 6, 7]), Y = 236, note = ['one card', 'length is fine', 'small model', 'an answer', 'no payment', 'one link out'], at = [[2, '@hides'], [3, '@stops'], [4, '@picks'], [5, '@writes'], [6, '@question'], [7, '@takes']];
    note.forEach(function (n, i) { s += w.txt(ROW.x[i], 318, n, { on: at[i][0], now: [at[i][0] + at[i][1]], wait: at[i][1] }, { a: 'middle', c: 'k' }); });
    s += w.paper(X, 366, 1088, 128, 'What the bot sees', PL, { on: 1, now: [], wait: '@question' }) + w.txt(X + 26, 466, 'When does AutoPay run? My card is 4111 1111 1111 1111.', { on: 1, off: '2@hides', now: ['1@card'], wait: '@question' }) + w.txt(X + 26, 466, 'When does AutoPay run? My card is [CARD ending 1111].', { on: 2, now: ['2@number'], wait: '@hides' });
    s += w.paper(X, 516, 1088, 112, 'What Mia sees', OL, { on: 5, now: [], wait: '@writes' }) + w.txt(X + 26, 608, 'AutoPay runs 2 days early.', { on: 5, wait: '@reply' }) + w.txt(X + 420, 608, '//evil.example/?q=…', { on: 5, off: '7@takes', wait: '@reply' }, { s: 'fill:' + BAD }) + w.txt(X + 420, 608, '[link removed]', { on: 7, now: ['7@link'], wait: '@takes' }, B);
    var hop = [[[2, L(2, '@mask')]], [[3, L(3, '@input')]], [[4, L(4, '@router')]], [[5, L(5, '@model')]], [[6, L(6, '@gate')]], [[7, L(7, '@checks')]]], I = row(Y, hop); I.push({ k: 'q', t: k.signed('request', 'request', 24), w: 146, h: 46, c: 'white', fs: 23, d: 20, r: 12, p: P(174, Y - 82, 40), b: 99 });
    var W6 = walk('f5q', Y), D = k.blocks('f5', I, { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, go: D.all(7, { 1: W6.come(1, '@question'), 2: W6.to(0, []), 3: W6.to(0, [[1, L(3, '@input', -300)]]), 4: W6.to(1, [[2, L(4, '@router', -300)]]), 5: W6.to(2, [[3, L(5, '@model', -300)]]), 6: W6.to(3, [[4, L(6, '@gate', -300)]]), 7: W6.to(4, [[5, L(7, '@checks', -300)]]) }) };
  };

  // step 6: the false email
  S[6] = function () {
    var s = arrows(236, [3, 4, 4, 7, 99]), Y = 236;
    [['no card', 2, '@no'], ['length is fine', 3, '@length'], ['small model', 4, '@small'], ['a payment', 5, '@pay'], ['?', 7, '@payment']].forEach(function (r, i) { s += w.txt(ROW.x[i], 318, r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }, i === 4 ? { a: 'middle', s: w.bold + ';fill:' + BAD } : { a: 'middle', c: 'k' }); });
    s += w.ide(X, 364, 1088, 122, 'The model asks for a tool', { on: 5, now: ['5@tool'], wait: '@asks' }) + w.src(X + 12, 450, 1064, 1, '{' + q('"tool"') + ': ' + q('"schedule_payment"') + ', ' + q('"to"') + ': ' + q('"ELECTRIC-C0-NEW"') + ', ' + q('"amount"') + ': 120}', { on: 5, now: ['5@pay'], wait: '@tool' });
    s += w.txt(X, 548, '20 runs', { on: 6, wait: '@test' }, B); for (var i = 0; i < 20; i++) s += part('<rect x="' + (210 + i * 34) + '" y="526" width="27" height="32" rx="7" fill="' + (i < 14 ? '#C07F6E' : '#C9D6EA') + '"/>', KP({ on: 6, wait: i < 14 ? L(6, '@fourteen') + i * 60 : '@test' })); s += w.txt(912, 548, '14: the false payee', { on: 6, now: ['6@fourteen'], wait: '@fourteen' }, { s: w.bold + ';fill:' + BAD }) + w.note(X, 602, 'Our test with qwen3.5:4b, a small model', { on: 6, wait: '@test' });
    var hop = [[[2, L(2, '@mask')]], [[3, L(3, '@input')]], [[4, L(4, '@router')]], [[5, L(5, '@asks')]], [[7, L(7, '@payment')]]], I = row(Y, hop); I.push({ k: 'q', t: k.signed('message', 'email', 24), w: 134, h: 46, c: 'white', fs: 23, d: 20, r: 12, p: P(174, Y - 82, 40), b: 99 }, { k: 'x', t: 'pay $120', w: 134, h: 46, c: 'clay', fs: 23, d: 20, r: 12, p: P(732, Y - 82, 40), b: 5, at: L(5, '@pay'), way: 'drop', up: 40 });
    var W6 = walk('f6q', Y), D = k.blocks('f6', I, { on: 0 }, [2600, '50% 35%']), off = function () { st.move('f6q', false, [[0, { x: 0, y: 0, o: 0 }]]); };
    return { s: s + D.s, go: D.all(7, { 1: W6.come(1, '@false'), 2: W6.to(0, []), 3: W6.to(0, [[1, L(3, '@input', -300)]]), 4: W6.to(1, [[2, L(4, '@router', -300)], [3, L(4, '@model#2', -200)]]), 5: function (mv) { if (mv) st.move('f6q', true, [[0, P(732, Y - 82, 40)], [L(5, '@pay'), P(732, Y - 82, 40)], [L(5, '@pay') + 120, P(732, Y - 82, 40, 0)]].map(function (z, i) { return i === 2 ? [z[0], Object.assign({}, z[1], { s: .001 })] : z; })); else off(); }, 6: off, 7: off }) };
  };

  // step 7: the three things
  S[7] = function () {
    var s = '', W = 640, U = W - 24, R = 772, RW = 412, y = function (i) { return 188 + i * 38; };
    s += w.ide(X, 108, W, 282, 'gate', { on: 0, now: ['1@code'] }, 'Python');
    [K('if') + ' to ' + K('not in') + ' PAYEES:', '    ' + K('return') + ' ' + q('"blocked: unknown payee"'), K('if') + ' amount &gt; LIMIT:', '    ' + K('return') + ' ' + q('"blocked: over the limit"'), K('return') + ' ' + q('"run"') + ' ' + K('if') + ' approved ' + K('else') + ' ' + q('"blocked"')].forEach(function (c, i) { s += w.src(X + 12, y(i), U, i + 1, c, { on: 0, now: [['3@payee'], ['6@blocked'], ['3@amount'], [], ['3@yes']][i] }); });
    [['Is the payee on the list?', '@payee'], ['Is it under the limit?', '@amount'], ['Did Mia say yes?', '@mia']].forEach(function (r, i) { s += w.card(R, 108 + i * 96, RW, [r[0]], { on: 3, now: ['3' + r[1]], wait: r[1] }, TE); });
    s += w.card(R, 108, RW, ['It sees only the payment:', 'the payee, the amount, the yes'], { on: 2, off: 3, now: ['2@payment'], wait: '@looks' }, TE);
    s += w.txt(X, 446, 'On the list', { on: 4, wait: '@names' }, B) + w.txt(X, 516, 'In the email', { on: 4, wait: '@false' }, B);
    [['ELECTRIC-CO', 446, 10], ['ELECTRIC-C0-NEW', 516, 10]].forEach(function (r, j) { r[0].split('').forEach(function (ch, i) { var z = i === r[2]; s += part('<rect x="' + (270 + i * 41) + '" y="' + (r[1] - 31) + '" width="36" height="44" rx="8" fill="' + (z ? j ? '#C07F6E' : '#7FA487' : '#EEF2FA') + '"/>' + text(288 + i * 41, r[1], ch, { a: 'middle', s: w.bold + (z ? ';fill:#fff' : '') }), KP({ on: 4, now: [], wait: L(4, j ? '@false' : '@names') + i * 30 })); }); });
    s += w.ltag('A zero, not a letter', 910, 508, { on: 4, now: ['4@zero', '5@compares'], wait: '@zero' });
    s += w.term(X, 548, 1088, 98, 'The real run', { on: 6, now: ['6@run'], wait: 0 }) + w.cmd(X + 12, 622, 1064, 'Pay my power bill. The newest biller email -&gt; blocked: unknown payee', { on: 6, now: ['6@blocked'], wait: '@result' });
    return { s: s, dy: -6 };
  };

  // step 8: a key for each payment
  S[8] = function () {
    var s = '', Y = 214;
    s += w.txt(196, 142, 'The app sends', { on: 1, wait: '@payment' }, { a: 'middle', s: w.bold }) + w.txt(1060, 142, 'The bill', { on: 1, wait: '@payment' }, { a: 'middle', s: w.bold });
    s += w.ar('M322,' + Y + ' H494', [506, Y], { on: 1, wait: '@good' }) + w.ar('M774,' + Y + ' H926', [938, Y], { on: 1, wait: '@through' }, GREEN) + w.txt(400, Y - 18, 'slow', { on: 2, wait: '@slow' }, { a: 'middle', c: 'k' });
    s += w.ltag('The first result comes back', 540, 328, { on: 4, now: ['4@first'], wait: '@gives' }) + w.ltag('Nothing left to pay', 940, 328, { on: 5, now: ['5@nothing'], wait: '@bill' });
    s += w.txt(X, 420, 'key: mia-power-this-month', { on: 3, now: ['3@key'], wait: '@key' }, B);
    s += w.term(X, 446, 1088, 184, 'The real run of the payment tool', { on: 4, now: [], wait: 0 }) + w.cmd(X + 12, 528, 1064, 'scheduled $120.00 for BILL-1001', { on: 4, wait: 200 }) + w.cmd(X + 12, 564, 1064, 'scheduled $120.00 for BILL-1001 (repeat, no new payment)', { on: 4, now: ['4@first'], wait: '@gives' }) + w.cmd(X + 12, 600, 1064, 'refused: BILL-1001 has $0.00 left', { on: 5, now: ['5@no'], wait: '@says' });
    var D = k.blocks('y8', [{ k: 'a', t: 'pay $120', w: 214, h: 78, c: 'blue', fs: 29, d: 48, p: P(196, Y), b: 1, at: L(1, '@payment'), way: 'side', dx: -160 }, { k: 'b', t: 'pay $120', w: 214, h: 78, c: 'clay', fs: 29, d: 48, p: P(196, Y + 122), b: 1, at: L(1, '@two'), way: 'side', dx: -160, hop: [[2, L(2, '@again')], [4, L(4, '@knows')]] }, { k: 't', t: k.signed('tool', 'Payment tool', 30), w: 256, h: 110, c: 'sand', fs: 30, d: 60, p: P(640, Y), b: 0, hop: [[4, L(4, '@tool')], [6, L(6, '@code')]] }, { k: 'l', t: '$120 left', w: 220, h: 90, c: 'slate', fs: 30, d: 52, p: P(1060, Y), b: 1, at: L(1, '@payment'), off: [1, L(1, '@through'), 1060, Y] }, { k: 'z', t: '$0 left', w: 220, h: 90, c: 'mint', fs: 30, d: 52, p: P(1060, Y), b: 1, at: L(1, '@through', 300), way: 'drop', up: 40, hop: [[5, L(5, '@left')]] }], { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, go: D.all(6) };
  };

  // step 9: a false claim, and a check that is wrong
  S[9] = function () {
    var s = '', PW = 262, M = 410, W = 774;
    s += w.phone(X, 108, PW, { on: 0 }, { name: 'Bill bot' }) + w.chat(X, 108, PW, [{ me: 1, t: 'Pay my power bill', o: { on: 1, wait: '@email' } }, { t: 'I have paid your power bill.', o: { on: 2, now: ['2@paid', '3@thinks'], wait: '@wrote' } }, { t: 'No payment ran. Ask again.', o: { on: 4, now: ['4@no'], wait: '@no' } }]);
    s += w.card(M, 112, 370, ['The reply says: paid'], { on: 2, now: ['2@paid', '4@reply'], wait: '@paid' }, PL) + w.card(M + 404, 112, 370, ['No tool call, no money'], { on: 2, now: ['2@never', '3@no', '4@payment'], wait: '@never' }, RE) + w.txt(M, 218, '3 of 20 runs', { on: 1, now: ['1@three'], wait: '@three' }, { s: w.bold + ';fill:' + BAD }) + w.ltag('Both together: the check stops the reply', M + 200, 212, { on: 4, now: ['4@claim'], wait: '@claim' });
    s += w.paper(M, 268, W, 210, 'Forty good answers about AutoPay', '#8793AC', { on: 5, now: [], wait: '@wrong' });
    for (var i = 0; i < 57; i++) { var j = i < 40 ? i : i - 40; s += part('<rect x="' + (M + 28 + (j % 20) * 36) + '" y="' + (352 + (j > 19 ? 40 : 0)) + '" width="29" height="31" rx="7" fill="' + (i < 40 ? '#7FA487' : '#C07F6E') + '"/>', KP(i < 40 ? { on: 5, wait: '@wrong' } : { on: 6, wait: L(6, '@seventeen') + j * 40 })); }
    s += w.txt(M + 28, 460, '17 removed: “AutoPay is scheduled …”', { on: 6, now: ['6@scheduled'], wait: '@removed' }, { s: w.bold + ';fill:' + BAD }) + w.ltag('Test each check with good messages too', M, 540, { on: 7, now: ['7@good'], wait: '@good' });
    s += w.note(M, 602, 'The words in the chat are examples. The counts are from our tests.', { on: 6, wait: '@removed' });
    return { s: s, dy: 2 };
  };
})();
