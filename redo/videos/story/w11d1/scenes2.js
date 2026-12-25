/* Steps 9 to 16: the weak spots, the data, the costs, the end of a service, the thirty cases, the verdict, the setting, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, KATE = k.CAST.Kate, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' };

  S[9] = function () {
    var s = '', X = 96, W = 600;
    s += t.txt(X, 134, 'Open models against the best closed ones', { on: 0, now: ['1@average'] }, B);
    s += t.card(X, 158, W, ['Very long texts', 'a contract of 200 pages in one request'], { on: 2, now: ['2@long'], wait: '@weaker' }, RED) + t.card(X, 276, W, ['Agents with many steps', 'the model must remember what matters'], { on: 3, now: ['3@agents'], wait: '@agents' }, RED) + t.card(X, 394, W, ['A narrow job with a clear scope', 'the gap often does not matter'], { on: 4, now: ['4@narrow', '5@summaries'], wait: '@narrow' }, GREEN);
    s += [[206, 'Weaker', 2, '@weaker', BAD], [324, 'Weaker', 3, '@weaker', BAD], [442, 'Fine', 4, '@matter', G]].map(function (q) { return t.txt(X + W - 26, q[0] - 10, q[1], { on: q[2], wait: q[3] }, Object.assign({ a: 'end' }, q[4])); }).join('') + t.tag('Summaries of disputes', X + 170, 540, { on: 5, now: ['5@summaries'], wait: '@summaries' });
    s += t.paper(740, 118, 444, 200, 'Leaderboard', '#8793AC', { on: 0, now: ['6@leaderboard', '7@average'] }) + part([[330, NAVY], [250, '#6E86AB'], [220, '#93AB90']].map(function (q, i) { return '<rect x="766" y="' + (194 + i * 36) + '" width="' + q[0] + '" height="24" rx="6" fill="' + q[1] + '"/>'; }).join(''), KP({ on: 0 })) + t.tag('Only a hint', 962, 356, { on: 7, now: ['7@hint'], wait: '@hint' });
    s += t.paper(740, 400, 444, 200, 'Her own test cases', GREEN, { on: 7, wait: '@hint', now: ['8@test'] }) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return part(k.cell(780 + i * 40, 506, i === 6 ? 'bad' : 'ok', 32), KP({ on: 8, wait: L(8, '@own') + i * 60 })); }).join('') + t.txt(766, 572, 'They decide', { on: 8, wait: '@decide' }, B);
    return { s: s };
  };

  S[10] = function () {
    var s = t.home('Kate', ['4@local', '4@machine']), X = 760;
    s += t.txt(X, 134, 'Three more questions', { on: 1, wait: 0 }, B) + [['1  Where does the data go?', 3, '@data'], ['2  How does the cost grow?', 2, '@three'], ['3  Who can take it away?', 2, '@questions']].map(function (q, i) { return t.txt(X, 176 + i * 40, q[0], { on: 2, wait: L(2, '@three') + i * 300 }, i ? { c: 'k' } : B); }).join('');
    s += t.rack(1050, 330, { on: 1, now: ['5@vendor', '5@closed'], wait: 0 }) + t.txt(1100, 494, 'The vendor', { on: 1, wait: 0 }, MID);
    s += t.block(X - 30, 360, 170, 60, 'Her notes', '#fff', '#AEB8CB', { on: 3, now: ['3@data', '5@prompt'], wait: '@data' }) + t.ar('M908,390 H1024', [1036, 390], { on: 5, wait: '@processes' }, RED);
    s += t.tag('Local model: nothing leaves', 860, 560, { on: 4, now: ['4@nothing'], wait: '@nothing' }) + t.tag('Closed model: the terms of the vendor', 924, 612, { on: 5, now: ['5@terms'], wait: '@terms' });
    return { s: s };
  };

  S[11] = function () {
    var s = '', X0 = 190, Y0 = 540, px = function (m) { return X0 + m * 150; }, py = function (d) { return Y0 - d * .15; };
    s += part('<path d="M' + X0 + ',124 V' + Y0 + ' H980" fill="none" stroke="#8793AC" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5].map(function (m) { return '<path d="M' + px(m) + ',' + (Y0 - 5) + ' v10" stroke="#8793AC" stroke-width="2.4"/>' + text(px(m), Y0 + 34, m ? m + ' M' : '0', { a: 'middle', c: 'k' }); }).join('') + [500, 1500, 2500].map(function (d) { return '<path d="M' + X0 + ',' + py(d) + ' H980" stroke="#E4E8EF" stroke-width="1.6"/>' + text(X0 - 14, py(d) + 8, '$' + d, { a: 'end', c: 'k' }); }).join('') + text(996, Y0 + 8, 'messages') + text(X0 + 14, 128, 'Cost for a month'), KP({ on: 0 }));
    s += part('<path class="wire" pathLength="1" d="M' + px(0) + ',' + py(0) + ' L' + px(5) + ',' + py(2500) + '" fill="none" stroke="#6E86AB" stroke-width="4.4"/>', { on: 2, cls: 'draw keep', wait: '@grows' }) + t.txt(px(5) + 16, py(2500) + 8, 'Vendor', { on: 2, wait: '@grows' }, B) + part('<path class="wire" pathLength="1" d="M' + px(0) + ',' + py(1460) + ' L' + px(5) + ',' + py(1460) + '" fill="none" stroke="' + GREEN + '" stroke-width="4.4"/>', { on: 3, cls: 'draw keep', wait: '@gpu' }) + t.txt(px(5) + 16, py(1460) + 8, 'Rented GPU', { on: 3, wait: '@gpu' }, G);
    s += part('<circle cx="' + px(2.92) + '" cy="' + py(1460) + '" r="10" fill="' + NAVY + '" stroke="#fff" stroke-width="3"/><path d="M' + px(2.92) + ',' + (py(1460) + 14) + ' V' + Y0 + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 7"/>', KP({ on: 4, wait: '@meet' })) + t.tag('About 3 million', px(2.92) - 100, py(1460) - 42, { on: 4, now: ['4@three'], wait: '@three' });
    s += t.tag('Vendor is cheaper', px(1.96), 508, { on: 5, now: ['5@cheaper'], wait: '@cheaper' }) + t.tag('Your server can win', px(4.1), 484, { on: 6, now: ['6@win'], wait: '@win' }) + t.txt(px(4.1), 440, 'but keep it healthy', { on: 6, wait: '@healthy' }, MID) + t.note(X0, 634, 'Example prices: $1 for a million tokens, 500 tokens in a message, $2 an hour for the GPU', { on: 0 });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 330, E = 840;
    s += part('<path d="M' + X + ',540 H1160" stroke="#8793AC" stroke-width="2.4"/><path d="M0,0 L-15,-8 L-11,0 L-15,8 Z" transform="translate(1176 540)" fill="#8793AC"/>' + text(1172, 580, 'Time', { a: 'end' }), KP({ on: 0 }));
    s += t.txt(96, 192, 'Closed model', { on: 0 }, B) + t.txt(96, 226, 'at the vendor', { on: 0 }) + part('<rect x="' + X + '" y="160" width="' + (E - X) + '" height="76" rx="10" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.6"/>', KP({ on: 0 })) + t.txt(X + 24, 206, 'Training on your examples', { on: 2, wait: '@examples' }, B);
    s += part('<path d="M' + E + ',136 V540" stroke="' + RED + '" stroke-width="3.4"/>', KP({ on: 3, wait: '@closed' })) + t.tag('The end: December 2026', E, 580, { on: 3, now: ['3@closed'], wait: '@december' }) + t.no(E + 30, 198, { on: 3, wait: '@closed' });
    s += t.ar('M896,198 H942', [954, 198], { on: 4, wait: '@move' }) + t.block(966, 162, 220, 72, 'Teams must move', '#F4E2DD', RED, { on: 4, now: ['4@teams'], wait: '@move' });
    s += t.txt(96, 382, 'Open weights', { on: 0 }, B) + t.txt(96, 416, 'on your disk', { on: 0 }) + part('<rect class="hl" x="' + (X - 6) + '" y="344" width="842" height="88" rx="14"/><rect x="' + X + '" y="350" width="830" height="76" rx="10" fill="#E6EFE6" stroke="' + GREEN + '" stroke-width="1.6"/>', KP({ on: 0, now: ['5@weights'] })) + t.txt(X + 24, 396, 'The file that you hold', { on: 5, wait: '@nobody' }, B) + t.txt(E + 40, 396, 'still runs', { on: 5, wait: '@hold' }, G) + t.ok(E + 190, 388, { on: 5, wait: '@hold' });
    s += t.tag('Who can take it away?', 460, 300, { on: 1, now: ['1@who'], wait: '@who' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', f = function (x, title, c, bad, line, w, now) { var g = t.paper(x, 118, 520, 350, title, c, { on: 0, now: now }), i; for (i = 0; i < 30; i++) { var q = [x + 55 + (i % 10) * 45.5, 226 + Math.floor(i / 10) * 50], z = bad.indexOf(i) < 0; g += part(k.cell(q[0], q[1], 'off', 38), KP({ on: 0 })) + part(k.cell(q[0], q[1], z ? 'ok' : 'bad', 38), KP({ on: 4, wait: L(4, w) + i * 28 })); } return g; };
    s += f(96, 'Closed model', '#6E86AB', [12, 25], 4, '@closed', ['2@both', '4@closed']) + f(664, 'Open model', GREEN, [4, 11, 18, 26], 4, '@open', ['2@both', '4@open']);
    s += t.txt(122, 426, '28 of 30', { on: 4, wait: '@twenty' }, B) + t.txt(690, 426, '26 of 30', { on: 4, wait: '@twenty#2' }, B);
    s += t.tag('30 past cases', 640, 516, { on: 2, now: ['2@thirty'], wait: '@thirty' }) + t.tag('The closed model wins by two', 356, 586, { on: 5, now: ['5@wins'], wait: '@wins' }) + t.note(1184, 594, 'Example numbers', { on: 3, wait: '@numbers' }, 'end');
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 660, W = 524, rows = [['20 to 50 real cases', 5, '@twenty'], ['Right answers', 6, '@right'], ['Seconds', 6, '@seconds'], ['Cost', 6, '@cost'], ['Hosting', 7, '@hosting'], ['Night calls', 7, '@night'], ['License review', 7, '@license']];
    s += t.block(96, 126, 230, 70, 'Closed: 28', '#fff', '#AEB8CB', { on: 0 }) + t.block(346, 126, 230, 70, 'Open: 26', '#E6EFE6', GREEN, { on: 0, now: ['1@open'] }) + t.tag('Kate starts here', 461, 236, { on: 1, now: ['1@starts'], wait: '@starts' });
    s += t.paper(96, 282, 480, 172, 'Dispute note', '#84749B', { on: 0, now: ['2@notes'] }) + t.txt(122, 384, 'Customer: Name 1', { on: 2, wait: '@names' }, B) + part('<path d="M124,416 h380" stroke="#B9C5DA" stroke-width="7" stroke-linecap="round"/>', KP({ on: 0 })) + t.no(536, 376, { on: 2, wait: '@company' }) + t.tag('No other company may see it', 336, 494, { on: 2, now: ['2@company'], wait: '@company' }) + t.block(96, 536, 480, 66, 'The rule on data has the last word', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@rule'], wait: '@rule' });
    s += t.who(KATE, 920, 440, 2.4, { on: 0, now: ['1@kate'], off: 4 }, {}, 'Kate') + t.paper(X, 118, W, 484, 'Your own task', '#5E9698', { on: 4, wait: 0, now: ['4@task'] }) + rows.map(function (q, i) { var y = 226 + i * 48 + (i > 3 ? 24 : 0); return t.ok(X + 42, y - 8, { on: q[1], wait: q[2] }) + t.txt(X + 70, y, q[0], { on: q[1], wait: q[2], now: [q[1] + q[2]] }); }).join('') + t.txt(X + W - 26, 226, 'the test', { on: 5, wait: '@cases' }, { a: 'end', c: 'k' }) + t.txt(X + W - 26, 442, 'no test shows it', { on: 7, wait: '@no' }, { a: 'end', c: 'k' });
    return { s: s };
  };

  S[15] = function () {
    var s = '';
    s += t.win(96, 170, 460, 200, 'Your code', 'code', { on: 0, now: ['1@code'] }) + part('<path d="M124,262 h300 M124,292 h360 M124,322 h240" stroke="#B9C5DA" stroke-width="8" stroke-linecap="round"/>', KP({ on: 0 })) + t.ar('M326,384 V426', [326, 438], { on: 0 }, NAVY, { a: 90 });
    s += t.paper(96, 452, 460, 130, 'The setting', '#84749B', { on: 0, now: ['2@setting'] }) + part(k.mono(122, 554, 'PROVIDER=claude'), KP({ on: 0, off: '2@change' })) + part(k.mono(122, 554, 'PROVIDER=ollama'), KP({ on: 2, wait: '@change' }));
    s += t.block(824, 170, 360, 120, 'A closed model', '#DCE5F4', '#8DA3C4', { on: 0, now: ['1@vendor'] }) + t.block(824, 462, 360, 120, 'A local open model', '#E6EFE6', GREEN, { on: 0, now: ['2@switch'] });
    s += t.ar('M570,517 H690 V230 H796', [808, 230], { on: 0, off: '2@change' }) + t.ar('M570,517 H796', [808, 517], { on: 2, wait: '@change' }, GREEN) + t.tag('No other line changes', 326, 128, { on: 2, now: ['2@only'], wait: '@only' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', c = [[['Weights', 'the holder can run the model'], 4, '@holds', GREEN], [['License', 'it says what is allowed'], 5, '@license', '#84749B'], [['Average gap', 'it does not know your task'], 6, '@average', '#6E86AB'], [['Your copy', 'nobody can withdraw it'], 7, '@withdraw', NAVY]];
    s += t.block(96, 124, 384, 66, '1  Rules on her data', '#DCE5F4', '#8DA3C4', { on: 0, now: ['2@rules'] }) + t.block(496, 124, 384, 66, '2  Both models, her own cases', '#DCE5F4', '#8DA3C4', { on: 2, now: ['2@tests'], wait: '@tests' });
    s += c.map(function (q, i) { return t.card(96 + (i % 2) * 400, 232 + Math.floor(i / 2) * 128, 384, q[0], { on: q[1], wait: q[2], now: [q[1] + q[2]] }, q[3]); }).join('') + part(text(488, 340, 'Remember four things', MB), KP({ on: 3, wait: '@remember', off: '4@holds' }));
    s += t.who(KATE, 1050, 420, 1.9, { on: 0, now: ['1@kate', '8@now'] }, { pose: 'phone' }, 0) + t.tag('Kate', 1050, 474, { on: 0, now: ['1@kate', '8@now'] });
    s += t.ltag('1  Go to the task', 96, 560, { on: 8, now: ['8@task'], wait: '@task' }) + t.ltag('2  Add seven tickets', 350, 560, { on: 9, now: ['9@seven'], wait: '@add' }) + t.ltag('3  Compare two models', 650, 560, { on: 9, now: ['9@compare'], wait: '@compare' });
    return { s: s };
  };
})();
