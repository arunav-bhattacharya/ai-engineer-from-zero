/* Steps 2 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.w, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, ZOE = k.CAST.Zoe, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  function up(id, p, a) { v.move(id, true, [[0, p], [a, p, v.IO], [a + 420, Object.assign({}, p, { y: p.y - 14, z: (p.z || 0) + 60 }), v.IO], [a + 1100, p]]); }
  function chat(x, y, W, h, o) { return w.win(x, y, W, h, 'Help chat', 'chat', o); }

  // step 2: the server is ready, the page is empty
  S[2] = function () {
    var s = '', X = 652, W = 532, row = function (y, a, wd, sg) { return w.block(300, y, 308, 56, a, d.LOC[0], d.LOC[1], { on: 2, now: ['2' + wd], wait: wd }, sg); };
    s += k.person('Zoe', 170, 250, 1.5, { on: 0, now: ['1@zoe', '4@zoe'] }) + part(k.known('node', 316, 133, 32) + text(342, 142, 'The server: ready', B), KP({ on: 2, wait: '@server' })) + row(160, 'Search the help pages', '@searches', 'find') + row(230, 'Ask the model', '@asks', 'llm') + row(300, 'Send the answer', '@sends', 'answer');
    s += chat(X, 110, W, 400, { on: 0, now: ['1@page', '3@page'] }) + t.answer(X + 24, 178, ['The words'], { on: 3, wait: '@words' }) + t.src(X + 24, 250, 'The sources', { on: 3, wait: '@sources' }) + w.txt(X + 24, 338, 'How the answer ended', { on: 3, wait: '@ended' }) + part('<rect class="sheet" x="' + (X + 20) + '" y="444" width="' + (W - 40) + '" height="48" rx="24"/>' + text(X + 44, 476, 'Ask about AutoPay or payments', { c: 'k' }), KP({ on: 1, now: ['5@box'], wait: '@chat' }));
    s += w.block(96, 440, 200, 60, 'ui/app.py', d.WARM[0], d.WARM[1], { on: 4, now: ['4@file'], wait: '@file' }) + part(k.logo('streamlit', 400, 470, 44) + text(434, 479, 'Streamlit', B), KP({ on: 4, now: ['4@streamlit'], wait: '@streamlit' })) + w.ar('M560,470 H626', [638, 470], { on: 5, wait: '@web' }, NAVY);
    s += w.tag('A new message: the script starts again from the top', 640, 578, { on: 6, now: ['6@starts'], wait: '@starts' });
    return { s: s };
  };

  // step 3: the pharmacy
  t.place = function (o, id) { return t.room(o.room, { gap: 1 }) + t.put('Figure', 6, 40, 0, 1, o.ph, t.PH, id) + t.counter(o.counter); };
  S[3] = function () {
    var X = 830, W = 354, s = t.place({ room: { on: 0 }, ph: { on: 0, now: ['2@pharmacist', '3@pharmacist', '4@says'] }, counter: { on: 0, now: ['1@counter'] } }, 'ph3'), from = t.at(6, 40, 62), to = t.at(14, 2, 41), OFF = [from[0] - to[0], from[1] - to[1]], SH = [t.at(34, 40)[0] - t.at(6, 40)[0], t.at(34, 40)[1] - t.at(6, 40)[1]], z = t.at(-12, -34), p0 = t.at(6, 40, 86);
    s += t.put('MedBox', 14, 2, 41, .95, { on: 2, off: '5@bag', now: ['2@box'], wait: '@gives' }, {}, 'mb3', 14) + t.put('OrderBag', 14, 2, 41, 1, { on: 5, now: ['5@bag', '5@number'], wait: '@bag' }, { nr: '4821' }, 0, 20) + t.put('Figure', -12, -34, 0, 1, { on: 0, now: ['1@zoe', '2@her'] }, ZOE);
    s += t.paper(X, 112, W, 158, 'The label', '#8DA3C4', { on: 2, now: ['2@label'], wait: '@label' }) + t.txt(X + 24, 212, 'What it is', { on: 2, wait: '@what' }) + t.txt(X + 24, 250, 'Where it comes from', { on: 2, wait: '@where' });
    s += t.box(X, 292, W, 70, 0, '"I still look for it."', { on: 3, now: ['3@says'], wait: '@says' }) + t.box(X, 384, W, 70, 0, '"We do not have it."', { on: 4, now: ['4@too'], wait: '@not' }) + t.pin(584, 118, 'Empty place', [566, 224], { on: 4, now: ['4@medicine'], wait: '@medicine' }) + t.paper(X, 476, W, 116, 'Order 4821', '#C07F6E', { on: 5, now: ['5@number'], wait: '@order' }) + t.txt(X + 24, 574, 'Leads back to the order', { on: 5, wait: '@back' });
    s += t.pin(z[0], 604, 'Zoe', z, { on: 1, now: ['1@zoe', '2@her'], wait: '@zoe' }) + t.pin(p0[0], 118, 'Pharmacist', p0, { on: 2, off: 3, now: ['2@pharmacist'], wait: '@pharmacist' });
    // she gives the box to Zoe; then she goes along the shelf and looks for the next one
    return { s: s, go: { 2: function (mv) { var a = L(2, '@gives', 0); k.fly('mb3', mv, [[0, OFF, 1], [a + 250, OFF, 1, 'ease-in-out'], [a + 1050, [0, 0], 1]]); }, 3: function (mv) { var a = L(3, '@looks', -200); k.fly('ph3', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 900, SH, 1]]); }, 4: function (mv) { k.fly('ph3', mv, [[0, SH, 1]]); }, 5: function (mv) { k.fly('ph3', mv, [[0, SH, 1, 'ease-in-out'], [700, [0, 0], 1]]); } } };
  };

  // step 4: the pairs
  S[4] = function () {
    return { s: d.table(96, 104, 1088, [132, 470], ['At the pharmacy', 'On the page'], [
      [['The counter', 1, '@counter'], ['The chat page', 1, '@page#2']], [['The label', 1, '@label'], ['The source of an answer', 1, '@source']], [['"I still look for it."', 2, '@looks'], ['The status line', 2, '@status']],
      [['"We do not have it."', 3, '@medicine'], ['A refusal, and not an error', 3, '@refusal']], [['The order number', 4, '@order'], ['The trace id: the number of one request', 4, '@trace']], [['She checks the box first', 5, '@different'], ['Words come before a check', 5, '@words']]], { H: 78, HD: 56 }) };
  };

  // step 5: the stream as solid blocks that slide onto the glass tray of the page
  S[5] = function () {
    var s = '', P = { x: 640, y: 380, rx: -12, ry: -4 }, W = 158, N = [['a', 'start', 'slate', 4, '@start', 'trace id'], ['b', 'status', 'sand', 4, '@status', 'we search'], ['c', 'sources', 'violet', 4, '@sources', '4 texts'], ['e', 'token', 'sky', 5, '@tokens', '"Auto"'], ['f', 'token', 'sky', 5, '@pieces', '"Pay runs …"'], ['g', 'done', 'mint', 6, '@done', 'source 2']], pos = function (i) { return v.on(P, { x: (i - 2.5) * (W + 10), y: 6, z: -28 }); };
    s += t.ask(1184, 112, ['When does AutoPay run?'], { on: 1, wait: '@when' }) + d.server(96, 112, 180, 60, { on: 1, now: ['2@server', '2@sends'], wait: '@asks' }) + w.ar('M186,184 V254', [186, 266], { on: 2, wait: '@streams' }, NAVY, { a: 90 }) + w.txt(206, 230, 'many small messages', { on: 2, wait: '@many' }, { c: 'k' }) + w.ltag('The page', 96, 512, { on: 3, now: ['3@page'], wait: '@page' }) + w.tag('Each message has a name', 420, 512, { on: 3, now: ['3@name'], wait: '@name' });
    s += v.scene(v.shade('s5sh', 960, 80, .14) + v.glass('s5w', 1090, 192, '', { d: 90, r: 34, e: 10 }) + N.map(function (n) { return v.solid('s5' + n[0], n[1], W, 112, n[2], { d: 46, fs: 29, r: 16, sub: n[5] }); }).join(''), { on: 0 }, 's5z', [2600, '50% 52%']);
    s += w.txt(700, 520, 'How it ended, and which sources', { on: 6, now: [], wait: '@ended' }) + w.tag('First word: after about 0.1 seconds', 640, 580, { on: 7, now: ['7@first'], wait: '@first' }) + w.note(1184, 640, 'Three runs with a small model on our computer', { on: 7, wait: '@test' }, 'end');
    function rest(n) { v.move('s5sh', false, [[0, { x: 640, y: 492, z: -80 }]]); v.move('s5w', false, [[0, P]]); N.forEach(function (q, i) { v.move('s5' + q[0], false, [[0, n >= q[3] ? pos(i) : GONE]]); }); }
    var come = function (n) { N.forEach(function (q, i) { if (q[3] === n) v.move('s5' + q[0], true, v.slide(pos(i), L(n, q[4], 0), 760, -420)); }); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) come(4); }, 5: function (mv) { rest(5); if (mv) come(5); }, 6: function (mv) { rest(6); if (mv) come(6); }, 7: function () { rest(7); } } };
  };

  // step 6: the code of the page (shortened from ui/app.py), and the page
  S[6] = function () {
    var s = '', X = 96, W = 600, R = 724, V = 460, q = C.s, f = C.f, T = [['for event, data in ' + f('events') + '(question):', 1, '@looks', ['1@name']], ['    if event == ' + q('"status"') + ':', 2, '@status', ['2@status']], ['        status.' + f('update') + '(label=data[' + q('"text"') + '])', 2, '@line', ['2@line']], ['    elif event == ' + q('"sources"') + ':', 3, '@sources', ['3@sources']], ['        turn[' + q('"sources"') + '] = data', 3, '@wait', ['3@wait']], ['    elif event == ' + q('"token"') + ':', 3, '@token', ['3@token']], ['        yield data', 3, '@bubble', ['3@bubble']], ['    elif event == ' + q('"done"') + ':', 4, '@done', ['4@done']], ['        turn.' + f('update') + '(data)', 4, '@used', ['4@used']]];
    s += w.ide(X, 110, W, 402, 'ui/app.py', { on: 0 }, 'Python') + code(X, 188, W, T, 36) + w.note(X, 548, 'Shortened from the code of the lesson', { on: 1, wait: '@looks' });
    s += chat(R, 110, V, 402, { on: 0, now: ['1@page'] }) + t.ask(R + V - 20, 174, ['When does AutoPay run?'], { on: 0 }) + w.txt(R + 24, 262, 'Searching the help docs', { on: 2, wait: '@line' }, { c: 'k' }) + t.answer(R + 20, 284, ['AutoPay runs the business', 'day before. [2]'], { on: 3, now: ['3@bubble'], wait: '@bubble' }) + t.src(R + 20, 380, '[2] When AutoPay runs', { on: 5, now: ['5@source', '6@click'], wait: '@source' }) + w.note(R + 24, 456, 'The exact text of the help page opens', { on: 6, wait: '@opens' });
    return { s: s };
  };

  // step 7: the short question, the thread, the full question
  S[7] = function () {
    var s = '', P = { x: 640, y: 332, rx: -12, ry: -5 }, N = [['a', 'When does AutoPay run?', 'violet', '@last', -290, 420], ['b', 'It runs …', 'mint', '@six', 32, 200], ['c', 'And on weekends?', 'sky', '@six+400', 286, 280]], pos = function (i) { return v.on(P, { x: N[i][4], y: 6, z: -26 }); };
    s += t.ask(1184, 112, ['And on weekends?'], { on: 1, wait: '@and#2' }) + d.duo(96, 108, 560, 'Search: and on weekends?', 'The wrong help page', { on: 2, now: ['2@search'], wait: '@alone' }, '#C79C8C', { c: 'badt' }, { on: 2, wait: '@wrong' }) + w.ltag('Thread id: the name of this chat', 700, 196, { on: 3, now: ['3@thread'], wait: '@thread' });
    s += v.scene(v.shade('t7f', 900, 70, .14) + v.glass('t7w', 1010, 150, '', { d: 80, r: 30, e: 9 }) + N.map(function (n) { return v.solid('t7' + n[0], n[1], n[5], 80, n[2], { d: 42, fs: 27, r: 14 }); }).join(''), { on: 3, wait: '@sends' }, 't7z', [2600, '50% 44%']);
    s += k.llm(190, 480, .62, 'n7', { on: 4, now: ['4@model'], wait: '@model' }, 'Small model call') + w.ar('M262,486 H352', [364, 486], { on: 4, wait: '@writes' }, NAVY) + d.duo(380, 444, 804, 'When does AutoPay run on weekends?', '3 of 3 runs: the right help page', { on: 4, now: ['4@full', '5@question'], wait: '@full' }, '#7FA487', { c: 'okt' }, { on: 5, wait: '@found' });
    s += w.tag('It helps', 460, 590, { on: 6, now: ['6@helps'], wait: '@helps' }) + w.tag('It can also change a question', 760, 590, { on: 6, now: ['6@change'], wait: '@change' });
    function rest(n) { v.move('t7f', false, [[0, { x: 640, y: 412, z: -80 }]]); v.move('t7w', false, [[0, P]]); N.forEach(function (q, i) { v.move('t7' + q[0], false, [[0, n > 3 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) { N.forEach(function (q, i) { v.move('t7' + q[0], true, v.drop(pos(i), L(4, q[3].split('+')[0], 0) + i * 300, 620, 120)); }); } }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };

  // step 8: each word of the customer looks for its place in the new question
  S[8] = function () {
    var s = '', N = [['a', '1998', 200], ['b', 'football', 230], ['c', 'World', 200]], UP = function (i) { return { x: 330 + i * 270, y: 298, z: 0, rx: -14, ry: -5 }; }, P = { x: 640, y: 452, rx: -12, ry: -4 }, IN = function (i) { return v.on(P, { x: -270 + i * 270, y: 4, z: -26 }); };
    s += t.ask(1184, 112, ['Who won the 1998 football World Cup?'], { on: 1, wait: '@football' }) + d.duo(96, 108, 560, 'The new question of the model', 'When does AutoPay run if … ?', { on: 2, now: ['2@model', '2@autopay'], wait: '@model' }, '#C9B07F', { c: 'k' }, { on: 2, wait: '@autopay' }) + w.note(96, 226, 'The same in 3 of 3 runs', { on: 2, wait: '@three' });
    s += w.txt(96, 306, 'The words', { on: 4, off: '5@searches', wait: '@word' }, B) + v.scene(v.glass('q8w', 860, 130, '', { d: 74, r: 28, e: 9 }) + N.map(function (n) { return v.solid('q8' + n[0], n[1], n[2], 80, 'sky', { d: 42, fs: 28, r: 14 }) + v.solid('q8' + n[0] + 'x', n[1], n[2], 80, 'clay', { d: 42, fs: 28, r: 14 }); }).join(''), { on: 4, wait: 0 }, 'q8z', [2600, '50% 60%']);
    s += w.ltag('keeps_words()', 1000, 298, { on: 3, now: ['3@check'], wait: '@check' }) + w.txt(1080, 460, 'Search', { on: 5, wait: '@searches' }, B) + w.tag('Not in the new question', 640, 372, { on: 5, off: '5@searches', now: ['5@not'], wait: '@not' });
    s += t.answer(96, 552, ['I don’t know based on the Acme BillPay docs.'], { on: 6, now: ['6@know'], wait: '@bot' }) + w.tag('3 of 3 runs', 860, 574, { on: 6, now: ['6@nothing'], wait: '@nothing' });
    function rest(n) { v.move('q8w', false, [[0, P]]); N.forEach(function (q, i) { v.move('q8' + q[0], false, [[0, n === 4 ? UP(i) : n > 4 ? IN(i) : GONE]]); v.move('q8' + q[0] + 'x', false, [[0, GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) N.forEach(function (q, i) { v.move('q8' + q[0], true, v.drop(UP(i), L(4, '@word', 0) + i * 320, 620, 120)); }); },
      5: function (mv) { rest(5); if (!mv) return; var a = L(5, '@football', 0), b = L(5, '@searches', 0); N.forEach(function (q, i) { v.move('q8' + q[0] + 'x', true, [[0, GONE], [a, GONE], [a + 10, UP(i)], [b, UP(i)], [b + 10, GONE]]); v.move('q8' + q[0], true, [[0, UP(i)], [b, UP(i), v.IO], [b + 800 + i * 120, IN(i)]]); }); }, 6: function () { rest(6); } } };
  };
})();
