/* Steps 10 to 18: rows that a model writes, the checks, the teacher, the terms, the pipeline, the split, the envelope, the four rules, the task. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, OLI = k.CAST.Olivia, JACK = k.CAST.Jack, tok = k.tok, TEAL = '#5E9698', PLUM = '#84749B';

  // step 10: new messages, and one wrong row
  S[10] = function () {
    var s = '', X = 96, W = 1088;
    s += t.paper(X, 112, 300, 236, 'late_fee', PLUM, o(0, 0, ['1@labels'])) + t.chip(X + 24, 190, 252, 'Why a late fee?', 'q', o(0)) + t.txt(X + 26, 288, 'Only a few messages', o(1, '@few'), B) + t.net(520, 208, .86, 'm10', o(0, 0, ['2@model']), 'Language model') + t.ar('M610,208 H676', [688, 208], o(2, '@write'));
    s += t.paper(700, 112, 484, 236, 'New rows', TEAL, o(0, 0, ['2@more'])) + [['A fee AGAIN? Stop this!', '@angry', 'angry'], ['fee?', '@short', 'short'], ['wy is ther a late fee', '@mistakes', 'mistakes']].map(function (q, i) { return t.chip(724, 184 + i * 52, 310, q[0], 'a', o(3, q[1], ['3' + q[1]]), { h: 44 }) + t.txt(1050, 214 + i * 52, q[2], o(3, q[1])); }).join('');
    s += [['A wrong test case', 'one wrong score', X, 5, '@test', ['5@test'], 1], ['A wrong training row', 'the model learns the mistake', 652, 6, '@training', ['4@wrong', '6@training'], 24]].map(function (q) { return t.paper(q[2], 386, 532, 220, q[0], RED, o(0, 0, q[5])) + t.cells(q[2] + 44, 486, 24, 12, function (i) { return q[6] > 1 ? (i % 3 === 1 ? 'bad' : 'off') : i === 5 ? 'bad' : 'off'; }, { on: q[3], wait: q[4], step: 25 }, 30, 40) + t.txt(q[2] + 26, 582, q[1], o(q[3], q[3] === 5 ? '@score' : '@mistake'), B); }).join('') + t.note(X, 636, 'Example messages and answers', o(0));
    return { s: s };
  };

  // step 11: three checks, copies, rare cases
  S[11] = function () {
    var s = '', X = 96, Y = 560, V = 624;
    s += t.paper(X, 112, 430, 236, 'Check each new row', GREEN, o(0, 0, ['1@check'])) + [['a rule', '@rule'], ['a second model', '@second'], ['a person, on a sample', '@person']].map(function (q, i) { return t.ok(X + 40, 206 + i * 48, o(1, q[1])) + t.txt(X + 68, 214 + i * 48, q[0], o(1, q[1]), B); }).join('');
    s += t.paper(Y, 112, V, 236, 'Drop near copies', '#8793AC', o(0, 0, ['2@copies'])) + t.chip(Y + 24, 196, 430, 'I want to cancel my payment', 'a', o(0), { h: 50 }) + t.chip(Y + 24, 264, 430, 'I want to cancel my payment thanks', 'off', o(2, '@copies'), { h: 50, dash: 1 }) + t.txt(Y + 478, 298, 'dropped', o(2, '@drop'), B);
    s += t.paper(X, 380, 700, 232, 'Train on such text again and again', RED, o(0, 0, ['3@risk'])) + [0, 1, 2].map(function (r) { var x = X + 44 + r * 226, rare = [3, 1, 0][r], w = r ? L(5, '@again') + r * 500 : L(4, '@common'); return t.txt(x - 18, 484, 'Round ' + (r + 1), o(r ? 5 : 4, w), B) + t.cells(x, 522, 12, 6, function (i) { return i >= 12 - rare ? 'bad' : 'blue'; }, { on: r ? 5 : 4, wait: w, step: 0 }, 24, 31); }).join('') + t.txt(X + 26, 596, 'Red: rare cases', o(4, '@rare'), B) + t.txt(X + 480, 596, 'they vanish', o(5, '@vanish'), B);
    s += t.card(830, 390, 354, ['Core', 'real messages'], o(6, '@real', ['6@core']), GREEN) + t.card(830, 506, 354, ['Mark: synthetic', 'each row of a model'], o(6, '@mark', ['6@mark']), PLUM) + t.note(X, 640, 'Example rows', o(0));
    return { s: s, dy: -2 };
  };

  // step 12: the teacher and the student
  S[12] = function () {
    var s = '', y = 250;
    s += t.paper(96, 130, 250, 250, 'Real messages', TEAL, o(0, 0, ['2@messages'])) + [0, 1, 2].map(function (i) { return t.chip(120, 206 + i * 54, 202, ['Is it paid?', 'Why a fee?', 'Stop autopay'][i], 'q', o(0), { h: 44 }); }).join('') + t.ar('M356,250 H408', [420, 250], o(2, '@answers'));
    s += t.net(520, y - 10, 1.15, 'm12', o(0, 0, ['1@teacher', '1@model']), 'Large model') + t.tag('The teacher', 520, 420, o(1, '@teacher', ['1@teacher'])) + t.ar('M624,250 H676', [688, 250], o(2, '@answers')) + t.paper(700, 130, 230, 250, 'Her checks', GREEN, o(0, 0, ['2@keeps', '2@checks'])) + t.txt(726, 230, 'late_fee', o(2, '@answers')) + t.ok(880, 222, o(2, '@pass')) + t.txt(726, 282, 'autopay', o(2, '@answers')) + t.ok(880, 274, o(2, '@pass')) + t.txt(726, 334, 'other', o(2, '@answers')) + t.no(880, 326, o(2, '@pass'));
    s += t.ar('M940,250 H984', [996, 250], o(3, '@trains')) + t.net(1088, y - 10, .78, 'm12b', o(0, 0, ['3@small', '4@small']), 'Small model') + t.tag('The student', 1088, 420, o(3, '@small', ['3@small']));
    s += t.sheet(96, 478, 1088, 124, o(0)) + t.txt(122, 550, 'Distillation', o(4, '@distillation'), B) + [['small', '@small', 420], ['cheap', '@cheap', 610], ['for one job', '@job', 800]].map(function (q) { return t.ok(q[2], 542, o(4, q[1])) + t.txt(q[2] + 28, 550, q[0], o(4, q[1]), B); }).join('') + t.note(96, 636, 'Example messages', o(0));
    return { s: s };
  };

  // step 13: two sheets to read
  S[13] = function () {
    var s = '', X = 96, W = 560, Y = 690, V = 494;
    s += t.paper(X, 112, W, 420, '1. The terms of the teacher', NAVY, o(0, 0, ['1@terms'])) + [['OpenAI', '@ai'], ['Anthropic', '@anthropic'], ['Google', '@google']].map(function (q, i) { return t.txt(X + 26, 216 + i * 54, q[0], o(0), B) + t.no(X + 226, 208 + i * 54, o(2, q[1])) + t.txt(X + 252, 216 + i * 54, 'no competing models', o(2, q[1])); }).join('');
    s += t.chip(X + 24, 364, W - 48, 'A small internal tool: does it compete?', 'sum', o(3, '@internal', ['3@tool']), { h: 54 }) + t.txt(X + 26, 470, 'The terms do not say', o(4, '@define')) + t.tag('Ask your legal team', X + W - 142, 463, o(4, '@ask', ['4@legal']));
    s += t.paper(Y, 112, V, 240, '2. The license of the small model', GREEN, o(0, 0, ['5@license'])) + t.txt(Y + 26, 216, 'Qwen3.5-2B', o(5, '@license'), B) + t.txt(Y + 26, 270, 'Apache 2.0: few limits', o(5, '@small')) + t.ok(Y + 290, 262, o(5, '@model')) + t.person(OLI, Y + V / 2, 512, 1.5, o(0, 0, ['1@she', '5@she']), {}, 'Olivia');
    s += t.tag('Both checks must pass', 640, 606, o(6, '@both', ['6@both'])) + t.note(X, 612, 'Terms as of October 2026', o(2, '@ai'));
    return { s: s };
  };

  var PIPE = ['Count the rows', 'Hide personal data', 'Remove exact copies', 'Remove broken rows', 'Remove near copies', 'Drop rows close to the test', 'Split by customer'];
  var list = function (now) { return t.paper(96, 112, 450, 500, 'One pipeline, in this order', NAVY, o(0)) + PIPE.map(function (q, i) { var y = 206 + i * 57; return k.part('<rect class="hl" x="108" y="' + (y - 28) + '" width="426" height="50" rx="8"/><circle cx="138" cy="' + (y - 3) + '" r="15" fill="#EEF1F7" stroke="#8DA3C4" stroke-width="1.4"/><text x="138" y="' + (y + 5) + '" text-anchor="middle" style="font-weight:650;font-size:20px">' + (i + 1) + '</text>' + k.text(168, y + 4, q, B), t.KP(o(0, 0, now[i] || []))); }).join(''); };
  // step 14: the first five
  S[14] = function () {
    var s = '', Y = 590, V = 594;
    s += list([['2@counts'], ['3@hides'], ['4@exact'], ['4@broken'], ['4@near', '5@near', '6@near']]) + t.paper(Y, 112, V, 224, 'Rows that go out', RED, o(0, 0, [])) + [['Exact copies', '269', 4, '@exact'], ['Personal data left', '12', 4, '@broken'], ['Near copies', '305', 6, '@three']].map(function (q, i) { return t.txt(Y + 26, 216 + i * 48, q[0], o(q[2], q[3]), i === 2 ? B : undefined) + k.part('<rect x="' + (Y + 250) + '" y="' + (196 + i * 48) + '" width="' + +q[1] * .72 + '" height="26" rx="6" fill="' + (i === 2 ? '#C07F6E' : '#C3CAD8') + '"/>', t.KP(o(q[2], q[3]))) + t.txt(Y + V - 26, 216 + i * 48, q[1], o(q[2], q[3]), { a: 'end', s: t.bold }); }).join('');
    s += t.paper(Y, 368, V, 244, 'A near copy', '#8793AC', o(0, 0, ['5@near'])) + t.chip(Y + 24, 446, V - 48, 'I want to cancel my payment', 'q', o(0), { h: 54 }) + t.chip(Y + 24, 518, V - 48, 'I want to cancel my payment', 'q', o(5, '@near'), { h: 54 }) + t.chip(Y + V - 164, 524, 130, 'thanks', 'bad', o(5, '@thanks', ['5@thanks']), { h: 42, mid: 1 }) + t.note(Y, 638, 'Real counts of the lab', o(4, '@exact'));
    return { s: s, dy: -2 };
  };
  // step 15: the last two
  S[15] = function () {
    var s = '', Y = 590, V = 594, c = function (x, y, n, op) { return t.chip(x, y, 112, 'cust. ' + n, 'q', op, { h: 44, mid: 1 }); };
    s += list([[], [], ['6@copies'], [], ['6@copies'], ['1@close'], ['3@split', '3@splits']]) + t.paper(Y, 112, V, 178, 'Too close to the test', RED, o(0, 0, ['1@test'])) + t.chip(Y + 24, 184, 250, 'Is my bill paid?', 'off', o(1, '@drops'), { h: 48, dash: 1 }) + t.txt(Y + 26, 264, 'in the training', o(1, '@row')) + t.chip(Y + 310, 184, 260, 'Is my bill paid?', 'q', o(1, '@test'), { h: 48 }) + t.txt(Y + 312, 264, 'in the test: too easy', o(2, '@score'));
    s += t.paper(Y, 322, 380, 236, 'Training', GREEN, o(0, 0, ['3@training', '5@training'])) + t.paper(Y + 400, 322, 194, 236, 'Test', TEAL, o(0, 0, ['3@test'])) + [12, 27, 31, 44, 58, 60].map(function (n, i) { return c(Y + 16 + (i % 3) * 118, 398 + (i > 2 ? 54 : 0), n, o(3, L(3, '@customer') + i * 90)); }).join('') + c(Y + 440, 398, 83, o(3, L(3, '@customer') + 540)) + c(Y + 440, 452, 91, o(3, L(3, '@customer') + 630));
    s += t.txt(Y + 26, 536, '419 clean rows', o(5, '@four'), B) + t.tag('Never on both sides', Y + 400, 600, o(4, '@never', ['4@never'])) + t.note(Y - 494, 638, 'Example customers; real count of the lab', o(3, '@customer'));
    return { s: s, dy: -2 };
  };

  // step 16: two papers with the same questions, and the envelope
  S[16] = function () {
    var s = '', R = { x: 330, y: 362, f: 1.44, U: 92, V: 60 }, X = 690, Y = 950, W = 234, TEA = { top: '#84749B', topD: '#6C5D83', hair: '#8C8A88', cut: 'bun', wears: 'blazer', pants: '#46506A', pantsD: '#384158' };
    s += t.room('ReadingRoom', R, o(0), { exam: 1 }) + t.who(R, 58, 30, TEA, o(0, 0, ['2@teacher', '5@teacher']), { flip: 1 }) + t.thing('StudyDesk', R, -16, -2, o(0, 0, ['1@jack', '3@jack', '4@he']), { who: JACK, kind: 'exam' }, 0, 50) + t.tag('Jack', 216, 604, o(0, 0, ['1@jack', '3@jack'])) + t.tag('The teacher', 420, 604, o(0, 0, ['2@teacher', '5@teacher']));
    var sheet = function (x, name, c, n) { return t.paper(x, 112, W, 300, name, c, o(0, 0, n)) + ['Where is ...?', 'How much ...?', 'Can I ...?'].map(function (q, i) { return t.txt(x + 26, 214 + i * 60, q, o(3, L(3, '@questions') + i * 150)); }).join(''); };
    s += sheet(X, 'Practice sheet', TEAL, ['2@practice', '3@both']) + sheet(Y, 'Test', NAVY, ['2@test', '3@both']) + t.tag('A very good mark', Y + W / 2, 450, o(3, '@mark', ['3@mark'], 5)) + t.tag('Only from memory', X + W / 2, 450, o(4, '@remembers', ['4@remembers'], 5));
    s += k.part('<rect class="halo" x="' + (Y - 14) + '" y="150" width="' + (W + 24) + '" height="240" rx="12"/><rect x="' + (Y - 8) + '" y="156" width="' + (W + 12) + '" height="228" rx="8" fill="#EADFCB" stroke="#B9A585" stroke-width="1.6"/><path d="M' + (Y - 6) + ',160 L' + (Y + W / 2 - 2) + ',280 L' + (Y + W + 2) + ',160" fill="#F3EBDC" stroke="#B9A585" stroke-width="1.6" stroke-linejoin="round"/><circle cx="' + (Y + W / 2 - 2) + '" cy="276" r="15" fill="' + RED + '"/>', t.KP(o(5, '@envelope', ['5@envelope', '6@test'])));
    s += t.sheet(X, 486, 494, 126, o(0)) + t.txt(X + 26, 534, 'Test messages', o(6, '@test'), B) + t.no(X + 226, 526, o(6, '@out')) + t.txt(X + 252, 534, 'not in the training', o(6, '@out')) + t.txt(X + 26, 580, 'The mark must measure new cases', o(4, '@mark'));
    return { s: s, dy: 4 };
  };

  // step 17: the path and four rules
  S[17] = function () {
    var s = '', b = [['Real messages', 'from the logs', 2, '@real', TEAL], ['Personal data', 'hidden', 2, '@hidden', NAVY], ['Labels', 'people agree', 2, '@labels', PLUM], ['Clean set', 'no copies', 2, '@agree', GREEN]];
    s += b.map(function (q, i) { return t.card(96 + i * 280, 136, 248, [q[0], q[1]], o(0, 0, [q[2] + q[3]]), q[4]) + (i < 3 ? t.ar('M' + (350 + i * 280) + ',183 h6', [368 + i * 280, 183], o(0)) : ''); }).join('');
    s += t.person(OLI, 180, 510, 1.9, o(0, 0, ['1@where']), {}, 'Olivia') + t.paper(310, 278, 874, 328, 'Four rules', NAVY, o(0, 0, ['3@four'])) + [['Coverage before a large number of similar rows', 4, '@coverage'], ['A learning curve decides if you need more', 5, '@curve'], ['Check each row that a model writes', 6, '@check'], ['Remove copies before the split', 7, '@remove']].map(function (q, i) { var y = 384 + i * 56; return k.part('<rect class="hl" x="322" y="' + (y - 32) + '" width="850" height="48" rx="8"/>' + k.text(380, y, q[0], B), t.KP(o(q[1], q[2], [q[1]]))) + t.ok(350, y - 8, o(q[1], q[2])); }).join('');
    return { s: s, dy: 4 };
  };

  // step 18: the commands
  S[18] = function () {
    var s = '', X = 96, W = 800;
    s += t.win(X, 116, W, 290, 'Terminal', 'code', o(0, 0, ['1@task'])) + t.mono(X + 26, 214, 'uv run python ft_data/make_logs.py', o(0)) + t.mono(X + 26, 262, 'uv run python ft_data/pipeline.py', o(0, 0, [])) + k.part('<rect class="hl" x="' + (X + 14) + '" y="296" width="' + (W - 28) + '" height="50" rx="8"/>' + k.mono(X + 26, 329, "removed: {... 'pii_left': 12, 'near_dupes': 305 ...}"), t.KP(o(2, '@pipeline', ['2@twelve']))) + t.mono(X + 26, 382, 'train: 419 rows', o(2, '@pipeline'));
    s += t.person(OLI, 1050, 370, 1.9, o(0), {}, 'Olivia') + t.card(X, 452, 520, ['12 rows dropped', 'personal data was still in them'], o(2, '@twelve', ['2@twelve']), RED) + t.card(664, 452, 520, ['Your job', 'find what the script missed'], o(2, '@why', ['2@find']), GREEN) + t.note(X, 606, 'Real output of the lab, shortened', o(2, '@pipeline'));
    return { s: s, dy: 6 };
  };
  t.lazy({"1": ["Real customers"], "5": ["Copies"], "7": ["If the curve is flat"], "10": ["New rows", "A wrong test case", "A wrong training row"], "11": ["Train on such text again and again"], "13": ["2. The license of the small model"], "14": ["Rows that go out"], "15": ["Training", "Test"], "16": ["Practice sheet", "Test"], "17": ["Four rules"]});
})();
