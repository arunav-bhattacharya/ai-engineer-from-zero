/* Steps 1 to 9: the question of the interviewer, the café with photos on its menu, the run behind each line, the three rules. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, X = 96, BAD = { s: 'font-weight:650;fill:#8E4636' };
  var bars = function (x, y, z) { return [22, 34, 30, 58].map(function (h, i) { return '<rect x="' + (x + i * 30 * z) + '" y="' + (y - h * z) + '" width="' + 20 * z + '" height="' + h * z + '" rx="3" fill="' + (i === 3 ? NAVY : '#B9C5DA') + '"/>'; }).join('') + '<path d="M' + (x - 8) + ',' + y + ' h' + 128 * z + '" stroke="#8793AC" stroke-width="1.6"/>'; };

  // step 1: the interview
  S[1] = function () {
    var s = '', x = 356, w = 568, R = [['Built a helper for bills', 0], ['Improved a search by 40%', 1], ['Led a team of 12 engineers', 0], ['Built a research agent', 0]];
    s += t.pers('Zoe', 210, 400, 2, { on: 0, now: ['1@zoe', '4@zoe'] }) + t.tag('Zoe', 210, 452, { on: 0, now: ['1@zoe'] }) + t.pers(t.BOSS, 1070, 400, 2, { on: 0, now: ['3@interviewer'] }, { flip: 1 }) + t.tag('Interviewer', 1070, 452, { on: 0, now: ['3@interviewer'] });
    s += t.paper(x, 112, w, 330, 'Résumé of Zoe', t.PLUM, { on: 0, now: ['2@says'] });
    R.forEach(function (q, i) { s += t.row(x, 222 + i * 62, w, q[0], '', { on: 0, now: q[1] ? ['2@forty', '3@line'] : [] }) + (q[1] ? '' : t.txt(x + w - 34, 222 + i * 62, '?', { on: 5, wait: L(5, '@other') + i * 150 }, { a: 'end', s: BAD.s })); });
    s += t.msg(0, 506, ['How did you measure it?'], { on: 3, now: ['3@measure'], wait: '@measure' }, { right: 1184, fill: '#E1ECE2' });
    s += t.sheet(X, 496, 330, 130, { on: 4, now: ['4@chart'], wait: '@chart' }) + part(bars(X + 28, 606, 1.4), KP({ on: 4, wait: '@chart' })) + t.txt(X + 214, 572, 'data: ?', { on: 4, wait: '@data' }, BAD);
    s += t.tag('What does each line need?', 640, 592, { on: 6, now: ['6@need'], wait: '@need' });
    return { s: s };
  };

  // step 2: three proofs
  S[2] = function () {
    var s = t.txt(X, 140, 'Which one proves “Improved a search”?', { on: 0 }, B), w = 344, y = 172, h = 270;
    [['A picture of the chart', '@picture'], ['A colleague', '@colleague'], ['A command', '@command']].forEach(function (q, i) {
      var x = X + i * 372; s += t.sheet(x, y, w, h, { on: 0, now: ['3' + q[1]].concat(i === 2 ? ['4@command'] : []) }) + t.txt(x + w / 2, y + 42, q[0], { on: 0 }, { a: 'middle', s: t.bold });
      s += i === 0 ? part(bars(x + 98, y + 210, 1.6 - .3), KP({ on: 0 })) : i === 1 ? t.pers(t.GUEST, x + w / 2, y + 236, 1.6, { on: 0 }) : part('<rect x="' + (x + 24) + '" y="' + (y + 90) + '" width="' + (w - 48) + '" height="120" rx="10" fill="#EDF1F8" stroke="#C3CAD8" stroke-width="1.4"/>' + k.mono(x + 42, y + 134, '$ run the search') + k.mono(x + 42, y + 182, 'recall@2 8/8', { fill: GREEN }), KP({ on: 0 }));
    });
    s += t.no(X + 62, 492, { on: 5, wait: '@picture' }) + t.txt(X + 88, 500, 'only a story', { on: 5, wait: '@story' }, BAD) + t.no(X + 372 + 62, 492, { on: 5, wait: '@memory' }) + t.txt(X + 372 + 88, 500, 'only a story', { on: 5, wait: L(5, '@story') + 200 }, BAD);
    s += t.ok(X + 744 + 34, 492, { on: 4, wait: '@best' }) + t.txt(X + 744 + 60, 500, 'the number, again', { on: 6, wait: '@again' }, { s: 'font-weight:650;fill:' + GREEN });
    s += t.card(X, 546, 1088, ['A command prints the number, and you can name the data that it ran on.'], { on: 6, now: ['6@data'], wait: '@name' }, GREEN);
    return { s: s };
  };

  // steps 3 and 4: the menu with three photos
  var menu = function (x, now, web) { var s = t.paper(x, 112, 484, 224, 'The menu', '#B98D5E', { on: 0, now: web ? [] : ['1@menu'] });
    [['soup', 'Soup'], ['pasta', 'Pasta'], ['salad', 'Salad']].forEach(function (q, i) { s += t.photo(x + 24 + i * 151, 180, 134, 98, q[0], i === 1 ? web ? 3.9 : 3 : 2.6, { on: 0, now: i === 1 ? now : [] }) + t.txt(x + 91 + i * 151, 312, q[1], { on: 0 }, { a: 'middle' }); }); return s; };
  S[3] = function () {
    var x = 700, s = t.room('Cafe', { on: 0, now: [] }) + t.seat(k.CAST.Zoe, ['2@zoe', '5@zoe']) + t.thing('Waiter', -20, -56, 0, { on: 3, now: ['3@waiter'], wait: '@waiter' }, { dish: 'pasta' }, 24, 12);
    s += t.tag('Zoe', 350, 600, { on: 0, now: ['2@zoe'] }) + t.tag('Waiter', 216, 600, { on: 3, now: ['3@waiter'], wait: '@waiter' }) + menu(x, ['2@photo', '3@photo', '4@photo']);
    s += t.photo(x + 24, 384, 170, 118, 'pasta', 3.8, { on: 3, wait: '@looks' }) + t.txt(x + 242, 454, '=', { on: 3, wait: '@like' }, { a: 'middle', s: 'font-weight:650;font-size:44px' }) + part(k.draw('Dish', x + 376, 452, 5.6, { dish: 'pasta' }), KP({ on: 3, wait: '@like' })) + t.txt(x + 109, 536, 'the photo', { on: 3, wait: '@looks' }, { a: 'middle' }) + t.txt(x + 376, 536, 'the dish', { on: 3, wait: '@like' }, { a: 'middle' });
    s += t.tag('This kitchen makes it', x + 242, 592, { on: 4, now: ['4@kitchen'], wait: '@kitchen' }) + t.ok(x + 142, 196, { on: 5, wait: '@other' }) + t.ok(x + 444, 196, { on: 5, wait: L(5, '@other') + 250 });
    return { s: s };
  };
  S[4] = function () {
    var x = 700, s = t.room('Cafe', { on: 0, now: [] }) + t.seat(t.GUEST, ['4@guest', '5@guest']) + t.thing('Waiter', -20, -56, 0, { on: 4, now: ['4@waiter'], wait: '@waiter' }, {}, 24, 12) + t.thing('PlateBack', 46, -34, 28, { on: 4, wait: '@small' }, { left: .5 }, 0, 0);
    s += t.tag('The next guest', 350, 600, { on: 0, now: ['4@guest'] }) + menu(x, ['1@photo', '2@full'], 1) + t.tag('from the web', x + 378, 144, { on: 1, now: ['1@web'], wait: '@web' });
    s += t.photo(x + 24, 384, 170, 118, 'pasta', 5, { on: 2, now: ['2@plate'], wait: '@shows' }) + t.txt(x + 109, 536, 'the photo', { on: 2, wait: '@shows' }, { a: 'middle' }) + t.txt(x + 242, 456, '≠', { on: 4, wait: '@small' }, { a: 'middle', s: 'font-weight:650;font-size:44px;fill:#8E4636' }) + part(k.draw('PlateBack', x + 376, 452, 5.6, { left: .5 }), KP({ on: 4, wait: '@small' })) + t.txt(x + 376, 536, 'the dish', { on: 4, wait: '@small' }, { a: 'middle' });
    s += t.tag('This kitchen never made it', x + 242, 592, { on: 3, now: ['3@never'], wait: '@never' }) + [0, 1, 2].map(function (i) { return part('<circle cx="' + (x + 142 + i * 151) + '" cy="196" r="17" fill="#fff" stroke="#C07F6E" stroke-width="1.8"/>' + text(x + 142 + i * 151, 204, '?', { a: 'middle', s: BAD.s }), KP({ on: 5, wait: L(5, '@each') + i * 180 })); }).join('');
    return { s: s };
  };

  // step 5: the café at the left, the résumé at the right
  S[5] = function () {
    var s = t.txt(250, 136, 'In the café', { on: 0 }, B) + t.txt(716, 136, 'In your interview', { on: 0 }, B);
    [['The menu', 'The résumé', 2, '@menu', '@is', '', '<rect x="126" y="162" width="68" height="70" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.6"/><path d="M126,170 v-3 q0,-5 5,-5 h58 q5,0 5,5 v3 Z" fill="#B98D5E"/><path d="M160,186 h24 M160,206 h24" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round"/>' + k.draw('Dish', 145, 189, .72, { dish: 'soup' }) + k.draw('Dish', 145, 209, .72, { dish: 'salad' })], ['One photo', 'One line of it', 2, '@photo', '@line', '', '<rect x="124" y="268" width="72" height="56" rx="5" fill="#EDF1F8" stroke="#8793AC" stroke-width="1.6"/>' + k.draw('Dish', 160, 300, 2, { dish: 'pasta' })], ['The kitchen', 'A clean folder', 3, '@kitchen', '@folder', 'data', k.draw('Kitchen', 160, 404, .28)], ['The dish', 'The run: a command and its output', 4, '@dish', '@run', 'code', k.draw('Dish', 160, 498, 2.6, { dish: 'pasta' })]].forEach(function (q, i) {
      var y = 196 + i * 100; s += part(q[6], KP({ on: 0 })) + part('<rect class="hl" x="236" y="' + (y - 28) + '" width="300" height="56" rx="10"/>' + text(250, y + 8, q[0]), KP({ on: 0, now: [q[2] + q[3]] })) + t.right(556, 680, y, { on: q[2], wait: q[4] }) + t.box(700, y, 484, q[5], q[1], { on: q[2], now: [q[2] + q[4]], wait: q[4] });
    });
    s += t.ltag('A guest sees it in minutes', 124, 592, { on: 5, now: ['5@guest'], wait: '@guest' }) + t.ltag('A reader sees it only if you show it', 700, 592, { on: 6, now: ['6@reader', '7@link'], wait: '@reader' });
    return { s: s };
  };

  // step 6: three projects, two jobs for the same runs
  S[6] = function () {
    var s = '', w = 590, x = 800, W = 384;
    [['The helper', '10 of 10 cases hold'], ['The search', 'recall@2 8/8  MRR 0.94'], ['The research agent', '5 supported, 4 refuted, 3 unresolved']].forEach(function (q, i) { var y = 116 + i * 132; s += t.sheet(X, y, w, 112, { on: 0, now: ['2@projects', '3@project', '4@runs'] }) + t.txt(X + 26, y + 42, q[0], { on: 0 }, B) + part(k.mono(X + 26, y + 84, q[1], { fill: GREEN }), KP({ on: 3, wait: L(3, '@printed') + i * 200 })) + t.ok(X + w - 40, y + 34, { on: 2, wait: L(2, '@checked') + i * 150 }); });
    s += t.pers('Zoe', x + W / 2, 360, 2.1, { on: 0, off: 5, now: ['1@zoe'] }) + t.tag('The same runs, two times', x + W / 2, 418, { on: 4, off: 5, now: ['4@two'], wait: '@same' });
    s += t.ar('M698,304 H746 V200 H776', [788, 200], { on: 5, wait: '@first' }) + t.card(x, 153, W, ['1. They prove', 'the résumé.'], { on: 5, now: ['5@prove'], wait: '@first' }, GREEN) + t.ar('M698,304 H746 V390 H776', [788, 390], { on: 6, wait: '@later' }) + t.card(x, 343, W, ['2. They show the skills', 'that are missing.'], { on: 6, now: ['6@skills'], wait: '@later' }, t.PLUM);
    s += t.card(X, 540, 1088, ['A number without a run does not go on the résumé.'], { on: 7, now: ['7@number'], wait: '@number' }, t.RED);
    return { s: s };
  };

  // step 7: the script with three rules (career/check.py)
  S[7] = function () {
    var s = '', w = 740, y = [206, 336, 466], R = function (i, a, b, on, wa, wb, now) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y[i] - 34) + '" width="' + (w - 24) + '" height="' + (b ? 84 : 60) + '" rx="8"/>' + text(X + 28, y[i], a, B), KP({ on: on, now: now, wait: wa })) + (b ? t.txt(X + 58, y[i] + 38, b[0], { on: b[1], wait: wb }) : ''); };
    s += t.pers('Zoe', 1020, 390, 2.2, { on: 0, now: ['1@zoe'] }) + t.tag('Not by eye', 1020, 446, { on: 1, now: ['1@eye'], wait: '@eye' });
    s += t.paper(X, 112, w, 440, 'The script: career/check.py', t.TEAL, { on: 0, now: ['2@script'] });
    s += R(0, '1. The line names a run', ['Its project passes in a clean folder', 4], 0, 0, '@pass', ['3@name', '4@project']) + R(1, '2. Each number is in the output', ['A number that the run did not print: FAIL', 5], 0, 0, '@number', ['5@number']) + R(2, '3. The data was made up?', ['Then the line says so', 6], 0, 0, '@say', ['6@data']);
    s += t.tag('Three rules', 1020, 144, { on: 2, now: ['2@three'], wait: '@three' });
    return { s: s };
  };

  // step 8: 40 is not in the output of retrieval.hybrid
  S[8] = function () {
    var s = '', w = 520, x = 664;
    s += t.paper(X, 112, w, 170, 'The old line', t.RED, { on: 0, now: ['1@line'] }) + t.txt(X + 28, 224, 'Improved a search by', { on: 0 }) + t.txt(X + 272, 226, '40%', { on: 0 }, { s: 'font-weight:650;font-size:30px;fill:#8E4636' }) + t.no(X + w - 44, 216, { on: 1, wait: '@fails' });
    s += t.paper(x, 112, w, 170, 'The run prints', t.TEAL, { on: 0, now: ['2@run', '3@printed'] }) + part(k.mono(x + 28, 222, 'recall@2 8/8'), KP({ on: 0, now: ['3@eight'] })) + part(k.mono(x + 28, 258, 'MRR 0.94'), KP({ on: 0 }));
    s += t.tag('No 40 in the output', x + w - 150, 240, { on: 2, now: ['2@never'], wait: '@never' }) + t.pers('Zoe', 1070, 560, 1.75, { on: 0, now: ['4@zoe', '5@she'] });
    s += t.txt(x + 28, 326, '8 of 8 searches found the right text', { on: 3, wait: '@eight' }) + t.down(X + w / 2, 296, 388, { on: 4, wait: '@writes' }) + t.paper(X, 398, w + 120, 170, 'The new line', GREEN, { on: 4, now: ['4@line'], wait: '@writes' }) + t.txt(X + 28, 510, 'The search finds the right text:', { on: 4, wait: L(4, '@writes') + 200 }) + t.txt(X + 396, 512, '8 of 8', { on: 4, wait: '@eight' }, { s: 'font-weight:650;font-size:30px;fill:' + GREEN });
    s += t.ok(X + w + 76, 432, { on: 5, wait: '@prove' }) + t.tag('She can prove it', 1070, 608, { on: 5, now: ['5@prove'], wait: '@prove' });
    return { s: s };
  };

  // step 9: the draft with four lines (career/resume_draft.json), the fixed one with five
  S[9] = function () {
    var s = '', w = 620, x = 748;
    s += t.paper(X, 112, w, 290, 'The first draft', t.RED, { on: 0, now: ['1@draft'] });
    [['Helper: 10 of 10 access cases hold', 3, '@hides', 'The data is made up', '@made'], ['Improved a search by 40%', 2, '@number', 'No run printed 40', '@run'], ['Led a team of 12 engineers', 4, '@no', 'No run at all', '@run'], ['Research agent, on synthetic pages', 1, '@one', '', '']].forEach(function (q, i) { var y = 214 + i * 54; s += t.row(X, y, w, q[0], '', { on: 0, now: [q[1] + q[2]] }) + (q[3] ? t.no(X + w - 36, y - 8, { on: q[1], wait: q[2] }) + t.right(X + w + 8, x + 12, y - 8, { on: q[1], wait: q[4] }) + t.ltag(q[3], x + 24, y - 8, { on: q[1], now: [q[1] + q[4]].concat(i === 2 ? ['5@command'] : []), wait: q[4] }) : t.ok(X + w - 36, y - 8, { on: 1, wait: '@passes' })); });
    s += t.pers('Zoe', 1120, 392, 1.8, { on: 0, now: ['5@she'] });
    s += t.sheet(X, 432, 1088, 94, { on: 6, now: ['6@version'], wait: '@new' }) + t.txt(X + 28, 488, 'The new version', { on: 6, wait: '@new' }, B) + [0, 1, 2, 3, 4].map(function (i) { return t.doc(X + 290 + i * 116, 454, 0, { on: 6, wait: L(6, '@new') + i * 100 }) + t.ok(X + 352 + i * 116, 480, { on: 6, wait: L(6, '@five') + i * 120 }); }).join('') + t.txt(X + 1060, 488, '5 of 5', { on: 6, wait: '@pass' }, { a: 'end', s: t.bold });
    s += t.card(X, 556, 1088, ['Quote only the numbers that the run prints.'], { on: 7, now: ['7@quote'], wait: '@quote' });
    return { s: s };
  };
})();
