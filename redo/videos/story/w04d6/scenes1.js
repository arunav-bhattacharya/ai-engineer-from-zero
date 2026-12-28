/* Steps 2 to 8: the issue, the airline, the newspaper, the people and the app, the next word, the source under the answer. */
(function () {
  var k = KIT, S = k.S, t = k.w3, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = w.KP, X = 96;
  var L = function (b, q, d) { return Math.max(0, k.when(b, q, 0) + (d || 0)); };

  // step 2: the issue, and the prompt with no fee in it
  S[2] = function () {
    var s = '', PX = 88, IX = 356, W = 420, DX = 804, DW = 384;
    s += w.phone(PX, 106, 238, { on: 0, now: ['1@bot'] }, { name: 'Support bot' }) + w.chat(PX, 106, 238, [{ me: 1, t: 'What is your late fee?', o: { on: 1, wait: '@support' } }, { t: 'Our late fee is $29.', o: { on: 1, now: ['2@fee'], wait: '@bills' } }]);
    s += w.who('Victor', 996, 470, 2.4, { on: 0, off: '3@opens', now: ['1@victor'] });
    s += w.issue(IX, 106, W, 226, 'Bot names a wrong fee', 64, { on: 2, now: ['2@issue'], wait: '@wrong' }, { by: 'this morning', repo: 'bill-app / support' }) + w.comment(IX + 16, 236, W - 32, 'support', [['We have no fee of', '$29', { on: 2, now: ['2@fee'], wait: '@issue' }, '#8E4636']], { on: 2, wait: '@issue' });
    s += w.ide(IX, 356, W + 412, 190, 'bot.py', { on: 3, now: ['3@prompt'], wait: '@opens' }, 'Python') + w.src(IX + 12, 438, W + 388, 1, 'PROMPT = ' + C2.s('"You are a friendly support bot. "'), { on: 3, now: ['4@friendly'], wait: '@prompt' }) + w.src(IX + 12, 476, W + 388, 2, '         ' + C2.s('"Answer in one sentence."'), { on: 3, now: ['4@answer'], wait: '@prompt' });
    s += part(k.cross(IX + 14, 590) + text(IX + 40, 598, 'No fee in the prompt', { s: t.bold + ';fill:' + BAD }), KP({ on: 5, wait: '@nothing' })) + w.ltag('It does not say so', IX + 330, 590, { on: 6, now: ['6@tell'], wait: '@not#2' });
    s += w.paper(DX, 106, DW, 226, 'What the model gets', '#5B7195', { on: 4, wait: 0 }) + [['Who you are', '@friendly', 4, 1], ['How to answer', '@answer', 4, 1], ['The late fee', '@fee', 5, 0]].map(function (q, i) { var y = 206 + i * 42, o = { on: q[2], wait: q[1] }; return w.txt(DX + 62, y + 8, q[0], o) + (q[3] ? w.ok(DX + 36, y, o) : w.no(DX + 36, y, o)); }).join('');
    return { s: s, dy: 4 };
  };

  // step 3: the chatbot of the airline
  S[3] = function () {
    var s = '', PX = 88, MX = 400, MW = 784;
    s += w.phone(PX, 106, 250, { on: 0, now: ['2@chatbot'] }, { name: 'Airline chat' }) + w.chat(PX, 106, 250, [{ me: 1, t: 'Do I get the discount after a death in the family?', o: { on: 1, wait: '@airline' } }, { t: 'Book first, and ask for it later.', o: { on: 3, now: ['3@later'], wait: '@book' } }]);
    s += w.paper(MX, 106, MW, 150, 'The real policy', '#7FA487', { on: 4, now: ['4@policy'], wait: '@real' }) + w.no(MX + 38, 212, { on: 4, wait: '@not' }) + w.txt(MX + 66, 220, 'Not after the flight is booked', { on: 4, wait: '@not' }, B);
    s += w.paper(MX, 284, MW, 190, 'The order of the tribunal', '#C07F6E', { on: 5, now: ['5@tribunal'], wait: '@tribunal' }) + w.txt(MX + 26, 386, 'The airline pays', { on: 5, wait: '@airline' }) + w.txt(MX + MW - 28, 386, 'about 650 Canadian dollars', { on: 5, wait: '@six' }, { a: 'end', s: t.bold + ';fill:' + BAD }) + w.txt(MX + 26, 436, 'And also', { on: 5, wait: '@plus' }) + w.txt(MX + MW - 28, 436, 'interest and fees', { on: 5, wait: '@plus' }, { a: 'end' });
    s += w.ltag('The company pays for what its bot says', MX, 530, { on: 6, now: ['6@company'], wait: '@company' }) + w.note(MX, 604, 'A real case of 2024. The chat is shortened, in our words.', { on: 3, wait: '@book' });
    s += w.txt(MX, 150, 'One wrong answer of a bot', { on: 0, off: 4 }, B);
    return { s: s, dy: 4 };
  };

  // step 4: a reporter with an empty desk, then with papers
  S[4] = function () {
    var s = t.news({ on: 0 }), x = 760, W = 424, DK = t.at(t.N, -40, -13, 28), HA = t.at(t.N, 6, -10, 42);
    s += t.thing('BareDesk', -46, -14, { on: 0, now: ['1@reporter', '2@he', '2@desk'] }, { who: t.REP }) + t.thing('Figure', 16, -10, { on: 3, now: ['3@editor'], wait: '@editor' }, Object.assign({ flip: 1, pose: 'type' }, t.EDI), 26, 13) + k.part('<g id="pile4">' + k.draw('PaperPile', DK[0], DK[1], t.N.f, { n: 5 }) + '</g>', t.KP({ on: 3, now: ['3@papers'], wait: '@editor' }));
    s += t.tag('Reporter', 236, 600, { on: 1, now: ['1@reporter'], wait: '@reporter' }) + t.tag('Editor', 366, 600, { on: 3, now: ['3@editor'], wait: '@editor' }) + t.tag('Papers', 480, 600, { on: 3, now: ['3@papers'], wait: '@papers' });
    s += w.card(x, 132, W, ['The new price of the bus?', 'With an empty desk: a guess'], { on: 1, now: ['2@sounds'], wait: '@price' }, t.RED);
    s += w.paper(x, 284, W, 196, 'Two rules of the editor', t.TEAL, { on: 3, now: ['3@rules'], wait: '@rules' }) + w.txt(x + 26, 386, '1. Write only what is in them.', { on: 4, wait: '@write' }) + w.txt(x + 26, 438, '2. Not in them? Write that.', { on: 5, wait: '@if' });
    // the editor holds the papers, and gives them: they go from the hands to the empty desk
    return { s: s, go: { 3: function (mv) { var a = k.when(3, '@papers', -200), f = [HA[0] - DK[0], HA[1] - DK[1]]; k.fly('pile4', mv, [[0, f, 1], [a, f, 1, 'ease-in-out'], [a + 900, [0, 0], 1]]); } } };
  };

  // step 5: the fact checker looks for each quote
  S[5] = function () {
    var s = t.news({ on: 0 }), x = 742, W = 442, A = t.at(t.N, -44, -14, 28.3), C = t.at(t.N, 44, -8, 28.3), PI = t.at(t.N, 76, -8, 28);
    s += t.thing('BareDesk', -46, -14, { on: 0, now: ['2@reporter'] }, { who: t.REP }) + t.thing('BareDesk', 58, -8, { on: 1, now: ['1@checker', '2@she', '3@she'], wait: '@one' }, { who: t.FAC }) + k.part(k.draw('PaperPile', PI[0], PI[1], t.N.f * .8, { n: 5 }), t.KP({ on: 1, now: ['2@papers', '3@finds'], wait: '@one' })) + k.part('<g id="text5">' + k.draw('OneText', C[0], C[1], t.N.f) + '</g>', t.KP({ on: 0, now: ['2@text'] }));
    s += t.tag('Reporter', 236, 600, { on: 0, now: ['2@reporter'] }) + t.tag('Fact checker', 480, 600, { on: 1, now: ['1@checker'], wait: '@checker' });
    s += w.paper(x, 112, W, 180, 'The text of the reporter', '#B98D5E', { on: 2, now: ['2@text'], wait: '@text' }) + w.row(x, 206, W, '“A ticket costs 3 dollars.”', '', { on: 2, now: ['2@quotes', '3@quote'], wait: '@quotes' }) + w.row(x, 256, W, '“Children pay nothing.”', '', { on: 2, now: ['2@quotes', '4@quote'], wait: '@quotes' });
    s += w.paper(x, 322, W, 180, 'The papers', t.TEAL, { on: 2, now: ['2@papers'], wait: '@looks' }) + w.row(x, 416, W, 'A ticket costs 3 dollars.', '', { on: 2, now: ['3@finds'], wait: '@papers' }) + w.row(x, 466, W, 'It starts in May.', '', { on: 2, wait: '@papers' });
    s += w.ok(x + W - 34, 198, { on: 3, wait: '@first' }) + w.no(x + W - 34, 248, { on: 4, wait: '@not' });
    s += t.tag('Not printed', x + 74, 546, { on: 4, now: ['4@print'], wait: '@print' }) + w.note(x, 602, 'Example text', { on: 2, wait: '@quotes' });
    // the text of the reporter goes from his desk to hers
    function text5(b) { return function (mv) { var f = [A[0] - C[0], A[1] - C[1]], a = b === 2 ? k.when(2, '@gives', 0) : 0; if (b < 2) k.fly('text5', false, [[0, f, 1]]); else if (b > 2) k.fly('text5', false, [[0, [0, 0], 1]]); else k.fly('text5', mv, [[0, f, 1], [a, f, 1, 'ease-in-out'], [a + 900, [0, 0], 1]]); }; }
    return { s: s, go: { 0: text5(0), 1: text5(1), 2: text5(2), 3: text5(3), 4: text5(4) } };
  };

  // step 6: people at the left, the app at the right
  S[6] = function () {
    var s = w.txt(230, 140, 'At the newspaper', { on: 0 }, B) + w.txt(746, 140, 'In your app', { on: 1, wait: '@app' }, B);
    [['Reporter', 'The model', 2, '@reporter', '@model', 'llm', k.ink.portrait(160, 242, .88, 'Daniel', 1, {})], ['Papers of the bus company', 'Your sources', 3, '@papers', '@sources', 'document', draw('PaperPile', 160, 322, 1.3, { n: 5 })], ['Words of the editor', 'The rules in your prompt', 4, '@editor', '@rules', 'prompt', k.ink.portrait(160, 438, .88, 'Mia', 1, {})], ['Fact checker', 'Your code', 5, '@checker', '@code', 'code', k.ink.portrait(160, 536, .88, 'Zoe', 1, {})]].forEach(function (q, i) {
      var y = 204 + i * 98;
      s += part(q[6], KP({ on: 0 })) + part('<rect class="hl" x="216" y="' + (y - 28) + '" width="330" height="56" rx="10"/>' + text(230, y + 8, q[0]), KP({ on: 0, now: [q[2] + q[3]] })) + w.ar('M566,' + y + ' H668', [680, y], { on: q[2], wait: q[4] });
      s += part('<rect class="hl" x="690" y="' + (y - 36) + '" width="440" height="72" rx="13"/><rect class="sheet" x="696" y="' + (y - 30) + '" width="428" height="60" rx="11"/>' + k.icon(q[5], 728, y, 1.1) + text(760, y + 8, q[1], B), KP({ on: q[2], now: [q[2] + q[4]], wait: q[4] }));
    });
    s += w.ltag('He knows when he invents', 216, 596, { on: 6, now: ['6@knows'], wait: '@knows' }) + w.ltag('It often does not know', 696, 596, { on: 6, now: ['6@model'], wait: '@model' });
    return { s: s };
  };

  // step 7: the next word, and the exam
  S[7] = function () {
    var s = '', WY = 176, CY = 318, words = [['The', 92], ['late', 98], ['fee', 88], ['is', 72]], x = 96, I = [], a = L(2, '@writes');
    words.forEach(function (q, i) { I.push({ k: 'w' + i, t: q[0], w: q[1], h: 66, c: 'white', fs: 28, d: 44, p: { x: x + q[1] / 2, y: WY }, b: 2, at: a + i * 330, way: 'drop', up: 12 }); x += q[1] + 14; });
    var SX = x + 66, C = [['$25', 0], ['$30', 1], ['$29', 2], ['$35', 3]];
    s += w.txt(X, 122, 'The sentence until now', { on: 0 }, B) + part('<rect x="' + (SX - 60) + '" y="' + (WY - 34) + '" width="120" height="68" rx="14" fill="#fff" stroke="#8DA3C4" stroke-width="2.4" stroke-dasharray="8 7"/>' + text(SX, WY + 9, '?', { a: 'middle', s: 'font-size:30px;font-weight:700;fill:#66728C' }), KP({ on: 1, off: '4@comes', wait: '@why' }));
    s += w.txt(X, 262, 'Words that are likely here', { on: 3, wait: '@price' }, B) + w.note(1184, 326, 'Example words', { on: 3, wait: '@price' }, 'end') + w.txt(700, 262, 'Not likely', { on: 3, wait: '@likely' }, { s: t.bold });
    C.forEach(function (q, i) { I.push({ k: 'c' + i, t: q[0], w: 116, h: 66, c: 'sky', fs: 28, d: 44, p: { x: 154 + i * 134, y: CY }, b: 3, at: L(3, '@price') + i * 160, way: 'drop', up: 12, hop: [[4, L(4, '@price') + i * 90]] }); });
    I.push({ k: 'n', t: '“I do not know”', w: 236, h: 66, c: 'slate', fs: 25, d: 44, p: { x: 818, y: CY }, b: 3, at: L(3, '@likely'), way: 'side', dx: 160 }, { k: 'g', t: '$29', w: 116, h: 66, c: 'clay', fs: 28, d: 44, p: { x: SX, y: WY }, b: 4, at: L(4, '@comes'), way: [154 + 2 * 134, CY], hop: [[7, L(7, '@guess#2')]] });
    s += w.ltag('With a source, or without one', SX + 90, WY, { on: 4, now: ['4@without'], wait: '@with' });
    s += part('<path d="M96,386 H1184" stroke="#D5DEEC" stroke-width="1.6"/>', KP({ on: 5, wait: 0 })) + w.txt(X, 432, 'Training makes a guess stronger', { on: 5, now: ['5@training'], wait: '@training' }, B) + w.note(1184, 432, 'Source: OpenAI, 2025', { on: 5, wait: '@open' }, 'end');
    s += w.win(X, 460, 520, 128, 'An exam: an empty answer', 'doc', { on: 6, now: ['6@empty'], wait: '@exam' }) + w.txt(X + 24, 554, 'No point, always', { on: 6, wait: '@no' }) + w.win(664, 460, 520, 128, 'An exam: a guess', 'doc', { on: 6, now: ['6@guess'], wait: '@guess' }) + w.txt(688, 554, 'Sometimes a point', { on: 6, wait: '@can' });
    s += w.ltag('A guess sounds the same as a fact', X, 624, { on: 7, now: ['7@same'], wait: '@sounds' });
    var D = k.blocks('n7', I, { on: 0 }, [2400, '45% 30%']); return { s: s + D.s, go: D.all(7) };
  };

  // step 8: the source goes into the prompt, and the answer stands on it
  S[8] = function () {
    var s = '', W = 640, U = W - 24, y = function (i) { return 190 + i * 40; }, R = 976;
    s += w.ide(X, 108, W, 266, 'prompt.txt', { on: 0, now: ['2@prompt'] }) + w.src(X + 12, y(0), U, 1, '&lt;source id=' + C2.s('"late-fees"') + '&gt;', { on: 2, now: ['2@id'], wait: '@rules' }) + w.src(X + 12, y(1), U, 2, 'A late fee of $30 applies after the due date.', { on: 2, now: ['3@thirty'], wait: '@rules' }) + w.src(X + 12, y(2), U, 3, '&lt;/source&gt;', { on: 2, wait: '@rules' }) + w.src(X + 12, y(3), U, 4, 'Answer only from these sources.', { on: 4, now: ['4@rule', '4@only'], wait: '@rule' }, 'add') + w.note(X, 408, 'Short form of the prompt. The fee is an example.', { on: 2, wait: '@rules' });
    s += w.ltag('No need to guess', X, 470, { on: 1, off: 2, wait: '@away' });
    s += w.ltag('Grounding: a text that you gave', X, 470, { on: 5, now: ['5@grounding'], wait: '@grounding' });
    s += w.card(X, 520, W, ['Many pages?', 'A search finds the right ones first. Lesson: Why RAG'], { on: 7, now: ['7@search'], wait: '@many' });
    s += w.tag('Its source: late-fees', R, 590, { on: 6, now: ['6@source'], wait: '@see' });
    var D = k.blocks('g8', [{ k: 'r', t: 'Rule: only from these', w: 330, h: 74, c: 'violet', fs: 25, d: 80, p: { x: R, y: 512 }, b: 4, at: L(4, '@rule'), way: 'side', dx: 200 }, { k: 's', t: 'late-fees: $30', w: 330, h: 100, c: 'sand', fs: 30, d: 80, p: { x: R, y: 414 }, b: 2, at: L(2, '@rules'), way: 'side', dx: 180, hop: [[3, L(3, '@thirty')], [5, L(5, '@stands')]] }, { k: 'a', t: '$30', w: 330, h: 124, c: 'blue', fs: 62, d: 80, p: { x: R, y: 288 }, b: 5, at: L(5, '@answer'), way: 'drop', up: 120, hop: [[6, L(6, '@thirty')]] }], { on: 0 }, [2000, '70% 45%']);
    s += w.txt(R, 176, 'The answer stands on it', { on: 5, wait: '@stands' }, { a: 'middle', s: t.bold });
    return { s: s + D.s, go: D.all(7) };
  };
})();
