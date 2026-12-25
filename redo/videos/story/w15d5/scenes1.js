/* Steps 1 to 9: the app and its services, the fire drill, one fault, the normal result, no answer, an empty answer, the blocked door, the crash, the bookmark. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, tok = k.tok;
  var app = function (p, H) { return h.win(270, 176, 330, H || 270, 'The app of Mia', 'chat', p); };
  var links = function (w) { return [0, 1, 2].map(function (i) { var y = 177 + i * 158, m = [236, 311, 386][i]; return h.ar('M612,' + m + ' H690 ' + (i === 1 ? 'V' + y : 'V' + y) + ' H774', [786, y], w[i], { a: 0 }); }).join(''); };
  S[1] = function () {
    var s = h.person('Mia', 160, 420, 1.45, o(0, '1@mia 5@mia'), {}) + app(o(0, '1@app 5@app'));
    s += h.txt(296, 262, 'Report: payment', o(0, '')) + h.txt(296, 294, 'that came back', o(0, '')) + h.skel(300, 330, [230, 180, 250, 140], o(0), '#D3D8E3', 26);
    s += h.serv(0, o(0, '2@bill')) + h.serv(1, o(0, '2@rules')) + h.serv(2, o(0, '2@words')) + links([o('2@bill'), o('2@rules'), o('2@words')]);
    [0, 1, 2].forEach(function (i) { s += h.badge(1152, 150 + i * 158, 1, { on: 3, wait: k.when(3, '@each') + i * 180 }); });
    s += h.tag('slow?', 1118, 208, o('4@slow', '.')) + h.tag('crash?', 435, 480, o('4@crash', '.')) + h.tag('old text?', 1100, 366, o('4@old', '.')) + h.tag('What does the app do then?', 400, 560, o('5@what', '.'));
    return { s: s };
  };
  var hallTags = function (a) { return h.tag('Door A', 250, 612, a); };
  S[2] = function () {
    var X = 760, W = 424, s = h.hall(o(0), {}) + h.pic('', o(0));
    s += part(k.draw('SchoolHall', 372, 408, 1.3, { a: 'tape' }), KP(o('3@blocks')));
    s += h.kids([[-10, -34], [24, -40], [58, -46], [92, -52]], o(0, '1@children 4@class'), {}) + h.man(h.TEACH, -62, 0, o(0, '3@teacher'), {});
    s += h.tag('Teacher', 190, 600, o(0, '3@teacher')) + h.tag('The class', 330, 600, o(0, '1@children 4@class'));
    s += h.card(X, 150, W, ['Do all the children', 'come out in a fire?'], o(0, '1@question 1@fire')) + h.card(X, 276, W, ['The fire drill', 'one door is blocked on purpose'], o('3@drill', '3@drill 3@door'), C.teal) + h.card(X, 402, W, ['Look', 'what does the class do?'], o('4@see', '.'), C.sand) + h.card(X, 528, W, ['Only one door', 'so the cause is clear'], o('5@only', '.'), h.RED);
    return { s: s };
  };
  S[3] = function () {
    var s = h.person('Mia', 160, 400, 1.45, o(0, '1@mia 2@she'), {}) + app(o(0, '1@app 3@app'), 210) + h.txt(296, 262, 'Report: payment', o(0, '', 3)) + h.txt(296, 294, 'that came back', o(0, '', 3)) + h.txt(296, 262, 'does not know', o('3@know')) + h.txt(296, 294, 'about the fault', o('3@know'));
    s += h.serv(0, o(0, '3@service')) + h.serv(1, o(0, '')) + h.serv(2, o(0, '')) + h.wrap(0, o('2@breaks')) + h.tag('Fault', 1118, 208, o('2@fault', '2@fault 3@fault'));
    s += h.wrap(1, o('4@two', '', 5)) + h.tag('Which one was it?', 990, 610, o('4@which', '.', 5));
    s += h.card(96, 512, 600, ['6 cases × 2 = 12 runs', 'first with no fault, then with each fault'], o('5@six', '.'), C.teal);
    return { s: s };
  };
  S[4] = function () {
    var s = h.paper(96, 112, 700, 380, 'No fault: 12 runs', C.teal, o(0, '1@normal')), i;
    for (i = 0; i < 12; i++) { var x = 180 + (i % 6) * 106, y = 246 + Math.floor(i / 6) * 106; s += h.sq(x, y, 78, null, o(0)); s += i < 10 ? h.sq(x, y, 78, 1, { on: 2, wait: k.when(2, '@ten') + i * 60 }) : part('<rect x="' + (x - 39) + '" y="' + (y - 39) + '" width="78" height="78" rx="8" fill="#F3E9DA" stroke="#C9B08F" stroke-width="1.6"/><path d="M' + (x - 9) + ',' + (y - 14) + ' v28 M' + (x + 9) + ',' + (y - 14) + ' v28" stroke="#8A6F46" stroke-width="5" stroke-linecap="round"/>', KP(o('2@two'))); }
    s += h.b(122, 456, '10 solved', o('2@ten')) + h.b(770, 456, '2 stopped', o('2@two'), 'end');
    s += h.person('Mia', 1090, 300, 1.5, o(0, '3@person 5@mia'), {}) + h.msg(0, 150, ['I take this case.'], o('3@takes', '.'), { right: 1040 }) + h.tag('Reason: ...', 930, 262, o('3@reason', '.'));
    s += h.card(832, 392, 352, ['Wrong reports out: 0'], o('4@no', '4@no 5@number'), GREEN) + h.tag('Mia looks here first', 1008, 508, o('5@first', '.')) + h.note(96, 540, '6 cases, 2 runs for each', o(0));
    return { s: s };
  };
  S[5] = function () {
    var s = app(o(0, '2@app'), 250), y = 177;
    s = h.win(96, 176, 330, 250, 'The app of Mia', 'chat', o(0, '2@app 4@run'));
    s += h.serv(0, o(0, '1@bill')) + h.wrap(0, o('1@fault')) + h.serv(1, o(0, '')) + h.serv(2, o(0, '5@model'));
    s += h.ar('M438,220 H774', [786, 220], o('2@waits')) + h.tag('5 seconds', 612, 192, o('2@five', '.')) + h.ar('M438,300 H700 V236', [700, 224], o('2@more'), { a: -90 }) + h.tag('5 seconds more', 570, 330, o('2@more', '.'));
    s += h.tag('It only reads', 612, 384, o('3@safe', '.')) + h.tag('no answer', 1096, 208, o('1@answer', '1@answer 4@nothing'));
    s += h.txt(122, 262, 'asks for the bill', o(0, '', 4)) + h.txt(122, 262, 'The run stops', o('4@stops')) + h.skel(126, 298, [200, 150], o('4@stops'), '#E3B9AD', 26);
    s += h.card(96, 470, 640, ['get_bill gave no answer in 5 s.', 'the reason on the screen'], o('4@reason', '4@reason'), h.RED) + h.tag('Calls: 0', 1118, 524, o('5@never', '.')) + h.tag('Tokens: 0', 416, 610, o('6@tokens', '.'));
    return { s: s };
  };
  S[6] = function () {
    var s = h.win(96, 112, 420, 200, 'Bill service', 'chat', o(0, '1@service')) + h.b(122, 218, 'status: ok', o('1@okay')) + h.txt(122, 262, 'data: nothing', o('1@no'));
    s += h.ar('M528,212 H592', [604, 212], o('2@app')) + h.paper(616, 112, 568, 200, 'The app', C.teal, o('2@app', '.'));
    [['The bill is empty', '2@empty'], ['Try again', '2@tries'], ['Stop', '2@stops']].forEach(function (q, i) { s += h.b(642, 212 + i * 38, (i + 1) + '. ' + q[0], o(q[1])); });
    s += h.txt(1158, 288, 'returned no data', o('2@stops'), { a: 'end' });
    s += h.person('Mia', 150, 510, 1.4, o(0, '3@mia'), {}) + h.paper(260, 356, 440, 200, '"No record"', C.sand, o('4@no', '4@record 5@record')) + h.txt(286, 456, 'The bank looked,', o('4@no')) + h.txt(286, 492, 'and it found nothing.', o('4@no')) + h.badge(660, 386, 1, o('5@answer'));
    s += h.paper(744, 356, 440, 200, 'No answer', h.RED, o('5@answer', '5@one')) + h.txt(770, 456, 'Nobody knows', o('5@one')) + h.txt(770, 492, 'if a record exists.', o('5@one')) + h.badge(1144, 386, 0, o('5@one'));
    s += h.tag('First version: both were the same', 480, 604, o('4@first', '4@first', 5)) + h.tag('Now the code keeps them apart', 722, 604, o('6@now', '.'));
    return { s: s };
  };
  S[7] = function () {
    var X = 760, W = 424, s = h.hall(o(0), { a: 'tape' });
    s += h.kids([[-84, 26], [-62, 2], [-26, 14], [6, -2]], o(0, '1@class 2@children 3@they'), {}) + h.man(h.TEACH, 84, -14, o(0, '3@teacher'), { flip: 1 });
    s += h.tag('The class', 210, 600, o(0, '1@class 2@children')) + h.tag('Teacher', 560, 600, o(0, '3@teacher')) + h.tag('Please help us!', 330, 118, o('3@call', '.'));
    s += h.paper(X, 130, W, 340, 'A good stop', C.teal, o(0, '5@good'));
    [['A time limit', '5@time'], ['One more try', '2@one 5@one'], ['A clear reason', '5@clear']].forEach(function (q, i) { s += h.badge(X + 46, 236 + i * 78, 1, o(q[1].split(' ')[0])) + h.b(X + 80, 245 + i * 78, q[0], o(0)); });
    s += h.tag('Nobody guesses', X + W / 2, 524, o('4@guesses', '.'));
    return { s: s };
  };
  S[8] = function () {
    var s = '', X = [96, 470, 844], W = 340, T = ['Call 1', 'Call 2', 'Call 3'], U = ['the customer', 'the plan', 'the letter'];
    X.forEach(function (x, i) { s += h.paper(x, 112, W, 170, T[i], C.navy, o(0, i < 2 ? '2@two' : '2@third 4@letter')) + h.txt(x + 26, 218, U[i], o(0)) + (i < 2 ? h.badge(x + W - 44, 142, 1, o('2@finished')) + h.ar('M' + (x + W + 6) + ',200 H' + (x + W + 22), [x + W + 30, 200], o(0)) : ''); });
    s += part('<path d="M824,96 V296" stroke="' + h.RED + '" stroke-width="4" stroke-dasharray="10 8"/>', KP(o('1@dies'))) + h.tag('crash', 1130, 142, o('1@dies', '1@dies', 4)) + h.b(870, 258, 'runs again', o('4@again'));
    s += h.paper(96, 372, 714, 170, 'The file with the saved results', C.teal, o('3@after', '3@file 4@file'));
    [0, 1].forEach(function (i) { s += h.ar('M' + (X[i] + 170) + ',290 V348', [X[i] + 170, 360], o('3@saved'), { a: 90 }) + part('<rect x="' + (122 + i * 340) + '" y="466" width="300" height="50" rx="8" fill="#DCE5F4"/>' + text(272 + i * 340, 499, 'result of call ' + (i + 1), { a: 'middle', s: h.bold }), KP(Object.assign(o('3@saved'), { wait: k.when(3, '@saved') + 250 + i * 250 }))); });
    s += h.card(844, 372, W, ['Resume', 'go on from', 'a saved state'], o('5@resume', '.'), NAVY) + h.tag('Two finished calls kept in 12 of 12 runs', 453, 600, o('6@twelve', '.'));
    return { s: s };
  };
  S[9] = function () {
    var X = 368, Y = 392, F = 1.42, A = h.at(X, Y, F), box = PRO.box, i, d = '', L = [[-62, 14], [-14, 14], [34, 14], [-62, -32], [-14, -32], [34, -32]], s = h.place('Classroom', X, Y, F, o(0));
    var kid = function (q, i) { var m = A(q[0], q[1] + 15); return k.draw('Pupil', m[0], m[1], F, Object.assign({}, h.KIDS[i % 4], { flip: 1 })); };
    var desk = function (q) { var c = '<g transform="translate(' + X + ' ' + Y + ') scale(' + F + ')">' + PRO.shadow(0, 0, q[0] - 13, q[0] + 13, q[1] - 9, q[1] + 9) + box(0, 0, q[0] - 13, q[0] + 13, q[1] - 8, q[1] + 8, 0, 18, { t: '#E4D9CA', l: '#E4D9CA', r: '#CDBFAC' }) + box(0, 0, q[0] - 15, q[0] + 15, q[1] - 10, q[1] + 10, 18, 20.5, PRO.OAK) + box(0, 0, q[0] - 6, q[0] + 6, q[1] - 5, q[1] + 5, 20.5, 22.5, { t: '#5E9698', l: '#F7F5F1', r: '#DAD6CE' }) + '</g>'; return c; };
    s += k.solid(L.slice(0, 3).map(function (q, i) { return kid(q, i); }).join(''), o('4@class', '4@class'), '') + part(L.map(desk).join(''), KP(o(0)));
    s += h.man === 0 ? '' : ''; s += (function () { var q = A(84, -34); return h.fig(h.TEACH, q[0], q[1], F, o('4@class', ''), { flip: 1 }); })();
    s += h.tag('The bell rings', 178, 114, o('2@bell', '.')) + h.tag('The class is out', 200, 590, o('2@out', '2@out', 4)) + h.tag('The class goes on', 210, 590, o('4@class', '.'));
    var bx = 760, by = 180;
    s += h.pic('<path d="M972,' + (by + 14) + ' C920,' + (by - 12) + ' 830,' + (by - 12) + ' ' + bx + ',' + (by + 4) + ' V' + (by + 264) + ' C830,' + (by + 246) + ' 920,' + (by + 246) + ' 972,' + (by + 272) + ' C1024,' + (by + 246) + ' 1114,' + (by + 246) + ' 1184,' + (by + 264) + ' V' + (by + 4) + ' C1114,' + (by - 12) + ' 1024,' + (by - 12) + ' 972,' + (by + 14) + ' Z" fill="#fff" stroke="#9FB0CC" stroke-width="2"/><path d="M972,' + (by + 14) + ' V' + (by + 272) + '" stroke="#C3CAD8" stroke-width="2"/>', o(0));
    s += h.skel(796, by + 56, [140, 120, 145, 100, 135], o(0), 0, 34) + h.skel(1008, by + 56, [136, 110, 140, 120, 90], o(0), 0, 34) + h.txt(866, by + 238, 'page 46', o(0), { a: 'middle' }) + h.txt(1078, by + 238, 'page 47', o(0), { a: 'middle' });
    s += part('<path d="M1118,' + (by - 26) + ' h30 v96 l-15,-14 l-15,14 Z" fill="#C07F6E" stroke="#8E4F41" stroke-width="1.4"/>', o('4@bookmark', '.')) + h.tag('Bookmark = the saved state', 972, 516, o('4@bookmark', '.')) + h.tag('Not again from page 1', 972, 576, o('3@one', '.'));
    return { s: s };
  };
})();
