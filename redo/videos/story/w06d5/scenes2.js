/* Steps 9 to 17: two answers, the test, the repair, three more issues, three questions, dos and don'ts, the whole picture.
   The outputs are real (.work/story/w06d5/facts): the search, the test and the index of the lab, and ten tries for each text. */
(function () {
  var k = KIT, S = k.S, t = k.h6, w = k.work, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, KP = t.KP, b = function (q) { return '<tspan style="' + bold + '">' + q + '</tspan>'; };
  var num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="17" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.8) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // one issue as a strip: the sign of GitHub, its number, its title
  var GH = k.real.gh, issue = function (n, title, o) { var tw = k.tw2(title, 23, 650); return part('<rect class="hl" x="90" y="98" width="1100" height="60" rx="16"/><g class="own"><rect x="96" y="104" width="1088" height="48" rx="12" fill="#fff" stroke="' + GH.edge + '" stroke-width="1.4" filter="url(#lift)"/><rect x="1078" y="112" width="98" height="32" rx="16" fill="' + GH.green + '"/>' + k.real.open(1098, 128, '#fff') + '</g>' + k.logo('github', 124, 128, 25) + '<text x="1113" y="135" style="font-size:20px;font-weight:600;fill:#fff">Open</text><text x="150" y="136" style="font-size:23px;font-weight:650;fill:' + GH.ink + '">' + title + '</text><text x="' + (160 + tw) + '" y="136" style="font-size:23px;font-weight:400;fill:' + GH.soft + '">#' + n + '</text>', KP(o)); };
  // the question of a customer, as a message in a chat
  var asks = function (t, o) { var W = k.tw2(t, 23, 600) + 52; return part('<defs><linearGradient id="askg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#76A7F0"/><stop offset="1" stop-color="#4F87DE"/></linearGradient></defs><g class="own"><rect x="96" y="164" width="' + W + '" height="48" rx="24" fill="url(#askg)"/></g><text x="122" y="196" style="font-size:23px;font-weight:600;fill:#fff">' + t + '</text>', KP(o)); };
  // a sheet with two lines: a name and what it means
  function duo(x, y, W, a, c, o, col, o2) { [a, c].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 46 > W) throw new Error('card too narrow: ' + q); }); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="98" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="86" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v66" stroke="' + (col || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 36, a, B), KP(o)) + part(text(x + 24, y + 68, c), KP(o2 || Object.assign({}, o, { now: [] }))); }

  // step 10: two pages, two answers
  S[10] = function () {
    var s = '', X = 96, W = 700, V = ['6', '6+8', '6+8', '6+8', '6', '6+8', '8', '6+8', '6', '6'].map(function (q) { return q === '6+8' ? ['6 or 8', 2] : [q + ' pm', q === '6' ? 1 : 0]; }), tm = function (i) { return V[i][1] === 1 ? L(5, '@four', 0) + i * 90 : V[i][1] === 0 ? L(5, '@one', 0) : L(6, '@five', 0) + i * 90; };
    s += part(k.paper(X, 106, W, 296, 'The prompt', '#5B7195'), KP({ on: 0 })) + t.block(X + 20, 182, W - 40, 50, 'Pay before ' + b('6 pm') + ' Eastern on a business day, …', t.NEWC, { on: 1, now: ['4@six'], wait: '@both' }) + t.block(X + 20, 246, W - 40, 50, 'Payments made before ' + b('8 pm') + ' Eastern on a …', t.OLDC, { on: 1, now: ['4@eight'], wait: L(1, '@both', 0) + 400 });
    s += part('<rect x="' + (X + 20) + '" y="312" width="' + (W - 40) + '" height="72" rx="12" fill="#DCE5F4"/>' + text(X + 40, 341, 'How late can I pay today,') + text(X + 40, 371, 'so that it posts the same day?'), KP({ on: 2, wait: '@how' })) + part(label(0, 370, 'It posts: it counts as paid', null, { left: 828 }), { on: 3, now: ['3@posts'], wait: '@posts' });
    s += part(arrow('M808,226 H888', [900, 226], NAVY), KP({ on: 4, cls: 'draw', wait: 0 })) + t.model(1030, 206, 1, 'm9', { on: 1, now: ['4@model'], wait: '@answer' });
    s += part(text(X, 458, 'The answers of 10 tries', B), KP({ on: 5, wait: 0 })) + V.map(function (q, i) { return part(t.res(X + i * 110, 506, 100, q[0], [BAD, GREEN, '#5B7195'][q[1]]), KP({ on: q[1] === 2 ? 6 : 5, wait: tm(i) })); }).join('');
    s += t.lab(X, 576, '4 times 6 pm, 1 time 8 pm', { on: 5, now: ['5@four'], wait: '@one' }) + t.lab(X + 350, 576, '5 times both', { on: 6, now: ['6@five'], wait: '@both' }) + part(label(0, 576, 'Two pages, two answers', null, { right: 1184 }), { on: 7, now: ['7@two'], wait: '@two' }) + part(t.small(X, 632, 'Real run of a small model on our computer'), KP({ on: 5, wait: 0 }));
    return { s: s, go: { 4: function (mv) { k.pulse('m9', mv, [600, 1800]); } } };
  };

  // step 11: the test, and it fails
  S[11] = function () {
    var s = '', X = 96, W = 772, R = 896, RW = 288, y = function (i) { return 180 + i * 34; };
    s += w.ide(X, 106, W, 304, 'tests/test_cutoff.py', { on: 0, now: ['1@test'] }, 'the test of Leo');
    [[C.k('from') + ' rag.hybrid ' + C.k('import') + ' hybrid', 1, '@writes', []], ['', 1, '@writes', []], [C.k('def') + ' ' + C.f('test_cutoff_page') + '():', 2, '@test', ['2@test']], ['  hits = hybrid(' + C.s('"What is the cutoff time today?"') + ', k=' + C.n('4') + ')', 3, '@question', ['3@question']], ['  pages = [h[' + C.s('"source"') + '] ' + C.k('for') + ' h ' + C.k('in') + ' hits]', 3, '@looks', ['3@looks']], ['  ' + C.k('assert') + ' ' + C.s('"payment-cutoffs.md"') + ' ' + C.k('in') + ' pages', 4, '@new', ['4@new']], ['  ' + C.k('assert') + ' ' + C.s('"cutoff-times.md"') + ' ' + C.k('not in') + ' pages', 4, '@old', ['4@old']]].forEach(function (q, i) { s += w.src(X + 12, y(i), W - 24, i + 1, q[0], { on: q[1], now: q[3], wait: q[2] }); });
    s += w.card(R, 106, RW, ['A test checks', 'one thing: passed', 'or failed'], { on: 2, now: ['2@checks'], wait: '@program' }) + duo(R, 252, RW, 'The new page', 'must be there', { on: 4, now: ['4@new'], wait: '@new' }, t.NEWC) + duo(R, 356, RW, 'The old page', 'must not be there', { on: 4, now: ['4@old'], wait: '@old' }, t.OLDC);
    s += w.term(X, 446, 1088, 148, 'Terminal of Leo', { on: 5, now: ['5@runs'], wait: 0 }) + w.cmd(X + 12, 510, 1064, '$ uv run python -m pytest -q tests/test_cutoff.py', { on: 5, now: ['5@runs'], wait: '@runs' }) + w.cmd(X + 12, 541, 1064, '<tspan fill="#FF6B5E">E  assert \'payment-cutoffs.md\' in [\'cutoff-times.md\', \'cutoff-times.md\', …</tspan>', { on: 5, now: ['5@pieces'], wait: '@because' }, 1) + w.cmd(X + 12, 572, 1064, '<tspan fill="#FF6B5E">1 failed in 1.40s</tspan>', { on: 5, now: ['5@fails', '6@fault'], wait: '@fails' }, 1);
    s += part(label(0, 624, 'Now a program sees the fault', null, { left: X }), { on: 6, now: ['6@program'], wait: '@program' }) + part(t.small(1184, 632, 'Real output, shortened', 'end'), KP({ on: 5, wait: '@fails' }));
    return { s: s };
  };

  // step 12: the repair
  S[12] = function () {
    var s = '', X = 96, W = 700, R = 826, RW = 358, y = function (i) { return 178 + i * 36; }, V = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function () { return ['6 pm', 1]; }), row = function (yy, c, name, h, o) { return part('<rect x="' + (R + 20) + '" y="' + (yy - 24) + '" width="318" height="42" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.6"/>' + text(R + 36, yy + 5, name) + text(R + 324, yy + 5, h, { a: 'end', s: bold }), KP(o)); };
    s += w.win(R, 104, RW, 158, 'The index', 'data', { on: 0, now: ['1@index'] }) + row(188, t.OLDC, 'cutoff-times.md', '8 pm', { on: 0, off: '2@deletes' }) + part('<rect x="' + (R + 20) + '" y="164" width="318" height="42" rx="8" fill="none" stroke="' + BAD + '" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(R + 179, 193, 'old page: taken out', { a: 'middle', s: 'fill:' + BAD }), KP({ on: 2, wait: '@deletes+350' })) + row(236, t.NEWC, 'payment-cutoffs.md', '6 pm', { on: 0 });
    s += w.term(X, 104, W, 250, 'Terminal of Leo', { on: 0 }) + w.cmd(X + 12, y(0), W - 24, '$ mv rag/docs/cutoff-times.md .', { on: 2, now: ['2@deletes'], wait: '@deletes' }) + w.cmd(X + 12, y(1), W - 24, '$ uv run python -m rag.ingest', { on: 2, now: ['2@command'], wait: '@command' }) + w.cmd(X + 12, y(2), W - 24, 'Indexed 32 chunks, 768 dims, model=nomic-embed-text', { on: 2, now: ['2@pieces'], wait: '@pieces' }) + w.cmd(X + 12, y(3), W - 24, '$ uv run python -m pytest -q tests/test_cutoff.py', { on: 3, now: ['3@test'], wait: '@runs' }) + w.cmd(X + 12, y(4), W - 24, '1 passed in 1.27s', { on: 3, now: ['3@passes'], wait: '@passes' });
    s += part(text(X, 424, '10 tries with the same question', B), KP({ on: 4, wait: '@asked' })) + part(t.small(X, 516, 'Real runs on our computer'), KP({ on: 4, wait: '@asked' }));
    s += V.map(function (q, i) { return part(t.res(X + i * 70.8, 466, 63, '6 pm', GREEN), KP({ on: 4, wait: L(4, '@ten#2', 0) + i * 90 })); }).join('');
    s += w.pr(R, 284, RW, 262, 'One page', 89, { on: 6, now: ['6@pull'], wait: '@pull' }) + w.txt(R + 24, 374, 'One page for the cutoff', { on: 6, wait: '@page' }, B) + w.txt(R + 24, 414, '− cutoff-times.md', { on: 6, wait: '@shows' }, w.BAD) + w.txt(R + 24, 450, '+ test_cutoff.py', { on: 6, wait: '@change' }, w.G) + w.txt(R + 24, 508, 'Waits for a yes', { on: 6, off: '7@yes', wait: '@team' }, { c: 'k' }) + w.approved(R + 24, 500, 'Approved, #88 is closed', { on: 7, wait: '@yes+350' });
    s += t.lab(X, 562, 'The same model', { on: 5, now: ['5@model'], wait: '@model' }) + t.lab(320, 562, 'The same instructions', { on: 5, now: ['5@instructions'], wait: '@instructions' }) + t.lab(X, 620, 'One page for each fact', { on: 8, now: ['8@one'], wait: '@one' }) + t.lab(392, 620, 'Changed? Delete the old one', { on: 8, now: ['8@changes'], wait: '@changes' });
    return { s: s };
  };

  // step 13: a question with two facts (facts/hops_table.txt)
  S[13] = function () {
    var s = '', X = 96, W = 590, X2 = 716, W2 = 468, y = function (i) { return 278 + i * 48 + (i > 3 ? 34 : 0); }, R = ['Turning AutoPay off', 'AutoPay after a return', 'Turning AutoPay on', 'When AutoPay runs', 'R01 Insufficient funds'], hot = function (i, o) { return part('<rect x="' + (X + 12) + '" y="' + (y(i) - 21) + '" width="' + (W - 24) + '" height="42" rx="7" fill="#C9D8F0"/>', KP(o)); };
    s += issue(91, 'The bot gives only half of an answer', { on: 0, now: ['1@issue'] }) + asks('My AutoPay came back with R01. Will AutoPay still run next month?', { on: 3, wait: 0 });
    s += duo(X, 236, W, 'AutoPay: a switch in the app', 'The app pays each bill by itself', { on: 2, off: 5, now: ['2@switch'], wait: '@switch' }, NAVY, { on: 2, off: 5, wait: '@pays' });
    s += t.block(X2, 232, W2, 50, 'Fact 1: what R01 means', NAVY, { on: 4, now: ['4@code'], wait: '@code' }) + t.block(X2, 294, W2, 50, 'Fact 2: what happens to AutoPay', NAVY, { on: 4, now: ['4@returned'], wait: '@returned' });
    s += part(k.paper(X, 232, W, 308, '', '#5B7195').replace(/<path class="rule"[^>]*>/, ''), KP({ on: 5, wait: 0 })) + hot(1, { on: 5, wait: '@two' }) + hot(4, { on: 5, wait: '@five' }) + part(R.map(function (r, i) { return text(X + 30, y(i) + 8, (i + 1) + '.') + text(X + 70, y(i) + 8, r); }).join(''), KP({ on: 5, wait: 0 }));
    s += part('<path d="M' + X + ',' + (y(3) + 41) + ' H' + (X + 310) + '" stroke="' + BAD + '" stroke-width="2.4" stroke-dasharray="7 6"/>' + text(X + W - 24, y(3) + 49, 'only 4 for the prompt', { a: 'end', s: 'fill:' + BAD }), KP({ on: 6, wait: '@four' })) + part(k.cross(X + 14, 574) + text(X + 40, 582.2, 'Half of the answer is missing', { s: bold + ';fill:' + BAD }), KP({ on: 6, wait: '@half' }));
    s += [['Search 1: What does R01 mean?', 'R01 Insufficient funds'], ['Search 2: What happens to AutoPay …?', 'AutoPay after a return']].map(function (q, i) { var yy = 366 + i * 138; return t.lab(X2, yy + 20, q[0], { on: 7, now: ['7@searches'], wait: i ? '@each' : '@two' }) + part(arrow('M' + (X2 + 36) + ',' + (yy + 44) + ' V' + (yy + 60), [X2 + 36, yy + 72], NAVY, { a: 90 }), KP({ on: 8, cls: 'draw', wait: i * 400 })) + t.block(X2, yy + 76, W2, 50, b('1.') + ' ' + q[1], GREEN, { on: 8, now: ['8@first'], wait: 200 + i * 400 }) + w.ok(X2 + W2 - 30, yy + 101, { on: 8, wait: '@right' }); }).join('');
    s += part(t.small(X, 628, 'Real places from the course search'), KP({ on: 5, wait: '@two' }));
    return { s: s };
  };

  // step 14: a row without its header (facts/hops_table.txt)
  S[14] = function () {
    var s = '', X = 96, W = 640, cx = [X + 26, X + 260, X + 480], cell = function (y, a, o) { return a.map(function (q, i) { return text(cx[i], y, q, o); }).join(''); };
    var V1 = [['3', 2], ['$0', 0], ['$3', 1], ['3 cents', 0], ['$3', 1], ['$0', 0], ['$3', 1], ['free', 0], ['$3', 1], ['free', 0]], V2 = V1.map(function () { return ['$3', 1]; });
    s += issue(93, 'The bot says: a payment with a debit card is free', { on: 0, now: ['1@issue'] });
    s += part('<rect class="sheet" x="' + X + '" y="176" width="' + W + '" height="50" rx="8"/><rect class="hl" x="' + (X + 4) + '" y="180" width="' + (W - 8) + '" height="42" rx="6"/>' + cell(209, ['Payment', 'Fee in dollars', 'Posts'], B), KP({ on: 2, now: ['3@header'], wait: 0 })) + part('<rect class="sheet" x="' + X + '" y="250" width="' + W + '" height="50" rx="8"/><rect class="hl" x="' + (X + 4) + '" y="254" width="' + (W - 8) + '" height="42" rx="6"/>' + cell(283, ['Debit card', '3', 'Same day']), KP({ on: 2, now: ['2@row'], wait: 0 }));
    s += part('<path d="M' + (X - 8) + ',238 H' + (X + W + 8) + '" stroke="' + BAD + '" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round"/>', KP({ on: 4, wait: '@cut' })) + part(label(0, 201, 'Piece 1: the header', null, { left: 790 }), { on: 4, now: ['4@header'], wait: '@header' }) + part(label(0, 275, 'Piece 2: 3 of what?', null, { left: 790 }), { on: 4, now: ['4@another'], wait: '@another' });
    s += part(text(X, 356, 'Only the row, 10 tries', B), KP({ on: 5, wait: '@only' })) + t.ten(X, 396, 110, V1, 6, function (i) { return V1[i][1] === 1 ? L(6, '@four', 0) + i * 80 : V1[i][1] === 0 && i !== 3 ? L(6, '@four#2', 0) + i * 80 : L(6, '@free', 0) + 300; });
    s += part(label(0, 348, '4 of 10 say $3', null, { right: 1184 }), { on: 6, now: ['6@three'], wait: '@three' }) + part(text(X, 476, 'The header and the row, 10 tries', B), KP({ on: 7, wait: '@header' })) + t.ten(X, 516, 110, V2, 7, function (i) { return L(7, '@ten', 0) + i * 80; }) + part(label(0, 468, '10 of 10 say $3', null, { right: 1184 }), { on: 7, now: ['7@ten'], wait: '@right' });
    s += t.lab(X, 592, 'Repeat the header in each piece', { on: 8, now: ['8@repeat'], wait: '@repeat' }) + part(t.small(1184, 600, 'Real run of a small model on our computer', 'end'), KP({ on: 6, wait: 0 }));
    return { s: s };
  };

  // step 15: the filter comes before the ranking (facts/acl/acl.txt, rag/acl.py)
  S[15] = function () {
    var s = '', X = 96, W = 640, R = 756, RW = 428, y = function (i) { return 302 + i * 36; }, STAFF = '#A06353', P = [['Second waiver rule', 1], ['Courtesy waiver', 0], ['Fee amount', 0], ['Waiver code', 1]];
    s += issue(95, 'A customer saw a page of the staff', { on: 0, now: ['1@staff'] }) + asks('Can you waive (cancel) a second late fee for me this year?', { on: 2, wait: '@can' });
    s += part(k.paper(X, 226, W, 214, 'The best four pieces', '#5B7195').replace(/<path class="rule"[^>]*>/, ''), KP({ on: 3, wait: 0 })) + P.map(function (r, i) { var c = r[1] ? STAFF : k.INK; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y(i) - 17) + '" width="' + (W - 20) + '" height="34" rx="7"/>' + text(X + 26, y(i) + 8.2, (i + 1) + '. ' + r[0]) + text(X + W - 26, y(i) + 8.2, r[1] ? 'staff-fee-waivers.md' : 'late-fees.md', { a: 'end', s: 'fill:' + c }), KP({ on: 3, now: r[1] ? ['3@staff', '6@takes'] : [], wait: 100 + i * 150 })); }).join('');
    s += duo(R, 226, RW, 'Instructions', 'Do not show pages of the staff', { on: 4, off: 5, now: ['4@instruction'], wait: '@instruction' }, '#5B7195') + part(arrow('M' + (R + 80) + ',322 V356', [R + 80, 368], NAVY, { a: 90 }), KP({ on: 4, off: 5, cls: 'draw', wait: '@model' })) + t.model(R + 80, 428, .62, 'm14', { on: 4, off: 5, now: ['4@model'], wait: '@model' }) + part(label(0, 428, 'Can repeat all of it', null, { left: R + 164 }), { on: 4, off: 5, now: ['4@repeat'], wait: '@repeat' });
    s += w.ide(R, 226, RW, 214, 'acl.py', { on: 5, now: ['5@list'], wait: 0 }, 'who may read it');
    ['ACCESS = {', '  ' + C.s('"late-fees.md"') + ': EVERYONE,', '  ' + C.s('"staff-fee-waivers.md"') + ':', '     {' + C.s('"staff"') + '},', '}'].forEach(function (l, i) { s += w.src(R + 12, 296 + i * 30, RW - 24, i + 1, l, { on: 5, now: i === 2 || i === 3 ? ['5@read'] : [], wait: L(5, '@writes', 0) + i * 160 }); });
    var lane = function (Y, N, on, wt, ch, res, ok) { var q = N.map(function (v, i) { var x = X + i * 158, f = v === 'Filter'; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (Y - 29) + '" width="124" height="58" rx="11"/><rect x="' + x + '" y="' + (Y - 24) + '" width="114" height="48" rx="8" fill="' + (f ? '#DCE5F4' : '#fff') + '" stroke="' + (f ? NAVY : '#8793AC') + '" stroke-width="1.6"/>' + text(x + 57, Y + 8.2, v, { a: 'middle', s: f ? bold : '' }), KP({ on: on[i], now: f ? [on[i] + (on[i] === 6 ? '@filters' : '@filter')] : [], wait: wt[i] })) + (i ? part(arrow('M' + (x - 38) + ',' + Y + ' H' + (x - 18), [x - 6, Y], NAVY), KP({ on: on[i], wait: wt[i] })) : ''); }).join('');
      return q + ch.map(function (c, i) { var x = 586 + i * 118; return part(c ? t.res(x, Y, 108, 'Late fee', GREEN) : '<rect x="' + x + '" y="' + (Y - 23) + '" width="108" height="46" rx="8" fill="#fff" stroke="' + BAD + '" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(x + 54, Y + 8.2, 'Staff', { a: 'middle', s: 'fill:' + BAD }), KP({ on: res[1], wait: L(res[1], res[2], 0) + i * 120 })); }).join('') + part(text(1184, Y + 8.2, res[0], { a: 'end', s: bold + ';fill:' + (ok ? GREEN : BAD) }), KP({ on: res[1], wait: res[3] })); };
    s += lane(488, ['Filter', 'Rank', 'Keep 4'], [6, 7, 7], ['@filters', '@ranks', '@keeps'], [1, 1, 1, 1], ['4 left', 9, '@gets', '@four'], 1) + lane(562, ['Rank', 'Keep 4', 'Filter'], [8, 8, 8], [0, 150, '@filter'], [0, 1, 1, 0], ['2 left', 8, '@two', '@two#2'], 0);
    s += part(t.small(X, 628, 'Real output of the course search, with the filter of the lab'), KP({ on: 3, wait: '@two' }));
    return { s: s, go: { 4: function (mv) { k.pulse('m14', mv, [k.when(4, '@repeat')]); } } };
  };

  // step 16: three questions, and the place to repair
  S[16] = function () {
    var s = '', X = 96, W = 480, X2 = 760, W2 = 424, Y = [120, 268, 508], CX = X + 62;
    var ans = function (y, wd, on, wt, c) { return part(arrow('M' + (CX + W + 12) + ',' + y + ' H' + (X2 - 24), [X2 - 12, y], c), KP({ on: on, cls: 'draw', wait: wt })) + part(text((CX + W + X2) / 2 - 4, y - 14, wd, { a: 'middle', s: bold + ';fill:' + c }), KP({ on: on, wait: wt })); };
    var ask = function (i, a, c, o, o2) { return num(X + 24, Y[i] + 43, i + 1, { on: i ? o.on : 1, wait: i ? 0 : '@three' }) + duo(CX, Y[i], W, a, c, o, '#8DA3C4', o2); };
    s += ask(0, 'Is the right text in the prompt?', 'Print it, and read it', { on: 0, now: ['2@prompt'] }, { on: 2, wait: '@text' }) + ans(Y[0] + 43, 'Yes', 3, '@yes', GREEN) + duo(X2, Y[0], W2, 'Repair the instructions', 'Or change the model', { on: 3, now: ['3@instructions'], wait: '@instructions' }, '#7FA487', { on: 3, wait: '@change' });
    s += part(arrow('M' + (CX + 70) + ',216 V244', [CX + 70, 256], BAD, { a: 90 }), KP({ on: 4, cls: 'draw', wait: '@not' })) + part(text(CX + 94, 244, 'No', { s: bold + ';fill:' + BAD }), KP({ on: 4, wait: '@not' }));
    s += ask(1, 'Is the right text in the index?', 'Search the pages for it', { on: 4, now: ['4@index'], wait: '@look' }, { on: 4, wait: '@text' }) + ans(Y[1] + 43, 'Yes', 5, '@yes', GREEN) + duo(X2, Y[1], W2, 'Repair the search', 'Split the question, search wider', { on: 5, now: ['5@search'], wait: '@missed' }, '#7FA487', { on: 5, wait: '@repair' });
    s += part(arrow('M' + (CX + 70) + ',364 C' + (CX + 70) + ',424 ' + (CX + 130) + ',427 ' + (CX + 200) + ',427 H' + (X2 - 24), [X2 - 12, 427], BAD), KP({ on: 6, cls: 'draw', wait: '@not' })) + part(text((CX + W + X2) / 2 - 4, 413, 'No', { a: 'middle', s: bold + ';fill:' + BAD }), KP({ on: 6, wait: '@not' })) + duo(X2, 384, W2, 'Repair the pages', 'Missing, or cut badly', { on: 6, now: ['6@pages'], wait: '@page' }, '#C07F6E', { on: 6, wait: '@cut' });
    s += ask(2, 'Is an old page there too?', 'It can come first again', { on: 7, now: ['7@old'], wait: 0 }, { on: 7, wait: '@there' }) + ans(Y[2] + 43, 'Yes', 7, '@delete', GREEN) + duo(X2, Y[2], W2, 'Delete the old page', 'And build the index again', { on: 7, now: ['7@delete'], wait: '@delete' }, '#7FA487');
    return { s: s, dy: 6 };
  };

  // step 17: two columns, each rule with its reason
  S[17] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, c2 = [['Do', '#E3EFE3', [
      ['Read the text in the prompt first', 'The fault is often there', 2, '@read', '@fault'],
      ['Keep one page for each fact', 'Two pages give two answers', 3, '@keep', '@two'],
      ['Write a date on each page', 'A model cannot see that it is old', 4, 0, '@model'],
      ['Test each wrong answer', 'Then it cannot come back', 5, '@put', '@cannot']]],
      ['Do not', '#F6E9E3', [
      ['Start with the instructions', 'They cannot repair an old text', 6, '@start', '@repair'],
      ['Trust pieces that you never read', 'A row with no header helps nobody', 7, '@trust', '@row'],
      ['Protect a page with an instruction', 'A user can talk the model out of it', 8, '@protect', '@user'],
      ['Let the bot guess', 'No page? It must say so', 9, '@let', '@page']]]];
    c2.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 18: the way of the text, the four faults at their places, and the work for the viewer
  S[18] = function () {
    var s = '', X = [96, 383, 670, 957], W = 227, Y = 122, H = 92, F = [['Index', 'All pages, in pieces', 2, '@index', '#E3EFE3', '#7FA487'], ['Search', 'Brings four pieces', 2, '@search', '#E3EFE3', '#7FA487'], ['Prompt', 'All that it reads', 2, '@prompt', '#DCE5F4', '#8DA3C4'], ['Model', 'Writes the answer', 3, '@model', '#E9E2F1', '#A08FB5']];
    F.forEach(function (f, i) { if (k.tw(f[1]) + 12 > W) throw new Error('block too narrow: ' + f[1]); s += part('<rect class="hl" x="' + (X[i] - 6) + '" y="' + (Y - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="15"/><rect x="' + X[i] + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="11" fill="' + f[4] + '" stroke="' + f[5] + '" stroke-width="1.6"/>' + text(X[i] + W / 2, Y + 39, f[0], { a: 'middle', s: bold }) + text(X[i] + W / 2, Y + 72, f[1], { a: 'middle' }), KP({ on: i ? 1 : 0, now: [f[2] + f[3]].concat(i === 3 ? ['5@model'] : []), wait: i * 250 })) + (i ? part(arrow('M' + (X[i - 1] + W + 10) + ',' + (Y + H / 2) + ' H' + (X[i] - 24), [X[i] - 12, Y + H / 2], NAVY), KP({ on: 1, cls: 'draw', wait: i * 250 })) : ''); });
    [[0, 0, 'Old page', '@old'], [1, 0, 'Double question', '@double'], [0, 1, 'Bad cut', '@bad'], [1, 1, 'Missing filter', '@filter']].forEach(function (q) { s += part('<rect class="hl hbad" x="' + X[q[0]] + '" y="' + (242 + q[1] * 58) + '" width="' + W + '" height="48" rx="9"/><rect x="' + X[q[0]] + '" y="' + (242 + q[1] * 58) + '" width="' + W + '" height="48" rx="9" fill="none" stroke="#C79C8C" stroke-width="1.6"/>' + k.xmark(X[q[0]] + 24, 266 + q[1] * 58) + text(X[q[0]] + 46, 274 + q[1] * 58, q[2]), KP({ on: 4, now: ['4' + q[3]], wait: q[3] })); });
    s += w.ok(X[3] + 24, 266, { on: 5, wait: '@model' }) + w.txt(X[3] + 46, 274, 'No fault here', { on: 5, wait: '@model' }, w.G);
    var A = 96, TY = 384;
    s += part(k.paper(A, TY, 1088, 236, 'Your turn: the last wrong answer of your own bot', NAVY), KP({ on: 6, wait: 0 }));
    [['Print the text that the search brought', '@print', 7], ['Read each line', '@read', 7], ['Ask the three questions', '@questions', 8], ['Repair the place that failed', '@repair', 8]].forEach(function (q, i) { var x = A + 28 + (i % 2) * 560, y = TY + 106 + Math.floor(i / 2) * 72; s += num(x + 17, y, i + 1, { on: q[2], wait: q[1] }) + w.txt(x + 50, y + 8.2, q[0], { on: q[2], wait: q[1] }); });
    return { s: s, dy: 6 };
  };
})();
