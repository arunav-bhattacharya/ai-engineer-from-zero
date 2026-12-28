/* Steps 2 to 10: the round, the post office (steps 3 and 4 only), the way to work, the words, the assistant, the empty result, the clear error, the guards. */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var R = { rx: -10, ry: -12 }, at = function (x, y, m) { return Object.assign({ x: x, y: y }, R, m); }, ZOE = k.CAST.Zoe, o = t.o;
  var WOM = { top: '#7FA3A8', topD: '#5E8589', hair: '#8A5A3C', cut: 'long', wears: 'shirt', pants: '#3F4B66', pantsD: '#323D56' }, MAN = { top: '#C98A5E', topD: '#A86F47', hair: '#4A3A30', cut: 'crop', beard: 1, wears: 'hoodie', pants: '#46506A', pantsD: '#384158' };
  var PO = { x: 316, y: 372, f: 1.06, U: 134, V: 78 }, DP = { x: 900, y: 368, f: 1.06, U: 112, V: 70 };

  // step 2: the round, the false answer, and the list of payments
  S[2] = function () {
    var s = '', X = 254, W = 450, X2 = 728, V = 456;
    s += w.who('Zoe', 150, 350, 2, { on: 0, now: ['1@zoe', '6@zoe'] });
    s += w.card(X, 112, W, ['A coding round', 'Sixty minutes, one small agent'], { on: 1, now: ['1@sixty', '1@agent'], wait: '@round' }, NAVY);
    s += w.paper(X, 230, W, 262, 'Chat with the agent', '#8793AC', { on: 2, now: [], wait: '@user' }) + part('<rect x="' + (X + 90) + '" y="296" width="336" height="80" rx="18" fill="#4F83D9"/><text x="' + (X + 114) + '" y="329" style="font-size:24px;fill:#fff">Did my payment PAY-0042</text><text x="' + (X + 114) + '" y="360" style="font-size:24px;fill:#fff">go through?</text>', KP({ on: 2, now: [], wait: '@did' })) + part('<rect class="hl" x="' + (X + 18) + '" y="390" width="352" height="88" rx="22"/><rect x="' + (X + 24) + '" y="396" width="340" height="76" rx="18" fill="#EDF1F8"/>' + text(X + 46, 428, 'No, it did not go through.') + k.small(X + 46, 458, 'The status is None.'), KP({ on: 3, now: ['3@no', '5@false'], wait: '@answers' }));
    s += w.paper(X2, 112, V, 176, 'All payments of this user', '#8793AC', { on: 4, now: [], wait: '@exist' }) + w.row(X2, 214, V, 'PAY-0007, City Power', 'settled', { on: 4, wait: '@exist' }, GREEN) + w.row(X2, 258, V, 'PAY-0042', 'no such payment', { on: 4, now: ['4@number'], wait: '@number' }, w.BAD);
    s += w.card(X2, 308, V, ['False, and it sounds sure', 'The user only typed a wrong number'], { on: 5, now: ['5@sure'], wait: '@false' }, BAD) + w.card(X2, 426, V, ['The task of Zoe', 'Find it, repair it, explain it'], { on: 6, now: ['6@find', '6@repair', '6@explain'], wait: '@find' }, GREEN);
    return { s: s, dy: 14 };
  };

  // step 3: the post office and the depot
  S[3] = function () {
    var s = '';
    s += t.room('CityOffice', PO, o(0)) + t.who(PO, 4, 32, WOM, o(0, 0, ['2@clerk'], '2@phones'), {}) + t.who(PO, 4, 32, WOM, o(2, '@phones', ['4@clerk']), { pose: 'phone' }) + t.thing('CityCounter', PO, 0, 8, o(0, 0, ['1@counter']), {}, 0, 54) + t.who(PO, 6, -40, ZOE, o(0, 0, ['1@zoe']), { flip: 1 });
    s += t.room('Warehouse', DP, o(0)) + t.who(DP, 4, 4, MAN, o(0, 0, [], '2@phones'), {}) + '<g id="man3">' + t.who(DP, -24, 26, MAN, o(2, '@phones', ['3@somebody']), { pose: 'phone', flip: 1 }) + '</g>';
    // the empty place in the shelf
    var hp = t.at(DP, -11, 57, 33); s += part('<rect x="' + (hp[0] - 9) + '" y="' + (hp[1] - 15) + '" width="18" height="18" rx="4" fill="#FBE4DC" stroke="#C0573F" stroke-width="2.4"/>', KP(o(3, '@nothing')));
    s += t.msg(80, 100, ['Did my parcel leave?'], o(1, '@did', ['1@parcel']), { fill: '#DCE5F4' }) + t.msg(496, 116, ['Number 42?'], o(2, '@reads', ['2@number']), { fill: '#EEF1F7' }) + t.msg(960, 100, ['Nothing.'], o(3, '@nothing', ['3@nothing']), { fill: '#F4E2DD' });
    s += t.ar('M530,460 C574,508 618,508 664,470', [673, 462], o(2, '@phones'), NAVY, { a: -45 }) + part(label(600, 540, 'Phone'), { on: 2, now: ['2@phones'], wait: '@phones' }) + part(label(1030, 566, 'The depot'), { on: 2, now: ['3@shelf'], wait: '@depot' });
    s += t.msg(80, 566, ['No, it did not leave.'], o(4, '@no', ['4@no', '5@false']), { fill: '#F4E2DD' }) + part(label(640, 612, 'No parcel has this number'), { on: 5, now: ['5@parcel'], wait: '@parcel' });
    var zp = t.at(PO, 6, -40), cp = t.at(PO, 4, 32); s += part(label(190, 506, 'Zoe', [zp[0] - 4, zp[1]]), { on: 1, now: ['1@zoe'], wait: '@zoe' }) + part(label(440, 540, 'Clerk', [cp[0] + 8, cp[1] + 6]), { on: 2, now: ['2@clerk', '4@clerk'], wait: '@clerk' });
    // he goes to the shelf and looks
    var A = t.at(DP, 4, 4), Z = t.at(DP, -24, 26), dm = [A[0] - Z[0], A[1] - Z[1]], stay = function (mv) { k.fly('man3', mv, [[0, dm, 1]]); };
    return { s: s, go: { 1: stay, 2: stay, 3: function (mv) { var u = L(3, '@looks', 0); k.fly('man3', mv, [[0, dm, 1], [u, dm, 1, 'cubic-bezier(.45,0,.3,1)'], [u + 800, [0, 0], 1]]); } } };
  };

  // step 4: the parts and their names
  S[4] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 106, H = 98, R = [['The clerk at the counter', 'The model', 'It answers the user', 2, '@clerk', '@model', 'llm'], ['The call to the depot', 'A tool call', 'The model asks for data', 2, '@phone', '@tool', 'tool'], ['The word “nothing”', 'An empty result', 'It does not say what is wrong', 3, '@nothing', '@empty', 'chat'], ['A better depot', 'A clear error', 'What is wrong, what to do next', 4, '@better', '@number', 'doc']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'At the post office', B) + text(M + 40, Y + 35, 'In the agent', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 16) + '" width="430" height="66" rx="9"/>' + text(X + 28, y + 57, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 7) + '" width="516" height="84" rx="9"/>' + text(M + 40, y + 42, r[1], B) + k.icon(r[6], M + 508, y + 48), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(M + 40, y + 75, r[2], { on: r[3], wait: r[5] + '+400' }, { c: 'k' }) + w.ar('M546,' + (y + 49) + ' H' + (M - 12), [M, y + 49], { on: r[3], now: [r[3] + r[5]], wait: r[5] }); });
    s += part(label(0, 594, 'Different: a model often fills the gap with a guess', null, { left: X }), { on: 5, now: ['5@guess'], wait: '@model' });
    return { s: s, dy: 6 };
  };

  // step 5: the five things of each pass, on a round way
  S[5] = function () {
    var s = '', N = ['Read', 'Say it back', 'One test', 'Small code', 'Look'], C5 = ['sky', 'sky', 'clay', 'mint', 'violet'], X = [180, 410, 640, 870, 1100], P = function (i) { return at(X[i], 218); }, W0 = [[1, '@reads'], [2, '@says'], [3, '@test'], [4, '@smallest'], [5, '@looks']], mv = {};
    s += [0, 1, 2, 3].map(function (i) { return part(arrow('M' + (X[i] + 98) + ',218 H' + (X[i + 1] - 112), [X[i + 1] - 98, 218], NAVY), { on: W0[i + 1][0], cls: 'draw keep', wait: W0[i + 1][1] }); }).join('') + part(arrow('M1100,280 V318 H640 V296', [640, 280], NAVY, { a: -90 }), { on: 5, cls: 'draw keep', wait: '@next' }) + part(label(870, 318, 'The next test'), { on: 5, now: ['5@next'], wait: '@next' });
    s += w.card(85, 366, 352, ['First, do not type', 'Read the code and the task'], { on: 1, now: ['1@type', '1@task'], wait: '@type' }, NAVY) + w.card(459, 366, 352, ['Two sentences', 'Ask about what is not clear'], { on: 2, now: ['2@two', '2@asks'], wait: '@two' }, NAVY) + w.card(832, 366, 352, ['The test is red first', 'The repair is not there yet'], { on: 3, now: ['3@red'], wait: '@red' }, BAD);
    s += w.card(85, 484, 540, ['Then the smallest code that makes it green', 'And a look at the real output'], { on: 4, now: ['4@green', '5@output'], wait: '@green' }, GREEN) + w.card(644, 484, 540, ['At each moment, she knows what works', 'Also when the time ends'], { on: 6, now: ['6@knows', '6@time'], wait: '@knows' }, GREEN);
    s += v.scene(N.map(function (q, i) { return v.solid('n5' + i, q, 180, 96, C5[i], { d: 50, fs: 28 }); }).join(''), { on: 0 }, 'q5c', d.CAM);
    // before the first block: Zoe, and the clock that runs
    s += w.who('Zoe', 640, 300, 2, { on: 0, off: '1@reads', now: ['1@zoe'] }) + part(label(860, 240, 'The clock runs'), { on: 1, off: '1@reads', now: ['1@clock'], wait: '@clock' });
    W0.forEach(function (q, i) { mv[q[0]] = function () { v.move('n5' + i, true, v.drop(P(i), L(q[0], q[1], 0), 480, 70)); }; });
    return { s: s, dy: 6, go: d.go(6, function (n) { N.forEach(function (q, i) { put('n5' + i, n >= i + 1, P(i)); }); }, mv) };
  };

  // step 6: what and why, and the clock of the round
  S[6] = function () {
    var s = '', X = 85, W = 536, X2 = 648, U = 1099 / 60, says = function (x, a, op, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="150" width="' + (W + 12) + '" height="112" rx="20"/><rect x="' + x + '" y="156" width="' + W + '" height="100" rx="16" fill="' + c + '"/>' + a.map(function (q, i) { return text(x + 26, 196 + i * 36, q, B); }).join(''), KP(op)); };
    s += part(k.xmark(X + 12, 128) + text(X + 34, 136, 'Only what', B), KP({ on: 2, wait: '@weak' })) + says(X, ['“Now I add an if.”'], { on: 2, now: ['2@add'], wait: '@add' }, '#F6E3DC') + part(k.tick(X2 + 12, 128) + text(X2 + 34, 136, 'Also why', B), KP({ on: 3, wait: '@better' })) + says(X2, ['“A wrong number must give an error,', 'so I test this case first.”'], { on: 3, now: ['3@error', '3@test'], wait: '@wrong' }, '#DFF1E6');
    s += part(text(X, 322, 'Her sixty minutes', B), KP({ on: 4, now: [], wait: '@clock' })) + [[0, 10, 'Read, ask', '#A9B8D2'], [10, 40, 'Test, code, look', '#7FA8E8'], [50, 10, 'Free', '#7FB89A']].map(function (q, i) { var x = X + q[0] * U; return part('<rect x="' + (x + 2).toFixed(1) + '" y="342" width="' + (q[1] * U - 4).toFixed(1) + '" height="60" rx="12" fill="' + q[3] + '"/>' + text(x + q[1] * U / 2, 380, q[2], { a: 'middle', s: w.bold }), KP({ on: i < 2 ? 4 : 5, now: [], wait: i < 2 ? '@clock' : '@ten' })); }).join('') + part(k.small(X, 432, '0') + k.small(X + 50 * U, 432, '50', 'middle') + k.small(X + 60 * U, 432, '60 minutes', 'end'), KP({ on: 4, wait: '@clock' }));
    s += w.card(X, 458, 352, ['Time', 'Often the main problem'], { on: 4, now: ['4@time'], wait: '@time' }, BAD) + w.card(459, 458, 352, ['The last ten minutes', 'A last look, and questions'], { on: 5, now: ['5@ten', '5@questions'], wait: '@look' }, GREEN) + w.card(832, 458, 352, ['Something is open?', 'Say it, do not hide it'], { on: 6, now: ['6@open', '6@known'], wait: '@open' }, NAVY);
    s += part(label(640, 600, 'The interviewer cannot look into your head'), { on: 1, now: ['1@head'], wait: '@look' });
    s += w.who('Zoe', 420, 350, 2, { on: 0, off: 2, now: ['1@zoe'] }) + w.who('cu2', 860, 350, 2, { on: 0, off: 2, now: ['1@interviewer'] }, {}, 'Interviewer') + w.ar('M500,290 H766', [780, 290], { on: 1, off: 2, wait: '@says' }) + part(label(640, 246, 'What she thinks, and why'), { on: 1, off: 2, now: ['1@says'], wait: '@says' });
    return { s: s, dy: 6 };
  };

  // step 7: ten answers of a model, three with the old name
  S[7] = function () {
    var s = '', P = function (i) { return at(140 + i * 111, 176); }, BADS = [2, 5, 8];
    s += part(k.small(85, 244, 'One import, asked ten times: qwen3.5:9b on our computer'), KP({ on: 3, now: [], wait: '@ten' })) + part(label(1062, 238, '3 of 10: the old name'), { on: 3, now: ['3@three', '3@old'], wait: '@three' });
    s += w.ide(85, 268, 1099, 112, 'server.py', { on: 4, now: [], wait: 0 }, 'the old name') + w.src(97, 346, 1075, 1, 'from mcp.server.fastmcp import FastMCP', { on: 4, now: ['4@line'], wait: 0 }, 'del');
    s += w.term(85, 396, 1099, 104, 'Terminal, version 2 of the library', { on: 4, now: [], wait: '@stops' }) + w.cmd(97, 472, 1075, "<tspan fill='#FFA39A'>ModuleNotFoundError: No module named 'mcp.server.fastmcp'</tspan>", { on: 4, now: ['4@error'], wait: '@stops' }, 1);
    s += w.card(85, 518, 536, ['First the import lines, then the version', 'The code is yours'], { on: 5, now: ['5@import', '5@version'], wait: '@import' }, NAVY) + w.card(648, 518, 536, ['One sentence for each line', 'No reason? The line goes out'], { on: 6, now: ['6@sentence', '6@out'], wait: '@sentence' }, GREEN);
    s += v.scene([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return v.solid('n7' + i, BADS.indexOf(i) >= 0 ? 'old' : '', 84, 74, BADS.indexOf(i) >= 0 ? 'clay' : 'sky', { d: 38, fs: 28 }); }).join(''), { on: 0 }, 'q7c', d.CAM);
    // sentence 1: some lines come from the assistant. Sentence 2: the library gets a new name, the model keeps the old one
    var LN = ['Zoe', 'Assistant', 'Zoe', 'Assistant', 'Zoe'], K7 = function (i) { return at(640, 170 + i * 74); }, LB = at(400, 280), MO = at(880, 280);
    s += v.scene(LN.map(function (q, i) { return v.solid('k7' + i, q, 460, 62, i % 2 ? 'violet' : 'sky', { d: 40, fs: 26, r: 14 }); }).join(''), { on: 0, off: 2 }, 'k7c', d.CAM) + part(label(640, 552, 'All of it is her code'), { on: 1, off: 2, now: ['1@yours'], wait: '@yours' });
    s += v.scene(v.solid('l7a', 'Old name', 290, 116, 'sky', { d: 52, fs: 32, r: 20 }) + v.solid('l7b', 'New name', 290, 116, 'mint', { d: 52, fs: 32, r: 20 }) + v.solid('l7m', 'Old name', 290, 116, 'sky', { d: 52, fs: 32, r: 20 }) + v.solid('l7n', 'Old name', 290, 116, 'clay', { d: 52, fs: 32, r: 20 }), { on: 2, off: 3, wait: 0 }, 'l7c', d.CAM) + part(label(400, 384, 'The library', null, { icon: 'package' }), { on: 2, off: 3, now: ['2@library'], wait: 200 }) + part(label(880, 384, 'The model', null, { icon: 'llm' }), { on: 2, off: 3, now: ['2@model'], wait: 400 });
    return { s: s, dy: 0, go: d.go(6, function (n) { [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (i) { put('n7' + i, n >= 3, P(i)); }); LN.forEach(function (q, i) { put('k7' + i, n >= 1, K7(i)); }); put('l7a', 0, LB); put('l7b', n >= 2, LB); put('l7m', 0, MO); put('l7n', n >= 2, MO); }, {
      1: function () { LN.forEach(function (q, i) { v.move('k7' + i, true, v.drop(K7(i), i % 2 ? L(1, '@assistant', -200) + i * 160 : 200 + i * 160, 480, 120)); }); },
      2: function () { var a = Math.max(1500, L(2, '@changes', -200)), b = Math.max(a + 900, L(2, '@model', 0)), u = function (P, m) { return Object.assign({}, P, m); }; [['l7a', 'l7b', LB, 100, a], ['l7m', 'l7n', MO, 300, b]].forEach(function (q) { var P = q[2]; d.swap(q[0], q[1], [[0, u(P, { y: 160, o: 0 })], [q[3], u(P, { y: 160, o: 0 }), 'ease-in'], [q[3] + 440, P], [q[4], P, v.IO], [q[4] + 240, u(P, { y: 254, z: 40 }), v.IO], [q[4] + 560, P]], q[4] + 240); }); },
      3: function () { for (var i = 0; i < 10; i++) v.move('n7' + i, true, v.drop(P(i), L(3, '@ten', -300) + i * 210, 420, 110)); } }) };
  };

  // the agent: the model at the left, the tool at the right
  var MD = at(300, 236), TB = at(980, 236), MID1 = at(640, 196, { z: 40 }), MID2 = at(640, 286, { z: 40 });

  // step 8: an empty result comes back, and the model guesses
  S[8] = function () {
    var s = '', G8 = at(300, 236);
    s += part(label(300, 366, 'The model'), { on: 1, now: ['3@model', '4@model'], wait: 0 }) + part(label(980, 366, 'The status tool'), { on: 1, now: ['1@tool', '2@tool'], wait: '@tool' });
    s += w.card(85, 414, 352, ['No error comes with it', 'It looks like a normal answer'], { on: 3, now: ['3@error', '3@normal'], wait: '@error' }, BAD) + w.card(459, 414, 352, ['The model must guess', '“It did not go through.”'], { on: 4, now: ['4@guess', '5@failed'], wait: '@guess' }, BAD) + w.card(832, 414, 352, ['A longer prompt?', 'The model still gets no fact'], { on: 6, now: ['6@prompt', '6@fact'], wait: '@prompt' }, NAVY);
    s += part(Array.from({ length: 20 }, function (q, i) { return '<rect x="' + (300 + i * 26) + '" y="528" width="20" height="32" rx="5" fill="' + (i < 9 ? '#C9604A' : '#D5DEED') + '"/>'; }).join('') + text(848, 554, '9 of 20 say: failed', B), KP({ on: 5, now: ['5@nine'], wait: '@twenty' })) + w.note(85, 554, 'qwen3.5:4b, 20 runs', { on: 5, wait: '@twenty' });
    s += v.scene(v.solid('m8', k.signed('llm', 'Model', 38), 190, 120, 'violet', { d: 56, fs: 36 }) + v.solid('t8', k.signed('tool', 'Tool', 38), 190, 120, 'sky', { d: 56, fs: 36 }) + v.solid('a8', 'PAY-0042', 170, 60, 'white', { d: 32, fs: 27 }) + v.solid('b8', 'None', 150, 60, 'clay', { d: 32, fs: 30 }), { on: 0 }, 'q8c', d.CAM);
    return { s: s, dy: 6, go: d.go(6, function (n) { put('m8', n >= 1, MD); put('t8', n >= 1, TB); put('a8', n >= 2, MID1); put('b8', n >= 2, MID2); }, {
      1: function () { v.move('m8', true, v.drop(MD, 200, 520, 160)); v.move('t8', true, v.drop(TB, L(1, '@tool', 0), 520, 160)); },
      2: function () { var a = L(2, '@wrong', 0), b = L(2, '@none', -200); v.move('a8', true, [[0, at(420, 210, { s: .001 })], [a, at(420, 210, { s: .001 }), v.OUT], [a + 240, at(450, 206, { z: 40 }), v.IO], [a + 900, MID1]]); v.move('b8', true, [[0, at(860, 270, { s: .001 })], [b, at(860, 270, { s: .001 }), v.OUT], [b + 240, at(820, 276, { z: 40 }), v.IO], [b + 900, MID2]]); },
      4: function () { var A = MD, a = L(4, '@guess', 0); v.move('m8', true, [[0, A], [a, A, v.IO], [a + 180, at(300, 230, { rz: -5 }), v.IO], [a + 360, at(300, 230, { rz: 5 }), v.IO], [a + 560, A]]); }
    }) };
  };

  // step 9: the same way with a clear error
  S[9] = function () {
    var s = '', E1 = at(640, 176, { z: 40 }), E2 = at(640, 256, { z: 40 });
    s += part(label(300, 366, 'The same model'), { on: 1, now: ['1@model', '5@model'], wait: 0 }) + part(label(980, 366, 'The repaired tool'), { on: 1, now: ['1@tool'], wait: '@repairs' }) + part(label(640, 336, 'is_error: true'), { on: 4, now: ['4@flag', '4@error'], wait: '@flag' });
    s += w.card(85, 414, 352, ['What is wrong', 'No such payment number'], { on: 2, now: ['2@wrong', '2@payment'], wait: '@wrong' }, NAVY) + w.card(459, 414, 352, ['What to do next', 'Call the tool with the list'], { on: 3, now: ['3@next', '3@lists'], wait: '@next' }, NAVY) + w.card(832, 414, 352, ['The other nine', 'True, but short'], { on: 6, now: ['6@nine', '6@short'], wait: '@nine' }, NAVY);
    s += part(Array.from({ length: 20 }, function (q, i) { return '<rect x="' + (300 + i * 26) + '" y="528" width="20" height="32" rx="5" fill="' + (i < 11 ? '#6DBB8B' : '#A9C9EC') + '"/>'; }).join('') + text(848, 554, '11 of 20 name the real one', B), KP({ on: 5, now: ['5@eleven'], wait: '@twenty' })) + w.note(85, 554, 'qwen3.5:4b, 20 runs', { on: 5, wait: '@twenty' });
    s += v.scene(v.solid('m9', k.signed('llm', 'Model', 38), 190, 120, 'violet', { d: 56, fs: 36 }) + v.solid('t9', k.signed('tool', 'Tool', 38), 190, 120, 'mint', { d: 56, fs: 36 }) + v.solid('a9', 'No such payment', 252, 62, 'sand', { d: 34, fs: 27 }) + v.solid('b9', 'Look at the list', 252, 62, 'mint', { d: 34, fs: 28 }), { on: 0 }, 'q9c', d.CAM);
    var fly = function (id, E, a) { v.move(id, true, [[0, at(860, 240, { s: .001 })], [a, at(860, 240, { s: .001 }), v.OUT], [a + 240, at(820, 230, { z: 50, s: .8 }), v.IO], [a + 900, E]]); };
    return { s: s, dy: 6, go: d.go(6, function (n) { put('m9', 1, MD); put('t9', 1, TB); put('a9', n >= 2, E1); put('b9', n >= 3, E2); }, { 1: function () { v.move('t9', true, v.drop(TB, L(1, '@repairs', 0), 520, 160)); }, 2: function () { fly('a9', E1, L(2, '@wrong', 0)); }, 3: function () { fly('b9', E2, L(3, '@next', 0)); }, 5: function () { hop('m9', MD, L(5, '@eleven', 0), 16); } }) };
  };

  // step 10: three guards around the loop; a run in a circle stops at the second one
  S[10] = function () {
    var s = '', X = [420, 690, 960], N = ['8 steps', '3 equal calls', 'Token limit'], P = function (i) { return at(X[i], 226); }, RUN = at(170, 226), ST = at(560, 226, { z: 60 });
    s += part(label(170, 344, 'The loop'), { on: 1, wait: 0 }) + X.map(function (x, i) { return part(label(x, 344, 'Guard ' + (i + 1)), { on: 2 + i, now: [(2 + i) + ['@first', '@second', '@third'][i]], wait: ['@first', '@second', '@third'][i] }); }).join('');
    // three empty places for the guards
    s += X.map(function (x, i) { return part('<rect x="' + (x - 100) + '" y="164" width="200" height="124" rx="14" fill="none" stroke="#A9B8CF" stroke-width="2" stroke-dasharray="7 7"/>', KP({ on: 1, off: (2 + i) + ['@first', '@second', '@third'][i], wait: L(1, '@three', 0) + i * 220 })); }).join('');
    s += w.card(85, 396, 352, ['After eight model calls', 'The run ends'], { on: 2, now: ['2@eight', '2@ends'], wait: '@eight' }, NAVY) + w.card(459, 396, 352, ['Two can be a second try', 'Zoe stops at three'], { on: 3, now: ['3@two', '3@three'], wait: '@two' }, NAVY) + w.card(832, 396, 352, ['A limit for the cost', 'For one run'], { on: 4, now: ['4@limit', '4@cost'], wait: '@limit' }, NAVY);
    s += w.card(85, 514, 540, ['At each guard', 'A person takes the case'], { on: 5, now: ['5@person'], wait: '@guard' }, GREEN) + w.card(644, 514, 540, ['First repair the cause, then add guards', 'A guard makes no answer true'], { on: 6, now: ['6@cause', '6@true'], wait: '@cause' }, BAD);
    s += v.scene(v.solid('r10', k.signed('agent', 'Loop', 36), 160, 100, 'blue', { d: 52, fs: 34 }) + N.map(function (q, i) { return v.solid('n10' + i, q, 206, 130, i === 1 ? 'mint' : 'sky', { d: 40, fs: 28 }); }).join(''), { on: 0 }, 'q10c', d.CAM);
    return { s: s, dy: 6, go: d.go(6, function (n) { put('r10', n >= 1, RUN); N.forEach(function (q, i) { put('n10' + i, n >= 2 + i, P(i)); }); }, {
      1: function () { v.move('r10', true, v.drop(RUN, 200, 520, 160)); }, 2: function () { v.move('n100', true, v.drop(P(0), L(2, '@first', 0), 480, 150)); }, 3: function () { v.move('n101', true, v.drop(P(1), L(3, '@second', 0), 480, 150)); }, 4: function () { v.move('n102', true, v.drop(P(2), L(4, '@third', 0), 480, 150)); }
    }) };
  };
})();
