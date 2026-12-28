/* Steps 9 to 16: the way out, the quote, the check, the tool, the three counts, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.w3, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = w.KP, X = 96;
  var L = function (b, q, d) { return Math.max(0, k.when(b, q, 0) + (d || 0)); }, bold = t.bold;

  // step 9: the exact words, and what the code does with them
  S[9] = function () {
    var s = '', PX = 88, M = 380, MW = 804, U = MW - 24;
    s += w.phone(PX, 106, 250, { on: 0 }, { name: 'Support bot' }) + w.chat(PX, 106, 250, [{ me: 1, t: 'Can I pay in euros?', o: { on: 1, now: ['1@euros'], wait: '@pay' } }, { t: 'I don’t have that information.', o: { on: 4, now: ['4@way'], wait: '@model' } }, { t: 'A person will help you.', o: { on: 5, now: ['5@person'], wait: '@person' } }]);
    s += w.card(M, 108, 380, ['The sources', 'late-fees, autopay'], { on: 1, wait: 0 }) + part(k.cross(M + 420, 134) + text(M + 446, 142, 'Nothing about euros', { s: bold + ';fill:' + BAD }), KP({ on: 2, wait: '@anything' })) + w.txt(M + 408, 182, 'The model can guess again', { on: 2, wait: '@guess' });
    s += w.ide(M, 232, MW, 164, 'prompt.txt', { on: 3, now: ['3@words'], wait: 0 }) + w.src(M + 12, 314, U, 5, 'If the sources do not answer the question, reply exactly:', { on: 3, wait: '@exact' }, 'add') + w.src(M + 12, 354, U, 6, C2.s('"I don’t have that information."'), { on: 3, now: ['3@information'], wait: '@have' }, 'add');
    s += w.block(M, 452, 190, 70, 'Your code', '#DCE5F4', '#8DA3C4', { on: 5, now: ['5@code'], wait: '@code' }, 'code') + w.ar('M580,474 C640,474 640,450 704,450', [716, 450], { on: 5, wait: '@sends' }) + w.block(728, 418, 230, 64, 'A person', '#EDF3EC', '#7FA487', { on: 5, now: ['5@person'], wait: '@person' }, 'person') + w.ar('M580,502 C640,502 640,544 704,544', [716, 544], { on: 6, wait: '@writes' }) + w.block(728, 512, 230, 64, 'Log', '#EEF2FA', '#8DA3C4', { on: 6, now: ['6@log'], wait: '@log' }, 'log');
    s += w.ltag('Missing page: euros', 728, 616, { on: 7, now: ['7@missing'], wait: '@shows' });
    return { s: s, dy: 2 };
  };

  // step 10: the quote first, then the answer
  S[10] = function () {
    var s = '', W = 1088, U = W - 24, y = function (i) { return 190 + i * 40; };
    s += w.ide(X, 108, W, 226, 'reply.json', { on: 0, now: ['3@json'] }) + w.src(X + 12, y(0), U, 1, '{ ' + C2.s('"quotes"') + ': [' + C2.s('"A late fee of $30 applies after the due date."') + '],', { on: 2, now: ['2@sentence', '4@quote'], wait: '@first' }) + w.src(X + 12, y(1), U, 2, '  ' + C2.s('"answer"') + ': ' + C2.s('"The late fee is $30."') + ' }', { on: 2, now: ['2@answer', '5@answer'], wait: '@answer' }) + w.ltag('Did it use the source?', X, 430, { on: 1, off: 4, now: ['1@source'], wait: '@used' });
    s += w.ltag('JSON: a text with named fields', 820, 366, { on: 3, now: ['3@fields'], wait: '@text' }) + w.note(X, 368, 'Example reply', { on: 2, wait: '@first' });
    s += w.txt(214, 424, '1. The quote', { on: 4, wait: '@quote' }, { a: 'middle', s: bold }) + w.txt(640, 424, 'The same words', { on: 4, wait: '@sentence' }, { a: 'middle', s: bold }) + w.txt(1050, 424, '2. The answer', { on: 5, wait: '@answer' }, { a: 'middle', s: bold });
    s += w.ar('M344,496 H436', [448, 496], { on: 4, wait: '@sentence' }) + w.ar('M832,496 H918', [930, 496], { on: 5, wait: '@after' }, GREEN) + w.ltag('A quote can be invented too', X, 604, { on: 7, now: ['7@invented'], wait: '@quote' }) + w.ltag('Copy first, then answer', 520, 604, { on: 6, now: ['6@copy'], wait: '@copy' });
    var D = k.blocks('q10', [{ k: 'q', t: 'fee of $30', w: 220, h: 84, c: 'sky', fs: 28, d: 56, p: { x: 214, y: 496 }, b: 4, at: L(4, '@quote'), way: 'drop', up: 80, hop: [[6, L(6, '@copy')], [7, L(7, '@quote')]] }, { k: 's', t: 'Source: late-fees', w: 340, h: 84, c: 'sand', fs: 28, d: 56, p: { x: 640, y: 496 }, b: 4, at: L(4, '@sentence', -200), way: 'side', dx: 200, hop: [[6, L(6, '@words')]] }, { k: 'a', t: '$30', w: 220, h: 84, c: 'blue', fs: 40, d: 56, p: { x: 1050, y: 496 }, b: 5, at: L(5, '@answer'), way: 'drop', up: 80, hop: [[6, L(6, '@builds')]] }], { on: 0 }, [2400, '50% 60%']);
    return { s: s + D.s, go: D.all(7) };
  };

  // step 11: the check, and the test with three replies
  S[11] = function () {
    k.dir = 'bill-app'; var s = '', W = 560, U = W - 24, y = function (i) { return 188 + i * 38; }, R = 684, RW = 500, K = C2.k, f = C2.f;
    s += w.ide(X, 108, W, 318, 'verify.py', { on: 0, now: ['1@code'] }, 'Python');
    [K('def') + ' ' + f('verify') + '(quotes, answer):', '    text = ' + f('small') + '(SOURCES)', '    ' + K('for') + ' quote ' + K('in') + ' quotes:', '        ' + K('if') + ' ' + f('small') + '(quote) ' + K('not in') + ' text:', '            ' + K('return') + ' WAY_OUT', '    ' + K('return') + ' answer'].forEach(function (q, i) { s += w.src(X + 12, y(i), U, i + 1, q, { on: 0, now: [['1@checks'], ['2@small'], ['2@looks'], ['2@quote', '4@missing'], ['4@blocks'], ['3@sees']][i] }); });
    s += w.note(X, 460, 'Short form of the code. The page has the full file.', { on: 1, wait: 0 });
    s += w.block(X, 500, 270, 70, 'The customer', '#EDF3EC', '#7FA487', { on: 3, now: ['3@customer'], wait: '@there' }, 'person') + w.block(X + 290, 500, 270, 70, 'The way out', '#F6E9E3', '#C07F6E', { on: 4, now: ['4@way'], wait: '@missing' }) + w.txt(X + 135, 606, 'each quote is there', { on: 3, wait: '@there' }, { a: 'middle', c: 'k' }) + w.txt(X + 425, 606, 'one is missing', { on: 4, wait: '@missing' }, { a: 'middle', c: 'k' });
    s += w.term(R, 108, RW, 232, 'Terminal of Victor', { on: 5, now: ['5@tests'], wait: '@tests' }) + w.typ('ty11', R + 12, 188, RW - 24, '$ python try_verify.py', { on: 5, wait: '@tests' }, L(5, '@tests', 500), 46) + w.cmd(R + 12, 226, RW - 24, 'real quote      -&gt; verified', { on: 6, now: ['6@real'], wait: '@real' }) + w.cmd(R + 12, 264, RW - 24, 'invented quote  -&gt; blocked', { on: 6, now: ['6@invented'], wait: '@invented' }) + w.cmd(R + 12, 302, RW - 24, '<tspan fill="#FFA39A">reworded quote  -&gt; blocked</tspan>', { on: 7, now: ['7@blocked'], wait: '@third' }, 1);
    s += w.paper(R, 372, RW, 198, 'Same meaning, other words', '#5B7195', { on: 7, now: ['7@words'], wait: '@other' }) + w.txt(R + 24, 470, 'A late fee of $30 applies …', { on: 7, wait: '@other' }) + w.ok(R + RW - 34, 462, { on: 7, wait: '@other' }) + w.txt(R + 24, 524, 'A $30 late fee applies when …', { on: 7, wait: '@meaning' }) + w.no(R + RW - 34, 516, { on: 7, wait: '@blocked' });
    s += w.ltag('Short, exact quotes', R, 610, { on: 8, now: ['8@exact'], wait: '@short' });
    return k.typed({ s: s }, 8);
  };

  // step 12: the lookup, and the setting that does not help
  S[12] = function () {
    var s = '', PX = 88;
    s += w.phone(PX, 106, 250, { on: 0 }, { name: 'Support bot' }) + w.chat(PX, 106, 250, [{ me: 1, t: 'How much do I owe?', o: { on: 1, now: ['1@owe'], wait: '@how' } }, { t: 'You owe $84.20.', o: { on: 4, now: ['4@sentence'], wait: '@sentence' } }]);
    s += part(k.cross(414, 134) + text(440, 142, 'In no help page', { s: bold + ';fill:' + BAD }), KP({ on: 2, wait: '@help' })) + w.txt(700, 142, 'Different for each customer', { on: 2, wait: '@different' });
    s += k.llm(464, 271, .9, 'm12', { on: 3, now: ['3@model', '4@model'], wait: 0 }) + w.ar('M540,250 H640', [652, 250], { on: 3, wait: '@ask' }) + w.ar('M652,292 H552', [540, 292], { on: 4, wait: '@amount' }, GREEN, { a: 180 }) + w.block(666, 236, 236, 74, 'get_balance', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@tool', '3@function'], wait: '@tool' }, 'code') + w.ar('M912,258 H960', [972, 258], { on: 4, wait: '@reads' }) + w.ar('M972,290 H924', [912, 290], { on: 4, wait: '@amount' }, GREEN, { a: 180 }) + w.block(984, 236, 200, 74, 'Database', '#F6E9E3', '#A06353', { on: 4, now: ['4@database'], wait: '@reads' }, 'database');
    s += w.tag('A tool: a function in your code', 784, 352, { on: 3, now: ['3@tool'], wait: '@function' }) + w.note(1184, 360, 'Example amount', { on: 4, wait: '@amount' }, 'end');
    s += w.paper(400, 408, 784, 200, 'The setting: temperature 0', '#C07F6E', { on: 5, now: ['5@temperature'], wait: '@setting' }) + w.txt(426, 506, 'Less random words', { on: 5, wait: '@less' });
    [0, 1, 2, 3].forEach(function (i) { s += w.block(426 + i * 136, 532, 122, 52, '$29', '#F6E9E3', '#C07F6E', { on: 6, now: [], wait: L(6, '@same') + i * 220 }); });
    s += w.no(996, 558, { on: 6, wait: '@wrong' }) + w.txt(1022, 566, 'Still wrong', { on: 6, wait: '@wrong' }, { s: bold + ';fill:' + BAD });
    return { s: s, dy: 2 };
  };

  // step 13: three boxes of glass for the replies, and the two models of the quiz
  S[13] = function () {
    var s = '', G = [250, 640, 1030], N = [['Correct', 4, '@correct'], ['No answer', 5, '@no'], ['Wrong', 6, '@wrong']], Y = 262, I = [], on = function (i, x) { return k.studio.on({ x: G[i], y: Y, rx: -13, ry: -8 }, { x: x, y: 2, z: -14 }); };
    G.forEach(function (x, i) { I.push({ k: 'g' + i, glass: 1, w: 324, h: 104, d: 60, p: { x: x, y: Y }, b: 3, at: L(3, '@reply') + i * 200, way: 'side', dx: 80 }); s += w.txt(x - 158, 176, N[i][0], { on: 3, now: [N[i][1] + N[i][2]], wait: L(3, '@reply') + 300 + i * 200 }, { s: bold + (i === 2 ? ';fill:' + BAD : '') }); });
    s += w.who('Victor', 1060, 320, 1.7, { on: 0, off: '3@reply', now: ['1@victor'] });
    // the questions of the test, before the replies go into the boxes
    [['Fee?', 170], ['Sunday?', 310], ['Waive it?', 456], ['Euros?', 780]].forEach(function (q, j) { I.push({ k: 'q' + j, t: q[0], w: 126, h: 72, c: 'white', fs: 24, d: 36, p: { x: q[1], y: 452, rx: -13, ry: -8 }, b: 2, at: L(2, j < 3 ? '@questions' : '@not') + (j < 3 ? j * 220 : 0), way: 'drop', up: 50, off: [4, L(4, '@correct'), q[1], 452] }); });
    s += w.txt(313, 534, 'A source has the answer', { on: 2, off: 4, wait: '@answer' }, { a: 'middle' }) + w.txt(780, 534, 'No source', { on: 2, off: 4, wait: '@not' }, { a: 'middle' });
    [['e0', 'Fee?', 0, -104, 'mint'], ['e1', 'Sunday?', 0, 0, 'mint'], ['e2', 'Euros?', 0, 104, 'mint']].forEach(function (q, j) { I.push({ k: q[0], t: q[1], w: 98, h: 72, c: q[4], fs: 22, d: 36, p: on(q[2], q[3]), b: 4, at: L(4, j < 2 ? '@right' : '@honest') + (j < 2 ? j * 260 : 0), way: 'drop', up: 24 }); });
    I.push({ k: 'n', t: 'Waive it?', w: 118, h: 72, c: 'slate', fs: 22, d: 36, p: on(1, -90), b: 5, at: L(5, '@gave'), way: 'drop', up: 24 }, { k: 'x', t: '$29', w: 118, h: 72, c: 'clay', fs: 26, d: 36, p: on(2, -90), b: 6, at: L(6, '@wrong'), way: 'drop', up: 24, hop: [[7, L(7, '@alone')]], off: [9, L(9, '@no'), G[2] - 90, Y] });
    s += w.txt(X, 134, 'A small test: some questions with a source, and some without', { on: 0, now: ['2@test'] }, {}) + w.txt(G[0] - 158, 354, 'right, or an honest “no”', { on: 4, wait: '@honest' }, { c: 'k' }) + w.txt(G[1] - 158, 354, 'a source had the fact', { on: 5, wait: '@source' }, { c: 'k' }) + w.txt(G[2] - 158, 354, 'this costs money', { on: 6, wait: '@costs' }, { c: 'k' });
    s += w.txt(X, 418, 'One quiz, two models', { on: 7, wait: '@compared' }, B) + w.note(1184, 418, 'Source: OpenAI, 2025', { on: 7, wait: '@open' }, 'end');
    [['Model A', [22, 52, 26], '@one'], ['Model B', [24, 1, 75], '@other']].forEach(function (r, i) { var y = 448 + i * 66, x = 210, U = 9.7; s += w.txt(X, y + 30, r[0], { on: 7, wait: '@two' }); r[1].forEach(function (v, j) { var W = v * U, o = j ? { on: 8, now: j === 2 ? ['8' + r[2]] : [], wait: j === 1 ? L(8, i ? '@almost' : '@one') : r[2] } : { on: 7, now: ['7@share'], wait: '@right' }; s += part('<rect class="hl" x="' + (x - 4) + '" y="' + (y - 4) + '" width="' + (W + 4) + '" height="52" rx="9"/><rect x="' + x + '" y="' + y + '" width="' + (W - 4) + '" height="44" rx="7" fill="' + ['#7FA487', '#C3CBD9', '#C07F6E'][j] + '"/>' + (v > 9 ? text(x + W / 2 - 2, y + 30, ['Right ', 'I do not know ', 'Wrong '][j] + v + '%', { a: 'middle', s: bold + (j === 1 ? '' : ';fill:#fff') }) : ''), KP(o)); x += W; }); });
    s += w.ltag('Wrong: 0. Merge, and close the issue', X, 616, { on: 9, now: ['9@closes'], wait: '@shows' });
    var D = k.blocks('t13', I, { on: 0 }, [2600, '50% 35%']); return { s: s + D.s, go: D.all(9) };
  };

  // step 14: how much check
  S[14] = function () {
    return { s: h.ask3([['Is a wrong answer cheap?', 'Ideas for a title', 'Yes', 'Read it yourself', 'Add nothing', 2, 2, '@cheap', '@read', '@nothing'],
      ['Does a customer act on it?', 'A fee, a rule', 'Yes', 'Sources and a way out', 'And the check of the quotes', 3, 4, '@act', '@sources', '@check', 'Also'],
      ['Is it an exact value?', 'An amount, a date, an order number', 'Yes', 'Take it from your system', 'Never from the model', 5, 6, '@exact', '@take', '@never', 'Also']], '@three', { y: [118, 272, 426] }) + w.ltag('Code from an assistant: open the file, run the test', 146, 580, { on: 7, now: ['7@open', '7@run'], wait: '@assistant' }), dy: 2 };
  };

  S[15] = function () {
    return { s: h.dos([['Give each source an id', 'Find the text behind an answer', 2, '@give', '@find'], ['Allow “I do not know”', 'Give the exact words for it', 3, '@allow', '@say'], ['Check each quote in code', 'Before a person reads the answer', 4, '@check', '@before'], ['Run the test again', 'After each change of prompt or model', 5, '@run', '@after']],
      [['Trust a sure sound', 'A guess sounds the same', 6, '@trust', '@sounds'], ['Hope that one line is enough', '“Do not invent facts”', 7, '@hope', '@such'], ['Only ask the model if it is true', 'It can guess again', 8, '@only', '@guess'], ['Count only the right answers', 'The wrong ones cost money', 9, '@count', '@wrong']]), dy: 4 };
  };

  // step 16: the whole picture
  S[16] = function () {
    var over = function (n, q) { return '<span style="display:inline-flex;flex-direction:column;align-items:center;gap:3px"><svg width="26" height="26" viewBox="-12 -12 24 24" style="overflow:visible">' + k.known(n, 0, 0, 24) + '</svg>' + q + '</span>'; }, s = '', Y = 214, G = { x: 296, y: Y, rx: -13, ry: -8 }, on = function (x) { return k.studio.on(G, { x: x, y: 2, z: -14 }); };
    s += w.txt(X, 134, 'The prompt', { on: 0 }, B) + w.ar('M506,' + Y + ' H556', [568, Y], { on: 3, wait: 0 }) + k.llm(638, Y, .86, 'm16', { on: 0, now: ['3@model'] }) + w.ar('M708,' + Y + ' H756', [768, Y], { on: 3, wait: '@answers' }) + w.block(780, Y - 37, 166, 74, 'The check', '#DCE5F4', '#8DA3C4', { on: 0, now: ['4@code', '4@looks'] }, 'code');
    s += w.ar('M956,196 C990,196 970,160 996,160', [1008, 160], { on: 4, wait: '@answer' }, GREEN) + w.block(1020, 128, 164, 64, 'Answer', '#E3EFE3', '#7FA487', { on: 4, now: ['4@answer'], wait: '@answer' }, 'answer') + w.ar('M956,232 C990,232 970,272 996,272', [1008, 272], { on: 4, wait: '@way' }) + w.block(1020, 240, 164, 64, 'Way out', '#F6E9E3', '#C07F6E', { on: 4, now: ['4@way'], wait: '@way' });
    s += w.ltag('Not all wrong answers, but many of them', X, 356, { on: 5, now: ['5@stop'], wait: '@many' });
    s += w.paper(X, 420, 1088, 196, 'Your turn, with a bot of your own', NAVY, { on: 6, wait: 0 });
    [['Ask for a missing fact', 'One that you never gave', 6, '@ask', '@never'], ['Add one source', 'And the way out', 7, '@add', '@way'], ['Ask again', 'The same question', 7, '@ask', '@same']].forEach(function (q, i) { var x = 124 + i * 362; s += h.num(x + 14, 526, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, 534, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, 572, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    var D = k.blocks('w16', [{ k: 'g', glass: 1, w: 384, h: 102, d: 60, p: G, b: 1, at: L(1, '@whole'), way: 'side', dx: 100 }, { k: 's', t: over('document', 'Sources'), w: 114, h: 70, c: 'sand', p: on(-122), b: 2, at: L(2, '@sources'), hop: [[3, L(3, '@copies')]] }, { k: 'r', t: over('prompt', 'Rules'), w: 92, h: 70, c: 'violet', p: on(-14), b: 2, at: L(2, '@rules') }, { k: 'q', t: over('question', 'Question'), w: 124, h: 70, c: 'sky', p: on(100), b: 2, at: L(2, '@question'), hop: [[3, L(3, '@answers')]] }], { on: 0 }, [2600, '45% 30%']);
    return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();
