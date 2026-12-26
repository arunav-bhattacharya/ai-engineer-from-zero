/* Steps 1 to 8: the wrong rule, the hotel (steps 3 to 5), the size of the text, the three words of RAG */
(function () {
  var k = KIT, S = k.S, t = k.h5, w = k.work, h = k.hw, KP = w.KP, C2 = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, IO = 'ease-in-out';
  // the pages as small rectangles: m in rows of c, from (x, y)
  function pages(x, y, m, c, w, h, g, f) { for (var i = 0, s = ''; i < m; i++) s += '<rect x="' + (x + (i % c) * (w + g)).toFixed(1) + '" y="' + (y + Math.floor(i / c) * (h + g)).toFixed(1) + '" width="' + w + '" height="' + h + '" rx="' + Math.min(2.4, w / 4) + '" fill="' + (f || '#C9D3E6') + '"/>'; return s; }

  // step 2: the issue, the chat, the help page
  S[2] = function () {
    var s = '', PX = 88, X = 356, W = 420, DX = 804, DW = 384;
    s += w.phone(PX, 106, 238, { on: 0, now: ['1@chat'] }) + w.chat(PX, 106, 238, [{ me: 1, t: 'What if my payment day is a holiday?', o: { on: 1, wait: '@developer' } }, { t: 'On the next business day', o: { on: 1, now: ['5@wrong'], wait: '@bill' } }]);
    s += w.who('Leo', 930, 470, 2.4, { on: 0, off: '4@opens', now: ['1@leo'] });
    s += w.issue(X, 106, W, 266, 'Wrong holiday rule', 48, { on: 2, now: ['2@issue'], wait: '@problem' }, { by: 'today', repo: 'bill-app / support' }) + w.comment(X + 16, 236, W - 32, 'support', [['Chat', 'the next day', { on: 2, now: ['5@wrong'], wait: '@github' }, '#8E4636'], ['Help page', 'the day before', { on: 5, now: ['5@right'], wait: '@rule' }, '#4C7A57']], { on: 2, wait: '@github' });
    s += w.win(X, 396, W, 150, 'AutoPay', 'bill', { on: 3, now: ['3@autopay'], wait: '@autopay' }) + w.txt(X + 24, 490, 'The app pays the bill,', { on: 3, wait: '@pays' }) + w.txt(X + 24, 522, 'without a click', { on: 3, wait: '@without' });
    s += w.paper(DX, 106, DW, 300, 'Help page: AutoPay', '#5B7195', { on: 4, now: ['4@page'], wait: '@opens+350' }) + w.txt(DX + 24, 212, 'AutoPay runs 2 days before', { on: 4, wait: '@runs' }) + w.txt(DX + 24, 246, 'the due date.', { on: 4, wait: '@due' }) + w.txt(DX + 24, 304, 'On a holiday:', { on: 5, wait: '@holiday' }) + w.row(DX, 352, DW, 'the business day before', '', { on: 5, now: ['5@right'], wait: '@holiday' });
    return { s: s, dy: 4 };
  };

  // step 3: what the model knows
  S[3] = function () {
    var s = '', X = 96;
    s += t.model(1052, 226, 1, 'm2', { on: 0, now: ['1@model', '6@model'] }, 'Language model') + part(k.paper(X, 106, 370, 236, 'Text for the training', '#5B7195') + t.lines(X + 24, 182, 326, 6, 24, '#C9D3E6'), KP({ on: 2, wait: '@learned' })) + w.ar('M478,300 H916', [928, 300], { on: 2, wait: '@text' });
    s += part('<path d="M492,112 V262" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round"/>' + label(0, 128, 'Ends at one date', null, { left: 508 }), { on: 2, now: ['2@ends'], wait: '@ends' });
    s += t.block(508, 176, 350, 56, 'Help pages of this app', t.IN, { on: 3, now: ['3@help'], wait: '@help' }) + w.no(884, 204, { on: 3, wait: '@not' });
    s += part(label(0, 352, 'The usual rule of other companies', null, { left: 510 }), { on: 4, now: ['4@usual'], wait: '@usual' });
    s += part(text(X, 440, '10 tries, 10 times the same rule: “… the next business day.”', B), KP({ on: 5, wait: '@asked' })) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return part(t.res(X + i * 110, 484, 96, 'next', NAVY), KP({ on: 5, wait: L(5, '@ten', 0) + i * 110 })) + part(t.res(X + i * 110, 484, 96, 0, BAD), KP({ on: 5, wait: L(5, '@wrong', 0) + i * 60 })); }).join('');
    s += part(label(0, 552, '“Be correct” gives it no page', null, { left: X }), { on: 6, now: ['6@instruction'], wait: '@correct' }) + part(t.small(X, 622, 'Real run of a small model on our computer'), KP({ on: 5, wait: '@small' }));
    return { s: s, go: { 1: function (mv) { k.pulse('m2', mv, [L(1, '@writes', 0)]); } } };
  };

  // step 4: one page, or a binder
  S[4] = function () {
    var s = '', X = 690, R = [['Breakfast', '7:00 to 10:00'], ['Check-out', 'until 11:00'], ['Quiet hours', 'from 22:00'], ['Parking', 'behind the house']], y = function (i) { return 194 + i * 46; }, a = L(3, '@reads', 0);
    s += t.lobby({ on: 0 }, { rows: 1, hour: 250, min: 60 }) + t.counter({ on: 0, off: 2, now: ['1@receptionist'] }, { who: t.REC }) + t.counter({ on: 2, off: 4, now: ['3@receptionist'], wait: 0 }, { who: t.REC, book: 'page' }) + t.counter({ on: 4, off: '5@opens', now: ['4@binder'], wait: 0 }, { who: t.REC, book: 'binder', h: 14 }) + t.counter({ on: 5, now: ['5@receptionist'], wait: '@opens' }, { who: t.REC, book: 'open', on: 2, h: 12 }) + t.guest({ on: 3, now: ['3@guest', '6@guest'], wait: 0 });
    s += t.tag('New receptionist', -14, 14, 96, { on: 1, now: ['1@receptionist', '3@receptionist'], wait: '@receptionist' }) + t.tag('“When is check-out?”', 10, -34, 344, { on: 3, now: ['3@asks'], wait: '@asks' });
    s += part(draw('GuestHouse', 940, 440, 2.6), KP({ on: 1, off: '2@rules', wait: '@hotel' }));
    s += part(k.paper(X, 106, 500, 270, 'Guest house: one page of rules', '#5B7195') + R.map(function (r, i) { return text(X + 28, y(i) + 7, r[0], B) + text(X + 200, y(i) + 7, r[1]); }).join(''), KP({ on: 2, off: 4, wait: '@rules' })) + part('<rect id="r3" x="' + (X + 14) + '" y="' + (y(0) - 23) + '" width="472" height="44" rx="7" fill="' + NAVY + '" fill-opacity=".12"/>', KP({ on: 3, off: 4, wait: '@reads' }));
    s += part('<ellipse class="halo" cx="900" cy="236" rx="142" ry="70"/>' + draw('Binder', 900, 236, 3.2, { h: 20 }), { on: 4, off: '5@opens', now: ['4@binder'], wait: '@large+500' }) + part(draw('Binder', 900, 236, 3.2, { h: 16, open: 1, on: 2, mark: 1 }), KP({ on: 5, wait: '@opens' })) + part(label(0, 350, 'Too much for one question', null, { left: X }), { on: 4, off: '5@opens', now: ['4@nobody'], wait: '@nobody' }) + part(label(0, 350, 'One tab for each topic', null, { left: X }), { on: 5, now: ['5@tab'], wait: '@opens' });
    s += part(k.paper(X, 396, 500, 140, 'The page: departure', '#5B7195'), KP({ on: 5, wait: '@page' })) + w.row(X, 506, 500, 'Check-out', 'until 11:00', { on: 5, now: ['6@answer'], wait: '@page' });
    s += part(label(0, 612, 'Small: read all of it', null, { left: X }), { on: 3, off: 4, now: ['3@full'], wait: '@full' }) + part(label(0, 584, 'Large: the right page', null, { left: X }), { on: 5, now: ['5@right'], wait: '@right' }) + part(label(0, 584, 'He sees it too', null, { left: 1019 }), { on: 6, now: ['6@guest'], wait: '@guest' });
    return { s: s, go: { 3: function (mv) { var p = [[0, [0, 0], 1], [a + 200, [0, 0], 1, IO]], i; for (i = 1; i < 4; i++) p.push([a + 200 + i * 500, [0, 46 * i], 1, IO]); p.push([a + 2200, [0, 46], 1]); k.fly('r3', mv, p); } } };
  };

  // step 5: the course
  S[5] = function () {
    var s = '', X = 690, at = function (u, v) { var q = PRO.Q(0, 0, u, v, 0); return [340 + 1.4 * q[0], 392 + 1.4 * q[1]]; }, one = function (u, v, f) { var p = at(u, v); return k.halo(p[0], p[1], 30, 15) + draw('Figure', p[0], p[1], 1.4, Object.assign({}, f)); }, tr = { top: '#4C6A63', topD: '#3A524C', hair: '#3A2E28', pose: 'raise' }, row = function (i, ok, tt) { return (ok ? k.tick(X + 36, 192 + i * 44) : k.cross(X + 38, 192 + i * 44)) + text(X + 62, 200.2 + i * 44, tt); };
    s += part(draw('Classroom', 340, 392, 1.4, { hour: 300, min: 0 }), KP({ on: 0 })) + part(one(-6, 38, tr), { on: 0, now: ['1@course'] }) + part(one(-60, -20, t.OLD) + one(-24, -28, t.MAN) + one(12, -36, t.REC), { on: 0, now: ['2@staff', '4@nobody'] });
    var p1 = at(-6, 38), p2 = at(12, -36); s += part(label(0, 612, 'Service course', null, { left: 96 }), { on: 1, now: ['1@course'], wait: '@course' }) + part(label(0, 612, 'Trainer', [p1[0] + 4, p1[1]], { left: 420, from: [450, 592] }), { on: 1, now: [], wait: '@course' }) + part(label(0, 612, 'Staff', [p2[0], p2[1]], { left: 296, from: [326, 592] }), { on: 2, now: ['2@staff'], wait: '@staff' });
    s += part(k.paper(X, 106, 500, 200, 'The course teaches', '#6F9A6B'), KP({ on: 2, wait: '@learns' })) + part(row(0, 1, 'how to greet a guest'), KP({ on: 2, wait: '@greet' })) + part(row(1, 1, 'how to stay calm with an angry guest'), KP({ on: 2, wait: '@calm' }));
    s += part(label(0, 350, 'The same friendly service for each guest', null, { left: X }), { on: 3, now: ['3@same'], wait: '@same' }) + part(k.paper(X, 396, 500, 132, 'The course does not teach', '#C07F6E') + k.cross(X + 38, 484) + text(X + 62, 492.2, 'the prices of today'), KP({ on: 4, wait: '@prices' }));
    s += part(label(0, 584, 'A new price: a new page', null, { left: X }), { on: 5, now: ['5@page'], wait: '@page' });
    s += part(draw('Binder', 1090, 590, 1.5, { h: 12, open: 1, on: 2, mark: 1 }), KP({ on: 5, wait: '@price' })) + part('<g id="np">' + draw('Sheet', 1112, 572, 1.1) + '</g>', KP({ on: 5, wait: '@page' }));
    return { s: s, go: { 5: function (mv) { var a = L(5, '@page', 0); k.fly('np', mv, [[0, [70, -40], 1], [a, [70, -40], 1, IO], [a + 900, [0, 0], 1]]); } } };
  };

  // step 6: three ways, side by side
  S[6] = function () {
    var s = '', Y = [212, 352, 492], N = ['One page', 'A binder with tabs', 'A course'], M = [['All documents in the prompt', 'Long context', 2, 3], ['Only the right pages in it', 'RAG', 4, 5], ['Train the model with examples', 'Fine-tuning', 6, 7]], fig = function (x, y, f) { return draw('Figure', x, y, 1.05, Object.assign({}, f)); };
    var O = [draw('Sheet', 190, 212, 2.6), draw('Binder', 190, 348, 1.9, { h: 12, open: 1, on: 2, mark: 1 }), fig(140, 522, { top: '#4C6A63', topD: '#3A524C', hair: '#3A2E28', pose: 'raise' }) + fig(196, 528, t.REC) + fig(240, 528, t.OLD)], w2 = ['2@one', '4@binder', '6@course'];
    s += part(text(96, 134, 'In the hotel', B), KP({ on: 0 })) + part(text(620, 134, 'For a model', B), KP({ on: 1, wait: '@model' })) + part(text(1024, 134, 'Its name', B), KP({ on: 1, wait: '@name' }));
    s += Y.map(function (y, i) { return part('<ellipse class="halo" cx="190" cy="' + (y + 6) + '" rx="100" ry="48"/>' + O[i], { on: 0, now: [w2[i]] }) + part(label(0, y, N[i], null, { left: 306 }), { on: 0, now: [w2[i]] }) + w.ar('M556,' + y + ' H596', [608, y], { on: M[i][2], wait: ['@put', '@puts', '@train'][i] }) + t.block(620, y - 29, 380, 58, M[i][0], [t.SYS, t.IN, t.AC][i], { on: M[i][2], now: [M[i][2] + ['@put', '@puts', '@train'][i]], wait: ['@put', '@puts', '@train'][i] }) + part(label(0, y, M[i][1], null, { left: 1024 }), { on: M[i][3], now: [M[i][3] + '@this'], wait: 200 }); }).join('');
    s += part(text(96, 610, 'The difference', B) + text(290, 610, 'The receptionist turns the pages.'), KP({ on: 8, wait: '@receptionist' })) + part(label(0, 602, 'In RAG, your code does it', null, { left: 720 }), { on: 8, now: ['8@code'], wait: '@rag' });
    return { s: s };
  };

  // step 7: it fits
  S[7] = function () {
    var s = '', X = 96, Z = 960 / 200000;
    s += part(pages(X, 116, 60, 20, 16, 22, 6), KP({ on: 0 })) + part(label(0, 232, 'All in the prompt?', null, { left: X }), { on: 1, off: 3, now: ['1@prompt'], wait: '@can' }) + part(label(0, 232, 'Help center: 60 pages', null, { left: X }), { on: 3, now: ['3@sixty'], wait: '@help' });
    s += part(label(0, 232, 'Token: a small piece of a word', null, { left: 590 }), { on: 2, now: ['2@tokens'], wait: '@tokens' }) + part(text(590, 158, '60 pages'), KP({ on: 3, wait: '@sixty' })) + part(text(706, 158, '× 800 tokens'), KP({ on: 3, wait: '@eight' })) + part(text(864, 158, '= 48,000 tokens', B), KP({ on: 4, wait: '@forty' }));
    s += part('<path d="M' + X + ',400 H1190" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 2, wait: '@size' })) + part(t.bar(X, 366, 48000 * Z, t.IN, 44) + text(X + 48000 * Z + 16, 374.2, '48,000', B), KP({ on: 4, wait: '@forty' })) + part('<path d="M' + (X + 960) + ',318 V418" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round"/>' + label(X + 960, 300, 'Line: 200,000 tokens'), { on: 5, now: ['5@two'], wait: '@line' }) + part(t.small(X + 960, 444, 'from Anthropic', 'middle'), KP({ on: 5, wait: '@line' }));
    s += w.ok(X + 12, 508, { on: 6, wait: '@everything' }) + w.txt(X + 40, 516.2, 'Under the line: put all of it in the prompt', { on: 6, wait: '@everything' }, B) + w.ok(X + 12, 560, { on: 6, wait: '@search' }) + w.txt(X + 40, 568.2, 'No search to build', { on: 6, wait: '@search' });
    return { s: s };
  };

  // step 8: it does not fit
  S[8] = function () {
    var s = '', X = 96, Z = 1094 / 8000000;
    s += part(pages(X, 116, 1000, 100, 3.4, 9, 1.4), KP({ on: 0 })) + part(label(0, 260, 'Rules for disputes', null, { left: X }), { on: 1, now: ['1@disputes'], wait: '@rules' }) + part(label(0, 260, '“I did not buy this”', null, { left: 340 }), { on: 1, now: ['1@wrong'], wait: '@says' }) + part(t.small(X, 306, 'Example numbers. 1 mark = 10 pages'), KP({ on: 2, wait: '@ten' }));
    s += part(text(640, 158, '10,000 pages'), KP({ on: 2, wait: '@ten' })) + part(text(800, 158, '× 800 tokens'), KP({ on: 2, wait: '@gives' })) + part(text(640, 200, '= 8,000,000 tokens', B), KP({ on: 2, wait: '@eight' }));
    s += part(t.bar(X, 380, 8000000 * Z, '#C07F6E', 44), KP({ on: 2, wait: '@eight' })) + part('<path d="M' + (X + 200000 * Z) + ',340 V452" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round"/>' + label(0, 446, 'Line: 200,000', null, { left: X + 40 }), { on: 3, now: [], wait: '@forty' }) + part(label(0, 446, '40 times over the line', null, { left: 330 }), { on: 3, now: ['3@forty'], wait: '@forty' }) + part(label(0, 446, 'Too much for one call', null, { left: 650 }), { on: 3, now: ['3@cannot'], wait: '@cannot' });
    s += w.no(X + 12, 530, { on: 4, wait: '@pay' }) + w.txt(X + 40, 538.2, 'You pay for each token', { on: 4, wait: '@pay' }) + w.no(X + 12, 582, { on: 5, wait: '@change' }) + w.txt(X + 40, 590.2, 'New rules each week', { on: 5, wait: '@change' });
    s += h.duo(560, 512, 624, 'So Leo needs RAG', 'His code puts only the right pages in the prompt', { on: 6, now: ['6@rag'], wait: '@needs' }, '#7FA487', w.G, { on: 6, wait: '@rag' });
    return { s: s };
  };

  // step 9: the name
  S[9] = function () {
    var s = '', X = 96, Y = [234, 376, 518], W = [['Retrieval', 'find the right pieces', 2, '@retrieval', '@finds'], ['Augmented', 'add them to the prompt', 3, '@augmented', '@adds'], ['Generation', 'the model writes the answer', 4, '@generation', '@writes']], PX = 800;
    s += part(label(0, 134, 'RAG', null, { left: X }), { on: 0, now: ['1@rag'] }) + part(text(X + 92, 142.2, '= retrieval augmented generation', B), KP({ on: 1, wait: '@retrieval' }));
    s += W.map(function (q, i) { return h.num(X + 15, Y[i] + 2, i + 1, { on: 1, wait: L(1, '@retrieval', 0) + i * 350 }) + part(text(X + 46, Y[i] - 8, q[0], { s: bold + ';fill:' + NAVY }), KP({ on: q[2], wait: q[3] })) + part(text(X + 46, Y[i] + 28, q[1]), KP({ on: q[2], wait: q[4] })); }).join('');
    s += part('<rect class="hl" x="' + (PX - 270) + '" y="' + (Y[0] - 58) + '" width="172" height="116" rx="14"/><rect class="sheet" x="' + (PX - 264) + '" y="' + (Y[0] - 52) + '" width="160" height="104" rx="9"/>' + pages(PX - 248, Y[0] - 38, 24, 8, 11, 18, 6) + '<rect x="' + (PX - 248 + 3 * 17) + '" y="' + (Y[0] - 14) + '" width="11" height="18" rx="2.4" fill="' + NAVY + '"/>', KP({ on: 2, now: ['2@finds'], wait: '@finds' })) + w.ar('M' + (PX - 92) + ',' + Y[0] + ' H' + (PX - 22), [PX - 10, Y[0]], { on: 2, wait: '@pieces' });
    s += w.txt(PX - 264, Y[1] + 8, 'Prompt', { on: 3, wait: '@prompt' }, B);
    s += t.model(PX - 184, Y[2] - 10, .72, 'm10', { on: 4, now: ['4@model', '5@model'], wait: '@model' }, 0) + w.ar('M' + (PX - 104) + ',' + (Y[2] - 10) + ' H' + (PX - 22), [PX - 10, Y[2] - 10], { on: 4, wait: '@writes' }, GREEN) + part('<rect class="hl" x="' + (PX - 6) + '" y="' + (Y[2] - 52) + '" width="332" height="84" rx="13"/><rect class="sheet" x="' + PX + '" y="' + (Y[2] - 46) + '" width="320" height="72" rx="9"/>' + text(PX + 24, Y[2] - 2, 'The business day before', { s: bold + ';fill:' + GREEN }), KP({ on: 4, now: ['4@answer'], wait: '@answer' }));
    s += part(label(0, 612, 'Same model, new text', null, { left: PX - 264 }), { on: 5, now: ['5@not'], wait: '@not' });
    var T = { x: PX + 50, y: Y[1], rx: -13, ry: -8 }, D = k.blocks('r9', [{ k: 'p', t: 'Piece: AutoPay', w: 220, h: 58, c: 'sand', p: { x: PX + 112, y: Y[0] }, b: 2, at: L(2, '@pieces', 0), way: [PX - 60, Y[0]] },
      { k: 'g', glass: 1, w: 440, h: 96, p: T, b: 3, at: L(3, '@adds', 200), way: 'side', dx: 120 }, { k: 'a', t: 'Piece: AutoPay', w: 196, h: 62, c: 'sand', p: k.studio.on(T, { x: -102, y: 1, z: -14 }), b: 3, at: L(3, '@pieces', 0), hop: [[4, L(4, '@reads', 0)], [5, L(5, '@text', 0)]] }, { k: 'q', t: 'The question', w: 190, h: 62, c: 'sky', p: k.studio.on(T, { x: 98, y: 1, z: -14 }), b: 3, at: L(3, '@question', 0), hop: [[4, L(4, '@reads', 0) + 160], [5, L(5, '@text', 0) + 160]] }]);
    return { s: s + D.s, go: D.all(5) };
  };
})();
