/* Steps 2 to 4 and 7 to 9: the wrong answer at night, the chunk that the bot got, why pages are cut, and the move (one time). */
(function () {
  var k = KIT, P = PRO, S = k.S, t = k.so, w = k.work, d = k.d3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, small = k.small, ONE = t.ONE, TWO = t.TWO;

  // step 2: the alarm, the queue, the bot with its real answer, and the runbook
  S[2] = function () {
    var s = '', R = 700, RW = 484, C = 368, CW = 308, q = '', i, rl = function (i) { return 262 + i * 36; };
    s += w.phone(96, 110, 246, { on: 0, now: ['1@phone', '4@bot'] }, { name: 'Team chat' }).replace('9:41', '2:04');
    s += part('<rect x="116" y="216" width="206" height="96" rx="20" fill="#F6E9E3" stroke="#E3C4B8" stroke-width="1.2"/>' + text(132, 246, 'Alarm, 2:00', { s: 'font-weight:650;fill:#A24B3A' }) + text(132, 273, 'The payment', {}) + text(132, 299, 'queue is stuck', {}), KP({ on: 1, off: 4, wait: '@alarm' }));
    s += w.chat(96, 110, 246, [{ me: 1, t: 'Can I restart the worker now?', o: { on: 4, wait: '@reads' } }, { hot: 0, t: ['Yes, you can run', 'make', 'restart-worker …'], o: { on: 4, now: ['4@yes'], wait: '@yes' } }]);
    s += w.note(96, 640, 'Real answer', { on: 4, wait: '@yes' });
    s += k.person('Helen', C + CW / 2, 470, 1.7, { on: 0, off: '2@queue', now: ['1@helen'] });
    for (i = 0; i < 5; i++) q += k.slip(C + 26 + i * 40, 168, .9);
    s += part('<rect class="hl" x="' + (C - 2) + '" y="132" width="222" height="72" rx="10"/>' + q, KP({ on: 2, now: ['2@queue', '8@payments'], wait: '@queue' })) + w.txt(C, 236, 'Payments that wait', { on: 2, off: '8@again', wait: '@wait' }, { c: 'k' });
    s += w.ar('M' + (C + 84) + ',252 V292', [C + 84, 304], { on: 2, now: ['2@program'], wait: '@program' }, NAVY, { a: 90 }) + w.block(C, 310, 220, 60, 'Worker', d.CLI[0], d.CLI[1], { on: 2, off: '7@stops', now: ['2@worker', '4@worker'], wait: '@worker' }) + w.txt(C, 402, 'It sends them', { on: 2, off: '7@stops', wait: '@sends' }, { c: 'k' });
    // the restart: the worker is off for a moment, the import job gets no answer, and each payment is there two times
    s += w.block(C, 310, 220, 60, 'Worker', d.WARM[0], '#C0583F', { on: 7, off: '8@worker', now: ['7@worker'], wait: '@stops' }) + w.txt(C, 402, 'Off for a restart', { on: 7, off: '8@worker', wait: '@stops' }, w.BAD) + w.block(C, 310, 220, 60, 'Worker', d.CLI[0], d.CLI[1], { on: 8, now: ['8@worker'], wait: '@worker' }) + w.txt(C, 402, 'Sent two times', { on: 8, wait: '@sends' }, w.BAD);
    s += w.ar('M654,548 V168 H612', [600, 168], { on: 6, now: ['6@writes', '8@writes'], wait: '@writes' }, NAVY, { a: 180 }) + part('<rect class="hl" x="' + (C - 2) + '" y="100" width="222" height="54" rx="10"/>' + [0, 1, 2, 3, 4].map(function (i) { return k.slip(C + 26 + i * 40, 126, .9, '#C0583F'); }).join(''), KP({ on: 8, now: ['8@same'], wait: '@same' })) + w.txt(C, 236, 'Each payment two times', { on: 8, wait: '@again' }, w.BAD);
    s += w.win(R, 110, RW, 372, 'payment-queue.md', 'github', { on: 3, now: ['3@runbook'], wait: '@github' }) + w.txt(R + 24, 204, 'Payment queue is stuck', { on: 3, wait: '@runbook' }, B);
    s += w.txt(R + 24, rl(0) - 6, 'Restart the worker', { on: 3, wait: '@tells' }, B);
    s += part('<rect class="hl" x="' + (R + 14) + '" y="' + (rl(1) - 24) + '" width="' + (k.tw('Stop the import job first,') + 20) + '" height="36" rx="7"/>', KP({ on: 3, now: ['5@stop'], wait: '@tells' }));
    s += ['Stop the import job first, because it', 'writes to the same queue. If you do', 'not stop it, customers pay two times.', 'Then run make restart-worker.'].map(function (q, i) { return w.txt(R + 24, rl(i + 1) + 4, q, { on: 3, wait: '@tells' }); }).join('');
    s += w.tag('40 runbooks', R + RW - 84, 135, { on: 3, now: ['3@forty'], wait: '@forty' });
    s += w.tag('The bot left this out', R + RW / 2, 516, { on: 5, now: ['5@left'], wait: '@left' });
    s += d.duo(C, 550, RW + R - C, 'Import job: another program', 'It writes into the same queue', { on: 6, now: ['6@import', '7@import', '8@import'], wait: '@import' }, '#C79C8C', { c: 'k' }, { on: 6, off: '7@gets', wait: '@writes' }) + w.txt(C + 24, 623, 'It gets no answer from the worker', { on: 7, off: '8@writes', wait: '@gets' }, w.BAD) + w.txt(C + 24, 623, 'It writes the same payments again', { on: 8, wait: '@writes' }, w.BAD);
    return { s: s };
  };

  // step 3: two chunks of the real run; the search picks the second one
  S[3] = function () {
    var s = '', X = 96, W = 560, Y1 = 146, Y2 = 334, R = 800;
    var ch = function (y, lines, c, o) { return part(t.chunk(X, y, W, lines, c, { h: lines.length * 34 + 22 }), KP(o)); };
    s += w.txt(X, 128, 'The runbook, cut by a script', { on: 0 }, B);
    s += part('<rect class="sheet" x="' + X + '" y="' + Y1 + '" width="' + W + '" height="344" rx="10"/>' + t.bars(X + 28, Y1 + 34, [240], NAVY) + t.bars(X + 28, Y1 + 66, [480, 440, 490, 300], '#C9D1DF', 26) + t.bars(X + 28, Y1 + 186, [200], NAVY) + t.bars(X + 28, Y1 + 218, [470, 490, 430, 480, 260], '#C9D1DF', 26), KP({ on: 0, off: '2@pieces' })) + w.tag('Not read in full', X + W / 2, 530, { on: 1, off: '2@pieces', wait: '@not' });
    s += ch(Y1, ['… of the worker. ## Restart the worker', 'Stop the import job first, because it writes', 'to the same queue. If'], ONE, { on: 2, now: [], wait: '@pieces' }) + ch(Y2, ['job first, because it writes to the same', 'queue. If you do not stop it, customers pay', 'two times. Then run make restart-worker.', 'The queue is empty again after about'], TWO, { on: 2, now: ['2@picked', '3@chunk'], wait: '@pieces' });
    s += w.tag('A chunk', X + 62, 536, { on: 3, now: ['3@chunk'], wait: '@chunk' });
    s += d.msg(R - 60, 112, ['Can I restart the worker now?'], { on: 1, now: ['1@bot'], wait: 0 }, { fill: '#DCE5F4' }) + part(t.lens(R + 20, 230) + text(R + 58, 239, 'Search', B), KP({ on: 2, wait: '@search' })) + w.ar('M' + (R + 20) + ',166 V194', [R + 20, 206], { on: 2, wait: '@search' }, NAVY, { a: 90 }) + w.ar('M' + R + ',262 C' + (R - 8) + ',330 ' + (R - 30) + ',412 ' + (X + W + 26) + ',412', [X + W + 14, 412], { on: 2, now: ['2@picked'], wait: '@picked' }, NAVY, { a: 180 });
    s += d.ring(X + 20, Y2 + 9, k.tw('job first,') + 8, 38, { on: 4, wait: '@job' }, 1) + d.ring(X + 20, Y1 + 43, k.tw('Stop the import') + 8, 38, { on: 5, wait: '@stop' });
    s += w.tag('Which job?', X + 240, 536, { on: 5, now: ['5@which'], wait: 0 });
    s += w.ar('M' + (X + W + 14) + ',452 H' + (R + 36), [R + 48, 452], { on: 6, now: ['6@reads'], wait: '@reads' }) + k.llm(R + 128, 452, .78, 'n2', { on: 6, now: ['6@model'], wait: '@model' });
    s += w.card(R + 230, 412, 160, ['It cannot', 'know'], { on: 6, now: ['6@cannot'], wait: '@cannot' }, '#C07F6E');
    s += w.note(X, 604, 'Real run: 30 words for each chunk, 10 of them two times', { on: 2, wait: '@pieces' });
    return { s: s };
  };

  // step 4: one line and twenty pages get a list of the same length
  S[4] = function () {
    var s = '', V = 720, y1 = 164, y2 = 316, i, pg = '';
    for (i = 5; i >= 0; i--) pg += k.page(196 + i * 7, y2 - i * 4, 1.34, ['#8DA3C4', '#A394B8', '#93AB90', '#C07F6E', '#5E9698', '#8E9F66'][i]);
    s += part(t.chunk(96, y1 - 28, 270, ['make restart-worker'], '#8DA3C4', { h: 56 }), KP({ on: 0, now: ['4@line'] })) + part(t.hl(140, y2 - 68, 150, 122) + pg + text(306, y2 + 8, '20 pages'), KP({ on: 0, now: ['1@pages', '4@pages', '5@page'] }));
    s += k.llm(560, 240, .84, 'n3', { on: 3, now: ['3@model'], wait: '@model' }, 'Embedding model') + w.ar('M380,' + y1 + ' C430,' + y1 + ' 430,214 468,214', [480, 214], { on: 3, wait: '@text' }) + w.ar('M644,214 C680,214 672,' + y1 + ' 696,' + y1, [708, y1], { on: 3, wait: '@list' }, GREEN);
    s += part(t.vec(V, y1), KP({ on: 3, now: ['3@numbers', '4@count'], wait: '@list' })) + w.note(V, y1 - 40, 'A list of numbers. Example numbers', { on: 3, wait: '@list' });
    s += w.tag('Search compares numbers', V + 160, 240, { on: 2, off: 4, now: ['2@numbers'], wait: '@numbers' });
    s += w.ar('M424,' + y2 + ' C446,' + y2 + ' 440,264 468,264', [480, 264], { on: 4, wait: '@twenty' }) + w.ar('M644,264 C680,264 672,' + y2 + ' 696,' + y2, [708, y2], { on: 4, wait: '@twenty' }, GREEN);
    s += part(t.vec(V, y2, 1), KP({ on: 4, now: ['4@twenty', '5@little'], wait: '@twenty+300' })) + w.ltag('The same count of numbers', V, 240, { on: 4, now: ['4@count'], wait: '@twenty+300' }) + w.ltag('A little of everything', V, 372, { on: 5, now: ['5@little'], wait: '@little' });
    s += w.ltag('How weak is such a list?', 96, 452, { on: 6, now: ['6@weak'], wait: '@weak' }) + w.card(96, 494, 560, ['A small example', 'Three topics, three numbers, one question'], { on: 6, now: ['6@calculate'], wait: '@calculate' }, NAVY);
    return { s: s, dy: 52 };
  };

  function cup(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-20,-14 H16 V4 q0,14 -14,14 h-8 q-14,0 -14,-14 Z" fill="#fff" stroke="#6E86AB" stroke-width="2"/><path d="M16,-9 h5 q8,1 8,8 q0,8 -11,9" fill="none" stroke="#6E86AB" stroke-width="2"/><path d="M-18,-9 H14" stroke="#B9875F" stroke-width="4"/><path d="M-9,-21 q-4,-5 0,-10 M3,-21 q-4,-5 0,-10" fill="none" stroke="#A9B2C4" stroke-width="2" stroke-linecap="round"/></g>'; }

  // step 7: the move. Left: the house, then the new flat. Right: the large box and the small bag, near
  S[7] = function () {
    var s = '', h = t.H, f = t.F, C = { x: 816, y: 330, z: 2.1 }, G = { x: 1076, y: 356, z: 2.8 }, a = t.at(f, 30, -44), IT = ['TableLamp', 'Towels', 'Kettle', 'Books'], N = t.at(h, -40, -8), H = t.at(h, 112, -40);
    s += t.house({ on: 0, off: 4, now: ['1@move'] }) + IT.map(function (n) { return t.small(h, n, { on: 0, off: 2 }, ''); }).join('');
    s += t.who(h, 'Helen', 112, -40, { on: 0, off: 4, now: ['2@helen'] }) + part(label(H[0], 606, 'Helen', [H[0], H[1] + 6]), { on: 0, off: 4, now: ['2@helen'] });
    s += t.who(h, 'Nephew', -78, -8, { on: 2, off: 4, now: ['2@nephew'], wait: '@nephew' }, { pose: 'type' }) + t.put(h, 'MoveBox', -34, -8, { on: 2, off: 4, now: [], wait: '@box' }, 1, { open: 1, label: '', things: IT }) + part(label(180, 560, 'Nephew', [t.at(h, -78, -8)[0], t.at(h, -78, -8)[1] + 6]), { on: 2, off: 4, now: ['2@nephew'], wait: '@nephew' });
    s += part(k.halo(C.x, C.y, 136, 72) + k.draw('MoveBox', C.x, C.y, C.z, { open: 1, label: '', things: IT }), { on: 2, now: ['2@box', '7@large'], cls: 'keep', wait: '@box' }) + part(k.draw('MoveBox', C.x, C.y, C.z, { open: 1, label: 'various', p: 'tag' }), KP({ on: 3, wait: '@wrote' })) + part(label(C.x, 450, 'Label: various'), { on: 3, now: ['3@various'], wait: '@various' });
    s += t.flat({ on: 4, wait: 0 }) + [[-92, 46], [-92, -8], [-46, -40], [92, -20]].map(function (m) { return t.put(f, 'MoveBox', m[0], m[1], { on: 4, now: ['4@box'], wait: 0 }, 1, { label: m[0] === -46 ? 'various' : '' }); }).join('') + t.who(f, 'Helen', 30, -44, { on: 4, off: '6@held', now: ['4@she', '6@helen'], wait: 0 })
      // she holds the small bag in her hands
      + t.who(f, 'Helen', 30, -44, { on: 6, now: ['6@held'], wait: '@held' }, { pose: 'type' }) + part(k.draw('ScrewBag', a[0] + 25 * f.f, a[1] - 40 * f.f, f.f * .62, { label: '' }), KP({ on: 6, wait: '@held' })) + part(label(a[0], 598, 'Helen', [a[0], a[1] + 6]), { on: 4, now: ['4@she', '6@helen'], wait: 0 });
    s += w.txt(400, 136, 'New flat, first evening', { on: 4, wait: '@first' }, { c: 'k' });
    s += part(k.cloud(a[0] + 116, a[1] - 176, 124, 92, a[0] + 12, a[1] - 100) + cup(a[0] + 114, a[1] - 168), KP({ on: 4, off: 6, wait: '@tea' })) + part(k.cross(C.x - 96, 504) + text(C.x - 72, 512, 'Where is the kettle?'), KP({ on: 4, wait: '@kettle' }));
    s += part(k.halo(G.x, G.y, 96, 30) + k.draw('ScrewBag', G.x, G.y, G.z, { label: '' }), { on: 5, now: ['5@bag', '6@bag', '7@small'], cls: 'keep', wait: '@bag' }) + part(k.draw('ScrewBag', G.x, G.y, G.z, { label: 'screws', p: 'tag' }), KP({ on: 5, wait: '@wrote' })) + part(label(G.x, 450, 'Label: screws'), { on: 5, now: ['5@screws'], wait: '@wrote' });
    s += part(k.bubble(a[0] + 40, a[1] - 160, 'For which furniture?', a[0] + 8), { on: 6, now: ['6@which'], wait: '@which' });
    s += d.duo(684, 540, 242, 'Large box', 'Many subjects', { on: 7, now: ['7@large'], wait: '@large' }, '#C07F6E', { c: 'badt' }) + d.duo(950, 540, 234, 'Small bag', 'No subject', { on: 7, now: ['7@small'], wait: '@small' }, '#C07F6E', { c: 'badt' });
    return { s: s };
  };

  // step 8: one room, one box, and a longer label on the bag
  S[8] = function () {
    var s = '', h = t.H, K1 = [-124, 0], K2 = [-86, -20], BA = [12, -6], LI = [96, -22], G = { x: 960, y: 400, z: 3.2 }, bx = function (p, a, b, o) { return t.put(h, 'MoveBox', p[0], p[1], o, .88, { label: a, sub: b }); }, lb = function (p, x, y, q, W, from) { return part(label(0, y, q, t.at(h, p[0] + (p === K1 ? -15 : 12), p[1] - 16, p === K1 ? 9 : 4), { left: x, from: from }), { on: 5, now: ['5@label'], wait: W }); };
    s += t.house({ on: 0 }) + t.small(h, 'Plates', { on: 0, off: '3@two' }, '') + t.who(h, 'Helen', -40, -34, { on: 0, now: ['1@helen', '4@she'] });
    s += bx(K1, 'Kitchen', 'pans', { on: 1, now: ['1@room'], wait: '@room' }) + bx(BA, 'Bath', '', { on: 2, now: ['2@box'], wait: '@box' }) + bx(K2, 'Kitchen', 'plates', { on: 3, now: ['3@two'], wait: '@two' }) + bx(LI, 'Living', 'room', { on: 3, now: [], wait: '@two+700' });
    s += w.txt(400, 140, 'Old flat, the next day', { on: 0 }, { c: 'k' });
    s += w.txt(700, 140, 'How she packs now', { on: 1, wait: 0 }, B) + [[1, '@room', 'One room, one box'], [2, '@ended', 'Half full is fine'], [3, '@many', 'Too much? Take a second box']].map(function (q, i) { return part(k.tick(712, 184 + i * 40) + text(740, 192 + i * 40, q[2]), KP({ on: q[0], wait: q[1] })); }).join('');
    s += part(k.halo(G.x, G.y + 130, 134, 34) + k.draw('ScrewBag', G.x, G.y + 130, G.z, { label: '' }), { on: 0, now: ['4@bag'], cls: 'keep' }) + part(k.draw('ScrewBag', G.x, G.y + 130, G.z, { label: 'screws', p: 'tag' }), KP({ on: 0, off: '4@screws' })) + part(k.draw('ScrewBag', G.x, G.y + 130, G.z, { label: 'screws', sub: 'for the bed', p: 'tag' }), KP({ on: 4, wait: '@screws' })) + w.tag('Now the bag makes sense alone', G.x, 606, { on: 5, now: ['5@sense'], wait: '@label' });
    s += lb(K1, 82, 486, 'Kitchen: pans', '@each', [150, 466]) + lb(K2, 250, 564, 'Kitchen: plates', L(5, '@each') + 300, [316, 544]) + lb(BA, 456, 610, 'Bathroom', L(5, '@each') + 600, [484, 590]) + lb(LI, 586, 548, 'Living room', L(5, '@each') + 900, [586, 548]);
    return { s: s };
  };

  // step 9: the two sides, one row at a time
  S[9] = function () {
    var s = '', X = 96, Y = 112, C = [X + 176, 640, 850], H = 88, cy = function (i) { return Y + 62 + i * H + H / 2; }, pic = function (i, svg, on, W) { return part(svg, KP({ on: on, wait: W })); };
    s += d.table(X, Y, 1088, [C[0], 640], ['At the move', 'In the software'], [
      [['A room', 1, '@place'], ['One part of a page, under its heading', 2, '@part']],
      [['A box', 1, '@boxes'], ['A chunk', 3, '@chunk']],
      [['The label', 4, '@label'], ['The list of numbers', 4, '@list']],
      [['“for the bed”', 5, '@bed'], ['The header: one more line in the chunk', 5, '@line']],
      [['She can look into a box', 6, '@open'], ['The bot gets only the picked chunks', 7, '@cannot']]], { H: H });
    s += pic(0, k.draw('OldHouse', X + 86, cy(0) + 2, .21), 1, '@place') + pic(1, k.draw('MoveBox', X + 86, cy(1) + 22, .82, { label: '' }), 1, '@boxes') + pic(2, '<rect x="' + (X + 32) + '" y="' + (cy(2) - 20) + '" width="108" height="40" rx="6" fill="#fff" stroke="#8F9CB4" stroke-width="1.4"/>' + text(X + 86, cy(2) + 8, 'various', { a: 'middle', s: 'font-weight:700;fill:' + NAVY }), 4, '@label') + pic(3, k.draw('ScrewBag', X + 86, cy(3) + 33, 1, { label: 'screws', sub: 'for the bed' }), 5, '@bed') + pic(4, k.draw('MoveBox', X + 86, cy(4) + 24, .78, { open: 1, label: '', things: ['TableLamp', 'Books'] }), 6, '@open');
    return { s: s, dy: 6 };
  };
})();
