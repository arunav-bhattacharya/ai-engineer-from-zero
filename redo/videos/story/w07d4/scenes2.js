/* Steps 10 to 17: the tests of a check, the bar that hangs too low, the traps in the text, the reference answer, the guardrail, the report, the summary. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, V = k.CAST.Victor, tok = k.tok, BADT = 'font-weight:650;fill:#8E4636', OKT = 'font-weight:650;fill:#4C7A57';
  var res = function (x, y, s, ok, o) { var w = k.tw(s) + 40; return k.part(t.hl(x, y, w, 46, 12) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="10" fill="' + (ok ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="1.8"/>' + k.text(x + w / 2, y + 31, s, { a: 'middle', s: ok ? OKT : BADT }), t.KP(o)); };

  // step 10: three answers for one check
  S[10] = function () {
    var s = t.paper(96, 112, 1088, 128, 'Rule: no internal file names in an answer', '#5E9698', { on: 0, now: ['1@check', '6@rule'] }) + t.mono(122, 214, 'FILE_RE = re.compile(' + tok.s('r"\\b[\\w-]+\\.md\\b"') + ')', { on: 0 });
    s += t.tag('A check is code', 220, 292, { on: 1, now: ['1@code'], wait: '@code' }) + t.tag('A wrong check is very sure', 520, 292, { on: 2, now: ['2@confidence'], wait: '@wrong' });
    s += [['Good', 'The late fee is $30 [1].', 'must pass', 1, '@good', '@pass'], ['Bad', 'See late-fees.md [1].', 'must fail', 0, '@bad', '@fail'], ['Difficult', 'Our docs are in Markdown.', 'must pass', 1, '@one', '@difficult']].map(function (q, i) { var y = 340 + i * 84; return t.box(96, y, 150, 60, 0, q[0], { on: 0, now: ['4' + (i === 2 ? '@difficult' : q[4])] }) + t.answer(276, y + 7, [q[1]], { on: i ? 4 : 3, wait: i ? (i === 2 ? '@one' : q[4]) : '@three' }) + t.h(620, 700, y + 30, { on: 4, wait: q[5] }) + res(716, y + 7, q[2], q[3], { on: 4, now: ['4' + q[5]], wait: q[5] }); }).join('');
    s += t.paper(900, 340, 284, 144, 'Test run', '#8793AC', { on: 5, now: ['5@tests'], wait: '@tests' }) + t.mono(924, 444, '<tspan fill="#4C7A57">8 passed</tspan>', { on: 5, wait: '@run' }) + t.tag('No model, no wait', 1042, 524, { on: 5, now: ['5@second'], wait: '@model' }) + t.tag('Test the check itself', 1042, 584, { on: 6, now: ['6@test'], wait: '@test' });
    return { s: s };
  };

  // step 11: the bar hangs too low
  S[11] = function () {
    var X = 830, W = 354, y0 = 560, s = t.yard({ on: 0 }) + t.bar({ on: 0, now: ['1@bar', '2@hangs'] }, 34) + t.fig(t.SMALL, -44, 0, .62, { on: 0, now: ['3@child'] }, {}, 'slip11') + t.ride({ on: 0, now: ['3@ride'] }) + t.fig(t.MAN, 62, -44, 1, { on: 0, now: ['4@man'] }, { flip: 1 }) + t.fig(t.SMALL, 8, -20, .62, { on: 4, wait: 0 }, {});
    s += t.tag('10 centimeters too low', 270, 180, { on: 2, now: ['2@low'], wait: '@low' }) + t.tag('Nobody sees it', 700, 612, { on: 3, now: ['3@nobody'], wait: '@nobody' });
    s += t.paper(X, 112, W, 530, 'Three sticks under the bar', '#5E9698', { on: 4, now: ['4@tests'], wait: '@tests' }) + k.part('<path d="M' + (X + 24) + ',290 H' + (X + W - 24) + '" stroke="' + RED + '" stroke-width="4" stroke-dasharray="14 9"/>' + k.text(X + 24, 214, 'The right height'), { on: 4, cls: 'keep', wait: '@bar' });
    s += [[300, '#93AB90', 'passes', 1, '@long'], [150, '#C48C7D', 'too short', 0, '@short'], [255, '#A394B8', 'too short', 0, '@little']].map(function (q, i) { var x = X + 50 + i * 100; return k.part('<rect x="' + x + '" y="' + (y0 - q[0]) + '" width="26" height="' + q[0] + '" rx="8" fill="' + q[1] + '" stroke="#5B6478" stroke-opacity=".4"/>', { on: 4, cls: 'keep', wait: L(4, '@three') + i * 200 }) + (q[3] ? t.ok : t.no)(x + 14, 598, { on: 5, wait: q[4] }); }).join('');
    var a = t.at(-44, 0), b = t.at(8, -20), m = t.at(-10, 2);
    return { s: s, go: { 0: function () { k.fly('slip11', false, [[0, [0, 0], 1]]); }, 2: function () { k.fly('slip11', false, [[0, [0, 0], 1]]); }, 3: function (mv) { var T = L(3, '@lets'); k.fly('slip11', mv, [[0, [0, 0], 1], [T, [0, 0], 1], [T + 700, [m[0] - a[0], m[1] - a[1]], 1], [T + 1300, [b[0] - a[0], b[1] - a[1]], 1]]); }, 4: function () { k.fly('slip11', false, [[0, [b[0] - a[0], b[1] - a[1]], 0]]); }, 5: function () { k.fly('slip11', false, [[0, [b[0] - a[0], b[1] - a[1]], 0]]); } } };
  };

  // step 12: $3 in $30
  S[12] = function () {
    var s = '', X = 520, Z = 84, ce = function (x, y, c, f, o, st) { return k.part(t.hl(x, y, Z, Z, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + Z + '" height="' + Z + '" rx="12" style="fill:' + f + (st ? ';stroke:' + st + ';stroke-width:3' : '') + '"/><text class="mono" text-anchor="middle" x="' + (x + Z / 2) + '" y="' + (y + 57) + '" style="font-size:46px">' + c + '</text>', t.KP(o)); };
    s += t.bt(96, 178, 'The answer of the bot', { on: 0 }) + ['$', '3', '0'].map(function (c, i) { return ce(X + i * 96, 128, c, '#fff', { on: 2, now: ['2@thirty'].concat(i < 2 ? ['6@dollar'] : []), wait: L(2, '@thirty') + i * 80 }); }).join('') + t.txt(X + 310, 180, 'The late fee is $30.', { on: 2, wait: '@answer' });
    s += t.bt(96, 310, 'The check looks for', { on: 0 }) + ['$', '3'].map(function (c, i) { return ce(X + i * 96, 260, c, '#DCE5F4', { on: 0, now: ['1@three', '4@search'] }); }).join('');
    s += t.txt(X + 310, 312, '?', { on: 3, off: '5@yes', wait: '@guess' }, { s: 'font-weight:650;font-size:56px' }) + res(X + 310, 282, 'Found', 0, { on: 5, now: ['5@yes', '6@start'], off: '8@guard', wait: '@yes' }) + t.tag('A wrong answer passes', X + 520, 372, { on: 7, now: ['7@wrong'], off: '8@guard', wait: '@passes' });
    s += t.paper(96, 408, 520, 178, 'The guard', '#5E9698', { on: 8, wait: '@guard', now: ['8@guard'] }) + t.mono(122, 508, '(?&lt;!\\d)\\$3(?!\\d)', { on: 8, wait: '@guard' }) + t.txt(122, 554, 'No digit before, no digit after', { on: 8, wait: '@before' });
    s += k.part('<rect x="' + (X + 186) + '" y="122" width="' + (Z + 12) + '" height="' + (Z + 12) + '" rx="14" fill="none" stroke="' + RED + '" stroke-width="4"/>', { on: 8, cls: 'keep', wait: '@after' }) + res(X + 310, 282, 'Not found', 1, { on: 8, now: ['8@number'], wait: '@number' });
    s += t.paper(664, 408, 520, 178, 'Money: compare cents', '#8E9F66', { on: 9, wait: 0, now: ['9@cents'] }) + t.txt(690, 508, '$3 = 300 cents', { on: 9, wait: '@amounts' }) + t.txt(690, 554, '$30 = 3,000 cents', { on: 9, wait: '@cents' }) + t.no(1120, 520, { on: 9, wait: '@cents' });
    s += t.desk(V, 300, 510, 1.7, { on: 0, off: '8@guard', now: ['1@victor'] }, 'Victor');
    return { s: s, dy: 10 };
  };

  // step 13: the right answer fails
  S[13] = function () {
    var s = t.paper(96, 112, 640, 330, 'The check', '#5E9698', { on: 0, now: ['2@check'] }) + t.txt(122, 214, 'It looks for', { on: 0 }) + t.mono(290, 214, tok.s('"2 days"'), { on: 0, off: '4@allows' }) + t.mono(290, 214, tok.s('"2 days|two days"'), { on: 4, now: ['4@both'], wait: '@allows' });
    s += t.answer(122, 244, ['It runs two days before [1].'], { on: 2, now: ['2@word'], wait: '@bot' }) + res(122, 330, 'Fail', 0, { on: 3, now: ['3@fails'], off: '4@both', wait: '@fails' }) + res(122, 330, 'Pass', 1, { on: 4, now: ['4@forms'], wait: '@both' }) + t.tag('The answer is right', 370, 352, { on: 3, now: ['3@right'], wait: '@right' }) + t.person(V, 960, 376, 1.45, { on: 0 }, {}, 'Victor') + t.tag('The opposite fault', 960, 180, { on: 1, off: '3@check', now: ['1@opposite'], wait: '@opposite' }) + t.tag('Too strict', 960, 180, { on: 3, off: '5@not', now: ['3@check'], wait: '@check' });
    s += t.box(96, 484, 180, 64, 0, 'Friday', { on: 5, now: ['6@friday'], wait: '@not' }) + t.box(300, 484, 330, 64, 0, 'The business day before', { on: 6, now: ['6@business'], wait: '@business' }) + t.txt(96, 594, 'Both can be right', { on: 6, wait: '@both' }, t.B) + t.tag('Not text at all', 960, 180, { on: 5, off: '8@fails', now: ['5@text'], wait: '@not' });
    s += t.h(646, 744, 516, { on: 7, wait: '@model' }) + t.box(760, 472, 250, 88, 'model', 'A model', { on: 7, now: ['7@model'], wait: '@model' }) + t.tag('Repair the check, not the answer', 960, 180, { on: 8, now: [8], wait: '@fails' });
    return { s: s, dy: 14 };
  };

  // step 14: shared words
  S[14] = function () {
    var s = '', chips = function (y, list, hot, o, x0) { return k.words(x0 || 96, y, list, { gap: 7, pad: 22 }).map(function (w, i) { var h = hot.indexOf(i) >= 0; return k.part(h ? w.s.replace('class="card"', 'fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.6"') : w.s.replace('class="card"', 'fill="#fff" stroke="#C3CAD8" stroke-width="1.4"'), { on: o.on, cls: 'keep', wait: o.wait }); }).join(''); };
    s += t.txt(96, 136, 'The reference answer, from a person', { on: 0 }, t.B) + chips(174, ['the', 'late', 'fee', 'is', '$30'], [], { on: 0 });
    s += t.tag('The score: shared words', 900, 174, { on: 3, now: ['2@score', '3@words'], wait: '@score' });
    s += t.txt(96, 250, 'A right answer, in new words', { on: 0 }, t.B) + chips(288, ['if', 'you', 'pay', 'after', 'the', 'due', 'date', 'we', 'charge', 'you', 'thirty', 'dollars'], [4], { on: 2, wait: '@new' }) + t.txt(96, 364, 'A wrong answer', { on: 0 }, t.B) + chips(402, ['the', 'late', 'fee', 'is', '$300'], [0, 1, 2, 3], { on: 2, wait: '@answer' });
    s += k.part('<rect x="' + (k.words(96, 402, ['the', 'late', 'fee', 'is', '$300'], { gap: 7, pad: 22 })[4].x - 4) + '" y="377" width="' + (k.words(96, 402, ['$300'], { pad: 22 })[0].w + 8) + '" height="50" rx="10" fill="none" stroke="' + RED + '" stroke-width="3"/>', { on: 7, cls: 'keep', wait: '@number' });
    var BX = 210, BW = 500, bar = function (y, v, n, o, c, now) { return t.txt(BX - 16, y + 25, n, { on: 3, wait: '@score' }, { a: 'end' }) + k.part('<rect x="' + BX + '" y="' + y + '" width="' + BW + '" height="36" rx="8" fill="#EEF0F4"/>', { on: 3, cls: 'keep', wait: '@score' }) + k.part('<rect x="' + BX + '" y="' + y + '" width="' + v * BW + '" height="36" rx="8" fill="' + c + '"/>' + k.text(BX + v * BW + 14, y + 26, v.toFixed(2), t.B), t.KP(o)); };
    s += bar(476, .12, 'Right', { on: 5, wait: '@zero' }, '#93AB90') + bar(532, .8, 'Wrong', { on: 6, wait: '@zero' }, RED) + t.tag('A copy with one new number', 640, 402, { on: 7, now: ['7@copied'], wait: '@copied' });
    s += t.box(790, 462, 394, 60, 0, 'The score: only a cheap signal', { on: 8, now: ['8@signals'], wait: '@cheap' }) + t.box(790, 540, 394, 60, 'code', 'The fact: check it in code', { on: 9, now: ['9@code'], wait: '@fact' }) + t.note(96, 606, 'Real scores from the script of the page', { on: 5, wait: '@zero' });
    return { s: s, dy: 6 };
  };

  // step 15: the check stands in front of the customer
  var CU = { top: '#8DA3C4', topD: '#6E86AB', hair: '#5B4032', cut: 'long', wears: 'jumper', pants: '#4F5668', pantsD: '#3E4556' };
  S[15] = function () {
    var s = t.net(180, 220, .8, 'n15', { on: 0 }, 'Bot') + t.h(276, 500, 220, { on: 0 }) + t.box(516, 172, 250, 96, 'code', 'Card number?', { on: 0, now: ['1@check', '3@run'] }) + t.person(CU, 1080, 280, 1.35, { on: 0, now: ['3@customer', '5@customer'] }, { flip: 1, pose: 'phone' }, 'A customer');
    s += t.h(782, 1016, 220, { on: 3, off: '4@blocks', wait: '@before' }) + k.part('<path d="M782,220 H872" stroke="' + RED + '" stroke-width="2.6" stroke-dasharray="7 7"/>' + k.cross(890, 220, RED), { on: 4, cls: 'keep', wait: '@blocks' }) + t.tag('Guardrail', 641, 312, { on: 4, now: ['4@guardrail'], wait: '@guardrail' }) + t.tag('It must be fast', 641, 130, { on: 5, now: ['5@fast'], wait: '@fast' }) + t.tag('Place 1', 380, 178, { on: 2, off: '3@reply', now: ['2@places'], wait: '@places' });
    s += t.sheet(96, 370, 1088, 230, { on: 0 }) + t.answer(120, 390, ['Your card 4111 1111 1111 1111 is fine.'], { on: 0, now: ['4@reply'] }) + t.h(620, 690, 414, { on: 4, wait: '@reply' }) + res(706, 391, 'Blocked: right', 1, { on: 4, now: ['4@reply'], wait: '@reply' });
    s += t.answer(120, 460, ['Your order number is 1234567890123.'], { on: 6, now: ['6@order'], wait: '@order' }) + t.h(620, 690, 484, { on: 6, wait: '@card' }) + res(706, 461, 'Blocked: a false alarm', 0, { on: 6, now: ['6@card'], wait: '@card' }) + t.mono(126, 568, 'guardrail fired: card-like number', { on: 7, wait: '@logs' }) + t.tag('In the log, each time', 830, 560, { on: 7, now: ['7@logs'], wait: '@logs' });
    return { s: s };
  };

  // step 16: the same check, later
  S[16] = function () {
    var s = '', i; for (i = 0; i < 24; i++) { var x = 96 + (i % 4) * 62, y = 150 + Math.floor(i / 4) * 54; s += k.part('<rect class="sheet pile" x="' + x + '" y="' + y + '" width="54" height="44" rx="6" style="fill:' + (i === 14 ? '#F6E9E4' : '#fff') + '"/><path d="M' + (x + 9) + ',' + (y + 14) + ' h36 M' + (x + 9) + ',' + (y + 23) + ' h30 M' + (x + 9) + ',' + (y + 32) + ' h18" stroke="' + (i === 14 ? RED : '#C3CAD8') + '" stroke-width="3.6" stroke-linecap="round"/>', { on: 0, cls: 'keep' }); }
    s += t.bt(96, 134, 'Many replies, later', { on: 0 }) + t.h(356, 436, 306, { on: 1, wait: '@run' }) + t.box(450, 258, 250, 96, 'code', 'Card number?', { on: 0, now: ['1@run'] }) + t.tag('Evaluator', 575, 400, { on: 2, now: ['2@evaluator'], wait: '@evaluator' }) + t.tag('It blocks nothing', 575, 212, { on: 3, now: ['3@blocks'], wait: '@blocks' }) + t.h(714, 794, 306, { on: 3, wait: '@counts' });
    s += t.paper(810, 118, 374, 260, 'Report', '#84749B', { on: 3, now: ['3@report'], wait: '@counts' }) + t.row(810, 222, 374, 'Replies', '1,000', { on: 3, wait: '@failures' }) + t.row(810, 272, 374, 'With a card number', '1', { on: 3, now: ['4@one'], wait: '@failures' }) + t.row(810, 322, 374, 'Rate', '0.1 %', { on: 3, now: ['4@rate'], wait: '@report' }) + t.note(810, 408, 'Example numbers', { on: 3, wait: '@report' });
    s += t.v(997, 428, 480, { on: 4, wait: '@stops' }) + res(908, 494, 'Release: stop', 0, { on: 4, now: ['4@release'], wait: '@stops' });
    s += t.box(96, 520, 300, 66, 0, 'Stop the reply', { on: 5, now: ['5@stops'], wait: '@stops' }) + t.box(452, 520, 300, 66, 0, 'Count the failures', { on: 5, now: ['5@counts'], wait: '@counts' }) + t.txt(424, 560, 'or', { on: 5, wait: '@counts' }, { a: 'middle' });
    return { s: s };
  };

  // step 17
  S[17] = function () {
    var s = '', X = 96, R = [['Code finds a broken rule', 'Not the meaning', 1, '@code', '#5E9698'], ['One small check for each rule', 'And a test for the check', 4, '@write', NAVY], ['Guard your numbers', 'Allow different words', 5, '@guard', '#8E9F66'], ['Shared words are a weak score', 'Check the fact', 6, '@trust', '#C07F6E'], ['Stop it or count it', 'Decide for each check', 7, '@decide', '#84749B']];
    s += t.person(V, 700, 330, 1.45, { on: 0, now: ['3@person'] }, {}, 'Victor') + R.map(function (r, i) { return t.card(X, 112 + i * 104, 470, [r[0], r[1]], { on: i ? r[2] : 0, now: [r[2] + r[3]].concat(i ? [] : ['2@meaning']), wait: 0 }, r[4]); }).join('');
    s += t.box(830, 150, 354, 70, 'model', 'Meaning: a model', { on: 3, now: ['3@model'], wait: '@model' }) + t.box(830, 240, 354, 70, 'chat', 'or a person', { on: 3, now: ['3@person'], wait: '@person' });
    s += t.paper(620, 420, 564, 200, 'Now: the lab on the page', '#8793AC', { on: 8, now: ['8@lab'], wait: '@lab' }) + t.txt(646, 526, '1. Write one check of your own', { on: 9, wait: '@write' }) + t.txt(646, 574, '2. Break it on purpose', { on: 9, wait: '@break' });
    return { s: s };
  };
})();
