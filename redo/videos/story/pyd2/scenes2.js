/* Steps 9 to 15: a sum with no list, the key of a sort, zip, the dataclass, when, dos and don'ts, the right list. Real runs: 1,545.28, the ValueError of zip, the TypeError of the dataclass. */
(function () {
  var k = KIT, S = k.S, t = k.g, h = k.h, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd, T = { rx: -11 };
  var at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); };

  // step 9: the amounts go one by one into the total
  S[9] = function () {
    var F = { d: 40, r: 16, fs: 25 }, s = '', V = ['84.20', '91.10', '59.99', '1,250.00', '59.99'];
    var d = k.d3({ id: 'k9', g: 0, cam: [2500, '50% 32%'], items: V.map(function (q, i) { return { k: 'b' + i, t: q, w: 148, h: 72, c: 'sky', f: F, at: at(172 + i * 162, 292), path: [[0], [2, 'hop', L(2, '@one', 0) + i * 320, 640]] }; }).concat([{ k: 't', t: '1,545.28', sub: 'Still open', w: 208, h: 100, c: 'mint', f: { d: 46, r: 18, fs: 32 }, at: at(1078, 292), up: 30, path: [[3, 'drop', L(3, '@total', -400), 760]] }]) });
    s += t.ar('M902,292 H948', [960, 292], { on: 3, wait: '@adds' });
    s += t.ide(96, 106, 1088, 112, 'The same form inside a sum', { on: 1, now: ['1@form'], wait: '@form' }) + t.src(108, 190, 1064, 1, C.f('sum') + '(b[' + C.s('"amount"') + '] ' + C.k('for') + ' b ' + C.k('in') + ' open_bills)', { on: 1, now: ['1@sum', '2@builds'], wait: '@sum' });
    s += d.s + t.duo(96, 380, 532, 'Python builds no list here', 'Like a sequence in Kotlin', { on: 2, now: ['2@no', '2@sequence'], wait: '@builds' }, '#8DA3C4', 0, { on: 2, wait: '@sequence' }) + t.duo(652, 380, 532, 'The five open bills', '$1,545.28', { on: 3, now: ['3@total'], wait: '@adds' }, '#7FA487', t.G, { on: 3, wait: '@total' });
    s += t.duo(96, 488, 532, 'Two loops, two conditions?', 'Then write a normal loop', { on: 4, now: ['4@two', '4@normal'], wait: '@two' }, RED, 0, { on: 4, wait: '@normal' }) + t.duo(652, 488, 532, 'The next person', 'Must read it too', { on: 5, now: ['5@person'], wait: '@next' }, NAVY, 0, { on: 5, wait: '@read' });
    return { s: s, dy: 10, go: d.go };
  };

  // step 10: the blocks change their places
  S[10] = function () {
    var F = { d: 44, r: 16, fs: 25 }, s = '', V = [['Power Co', 84.2, 2], ['Power Co', 91.1, 1], ['Net Co', 59.99, 3], ['Card Co', 1250, 0], ['Net Co', 59.99, 4]], X = function (i) { return 194 + i * 223; };
    var d = k.d3({ id: 'k10', g: 0, cam: [2500, '50% 32%'], items: V.map(function (q, i) { return { k: 'b' + i, t: q[0], sub: '$' + q[1].toFixed(2).replace('1250', '1,250'), w: 200, h: 96, c: q[2] ? 'white' : 'blue', f: F, at: at(X(i), 180), path: [[0], [2, 'go', L(2, '@compare', 0) + i * 60, 1000, at(X(q[2]), 180)]] }; }) });
    s += d.s + t.ide(96, 258, 1088, 112, 'A function as the key', { on: 2, now: [], wait: 0 }) + t.src(108, 342, 1064, 1, C.f('sorted') + '(bills, key=' + C.k('lambda') + ' b: b[' + C.s('"amount"') + '], reverse=' + C.k('True') + ')', { on: 2, now: ['2@key', '3@lambda'], wait: '@key' });
    s += t.duo(96, 268, 532, 'Largest by what?', 'By the amount, or by the date?', { on: 1, off: 2, now: ['1@largest'], wait: '@largest' }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@amount' });
    s += t.duo(96, 392, 532, 'key: which value to compare', 'Here, the amount of the bill', { on: 2, now: ['2@key', '2@value'], wait: '@function' }, '#8DA3C4', 0, { on: 2, wait: '@value' }) + t.duo(652, 392, 532, 'lambda: a function with no name', 'In Kotlin: { it.amount }', { on: 3, now: ['3@lambda', '3@kotlin'], wait: '@lambda' }, '#84749B', 0, { on: 3, wait: '@kotlin' });
    s += t.duo(96, 500, 1088, 'A pair: (b["status"], b["due"])', 'First the status. If two are equal there, the date', { on: 4, now: ['4@pair', '5@second'], wait: '@pair' }, '#7FA487', 0, { on: 4, wait: '@first' });
    return { s: s, dy: 8, go: d.go };
  };

  // step 11: three ids, two amounts
  S[11] = function () {
    var F = { d: 40, r: 16, fs: 26 }, s = '', a = ['84.20', '41.75'], it = [], X = function (i) { return 420 + i * 260; };
    ['B-101', 'B-102', 'B-103'].forEach(function (q, i) { it.push({ k: 'i' + i, t: q, w: 200, h: 62, c: i < 2 ? 'sky' : 'white', c2: i === 2 ? 'clay' : 0, f: F, at: at(X(i), 146), up: 30, path: [[1, 'drop', L(1, '@ids', 0) + i * 130, 640], i === 2 ? [3, 'hop', L(3, '@third', 0), 760, 0, 1] : [2, 'hop', L(2, '@pairs', 0) + i * 160]] }); });
    a.forEach(function (q, i) { it.push({ k: 'a' + i, t: q, w: 200, h: 62, c: 'mint', f: F, at: at(X(i), 236), up: 30, path: [[1, 'drop', L(1, '@amounts', 0) + i * 130, 640], [2, 'hop', L(2, '@pairs', 0) + i * 160 + 60]] }); });
    var d = k.d3({ id: 'k11', g: 0, cam: [2500, '50% 32%'], items: it }); s += d.s + t.txt(96, 154, 'The ids', { on: 1, now: ['1@ids'], wait: '@one' }, B) + t.txt(96, 244, 'The amounts', { on: 1, now: ['1@amounts'], wait: '@amounts' }, B) + part('<rect x="840" y="205" width="200" height="62" rx="16" fill="none" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="8 7"/>' + text(940, 244, 'missing', { a: 'middle', s: 'font-weight:650;fill:#A24B37' }), KP({ on: 3, wait: '@missing' }));
    s += t.term(96, 304, 1088, 222, 'Terminal: Python', { on: 2, now: [], wait: 0 }).replace('>zsh<', '>python<') + t.cmd(108, 384, 1064, '&gt;&gt;&gt; list(zip(ids, amounts))', { on: 2, now: ['2@zip'], wait: '@zip' }) + t.cmd(108, 422, 1064, '<tspan fill="#FFA39A">[(\'B-101\', 84.2), (\'B-102\', 41.75)]</tspan>', { on: 3, now: ['3@stops', '3@gone'], wait: '@stops' }, 1) + t.cmd(108, 460, 1064, '&gt;&gt;&gt; list(zip(ids, amounts, strict=True))', { on: 4, now: ['4@strict'], wait: '@strict' }) + t.cmd(108, 498, 1064, '<tspan fill="#FFA39A">ValueError: zip() argument 2 is shorter than argument 1</tspan>', { on: 4, now: ['4@error'], wait: '@error' }, 1);
    s += t.duo(96, 542, 1088, 'The lost list again', 'A mistake must be loud', { on: 5, now: ['5@lost', '5@loud'], wait: '@lost' }, NAVY, 0, { on: 5, wait: '@mistake' });
    return { s: s, dy: 0, go: d.go };
  };

  // step 12: the dict takes the wrong key, the class does not
  S[12] = function () {
    var X = 96, V = 532, Y = 652, s = t.term(X, 106, V, 216, 'A dict', { on: 1, now: [], wait: 0 }).replace('>zsh<', '>python<');
    s += t.cmd(X + 12, 186, V - 24, '&gt;&gt;&gt; bill["amont"] = 90', { on: 1, now: ['1@wrong'], wait: '@key' }) + t.cmd(X + 12, 228, V - 24, '&gt;&gt;&gt; bill', { on: 2, wait: '@takes' }) + t.cmd(X + 12, 270, V - 24, '<tspan fill="#FFA39A">{\'amount\': 84.2, \'amont\': 90}</tspan>', { on: 2, now: ['2@two', '2@wrong'], wait: '@two' }, 1);
    s += t.ide(Y, 106, V, 216, 'bill.py', { on: 3, now: ['4@dataclass'], wait: '@class' });
    [['@dataclass', 4, '@dataclass'], [C.k('class') + ' Bill:', 3, '@class'], ['    id: str', 3, '@name'], ['    amount: float', 3, '@type']].forEach(function (q, i) { s += t.src(Y + 12, 186 + i * 38, V - 24, i + 1, q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    s += t.term(X, 344, 1088, 222, 'Terminal: Python', { on: 5, now: [], wait: 0 }).replace('>zsh<', '>python<') + t.cmd(X + 12, 424, 1064, '&gt;&gt;&gt; Bill(**row)', { on: 5, now: ['5@row'], wait: '@makes' }) + t.cmd(X + 12, 462, 1064, '<tspan fill="#FFA39A">TypeError: … unexpected keyword argument \'amont\'. Did you mean \'amount\'?</tspan>', { on: 5, now: ['5@stops'], wait: '@stops' }, 1) + t.cmd(X + 12, 500, 1064, '&gt;&gt;&gt; Bill(id="B-107", amount="oops")', { on: 6, now: ['6@types'], wait: '@check' }) + t.cmd(X + 12, 538, 1064, '<tspan fill="#FFA39A">Bill(id=\'B-107\', amount=\'oops\')</tspan>', { on: 6, now: ['6@word'], wait: '@word' }, 1);
    s += part(label(640, 600, 'A shape, but no check of the values'), { on: 6, now: ['6@limit', '6@amount'], wait: '@amount' });
    return { s: s, dy: 0 };
  };

  // step 13: when
  S[13] = function () {
    var s = '', A = [['Many equal things, in an order?', 'The open bills', 'Yes', 'A list', 'Slice it, sort it', 2, 2, '@many', '@list', '@take'], ['Find a value by its name?', 'The total of each biller', 'Yes', 'A dict', 'The keys can change', 3, 3, '@find', '@dict', '@take'], ['The same shape in much code?', 'A bill', 'Yes', 'A dataclass', 'Fixed fields', 4, 4, '@same', '@dataclass', '@write']]; A.n0 = 2;
    s += t.duo(420, 250, 440, 'Data comes into your program', 'Which one do you take?', { on: 0, off: 2, now: ['1@data', '1@choice'] }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@choice' });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Is it there, yes or no?', 'A set: it also drops all doubles', { on: 5, now: ['5@set', '5@doubles'], wait: '@something' }, '#8E9F66', 0, { on: 5, wait: '@set' });
    return { s: s, dy: 6 };
  };

  // step 14: dos and don'ts
  S[14] = function () {
    return { s: t.dos([
      ['sorted, if you store the result', 'sort returns None', 1, '@sorted', '@because'],
      ['zip with strict', 'No bill gets lost', 2, '@strict', '@because'],
      ['Brackets for a key that must exist', 'It stops at the right place', 3, '@brackets', '@because']], [
      ['Your own counter in a loop', 'enumerate gives the number', 4, '@number', '@because'],
      ['Long comprehensions', 'Nobody can read them', 5, '@long', '@because'],
      ['Trust the types of a dataclass', 'Python does not check them', 6, '@trust', '@because']]), dy: 30 };
  };

  // step 15: the right list, and the exercise
  S[15] = function () {
    k.dir = 'bill-app';
    var X = 96, s = t.paper(X, 106, 380, 352, 'Your app: open bills', '#5E9698', { on: 1, now: ['1@app'], wait: 0 }) + [['Card Co', '$1,250.00'], ['Power Co', '$91.10'], ['Power Co', '$84.20'], ['Net Co', '$59.99'], ['Net Co', '$59.99']].map(function (q, i) { return t.row(X, 202 + i * 50, 380, q[0], q[1], { on: 1, now: i ? [] : ['1@largest'], wait: '@five+' + i * 110 }, i ? 0 : t.G); }).join('');
    s += part(label(286, 494, 'One changed line'), { on: 2, now: ['2@one'], wait: '@one' });
    s += t.term(504, 106, 680, 352, 'Your turn: Python in the terminal', { on: 3, now: ['3@turn', '3@terminal'], wait: 0 }) + t.typ('ty15', 516, 174, 656, '$ uv run python', { on: 3, now: [], wait: 0 }, L(3, '@open', 0), 45);
    [['&gt;&gt;&gt; amounts = [91.1, 41.75, 84.2]', 3, '@three'], ['&gt;&gt;&gt; result = amounts.sort()', 4, '@store'], ['&gt;&gt;&gt; print(result)', 4, '@print'], ['?', 4, '@print+500'], ['&gt;&gt;&gt; result = sorted(amounts)', 4, '@sorted'], ['&gt;&gt;&gt; print(result)', 4, '@sorted+500'], ['?', 4, '@sorted+900']].forEach(function (q, i) { s += t.cmd(516, 211 + i * 37, 656, q[0], { on: q[1], now: [q[1] + q[2].split('+')[0]], wait: q[2] }); });
    s += t.duo(X, 526, 1088, 'See the difference one time', 'You do not forget it', { on: 5, now: ['5@difference'], wait: '@see' }, '#7FA487', 0, { on: 5, wait: '@forget' });
    return k.typed({ s: s, dy: 0 }, 5);
  };
})();
