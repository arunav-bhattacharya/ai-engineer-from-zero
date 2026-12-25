/* Step 1, the opening, in the studio look: a wheel of questions stops two times at a right answer, then at the question of a student, and that answer is wrong. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, R = 196, D = 60, Q = ['Late fee', 'Autopay', 'Refund', 'Students', 'Typos', 'In parts', 'Card fee', 'Deadline'], A = Math.PI / 8;
  var N = { x: 966, y: 318, ry: -28, rx: 3 }, A0 = { x: 1000, y: 318, z: -170, ry: -60, rx: 3 }, C = { x: 958, y: 312, ry: -30, rx: 3, s: 1.05 };
  var STUDENT = { pose: 'phone', top: '#7E86B8', topD: '#686F9E', hair: '#1F1A1A', cut: 'short', skin: '#8A5A40', skinD: '#744A34', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var PALE = ['#E9F1FD', '#D8E6FB', '#C5D8F6', '#9DB6DE', '#1B2438'];
  function block(w, h, d, r, c, at) { var i, s = '<div class="a d3" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;transform:' + at + '">'; for (i = d; i > 0; i -= 3) s += '<div class="lay" style="border-radius:' + r + ';background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="border-radius:' + r + ';background:' + t.face(c) + ';box-shadow:inset 0 1.5px 0 rgba(255,255,255,.6),inset 0 0 0 1.2px rgba(150,170,205,.4)"></div></div>'; }
  function svg(inner, id) { return '<svg class="a"' + (id ? ' id="' + id + '"' : '') + ' style="left:-220px;top:-220px;overflow:visible" width="440" height="440" viewBox="-220 -220 440 440">' + inner + '</svg>'; }
  function sector(i, f1, f2, mark) {
    var a = i * 2 * A, p = function (d) { return (R * Math.sin(a + d)).toFixed(1) + ',' + (-R * Math.cos(a + d)).toFixed(1); }, id = 'w1g' + f1.slice(1);
    return '<defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="-196" x2="0" y2="196"><stop offset="0" stop-color="' + f1 + '"/><stop offset="1" stop-color="' + f2 + '"/></linearGradient></defs><path d="M0,0 L' + p(-A) + ' A' + R + ',' + R + ' 0 0 1 ' + p(A) + ' Z" fill="url(#' + id + ')" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><g transform="rotate(' + i * 45 + ')">' + mark + '</g>';
  }
  var ASK = '<circle cy="-107" r="17.500" fill="#fff" stroke="#B4C9EA" stroke-width="3" stroke-dasharray="5 6" stroke-linecap="round"/>', OK = '<circle cy="-107" r="19" fill="#fff"/><path d="M-8.500,-106.500 l6,6 l11.500,-13" fill="none" stroke="#4680DB" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>', NO = '<circle cy="-107" r="19" fill="#fff"/><path d="M-7,-114 l14,14 M7,-114 l-14,14" stroke="#C15E4A" stroke-width="4.500" stroke-linecap="round"/>';
  S[1] = function () {
    var s = t.light(), wheel = '';
    s += t.person('c1p', STUDENT, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, STUDENT, { mood: 'sad' }), { on: 4, off: 6, wait: '@made' }, HERE);
    s += t.tag(100, 604, 'Student', '', { on: 3, off: 6, wait: '@student' });
    wheel += block(78, 260, 34, '20px', PALE, 'translate3d(0,150px,-70px)') + block(250, 34, 120, '17px', PALE, 'translate3d(0,268px,0px)') + block(2 * R + 26, 2 * R + 26, D, '50%', PALE, 'translate3d(0,0,-4px)');
    wheel += '<div class="a d3" id="c1r">' + svg(Q.map(function (q, i) { return sector(i, i % 2 ? '#F9FBFF' : '#E6EFFD', i % 2 ? '#EEF4FD' : '#D6E4FA', ASK); }).join('')) + Q.map(function (q, i) { return i === 3 ? '' : svg(sector(i, '#B5D0FA', '#8DB4F3', OK), 'c1o' + i); }).join('') + svg(sector(3, '#E9A390', '#D67C66', NO), 'c1o3') + Q.map(function (q, i) { return '<div class="a" style="left:-70px;top:-15px;width:140px;height:30px;line-height:30px;text-align:center;white-space:nowrap;font-size:23px;font-weight:700;color:#14203A;transform:rotate(' + i * 45 + 'deg) translateY(-154px)"><span class="t">' + q + '</span></div>'; }).join('') + '</div>';
    wheel += svg('<circle r="44" fill="#22345F" stroke="#fff" stroke-width="6"/><path d="M-19,-15 h38 a5,5 0 0 1 5,5 v18 a5,5 0 0 1 -5,5 h-20 l-11,10 v-10 h-7 a5,5 0 0 1 -5,-5 v-18 a5,5 0 0 1 5,-5 Z" fill="#fff"/><path d="M-26,-236 h52 a6,6 0 0 1 5,9 l-26,43 a6,6 0 0 1 -10,0 l-26,-43 a6,6 0 0 1 5,-9 Z" fill="#22345F" stroke="#fff" stroke-width="5"/>').replace('overflow:visible', 'overflow:visible;transform:translateZ(16px)');
    s += t.scene(t.caustic('c1f', 640, 100) + '<div class="a d3" id="c1w">' + wheel + '</div>' + t.card('c1h', '+ 1 new line', { kind: 'me', fs: 30, h: 78, r: 27, d: 14, pad: 28 }), { on: 0 }, 'c1c');
    s += t.note(966, 612, 'Your chat bot', { on: 1, off: 6, wait: '@chat' });
    // the two tries by hand
    s += t.sheet(394, 150, 316, 216, 'You try', { on: 2, off: '3@next', wait: '@try' }) + t.words(426, 218, 30, ['Late fee'], { on: 2, off: '3@next', wait: '@two' }) + t.words(426, 288, 30, ['Autopay'], { on: 2, off: '3@next', wait: '@both' }) + t.sure(630, 208, { on: 2, off: '3@next', wait: '@two+1200' }) + t.sure(630, 278, { on: 2, off: '3@next', wait: '@both+1100' });
    s += t.says(306, 44, ['Do I pay a lower', 'late fee?'], { on: 3, off: 6, wait: '@do' }, { size: 30, tail: 34 });
    s += t.sheet(394, 202, 322, 186, 'Chat bot', { on: 4, off: 6, wait: '@says' }, 1) + t.words(426, 268, 42, ['No, it is', 'always $25'], { on: 4, off: 6, wait: '@no' }) + t.sure(604, 262, { on: 4, off: '4@made', wait: '@sure' });
    s += t.stamp(560, 176, 'Made up', { on: 4, off: 6, wait: '@made' });
    s += t.name(84, 86, ['Evals'], ['A test that asks many questions', 'and counts the right answers'], { on: 6, wait: '@eval' }, '@test');
    s += t.promise(92, 390, [['Build one', '@build'], ['Read its score', '@read'], ['Stop a bad change', '@stops']], 7);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (P) { return { x: 640 + (P.x + 10 - 640) * 1.2, y: 302 + (P.y + 286 - 302) * 1.2, z: -300, s: 1.15 }; };
    var T1 = Math.max(1500, L(2, '@two', 300)), T2 = Math.max(T1 + 1500, L(2, '@both', 200)), T3 = Math.max(1900, L(3, '@do', 900)), R0 = 70, R1 = -360, R2 = -765, R3 = -1575;
    var turn = function (r) { return { x: 0, y: 0, rz: r }; };
    // the results that show: a list of sectors
    function marks(list) { Q.forEach(function (q, i) { t.move('c1o' + i, false, [[0, { o: list.indexOf(i) < 0 ? 0 : 1 }]]); }); }
    function show(mv, i, a) { t.move('c1o' + i, mv, [[0, { o: 0 }], [a, { o: 0 }], [a + 260, {}]]); }
    function rest(P, r, list) { t.move('c1w', false, [[0, P]]); t.move('c1f', false, [[0, foot(P)]]); t.move('c1r', false, [[0, turn(r)]]); t.move('c1h', false, [hide]); marks(list); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, R0 + 60, []); },
      1: function (mv) {
        rest(N, R0 - 30, []); t.move('c1w', mv, [[0, A0, t.OUT], [1700, N]]); t.move('c1f', mv, [[0, foot(A0), t.OUT], [1700, foot(N)]]); var a = L(1, '@add', 0), F = { x: 520, y: 250, z: 120, ry: -8 };
        t.move('c1h', mv, [[0, Object.assign({}, F, { s: .6, o: 0 })], [a, Object.assign({}, F, { s: .6, o: 0 }), t.OUT], [a + 380, F], [a + 1300, F, t.IO], [a + 2100, { x: N.x, y: N.y, z: 110, ry: -20, s: .5 }, t.IN], [a + 2350, { x: N.x, y: N.y, z: 30, ry: -28, s: .2, o: 0 }]]);
        t.move('c1r', mv, [[0, turn(R0 + 60), t.IO], [Math.max(a, 1200), turn(R0)], [a + 2150, turn(R0), t.OUT], [a + 3000, turn(R0 - 30)]]);
        if (mv) { t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(N, R2, [0, 1]); t.move('c1r', mv, [[0, turn(R0 - 30), t.IO], [T1, turn(R1)], [T1 + 420, turn(R1), t.IO], [T2, turn(R2)]]); show(mv, 0, T1); show(mv, 1, T2); },
      3: function (mv) { rest(N, R3, [0, 1]); t.move('c1r', mv, [[0, turn(R2), t.IO], [T3, turn(R3)]]); },
      4: function (mv) { rest(N, R3, [0, 1, 3]); show(mv, 3, L(4, '@no', 0)); },
      5: function (mv) { rest(N, R3, [0, 1, 3]); var a = L(5, '@luck', -200); t.move('c1r', mv, [[0, turn(R3)], [a, turn(R3), t.IO], [a + 380, turn(R3 + 9), t.IO], [a + 800, turn(R3 - 5), t.IO], [a + 1200, turn(R3)]]); },
      6: function (mv) { rest(C, R3 - 360, [0, 1, 2, 3, 4, 5, 6, 7]); t.move('c1w', mv, [[0, N], [330, N, t.IO], [1380, C]]); t.move('c1f', mv, [[0, foot(N)], [330, foot(N), t.IO], [1380, foot(C)]]); var a = L(6, '@asks', 0); t.move('c1r', mv, [[0, turn(R3)], [a, turn(R3), t.IO], [a + 2600, turn(R3 - 360)]]); [4, 5, 6, 7, 2].forEach(function (i, j) { show(mv, i, a + 300 + j * 420); }); },
      7: function (mv) { rest(C, R3 - 360, [0, 1, 2, 3, 4, 5, 6, 7]); }
    } };
  };
})();
