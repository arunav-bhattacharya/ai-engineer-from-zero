/* Step 1, the opening, in the studio look: a customer asks about a late fee. The answer comes from six blocks on one board, and one block is wrong. All six run again; then only three of them */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, G = k.g6;
  var CUSTOMER = { pose: 'phone', top: '#7C8FB5', topD: '#64779C', hair: '#6B4A32', beard: 1, skin: '#E3B594', skinD: '#CC9A78', pants: '#39435C', pantsD: '#2D364C' }, HERE = { x: 176, y: 1000, z: 9.4 };
  var A = { x: [-255, -80, 105, 270], y: 0, d: 92, w: 124, h: 66, fs: 25, dep: 60, rx: 0, ry: 0, r: 14 }, F = function (n) { var p = G.at(n, A); p.z = 40; return p; };
  var RAIL = G.EDGE.map(function (e, i) { var a = G.at(e[0], A), b = G.at(e[1], A), dx = b.x - a.x, dy = b.y - a.y; return { id: 'g1r' + i, w: Math.round(Math.hypot(dx, dy)), p: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: 6, rz: Math.atan2(dy, dx) * 180 / Math.PI } }; });
  var P0 = { x: 886, y: 420, z: -260, ry: -44, rx: -30 }, P1 = { x: 886, y: 410, z: -70, ry: -18, rx: -24, s: .94 }, CS = ['base', 'bad', 'run', 'ok'];
  function set(st) { G.N.forEach(function (n) { CS.forEach(function (c) { t.move('g1' + n + c, false, [[0, st[n] === c ? F(n) : G.GONE]]); }); }); RAIL.forEach(function (r) { t.move(r.id, false, [[0, r.p]]); }); t.move('g1b', false, [[0, { x: 8, y: 0, z: -26 }]]); }
  function hop(n, c, a) { var p = F(n); t.move('g1' + n + c, true, [[0, p], [a, p, t.OUT], [a + 240, Object.assign({}, p, { z: p.z + 46, y: p.y - 14 }), t.IO], [a + 640, p]]); }
  function turn(n, from, to, a) { var p = F(n), way = [[0, p], [a, p, t.OUT], [a + 240, Object.assign({}, p, { z: p.z + 46, y: p.y - 14 }), t.IO], [a + 660, p]]; t.move('g1' + n + from, true, way); t.tint('g1' + n + from, 'g1' + n + to, way, a + 100, 240); }
  var BAD = Object.assign(G.all('base'), { yes: 'bad' }), FIX = { plan: 'ok', yes: 'run', no: 'ok', fee: 'ok', memo: 'run', check: 'run' };
  S[1] = function () {
    var s = t.light();
    s += t.person('p1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('p1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 5, wait: '@old' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene('<div class="a d3" id="g1g" style="left:0;top:0;width:0;height:0">' + t.solid('g1b', '', 690, 296, 'slate', { d: 22, r: 34 }) + RAIL.map(function (r) { return t.solid(r.id, '', r.w, 12, 'slate', { d: 10, r: 5 }); }).join('') + G.html('g1', A, CS) + '</div>', { on: 0 }, 'g1m');
    s += t.says(296, 40, ['Do I pay a fee,', 'one day late?'], { on: 1, off: 5, wait: '@late#2' }, { size: 28, tail: 34 });
    s += t.sheet(330, 172, 250, 132, 'Bill app', { on: 2, off: 5, wait: '@says' }) + t.words(361, 256, 30, ['Yes, $5'], { on: 2, off: 5, wait: '@yes' });
    s += t.tag(640, 112, 'Today', '3 days are free', { on: 2, off: 5, wait: '@today' }) + t.stamp(800, 590, 'You pay 6 times', { on: 4, off: 5, wait: '@pay' }, -4) + t.note(760, 620, 'Six steps, one old page', { on: 3, off: 4, wait: '@only' });
    s += t.name(84, 86, ['Graph', 'repair'], ['Run again only', 'what the fault can reach'], { on: 5, wait: '@graph' }, '@again', 116);
    s += t.promise(92, 478, [['Find the steps', '@find'], ['Keep the good ones', '@keep'], ['When an old check counts', '@old']], 6);
    function rest(P, st) { t.move('g1g', false, [[0, P]]); set(st); }
    var B = G.all('base');
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, B); },
      1: function (mv) { rest(P1, B); t.move('g1g', mv, [[0, P0, t.OUT], [1600, P1]]); if (mv) ['p1p', 'p1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { rest(P1, B); },
      3: function (mv) { rest(P1, BAD); if (!mv) return; var a = L(3, '@six', 0); ['plan', 'no', 'fee', 'memo', 'check'].forEach(function (n, i) { hop(n, 'base', a + i * 110); }); turn('yes', 'base', 'bad', Math.max(a + 700, L(3, '@one', 0))); },
      4: function (mv) { rest(P1, G.all('run')); if (!mv) return; var a = L(4, '@runs', 0); G.N.forEach(function (n, i) { turn(n, BAD[n], 'run', a + i * 170); }); },
      5: function (mv) { rest(P1, FIX); if (!mv) return; var a = L(5, '@again', 0); ['plan', 'no', 'fee'].forEach(function (n, i) { turn(n, 'run', 'ok', Math.max(300, a - 900) + i * 130); }); ['yes', 'memo', 'check'].forEach(function (n, i) { hop(n, 'run', a + 300 + i * 420); }); },
      6: function () { rest(P1, FIX); }
    } };
  };
})();
