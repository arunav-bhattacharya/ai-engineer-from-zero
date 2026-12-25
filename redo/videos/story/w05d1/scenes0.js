/* Step 1, the opening: the payment stands on a holiday in a large calendar. It goes to the day after, turns to clay and is too late. Then the help page comes, and it goes to the day before. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 440, H = 546, D = 84, DAYS = [['Wed', 1], ['Thu', 2, 'Holiday'], ['Fri', 3]];
  var P = { x: 984, y: 312, ry: -33, rx: 3, s: .94 }, P0 = { x: 1030, y: 312, z: -150, ry: -58, rx: 3, s: .94 }, Y = function (i) { return -H / 2 + 160 + i * 146; };
  var CUSTOMER = { pose: 'phone', top: '#5E8F88', topD: '#4D7871', hair: '#2B2320', cut: 'long', skin: '#A9744F', skinD: '#935F3D', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  k.SIGN.bill = '<path d="M-7,-9 H7 V9 L3.500,6.500 L0,9 L-3.500,6.500 L-7,9 Z" fill="#DCE5F4" stroke="#2C4273" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3.500,-4 H3.500 M-3.500,0 H3.500" stroke="#2C4273" stroke-width="1.6" stroke-linecap="round"/>';      // the sign of a bill, for step 2
  // a thick solid piece with round corners, its middle at 0, 0
  function slab(id, w, h, d, r, inside) {
    var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">', i;
    for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + (i > d - 5 ? '#BCCCE8' : '#D5E1F4') + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="background:linear-gradient(165deg,#FFFFFF 0%,#F8FAFE 55%,#EDF3FC 100%);box-shadow:inset 0 0 0 1.5px rgba(150,172,212,.55)"></div><div class="a" style="inset:0;transform:translateZ(8px)">' + inside + '</div></div>';      // one flat sheet for the content: planes that lie 1 to 3 units apart lose their order in single frames
  }
  function day(i) {
    var q = DAYS[i], off = q[2], y = 94 + i * 146;
    return '<div class="a" style="left:20px;top:' + y + 'px;width:400px;height:134px;border-radius:26px;background:' + (off ? 'linear-gradient(168deg,#E3EBF8,#D3DFF2)' : 'linear-gradient(168deg,#FFFFFF,#F6F9FE)') + ';box-shadow:inset 0 0 0 1.4px rgba(150,172,212,.5);transform:translateZ(3px)"><div class="a t" style="left:26px;top:18px;font-size:24px;font-weight:600;color:#5A6785">' + q[0] + '</div><div class="a t" style="left:24px;top:42px;font-size:62px;line-height:1.1;font-weight:700;letter-spacing:-.03em">' + q[1] + '</div>' + (off ? '<div class="a t" style="left:84px;top:18px;font-size:24px;font-weight:650;color:#3767B8">Holiday</div>' : '') + '</div><div class="a" id="d1r' + i + '" style="left:16px;top:' + (y - 4) + 'px;width:408px;height:142px;border-radius:30px;border:5px solid #4680DB;opacity:0;transform:translateZ(5px)"></div>';
  }

  // A 3D diagram in a later step: solid blocks and glass boxes that come in at their words. items: { k, t, w, h, c, p: its place, b: the sentence, at: ms, way: 'drop' | 'side' | [x, y] = where it comes from,
  // hop: [[sentence, ms], ...], off: [sentence, ms, x, y] = where it goes }. A glass box has glass: 1. all(n, more) gives the entries of `go`
  k.blocks = function (id, items, on, cam) {
    var v = k.studio, gone = { x: 0, y: 0, o: 0 }, E = function (p, q) { return Object.assign({}, p, q); };
    items.forEach(function (i) { i.p = E({ rx: -13, ry: -8 }, i.p); });
    var s = v.scene(items.map(function (i) { return i.glass ? v.glass(id + i.k, i.w, i.h, '', { d: i.d || 66, r: 22, e: 7, step: 4 }) : v.solid(id + i.k, i.t, i.w, i.h, i.c, { fs: i.fs || 22, d: i.d || 36, r: i.r }); }).join(''), on || { on: 0 }, id + 'c', cam || [2600, '50% 40%']);
    function rest(n) { items.forEach(function (i) { v.move(id + i.k, false, [[0, n < i.b || i.off && n >= i.off[0] ? gone : i.p]]); }); }
    function play(n, mv) {
      rest(n); if (!mv) return;
      items.forEach(function (i) {
        var p = i.p, a = Math.max(0, i.at || 0), q;
        if (i.b === n && n) { q = i.way === 'drop' || !i.way ? v.drop(p, a, 620, i.up || 90) : i.way === 'side' ? v.slide(p, a, 620, i.dx || 200) : [[0, E(p, { x: i.way[0], y: i.way[1], o: 0 })], [a, E(p, { x: i.way[0], y: i.way[1], z: 40, o: 0 }), v.IO], [a + 200, E(p, { x: i.way[0] + (p.x - i.way[0]) * .25, y: i.way[1] + (p.y - i.way[1]) * .25, z: 60 }), v.IO], [a + 800, p]]; v.move(id + i.k, true, q); }
        if (i.off && i.off[0] === n) { q = E(p, { x: i.off[2], y: i.off[3], s: .0005 });  /* by its size: an opacity makes the block flat from the start */ v.move(id + i.k, true, [[0, p], [i.off[1], p, v.IO], [i.off[1] + 620, q]]); }
        (i.hop || []).forEach(function (h) { if (h[0] === n) v.move(id + i.k, true, [[0, p], [h[1], p, v.IO], [h[1] + 240, E(p, { y: p.y - 9, z: (p.z || 0) + 44 }), v.IO], [h[1] + 620, p]]); });
      });
    }
    return { s: s, all: function (n, more) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { play(i, mv); if (more && more[i]) more[i](mv); }; })(i); return go; } };
  };
  S[1] = function () {
    var CAL = '<div class="a" style="left:0;top:0;width:100%;height:78px;border-radius:40px 40px 0 0;background:' + t.face('me') + ';transform:translateZ(1px)"></div><div class="a t" style="left:34px;top:21px;font-size:29px;font-weight:700;color:#fff;transform:translateZ(3px)">Payment day</div>';
    var pay = { icon: 'money', fs: 27, h: 74, w: 200, r: 26, d: 16, pad: 20 }, at = function (i, z, more) { return Object.assign(t.on(P, Object.assign({ x: 95, y: Y(i), z: z === undefined ? 22 : z })), more); };
    var s = t.light();
    s += t.person('a1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('a1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 5, wait: '@late' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('a1f', 620, 90, .15) + slab('a1c', W, H, D, 40, CAL + DAYS.map(function (q, i) { return day(i); }).join('')) + t.card('a1k', 'Payment', Object.assign({ kind: 'me' }, pay)) + t.card('a1h', 'Payment', Object.assign({ kind: 'hot' }, pay))
      + slab('a1g', 316, 262, 16, 30, '<div class="a t" style="left:30px;top:24px;font-size:24px;font-weight:600;color:#5A6785;transform:translateZ(2px)">Your help page</div><div class="a t" style="left:30px;top:68px;font-size:26px;font-weight:650;line-height:1.3;transform:translateZ(2px)">On a holiday,<br>we pay on</div><div class="a t" style="left:16px;top:150px;width:284px;height:92px;border-radius:20px;padding:11px 14px;background:' + t.face('me') + ';color:#fff;font-size:27px;font-weight:700;line-height:1.28;transform:translateZ(3px)">the business day<br>before</div>'), { on: 0 }, 'a1s');
    s += t.says(306, 44, ['What if my payment', 'day is a holiday?'], { on: 1, off: 5, wait: '@asks' }, { size: 30, tail: 34 });
    s += t.sheet(394, 202, 346, 198, 'Support app', { on: 2, off: 5, wait: 0 }, 1) + t.typing('a1d', 426, 314, { on: 2, off: '2@answer', wait: 200 });
    s += t.words(425, 280, 46, ['On the next', 'business day'], { on: 2, off: 5, wait: '@then' }) + t.stamp(584, 176, 'Too late', { on: 4, off: 5, wait: '@late' }) + t.log(440, 424, 'app.log: 0 errors', { on: 4, off: 5, wait: '@no' });
    s += t.note(P.x - 6, 612, 'Your rule: the day before', { on: 3, off: 5, wait: '@company' }) + t.note(462, 520, 'The model never read it', { on: 5, off: 6, wait: '@model' });
    s += t.name(84, 86, ['RAG'], ['Your code finds the right page', 'and sends it with the question'], { on: 6, wait: '@rag' }, '@finds', 150);
    s += t.promise(92, 440, [['When you need it', '@need'], ['How it finds a page', '@finds'], ['When to skip it', '@skip']], 7);
    var hide = { x: 0, y: 0, o: 0 }, F = { x: P.x - 20, y: 604, z: -260 }, NONE = { x: 420, y: 330, z: 420, ry: 24, o: 0 }, BIG = { x: 462, y: 322, z: 120, ry: 15, rx: 2, s: 1.12 }, SMALL = { x: 652, y: 486, z: 130, ry: 17, rx: 2, s: .8 };
    function rest(hot, i, page) { t.move('a1c', false, [[0, P]]); t.move('a1f', false, [[0, F]]); t.move('a1k', false, [[0, hot ? hide : at(i)]]); t.move('a1h', false, [[0, hot ? at(i) : hide]]); t.move('a1g', false, [[0, page || NONE]]); }
    // lifts from the day i, passes in front of the calendar, lands on the day j
    function hop(i, j, a) { var m = (Y(i) + Y(j)) / 2, u = t.on(P, { x: 60, y: m, z: 190 }); u.rz = j > i ? 7 : -7; return [[0, at(i)], [a, at(i), t.IO], [a + 260, at(i, 90), t.IO], [a + 720, u, t.IN], [a + 1120, at(j, 20), t.OUT], [a + 1260, at(j, 40), t.IN], [a + 1400, at(j)]]; }
    return { s: s, bare: 1, go: {
      0: function () { rest(0, 1); t.move('a1c', false, [[0, P0]]); t.move('a1k', false, [[0, hide]]); },
      1: function (mv) {
        rest(0, 1); t.move('a1c', mv, [[0, P0, t.OUT], [1600, P]]); var a = L(1, '@payment', 0), up = Object.assign(at(1, 330), { rz: 8, o: 0 });
        t.move('a1k', mv, [[0, up], [a, up, t.OUT], [a + 200, Object.assign(at(1, 260), { rz: 6 }), t.IN], [a + 760, at(1, 20), t.OUT], [a + 900, at(1, 36), t.IN], [a + 1040, at(1)]]); t.glow('d1r1', mv, L(1, '@holiday', 0), 1200);
        if (mv) { t.sway('a1s', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['a1p', 'a1q'].forEach(function (id) { t.sway(id, 30000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(0, 2); t.dots('a1d', mv, 200 * k.RATE, Math.max(400, L(2, '@answer', -100) * k.RATE)); t.move('a1k', mv, hop(1, 2, L(2, '@next', -100))); },
      3: function (mv) { rest(0, 2); t.glow('d1r0', mv, L(3, '@company', 0), 2600); },
      4: function (mv) { rest(1, 2); var a = L(4, '@late', -260), way = [[0, at(2)], [a, at(2), t.IO], [a + 300, at(2, 90), t.IN], [a + 620, at(2)]]; if (mv) { t.move('a1k', true, way); t.tint('a1k', 'a1h', way, a, 320); } },
      5: function (mv) { rest(1, 2, BIG); t.move('a1g', mv, [[0, NONE], [260, NONE, t.OUT], [1250, BIG]]); },
      6: function (mv) {
        rest(0, 0, SMALL); t.move('a1g', mv, [[0, BIG], [60, BIG, t.IO], [900, SMALL]]);
        var way = hop(2, 0, L(6, '@finds', 0)), a = way[3][0]; if (mv) { t.move('a1h', true, way); t.tint('a1h', 'a1k', way, a - 300, 380); }
        t.glow('d1r0', mv, way[4][0], 1500);
      },
      7: function () { rest(0, 0, SMALL); }
    } };
  };
})();
