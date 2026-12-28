/* Steps 2 to 9 */
(function () {
  var k = KIT, S = k.S, t = k.h10, v = k.studio, w = k.work, d = k.d3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, bold = t.bold, KP = w.KP, C = k.tokd, keep = t.keep, PAGE = t.PAGE, NOTE = t.NOTE, GONE = { x: 0, y: 0, o: 0 }, FAR = { x: -3000, y: 0 }, IO = 'ease-in-out';
  var hop = function (id, p, a) { v.move(id, true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { y: p.y - 12, z: (p.z || 0) + 56 }), v.IO], [a + 880, p]]); };
  var OX = 800, CXX = 930, W = 260, binder = function (o, f) { return part(k.halo(OX, 216, 104, 50) + k.draw('Binder', OX, 214, 2.25, f), o); }, pg = function (o) { return keep(k.paper(CXX, 122, W, 172, 'Page 12', PAGE), o); }, nt = function (o) { return keep(k.paper(CXX, 382, W, 134, 'Note', NOTE), o); }, PY = 218, NY = 478;

  // step 2: the issue, the change, the search
  S[2] = function () {
    var s = '', X = 96, R = 652, W = 532;
    s += w.issue(X, 110, W, 132, 'The bot gives an old late fee', 118, { on: 1, now: ['1@issue'], wait: '@issue' }, { by: 'the support team', repo: 'billbird / support-bot' }) + w.who('Leo', 172, 366, 1.08, { on: 0, now: ['1@leo', '4@leo'] });
    s += w.pr(R, 110, W, 132, 'Late fee: $30', 117, { on: 2, now: ['2@pull'], wait: '@pull' }).replace(/<rect [^>]*height="32" rx="16"[^>]*>[\s\S]*?Open<\/text>/, '<rect x="' + (R + W - 122) + '" y="122" width="106" height="32" rx="16" fill="#8250DF"/><text x="' + (R + W - 69) + '" y="145" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#fff">Merged</text>') + w.txt(R + 24, 212, '1 line changed', { on: 2, wait: '@line' }, { c: 'k' }) + w.approved(R + 250, 204, 'In the search index', { on: 3, wait: '@index' });
    s += w.ide(R, 262, W, 148, 'help/late-fees.md', { on: 2, now: ['2@line'], wait: '@changed' }) + w.src(R + 12, 340, W - 24, 5, 'The late fee is $25.', { on: 2, now: [], wait: '@line' }, 'del') + w.src(R + 12, 378, W - 24, 5, 'The late fee is $30.', { on: 2, now: [], wait: '@line+300' }, 'add');
    k.dir = 'support-bot';
    s += w.term(X, 432, 1088, 128, 'Terminal of Leo', { on: 4, now: [], wait: 0 }) + w.typ('ty2', X + 12, 504, 1064, '$ uv run python -m rag.acl_search', { on: 4, now: ['4@asks'], wait: 0 }, L(4, '@asks', 0), 42) + w.cmd(X + 12, 540, 1064, "cust-1001 results ['late-fees.md#0@v2', 'late-fees.md#1@v1']", { on: 4, now: ['4@finds'], wait: '@finds' }) + w.tag('Version 2 says $30', 1056, 535, { on: 4, now: ['4@thirty'], wait: '@thirty' });
    s += w.ok(112, 604, { on: 5, wait: '@page' }) + w.txt(140, 612, 'The page', { on: 5, wait: '@page' }, w.G) + w.ok(352, 604, { on: 5, wait: '@search' }) + w.txt(380, 612, 'The search', { on: 5, wait: '@search' }, w.G) + part(k.xmark(620, 604), KP({ on: 5, wait: '@answer' })) + w.txt(646, 612, 'The answer', { on: 5, wait: '@answer' }, w.BAD);
    return k.typed({ s: s }, 5);
  };

  // step 3: the way of a question. The answer comes in front of the search and the model
  S[3] = function () {
    var s = '', Y = 330, P = { x: 470, y: Y, rx: -10, ry: -12 }, IN = v.on(P, { x: 0, y: 14, z: -30 }), Q0 = { x: 176, y: Y, rx: -10, ry: -12 }, Q1 = { x: 330, y: Y, z: 40, rx: -10, ry: -12, s: .86 }, BACK = { x: 210, y: 474, rx: -10, ry: -12 }, M = { x: 1040, y: Y - 10, z: 20, rx: -10, ry: -12, s: .6, o: 0 };
    s += w.term(96, 108, 1088, 82, 'Log of the bot', { on: 0 }) + w.cmd(108, 172, 1064, 'question="What is the late fee?"  cache=hit', { on: 1, now: ['1@hit'], wait: '@says' });
    s += v.scene(v.shade('b3f', 340, 60, .14) + v.glass('b3w', 236, 170, '', { d: 84, r: 28, e: 9 }) + v.solid('b3a', '$25', 150, 72, 'mint', { d: 30, fs: 32 }) + v.solid('b3q', 'Late fee?', 160, 60, 'blue', { d: 26, fs: 25 }) + v.solid('b3o', '$25', 150, 72, 'mint', { d: 30, fs: 32 }), { on: 0 }, 'b3c', [2600, '45% 45%']);
    s += w.tag('Cache', 470, 456, { on: 2, now: ['2@cache', '5@stored'], wait: '@cache' }) + w.ar('M596,' + Y + ' H668', [680, Y], { on: 3, wait: '@searches' }, NAVY) + w.win(690, Y - 66, 210, 132, 'Search', 'find', { on: 3, now: ['3@searches', '4@search'], wait: '@searches' }) + w.txt(716, Y + 34, 'Help pages', { on: 3, wait: '@pages' }, { c: 'k' }) + w.ar('M910,' + Y + ' H954', [966, Y], { on: 3, wait: '@model' }, NAVY) + k.llm(1050, Y - 2, 1.1, 'n3', { on: 3, now: ['3@model', '4@model'], wait: '@model' });
    s += w.tag('Time and money, each time', 934, 480, { on: 4, now: ['4@time'], wait: '@time' }) + [['No search', 656], ['No model', 834], ['No look at the page', 1060]].map(function (q, i) { return w.tag(q[0], q[1], 548, { on: 6, now: ['6' + ['@search', '@model', '@look'][i]], wait: ['@search', '@model', '@look'][i] }); }).join('');
    function rest(n) { v.move('b3f', false, [[0, { x: P.x, y: 440, z: -60 }]]); v.move('b3w', false, [[0, P]]); v.move('b3a', false, [[0, n < 1 ? GONE : n === 1 || n > 3 ? IN : GONE]]); v.move('b3q', false, [[0, Q0]]); v.move('b3o', false, [[0, n > 4 ? BACK : GONE]]); }
    return { s: s, go: {
      0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); v.move('b3a', false, [[0, IN]]); v.glow('b3wr', mv, L(2, '@cache', 0), 1300); }, 3: function (mv) { rest(3); v.move('b3a', false, [[0, mv ? GONE : GONE]]); },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@stores', 0); v.move('b3a', true, [[0, M], [a, M, v.IO], [a + 180, Object.assign({}, M, { o: 1 }), v.IO], [a + 1050, IN]]); } },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@comes', 0), b = Math.max(a + 900, L(5, '@takes', 0)); v.move('b3q', true, [[0, Q0], [a, Q0, v.IO], [a + 700, Q1], [b + 500, Q1, v.IO], [b + 1100, Q0]]); v.move('b3o', true, [[0, Object.assign({}, IN, { o: 0 })], [b, Object.assign({}, IN, { o: 0 })], [b + 120, Object.assign({}, IN, { z: 50 }), v.IO], [b + 950, BACK]]); } }, 6: function () { rest(6); }
    } };
  };

  // step 4: two fields, and a limit of one day
  S[4] = function () {
    var s = '', X = 96, tx = function (h) { return 130 + h * 41; };
    s += k.person('Leo', 640, 420, 2.2, { on: 0, off: '1@entry', now: ['1@leo'] }) + w.ide(X, 110, 620, 170, 'One stored answer', { on: 1, now: ['1@entry'], wait: '@entry' }, 'Cache') + w.src(X + 12, 190, 596, 1, C.s('"question"') + ': ' + C.s('"What is the late fee?"') + ',', { on: 1, now: ['1@question'], wait: '@question' }) + w.src(X + 12, 228, 596, 2, C.s('"answer"') + ': ' + C.s('"The late fee is $25."'), { on: 1, now: ['1@answer'], wait: '@answer' });
    s += part('<rect class="sheet" x="744" y="110" width="440" height="170" rx="14"/>' + text(772, 152, 'Not in the entry', B), KP({ on: 2, wait: 0 })) + part(k.xmark(784, 194) + text(812, 202, 'Which page?'), KP({ on: 2, wait: '@page' })) + part(k.xmark(784, 240) + text(812, 248, 'Is it still true?'), KP({ on: 2, wait: '@old' }));
    s += w.txt(X, 336, 'With a time limit of one day', { on: 3, wait: '@limit' }, B) + part('<path d="M130,440 H1160" stroke="#A9B8CF" stroke-width="3" stroke-linecap="round"/>' + [['Morning', 130], ['Noon', 340], ['Evening', 700], ['The next day', 1130]].map(function (q, i) { return '<circle cx="' + q[1] + '" cy="440" r="8" fill="#5B7195"/>' + text(q[1] - (i === 3 ? 30 : 0), 482, q[0], { a: i ? 'middle' : 'start', c: 'k' }); }).join(''), KP({ on: 3, wait: '@limit' }));
    s += part('<rect x="130" y="380" width="1000" height="40" rx="12" fill="#DCE5F4"/>' + text(150, 408, 'Stored: $25'), KP({ on: 3, wait: '@day' })) + part('<rect x="340" y="380" width="790" height="40" rx="12" fill="#CF6D57"/><text x="735" y="408" text-anchor="middle" style="fill:#fff;font-weight:650">Old, and still in use</text>', KP({ on: 5, wait: '@wrong' })) + w.tag('The page changes', 340, 536, { on: 4, now: ['4@old'], wait: '@old' }) + w.tag('It goes away', 1090, 536, { on: 4, now: ['4@next'], wait: '@next' });
    return { s: s };
  };

  // step 5: the notes at the desk
  S[5] = function () {
    var s = '', put = function (mv) { var a = L(3, '@puts', 0); k.fly('n4', mv, [[0, [1010, 330], 0], [a, [1010, 330], 0], [a + 150, [1010, 330], 1, IO], [a + 900, [OX, 400], 1, IO], [a + 1200, [OX, 424], 0]]); }, BED2 = '“What does an extra bed cost?”';
    s += t.lobby({ on: 0 }) + t.desk({ on: 0, now: ['1@hotel', '3@receptionist'] }, { box: { m: 4 } }) + t.guest({ on: 2, off: 4, now: ['2@guests'], wait: '@guests' }, t.G3) + t.guest({ on: 5, now: ['5@guest'], wait: '@next' }, t.G1) + t.tag(BED2, 10, -34, 96, { on: 2, off: 3, now: ['2@costs'], wait: '@costs' }) + part(label(0, 612, '“Forty dollars.”', t.at(30, 6), { left: 370, from: [396, 592] }), { on: 5, now: ['5@old'], wait: '@old' });
    s += binder({ on: 2, now: ['2@binder', '4@binder'], wait: '@binder' }, { h: 18 }) + pg({ on: 2, wait: '@binder' }) + keep(text(CXX + 24, PY + 8.2, 'Extra bed'), { on: 2, off: '4@changes', wait: '@binder' }) + keep(text(CXX + W - 24, PY + 8.2, '$40', { a: 'end', s: bold }), { on: 2, off: '4@changes', wait: '@binder' }) + part(k.hi(CXX + 10, PY, W - 20) + text(CXX + 24, PY + 8.2, 'Extra bed') + text(CXX + W - 24, PY + 8.2, '$50', { a: 'end', s: bold }), KP({ on: 4, now: ['4@changes'], wait: '@changes' }));
    s += part(k.halo(OX, 470, 84, 40) + k.draw('NoteBox', OX, 468, 4.4, { sh: 0, m: 4 }), { on: 3, now: ['3@box', '4@box'], wait: '@box' }) + t.fly3('n4', 'Note', 2.2, { on: 3, off: 4, wait: 0 }) + nt({ on: 3, wait: '@note' }) + t.hl(CXX, NY, W, 'Extra bed', '$40', { on: 3, now: ['3@note', '5@note'], wait: '@note' });
    s += t.lab(690, 330, 'The new page', { on: 4, now: ['4@page'], wait: '@page' }) + t.lab(690, 572, 'Nobody looks here', { on: 4, off: 5, now: ['4@nobody'], wait: '@nobody' }) + t.lab(690, 572, 'The second copy', { on: 5, now: ['5@second'], wait: '@second' }) + part(label(0, 612, 'Receptionist', t.at(30, 6), { left: 396, from: [416, 592] }), { on: 3, off: 5, now: ['3@receptionist'], wait: '@receptionist' });
    return { s: s, go: { 3: put } };
  };

  // step 6: the date on the note, the list, the mark
  S[6] = function () {
    var s = '', NX = 690, NW = 236, LX = 948, LW = 240, BX = NX + 118, LY = function (i) { return 206 + i * 44; };
    s += t.lobby({ on: 0 }) + t.desk({ on: 0, now: ['3@receptionist', '4@she'] }, { box: { m: 4 } }) + part(label(0, 612, 'Receptionist', t.at(30, 6), { left: 396, from: [416, 592] }), { on: 3, now: ['3@receptionist'], wait: '@receptionist' });
    s += keep(k.paper(NX, 112, NW, 216, 'Note', NOTE) + t.ln(NX, LY(0), NW, 'Extra bed', '$40'), { on: 0, off: '4@throws' }) + t.hl(NX, LY(1), NW, 'Page', '12', { on: 1, off: '4@throws', now: ['1@number'], wait: '@number' }) + t.hl(NX, LY(2), NW, 'Date', '1 March', { on: 1, off: '4@throws', now: ['1@date', '3@dates'], wait: '@date' });
    s += keep(k.paper(LX, 112, LW, 216, 'List of pages', PAGE) + text(LX + 24, LY(0) + 8.2, 'Page 11') + text(LX + LW - 24, LY(0) + 8.2, '4 Feb', { a: 'end' }) + text(LX + 24, LY(2) + 8.2, 'Page 13') + text(LX + LW - 24, LY(2) + 8.2, '9 Jan', { a: 'end' }), { on: 2, wait: '@list' }) + t.hl(LX, LY(1), LW, 'Page 12', '1 June', { on: 2, now: ['3@dates'], wait: '@dates' });
    s += t.lab(NX, 384, '1 March or 1 June? The note is old', { on: 4, off: '4@throws', now: [], wait: '@different' });
    // she throws the old note into the bin, reads the page, and writes a new note
    s += part(k.draw('PaperBin', BX, 520, 2.4, { full: 0 }), KP({ on: 4, off: '4@throws+1000', wait: '@throws-300' })) + part(k.draw('PaperBin', BX, 520, 2.4, { full: 1 }), KP({ on: 4, off: 5, wait: '@throws+1000' })) + t.fly3('n6', 'Note', 3.2, { on: 4, off: 5, wait: '@throws' });
    s += part(k.paper(NX, 112, NW, 172, 'Page 12', PAGE), KP({ on: 4, off: '5@note', wait: '@reads' })) + t.hl(NX, LY(0), NW, 'Extra bed', '$50', { on: 4, off: '5@note', now: ['4@reads'], wait: '@reads' });
    s += keep(k.paper(NX, 112, NW, 262, 'Note', NOTE) + t.ln(NX, LY(0), NW, 'Extra bed', '$50') + t.ln(NX, LY(1), NW, 'Page', '12') + t.ln(NX, LY(2), NW, 'Date', '1 June'), { on: 5, wait: '@note' }) + t.hl(NX, LY(3), NW, 'Mark', 'guest', { on: 5, now: ['5@mark'], wait: '@mark' });
    s += w.tag('Guest', 740, 520, { on: 5, now: ['5@guest'], wait: '@guest' }) + w.txt(800, 528, 'everybody can hear it', { on: 5, wait: '@guest' }) + w.tag('Staff', 740, 576, { on: 5, now: ['5@staff'], wait: '@staff' }) + w.txt(800, 584, 'only for the staff', { on: 5, wait: '@staff' });
    return { s: s, go: { 4: function (mv) { var a = L(4, '@throws', 0); k.fly('n6', mv, [[0, [BX, 230], 0], [a, [BX, 230], 0], [a + 150, [BX, 230], 1, IO], [a + 900, [BX, 420], 1, IO], [a + 1100, [BX, 446], 0]]); } } };
  };

  // step 7: the pairs
  S[7] = function () {
    return { s: d.table(96, 104, 1088, [132, 560], ['At the desk', 'In the bot'], [
      [['The binder', 1, '@binder'], ['The search index: the text of all pages', 1, '@index']], [['The box', 2, '@box'], ['The cache', 2, '@cache']], [['One note', 2, '@note'], ['One stored answer', 2, '@stored']],
      [['The date', 3, '@date'], ['The version of a text', 3, '@version']], [['The mark', 3, '@mark'], ['The reader', 3, '@reader']], [['The receptionist reads', 4, '@reads'], ['The bot has only a score', 5, '@score']]], { H: 78, HD: 56 }) };
  };

  // step 8: two chunks, and the version of one of them goes up
  S[8] = function () {
    var s = '', P = { x: 420, y: 274, rx: -10, ry: -10 }, A = v.on(P, { x: 0, y: -52, z: -26 }), Z = v.on(P, { x: 0, y: 56, z: -26 }), bar = function (x, y, a, c, o) { return part([.5, .9, .35, .7, .55, .95, .4, .8].map(function (h, i) { h = i % 2 ? h : (h + a) % 1 * .7 + .3; return '<rect x="' + (x + i * 17) + '" y="' + (y - h * 40) + '" width="11" height="' + h * 40 + '" rx="4" fill="' + c + '"/>'; }).join(''), KP(o)); };
    s += v.scene(v.glass('v8w', 560, 250, '', { d: 80, r: 28, e: 9 }) + v.solid('v8a', 'The late fee is $25.', 480, 86, 'sky', { d: 40, fs: 26, sub: 'late-fees.md, version 1' }) + v.solid('v8b', 'The late fee is $30.', 480, 86, 'blue', { d: 40, fs: 26, sub: 'late-fees.md, version 2' }) + v.solid('v8c', 'Ask us to cancel one late fee …', 480, 86, 'sky', { d: 40, fs: 26, sub: 'late-fees.md, version 1' }), { on: 0 }, 'v8z', [2600, '34% 38%']);
    s += w.txt(140, 124, 'One help page in the index', { on: 0 }, B) + w.tag('Chunk', 212, 440, { on: 1, now: ['1@chunks'], wait: '@chunks' }) + w.tag('A version for each chunk', 440, 440, { on: 2, now: ['2@version'], wait: '@version' });
    s += w.txt(800, 170, 'The numbers for the search', { on: 4, wait: '@list' }, B) + bar(810, 240, .1, '#A9BDDA', { on: 4, off: '4@new', wait: '@list' }) + bar(810, 240, .45, '#4680DB', { on: 4, now: [], wait: '@new' }) + bar(810, 344, .25, '#A9BDDA', { on: 4, wait: '@list' }) + w.txt(980, 236, 'new vector', { on: 4, wait: '@new' }, B) + w.txt(980, 340, 'no change', { on: 4, wait: '@only' }, { c: 'k' });
    s += w.term(96, 482, 1088, 92, 'Real output of the lab', { on: 3, now: [], wait: 0 }) + w.cmd(108, 552, 1064, '[mid] put late-fees.md: 1 embedded, 1 reused', { on: 3, now: ['3@only'], wait: '@ran' }) + w.tag('A deleted page: its chunks and vectors go too', 640, 616, { on: 5, now: ['5@vectors'], wait: '@chunks' });
    function rest(n) { v.move('v8w', false, [[0, P]]); v.move('v8a', false, [[0, n < 3 ? A : GONE]]); v.move('v8b', false, [[0, n < 3 ? GONE : A]]); v.move('v8c', false, [[0, Z]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) { hop('v8a', A, L(1, '@chunks', 0)); hop('v8c', Z, L(1, '@chunks', 0) + 260); } }, 2: function () { rest(2); },
      3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@fee', 0), up = Object.assign({}, A, { z: 70, y: A.y - 8 }); v.move('v8a', true, [[0, A], [a, A, v.OUT], [a + 260, Object.assign({}, up, { rx: 80 })], [a + 261, FAR]]); v.move('v8b', true, [[0, FAR], [a + 260, FAR], [a + 261, Object.assign({}, up, { rx: -90 }), v.OUT], [a + 640, up, v.IO], [a + 1000, A]]); }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };

  // step 9: four fields, and the look at the version
  S[9] = function () {
    var s = '', X = 96, A = { x: 330, y: 470, rx: -12, ry: 8 }, I = { x: 950, y: 470, rx: -12, ry: -8 }, y = function (i) { return 190 + i * 38; }, F = [['question', '"What is the late fee?"', '@question'], ['answer', '"The late fee is $25."', '@answer'], ['reader', '"role:customer"', '@reader'], ['source', '"late-fees.md#0@v1"', '@source']];
    s += w.ide(X, 110, 1088, 232, 'One stored answer', { on: 0, now: ['1@four'] }, 'Cache') + F.map(function (f, i) { return w.src(X + 12, y(i), 1064, i + 1, C.s('"' + f[0] + '"') + ': ' + C.s(f[1]) + (i < 3 ? ',' : ''), { on: i < 2 ? 0 : 2, now: i < 2 ? ['2' + f[2]] : i < 3 ? ['2' + f[2]] : ['2' + f[2], '3@source'], wait: i < 2 ? 0 : f[2] }, i < 2 ? '' : 'add'); }).join('');
    s += v.scene(v.solid('e9a', 'Source: version 1', 340, 96, 'sky', { d: 42, fs: 27, sub: 'late-fees.md#0' }) + v.solid('e9x', 'Source: version 1', 340, 96, 'clay', { d: 42, fs: 27, sub: 'late-fees.md#0' }) + v.solid('e9i', 'Index: version 2', 340, 96, 'mint', { d: 42, fs: 27, sub: 'late-fees.md#0' }), { on: 0 }, 'e9z', [2600, '50% 66%']);
    s += w.ar('M530,470 H738', [750, 470], { on: 4, wait: '@looks' }, NAVY) + w.tag('Different: the answer is old', 640, 580, { on: 5, now: ['5@old'], wait: '@old' }) + w.txt(640, 634, 'No search, no model', { on: 6, wait: '@no' }, { a: 'middle', s: 'font-weight:650;fill:' + GREEN });
    function rest(n) { v.move('e9a', false, [[0, n > 2 && n < 5 ? A : GONE]]); v.move('e9x', false, [[0, n > 4 ? A : GONE]]); v.move('e9i', false, [[0, n > 3 ? I : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) v.move('e9a', true, v.drop(A, L(3, '@source', 0), 640, 120)); }, 4: function (mv) { rest(4); if (mv) v.move('e9i', true, v.slide(I, L(4, '@version', 0), 700, 200)); },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@old', -150), up = Object.assign({}, A, { y: A.y - 12, z: 60 }); hop('e9i', I, L(5, '@two', 0)); v.move('e9a', true, [[0, A], [a, A, v.OUT], [a + 240, up], [a + 241, FAR]]); v.move('e9x', true, [[0, FAR], [a + 240, FAR], [a + 241, up, v.IO], [a + 820, A]]); } }, 6: function () { rest(6); } } };
  };
})();
