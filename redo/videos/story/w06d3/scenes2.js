/* Steps 10 to 16: more versions, a made-up answer, filters, the measure, when, dos and don'ts, the whole picture. The versions, the made-up text, the plan and the counts are from real runs of qwen3.5:4b. */
(function () {
  var k = KIT, S = k.S, t = k.g, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd;
  var REAL = 'Real runs of qwen3.5:4b';

  // step 10: four versions go to the search, and one merged list comes out
  S[10] = function () {
    var s = '', Q = [['My payment bounced. Will you try it again?', 'blue', 2, '@payment'], ['Payment declined troubleshooting', 'violet', 3, '@three'], ['Bounced check resolution steps', 'violet', 3, '@three+250'], ['Retry failed transaction instructions', 'violet', 3, '@three+500']];
    var a = k.d3({ id: 'k10a', P: { x: 362, y: 268, rx: -7, ry: 12 }, W: 540, H: 322, g: { d: 76 }, title: 'One question, four versions', cam: [2400, '30% 40%'], items: Q.map(function (q, i) { return { k: 'q' + i, t: q[0], w: 484, h: 54, c: q[1], f: { d: 42, r: 14, fs: 21.8 }, x: 0, y: -68 + i * 63, z: -10, dx: -280, path: [[q[2], 'slide', L(q[2], q[3], 100), 700], [4, 'hop', L(4, '@version', 0) + i * 160]] }; }) });
    var N = [['Returned fee', 'Returned fee'], ['No retry', 'No retry'], ['Payment methods', 'AutoPay after'], ['Security', 'Why it fails']], items = [];
    N.forEach(function (n, i) { items.push({ k: 'o' + i, t: (i + 1) + '. ' + n[0], w: 296, h: 54, c: i < 2 ? 'mint' : 'slate', f: { d: 42, r: 14, fs: 23 }, x: 0, y: -68 + i * 63, z: -10, up: 120, path: [[2, 'drop', L(2, '@returned', 0) + i * 110, 600]].concat(i > 1 ? [[7, 'out', L(7, '@more', 300)]] : []) }); if (i > 1) items.push({ k: 'n' + i, t: (i + 1) + '. ' + n[1], w: 296, h: 54, c: 'mint', f: { d: 42, r: 14, fs: 23 }, x: 0, y: -68 + i * 63, z: -10, dx: 260, path: [[7, 'slide', L(7, '@more', -100) + i * 160, 640]] }); });
    var b = k.d3({ id: 'k10b', P: { x: 992, y: 268, rx: -7, ry: -14 }, W: 352, H: 322, g: { d: 76 }, title: 'The first four places', cam: [2400, '76% 40%'], items: items });
    s += a.s + b.s + t.ar('M664,268 H770', [782, 268], { on: 4, now: ['4@search'], wait: '@search' }) + t.mid(722, 250, 'merge', { on: 4, now: ['4@merge'], wait: '@merge' }, B);
    s += t.duo(96, 468, 532, 'Customers write: bounced', 'All help texts say: returned', { on: 1, now: ['2@bounced'], wait: '@words' }, RED, 0, { on: 2, wait: '@returned' }) + t.duo(652, 468, 532, 'On many lists?', 'Then the text goes to the top', { on: 5, now: ['5@many'], wait: '@text' }, '#8DA3C4', 0, { on: 5, wait: '@top' });
    s += part(label(640, 590, 'Multi-query = many questions, one list'), { on: 6, now: ['6@multi'], wait: '@multi' }) + t.note(1184, 634, REAL + '. Green: the right page', { on: 3, wait: '@write' }, 'end');
    return { s: s, dy: 2, go: k.both(a.go, b.go) };
  };

  // step 11: a made-up text finds the real one
  S[11] = function () {
    var s = '', X = 96, a = 'M592,', FK = ['“... a standard fee of $25 will be', 'applied to any payment received', 'after the 5th business day ...”'];
    s += part(k.msg(X, 116, ['fees?'], { fill: '#DCE5F4' }).s, KP({ on: 0, now: ['1@fees', '2@word'] })) + t.txt(X + 120, 147, 'One word', { on: 1, now: ['1@one'], wait: '@one' }, B);
    s += t.paper(X, 186, 496, 216, 'Made up by the model', RED, { on: 2, now: ['2@guesses'], wait: '@model' }); FK.forEach(function (l, i) { s += t.txt(X + 28, 288 + i * 38, l, { on: i ? 3 : 2, wait: i ? '@wrote+' + i * 200 : '@guesses' }); });
    s += t.paper(688, 186, 496, 216, 'Real: late-fees.md', '#7FA487', { on: 3, now: ['4@finds'], wait: '@real' }) + t.txt(716, 288, 'Fee amount', { on: 3, wait: '@real' }, B) + t.txt(716, 326, 'The late fee is $30.', { on: 3, wait: '@thirty' });
    s += t.ar('M600,294 H664', [676, 294], { on: 4, now: ['4@similar'], wait: '@similar' }, GREEN) + t.mid(640, 276, 'similar', { on: 4, wait: '@similar' }, t.G);
    s += t.duo(X, 414, 532, 'Its numbers can be wrong', '$25 here, and $30 in the real text', { on: 3, now: ['3@twenty'], wait: '@twenty' }, RED, 0, { on: 3, wait: '@thirty' }) + t.duo(652, 414, 532, 'Its words are close', 'So the search finds the real text', { on: 4, now: ['4@meaning'], wait: '@meaning' }, '#7FA487', 0, { on: 4, wait: '@finds' });
    s += t.duo(X, 519, 532, 'HyDE', 'Hypothetical: the document is not real', { on: 5, now: ['5@hyde'], wait: '@called' }, NAVY, 0, { on: 5, wait: '@hypothetical' }) + t.duo(652, 519, 532, 'Only for the search', 'Never show it, never use it as a source', { on: 6, now: ['6@never'], wait: '@never' }, RED, 0, { on: 6, wait: '@show' });
    s += t.note(1184, 638, REAL + ', shortened', { on: 3, wait: '@wrote' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 12: the filter takes rows out
  S[12] = function () {
    var s = '', X = 96, R = [['bill-01', 'Mar 2026', '$212.40', 1], ['bill-02', 'Mar 2026', '$64.10', 0], ['bill-03', 'Mar 2026', '$240.00', 1], ['bill-04', 'Mar 2025', '$230.75', 0]];
    s += part(k.msg(X, 108, ['bills from last March over $200'], { fill: '#DCE5F4' }).s, KP({ on: 0, now: ['2@customer'] })) + t.txt(X + 420, 124, 'bills = a word for the search', { on: 2, now: [], wait: '@bills' }) + t.txt(X + 420, 158, 'March, $200 = filters', { on: 3, now: ['3@filters'], wait: '@filters' }, B);
    s += t.ide(X, 194, 500, 236, 'The plan of the model', { on: 4, now: ['4@plan'], wait: 0 });
    [['{ ' + C.s('"query"') + ': ' + C.s('"bills"') + ',', '@bills', '4@bills'], ['  ' + C.s('"date_from"') + ': ' + C.s('"2026-03-01"') + ',', '@first', '4@first'], ['  ' + C.s('"date_to"') + ':   ' + C.s('"2026-03-31"') + ',', '@last', '4@last'], ['  ' + C.s('"min_amount"') + ': ' + C.n('200') + ' }', '@amount', '4@amount']].forEach(function (l, i) { s += t.src(X + 12, 272 + i * 38, 476, i + 1, l[0], { on: 4, now: [l[2]], wait: l[1] }); });
    var d = k.d3({ id: 'k12', P: { x: 900, y: 324, rx: -7, ry: -13 }, W: 540, H: 236 + 24, g: { d: 70 }, title: 'The bills', cam: [2400, '72% 40%'], items: R.map(function (r, i) { return { k: 'r' + i, t: r[0] + ' &ensp; ' + r[1] + ' &ensp; ' + r[2], w: 480, h: 42, c: 'sky', c2: r[3] ? 'mint' : 'slate', f: { d: 34, r: 12, fs: 23 }, x: 0, y: -52 + i * 50, z: -10, path: [[0], [6, 'hop', L(6, '@checks', 0) + i * 200, 760, 0, 1]] }; }) });
    s += d.s;
    s += t.duo(X, 480, 532, 'Give it the date of today', 'Or it cannot know which March', { on: 5, now: ['5@today'], wait: '@date' }, '#8DA3C4', 0, { on: 5, wait: '@march' }) + t.duo(652, 480, 532, 'Your code checks each value', 'And it decides whose bills these are', { on: 6, now: ['6@checks', '6@decides'], wait: '@code' }, '#7FA487', 0, { on: 6, wait: '@whose' });
    s += t.note(1184, 608, 'Real plan of qwen3.5:4b. The bills are made up', { on: 4, wait: '@plan' }, 'end');
    return { s: s, dy: 8, go: d.go };
  };

  // step 13: four ways, four questions
  S[13] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 470, X + 850], bar = function (n, b, wd, bad) { return function (y) { var r = ''; for (var i = 0; i < 4; i++) r += '<rect x="' + (CC[1] + i * 58) + '" y="' + (y - 17) + '" width="50" height="34" rx="9" fill="' + (i < n ? '#CFE8DA' : '#F0D2C8') + '"/>' + (i < n ? k.tick(CC[1] + 25 + i * 58, y) : k.xmark(CC[1] + 25 + i * 58, y)); return part(r + text(CC[1] + 246, y + 8, n + ' of 4', B), KP({ on: b, now: [b + wd], wait: wd })); }; };
    s += t.grid(X, 104, W, 54, 68, CC, [['The search gets', { on: 0 }], ['Right text found', { on: 2, wait: '@four' }], ['Calls to a model', { on: 2, wait: '@four+200' }]], [
      [['The words as typed', { on: 2, now: ['3@typed'], wait: '@tries' }, B, 380], bar(3, 3, '@three'), ['None', { on: 3, wait: '@three' }]],
      [['The full question', { on: 0, now: ['1@full', '3@full'] }, B, 380], bar(4, 3, '@all'), ['1', { on: 3, wait: '@all' }]],
      [['Three more versions', { on: 2, now: ['4@versions'], wait: '@tries+250' }, B, 380], bar(3, 4, '@three#2'), ['1 more', { on: 4, wait: '@three#2' }]],
      [['A made-up answer', { on: 2, wait: '@tries+500' }, B, 380], bar(4, 4, '@other'), ['1 more', { on: 4, wait: '@other' }]]], { on: 0 });
    s += t.duo(X, 454, 340, 'A study from 2024', '11 methods, 24 models', { on: 5, now: ['5@study'], wait: '@study' }, NAVY, 0, { on: 5, wait: '@eleven' }) + t.duo(456, 454, 354, 'Weak search models', 'The methods helped', { on: 5, now: ['5@weak'], wait: '@helped' }, '#7FA487', t.G, { on: 5, wait: '@helped' }) + t.duo(830, 454, 354, 'Strong search models', 'Often worse', { on: 6, now: ['6@strong'], wait: '@strong' }, RED, t.BAD, { on: 6, wait: '@worse' });
    s += part(label(640, 586, 'Measure each trick with your own questions'), { on: 6, now: ['6@measure'], wait: '@measure' }) + t.note(1184, 634, 'Our test: 4 questions. Study: Weller and others', { on: 3, wait: '@finds' }, 'end');
    return { s: s, dy: 2 };
  };

  // step 14: which step for which question
  S[14] = function () {
    var s = '', A = [['Is it a follow-up in a chat?', 'how much is it?', 'Yes', 'Write the full question', 'Always, before the search', 2, 2, '@chat', '@write', '@first'], ['A date, an amount, a name?', 'bills over $200', 'Yes', 'Make a filter from it', 'And check it in your code', 3, 3, '@amount', '@filter', '@from'], ['Do people use other words?', 'bounced, returned', 'Yes', 'Try more versions', 'And measure if it helps', 4, 4, '@words', '@try', '@measure']]; A.n0 = 2;
    [['A help bot', 'Questions about bills', '@help'], ['A shop', 'And in blue?', '@shop'], ['A coding assistant', 'Where is this used?', '@coding']].forEach(function (q, i) { s += t.duo(420, 130 + i * 150, 440, q[0], q[1], { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }, '#8DA3C4'); });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Long and clear already?', 'Send it as it is, and save the call', { on: 5, now: ['5@clear'], wait: '@already' }, '#8E9F66', 0, { on: 5, wait: '@send' });
    return { s: s, dy: 6 };
  };

  // step 15: dos and don'ts
  S[15] = function () {
    return { s: t.dos([
      ['Write both questions into the log', 'A wrong subject is easy to see', 1, '@log', '@because'],
      ['Send only the last messages', 'An old subject can come back', 2, '@last', '@because'],
      ['Test with short questions', 'They are the hard ones', 3, '@short', '@because']], [
      ['Show the new question in the chat', 'The customer did not write it', 4, '@show', '@because'],
      ['Use a made-up answer as a source', 'Its facts are guesses', 5, '@source', '@because'],
      ['Add all tricks at once', 'Each one is one more call', 6, '@tricks', '@because']]), dy: 30 };
  };

  // step 16: the whole picture, and one thing to do
  S[16] = function () {
    var T = { rx: -11 }, at = function (x, m) { return Object.assign({ x: x, y: 196, z: 0 }, T, m); }, s = '', TY = 416, X = 96;
    var d = k.d3({ id: 'k16', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'c', t: k.signed('message', 'Chat', 30), sub: 'how much is it?', w: 212, h: 104, c: 'sky', f: { d: 50, r: 18 }, at: at(206), path: [[0], [2, 'hop', L(2, '@types', 0)]] },
      { k: 'n', t: k.signed('llm', 'New step', 30), sub: 'Full question', w: 212, h: 104, c: 'violet', f: { d: 50, r: 18 }, at: at(494), up: 120, path: [[2, 'drop', L(2, '@step', 0), 760]] },
      { k: 's', t: k.signed('find', 'Search', 30), sub: 'Debit card: $3', w: 212, h: 104, c: 'blue', f: { d: 50, r: 18 }, at: at(782), path: [[0], [3, 'hop', L(3, '@search', 0)]] },
      { k: 'm', t: k.signed('answer', 'Answer', 30), sub: '$3 per payment', w: 212, h: 104, c: 'mint', f: { d: 50, r: 18 }, at: at(1070), up: 120, path: [[3, 'drop', L(3, '@answers', 0), 760]] }] });
    s += d.s + t.ar('M324,196 H364', [376, 196], { on: 2, wait: '@reads' }) + t.ar('M612,196 H652', [664, 196], { on: 2, wait: '@full' }) + t.ar('M900,196 H940', [952, 196], { on: 3, wait: '@model' }, GREEN);
    s += t.txt(388, 300, 'Reads the last messages', { on: 2, now: [], wait: '@reads' }, t.GREY) + t.txt(690, 300, 'Sees only this line', { on: 3, now: [], wait: '@finds' }, t.GREY);
    s += t.paper(X, TY - 70, 1088, 224, 'Your turn: ten short questions from your log', NAVY, { on: 4, now: [], wait: 0 });
    [['1. Search as typed', 'Read the first four texts', 5, '@typed', '@search'], ['2. Search in full', 'Write the question by hand', 5, '@full', '@hand'], ['3. More found?', 'Then add the step', 6, '@find', '@add']].forEach(function (q, i) { var x = 124 + i * 356; s += part('<rect class="hl" x="' + (x - 12) + '" y="' + (TY + 14) + '" width="346" height="96" rx="9"/>' + text(x, TY + 52, q[0], B), KP({ on: q[2], now: [q[2]], wait: q[3] })) + t.txt(x, TY + 90, q[1], { on: q[2], wait: q[4] }, t.GREY); });
    s += part(label(640, 606, 'Wrong answer? Look first at what the search got'), { on: 6, now: ['6@wrong'], wait: '@wrong' });
    return { s: s, dy: 6, go: d.go };
  };
})();
