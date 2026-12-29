/* Steps 9 to 15: the loop in the app, the records, the approval, three ends, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, q = C2.s, st = k.studio;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  // step 11: the payment request, round for round
  S[11] = function () {
    var s = '', X0 = 520, DX = 130, Y0 = 196, DY = 50, I = [], F = [['Fields', 'none is missing'], ['Amount', 'in cents'], ['Pay date', 'not too late'], ['Memo', 'with the bill id'], ['Account', 'an id'], ['Approval', 'from a person']], RUN = [[0, 1, 1, 1, 1, 1], [0, 0, 1, 1, 0, 1], [0, 0, 0, 1, 0, 1], [0, 0, 1, 1, 0, 1]];
    s += w.who('Sam', 700, 392, 1.8, { on: 1, off: 4, now: ['1@sam'], wait: '@sam' }, {}, 'Sam');
    s += w.txt(X, 138, 'The payment request of Sam', { on: 1, now: ['1@app'], wait: '@app' }, B) + ['start', '1', '2', '3'].map(function (n, r) { return w.txt(X0 + r * DX, 138, n, { on: 4, now: [], wait: '@run' }, { a: 'middle', s: w.bold }); }).join('');
    F.forEach(function (n, i) { s += w.txt(X, Y0 + 8 + i * DY, n[0], { on: 2, now: i === 2 ? ['5@date'] : [], wait: L(2, '@reads') + i * 100 }, B) + w.txt(X + 130, Y0 + 8 + i * DY, n[1], { on: 3, now: i === 1 ? ['3@cents'] : i === 2 ? ['3@date'] : [], wait: L(3, '@rules') + i * 120 }, { c: 'k' }); });
    RUN.forEach(function (c, r) { c.forEach(function (bad, i) { I.push({ k: 'f' + r + i + 'x', t: '', w: 100, h: 36, c: bad ? 'clay' : 'mint', d: 26, r: 10, p: P(X0 + r * DX, Y0 + i * DY), b: 4, at: L(4, ['@five', '@three', '@two', '@three#2'][r]) + i * 40, way: 'drop', up: 50, hop: i === 2 && r > 1 ? [[5, L(5, r === 2 ? '@gone' : '@back')]] : [] }); }); });
    s += part('<path d="M' + X + ',496 H980" stroke="#D5DEEC" stroke-width="1.6"/>', KP({ on: 4, wait: '@run' })) + w.txt(X, 536, 'Defects', { on: 4, wait: '@run' }, B) + ['5', '3', '2', '3'].map(function (n, r) { return w.txt(X0 + r * DX, 536, n, { on: 4, now: ['4' + ['@five', '@three', '@two', '@three#2'][r]], wait: ['@five', '@three', '@two', '@three#2'][r] }, { a: 'middle', s: w.bold + (r === 3 ? ';fill:' + BAD : '') }); }).join('');
    s += w.tag('Stop', 1100, 280, { on: 5, now: ['5@stops'], wait: '@stops' }) + w.block(1010, 330, 174, 66, 'The bank', '#EEF2FA', '#8DA3C4', { on: 2, now: ['2@bank'], wait: '@bank' });
    s += w.ltag('The last draft does not go to the bank', X, 602, { on: 6, now: ['6@draft'], wait: '@draft' }) + w.note(660, 608, 'A real run of the lab, with only “fix it”', { on: 4, wait: '@run' });
    var D = k.blocks('p9', I, { on: 0 }, [2800, '50% 45%']); return { s: s + D.s, go: D.all(6) };
  };

  // step 12: a record
  S[12] = function () {
    var s = '', W = 660, U = W - 24;
    s += w.ide(X, 108, W, 316, 'one record', { on: 1, now: ['1@records'], wait: '@records' });
    [[q('"id"') + ': ' + q('"R3:pay_date"') + ',', 2, '@name', '2@name'], [q('"location"') + ': ' + q('"pay_date"') + ',', 2, '@field', '2@field'], [q('"evidence"') + ': ' + q('"\'2027-01-03\'"') + ',', 3, '@value', '3@value'], [q('"rule"') + ': ' + q('"R3"') + ',', 4, '@rule', '4@rule'], [q('"fix_hint"') + ': ' + q('"a date on or before 2027-01-01"') + ',', 4, '@hint', '4@hint'], [q('"blocking"') + ': false', 4, L(4, '@hint') + 500, '']].forEach(function (r, i) { s += w.src(X + 12, 192 + i * 40, U, i + 1, r[0], { on: r[1], now: r[3] ? [r[3]] : [], wait: r[2] }); });
    s += w.paper(794, 108, 390, 316, 'Why the first?', BL, { on: 4, now: ['4@bank'], wait: 0 }) + w.txt(820, 212, 'The bill is due on', { on: 4, wait: 200 }) + w.txt(1158, 212, 'January 3', { on: 4, wait: 200 }, { a: 'end', s: w.bold }) + w.txt(820, 272, 'The bank needs', { on: 4, now: ['4@bank'], wait: '@bank' }) + w.txt(1158, 272, '2 days', { on: 4, now: ['4@two'], wait: '@two' }, { a: 'end', s: w.bold }) + w.txt(820, 332, 'So pay until', { on: 4, wait: '@days' }) + w.txt(1158, 332, 'January 1', { on: 4, now: ['4@first'], wait: '@days' }, { a: 'end', s: w.bold });
    s += w.ltag('Before: a guess', 916, 470, { on: 5, now: ['5@guess'], wait: '@guess' }) + w.txt(X, 532, 'Defects', { on: 6, wait: 0 }, B) + w.ar('M322,524 H388', [400, 524], { on: 6, wait: '@one' }) + w.txt(540, 532, 'after one or two repairs', { on: 6, now: ['6@repairs'], wait: '@repairs' }, B) + w.note(X, 614, 'Six real runs of the lab: three needed one repair, and three needed two', { on: 6, wait: '@one' });
    var D = k.blocks('q10', [{ k: 'a', t: '5', w: 86, h: 80, c: 'blue', fs: 40, d: 46, r: 16, p: P(262, 518), b: 6, at: L(6, '@five'), way: 'drop', up: 70 }, { k: 'b', t: '1', w: 86, h: 80, c: 'mint', fs: 40, d: 46, r: 16, p: P(466, 518), b: 6, at: L(6, '@one#2'), way: 'drop', up: 70 }], { on: 0 }, [2400, '40% 70%']);
    return { s: s + D.s, go: D.all(6) };
  };

  // step 13: the approval
  S[13] = function () {
    var s = '', PX = 914, PW = 270, Y = 190;
    ['Amount', 'Pay date', 'Memo', 'Account'].forEach(function (n, i) { s += w.block(X + i * 196, 112, 178, 60, n, '#E3EFE3', '#7FA487', { on: 0, now: [] }); });
    s += w.ar('M330,268 H400', [412, 268], { on: 2, wait: '@stops' }) + w.txt(432, 276, 'the loop stops, and asks Sam', { on: 2, now: ['2@stops', '2@asks'], wait: '@stops' }, B);
    s += w.phone(PX, 108, PW, { on: 0 }, { name: 'Bill app' }) + w.chat(PX, 108, PW, [{ t: 'Metro Water: $41.75, on January 1. Do you approve?', o: { on: 2, now: ['2@asks'], wait: '@asks' } }, { me: 1, t: 'Yes', o: { on: 4, now: ['4@yes'], wait: '@yes' } }]);
    s += w.ide(X, 350, 780, 124, 'the draft of a model', { on: 3, now: ['3@name'], wait: '@runs' }) + w.src(X + 12, 436, 756, 1, q('"approved_by"') + ': ' + q('"customer"'), { on: 3, now: ['3@customer'], wait: '@wrote' }, 'del') + w.txt(X + 470, 444, 'Nobody said yes', { on: 3, wait: '@customer' }, { s: w.bold + ';fill:#F2B8A8' });
    s += w.ltag('Only a yes that is on record counts', X, 520, { on: 4, now: ['4@accepts', '4@record'], wait: '@accepts' });
    ['An approval', 'A key', 'A fact'].forEach(function (n, i) { s += w.card(X + i * 266, 562, 248, [n], { on: 5, now: i ? ['5' + ['', '@key', '@fact'][i]] : [], wait: ['@same', '@key', '@fact'][i] }, PL); });
    var D = k.blocks('a11', [{ k: 'a', t: 'Approval', w: 224, h: 84, c: 'clay', fs: 31, d: 50, p: P(214, 262), b: 0, off: [4, L(4, '@yes'), 214, 262], hop: [[1, L(1, '@approval')]] }, { k: 'b', t: 'Approval', w: 224, h: 84, c: 'mint', fs: 31, d: 50, p: P(214, 262), b: 4, at: L(4, '@yes', 200), way: 'drop', up: 40 }], { on: 0 }, [2400, '30% 45%']);
    return { s: s + D.s, go: D.all(5) };
  };

  // step 14: three ends
  S[14] = function () {
    var s = '', Y = 210;
    [['No defect is open', 'The draft goes out', 236, 2, '@no', '@goes'], ['Only a person can go on', 'Ask, and continue later', 640, 3, '@person', '@ask'], ['Stuck, or no rounds left', 'The draft stays here', 1044, 4, '@stuck', '@left']].forEach(function (r, i) { s += w.txt(r[2], 324, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }, { a: 'middle' }) + w.txt(r[2], 366, r[1], { on: i === 2 ? 5 : r[3], now: i === 2 ? ['5@out'] : [r[3] + r[5]], wait: i === 2 ? '@not' : r[5] }, { a: 'middle', s: w.bold }); });
    s += part([236, 640, 1044].map(function (x) { return '<rect x="' + (x - 140) + '" y="160" width="280" height="104" rx="18" fill="#FBFCFE" stroke="#AEBBD2" stroke-width="2" stroke-dasharray="8 8"/>'; }).join(''), KP({ on: 0 }));
    s += w.card(X, 498, 530, ['In many tools: only a limit for the rounds'], { on: 6, now: ['6@tools'], wait: '@tools' }, BL) + w.card(654, 498, 530, ['In your code: the other ends'], { on: 6, now: ['6@code'], wait: '@write' }, TE);
    s += w.ltag('It still has defects', 934, 424, { on: 5, now: ['5@defects'], wait: '@defects' });
    var D = k.blocks('e12', [{ k: 'a', t: 'Accepted', w: 296, h: 112, c: 'mint', fs: 36, d: 72, p: P(236, Y), b: 2, at: L(2, '@accepted'), way: 'drop', up: 100 }, { k: 'b', t: 'Blocked', w: 296, h: 112, c: 'sand', fs: 36, d: 72, p: P(640, Y), b: 3, at: L(3, '@blocked'), way: 'drop', up: 100 }, { k: 'x', t: 'Exhausted', w: 296, h: 112, c: 'clay', fs: 36, d: 72, p: P(1044, Y), b: 4, at: L(4, '@exhausted'), way: 'drop', up: 100 }], { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, go: D.all(6) };
  };

  S[15] = function () {
    return { s: h.ask3([['Can code check the result?', 'Tests, a schema, a rule', 'No', 'No loop', 'A person looks', 2, 2, '@tests', '@build', '@person', 'Yes'],
      ['Do you know which rule fails?', 'The name of the red test', 'Yes', 'Send the list', 'And allow a few rounds', 3, 3, '@rule', '@send', '@rounds', 'Then'],
      ['Is one back, or is it flat?', 'Four, four, four', 'Yes', 'Stop and change something', 'The rule, a new start, a person', 4, 5, '@flat', '@add', '@start']], '@three', { y: [118, 272, 426] }) + w.ltag('After two times “fix it”: stop, and read the error', 146, 580, { on: 6, now: ['6@stop'], wait: '@two' }), dy: 2 };
  };

  S[16] = function () {
    return { s: h.dos([['Count in code', 'After each round', 2, '@count', '@after'], ['Give each defect a name', 'It stays the same', 3, '@give', '@stays'], ['Write the rule too', 'Not only the error', 4, '@write', '@error'], ['Test your hints', 'A wrong hint misleads the model', 5, '@test', '@wrong']],
      [['Write only “fix it”', 'It names no rule', 6, '@write', '@fix'], ['Let the model grade itself', 'It often says yes', 7, '@ask', '@grade'], ['Use the last draft', 'A stuck loop did not end well', 8, '@use', '@stuck'], ['Let a model fill in a yes', 'Or a key', 9, '@let', '@key']]), dy: 4 };
  };

  // step 17: the whole loop
  S[17] = function () {
    var s = '', Y = 186, XS = [200, 474, 748], N = ['Draft', 'Check', 'List'], C = ['violet', 'mint', 'sky'];
    s += w.ar('M318,' + Y + ' H350', [362, Y], { on: 2, wait: '@checks' }) + w.ar('M592,' + Y + ' H624', [636, Y], { on: 3, wait: '@name' }) + w.ar('M748,244 V296 H200 V256', [200, 244], { on: 3, wait: '@back' }, NAVY, { a: -90 }) + w.txt(474, 330, 'repair', { on: 3, now: ['3@back'], wait: '@back' }, { a: 'middle', c: 'k' });
    s += w.txt(930, 168, 'It came back?', { on: 4, now: ['4@back'], wait: '@back' }) + w.txt(930, 206, 'The number is flat?', { on: 4, now: ['4@flat'], wait: '@flat' }) + w.tag('Stop', 1000, 262, { on: 4, now: ['4@stop'], wait: '@stop' });
    s += w.card(X, 356, 700, ['The fee rules go into the file of the assistant'], { on: 5, now: ['5@rules', '5@file'], wait: '@rules' }, OL);
    s += w.paper(X, 438, 1088, 184, 'Your turn', NAVY, { on: 6, now: [], wait: 0 });
    [['Take a red test', 'In a small function', 6, '@take', '@small'], ['Write only “fix it”', 'Count after each round', 6, '@write', '@fix'], ['Send the list', 'And count again', 7, '@list', '@list']].forEach(function (r, i) { var x = 124 + i * 362; s += h.num(x + 14, 538, i + 1, { on: r[2], wait: r[3] }) + w.txt(x + 44, 546, r[0], { on: r[2], wait: r[3] }, B) + w.txt(x + 44, 584, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    var D = k.blocks('w15', XS.map(function (x, i) { return { k: 'b' + i, t: N[i], w: 216, h: 98, c: C[i], fs: 33, d: 60, p: P(x, Y), b: 0, hop: [[i < 2 ? 2 : 3, L(i < 2 ? 2 : 3, ['@draft', '@checks', '@list'][i])]] }; }), { on: 0 }, [2600, '40% 35%']);
    return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();
