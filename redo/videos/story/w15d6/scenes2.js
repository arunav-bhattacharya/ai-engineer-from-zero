/* Steps 12 to 19: the pass, the bill that changes, the yes of the customer, the runs that stopped, the limits, when, dos and don'ts, the whole path. */
(function () {
  var k = KIT, S = k.S, t = k.h7, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, q = C2.s, MIA = t.MIA;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  // step 12: the pass
  S[12] = function () {
    var s = '', Y = [208, 296, 384, 472], N = ['Report', 'Payment', 'Bill', 'Accounts'], I = N.map(function (n, i) { return { k: 'n' + i, t: n, w: 200, h: 66, c: 'sky', fs: 27, d: 44, r: 14, p: P(210, Y[i]), b: i ? 4 : 1, at: L(i ? 4 : 1, ['@letter', '@payment', '@bill', '@accounts'][i]), way: 'drop', up: 60 }; });
    s += w.paper(560, 116, 624, 456, 'The pass', OL, { on: 2, now: ['2@pass', '3@pass'], wait: '@pass' }) + part(k.known('certificate', 1152, 145, 38), KP({ on: 2, wait: '@pass' })) + w.txt(210, 146, 'After the check', { on: 1, wait: '@live' }, { a: 'middle', c: 'k' });
    ['347766e273d1', '9ad411ab32fc', 'de4c4b7d9fd4', '7df7156509af'].forEach(function (c, i) { var b = i ? 4 : 3, wt = ['@hash', '@payment', '@bill', '@accounts'][i]; s += w.ar('M336,' + Y[i] + ' H536', [548, Y[i]], { on: b, wait: wt }) + w.txt(586, Y[i] + 8, N[i], { on: b, now: [b + wt], wait: L(b, wt) + 250 }, B) + w.txt(760, Y[i] + 8, 'hash: ' + c, { on: b, now: i ? [] : ['3@code'], wait: L(b, wt) + 250 }); });
    s += w.txt(586, 548, 'Rules', { on: 5, now: ['5@version'], wait: '@version' }, B) + w.txt(760, 548, 'longcase-rules-v1', { on: 5, now: ['5@rules'], wait: '@version' });
    s += w.ltag('Did one thing change? Then a new check', 560, 610, { on: 5, now: ['5@new'], wait: '@new' });
    s += w.ltag('One hour later: still good?', 380, 210, { on: 1, off: 2, now: ['1@later'], wait: '@still' });
    var D = k.blocks('p10', I, { on: 0 }, [2600, '25% 45%']); return { s: s + D.s, go: D.all(5) };
  };

  // step 13: the pass is stale
  S[13] = function () {
    var s = '';
    s += w.paper(X, 112, 460, 184, 'The bill', BL, { on: 0, now: ['1@bill'] }) + w.txt(X + 26, 212, 'Due', { on: 0 }) + w.txt(X + 86, 212, '(it was January 8)', { on: 1, wait: '@due' }, { c: 'k' }) + w.txt(X + 434, 212, 'January 8', { on: 0, off: '1@due' }, { a: 'end', s: w.bold }) + w.txt(X + 434, 212, 'January 31', { on: 1, now: ['1@january'], wait: '@due' }, { a: 'end', s: w.bold }) + w.txt(X + 26, 272, 'The pay date is January 12', { on: 1, now: ['2@late'], wait: '@end' }, { c: 'k' });
    s += w.paper(724, 112, 460, 184, 'The letter', RE, { on: 2, now: ['2@letter'], wait: 0 }) + w.txt(750, 212, 'Late fee', { on: 2, wait: '@fee' }) + w.txt(1158, 212, '$30', { on: 2, now: ['2@thirty'], wait: '@thirty' }, { a: 'end', s: w.bold }) + w.txt(750, 272, 'Not right any more', { on: 2, wait: '@dollars' }, { s: w.bold + ';fill:' + BAD });
    s += w.txt(X, 390, 'In the pass', { on: 3, wait: '@pass' }, B) + w.txt(X, 484, 'At the exit', { on: 3, now: ['3@exit'], wait: '@exit' }, B);
    // the real codes of the case in step 14, and the code of the bill with the new date
    var I = [], CODE = ['347766e273d1', '9ad411ab32fc', 'de4c4b7d9fd4', '7df7156509af']; ['Report', 'Payment', 'Bill', 'Accounts'].forEach(function (n, i) { var x = 390 + i * 206; s += w.txt(x, 336, n, { on: 3, wait: L(3, '@pass') + i * 90 }, { a: 'middle', s: w.bold }); n = CODE[i]; I.push({ k: 'a' + i, t: n, w: 180, h: 58, c: 'white', fs: 22, d: 38, r: 13, p: P(x, 382), b: 3, at: L(3, '@pass') + i * 90, way: 'drop', up: 50 }); var bad = i === 2, sw = bad ? L(4, '@bill') : L(4, '@hash') + i * 90, E = bad ? '79976b8e8e08' : n;      // the codes at the exit come in one colour, and the comparison gives each its own: the same, or different
      I.push({ k: 'b' + i, t: E, w: 180, h: 58, c: 'sky', fs: 22, d: 38, r: 13, p: P(x, 476), b: 3, at: L(3, '@code') + i * 160, way: 'drop', up: 50, off: [4, sw, x, 476] }); I.push({ k: 'c' + i, t: E, w: 180, h: 58, c: bad ? 'clay' : 'mint', fs: 22, d: 38, r: 13, p: P(x, 476), b: 4, at: sw + 120, way: 'drop', up: 40 }); });
    s += w.txt(802, 548, 'different', { on: 4, now: ['4@different'], wait: '@different' }, { a: 'middle', s: w.bold + ';fill:' + BAD }) + w.block(X, 580, 640, 56, 'STALE: input bill changed after the check', '#F4E2DD', RE, { on: 5, now: ['5@stale'], wait: '@stale' }) + w.ltag('The letter stays here', 780, 608, { on: 5, now: ['5@letter'], wait: '@letter' });
    var D = k.blocks('e11', I, { on: 0 }, [2800, '55% 70%']); return { s: s + D.s, go: D.all(5) };
  };

  // step 14: a proposal
  S[14] = function () {
    var s = '', PX = 914, PW = 270;
    s += w.ide(X, 108, 760, 230, 'proposal, case C-02', { on: 1, now: ['1@proposal'], wait: '@proposal' });
    [[q('"action"') + ': ' + q('"new_payment"') + ',', 1, '@proposal', '1@payment'], [q('"total_usd"') + ': 162.1,', 1, '@proposal', ''], [q('"pay_date"') + ': ' + q('"2027-01-12"') + ',', 1, '@proposal', ''], [q('"status"') + ': ' + q('"WAITING_FOR_CUSTOMER"'), 2, '@status', '2@waiting']].forEach(function (r, i) { s += w.src(X + 12, 196 + i * 40, 736, i + 1, r[0], { on: r[1], now: r[3] ? [r[3]] : [], wait: r[2] }); });
    s += w.phone(PX, 108, PW, { on: 0 }, { name: 'Bill app' }) + w.chat(PX, 108, PW, [{ t: 'We propose a new payment: $162.10, on January 12.', o: { on: 1, now: ['1@customer', '4@reads'], wait: '@customer' } }, { me: 1, t: 'Yes, pay it', o: { on: 4, now: ['4@yes'], wait: '@yes' } }]);
    s += w.card(X, 380, 760, ['No function here can move money'], { on: 3, now: ['3@function', '3@money'], wait: '@function' }, TE);
    s += h.duo(X, 474, 366, 'What a pass sees', 'Nothing changed', { on: 5, now: ['5@pass'], wait: '@pass' }, OL) + h.duo(490, 474, 366, 'What it does not see', 'The meaning', { on: 5, now: ['5@meaning'], wait: '@meaning' }, RE) + w.ltag('So a person says the last yes', X, 610, { on: 5, now: ['5@sentence'], wait: '@sentence' });
    return { s: s };
  };

  // step 15: the four runs that stopped
  S[15] = function () {
    var s = '', W = 640;
    s += w.who('Mia', 1050, 268, 1.8, { on: 0, now: ['1@person', '5@mia'] }) + w.txt(X, 134, 'Case C-07 and case C-08, two runs each', { on: 1, wait: '@four' }, B);
    s += w.ide(X, 262, W, 262, 'note for a person', { on: 2, now: ['2@note'], wait: '@note' });
    [[q('"case"') + ': ' + q('"C-07"') + ',', 2, '@note', ''], [q('"status"') + ': ' + q('"FOR_A_PERSON"') + ',', 2, '@note', '2@start'], [q('"why"') + ': ' + q('"stuck: no drop for 2 rounds"') + ',', 2, '@reason', '2@reason'], [q('"open_defects"') + ': 2,', 2, '@reason', ''], [q('"draft_not_accepted"') + ': { ... }', 3, '@draft', '3@accepted']].forEach(function (r, i) { s += w.src(X + 12, 346 + i * 40, W - 24, i + 1, r[0], { on: r[1], now: r[3] ? [r[3]] : [], wait: r[2] }); });
    s += w.ltag('Nobody sends it', 780, 494, { on: 3, now: ['3@nobody'], wait: '@nobody' }) + h.duo(X, 550, 530, 'The same cause', 'No other account for the payment', { on: 4, now: ['4@cause'], wait: '@cause' }, RE) + h.duo(654, 550, 530, 'From the start to a person', 'Until the helper can do it', { on: 5, now: ['5@sends', '5@helper'], wait: '@sends' }, TE);
    var D = k.blocks('s13', [0, 1, 2, 3].map(function (i) { return { k: 'r' + i, t: ['C-07', 'C-07', 'C-08', 'C-08'][i], w: 128, h: 64, c: 'sand', fs: 26, d: 40, r: 13, p: P(170 + i * 156, 200), b: 1, at: L(1, '@four') + i * 180, way: 'drop', up: 60, hop: [[4, L(4, '@same') + i * 100]] }; }), { on: 0 }, [2600, '35% 35%']);
    return { s: s + D.s, go: D.all(5) };
  };

  // step 16: the limits
  S[16] = function () {
    var s = '', W = 700, R = [['The cases', 'invented, English, one kind', 2, '@invented', '@kind'], ['The author', 'one, for cases and rules', 3, '@author', '@both'], ['The time of a person', 'nobody measured it', 4, '@measured', '@time']];
    s += w.pr(X, 108, W, 400, 'New version of the helper', 75, { on: 0, now: [] }) + w.txt(X + 24, 212, '36 of 40 by the rules, 33 after the reading', { on: 0 }, B) + w.txt(X + 24, 276, 'What we did not measure', { on: 1, now: ['1@measure'], wait: '@what' }, B);
    R.forEach(function (r, i) { var y = 340 + i * 60; s += part('<circle cx="' + (X + 32) + '" cy="' + (y - 7) + '" r="5" fill="' + RE + '"/>', KP({ on: r[2], wait: r[3] })) + w.txt(X + 50, y, r[0], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, B) + w.txt(X + W - 24, y, r[1], { on: r[2], now: [r[2] + r[4]], wait: r[3] }, { a: 'end', c: 'k' }); });
    s += w.who('Mia', 1000, 330, 2, { on: 0, now: ['5@team'] });
    s += h.duo(X, 540, 530, 'First', 'A small test with real messages', { on: 5, now: ['5@first', '5@test'], wait: '@first' }, TE) + h.duo(654, 540, 530, 'Not yet', 'All customers at once', { on: 5, now: ['5@customers'], wait: '@not' }, RE);
    return { s: s };
  };

  S[17] = function () {
    return { s: h.ask3([['Does a developer read it first?', 'A code suggestion', 'Yes', 'The tests are enough', 'You see each answer', 2, 2, '@code', '@number', '@enough', 'No'],
      ['Does it go to a customer?', 'A letter, a chat answer', 'Yes', 'Read the output', 'And write down the limits', 3, 3, '@customer', '@read', '@limits', 'Then also'],
      ['Can it move money or data?', 'A payment, a delete', 'Yes', 'Add a pass', 'And a yes from a person', 4, 4, '@money', '@pass', '@person']], '@three'), dy: 2 };
  };

  S[18] = function () {
    return { s: h.dos([['Compare on the same cases', 'The old and the new version', 2, '@same', '@old'], ['Keep some cases back', 'Until the end', 3, '@keep', '@end'], ['Read the output again', 'After each change of a rule', 4, '@read', '@change'], ['Write what is not measured', 'Next to the number', 5, '@write', '@measure']],
      [['Report only the rules', 'Report both numbers', 6, '@report', '@number'], ['Repair with a kept-back case', 'Then it is a work case', 7, '@repair', '@work'], ['Send after a change', 'The data is not the same', 8, '@send', '@data'], ['Leave out the stopped runs', 'A person has this work', 9, '@leave', '@runs']]), dy: 4 };
  };

  // step 19: the path to the release
  S[19] = function () {
    var s = '', Y = 190, XS = [200, 474, 748, 1052], N = ['Compare', 'Read', 'Pass', 'Ship'], C = ['sky', 'violet', 'mint', 'blue'];
    [['M318,', ' H350', 362, 2, '@read'], ['M592,', ' H624', 636, 3, '@pass'], ['M866,', ' H916', 928, 4, '@ship']].forEach(function (a) { s += w.ar(a[0] + Y + a[1], [a[2], Y], { on: a[3], wait: a[4] }); });
    s += w.txt(200, 288, 'old and new', { on: 2, now: ['2@old'], wait: '@old' }, { a: 'middle' }) + w.txt(474, 288, 'each letter', { on: 2, now: ['2@output'], wait: '@output' }, { a: 'middle' }) + w.txt(748, 288, 'and a last yes', { on: 3, now: ['3@yes'], wait: '@person' }, { a: 'middle' }) + w.txt(1052, 288, 'two numbers, limits', { on: 4, now: ['4@numbers', '4@limits'], wait: '@numbers' }, { a: 'middle' });
    s += w.paper(X, 372, 1088, 200, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['Take ten answers', 'That passed the tests', 5, '@ten', '@passed'], ['Read each one', 'And count the wrong ones', 6, '@read', '@count'], ['Write one line', 'What is not measured?', 7, '@write', '@measure']].forEach(function (r, i) { var x = 124 + i * 362; s += h.num(x + 14, 480, i + 1, { on: r[2], wait: r[3] }) + w.txt(x + 44, 488, r[0], { on: r[2], wait: r[3] }, B) + w.txt(x + 44, 528, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    var D = k.blocks('w17', XS.map(function (x, i) { return { k: 'b' + i, t: N[i], w: 216, h: 98, c: C[i], fs: 33, d: 60, p: P(x, Y), b: 0, hop: [[[2, 2, 3, 4][i], L([2, 2, 3, 4][i], ['@run', '@read', '@pass', '@ship'][i])]] }; }), { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();
