/* Steps 1 to 8: the pieces, the two bots, the factory line, the one program, the way of a question, the gates, the two numbers, three changes at once. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw;
  var gate = z.gate = function (x, y, w, h, title, sub, o, sh) { return z.gh(x, y, w, h, o) + part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><g stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"><path d="M' + (x + w / 2 - 34) + ',' + (y + 22) + ' v44 M' + (x + w / 2 + 34) + ',' + (y + 22) + ' v44"/></g><path d="M' + (x + w / 2 - 28) + ',' + (y + 36) + ' h56 M' + (x + w / 2 - 28) + ',' + (y + 52) + ' h56" stroke="#8DA3C4" stroke-width="4"/>' + text(x + w / 2, y + 100, title, { a: 'middle', s: B.s }) + (sub ? text(x + w / 2, y + 130, sub, { a: 'middle' }) : ''), KP(o)); };

  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Helen', app: 'Help bot', x: 236, y: 112, w: 380, h: 420, nx: 148, ny: 440 }), X = 676, W = 508;
    s += C.who({ on: 0, now: ['1@helen', '4@helen', '5@she'] }) + C.win({ on: 0, now: ['5@whole'] }) + C.q(190, ['What is the late fee?'], { on: 1, wait: '@question' });
    s += z.paper(X, 112, W, 304, 'The pieces of your new bot', '#5E9698', { on: 0 }) + [['Better search', '2@search'], ['Rewriter for short questions', '2@rewriter'], ['Filter for private pages', '2@filter'], ['Two gates, second sorting', '2@more']].map(function (q, i) { var w = q[1].slice(1); return z.row(X, 212 + i * 52, W, q[0], '', { on: 2, wait: w, now: [q[1]].concat(i ? [] : ['4@one']) }) + z.badge(X + W - 40, 204 + i * 52, 1, { on: 3, wait: L(3, '@passed') + i * 160 }); }).join('') + z.ltag('Each one passed its test', X, 452, { on: 3, off: '5@nobody', now: ['3@test'], wait: '@test' });
    s += z.ltag('Never run together', X, 452, { on: 5, now: ['5@together'], wait: L(5, '@nobody') + 500 }) + z.tile(X, 510, W, 100, 'model', 'The old bot', ['simpler, with fewer pieces'], { on: 6, now: ['6@old'], wait: '@old' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 150, Z = 710, W = 420;
    s += z.win(X, 150, W, 230, 'The old bot', 'model', { on: 0, now: ['1@old'] }) + z.net(X + 110, 290, .8, 'a2', { on: 0 }, 0) + z.txt(X + 226, 298, 'simple', { on: 0 }) + z.win(Z, 150, W, 230, 'The new bot', 'model', { on: 0, now: ['1@new'] }) + z.net(Z + 110, 290, .8, 'b2', { on: 0 }, 0) + z.txt(Z + 226, 282, ['with all', 'the pieces'], { on: 0 });
    s += part('<circle cx="640" cy="265" r="34" fill="#fff" stroke="' + NAVY + '" stroke-width="2.4"/><text x="640" y="280" text-anchor="middle" style="font-size:42px;font-weight:650;fill:' + NAVY + '">?</text>', KP({ on: 1, wait: '@better' }));
    s += z.tag('Which one is better?', 640, 450, { on: 1, now: ['1@better', 2], wait: '@better' }) + z.tag('It feels better', 510, 530, { on: 3, now: ['3@feeling'], wait: '@feeling' }) + z.badge(622, 530, 0, { on: 3, wait: '@not' }) + z.txt(652, 538, 'not an answer', { on: 3, wait: '@answer' }, B);
    return { s: s };
  };

  S[3] = function () {
    var s = '', G = { x: 640, y: 384, f: 1.55 }, U = [-112, 0, 112], C = ['teal', 'blue', 'olive'], i, q;
    s += part(draw('LineBelt', G.x, G.y, G.f), KP({ on: 0 }));
    U.forEach(function (u, j) { q = z.at(G, u, 0); s += part(draw('LineStation', q[0], q[1], G.f, { c: C[j] }), KP({ on: 0 })); });
    [[-160, 0, 0], [-56, 1, 0], [56, 1, 1], [160, 1, 1]].forEach(function (p, j) { q = z.at(G, p[0], 0, 28.4); s += part(k.halo(q[0], q[1], 34, 17) + draw('LinePart', q[0], q[1], G.f, { m: p[1], bad: p[2] }), KP({ on: j < 2 ? 0 : 2, now: j === 2 ? ['2@changes'] : j === 3 ? ['2@bad'] : [], wait: j === 3 ? '@bad' : j === 2 ? '@changes' : 0 })); });
    U.forEach(function (u, j) { q = z.at(G, u, 0); s += part(draw('LineFoot', q[0], q[1], G.f, { c: C[j] }), KP({ on: 0 })); });
    ['Rewriter', 'Search', 'Model'].forEach(function (t, j) { q = z.at(G, U[j], 0, 76); s += z.tag('Station ' + (j + 1), q[0] + 4, q[1] - 62, { on: 0, off: j ? '4@search' : '3@bot', now: ['1@station'] }) + z.tag(t, q[0] + 4, q[1] - 62, { on: j ? 4 : 3, wait: j ? L(4, '@search') + 500 : L(3, '@bot') + 500, now: j === 0 ? ['4@rewriter'] : j === 1 ? ['4@search'] : [] }) + z.badge(q[0] + 4 + k.tw('Station 1') / 2 + 38, q[1] - 62, 1, { on: 1, wait: '@passed', off: 3 }); });
    s += z.tag('Bad at the end', 1076, 470, { on: 2, now: ['2@bad'], wait: '@bad' }) + z.ltag('One station changes the next part', 110, 520, { on: 2, now: ['2@changes'], wait: '@station' }) + z.ltag('A wrong question gets a wrong search', 110, 580, { on: 4, now: ['4@wrong'], wait: '@meaning' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 96, W = 250, F = [['rewrite.py', 0], ['acl.py', 1], ['hybrid.py', 2], ['grounded.py', 3], ['rerank.py', 4]], Z = 520;
    s += F.map(function (q, i) { var y = 118 + i * 74; return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="66" rx="13"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="54" rx="10"/>' + k.mono(X + 22, y + 35, q[0]), KP({ on: 0, now: ['1@pieces'] })) + z.ar('M354,' + (y + 27) + ' C430,' + (y + 27) + ' 430,266 ' + (Z - 20) + ',266', i === 2 ? [Z - 8, 266] : null, { on: 1, wait: L(1, '@calls') + i * 90 }); }).join('');
    s += z.win(Z, 180, 300, 172, 'rag/ask.py', 'code', { on: 1, now: ['1@program'], wait: '@program' }) + z.txt(Z + 26, 276, ['one new program', 'calls each piece'], { on: 1, wait: '@calls' });
    s += z.paper(884, 118, 300, 176, 'As before', '#8793AC', { on: 0, now: ['2@index'] }) + z.txt(908, 216, 'Index', { on: 2, wait: '@index' }) + z.txt(908, 254, 'First search', { on: 2, wait: '@search' }) + z.badge(1144, 208, 1, { on: 3, wait: '@not' });
    s += z.win(884, 352, 300, 150, 'rag/ask_v1.py', 'code', { on: 0, now: ['4@old', '4@name'] }) + z.txt(908, 446, 'the old bot', { on: 4, wait: '@old' }) + z.ar('M670,362 V426 H864', [876, 426], { on: 5, wait: '@compare' }, GREEN) + z.tag('compare', 754, 462, { on: 5, now: ['5@compare'], wait: '@compare' });
    s += z.tags(X, 560, [['Good pieces do not prove a good bot', { on: 6, now: ['6@prove'], wait: '@good' }], ['Run them together', { on: 7, now: ['7@together'], wait: '@run' }]]);
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 270, Q0 = ['cutoff-times', 'autopay', 'payment-methods'];
    s += z.person('Helen', 160, 300, 1.4, { on: 0, now: ['1@helen', '2@she'] }, { pose: 'phone' }) + z.msg(X, 150, ['and on weekends?'], { on: 1, now: ['1@question', '2@short'], wait: '@question' }, { fill: '#DCE5F4' });
    s += z.ar('M520,182 H566', [578, 182], { on: 3, wait: '@rewriter' }) + z.tile(592, 148, 190, 68, 'code', 'Rewriter', [], { on: 0, now: ['3@rewriter'] }) + z.ar('M688,224 V262', [688, 274], { on: 3, wait: '@complete' }, NAVY, { a: 90 }) + z.msg(X, 284, ['Do payments made on weekends', 'post the same day?'], { on: 3, now: ['3@complete'], wait: '@complete' }, { fill: '#E1ECE2' });
    s += z.ar('M440,368 V404', [440, 416], { on: 4, wait: '@then' }, NAVY, { a: 90 }) + z.paper(X, 424, 330, 200, '1  Filter', '#5E9698', { on: 0, now: ['4@filter'] }) + z.row(X, 524, 330, 'Help pages', 'yes', { on: 4, wait: '@pages' }, OK) + z.row(X, 574, 330, 'Staff pages', 'no', { on: 4, wait: '@allowed' }, NO);
    s += z.ar('M610,524 H652', [664, 524], { on: 4, wait: '@search' }) + z.paper(676, 372, 508, 226, '2  Search: the order', '#8DA3C4', { on: 0, now: ['4@search'] }) + Q0.map(function (t, i) { return z.row(676, 472 + i * 50, 508, (i + 1) + '   ' + t, '', { on: 4, wait: L(4, '@ranks') + i * 180, now: i ? [] : ['4@ranks'] }); }).join('') + z.note(676, 632, 'Shortened from one turn of the page', { on: 4, wait: '@ranks' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', w = 178, h = 150, Y = 124, x = function (i) { return 96 + i * 227.5; }, a = function (i, b, w0) { return z.ar('M' + (x(i) + w + 7) + ',' + (Y + 75) + ' H' + (x(i + 1) - 19), [x(i + 1) - 7, Y + 75], { on: b, wait: w0 }); };
    s += gate(x(0), Y, w, h, 'Gate 1', 'similar?', { on: 0, now: ['1@gate', '10@before'] });
    s += z.ar('M' + (x(0) + 89) + ',282 V330', [x(0) + 89, 342], { on: 2, wait: '@refuses' }, RED, { a: 90 }) + z.tag('Refuse', x(0) + 89, 372, { on: 2, now: ['2@refuses'], wait: '@refuses' });
    s += z.gh(x(2), Y, w, h, { on: 5 }) + a(0, 0, 0) + z.tile(x(1), Y, w, h, 'model', 'Reranker', ['sorts again', 'optional'], { on: 0, now: ['3@model', '4@optional'] }) + a(1, 0, 0) + part('<rect class="hl" x="' + (x(2) - 7) + '" y="' + (Y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="15"/><rect class="sheet" x="' + x(2) + '" y="' + Y + '" width="' + w + '" height="' + h + '" rx="12"/><g transform="translate(' + (x(2) + 89) + ' ' + (Y + 58) + ') scale(.66)">' + k.net('n6') + '</g>' + text(x(2) + 89, Y + 132, 'Model', { a: 'middle', s: B.s }), KP({ on: 0, now: ['5@model'] }));
    s += a(2, 0, 0) + gate(x(3), Y, w, h, 'Gate 2', 'names ok?', { on: 0, now: ['7@gate', '10@after'] }) + z.ar('M' + (x(3) + 89) + ',282 V330', [x(3) + 89, 342], { on: 8, wait: '@refuses' }, RED, { a: 90 }) + z.tag('Refuse', x(3) + 89, 372, { on: 8, now: ['8@refuses'], wait: '@refuses' }) + a(3, 0, 0) + z.tile(x(4), Y, w, h, 'chat', 'Helen', ['gets the', 'answer'], { on: 0 });
    s += z.msg(x(2) - 30, 326, ['Next business day.', '[cutoff-times.md#1]'], { on: 5, now: ['5@answer'], wait: '@answer' }) + z.ltag('A chunk: a short piece of a page', x(2) - 30, 440, { on: 6, now: ['6@chunk'], wait: '@chunk' });
    s += z.code(96, 492, 1088, 'Log: one line for this turn', [['"cited": ["cutoff-times.md#1"], "note": "ok", "seconds": 2.4', 9, ['9@turn'], '@writes']], { on: 0, now: ['9@log'] }, 44);
    return { s: s, go: { 5: function (mv) { if (mv) k.pulse('n6', mv, [L(5, '@writes')]); } } };
  };

  S[7] = function () {
    var s = '', X = 96, W = 700, Z = 846, V = 338, hit = [0, 1, 9], c0 = X + 220;
    s += z.tags(X, 130, [['The old search', { on: 1, now: ['2@old'], wait: 0 }], ['The new search', { on: 1, now: ['1@new', '2@new'], wait: 0 }], ['The same questions', { on: 2, now: ['2@questions'], wait: '@same' }]]);
    s += z.sheet(X, 180, W, 300, { on: 0 }) + z.txt(c0 - 22, 222, 'First four results', { on: 0 }, B) + z.txt(X + 566, 222, 'Counts', { on: 6, wait: '@counts' }, B);
    s += [0, 1, 2].map(function (r) { var y = 272 + r * 76, t = z.txt(X + 26, y + 8, 'Question ' + (r + 1), { on: 0 }); [0, 1, 2, 3].forEach(function (i) { t += part(k.cell(c0 + i * 70, y, 'off', 52), KP({ on: 0 })); if (hit[r] === i) t += part(k.cell(c0 + i * 70, y, 'ok', 52), KP({ on: 4, wait: '@right' })); }); if (r === 2) t += part(k.xmark(c0 + 280, y), KP({ on: 4, wait: '@right' })); return t + part('<rect class="hl" x="' + (X + 560) + '" y="' + (y - 24) + '" width="90" height="48" rx="8"/>' + text(X + 604, y + 8, ['1', '0.5', '0'][r], { a: 'middle', s: B.s }), KP({ on: 6, now: ['6' + ['@one', '@half', '@zero'][r]], wait: ['@one', '@half', '@zero'][r] })); }).join('');
    s += z.paper(Z, 180, V, 136, 'Hit rate', GREEN, { on: 0, now: ['3@hit', '4@share'] }) + z.row(Z, 286, V, '2 of 3', '0.67', { on: 4, wait: '@four' }) + z.paper(Z, 344, V, 136, 'Mean reciprocal rank', NAVY, { on: 0, now: ['5@high', '7@reciprocal'] }) + z.row(Z, 450, V, '(1 + 0.5 + 0) / 3', '0.5', { on: 7, wait: '@average' });
    s += z.ltag('Is the right page there?', X, 540, { on: 4, now: ['4@right'], wait: '@share' }) + z.ltag('How high does it stand?', X + 300, 540, { on: 5, now: ['5@high'], wait: '@high' }) + z.note(X, 610, 'Example numbers', { on: 0 });
    return { s: s };
  };

  var sw = function (x, y, on, o) { return part('<rect x="' + x + '" y="' + (y - 15) + '" width="56" height="30" rx="15" fill="' + (on ? NAVY : '#D5D9E2') + '"/><circle cx="' + (x + (on ? 41 : 15)) + '" cy="' + y + '" r="11" fill="#fff"/>', KP(o)); };
  S[8] = function () {
    var s = '', X = 96, W = 470, N = ['Hybrid search', 'Second sorting', 'Several searches'], Z = 640;
    s += z.paper(X, 112, W, 256, 'Three new features', '#5E9698', { on: 0, now: ['1@features'] }) + N.map(function (t, i) { return z.txt(X + 26, 216 + i * 56, t, { on: 0 }) + sw(X + W - 86, 208 + i * 56, 0, { on: 0, off: '1@once' }) + sw(X + W - 86, 208 + i * 56, 1, { on: 1, wait: L(1, '@once') + 400 }) + part(text(X + W - 124, 216 + i * 56, '?', B), KP({ on: 3, wait: L(3, '@feature') + i * 200 })); }).join('');
    s += z.ar('M576,240 H622', [634, 240], { on: 1, wait: '@answers' }, RED) + z.sheet(648, 150, 300, 176, { on: 1, wait: '@answers' }) + z.txt(672, 194, 'Answers', { on: 1, wait: '@answers' }, B) + part('<path d="M676,226 C740,222 780,252 896,296" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/><path d="M908,302 l-17,2 l9,-15 Z" fill="' + RED + '"/>', KP({ on: 1, wait: '@worse' }));
    s += z.ltag('Which one is the cause?', 648, 366, { on: 3, now: [2, '3@cause'], wait: '@which' }) + z.ltag('Hidden', 972, 366, { on: 4, now: ['4@know', '5@hide'], wait: '@cannot' });
    s += z.chain(X, 470, [['Add one feature', { on: 6, now: ['6@one'], wait: '@add' }], ['Measure', { on: 6, now: ['6@measure'], wait: '@measure' }], ['Keep it, or take it out', { on: 6, now: ['8@keep'], wait: '@next' }], ['Add the next one', { on: 6, now: ['6@next'], wait: '@next' }]]);
    s += k.cells(X + 20, 560, 6, 6, function (i) { return i === 5 ? 'bad' : 'ok'; }, { on: 7, wait: '@six', step: 70 }, 40, 50) + z.txt(X + 320, 568, 'Six questions: one more or one less can be luck', { on: 7, wait: '@luck' }, B);
    return { s: s };
  };
})();
