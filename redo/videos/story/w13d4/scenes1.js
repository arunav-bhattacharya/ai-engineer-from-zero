/* Steps 2 to 8: the page on GitHub, five questions, the board at the door (one time), the names, the first screen, a number alone, four things beside it.
   11 of 12 = 92%, 10 of 12 = 83%, 1 of 23 = 4 points: calculated. */
(function () {
  var k = KIT, S = k.S, t = k.g, h = k.h, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd, KA = k.CAST.Kate, ZO = k.CAST.Zoe;
  var man = function (who, x, y, z, name, o) { return part(k.halo(x, y, 26 * z, 11 * z) + k.draw('Figure', x, y, z, who) + label(x, y + 34, name), o); };

  // step 2: the page on GitHub as it is
  S[2] = function () {
    var s = man(ZO, 170, 268, 1.6, 'Zoe', { on: 0, now: ['1@zoe'] }) + man(KA, 170, 540, 1.6, 'Kate', { on: 3, now: ['3@kate', '5@kate'], wait: '@kate' });
    s += t.paper(300, 106, 420, 480, 'zoe / bill-helper', NAVY, { on: 1, now: ['4@github'], wait: '@helper' });
    ['helper', 'evals', 'README.md'].forEach(function (q, i) { s += t.row(300, 196 + i * 46, 420, q, '', { on: 1, now: i === 2 ? ['4@readme'] : ['4@files'], wait: '@built' }); });
    s += part('<rect class="hl" x="314" y="330" width="392" height="240" rx="12"/><rect x="320" y="336" width="380" height="228" rx="10" fill="#fff" stroke="#C9D3E6" stroke-width="1.6"/>' + text(344, 380, 'README', B) + text(344, 428, 'Accuracy: 92%'), KP({ on: 1, now: ['4@directly', '5@this'], wait: '@months' }));
    s += t.duo(752, 106, 432, 'Answers, and prepares payments', 'It has tests, and it asks first', { on: 2, now: ['2@answers', '2@asks'], wait: '@answers' }, '#7FA487', 0, { on: 2, wait: '@tests' });
    s += t.duo(752, 222, 432, 'Kate knows nothing of this', 'The first page does not say it', { on: 3, now: ['3@nothing'], wait: '@nothing' }, RED, t.BAD, { on: 3, wait: '@page' });
    s += t.duo(752, 338, 432, 'Directly under the files', 'GitHub shows the README there', { on: 4, now: ['4@directly'], wait: '@directly' }, '#8DA3C4', 0, { on: 4, wait: '@files' });
    s += t.duo(752, 454, 432, 'For Kate, this page', 'is the project', { on: 5, now: ['5@project'], wait: '@kate' }, NAVY, 0, { on: 5, wait: '@project' });
    return { s: s, dy: 0 };
  };

  // step 3: five questions and the part of the page for each one
  S[3] = function () {
    var X = 96, W = 1088, CC = [X + 30, X + 440, X + 760], s = '';
    s += t.grid(X, 110, W, 54, 84, CC, [['The question of the reader', { on: 1, wait: '@questions' }], ['The part of the page', { on: 1, wait: '@order' }], ['An example', { on: 1, wait: '@order' }]], [
      [['1. What is it?', { on: 2, now: ['2@what'], wait: '@what' }, B, 370], ['One sentence', { on: 2, now: ['2@sentence'], wait: '@one' }], ['All data is fake', { on: 2, wait: '@fake' }]],
      [['2. Does it work?', { on: 3, now: ['3@work'], wait: 0 }, B, 370], ['A short film', { on: 3, now: ['3@film'], wait: '@film' }], ['A payment that waits', { on: 3, wait: '@screen' }]],
      [['3. How good is it?', { on: 4, now: ['4@good'], wait: 0 }, B, 370], ['Results', { on: 4, now: ['4@table'], wait: '@table' }], ['23 tasks, 3 runs each', { on: 4, wait: '@results' }]],
      [['4. Can I run it?', { on: 5, now: ['5@run'], wait: 0 }, B, 370], ['The commands', { on: 5, now: ['5@commands'], wait: '@commands' }], ['Tested, with a date', { on: 5, wait: '@tested' }]],
      [['5. Where does it fail?', { on: 6, now: ['6@fail'], wait: '@where' }, B, 370], ['Known limits', { on: 6, now: ['6@limits'], wait: '@list' }], ['One message that breaks it', { on: 6, wait: '@limits' }]]], { on: 0 });
    return { s: s, dy: 20 };
  };

  // step 4: the street, one time
  S[4] = function () {
    var s = h.street({ on: 0, now: ['1@restaurant', '2@kitchen'] }) + h.eat({ on: 0, now: [] }) + h.put(h.R, 'DoorBoard', -26, -8, { on: 0, now: ['2@board', '3@board'] }) + h.who(h.R, 78, -44, KA, { on: 0, now: ['1@kate', '2@stands', '5@she'] }, { pose: 'stand', flip: 0 }, 'k4kate') + h.put(h.R, 'DoorBoard', 100, -8, { on: 0, now: ['4@board'] });
    s += part(label(300, 612, 'Kate'), { on: 0, off: '5@goes', now: ['1@kate'] }) + part(label(480, 612, 'The board'), { on: 2, now: ['2@board'], wait: '@board' });
    s += t.duo(752, 110, 432, 'Reads the board', 'She does not go into the kitchen', { on: 2, now: ['2@reads'], wait: '@reads' }, '#8DA3C4', 0, { on: 2, wait: '@kitchen' });
    s += t.duo(752, 226, 432, '“The best food in town”', 'She goes on', { on: 3, now: ['3@best'], wait: '@best' }, RED, t.BAD, { on: 3, wait: '@goes' });
    s += t.paper(752, 342, 432, 232, 'The next board', '#5E9698', { on: 4, now: [], wait: '@next' });
    [['Today: soup and fish', '', '@cook'], ['Price', '$14', '@costs'], ['No tables after nine', '', '@no']].forEach(function (q, i) { s += t.row(752, 440 + i * 50, 432, q[0], q[1], { on: 4, now: ['4' + q[2]], wait: q[2] }); });
    s += part(label(968, 612, 'She goes in: she knows what she gets'), { on: 5, now: ['5@knows'], wait: '@goes' });
    // she stands at the first door, goes on to the next one, and then goes in there
    var p0 = h.at(h.R, 78, -44), way = function (u, v) { var p = h.at(h.R, u, v); return [p[0] - p0[0], p[1] - p0[1]]; }, A = way(-48, -44), D = way(82, -16), E = 'ease-in-out', go = {};
    [0, 1, 2].forEach(function (n) { go[n] = function () { k.fly('k4kate', false, [[0, A, 1]]); }; });
    go[3] = function (mv) { var a = L(3, '@goes', 0); k.fly('k4kate', mv, mv ? [[0, A, 1], [a, A, 1, E], [a + 1100, [0, 0], 1]] : [[0, [0, 0], 1]]); };
    go[4] = function () { k.fly('k4kate', false, [[0, [0, 0], 1]]); };
    go[5] = function (mv) { var a = L(5, '@goes', 0); k.fly('k4kate', mv, mv ? [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in'], [a + 500, way(80, -28), 1, 'ease-out'], [a + 950, D, 0]] : [[0, D, 0]]); };
    return { s: s, dy: 0, go: go };
  };

  // step 5: the parts get their real names
  S[5] = function () {
    var X = 96, W = 1088, CC = [X + 30, X + 390, X + 740], s = '';
    s += t.grid(X, 110, W, 54, 92, CC, [['At the door', { on: 0 }], ['On GitHub', { on: 1, wait: '@readme' }], ['Remember', { on: 1, wait: '@code' }]], [
      [['The board', { on: 1, now: ['1@board'], wait: '@board' }], ['The README', { on: 1, now: ['1@readme'], wait: '@readme' }, B, 330], ['The code is the kitchen', { on: 1, now: ['1@kitchen'], wait: '@code' }]],
      [['The dishes of the day', { on: 2, now: ['2@dishes'], wait: '@dishes' }], ['One sentence, a short film', { on: 2, now: ['2@sentence'], wait: '@sentence' }, B, 330], ['What it does', { on: 2, wait: '@film' }]],
      [['The price', { on: 3, now: ['3@price'], wait: '@price' }], ['The number', { on: 3, now: ['3@number'], wait: '@number' }, B, 330], ['You measured it', { on: 3, wait: '@measured' }]],
      [['No tables after nine', { on: 4, now: ['4@tables'], wait: '@tables' }], ['The known limit', { on: 4, now: ['4@limit'], wait: '@limit' }, B, 330], ['It does not look weaker', { on: 4, now: ['4@weaker'], wait: '@weaker' }]]], { on: 0 });
    s += part(label(640, 580, '“The best food in town”: no proof'), { on: 5, now: ['5@proof'], wait: '@best' });
    return { s: s, dy: 6 };
  };

  // step 6: the first screen as a tray, the long text falls out of it
  S[6] = function () {
    var F = { d: 44, r: 16, fs: 26 }, P = { x: 420, y: 268, rx: -8, ry: 12 }, it = function (key, tx, c, y, b, w, now) { return { k: key, t: tx, w: 540, h: 60, c: c, f: F, x: 0, y: y, z: -12, up: 140, path: [[b, 'drop', L(b, w, 0), 720]].concat(now || []) }; };
    var d = k.d3({ id: 'k6', P: P, W: 620, H: 366, g: { d: 76 }, title: 'The first screen', cam: [2500, '40% 40%'], items: [
      { k: 'q', t: 'All that Kate sees', w: 540, h: 120, c: 'white', f: F, x: 0, y: 14, z: -12, up: 140, path: [[1, 'drop', L(1, '@first', 0), 720], [2, 'out', 0]] },
      it('a', 'Bill helper: one sentence', 'sky', -92, 2, '@name'), it('b', 'All data is fake', 'sand', -20, 3, '@fake'), it('c', '▶ A short film of the screen', 'violet', 52, 3, '@film'), it('d', 'Results', 'mint', 124, 4, '@results')] });
    var s = d.s;
    s += t.duo(800, 112, 384, 'A reader in a hurry', 'Does not scroll', { on: 1, now: ['1@hurry'], wait: '@hurry' }, RED, 0, { on: 1, wait: '@scroll' }) + t.duo(800, 228, 384, 'The first screen', 'Write it as the full page', { on: 1, now: ['1@first'], wait: '@first' }, NAVY, 0, { on: 1, wait: '@full' });
    s += t.duo(800, 390, 384, 'docs/design.md', 'The long text, with a link', { on: 5, now: ['5@long', '5@link'], wait: '@file' }, '#8DA3C4', 0, { on: 5, wait: '@link' });
    return { s: s, dy: 8, go: d.go };
  };

  // step 7: twelve blocks
  S[7] = function () {
    var T = { rx: -11 }, items = [], i, s = '';
    for (i = 0; i < 12; i++) items.push({ k: 'q' + i, t: i < 11 ? '✓' : '×', w: 72, h: 72, c: i === 11 ? 'clay' : 'mint', f: { d: 40, r: 16, fs: 30 }, at: Object.assign({ x: 156 + i * 88, y: 168, z: 0 }, T), up: 130, path: [[2, 'drop', L(2, '@twelve', 0) + i * 70, 640]].concat(i === 10 ? [[3, 'out', L(3, '@one', 0)]] : []) });
    items.push({ k: 'w', t: '×', w: 72, h: 72, c: 'clay', f: { d: 40, r: 16, fs: 30 }, at: Object.assign({ x: 156 + 880, y: 168, z: 0 }, T), up: 130, path: [[3, 'drop', L(3, '@one', -350), 640]] });
    var d = k.d3({ id: 'k7', g: 0, cam: [2500, '50% 30%'], items: items }); s += d.s;
    s += t.duo(96, 268, 532, 'Accuracy: 92%', '11 of 12 are right', { on: 1, now: ['1@number', '2@eleven'], wait: '@number' }, '#7FA487', 0, { on: 2, wait: '@eleven' }) + t.duo(652, 268, 532, 'One more wrong: 83%', '10 of 12 are right', { on: 3, now: ['3@eighty'], wait: '@one' }, RED, t.BAD, { on: 3, wait: '@eighty' });
    s += t.duo(96, 400, 1088, 'With twelve questions, the number says very little', 'One answer moves it by more than eight points', { on: 4, now: ['4@little'], wait: '@twelve' }, NAVY, 0, { on: 4, wait: '@little' });
    s += part(label(640, 544, '92% of what?'), { on: 5, now: ['5@what'], wait: '@ninety' });
    return { s: s, dy: 14, go: d.go };
  };

  // step 8: four things beside the number
  S[8] = function () {
    var X = 96, W = 1088, CC = [X + 30, X + 480], s = '';
    s += t.grid(X, 110, W, 54, 84, CC, [['Beside the number', { on: 1, wait: '@four' }], ['The page of Zoe', { on: 1, wait: '@four' }]], [
      [['1. The count', { on: 1, now: ['2@count'], wait: '@four' }, B, 420], ['23 tasks, and each one runs 3 times', { on: 2, now: ['2@tasks', '2@three'], wait: '@twenty' }]],
      [['2. What counts as good', { on: 1, now: ['3@counts'], wait: '@four+250' }, B, 420], ['All 3 runs are right', { on: 3, now: ['3@all'], wait: '@all' }]],
      [['3. Compared with what', { on: 1, now: ['4@compared'], wait: '@four+500' }, B, 420], ['The result of the first version', { on: 4, now: ['4@first'], wait: '@result' }]],
      [['4. Which code', { on: 1, now: ['5@version'], wait: '@four+750' }, B, 420], ['The commit that she tested', { on: 5, now: ['5@code'], wait: '@code' }]]], { on: 0 });
    s += t.duo(X, 522, W, 'One task moves the number by 4 points', 'She writes that on the page too', { on: 6, now: ['6@four'], wait: '@task' }, '#7FA487', 0, { on: 6, wait: '@writes' });
    return { s: s, dy: 0 };
  };
})();
