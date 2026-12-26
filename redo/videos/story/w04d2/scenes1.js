/* Steps 2 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.fs, v = k.studio, w = k.work, d = k.d3, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, GONE = { x: 0, y: 0, o: 0 };
  // squares for the runs: n of them, m good ones first
  function runs(x, y, n, good, bad, o, z) { var s = '', i; z = z || 22; for (i = 0; i < n; i++) s += '<rect x="' + (x + i % 50 * (z + 2)) + '" y="' + (y + Math.floor(i / 50) * (z + 5)) + '" width="' + z + '" height="' + z + '" rx="3" fill="' + (i < good ? '#7FA487' : bad ? '#E5B9AB' : '#DDE4F0') + '"/>'; return part(s, KP(o)); }

  // step 2: the script needs one form
  S[2] = function () {
    var s = '', F = [['feat', 'Kind'], ['(cards)', 'Part'], [': delete an old card', 'Text']], x = 620;
    s += w.who('Jack', 172, 262, 1.4, { on: 0, now: ['1@jack', '6@jack'] }) + w.win(268, 110, 292, 190, 'Friday: all changes', 'data', { on: 0, now: ['2@list'] });
    s += ['New', 'Repaired', 'Tested'].map(function (q, i) { return w.txt(292, 200 + i * 34, q, { on: 1, wait: '@app' }, { c: 'k' }); }).join('') + part([0, 1, 2].map(function (i) { return '<rect x="410" y="' + (188 + i * 34) + '" width="' + [120, 90, 104][i] + '" height="11" rx="5.5" fill="#DDE4F0"/>'; }).join(''), KP({ on: 2, wait: '@list+300' }));
    s += part('<rect class="hl" x="584" y="104" width="606" height="202" rx="20"/><rect class="sheet" x="590" y="110" width="594" height="190" rx="14"/>' + text(620, 152, 'The form that the script needs', B), KP({ on: 3, now: ['3@form'], wait: '@needs' }));
    F.forEach(function (q, i) { var W = k.tw2(q[0], 24, 650) + 36; s += part('<rect class="hl" x="' + (x - 5) + '" y="177" width="' + (W + 10) + '" height="58" rx="14"/><rect x="' + x + '" y="182" width="' + W + '" height="48" rx="12" fill="' + ['#DCE5F4', '#E9E2F1', '#E3EFE3'][i] + '"/>' + text(x + W / 2, 214, q[0], { a: 'middle', s: w.bold }) + text(x + W / 2, 266, q[1], { a: 'middle', c: 'k' }), KP({ on: 3, now: ['3' + ['@kind', '@part', '@text'][i]], wait: ['@kind', '@part', '@text'][i] })); x += W + 14; });
    s += w.term(96, 330, 464, 236, 'One rule', { on: 4, now: ['4@rule'], wait: 0 }) + ['feat: Add CSV export function…', 'Fix crash in file search when i…', 'rename `get_all` to `list_bills`…', 'Correct the installation command…'].map(function (q, i) { return w.cmd(108, 404 + i * 40, 440, q, { on: 4, now: [], wait: L(4, '@model', 0) + i * 260 }); }).join('') + w.tag('1 of 100 right', 328, 595, { on: 5, now: ['5@one'], wait: '@one' });
    s += w.ide(590, 330, 594, 236, 'the ten rules (shortened)', { on: 6, off: 7, now: ['6@ten'], wait: '@writes' }) + ['5. Use the present tense.', '6. Use lowercase.', '7. Use fewer than ten words.', '8. No period at the end.'].map(function (q, i) { return w.src(602, 404 + i * 40, 570, 0, q, { on: 6, off: 7, wait: L(6, '@ten', 0) + i * 260 }); }).join('') + w.term(590, 330, 594, 236, 'Ten rules', { on: 7, now: [], wait: 0 }) + ['add csv save button', 'fixes search crashes on empty text', 'fix install command in docs', 'perf improvements to reports.py'].map(function (q, i) { return w.cmd(602, 404 + i * 40, 570, q, { on: 7, now: [], wait: 300 + i * 260 }); }).join('') + w.tag('0 of 100 right', 690, 595, { on: 7, now: ['7@not'], wait: '@not' });
    s += w.note(1184, 640, 'Real runs of a small model on our computer', { on: 4, wait: '@model' }, 'end');
    return { s: s };
  };

  // step 3: nobody reads the sheet, and everybody copies the box
  S[3] = function () {
    var s = '', R = t.R, M = t.at(6, -14, 28), M0 = t.at(-42, -14, 28), r = ['Cans at the bottom', 'Bread on top', 'Card at the front', 'Milk upright', '…'];
    s += t.room({ on: 0 }) + part(k.draw('WallSheet', R.x, R.y, R.f), KP({ on: 0 })) + t.who('Jack', -58, 22, { on: 0, off: '3@packs', now: ['1@jack', '3@jack'] }, {}) + t.who('Jack', -58, 22, { on: 3, now: ['3@jack'], wait: '@packs' }, { pose: 'type' }) + t.who('H1', 6, 22, { on: 1, now: ['1@group', '2@helpers', '4@helpers'], wait: '@group' }, {}) + t.who('H2', 56, 22, { on: 1, now: ['1@group', '2@helpers', '4@helpers'], wait: '@group+200' }, { flip: 1 });
    s += t.table({ on: 0 }) + t.food({ on: 0, off: '4@copy' }) + part('<g id="bx33">' + k.halo(M[0], M[1], 44, 22) + k.draw('FoodBox', M[0], M[1], t.R.f * .62, { flat: 1, who: [2, 2], toy: 1 }) + '</g>', { on: 3, now: ['3@packs', '4@box'], wait: '@packs', cls: 'keep' }) + t.onTable(-50, { on: 4, now: ['4@copy'], wait: '@copy' }, { who: [1, 1], toy: 1 }) + t.onTable(46, { on: 4, now: ['4@copy'], wait: '@copy+400' }, { who: [2, 0], toy: 1 });
    s += part(label(0, 616, 'Jack', null, { left: 200 }), { on: 1, now: ['1@jack', '3@jack'], wait: '@jack' }) + part(label(0, 616, 'Helpers', null, { left: 420 }), { on: 1, now: ['2@helpers', '4@helpers'], wait: '@group' });
    s += t.paper(740, 112, 400, 292, 'How to pack: 10 rules', '#C07F6E', { on: 2, off: 3, now: ['2@sheet'], wait: '@sheet' }) + r.map(function (a, i) { return part(text(770, 212 + i * 40, i === 4 ? '…' : (i + 1) + '.', { c: 'k' }) + text(806, 212 + i * 40, i === 4 ? '' : a), KP({ on: 2, off: 3, wait: '@rules' })); }).join('') + part(label(940, 450, 'Nobody reads to the end'), { on: 2, off: 3, now: ['2@nobody'], wait: '@nobody' });
    s += t.box(940, 350, 2.6, { on: 3, now: ['3@box', '4@box'], wait: '@packs' }, { who: [2, 2], toy: 1 }) + part(label(940, 540, 'One finished box'), { on: 3, now: ['3@himself'], wait: '@himself' }) + part(label(940, 598, 'All rules in one look'), { on: 4, now: ['4@see'], wait: '@see' });
    // he packs the box at his place, and puts it in the middle
    return { s: s, go: { 3: function (mv) { var a = [M0[0] - M[0], M0[1] - M[1]], g = L(3, '@puts', 0); k.fly('bx33', mv, [[0, a, 1], [g, a, 1, 'ease-in-out'], [g + 400, [a[0] / 2, a[1] / 2 - 26], 1, 'ease-in-out'], [g + 950, [0, 0], 1]]); } } };
  };

  // step 4: the bear, and the second box
  S[4] = function () {
    var s = '', X = [252, 546, 960], Y = 270;
    s += t.box(X[0], Y, 2, { on: 0, now: ['2@box'] }, { who: [2, 2], toy: 1 }) + t.box(X[1], Y, 2, { on: 1, off: 3, now: ['1@two'], wait: 0 }, { who: [2, 0], toy: 1 });
    s += part(label(X[0], 390, 'A family with children: right'), { on: 2, now: ['2@family'], wait: '@family' }) + part(label(X[1], 390, 'Two adults: wrong'), { on: 1, off: 3, now: ['1@two'], wait: '@two' });
    s += t.fig('Jack', 760, 330, 1.6, { on: 2, off: 3, now: ['2@he'], wait: 0 }) + t.fig('Jack', 700, 330, 1.6, { on: 3, off: 4, now: ['3@he'], wait: 0 }, { pose: 'type', flip: 1 }) + t.fig('H1', 250, 592, 1.4, { on: 4, now: ['4@helpers'], wait: '@helpers' }) + t.fig('H2', 340, 592, 1.4, { on: 4, now: ['4@helpers'], wait: '@helpers' }, { flip: 1 }) + part(label(296, 624, 'Helpers'), { on: 4, now: ['4@helpers'], wait: '@helpers' }) + t.card(840, 210, 320, ['“For a family”', 'Jack did not say it'], { on: 2, off: 3, now: ['2@say'], wait: '@say' }, { c: '#C07F6E' });
    s += t.box(X[1], Y, 2, { on: 3, now: ['3@second'], wait: '@second' }, { who: [2, 0] }) + part(label(X[1], 390, 'Two adults: no bear'), { on: 3, now: ['3@bear'], wait: '@bear' });
    s += part('<rect class="sheet" x="700" y="150" width="484" height="250" rx="12"/>' + text(730, 192, 'Compare the two', B) + text(1040, 192, 'Family', { a: 'middle', c: 'k' }) + text(1130, 192, 'Adults', { a: 'middle', c: 'k' }), KP({ on: 4, wait: 0 })) + [['Cans, bread, card', 1, 1, '@compare'], ['Children on the card', 1, 0, '@children'], ['Bear', 1, 0, '@bear']].map(function (q, i) { var y = 238 + i * 54; return part(t.hl(712, y - 24, 460, 48) + text(730, y + 8, q[0]) + k.tick(1040, y) + (q[2] ? k.tick(1130, y) : text(1130, y + 8, 'no', { a: 'middle' })), KP({ on: 4, now: ['4' + q[3]], wait: q[3] })); }).join('');
    s += part(label(740, 520, 'The bear belongs only to boxes with children'), { on: 4, now: ['4@only'], wait: '@only' });
    return { s: s };
  };

  // step 5: the pairs
  S[5] = function () {
    return { s: d.table(96, 104, 1088, [132, 560], ['At the table', 'In the prompt'], [
      [['The helpers', 1, '@helpers'], ['The model', 1, '@model']], [['The sheet with ten rules', 1, '@sheet'], ['Your rules', 1, '@rules']], [['The finished box', 2, '@finished'], ['A solved example', 2, '@solved']],
      [['The bear', 3, '@bear'], ['An accident: right only in this case', 3, '@accident']], [['The second box', 4, '@second'], ['An example that differs', 4, '@differs']], [['The helpers remember the box', 5, '@helpers'], ['The model forgets: send it in each call', 6, '@forgets']]], { H: 78, HD: 56 }) };
  };

  // step 6: one good message in the rules file
  S[6] = function () {
    var s = '', X = 96, W = 1088, cx = 132 + 26 + 24, P = [['feat', 'Kind', '@feat', 4, 0], ['(cards)', 'Part', '@cards', 7, 4], [': delete an old card', 'Text', '@delete', 20, 11]], ch = 12;
    s += w.ide(X, 110, W, 176, 'commit-rules.md', { on: 0, now: ['1@file'] }, 'Rules for the assistant') + w.src(X + 12, 186, W - 24, 1, 'Write one commit message for the change.', { on: 0 }) + w.src(X + 12, 222, W - 24, 2, 'Good messages of our team:', { on: 1, now: [], wait: '@writes' }) + w.src(X + 12, 258, W - 24, 3, '- ' + C.k('feat') + '(' + C.f('cards') + '): delete an old card ' + C.n('(PAY-57)'), { on: 1, now: ['1@good'], wait: '@good' }, 'add');
    [['Kind: feat', '@kind', 2], ['Part: cards', '@part', 2], ['Text', '@text', 2], ['Ticket', '@ticket', 3]].reduce(function (x, q) { var W1 = k.tw2(q[0], 24, 650) + 40; s += w.ltag(q[0], x, 324, { on: q[2], now: [q[2] + q[1]], wait: q[1] }); return x + W1 + 14; }, X);
    s += w.txt(700, 332, 'feat = feature: something new', { on: 3, wait: '@short' }, { c: 'k' });
    s += w.txt(X, 404, 'Ten rules', { on: 4, wait: 0 }, B) + runs(X + 190, 386, 100, 0, 1, { on: 4, wait: 0 }, 11) + w.txt(990, 420, '0 of 100', { on: 4, wait: 0 }, w.BAD) + w.txt(X, 486, 'One example', { on: 4, wait: '@test' }, B) + runs(X + 190, 468, 100, 98, 1, { on: 4, wait: '@ninety' }, 11) + w.txt(990, 502, '98 of 100 right', { on: 4, wait: '@ninety' }, w.G);
    s += w.ltag('Only rules: zero-shot', X, 574, { on: 5, now: ['5@zero'], wait: '@called' }) + w.ltag('With solved examples: few-shot', 440, 574, { on: 6, now: ['6@few'], wait: '@called' }) + w.note(1184, 636, 'Real runs of a small model on our computer', { on: 4, wait: '@ninety' }, 'end');
    return { s: s };
  };

  // step 7: the model goes on with the text. The parts of the text are solid blocks in one tray
  S[7] = function () {
    var s = '', P = { x: 640, y: 268, rx: -14, ry: -5 }, Q = [['a', 'The rule', 'violet', 200, '', 3, '@rule'], ['b', 'A good message', 'sky', 270, 'feat(cards): …', 3, '@good'], ['c', 'A new change', 'sand', 230, 'File search.py: …', 3, '@change'], ['e', 'The next text', 'blue', 270, 'fix(search): …', 4, '@next']], x = -496, at = {};
    Q.forEach(function (q) { at[q[0]] = v.on(P, { x: x + q[3] / 2, y: 4, z: -18 }); x += q[3] + 8; });
    s += w.txt(96, 146, 'What the model reads, and what it writes next', { on: 3, wait: 0 }, B);
    s += v.scene(v.glass('u7w', 1040, 176, '', { d: 74, r: 24, e: 8 }) + Q.map(function (q) { return v.solid('u7' + q[0], q[1], q[3], 118, q[2], { d: 46, fs: 25, sub: q[4] }); }).join(''), { on: 0 }, 'u7z', [2600, '50% 40%']);
    s += w.tag('Most likely next', 1010, 420, { on: 2, now: ['2@next', '4@likely'], wait: '@likely' }) + w.tag('The same form', 1010, 474, { on: 4, now: ['4@same'], wait: '@same' });
    s += k.brain(230, 480, .74, 'n7', { on: 1, now: ['2@model', '5@model'], wait: 0 }) + d.duo(400, 430, 460, 'It learns nothing that stays', 'The example is only text in this call', { on: 5, now: ['5@learns'], wait: '@learns' }, '#8DA3C4', { c: 'k' }, { on: 5, wait: '@example' }) + w.tag('You pay for it in each call', 630, 590, { on: 6, now: ['6@pay'], wait: '@pay' });
    // sentences 1 and 2: the riddle, ten rules against one example
    var C7 = [['u7p', { x: 366, y: 230, rx: -14, ry: 6 }, '@rules'], ['u7q', { x: 914, y: 230, rx: -14, ry: -6 }, '@one']];
    s += v.scene(v.solid('u7p', 'Ten rules', 420, 120, 'slate', { d: 70, fs: 34, sub: '0 of 100 right' }) + v.solid('u7q', 'One example', 420, 120, 'mint', { d: 70, fs: 34, sub: '98 of 100 right' }), { on: 1, off: 3, wait: 0 }, 'u7y', [2600, '50% 40%']);
    function rest(n) { v.move('u7w', false, [[0, n > 2 ? P : GONE]]); C7.forEach(function (q) { v.move(q[0], false, [[0, n ? q[1] : GONE]]); }); Q.forEach(function (q) { v.move('u7' + q[0], false, [[0, n >= q[5] ? at[q[0]] : GONE]]); }); }
    return { s: s, go: {
      0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) C7.forEach(function (q) { v.move(q[0], true, v.slide(q[1], L(1, q[2], -100), 620, 160)); }); }, 2: function (mv) { rest(2); k.pulse('n7', mv, [L(2, '@model', 0)]); },
      3: function (mv) { rest(3); if (mv) v.move('u7w', true, v.slide(P, 0, 560, 160)); if (mv) Q.slice(0, 3).forEach(function (q) { v.move('u7' + q[0], true, v.drop(at[q[0]], L(3, q[6], 0), 620, 40)); }); },
      4: function (mv) { rest(4); if (mv) v.move('u7e', true, v.slide(at.e, L(4, '@next', 0), 760, 220)); }, 5: function () { rest(5); }, 6: function () { rest(6); }
    } };
  };

  // step 8: what else the model copied (lines of a real run)
  S[8] = function () {
    var s = '', P = { x: 640, y: 170, rx: -14, ry: -4 }, Q = [['a', 'feat', 'sky', 108], ['b', '(cards)', 'white', 124], ['c', ': delete an old card', 'slate', 268], ['e', '(PAY-57)', 'sky', 146]], x = -329, at = {}, R = [['The search crashed', 'fix(search.py): handle empty …', 1], ['Rename a function', 'feat(api): rename get_all …', 0], ['Add a test', 'feat(fees): add a test for …', 0], ['Correct the install page', 'feat(install.md): fix … (PAY-102)', 0], ['Update a library', 'feat(reqs): bump library …', 0]];
    Q.forEach(function (q) { at[q[0]] = v.on(P, { x: x + q[3] / 2, y: 0, z: 0 }); x += q[3] + 4; });
    s += v.scene(Q.map(function (q) { return v.solid('y8' + q[0], q[1], q[3], 62, q[2] === 'white' ? 'slate' : q[2], { d: 36, fs: 25 }); }).join('') + v.solid('y8x', 'feat', 108, 62, 'clay', { d: 36, fs: 25 }) + v.solid('y8y', '(PAY-57)', 146, 62, 'clay', { d: 36, fs: 25 }), { on: 0 }, 'y8z', [2600, '50% 22%']);
    s += w.tag('A new feature', 200, 170, { on: 1, now: ['1@feature'], wait: '@feature' }) + w.tag('It had a ticket', 1090, 170, { on: 1, now: ['1@ticket'], wait: '@ticket' });
    s += part('<rect class="sheet" x="96" y="232" width="700" height="' + (52 + R.length * 46) + '" rx="12"/>' + text(122, 268, 'The change', B) + text(410, 268, 'What the model wrote', B), KP({ on: 2, wait: '@five' })) + R.map(function (r, i) { var y = 306 + i * 46; return part(text(122, y + 8, r[0]), KP({ on: 2, wait: [L(2, '@repair', 0), L(2, '@name', 0), L(2, '@test', 0), L(2, '@name', 0) + 400, L(2, '@name', 0) + 700][i] })) + part('<rect class="hl" x="396" y="' + (y - 20) + '" width="390" height="40" rx="8"/>' + '<text class="mono" x="410" y="' + (y + 7) + '" style="font-size:20px;fill:' + (r[2] ? k.INK : BAD) + '">' + (r[1].length > 28 ? r[1].slice(0, 27) + '…' : r[1]) + '</text>' + (r[2] ? k.tick(770, y) : k.xmark(770, y)), KP({ on: 3, now: r[2] ? [] : ['4@feat'], wait: L(3, '@wrote', -800) + i * 180 })); }).join('');
    s += w.txt(836, 268, 'The right kind', { on: 3, wait: '@fifty' }, B) + part((function () { var q = '', i; for (i = 0; i < 50; i++) q += '<rect x="' + (836 + i % 17 * 20) + '" y="' + (284 + Math.floor(i / 17) * 20) + '" width="16" height="16" rx="4" fill="' + (i < 12 ? '#7FA487' : '#E5B9AB') + '"/>'; return q; })(), KP({ on: 3, wait: '@twelve' })) + w.txt(836, 376, '12 of 50', { on: 3, wait: '@twelve' }, w.BAD);
    s += w.txt(836, 434, 'An invented ticket', { on: 5, wait: '@twenty' }, B) + w.txt(836, 470, '24 of 100', { on: 5, wait: '@twenty' }, w.BAD) + w.tag('The form is right, so nobody looks', 640, 580, { on: 6, now: ['6@form'], wait: '@form' }) + w.note(1184, 636, 'Lines of a real run, shortened', { on: 3, wait: '@wrote' }, 'end');
    function rest(n) { ['b', 'c'].forEach(function (q) { v.move('y8' + q, false, [[0, at[q]]]); }); v.move('y8a', false, [[0, n ? GONE : at.a]]); v.move('y8e', false, [[0, n ? GONE : at.e]]); v.move('y8x', false, [[0, n ? at.a : GONE]]); v.move('y8y', false, [[0, n ? at.e : GONE]]); }
    var turn = function (from, to, p, a) { var up = Object.assign({}, p, { y: p.y - 14, z: 60 }), way = [[0, p], [a, p, v.OUT], [a + 260, up, v.IO], [a + 900, p]]; v.move(from, true, [[0, p], [a, p, v.OUT], [a + 260, up], [a + 261, { x: -3000, y: 0 }]]); v.move(to, true, [[0, { x: -3000, y: 0 }], [a + 260, { x: -3000, y: 0 }], [a + 261, up, v.IO], [a + 900, p]]); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) { turn('y8a', 'y8x', at.a, L(1, '@feature', 0)); turn('y8e', 'y8y', at.e, L(1, '@ticket', 0)); } }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
