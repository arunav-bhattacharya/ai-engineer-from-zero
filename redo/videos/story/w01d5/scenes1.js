/* Steps 1 to 8: the red build, the doctor on the phone (2 and 3), who asks and who works, a tool, a tool call, the job of Nina */
(function () {
  var k = KIT, S = k.S, h = k.pl, g = k.hw, w = k.work, KP = w.KP, C2 = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B;
  var IN = ['#EEF2FA', '#8DA3C4'], GR = ['#E3EFE3', '#7FA487'], WH = ['#fff', NAVY], X = 96;
  var blk = function (x, y, W, H, s, c, o, i) { return w.block(x, y, W, H, s, c[0], c[1], o, i); };
  k.SG = { run_tests: 'test', read_file: 'document', edit_file: 'source', list_payments: 'database', get_payment_status: 'find', refund_payment: 'cost' };      // one sign for each tool, in the whole film
  k.blk = blk; k.tones = { IN: IN, GR: GR, WH: WH };

  // step 2: the red check, the general answer, what a model cannot do
  S[2] = function () {
    var s = '', M = 290, MW = 410, R = 732, RW = 452, q = k.msg(0, 176, ['The build fails: one test is red.', 'What is the reason?'], { right: R + RW - 20 }), a = k.msg(R + 20, 268, ['… the expected outcome did not', 'match the actual result …']), i, d = '';
    s += w.who('Nina', 172, 330, 1.7, { on: 0, now: ['1@nina', '3@she'] });
    s += w.pr(M, 108, MW, 262, 'Late fee', 12, { on: 0, now: ['1@request'] }) + w.txt(M + 24, 202, '2 files changed', { on: 0 }, { c: 'k' }) + part('<rect class="hl hbad" x="' + (M + 12) + '" y="228" width="' + (MW - 24) + '" height="48" rx="8"/>' + k.xmark(M + 38, 252) + text(M + 66, 260, 'Check: tests', B) + text(M + MW - 24, 260, 'failed', { a: 'end', s: 'fill:' + BAD }), KP({ on: 1, now: ['1@red'], wait: '@red' })) + w.txt(M + 66, 304, '1 failed, 1 passed', { on: 2, now: ['2@fails'], wait: '@fails' });
    s += w.win(R, 108, RW, 262, 'AI chat', 'chat', { on: 3, now: ['3@chat'], wait: '@chat' }) + part(q.s, KP({ on: 3, wait: '@reason' })) + part('<rect class="hl" x="' + (a.x - 5) + '" y="263" width="' + (a.w + 10) + '" height="' + (a.h + 10) + '" rx="16"/>' + a.s, KP({ on: 3, now: ['3@general'], wait: '@answer' }));
    for (i = 0; i < 10; i++) d += '<rect x="' + (X + 112 + i * 44) + '" y="' + 444 + '" width="38" height="38" rx="8" fill="#fff" stroke="#C07F6E" stroke-width="1.6"/>' + k.xmark(X + 131 + i * 44, 463);
    s += part(text(X, 471, '10 tries', B) + d, KP({ on: 4, wait: '@ten' })) + w.txt(X, 520, '0 of 10 gave the real reason', { on: 4, wait: '@reason' }, { s: 'fill:' + BAD }) + w.note(X, 560, 'Real run of a small model', { on: 4, wait: '@ten' });
    s += k.llm(786, 498, 1.01, 'm1', { on: 5, now: ['5@model', '5@it'], wait: '@model' }, 'Language model') + w.ar('M786,426 V394', [786, 382], { on: 5, wait: '@model' }, NAVY, { a: -90 });
    s += part(k.cross(916, 440) + text(940, 448.2, 'cannot see her code'), KP({ on: 5, wait: '@alone' })) + part(k.cross(916, 486) + text(940, 494.2, 'cannot run a test'), KP({ on: 5, wait: L(5, '@alone', 0) + 350 })) + part(k.tick(914, 532) + text(940, 540.2, 'can write text'), KP({ on: 5, wait: '@write' })) + w.ltag('Who can look, and act?', 914, 604, { on: 6, now: ['6@look'], wait: '@who' });
    return { s: s };
  };

  function rooms(now, o) { o = o || {}; return h.room({ on: 0 }) + h.father({ on: 0, now: now.dad || [] }) + h.bagOn(o.bag || { on: 0 }) + h.office({ on: 0 }) + h.doctor({ on: 0, now: now.doc || [] }) + h.cDad('The patient', { on: 0, now: now.dad || [] }) + h.cDoc('Doctor', { on: 0, now: now.doc || [] }); }

  // step 3: one check
  S[3] = function () {
    var s = rooms({ doc: ['1@doctor', '3@doctor', '4@doctor', '6@next'], dad: ['2@man', '6@he'] }, { bag: { on: 2, wait: '@nurse' } });
    s += h.nurse({ on: 2, off: 5, now: ['2@nurse'], wait: '@nurse' }) + h.nurse({ on: 5, now: ['5@nurse'], wait: 0 }, { pose: 'carry', flip: 1 }) + h.cNurse('Nurse', { on: 2, now: ['2@nurse', '5@nurse'], wait: '@nurse' });
    s += part('<path class="wire dash" stroke-dasharray="7 8" d="M612,420 H850" stroke="#8793AC" stroke-width="2.2"/>' + text(731, 404, 'On the phone', { a: 'middle' }), KP({ on: 1, off: 4, now: [], wait: '@phone' })) + part(k.cross(664, 300) + text(690, 308.2, 'cannot see', { c: 'badt' }), KP({ on: 3, off: 5, wait: '@cannot' }));
    s += h.ask({ on: 4, off: 6, now: ['4@asks'], wait: '@asks' }, 'Blood pressure?');
    s += part(h.device(731, 210, '95', '60'), KP({ on: 5, wait: '@check' })) + h.tell({ on: 5, now: ['5@says'], wait: '@says' }, '95 over 60: low') + h.ask({ on: 6, now: ['6@pill'], wait: '@next' }, 'Pill today?');
    return { s: s };
  };

  // step 4: the pill box, and a no
  S[4] = function () {
    var s = rooms({ doc: ['3@doctor'] }), px = 575, py = 142, ring = function (i) { return '<rect class="ring" x="' + (px + i * 46 - 1) + '" y="' + (py - 3) + '" width="42" height="78" rx="8"/>'; };
    s += h.nurse({ on: 0, off: 4, now: ['1@nurse'] }, { pose: 'carry', flip: 1 }) + h.nurse({ on: 4, now: ['4@nurse'], wait: 0 }) + h.cNurse('Nurse', { on: 0, now: ['1@nurse', '4@nurse'] });
    s += part(h.pills(px, py, [0, 1, 2, 3]), KP({ on: 0, off: 3 })) + part(h.lid(px, py), KP({ on: 0, off: '1@opens+700' })) + part(ring(2) + label(px + 112, 256, 'Today'), { on: 1, off: 3, now: ['1@today'], wait: '@today' }) + part(ring(3), { on: 1, off: 3, now: ['1@two'], cls: 'plain keep', wait: '@two' }) + h.tell({ on: 1, off: 3, now: ['1@two'], wait: '@two' }, '2 pills, not 1');
    s += w.tag('Reason found', 731, 330, { on: 2, off: 3, now: ['2@reason'], wait: '@two' });
    s += h.ask({ on: 3, now: ['3@strong'], wait: '@asks' }, 'Strong medicine');
    s += part(k.bubble(500, 250, 'No.', 488), { on: 4, now: ['4@no'], wait: '@no' }) + h.sheet(196, 'The rule', '#5F9A93', { on: 4, now: [], wait: '@medicine' }) + h.line(0, 'strong medicine', KP({ on: 4, now: ['4@medicine'], wait: '@medicine' })) + h.line(1, 'written order', KP({ on: 4, now: ['4@written'], wait: '@written' }));
    return { s: s };
  };

  // step 5: the real parts
  S[5] = function () {
    var s = '', CX = 706, CW = 370, T = [['run_tests', '@run'], ['read_file', '@read'], ['edit_file', '@edit']], i, rows = [[1, 'First time'], [3, 'Second time'], [5, 'Third time']];
    s += k.llm(330, 224, 1.15, 'm4', { on: 0, now: ['1@model', '6@model'] }) + w.who('Doctor', 160, 290, 1.25, { on: 1, off: 3, now: ['1@doctor'], wait: '@doctor' }, h.DOC, 'Doctor') + w.ar('M430,190 H682', [694, 190], { on: 1, wait: '@asks' }) + w.txt(560, 176, 'asks', { on: 1, wait: '@asks' }, { a: 'middle' });
    s += w.win(CX, 108, CW, 252, 'Your code', 'source', { on: 2, now: ['2@code'], wait: '@code' }) + w.txt(CX + 24, 200, 'Near the files and the data', { on: 2, off: 3, wait: '@near' }) + w.who('Nurse', 1134, 290, 1.25, { on: 2, off: 3, now: ['2@nurse'], wait: '@nurse' }, h.NURSE, 'Nurse') + w.ar('M694,254 H442', [430, 254], { on: 2, wait: '@work' }, GREEN, { a: 180 }) + w.txt(560, 286, 'does the work', { on: 2, wait: '@work' }, { a: 'middle' });
    s += w.txt(CX + 24, 198, 'Tools', { on: 3, now: ['3@tool'], wait: '@tool' }, B) + T.map(function (t, i) { return blk(CX + 110, 172 + i * 60, 236, 48, t[0], IN, { on: 4, now: ['4' + t[1]], wait: t[1] }, k.SG[t[0]]); }).join('');
    s += w.ltag('Your code can say no', CX, 412, { on: 5, now: ['5@no'], wait: '@code' }) + w.ltag('The model remembers nothing', X, 412, { on: 6, now: ['6@nothing'], wait: '@model' });
    // the list of messages grows: each message is one solid block
    var I = []; rows.forEach(function (r, i) { var y = 484 + i * 54, a = L(7, '@sends', 0) + i * 700; s += w.txt(X, y + 8, r[1], { on: 7, wait: a }, B); for (var j = 0; j < r[0]; j++) I.push({ k: i + '' + j, t: ['Job', 'Request', 'Result', 'Request', 'Result'][j], w: 118, h: 40, c: j ? j % 2 ? 'sky' : 'mint' : 'violet', d: 30, p: { x: X + 259 + j * 130, y: y }, b: 7, at: a + 120 + j * 110, way: 'side', dx: -80 }); });
    var D = k.blocks('m5', I, { on: 0 }, [2600, '40% 70%']);
    s += w.ltag('All messages, each time', 640, 484, { on: 7, now: ['7@full'], wait: '@each' });
    return { s: s + D.s, go: D.all(7) };
  };

  // step 6: the function and its label
  S[6] = function () {
    var s = '', R = 660, RW = 524, row = function (y, a, b, o) { return part('<rect class="hl" x="' + (R + 12) + '" y="' + (y - 30) + '" width="' + (RW - 24) + '" height="44" rx="8"/>' + text(R + 200, y, b, B), KP(o)) + w.txt(R + 26, y, a, { on: 3, wait: L(3, '@three', 0) + (y - 208) * 5 }, { c: 'k' }); };
    s += k.llm(640, 484, 1.08, 'm5', { on: 0, now: ['1@model', '7@model'] }) + part(k.bubble(690, 366, 'Which tools can I use?'), KP({ on: 1, off: 6, now: ['1@which'], wait: '@which' }));
    s += w.ide(X, 108, 516, 176, 'tools.py', { on: 2, now: ['2@function', '7@function'], wait: '@tool' }, 'Python') + w.src(X + 12, 196, 492, 1, C2.k('def') + ' ' + C2.f('read_file') + '(path):', { on: 2, wait: '@function' }) + w.src(X + 12, 234, 492, 2, '    ' + C2.k('return') + ' open(path).read()', { on: 2, now: ['2@reads'], wait: '@reads' });
    s += w.paper(R, 108, RW, 238, 'Label of the tool', NAVY, { on: 3, now: ['3@label'], wait: '@next' }) + row(208, 'Name', 'read_file', { on: 4, now: ['4@name'], wait: '@name' }) + row(260, 'What it does', 'Read one file.', { on: 4, now: ['4@sentence'], wait: '@sentence' }) + row(312, 'Input', 'path: text', { on: 5, now: ['5@input'], wait: '@input' });
    s += w.ar('M922,356 C922,440 860,480 752,480', [740, 480], { on: 6, wait: '@sends' }, GREEN, { a: 180 }) + w.txt(930, 420, 'Labels + question', { on: 6, wait: '@sends' }) + part('<path d="M354,296 C354,420 420,480 516,480" fill="none" stroke="#8793AC" stroke-width="2.2" stroke-dasharray="7 7"/>' + k.cross(384, 424), KP({ on: 7, wait: '@never' })) + w.ltag('It never sees the code', X, 540, { on: 7, now: ['7@never'], wait: '@never' });
    s += g.duo(806, 506, 378, 'Bad label: “Does stuff.”', 'It can skip the tool, or guess', { on: 8, now: ['8@stuff'], wait: '@with' }, '#C07F6E', { s: 'fill:' + BAD }, { on: 8, wait: '@skip' });
    return { s: s };
  };

  // step 7: one tool call, and one with a wrong name
  S[7] = function () {
    var s = '', A = 250, M = 1070, y0 = 164, CX = 372, CW = 576, mid = (A + M) / 2;
    s += part('<path d="M' + A + ',' + y0 + ' V622" stroke="#C3CAD8" stroke-width="2"/>' + label(A, 138, 'Your code', null, { icon: 'source' }), { on: 0, now: ['4@code', '7@code'] }) + part('<path d="M' + M + ',' + y0 + ' V622" stroke="#C3CAD8" stroke-width="2"/>' + label(M, 138, 'Model', null, { icon: 'llm' }), { on: 0, now: ['1@model', '6@model'] });
    s += blk(CX, 176, 180, 46, 'An answer', GR, { on: 1, now: ['1@answer'], wait: '@answer' }) + w.txt(CX + 214, 206, 'or', { on: 1, wait: '@or' }, { a: 'middle' }) + blk(CX + 248, 176, 328, 46, 'A request for a tool', IN, { on: 1, now: ['1@request'], wait: '@request' });
    s += w.chip(CX, 264, CW, 'read_file  {"path": "fees.py"}', { on: 2, now: ['2@name', '2@input'], wait: '@name' }) + w.ar('M' + (M - 14) + ',300 H' + (A + 26), [A + 14, 300], { on: 2, wait: '@request' }, NAVY, { a: 180 }) + w.tag('Tool call: only text', mid, 334, { on: 3, now: ['3@tool', '3@text'], wait: '@tool' });
    s += blk(A - 154, 350, 236, 50, 'runs read_file', IN, { on: 4, now: ['4@runs'], wait: '@runs' }, k.SG.read_file) + w.ar('M' + (A + 80) + ',420 H' + (M - 26), [M - 14, 420], { on: 5, wait: '@sends' }, GREEN) + w.txt(mid, 406, 'Result: the text of fees.py', { on: 5, now: ['5@result'], wait: '@result' }, { a: 'middle' });
    s += part('<path d="M' + X + ',452 H1184" stroke="#C9D3E6" stroke-width="1.6" stroke-dasharray="4 7"/>', KP({ on: 6 })) + w.chip(CX, 488, CW, 'print_bill  {"id": "P-1003"}', { on: 6, now: ['6@name'], wait: '@name' }) + w.ar('M' + (M - 14) + ',524 H' + (A + 26), [A + 14, 524], { on: 6, wait: '@writes' }, NAVY, { a: 180 });
    s += part('<rect x="' + X + '" y="544" width="220" height="46" rx="9" fill="#F6E9E3" stroke="#C07F6E" stroke-width="1.6"/>' + text(X + 110, 575, 'No such tool', { a: 'middle' }), KP({ on: 6, wait: '@exist' })) + w.ar('M' + (A + 14) + ',610 H' + (M - 26), [M - 14, 610], { on: 7, wait: '@sends' }, GREEN) + w.txt(mid, 596, 'Result: unknown tool', { on: 7, now: ['7@unknown'], wait: '@back' }, { a: 'middle' });
    return { s: s };
  };

  // step 8: the first turn
  S[8] = function () {
    k.dir = 'bill-app';
    var s = '', W = 1088, U = W - 24;
    s += w.term(X, 108, W, 236, 'Terminal of Nina', { on: 0, now: ['1@program'] }) + w.typ('ty8', X + 12, 186, U, '$ uv run python agent.py', { on: 1, now: ['1@starts'], wait: 0 }, L(1, '@build', 0) + 200, 45) + w.cmd(X + 12, 222, U, '&gt; The build fails in our project. Find out why, and repair the code.', { on: 2, now: ['2@find'], wait: '@types' });
    s += w.cmd(X + 12, 262, U, 'run_tests {}', { on: 3, now: ['3@asks'], wait: '@asks' }) + w.cmd(X + 12, 294, U, '  FAILED tests/test_fees.py::test_no_fee_on_due_date - assert 5 == 0', { on: 4, now: ['4@one#2'], wait: '@runs' }, 1) + w.cmd(X + 12, 322, U, '  1 failed, 1 passed', { on: 4, wait: '@passes' });
    s += w.who('Nina', 160, 490, 1.35, { on: 0, now: ['1@nina', '2@she'] }) + w.txt(290, 402, 'Tools', { on: 1, wait: '@three' }, B) + ['run_tests', 'read_file', 'edit_file'].map(function (q, i) { return blk(290, 424 + i * 62, 200, 50, q, IN, { on: 1, now: i ? [] : ['3@run', '4@runs'], wait: L(1, '@three', 0) + i * 200 }, k.SG[q]); }).join('');
    s += g.duo(530, 424, 330, 'The test wants $0', 'Paid on the due date', { on: 5, now: ['5@no'], wait: '@customer' }, '#7FA487', 0, { on: 5, wait: '@due' }) + g.duo(530, 536, 330, 'The app takes $5', 'One day too early', { on: 5, now: ['5@five'], wait: '@app' }, '#C07F6E');
    s += k.llm(1070, 504, 1.1, 'm7', { on: 0, now: ['3@model', '6@model'] }) + w.ar('M1130,410 V368', [1130, 356], { on: 3, wait: '@asks' }, NAVY, { a: -90 }) + w.ar('M1010,356 V404', [1010, 416], { on: 6, wait: '@sends' }, GREEN, { a: 90 }) + w.txt(996, 392, 'Result', { on: 6, wait: '@result' }, { a: 'end' }) + w.note(290, 632, 'Real run, local model', { on: 3 });
    return k.typed({ s: s }, 6);
  };

  // step 9: read, edit, test again
  S[9] = function () {
    var s = '', W = 660, U = W - 24, R = 790, RW = 394, y = function (i) { return 190 + i * 38; }, call = function (i, a, b, o, o2) { return g.num(R + 38, 196 + i * 62, i + 2, o) + w.txt(R + 66, 204 + i * 62, a, o, B) + w.txt(R + 192, 204 + i * 62, b, o2 || o, { c: 'k' }); };
    s += w.ide(X, 108, W, 300, 'fees.py', { on: 0, now: ['1@file'] }, 'Python') + w.src(X + 12, y(0), U, 6, C2.k('def') + ' ' + C2.f('late_fee') + '(paid: date, due: date) -&gt; int:', { on: 0, now: ['1@function'] });
    s += w.src(X + 12, y(1), U, 8, '    ' + C2.k('if') + ' paid &gt;= due:', { on: 0, off: '3@edit', now: ['2@line', '2@sign'] }) + w.src(X + 12, y(1), U, 8, '    ' + C2.k('if') + ' paid &gt;= due:', { on: 3, wait: '@edit' }, 'del') + w.src(X + 12, y(2), U, 8, '    ' + C2.k('if') + ' paid &gt; due:', { on: 3, now: ['3@new', '6@changed'], wait: '@edit' }, 'add') + w.src(X + 12, y(3), U, 9, '        ' + C2.k('return') + ' LATE_FEE', { on: 0 }) + w.src(X + 12, y(4), U, 10, '    ' + C2.k('return') + ' ' + C2.n('0'), { on: 0 });
    s += w.ltag('&gt;=  on the due date, or after it', X, 452, { on: 2, now: ['2@due'], wait: '@sign' }) + w.ltag('&gt;  after the due date', X + 390, 452, { on: 3, now: ['3@after'], wait: '@sign' });
    s += w.paper(R, 108, RW, 304, 'What the model asks', NAVY, { on: 0, now: [] }) + call(0, 'read_file', 'fees.py', { on: 1, wait: '@asks' }) + call(1, 'edit_file', '&gt;= becomes &gt;', { on: 3, wait: '@asks' }) + call(2, 'run_tests', '2 passed', { on: 4, wait: '@tests' }, { on: 4, wait: '@pass' }) + call(3, 'Answer', 'the reason', { on: 5, wait: '@writes' }, { on: 5, wait: '@reason' });
    s += w.who('Nina', 160, 612, 1.05, { on: 0, now: ['6@nina'] }, 0, 0) + g.duo(236, 506, 366, 'All tests now pass.', 'The fix: &gt;= became &gt;', { on: 5, off: 6, now: ['5@reason'], wait: '@reason' }, '#7FA487') + w.ltag('Read the changed line', 240, 556, { on: 6, now: ['6@reads'], wait: '@reads+450' });
    s += w.ar('M524,556 H612', [624, 556], { on: 6, wait: '@sends' }) + w.pr(640, 488, 544, 128, 'Late fee', 12, { on: 6, now: ['6@green'], wait: '@github' }) + w.ok(670, 582, { on: 6, wait: '@check' }) + w.txt(698, 590, 'Check: tests', { on: 6, wait: '@check' }, B) + w.txt(1160, 590, 'passed', { on: 6, wait: '@green' }, { a: 'end', s: 'fill:' + GREEN });
    return { s: s };
  };
})();
