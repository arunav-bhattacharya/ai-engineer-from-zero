/* Steps 2 to 8: the line that lost the list, the shelf (one time), the two ways to sort, the repair, a slice, a missing key, a comprehension.
   All results are real runs with pya/data/bills.json (six fake bills, five of them open). */
(function () {
  var k = KIT, S = k.S, t = k.g, h = k.h, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd, T = { rx: -11 };
  var at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); };

  // step 2: the code of the app, and what Python prints
  S[2] = function () {
    var X = 96, s = t.duo(X, 150, 760, 'The app says: no open bills', 'Five bills are open. Victor must repair it', { on: 1, off: 2, now: ['1@repair'], wait: 0 }, RED, 0, { on: 1, off: 2, wait: '@repair' }) + t.ide(X, 106, 760, 196, 'app.py', { on: 2, now: [], wait: 0 });
    [['bills = bills.' + C.f('sort') + '(key=' + C.f('amount') + ', reverse=' + C.k('True') + ')', 2, '@line', ['2@line', '2@stores']], [C.k('if not') + ' bills:', 4, '@next', ['4@next', '4@list']], ['    show(' + C.s('"You have no open bills."') + ')', 5, '@tells', ['5@nothing']]].forEach(function (q, i) { s += t.src(X + 12, 192 + i * 38, 736, i + 1, q[0], { on: q[1], now: q[3], wait: q[2] }); });
    s += part(k.halo(1020, 262, 42, 18) + draw('Figure', 1020, 262, 1.7, k.CAST.Victor) + label(1020, 296, 'Victor'), { on: 1, now: ['1@victor', '3@victor'], wait: 0 });
    s += t.term(X, 322, 760, 146, 'Terminal: Python', { on: 3, now: ['3@prints'], wait: 0 }).replace('>zsh<', '>python<') + t.cmd(X + 12, 400, 736, '&gt;&gt;&gt; print(bills)', { on: 3, now: ['3@result'], wait: '@prints' }) + t.cmd(X + 12, 438, 736, '<tspan fill="#FFA39A">None</tspan>', { on: 3, now: ['3@none'], wait: '@none' }, 1);
    s += t.duo(884, 322, 300, 'None', 'The null of Python', { on: 3, now: ['3@none', '3@null'], wait: '@none' }, RED, 0, { on: 3, wait: '@null' });
    s += t.duo(X, 488, 532, 'Is the list empty?', 'None passes for an empty list', { on: 4, now: ['4@none'], wait: '@asks' }, '#8DA3C4', 0, { on: 4, wait: '@none' }) + t.duo(652, 488, 532, 'The app tells the customer', '“You have no open bills.”', { on: 5, now: ['5@customer'], wait: '@app' }, RED, t.BAD, { on: 5, wait: '@tells' });
    s += t.note(X, 618, 'amount: a small function that gives the amount of a bill', { on: 2, wait: '@line' });
    return { s: s, dy: 0 };
  };

  // step 3: Emma works on the shelf, one time
  S[3] = function () {
    var g = { x: 352, y: 306, f: 1.4 }, mix = [[34, 'b'], [54, 'r'], [24, 's'], [60, 't'], [44, 'v'], [38, 'o'], [28, 'b'], [49, 's']], srt = mix.slice().sort(function (a, b) { return b[0] - a[0]; }), s = '', VX = 520, VY = 566, TX = 660, TY = 566, VF = 1.9, hand = [VX + 50, VY - 86], top = [TX, TY - 28 * 1.7];
    s += part(draw('BookRow', g.x, g.y, g.f, { order: mix }), KP({ on: 0, off: '2@moves', now: ['1@books', '1@shelf'] })) + part(draw('BookRow', g.x, g.y, g.f, { order: srt }), KP({ on: 2, off: '5@shelf', now: ['2@order'], wait: '@moves' })) + part(draw('BookRow', g.x, g.y, g.f, { order: mix }), KP({ on: 5, now: ['5@shelf'], wait: '@shelf' }));
    // his own table, and the stack that goes from the table into his hands
    s += h.person('Emma', 140, 500, VF, { on: 0, off: 2, now: ['1@emma'] }) + '<g id="em3">' + h.person('Emma', 285, 462, VF, { on: 2, now: ['2@emma', '3@she'], wait: 0 }, { pose: 'hold' }) + '</g>' + h.person('Victor', VX, VY, VF, { on: 0, off: '5@something', now: ['1@victor', '3@victor', '4@he'] }) + h.person('Victor', VX, VY, VF, { on: 5, now: ['5@something'], wait: '@something' }, { pose: 'hold' });
    s += part(k.halo(TX, TY, 62, 32) + draw('ShopTable', TX, TY, 1.7), KP({ on: 4, now: ['4@table'], wait: '@stack' })) + part('<g id="st3">' + draw('BookStack', top[0], top[1], 1.5, { order: srt }) + '</g>', KP({ on: 4, now: [], wait: '@stack' }));
    s += t.duo(752, 112, 432, 'On the shelf itself', 'Now the books stand in order', { on: 2, now: ['2@shelf', '2@order'], wait: '@shelf' }, '#8DA3C4', 0, { on: 2, wait: '@now' }) + t.duo(752, 228, 432, 'Victor has empty hands', 'She does not bring him anything', { on: 3, now: ['3@empty'], wait: '@bring' }, RED, t.BAD, { on: 3, wait: '@anything' });
    s += t.duo(752, 344, 432, 'Something else: a stack', 'On his own table, in order', { on: 4, now: ['4@stack'], wait: '@stack' }, '#7FA487', 0, { on: 4, wait: '@table' }) + t.duo(752, 460, 432, 'The shelf stays as it was', 'And he has something in his hands', { on: 5, now: ['5@hands'], wait: '@stays' }, '#7FA487', t.G, { on: 5, wait: '@something' });
    var dh = [hand[0] - top[0], hand[1] - top[1]], a5 = L(5, '@something', 0), E = 'cubic-bezier(.4,0,.2,1)';
    return { s: s, dy: 0, go: { 2: function (mv) { k.fly('em3', mv, [[0, [-145, 38], 1, E], [700, [0, 0], 1]]); }, 4: function (mv) { k.fly('st3', mv, [[0, [0, 0], 1]]); }, 5: function (mv) { k.fly('st3', mv, [[0, [0, 0], 1], [a5 - 200, [0, 0], 1, E], [a5 + 650, dh, 1]]); } } };
  };

  // step 4: the names
  S[4] = function () {
    var X = 96, CC = [X + 30, X + 390, X + 740], s = '';
    s += t.grid(X, 116, 1088, 54, 100, CC, [['At the shelf', { on: 0 }], ['In Python', { on: 1, wait: '@list' }], ['The result', { on: 2, wait: '@result' }]], [
      [['The books on the shelf', { on: 1, now: ['1@shelf'], wait: '@shelf' }], ['The list', { on: 1, now: ['1@list'], wait: '@list' }, B, 330], ['', { on: 1 }]],
      [['She works on the shelf', { on: 2, now: ['2@works'], wait: '@works' }], ['bills.sort()', { on: 2, now: ['2@method'], wait: '@method' }, B, 330], ['None', { on: 2, now: ['2@none'], wait: '@none' }, t.BAD]],
      [['She makes a new stack', { on: 3, now: ['3@stack'], wait: '@makes' }], ['sorted(bills)', { on: 3, now: ['3@function'], wait: '@function' }, B, 330], ['A new list', { on: 3, now: ['3@new'], wait: '@result' }, t.G]],
      [['Empty hands', { on: 4, now: ['4@empty'], wait: '@empty' }], ['What Victor stored', { on: 4, now: ['4@stored'], wait: '@victor' }, B, 330], ['None', { on: 4, wait: '@stored' }, t.BAD]]], { on: 0 });
    return { s: s, dy: 14 };
  };

  // step 5: the repair
  S[5] = function () {
    var X = 96, s = t.ide(X, 106, 720, 152, 'app.py', { on: 1, now: [], wait: 0 }) + t.src(X + 12, 192, 696, 1, 'bills = bills.' + C.f('sort') + '(…)', { on: 1, now: ['1@repair'], wait: 0 }, 'del') + t.src(X + 12, 230, 696, 1, 'bills = ' + C.f('sorted') + '(bills, …)', { on: 1, now: ['1@sorted', '1@new'], wait: '@sorted' }, 'add');
    s += t.paper(844, 106, 340, 352, 'Your app: open bills', '#5E9698', { on: 2, now: ['2@customer'], wait: 0 }) + [['Card Co', '$1,250.00'], ['Power Co', '$91.10'], ['Power Co', '$84.20'], ['Net Co', '$59.99'], ['Net Co', '$59.99']].map(function (q, i) { return t.row(844, 202 + i * 50, 340, q[0], q[1], { on: 2, now: i ? [] : ['2@largest'], wait: '@five+' + i * 110 }, i ? 0 : t.G); }).join('');
    s += t.term(X, 278, 720, 180, 'Terminal: Python', { on: 3, now: ['3@other'], wait: 0 }).replace('>zsh<', '>python<') + t.cmd(X + 12, 358, 696, '&gt;&gt;&gt; print(bills.append(new_bill))', { on: 3, now: ['3@append'], wait: '@append' }) + t.cmd(X + 12, 400, 696, '<tspan fill="#FFA39A">None</tspan>', { on: 3, now: ['3@none'], wait: '@none' }, 1);
    s += t.duo(X, 480, 532, 'What does the method return?', 'Look first, then store it', { on: 4, now: ['4@returns', '4@store'], wait: '@look' }, NAVY, 0, { on: 4, wait: '@store' }) + t.duo(652, 480, 532, 'A name is None by surprise?', 'Look some lines above', { on: 5, now: ['5@surprise', '5@above'], wait: '@name' }, '#8DA3C4', 0, { on: 5, wait: '@look' });
    return { s: s, dy: 0 };
  };

  // step 6: a slice, and the last four digits
  S[6] = function () {
    var F = { d: 44, r: 16, fs: 25 }, s = '', V = [['Card Co', '$1,250.00'], ['Power Co', '$91.10'], ['Power Co', '$84.20'], ['Net Co', '$59.99'], ['Net Co', '$59.99']];
    var d = k.d3({ id: 'k6', g: 0, cam: [2500, '50% 32%'], items: V.map(function (q, i) { return { k: 'b' + i, t: q[0], sub: q[1], w: 196, h: 96, c: 'white', c2: i < 3 ? 'sky' : 0, f: F, at: at(194 + i * 223, 190), up: 0, path: [[0], i < 3 ? [3, 'hop', L(3, '@zero', 0) + i * 180, 700, 0, 1] : [2, 'hop', L(2, '@out', 0), 1]] }; }) });
    s += d.s + V.map(function (q, i) { return t.mid(194 + i * 223, 284, i, { on: 2, now: i === 0 ? ['2@start'] : i === 3 ? ['2@stop'] : [], wait: '@names' }, { s: 'font-weight:650;fill:#4A5670' }); }).join('');
    s += t.mid(250, 284, 'is in', { on: 2, wait: '@in' }, { s: 'font-weight:650;fill:#4C7A57' }) + t.mid(926, 284, 'is out', { on: 2, wait: '@out' }, { s: 'font-weight:650;fill:#8E4636' });
    s += part('<path d="M90,124 V250 H748 V124 Z" fill="none" stroke="#2F6FD6" stroke-width="2.6" stroke-dasharray="9 7" stroke-linejoin="round"/>', KP({ on: 3, wait: '@slice' }));
    s += t.duo(96, 306, 532, 'The start screen', 'Room for 3 bills only', { on: 1, off: 2, now: ['1@three'], wait: '@start' }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@three' });
    s += t.duo(96, 306, 532, 'bills[0:3]', 'The start is in, the stop is out', { on: 2, now: ['2@start', '2@stop', '3@slice'], wait: '@start' }, '#8DA3C4', 0, { on: 2, wait: '@out' }) + t.duo(652, 306, 532, 'Bills 0, 1 and 2', 'Enough for the start screen', { on: 3, now: ['3@bills'], wait: '@bills' }, '#7FA487', t.G, { on: 3, wait: '@two' });
    s += t.term(96, 414, 1088, 186, 'Terminal: Python, with a test number', { on: 4, now: [], wait: 0 }).replace('>zsh<', '>python<') + t.cmd(108, 494, 1064, '&gt;&gt;&gt; card = "4000123412341234"', { on: 4, now: ['4@card'], wait: 0 }) + t.cmd(108, 532, 1064, '&gt;&gt;&gt; "*" * 12 + card[-4:]', { on: 4, now: ['4@minus', '5@stars'], wait: '@minus' }) + t.cmd(108, 570, 1064, "'************1234'", { on: 5, now: ['5@screen'], wait: '@stars' });
    return { s: s, dy: 6, go: d.go };
  };

  // step 7: a key that is not there
  S[7] = function () {
    var X = 96, s = t.paper(X, 106, 380, 262, 'One bill: a dict', NAVY, { on: 1, now: ['1@dict'], wait: 0 }) + [['"id"', '"B-107"'], ['"biller"', '"Water Co"'], ['"amount"', '38.0']].map(function (q, i) { return t.row(X, 204 + i * 46, 380, q[0], q[1], { on: 1, now: i ? [] : ['1@key', '1@value'], wait: '@key+' + i * 120 }); }).join('') + t.row(X, 342, 380, '"status"', 'not there', { on: 2, now: ['2@status'], wait: '@no' }, t.BAD);
    s += t.term(504, 106, 680, 262, 'Terminal: Python', { on: 2, now: [], wait: '@what' }).replace('>zsh<', '>python<') + t.cmd(516, 186, 656, '&gt;&gt;&gt; _', { on: 2, off: '3@brackets', now: [], wait: '@what' }) + t.cmd(516, 186, 656, '&gt;&gt;&gt; bill["status"]', { on: 3, now: ['3@brackets'], wait: '@brackets' }) + t.cmd(516, 226, 656, '<tspan fill="#FFA39A">KeyError: \'status\'</tspan>', { on: 3, now: ['3@error'], wait: '@stops' }, 1) + t.cmd(516, 286, 656, '&gt;&gt;&gt; bill.get("status", "due")', { on: 4, now: ['4@get', '4@default'], wait: '@get' }) + t.cmd(516, 326, 656, "'due'", { on: 4, now: ['4@reads'], wait: '@reads' });
    s += t.duo(X, 386, 532, 'In Kotlin: map["status"]', 'Gives null, and goes on', { on: 3, now: ['3@kotlin'], wait: '@kotlin' }, '#84749B', 0, { on: 3, wait: '@null' });
    s += t.duo(X, 490, 532, 'The key must be there', 'Brackets: a mistake shows itself', { on: 5, now: ['5@brackets', '5@mistake'], wait: '@must' }, RED, 0, { on: 5, wait: '@brackets' }) + t.duo(652, 490, 532, 'The key is optional', 'The method get, with a default', { on: 6, now: ['6@optional', '6@get'], wait: '@optional' }, '#7FA487', t.G, { on: 6, wait: '@get' });
    return { s: s, dy: 0 };
  };

  // step 8: six bills in, four ids out
  S[8] = function () {
    var F = { d: 40, r: 16, fs: 25 }, s = '', V = [['101', 'due'], ['102', 'paid'], ['103', 'due'], ['104', 'late'], ['105', 'due'], ['106', 'due']], n = 0;
    var d = k.d3({ id: 'k8', g: 0, cam: [2500, '50% 32%'], items: V.map(function (q, i) { var due = q[1] === 'due', it = { k: 'b' + i, t: 'B-' + q[0], sub: q[1], w: 164, h: 92, c: due ? 'sky' : q[1] === 'late' ? 'sand' : 'white', f: F, at: at(178 + i * 185, 172), up: 30, path: [[1, 'drop', L(1, '@six', 0) + i * 110, 640]] }; if (!due) it.path.push([4, 'out', L(4, '@fall', 0) + i * 60]); return it; }).concat(V.filter(function (q) { return q[1] === 'due'; }).map(function (q, i) { return { k: 'o' + i, t: 'B-' + q[0], w: 164, h: 58, c: 'mint', f: { d: 30, r: 14, fs: 25 }, at: at(362 + i * 185, 566), up: 30, path: [[5, 'drop', L(5, '@new', 0) + i * 130, 700]] }; })) });
    s += d.s + t.ide(96, 262, 1088, 118, 'In Kotlin', { on: 2, off: 3, now: ['2@kotlin'], wait: 0 }) + t.src(108, 346, 1064, 1, 'bills.' + C.f('filter') + ' { it.status == ' + C.s('"due"') + ' }.' + C.f('map') + ' { it.id }', { on: 2, off: 3, now: ['2@filter', '2@map'], wait: '@filter' }) + t.ide(96, 262, 1088, 118, 'In Python: a comprehension', { on: 3, now: [], wait: 0 }) + part('<rect x="410" y="320" width="206" height="40" rx="8" fill="#24407A"/>' + k.mono(424, 346, '<tspan fill="#E8EDF7">for b in bills</tspan>'), Object.assign({ cls: 'code' }, { on: 3, now: ['3@loop', '3@middle'], wait: '@loop' })) + part('<rect x="622" y="320" width="380" height="40" rx="8" fill="#24407A"/>' + k.mono(636, 346, '<tspan fill="#E8EDF7">if b["status"] == "due"]</tspan>'), Object.assign({ cls: 'code' }, { on: 4, now: ['4@filter', '4@due'], wait: '@filter' })) + part('<rect x="262" y="320" width="142" height="40" rx="8" fill="#24407A"/>' + k.mono(276, 346, '<tspan fill="#E8EDF7">[b["id"]</tspan>'), Object.assign({ cls: 'code' }, { on: 5, now: ['5@front', '5@id'], wait: '@front' }));
    s += t.duo(96, 402, 344, '1. The loop', 'Each bill in the list', { on: 3, now: ['3@loop'], wait: '@loop' }, '#8DA3C4', 0, { on: 3, wait: '@each' }) + t.duo(468, 402, 344, '2. The filter', 'Only if it is due', { on: 4, now: ['4@filter'], wait: '@filter' }, '#B59A6A', 0, { on: 4, wait: '@only' }) + t.duo(840, 402, 344, '3. The result', 'Take the id', { on: 5, now: ['5@result'], wait: '@result' }, '#7FA487', 0, { on: 5, wait: '@take' });
    s += t.txt(96, 574, 'A new list:', { on: 5, now: ['5@new'], wait: '@new' }, B);
    return { s: s, dy: 6, go: d.go };
  };
})();
