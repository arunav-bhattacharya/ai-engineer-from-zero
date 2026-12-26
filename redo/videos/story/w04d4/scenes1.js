/* Steps 1 to 7: the wrong fee, the changed line, the folder (steps 3 and 4), two rules, attention, the name of the work */
(function () {
  var k = KIT, S = k.S, t = k.c4, w = k.work, h = k.hw, KP = w.KP, C2 = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, C = t.C, IO = 'ease-in-out';

  // step 2: the issue, the chat and the statement
  S[2] = function () {
    var s = '', PX = 88, X = 356, W = 420, DX = 804, DW = 384;
    s += w.phone(PX, 106, 238, { on: 0, now: ['1@app', '4@question'] }) + w.chat(PX, 106, 238, [{ me: 1, t: 'How much is my late fee?', o: { on: 1, wait: '@app' } }, { t: 'Your late fee is $35.', o: { on: 1, now: ['3@thirty'], wait: '@bills' } }]);
    s += w.who('Grace', 930, 470, 2.4, { on: 0, off: '4@month', now: ['1@grace', '2@her'] });
    s += w.issue(X, 106, W, 266, 'Wrong late fee', 57, { on: 2, now: ['2@issue'], wait: '@waits' }, { by: 'this morning', repo: 'bill-app / support' }) + w.comment(X + 16, 236, W - 32, 'support', [['The chat says', '$35', { on: 2, now: ['3@thirty'], wait: '@github' }, '#8E4636'], ['The statement says', '$25', { on: 3, now: ['3@twenty'], wait: '@statement' }, '#4C7A57']], { on: 2, wait: '@github' });
    s += w.win(DX, 106, DW, 266, 'Last month', 'chat', { on: 4, now: ['4@month'], wait: '@month+350' }) + part(k.msg(0, 176, ['How much is my late fee?'], { right: DX + DW - 20 }).s, KP({ on: 4, wait: '@same' })) + part(k.msg(DX + 20, 248, ['Your late fee is $25.']).s, KP({ on: 4, wait: '@answer' })) + w.ok(DX + 34, 338, { on: 4, wait: '@answer' }) + w.txt(DX + 60, 346, 'The right answer', { on: 4, wait: '@answer' });
    return { s: s, dy: 4 };
  };

  // step 3: the changed line, and the text of one call
  S[3] = function () {
    var s = '', X = 790, W = 394, m = L(7, '@manual', 0), DY = 176, I = 96, IW = 600, ln = function (i) { return 190 + i * 38; };
    s += w.ide(I, 108, IW, 252, 'chat.py', { on: 0, now: ['1@code', '3@code'] }) + w.src(I + 12, ln(0), IW - 24, 1, C2.k('def') + ' ' + C2.f('build_text') + '(question, chat):', { on: 0 });
    s += w.src(I + 12, ln(1), IW - 24, 2, '    pages = ' + C2.f('search') + '(manual, question)', { on: 0, off: '5@line' }) + w.src(I + 12, ln(2), IW - 24, 3, '    ' + C2.k('return') + ' [RULES, pages, chat, question]', { on: 0, off: '5@line' });
    s += w.src(I + 12, ln(1), IW - 24, 2, '    pages = ' + C2.f('search') + '(manual, question)', { on: 5, now: ['6@before'], wait: '@line' }, 'del') + w.src(I + 12, ln(2), IW - 24, 2, '    pages = manual', { on: 5, now: ['5@changed', '7@adds'], wait: '@line' }, 'add') + w.src(I + 12, ln(3), IW - 24, 3, '    ' + C2.k('return') + ' [RULES, pages, chat, question]', { on: 5, wait: '@line' });
    s += part(k.note(I, 388, 'Example code'), KP({ on: 1 }));
    s += w.net(250, 500, .84, 'm2', { on: 2, now: ['2@model', '3@model'], wait: '@model' }, 'Model') + w.tag('Does not know the rules', 512, 456, { on: 2, now: ['2@not'], wait: '@not' });
    s += part('<rect x="' + (X - 14) + '" y="146" width="' + (W + 28) + '" height="450" rx="14" fill="#F5F7FB" stroke="#C9D3E6" stroke-width="1.4"/>' + text(X, 134, 'The text of one call', B), KP({ on: 3, wait: '@text' })) + w.ar('M708,212 H758', [770, 212], { on: 3, wait: '@builds' }) + w.ar('M768,520 H352', [340, 520], { on: 3, now: ['3@sends'], wait: '@sends' }, NAVY, { a: 180 }) + w.txt(560, 556, 'One call', { on: 3, wait: '@call' }, { a: 'middle' });
    s += t.block(X, 156, W, 52, 'Instructions', C.ins, { on: 4, now: ['4@instructions'], wait: '@instructions' }) + t.block(X, 222, W, 52, 'Some help pages', C.pages, { on: 4, off: '7@manual', now: ['4@help', '6@help'], wait: '@help' });
    s += '<g id="b3">' + t.block(X, 288, W, 52, 'The chat until now', C.chat, { on: 4, now: ['4@chat'], wait: '@chat' }) + '</g><g id="b4">' + t.block(X, 354, W, 52, 'The question', C.q, { on: 4, now: ['4@question'], wait: '@question' }, { b: 1 }) + '</g>';
    s += part(t.lines(X, 164, W, 11, 22, '#DDE2EB'), KP({ on: 3, off: '4@instructions', wait: '@text' }));
    s += t.block(X, 222, W, 228, 'The full manual', C.pages, { on: 7, now: ['7@manual'], wait: '@manual' }, { b: 1, top: 1, in: t.lines(X + 26, 276, W - 60, 8, 20, '#C9D3E6') });
    return { s: s, go: { 7: function (mv) { ['b3', 'b4'].forEach(function (i) { k.fly(i, mv, [[0, [0, 0], 1], [m, [0, 0], 1, IO], [m + 900, [0, DY], 1]]); }); } } };
  };

  // the two timetables: rows of [hour, lesson, colour]
  function plan(x, y, title, rows, c, o) { return w.paper(x, y, 236, 210, title, c, o) + rows.map(function (r, i) { return part(text(x + 26, y + 100 + i * 42, r[0], r[2]) + text(x + 108, y + 100 + i * 42, r[1], r[2]), KP(o.on ? { on: o.on, wait: o.wait } : {})); }).join(''); }

  // step 4: the classroom, and the thick folder
  S[4] = function () {
    var s = '', X = 700, FX = 800, FY = 262, z = 2.3;
    s += t.room({ on: 0, off: '4@morning' }, { hour: 90, min: 180 }) + t.room({ on: 4, wait: '@morning' }, { hour: 238, min: 330 });
    s += t.desk({ on: 0, off: 2 }) + t.desk({ on: 2, off: 3, now: ['2@substitute'], wait: 0 }, { who: t.SUB }) + t.desk({ on: 3, off: '5@everything', now: ['3@folder', '4@he'], wait: 0 }, { h: 4, who: t.SUB }) + t.desk({ on: 5, now: ['6@substitute'], wait: '@everything' }, { h: 12, who: t.SUB });
    s += t.tag('Teacher: away', -12, 26, 330, { on: 1, off: 2, now: ['1@away'], wait: '@teacher' }, 30) + t.tag('Substitute', -12, 26, 330, { on: 2, now: ['2@substitute', '6@substitute'], wait: '@substitute' }, 30) + t.kids({ on: 4, now: [], wait: '@morning' }) + t.tag('5 minutes', -88, -46, 96, { on: 4, now: ['4@five'], wait: '@five' });
    s += t.folder(FX, FY, z, 4, { on: 3, off: '5@everything', now: ['3@folder'], wait: '@folder' }) + t.folder(FX, FY, z, 34, { on: 5, now: ['5@everything'], wait: '@everything' }) + part(label(FX, FY + 74, 'The folder'), { on: 3, now: ['3@folder', '5@folder'], wait: '@folder' });
    s += part(label(0, 190, 'All plans of the year', null, { left: 926 }), { on: 5, now: ['5@plans'], wait: '@plans' }) + part(label(0, 246, 'And an old timetable', null, { left: 926 }), { on: 5, now: ['5@old'], wait: '@old' });
    s += part(label(0, 190, 'New to this class', null, { left: 700 }), { on: 2, off: 3, now: ['2@not'], wait: '@not' });
    s += plan(X, 370, 'Old timetable', [['8:00', 'Math'], ['9:00', 'Sports', w.BAD], ['11:00', 'Reading']], '#C07F6E', { on: 5, now: ['6@old'], wait: '@timetable' }) + plan(X + 250, 370, 'New timetable', [['8:00', 'Math'], ['9:00', 'Reading'], ['11:00', 'Sports', w.G]], '#93AB90', { on: 6, wait: '@gym' });
    s += w.tag('Found first', X + 118, 614, { on: 6, now: ['6@first'], wait: '@first' }) + w.tag('The right time', X + 368, 614, { on: 6, now: ['6@wrong'], wait: '@wrong' });
    return { s: s };
  };

  // step 5: the folder for one day
  S[5] = function () {
    var s = '', FX = 440, FY = 330, z = 2.8, N = [['Class rules', 2, '@rules'], ['New timetable', 3, '@timetable'], ['3 pages of the book', 3, '@three'], ['Half a page about last week', 3, '@half'], ['Task for the first hour', 4, '@task']], X = 760, y = function (i) { return 112 + i * 70; };
    var TEA = { hair: '#6E6A6B', bun: 1, top: '#5E9698', topD: '#47787B' };
    s += w.who('Teacher', 170, 330, 1.6, { on: 0, off: 6, now: ['1@teacher'] }, TEA) + w.who('Substitute', 170, 330, 1.6, { on: 6, now: ['6@substitute', '7@him'], wait: 0 }, t.SUB) + t.folder(FX, FY, z, 0, { on: 0, off: '2@rules' });
    s += part(label(FX, 420, 'What does he need?'), { on: 1, off: 6, now: ['1@need'], wait: '@need' });
    s += N.map(function (q, i) { return t.folder(FX, FY, z, .8 + i * 1.0, { on: q[1], wait: L(q[1], q[2], 0) + 950 }) + t.block(X, y(i), 424, 54, q[0], i === 4 ? NAVY : '#8793AC', { on: q[1], now: [q[1] + q[2]], wait: q[2] }, { b: i === 4 }); }).join('');
    s += N.map(function (q, i) { return part('<g id="p4' + i + '">' + t.sheet(0, 0, z, { c: i === 4 ? NAVY : 0 }) + '</g>', { on: q[1], off: q[1] + 1, cls: 'keep', wait: 0 }); }).join('');
    s += part(k.draw('PaperBin', 790, 588, 1.9, { full: 1 }), { on: 5, cls: 'keep', wait: '@bin' }) + part(label(0, 570, 'Old timetable', null, { left: 846 }), { on: 5, now: ['5@old'], wait: '@old' }) + part(label(FX, 420, 'Read in 5 minutes'), { on: 6, now: ['6@five'], wait: '@five' });
    s += h.duo(96, 500, 230, 'The model', 'is like him', { on: 7, now: ['7@model'], wait: '@model' }) + h.duo(350, 500, 340, 'The text of this call', 'is like the thin folder', { on: 7, now: ['7@text'], wait: '@text' });
    var fl = function (i) { return function (mv) { var q = N[i], a = L(q[1], q[2], 0), e = [FX, FY - (1.4 + .8 + i) * z]; k.fly('p4' + i, mv, [[0, [680, y(i) + 40], 0], [a, [680, y(i) + 40], 0], [a + 150, [680, y(i) + 40], 1, IO], [a + 950, e, 1]]); }; };
    return { s: s, go: { 2: fl(0), 3: function (mv) { fl(1)(mv); fl(2)(mv); fl(3)(mv); }, 4: fl(4) } };
  };

  // step 6: two rules
  S[6] = function () {
    var s = '', n = 338, i, g = '', cell = function (j) { return [120 + (j % 52) * 20.2, 176 + Math.floor(j / 52) * 17]; }, O = 67, N = 185, o = cell(O), w = cell(N);
    for (i = 0; i < n; i++) if (i !== O && i !== N) { var c = cell(i); g += '<rect x="' + c[0] + '" y="' + c[1] + '" width="13" height="13" rx="2" fill="#DDE4F0"/>'; }
    s += part(k.paper(96, 106, 1094, 206, 'The manual: 338 help pages', '#5B7195'), { on: 1, cls: 'keep', wait: 0 }) + part(g + '<rect x="' + o[0] + '" y="' + o[1] + '" width="13" height="13" rx="2" fill="#DDE4F0"/><rect x="' + w[0] + '" y="' + w[1] + '" width="13" height="13" rx="2" fill="#DDE4F0"/>', { on: 1, cls: 'keep', wait: 0 });
    var card = function (x, h, a, c, b, w2, from) { return part('<rect x="' + (from[0] - 2) + '" y="' + (from[1] - 2) + '" width="17" height="17" rx="3" fill="' + c + '"/><rect class="hl" x="' + (x - 6) + '" y="338" width="' + (528 + 12) + '" height="98" rx="14"/><rect class="sheet" x="' + x + '" y="344" width="528" height="86" rx="10"/><rect x="' + x + '" y="344" width="9" height="86" rx="4" fill="' + c + '"/>' + text(x + 26, 378, h, B) + text(x + 26, 412, a), { on: 2, now: ['2' + w2, b], cls: 'keep', wait: w2 }); };
    s += card(96, 'Late fee (fee table 2025)', 'We add a late fee of $35 when …', '#C07F6E', '5@year', '@last', o) + card(662, 'Late fee', 'We add a late fee of $25 when …', '#6F9A6B', 99, '@new', w);
    s += part(text(96, 488.2, '10 tries', B) + t.BEFORE.map(function (v, i) { return ''; }).join(''), { on: 3, cls: 'keep', wait: '@ten' }) + t.BEFORE.map(function (v, i) { return part(t.res(214 + i * 98, 480, 84, '$' + v, v === 35 ? BAD : GREEN), { on: 3, cls: 'keep', wait: L(3, '@small', 0) + i * 110 }); }).join('');
    s += part(label(0, 546, '6 with the old fee', null, { left: 96 }), { on: 4, now: ['4@six'], wait: '@six' }) + part(label(0, 546, '4 right', null, { left: 354 }), { on: 4, now: ['4@four'], wait: '@four' });
    s += part(label(0, 546, 'It does not know the date', null, { left: 490 }), { on: 5, now: ['5@not'], wait: '@not' }) + part(label(0, 546, 'Which one is true now?', null, { left: 842 }), { on: 6, now: ['6@nothing'], wait: '@nothing' });
    s += part(t.small(96, 622, 'Real run of a small model on our computer'), { on: 3, cls: 'keep', wait: '@small' });
    return { s: s };
  };

  // step 7: the attention
  S[7] = function () {
    var s = '', X = 96, W = 1088, seg = function (y, n, hot) { var i, g = '', q = W / n; for (i = 0; i < n; i++) g += '<rect x="' + (X + i * q + 1.5) + '" y="' + y + '" width="' + (q - 3) + '" height="44" rx="' + Math.min(6, q / 5) + '" fill="' + (i === hot ? NAVY : '#C9D3E6') + '"/>'; return g; }, T = [], x = X;
    ['The', 'late', 'fee', 'is', '$25'].forEach(function (q) { var z = k.tw(q) + 30; T.push('<rect x="' + x + '" y="112" width="' + z + '" height="44" rx="8" fill="#fff" stroke="' + (q === '$25' ? NAVY : '#8793AC') + '" stroke-width="' + (q === '$25' ? 2 : 1.3) + '"/>' + text(x + z / 2, 142.2, q, { a: 'middle', s: q === '$25' ? bold : '' })); x += z + 10; });
    s += part(t.lines(X, 112, W, 4, 21, '#C9D3E6'), KP({ on: 0, off: '2@tokens' })) + T.map(function (q, i) { return part(q, KP({ on: 2, wait: L(2, '@tokens', 0) + i * 160 })); }).join('') + part(label(0, 134, 'Tokens: small pieces of text', null, { left: x + 24 }), { on: 2, now: ['2@tokens'], wait: '@tokens' });
    s += part('<rect x="' + (X + 1.5) + '" y="236" width="' + (W - 3) + '" height="44" rx="6" fill="#C9D3E6"/>', KP({ on: 3, off: '4@fixed', wait: '@attention' })) + part(text(X, 220, 'The attention for one word of the answer', B), KP({ on: 3, wait: '@attention' })) + part(label(0, 320, 'Always the same total', null, { left: X }), { on: 4, now: ['4@fixed'], wait: '@fixed' });
    s += part(text(X + W, 220, '5 tokens', { a: 'end' }) + seg(236, 5, 4), KP({ on: 4, wait: '@fixed' })) + part(text(X + W, 396, '60 tokens', { a: 'end' }) + seg(412, 60, 44), KP({ on: 4, wait: '@more' })) + part(label(0, 496, 'A smaller part for each one', null, { left: 790 }), { on: 4, now: ['4@smaller'], wait: '@smaller' });
    s += part(label(0, 496, 'It misses the right line more often', null, { left: X }), { on: 5, now: ['5@misses'], wait: '@misses' });
    s += part(text(X, 566.2, 'Full manual, old page out'), KP({ on: 6, wait: '@old' })) + [1, 1, 1, '$75', 1, 1, 1, 1, 1, 1].map(function (v, i) { return part(t.res(410 + i * 78, 558, 68, v, v === 1 ? GREEN : BAD), KP({ on: 6, wait: v === 1 ? L(6, '@full', 0) + i * 110 : '@wrong' })); }).join('') + part(k.note(X + W, 622, 'Real run of a small model on our computer', 'end'), KP({ on: 6, wait: '@full' }));
    s += part(label(0, 616, 'You pay for each token', null, { left: X }), { on: 7, now: ['7@pay'], wait: '@pay' });
    return { s: s };
  };

  // step 8: the name of the work, and its four parts
  S[8] = function () {
    var s = '', X = 330, W = 300, N = [['Instructions', C.ins], ['Help pages', C.pages], ['Summary', C.sum], ['Last messages', C.chat], ['The question', C.q]], RX = 730, y = function (i) { return 126 + i * 126; };
    s += part(label(0, 134, 'Context engineering', null, { left: 96 }), { on: 1, now: ['1@context'], wait: '@context' }) + w.txt(X, 202, 'The context', { on: 2, wait: '@context' }, B);
    s += w.txt(X, 598, 'All the text of one call', { on: 2, wait: '@call' }, { c: 'k' }) + w.block(96, 356, 150, 80, 'Your code', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@code'], wait: '@code' }) + w.ar('M254,396 H306', [318, 396], { on: 3, now: ['3@fills'], wait: '@fills' });
    [['Choose', 'The pages that it needs', 4, '@choose', '@pages'], ['Shorten', 'The old part of the chat', 5, '@shorten', '@old'], ['Order', 'The question goes last', 6, '@put', '@order'], ['Count', 'The size of each part', 7, '@count', '@each']].forEach(function (q, i) { s += h.num(RX, y(i) + 47, i + 1, { on: 3, wait: k.when(3, '@four', 0) + i * 200 }) + h.duo(RX + 36, y(i), 418, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, NAVY, {}, { on: q[2], wait: q[4] }); });
    // the pile of the opening: each part of the text is one solid block
    var K = ['violet', 'sand', 'mint', 'sky', 'blue'], H8 = [[], [[4, L(4, '@pages', 0)]], [[5, L(5, '@old', 0)]], [[5, L(5, '@shorten', 0)]], []];
    var D = k.blocks('c8', N.map(function (q, i) { return { k: i, t: q[0], w: W, h: 56, c: K[i], d: 60, p: { x: X + W / 2, y: 261 + i * 66 }, b: i ? 1 : 0, at: 200 + i * 330, way: 'side', dx: -160, hop: [[2, L(2, '@text', 0) + i * 110], [3, L(3, '@fills', 0) + i * 110]].concat(H8[i], [[6, L(6, '@order', 0) + i * 110], [7, L(7, '@count', 0) + i * 160]]) }; }), { on: 0 }, [2200, '36% 45%']);
    return { s: s + D.s, dy: 4, go: D.all(7) };
  };
})();
