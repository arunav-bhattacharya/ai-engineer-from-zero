/* Step 1, the opening: Sam at his kitchen table, and a tall cabinet with the sign "AI model". His messages go in at the top. After each answer the floor opens, and they fall out: the model keeps nothing.
   At the end the app puts the whole chat in at one time: three messages, each with its role. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, I = k.ink, P = { x: 990, y: 330, rx: -4, ry: -15 }, INK = '#16233F';
  // the cabinet, in its own space: the room is 304 wide and 252 high, its floor lies at FY, the ground at GY
  var FY = 78, GY = 262, BW = 262, BH = 66, ROW = [-134, -56, 22], BZ = -14, D = 116;
  var box = function (w, h, o) { return I.svg(I.box(P, w, h, o)); }, mid = function (u, v, z) { return I.at(P, u, v, z || 0); };
  // the way from the lowest place of the room to another place, as a shift on the page
  var to = function (u, v, m) { var a = mid(u, v, BZ), b = mid(0, ROW[2], BZ); return Object.assign({ x: a[0] - b[0], y: a[1] - b[1] }, m); };
  // a message: all are drawn at the lowest place and moved from there. A second drawing in clay lies over it: lost
  var msg = function (id, text, c, lost) { var b = function (q) { return box(BW, BH, { c: q, d: 62, r: 17, z: BZ, at: [0, ROW[2], 0] }); }; return I.piece(id, mid(0, ROW[2], BZ), b(c || 'blue') + (lost ? '<div class="a" id="' + id + 'c" style="inset:0">' + b('clay') + '</div>' : '') + I.word(P, text, ROW[2], BZ, 27, c === 'sky' ? INK : '#fff')); };
  // the floor: two halves. Closed they lie flat, open they hang down at the two walls
  var half = function (id, m) { return I.piece(id, mid(m * 150, FY + 6), box(148, 12, { c: 'steel', d: D - 12, r: 5, z: -2, at: [m * 75, FY + 6, 0] })); }, hang = function (m) { return box(12, 146, { c: 'steel', d: D - 12, r: 5, z: -2, at: [m * 144, FY + 78, 0] }); };
  S[1] = function () {
    var s = t.light(), LIST = [['My name is Sam', 'Sam', 'blue'], ['Thank you!', 'Bot', 'sky'], ['What is my name?', 'Sam', 'blue']];
    s += I.room('m1p', 'sam-kitchen', 'left', { on: 0, off: 6 });
    s += t.part('<div class="a" id="m1w" style="inset:0;transform-origin:990px 330px">'
      + I.svg('<ellipse cx="1002" cy="606" rx="214" ry="11" fill="#5B7299" fill-opacity=".12"/>') + box(322, 270, { c: 'mist', d: 8, r: 10, z: -D + 8, at: [0, -52, 0] })
      + box(16, GY + 190, { c: 'white', d: D, r: 6, at: [160, (GY - 190) / 2, 0] }) + box(16, GY + 190, { c: 'white', d: D, r: 6, at: [-160, (GY - 190) / 2, 0] })
      + '<div class="a" id="m1o" style="inset:0">' + hang(-1) + hang(1) + '</div><div class="a" id="m1f" style="inset:0">' + half('m1fl', -1) + half('m1fr', 1) + '</div>'
      + I.piece('m1s', mid(0, -214), box(362, 62, { c: 'navy', d: D + 14, r: 16, z: 8, at: [0, -214, 0] }) + I.word(P, 'AI model', -214, 8, 31))
      + msg('m1a', 'Name: Sam', 'blue', 1) + msg('m1b', 'Bill: the 20th', 'blue', 1) + msg('m1q', 'What is my name?', 'blue', 1)
      + LIST.map(function (q, i) { return msg('m1l' + i, q[0], q[2]); }).join('')
      + LIST.map(function (q, i) { var v = ROW[i]; return I.piece('m1r' + i, mid(-178, v, 20), box(78, 44, { c: 'slate', d: 20, r: 13, z: 20, at: [-178, v, 0] }) + I.word(P, q[1], v, 20, 25, '#fff', -178)); }).join('') + '</div>', { on: 0 });
    s += t.tag(580, 594, 'Sam', 'customer', { on: 1, off: 6, wait: '@customer' });
    s += t.says(410, 34, ['My name is Sam'], { on: 1, off: 3, wait: '@name' }, { size: 30, tail: 34 }) + t.says(410, 34, ['What is my name?'], { on: 3, off: 6, wait: '@asks' }, { size: 30, tail: 34 });
    s += t.sheet(500, 150, 258, 128, 'Chat bot', { on: 2, off: 3, wait: '@says' }, 1) + t.words(532, 206, 36, ['Thank you!'], { on: 2, off: 3, wait: '@thank' });
    s += t.sheet(500, 150, 258, 128, 'Chat bot', { on: 3, off: 6, wait: '@what+500' }, 1) + t.typing('m1d', 534, 218, { on: 3, off: '4@hello', wait: '@what+650' }) + t.words(532, 206, 36, ['Hello, Alex!'], { on: 4, off: 6, wait: '@hello' });
    s += t.stamp(612, 290, 'Wrong', { on: 4, off: 6, wait: '@alex+300' });
    s += t.name(84, 86, ['Messages', 'and roles'], ['The list of all that was said,', 'and who said it'], { on: 6, wait: '@list' }, '@role', 104) + t.promise(92, 452, [['Build the list', '@build'], ['Save it', '@save'], ['Rules for each answer', '@rules']], 7);
    var no = { o: 0 }, here = {}, IN = function (v) { return to(-120, v - 14, { s: 1.05, o: 0 }); }, UP = to(0, ROW[1]), A1 = to(-3, 222, { rz: -3 }), B1 = to(4, 152, { rz: 4 }), OUT = function (p) { return Object.assign({}, p, { y: p.y + 26, o: 0 }); };
    // n: 0 the room is empty; 1 the first message is in; 2 it fell out; 3 the question is in; 4 the whole list is in; 5 with the roles
    function rest(n, sad) {
      t.move('m1w', false, [[0, here]]); t.move('m1s', false, [[0, here]]);
      t.move('m1a', false, [[0, n === 1 ? here : n === 2 || n === 3 ? A1 : no]]); t.move('m1b', false, [[0, n === 1 ? UP : n === 2 || n === 3 ? B1 : no]]); t.move('m1q', false, [[0, n === 3 ? here : no]]);
      ['m1a', 'm1b'].forEach(function (id) { I.fade(id + 'c', 0, 0, 0, 0, n > 1 ? 1 : 0); }); I.fade('m1qc', 0, 0, 0, 0, 0);
      for (var i = 0; i < 3; i++) { t.move('m1l' + i, false, [[0, n > 3 ? to(0, ROW[i]) : no]]); t.move('m1r' + i, false, [[0, n > 4 ? here : no]]); }
      door(0, 0, n === 2); I.fade('m1pq', 0, 0, 0, 0, sad ? 1 : 0);
    }
    // the floor opens (open = 1) or closes at this moment
    function door(mv, a, open) {
      var R = { rz: 82 }, l = { rz: 82 }, r = { rz: -82 }; I.fade('m1o', mv, open ? a + 190 : a, 60, open ? 0 : 1, open ? 1 : 0); I.fade('m1f', mv, open ? a + 210 : a, 60, open ? 1 : 0, open ? 0 : 1);
      t.move('m1fl', !!mv, mv ? open ? [[0, here], [a, here, t.IN], [a + 240, l]] : [[0, l], [a, l, t.IO], [a + 420, here]] : [[0, open ? l : here]]); t.move('m1fr', !!mv, mv ? open ? [[0, here], [a, here, t.IN], [a + 240, r]] : [[0, r], [a, r, t.IO], [a + 420, here]] : [[0, open ? r : here]]);
    }
    // opacity in several steps, on the clock of the voice
    function steps(id, q) { var D = q[q.length - 1][0] * k.RATE; k.el(id).animate(q.map(function (f) { return { opacity: f[1], offset: Math.max(0, f[0] * k.RATE / D) }; }), { duration: D, fill: 'backwards' }); }
    function enter(id, a, v) { var p = to(0, v); t.move(id, true, [[0, IN(v)], [a, IN(v), t.OUT], [a + 700, p]]); }
    function fall(id, a, p, q) { t.move(id, true, [[0, p], [a, p, t.IN], [a + 520, q, t.OUT], [a + 610, Object.assign({}, q, { y: q.y - 9 }), t.IN], [a + 700, q]]); I.fade(id + 'c', 1, a + 420, 260, 0, 1); }
    function hop(id, a, p) { a = Math.max(0, a); t.move(id, true, [[0, p], [a, p, t.IO], [a + 240, Object.assign({}, p, { y: (p.y || 0) - 12 }), t.IO], [a + 700, p]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; t.sway('m1p', 40000, [[0, {}, 'ease-in-out'], [.5, { s: 1.035 }, 'ease-in-out'], [1, { s: 1.012 }]]); enter('m1a', L(1, '@sam', -100), ROW[2]); enter('m1b', L(1, '@bill', 0), ROW[1]); },
      2: function (mv) { rest(2); if (!mv) return; hop('m1s', L(2, '@model', -200), here); var a = L(2, '@forgets', 0); door(1, a, 1); fall('m1a', a + 110, here, A1); fall('m1b', a + 230, UP, B1); },
      3: function (mv) { rest(3); if (!mv) return; door(1, 250, 0); enter('m1q', L(3, '@what', 0), ROW[2]); t.dots('m1d', mv, L(3, '@what', 650), 2400); },
      4: function (mv) { rest(3, 1); if (!mv) return; I.fade('m1pq', 1, L(4, '@alex', 0), 380, 0, 1); hop('m1b', L(4, '@bill', -100), B1); },
      5: function (mv) {
        rest(4, 1); if (!mv) return; var a = Math.max(0, L(5, '@nothing', -200)), b = L(5, '@send', -300), Q = to(0, 82, { rz: -2 });
        var c = b - 750, l = { rz: 82 }, r = { rz: -82 };      // the floor opens, the question falls out too, the lost ones go away, and the floor closes for the whole list
        steps('m1o', [[0, 0], [a + 190, 0], [a + 250, 1], [c, 1], [c + 60, 0]]); steps('m1f', [[0, 1], [a + 210, 1], [a + 270, 0], [c, 0], [c + 60, 1]]);
        t.move('m1fl', true, [[0, here], [a, here, t.IN], [a + 240, l], [c, l, t.IO], [c + 420, here]]); t.move('m1fr', true, [[0, here], [a, here, t.IN], [a + 240, r], [c, r, t.IO], [c + 420, here]]);
        t.move('m1q', true, [[0, here], [a + 110, here, t.IN], [a + 500, Q, t.OUT], [a + 590, Object.assign({}, Q, { y: Q.y - 7 }), t.IN], [a + 680, Q], [c - 350, Q, t.IN], [c - 50, OUT(Q)]]); I.fade('m1qc', 1, a + 330, 240, 0, 1);
        [['m1a', A1], ['m1b', B1]].forEach(function (q) { t.move(q[0], true, [[0, q[1]], [c - 350, q[1], t.IN], [c - 50, OUT(q[1])]]); });
        LIST.forEach(function (q, i) { enter('m1l' + i, b + i * 330, ROW[i]); });
      },
      6: function (mv) { rest(5); if (!mv) return; [L(6, '@person', -100), L(6, '@bot', -100), L(6, '@bot', 260)].forEach(function (a, i) { t.move(['m1r0', 'm1r1', 'm1r2'][i], true, t.slide({ x: 0, y: 0 }, a, 520, -90)); }); },
      7: function () { rest(5); }
    } };
  };
})();
