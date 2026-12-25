/* Steps 1 to 8: the question of the manager, the choice, the adapter, the slow word, the doctor, who is who, the three stages, the pairs. */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED;
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', PALE = '#EEF0F4';
  var W = k.w11 = { BOSS: { top: '#3E4A63', topD: '#303A50', hair: '#6E6A6B', cut: 'short', wears: 'blazer', pants: '#4A4F5E', pantsD: '#3B404D' }, DOC: { coat: 1, steth: 1, hair: '#7E7A78', cut: 'bob', pants: '#53606F', pantsD: '#434E5B' }, USER: { top: '#B4705A', topD: '#965944', hair: '#3A2E28', cut: 'short', pants: '#4E5A52', pantsD: '#3F4942' } };
  W.LES = ['Open or closed', 'Running locally', 'Fine-tune or not', 'LoRA', 'The data', 'The build', 'Images and audio', 'Serving speed', 'KV cache blocks', 'Long context'];
  W.th = function (x, y, z, name, o) { return k.part(k.halo(x, y, 26 * z, 13 * z) + k.draw(name, x, y, z, {}), t.KP(o)); };
  // a file with a title
  W.file = function (x, y, s, o, c) { return k.part('<rect class="hl" x="' + (x - 34) + '" y="' + (y - 6) + '" width="68" height="84" rx="10"/><path d="M' + (x - 28) + ',' + y + ' h40 l16,16 v56 h-56 Z" fill="#fff" stroke="' + (c || NAVY) + '" stroke-width="1.8" stroke-linejoin="round"/><path d="M' + (x + 12) + ',' + y + ' v16 h16" fill="none" stroke="' + (c || NAVY) + '" stroke-width="1.8"/>' + k.text(x, y + 52, s, { a: 'middle', s: 'font-weight:650' }), t.KP(o)); };

  S[1] = function () {
    var s = t.person('Olivia', 160, 300, 1.55, A(['1@olivia', '5@olivia', '9@olivia'])) + t.person(W.BOSS, 1120, 300, 1.55, A(['1@manager', '4@manager']), { flip: 1 }, 'Manager');
    s += t.msg(690, 116, ['Do we run our own model?'], O(2, '@run'), { fill: '#DCE5F4' }) + t.msg(690, 186, ['Do we fine-tune it?'], O(2, '@fine'), { fill: '#DCE5F4' });
    s += t.tag('Three minutes', 640, 300, N(4, '@three', ['8@three'])) + t.tag('Read the notes: no test', 370, 146, N(6, '@tests')) + t.tag('Answer from memory', 370, 212, N(7, '@memory', ['8@answer']));
    s += W.LES.map(function (q, i) { var x = 96 + (i % 5) * 220, y = 414 + Math.floor(i / 5) * 76; return t.sheet(x, y, 208, 60, { on: 0, now: ['3@ten'] }) + t.b(x + 104, y + 38, q, A(), 'middle'); }).join('');
    s += t.b(96, 392, 'Ten lessons', A()) + t.tag('Answer along', 640, 604, N(9, '@along'));
    return { s: s };
  };

  S[2] = function () {
    var s = t.card(96, 112, 330, ['1. The license', 'What may you do with it?'], A(['2@license']), BLUE) + t.card(475, 112, 330, ['2. Her own cases', 'Open against closed'], A(['1@choice', '2@cases']), BLUE) + t.card(854, 112, 330, ['3. A good prompt', 'Measure it first'], A(['4@prompt']), BLUE);
    s += t.h(438, 463, 159, A()) + t.h(817, 842, 159, A());
    s += t.tag('Before the training', 1019, 246, N(3, '@training'));
    s += t.paper(96, 288, 520, 276, 'It needs facts', TEAL, A(['5@facts'])) + t.msg(124, 366, ['What is the late fee?'], A(['5@facts']), { fill: '#DCE5F4' }) + t.h(396, 448, 390, O(5, '@documents')) + W.file(490, 352, 'Fee', N(5, '@documents'), TEAL) + t.b(124, 484, 'Give it documents to read', O(5, '@documents')) + t.ltag('RAG', 124, 526, N(6, '@rag'));
    s += t.paper(664, 288, 520, 276, 'It needs a habit', PLUM, A(['7@habit'])) + ['fees', 'autopay', 'fraud'].map(function (q, i) { return t.ltag(q, 692 + [0, 84, 206][i], 392, { on: 0, now: ['7@fixed'] }); }).join('') + t.b(692, 484, 'Always one of these labels', O(7, '@labels')) + t.ltag('Fine-tuning', 692, 526, N(7, '@tuning'));
    s += t.note(96, 604, 'Example question and labels', A());
    return { s: s };
  };

  S[3] = function () {
    var s = t.sheet(96, 112, 480, 330, A()) + t.b(120, 150, 'Her own model', A()) + t.net(226, 280, 1.15, 'n3', A(['1@model', '4@model']), 0) + t.ltag('Stays the same', 120, 408, N(1, '@not'));
    s += t.paper(350, 218, 206, 116, 'Adapter', GREEN, N(2, '@adapter')) + t.txt(374, 316, 'small, trained', O(2, '@top'));
    s += t.paper(700, 112, 484, 190, 'The rows for the training', TEAL, N(3, '@rows')) + ['No copies', 'No test messages'].map(function (q, i) { return t.badge(738, 208 + i * 50, 1, O(3, i ? '@test' : '@copies')) + t.txt(764, 216 + i * 50, q, O(3, i ? '@test' : '@copies')); }).join('') + t.h(690, 572, 250, O(3, '@clean'));
    s += t.box(700, 372, 210, 'Server', 'serve', A(['4@serves'])) + t.h(588, 688, 402, O(4, '@serves')) + [0, 1, 2, 3].map(function (i) { return k.solid(k.draw('Figure', 968 + i * 62, 430 + (i % 2) * 8, 1.05, [k.CAST.Nina, k.CAST.Leo, k.CAST.Alice, k.CAST.Sam][i]), O(5, L(5, '@people') + i * 130), ''); }).join('') + t.tag('Memory and speed: how many?', 1000, 496, N(5, '@memory'));
    s += t.tag('RAG for facts', 340, 570, N(7, '@facts')) + t.tag('Training for habits', 600, 570, N(7, '@habits')) + t.tag('Say it aloud, with reasons', 340, 506, N(6, '@aloud'));
    return { s: s };
  };

  S[4] = function () {
    var X = 430, s = t.person(W.USER, 160, 420, 1.6, A(['1@customer']), { pose: 'phone' }, 'A customer') + t.msg(96, 124, ['Why is my bill', 'so high?'], A(), { fill: '#DCE5F4' }) + t.tag('Waits for the first word', 226, 520, N(1, '@waits'));
    s += t.b(X, 140, 'One request', A()) + t.bar(X, 164, 754, 92, '#E3CBA8', { on: 0, now: ['1@waits', '3@change'], off: '6@three' }, 'The whole wait: where is the time?', '#1F2A44') + [['1. Queue', 'It waits', 150, '@queue', BLUE], ['2. Read', 'The whole prompt', 330, '@reads', NAVY], ['3. Write', 'Word by word', 250, '@writes', SAGE]].reduce(function (a, q) { var x = a[0], w = q[2]; return [x + w + 12, a[1] + t.bar(x, 164, w, 92, PALE, O(6, '@three', '7' + q[3]), q[0], '#1F2A44') + t.bar(x, 164, w, 92, q[4], N(7, q[3]), q[0], q[4] === NAVY ? '#fff' : '#1F2A44') + t.txt(x + 4, 292, q[1], O(7, q[3]))]; }, [X, ''])[1];
    s += t.tag('Three stages', 1110, 134, N(6, '@three')) + t.person('Olivia', 560, 480, 1.5, A(['3@olivia', '4@she', '5@she'])) + t.tag('What first?', 790, 390, { on: 2, wait: '@guess', now: [2, 3], off: 4 }) + t.ltag('Changes nothing yet', 680, 390, N(4, '@nothing')) + t.ltag('Measures the time of each stage', 680, 452, N(5, '@measures', ['7@waits']));
    s += t.note(430, 600, 'Example request', A());
    return { s: s };
  };

  S[5] = function () {
    var g = { x: 336, y: 356, f: 1.34 }, s = t.room('Clinic', g, 104, 66, A()) + t.who('Olivia', g, -46, -10, A(['1@olivia', '2@headache', '6@olivia'])) + t.who(W.DOC, g, 26, -2, A(['1@doctor', '3@doctor', '4@she', '5@she']), { flip: 1 });
    s += k.part(k.label(150, 560, 'Olivia', t.at(g, -46, -10, -3)), A(['1@olivia', '2@she'])) + k.part(k.label(540, 560, 'Doctor', t.at(g, 26, -2, -3)), A(['1@doctor', '3@doctor'])) + t.tag('Headache', 336, 602, N(2, '@headache'));
    s += t.paper(690, 108, 494, 236, 'First she measures', TEAL, N(4, '@measures')) + [['1. Blood pressure', 'normal', '4@pressure', 1], ['2. Neck', 'normal', '4@neck', 1], ['3. Water today', 'one coffee', '5@water', 0]].map(function (q, i) { var y = 212 + i * 50, b = +q[2][0], w = q[2].slice(1); return t.txt(714, y, q[0], O(b, w)) + t.b(1118, y, q[1], i === 2 ? N(6, '@coffee') : O(b, L(b, w) + 500), 'end') + t.badge(1152, y - 8, q[3], i === 2 ? O(6, '@only') : O(b, L(b, w) + 500)); }).join('');
    s += W.th(800, 530, 3, 'PillBox', A(['2@pill', '7@pill'])) + t.tag('Strong pill: not yet', 810, 600, N(3, '@nothing', ['7@stays'])) + W.th(1070, 536, 3.2, 'WaterGlass', N(7, '@glass')) + t.tag('The repair', 1070, 600, N(7, '@repair'));
    return { s: s, dy: -6 };
  };

  S[6] = function () {
    var y = [176, 300, 424, 548], s = t.b(96, 120, 'At the doctor', A()) + t.b(690, 120, 'With your model', A());
    s += t.person('Olivia', 150, y[0] + 48, 1.1, A(['1@headache']), {}, 0) + k.part('<g transform="translate(150 ' + y[1] + ')"><rect x="-32" y="-42" width="64" height="84" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + [-24, 0, 24].map(function (v) { return '<path d="M-22,' + v + ' l4,5 l8,-10" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M0,' + v + ' h20" stroke="#B9C5DA" stroke-width="4" stroke-linecap="round"/>'; }).join('') + '</g>', t.KP(A())) + W.th(150, y[2] + 32, 1.9, 'WaterGlass', A(['3@glass'])) + W.th(150, y[3] + 26, 1.8, 'PillBox', A(['4@pill']));
    s += [['The headache', 1, '@headache', '@slow', 'The slow first word'], ['The three checks', 2, '@checks', '@stages', 'The three stages'], ['The glass of water', 3, '@glass', '@repair', 'The repair for the cause'], ['The strong pill', 4, '@pill', '@computer', 'A bigger computer']].map(function (q, i) { return t.ltag(q[0], 260, y[i], A([q[1] + q[2]])) + t.h(500, 664, y[i], O(q[1], q[3])) + t.ltag(q[4], 690, y[i], N(q[1], q[3])); }).join('');
    s += [0, 1, 2].map(function (i) { return t.bar(914 + i * 90, y[1] - 20, 82, 40, [BLUE, NAVY, SAGE][i], O(2, L(2, '@stages') + i * 150)); }).join('');
    s += t.txt(690, y[3] + 56, 'It costs money, and the cause stays', O(4, '@money')) + t.badge(956, y[3], 0, O(4, '@still')) + t.badge(1006, y[2], 1, O(3, '@fits'));
    return { s: s };
  };

  var table = function (y0, h, X, head, rows, H) {
    var s = t.sheet(96, y0, 1088, h, A()) + head.map(function (q, i) { return t.b(X[i], y0 + 42, q, A()); }).join('') + t.line('M96,' + (y0 + 62) + ' H1184', A());
    rows.forEach(function (r, i) { var y = y0 + 126 + i * H; var tall = r.c.some(function (c) { return Array.isArray(c[0]); }) ? 78 : 44;      // a row with two lines of text needs a higher band
      s += t.row(96, y, 1088, '', '', A(r.hot || []), 0, tall) + r.c.map(function (c, j) { var two = Array.isArray(c[0]) ? c[0] : [c[0]]; return two.map(function (z, n) { return t[j === 2 ? 'b' : 'txt'](X[j], y + (two.length > 1 ? n * 34 - 17 : 0), z, c[1]); }).join(''); }).join('') + (i ? t.line('M120,' + (y - 8 - H / 2) + ' H1160', A(), '#E3E7EF') : ''); });
    return s;
  };

  S[7] = function () {
    var s = table(112, 402, [120, 480, 800], ['What she measures', 'Where the time goes', 'What she changes'], [
      { hot: ['1@queue'], c: [['The queue is long', A()], ['It waits', O(1, '@long')], ['More capacity', O(1, '@capacity')]] },
      { hot: ['2@prompt', '3@prompt'], c: [['No queue, a long prompt', A()], ['It reads the prompt', O(2, '@reading')], [['A shorter prompt, or', 'reuse the same start'], O(3, '@shorter')]] },
      { hot: ['4@word', '5@smaller'], c: [['Each later word is slow', A()], ['It waits for its memory', O(4, '@memory')], ['Smaller weights', O(5, '@smaller')]] }], 104);
    return { s: s + t.tag('Measure first, then change one stage', 640, 574, A(['1@queue'])), dy: 10 };
  };

  S[8] = function () {
    var s = table(112, 402, [120, 460, 812], ['Symptom', 'Cause', 'Repair'], [
      { hot: ['2@rambles', '3@format'], c: [['The trained model rambles', A()], [['Another prompt format', 'than in the training'], O(3, '@differs')], ['Use the same format', O(3, L(3, '@training') + 500)]] },
      { hot: [], c: [[['Good on its rows, bad', 'on new messages'], A()], ['It learned the rows by heart', O(1, '@pairs')], ['Less training, more varied rows', O(1, L(1, '@pairs') + 300)]] },
      { hot: [], c: [[['It ignores the start', 'of a long text'], A()], ['The text was cut', O(1, L(1, '@pairs') + 150)], ['A larger context', O(1, L(1, '@pairs') + 450)]] }], 104);
    return { s: s + t.tag('Find the symptom', 440, 574, N(4, '@symptom')) + t.h(560, 644, 574, O(4, '@change')) + t.tag('Change only that stage', 790, 574, N(4, '@only')), dy: 10 };
  };
})();
