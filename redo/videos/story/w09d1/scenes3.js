/* The 3D diagrams: the host is a box of glass, the model and the clients are blocks in it, the servers are blocks outside. Each client has a cable with the same plug, and that plug is MCP. */
(function () {
  var k = KIT, S = k.S, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD;
  // ---- a small stage for the 3D diagrams. things: [id, function (n) { the pose at the end of sentence n, or 0 when it is not there }]; acts: {n: function () { its motion }}
  var GONE = { x: 0, y: 0, o: 0 };
  function stage(things, acts, last) { var go = {}, n; for (n = 0; n <= last; n++) (function (n) { go[n] = function (mv) { things.forEach(function (q) { v.move(q[0], false, [[0, q[1](n) || GONE]]); }); if (mv && acts[n]) acts[n](); }; })(n); return go; }
  var T = function (b, w, later) { return Math.max(0, k.when(b, w, 0) + (later || 0)); };
  var lift = function (id, P, a) { v.move(id, true, [[0, P], [a + 1, P, v.IO], [a + 260, Object.assign({}, P, { y: P.y - 12, z: (P.z || 0) + 30 }), v.IO], [a + 640, P]]); };
  // a way through some places: [[ms at the start, pose], ...], each part takes `ms`
  var way = function (id, list, ms, hide) { var K = [], i, a = list[0]; K.push([0, hide ? Object.assign({}, a[1], { o: 0 }) : a[1]]); if (hide) { K.push([a[0] + 1, Object.assign({}, a[1], { o: 0 })]); K.push([a[0] + 160, a[1]]); } for (i = 1; i < list.length; i++) { K.push([Math.max(list[i][0], K[K.length - 1][0] + 1), list[i - 1][1], v.IO]); K.push([K[K.length - 1][0] + (list[i][2] || ms || 600), list[i][1]]); } v.move(id, true, K); };
  var logo = function (n, z) { return '<svg width="' + z + '" height="' + z + '" viewBox="' + [-z / 2, -z / 2, z, z].join(' ') + '" style="vertical-align:-' + z * .22 + 'px;margin-right:10px;overflow:visible">' + (n === 'data' || n === 'serve' ? k.icon(n, 0, 0) : k.logo(n, 0, 0, z)) + '</svg>'; };
  var name3 = function (id, s, z) { return '<div class="a" id="' + id + '" style="left:0;top:0;width:0;height:0"><div class="a t" style="left:0;top:0;white-space:nowrap;font-size:' + (z || 24) + 'px;font-weight:650;color:#1F2A44">' + s + '</div></div>'; };

  // step 7: host, client and server
  S[7] = function () {
    var t = k.h7, KP = t.KP, B = { s: t.bold }, s = '', HX = 236, SX = 884, SW = 300, CX = 608, CY = 474, Y0 = 306;
    var P = { x: 466, y: 288, rx: -9, ry: -12 }, Q = { x: 1036, y: 288, rx: -9, ry: -12 }, on = function (x, y, z, more) { return Object.assign(v.on(P, { x: x, y: y, z: z }), more); }, sv = function (x, y, z, more) { return Object.assign(v.on(Q, { x: x, y: y, z: z }), more); };
    var MO = on(-112, 20, -34), CL = on(134, 20, -34), WIRE = { x: 768, y: Y0 + 4, z: 4, rx: -9, ry: 0 }, PLUG = { x: 872, y: Y0 + 4, z: 8, rx: -9, ry: -12 }, back = function (p, d) { return Object.assign({}, p, { x: p.x - d }); };
    var def = function (x, w, name, line, o1, o2) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (CY - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + CY + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (CY + 10) + ' v74" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 22, CY + 38, name, B), KP(o1)) + t.txt(x + 22, CY + 72, line, o2); };
    s += t.who('Nina', 150, 400, 1.45, { on: 2, now: ['2@nina'], wait: '@nina' }) + t.ar('M186,356 H206', [218, 356], { on: 2, wait: '@uses' });
    s += v.scene(v.shade('d6s', 560, 50, .12) + v.solid('d6w', '', 214, 13, 'slate', { d: 13, r: 6 }) + v.solid('d6p', '', 40, 46, 'blue', { d: 30, r: 8 })
      + v.glass('d6h', 452, 290, '', { d: 92, r: 26, e: 9 }) + v.solid('d6m', 'Model', 158, 112, 'violet', { d: 52, fs: 26 }) + v.solid('d6c', 'Client', 126, 92, 'blue', { d: 46, fs: 25 })
      + v.solid('d6v', '', 296, 270, 'violet', { d: 72, r: 24 }) + name3('d6n', logo('github', 28) + 'GitHub server') + v.solid('d6r', 'Read an issue', 232, 56, 'white', { d: 14, fs: 23 }) + v.solid('d6e', 'Change an issue', 232, 56, 'white', { d: 14, fs: 23 })
      + v.solid('d6q', 'Read issue 42', 168, 44, 'blue', { d: 12, fs: 21 }) + v.solid('d6a', 'Issue text', 140, 44, 'mint', { d: 12, fs: 21 }) + name3('d6l', logo('claude', 28) + 'Claude Code'), { on: 0 }, 'd6cam', [2400, '50% 34%']);
    s += t.tag('Host', HX + 140, CY + 47, { on: 1, off: '2@app', now: ['1@host'], wait: '@host' }) + t.tag('Client', CX + 62, CY + 47, { on: 1, off: '6@client', now: ['1@client'], wait: '@client' }) + t.tag('Server', SX + SW / 2, CY + 47, { on: 1, off: '4@server', now: ['1@server'], wait: '@server' });
    s += def(HX, 280, 'Host', 'The app that you use', { on: 2, now: ['2@app'], wait: '@app' }, { on: 2, wait: '@app' }) + def(CX - 68, 260, 'Client', 'Talks to the server', { on: 6, now: ['6@client'], wait: '@client' }, { on: 6, wait: '@talk' }) + def(SX, SW, 'Server', 'Does the work', { on: 4, now: ['4@server'], wait: '@server' }, { on: 4, wait: '@work' });
    s += part('<path class="wire" pathLength="1" d="M412,240 C512,226 476,118 548,118 H928 C968,118 982,124 984,138" fill="none" stroke="' + BAD + '" stroke-width="2.6"/><path class="tip" d="M0,0 L-13,-6.500 L-10,0 L-13,6.500 Z" transform="translate(984 148) rotate(90)" fill="' + BAD + '"/>' + k.cross(786, 118) + text(786, 96, 'Never directly', { a: 'middle' }), { on: 8, now: ['8@never'], cls: 'draw', wait: '@never' });
    s += t.tag('Like the nurse', CX + 62, CY + 132, { on: 9, now: ['9@nurse'], wait: '@nurse' }) + t.tag('Like the lab', SX + SW / 2, CY + 132, { on: 9, now: ['9@lab'], wait: '@lab' });
    var up = function (n, p) { return function (m) { return m >= n && p; }; }, RQ = [on(-112, 60, 26), on(134, 60, 26), { x: 776, y: 262, z: 40 }, sv(0, 104, 40)], AN = [sv(0, 104, 40), { x: 776, y: 354, z: 40 }, on(134, 92, 26), on(-112, 92, 26)];
    var go = stage([['d6s', up(2, { x: 480, y: 448, z: -200 })], ['d6h', up(2, P)], ['d6l', up(2, on(-196, -122, 8))], ['d6m', up(3, MO)], ['d6v', up(4, Q)], ['d6n', up(4, sv(-118, -114, 6))], ['d6r', up(5, sv(0, -34, 16))], ['d6e', up(5, sv(0, 38, 16))], ['d6c', up(6, CL)], ['d6w', up(6, WIRE)], ['d6p', up(6, PLUG)], ['d6q', function (n) { return n === 7 && RQ[3]; }], ['d6a', function (n) { return n >= 8 && AN[3]; }]], {
      2: function () { var a = T(2, '@app', -200); v.move('d6h', true, [[0, Object.assign({}, P, { ry: -52, z: -200, o: 0 })], [a + 1, Object.assign({}, P, { ry: -52, z: -200, o: 0 }), v.OUT], [a + 1000, P]]); var N = on(-196, -122, 8), D = { x: 480, y: 448, z: -200 }; v.move('d6s', true, [[0, Object.assign({ o: 0 }, D)], [a + 300, Object.assign({ o: 0 }, D)], [a + 1000, D]]); v.move('d6l', true, v.slide(N, T(2, '@claude', -200), 500, 60)); },
      3: function () { v.move('d6m', true, v.drop(MO, T(3, '@model', -100), 640, 190)); },
      4: function () { var a = T(4, '@server', -200); v.move('d6v', true, v.slide(Q, a, 760, 240)); v.move('d6n', true, v.slide(sv(-118, -114, 6), a, 760, 240)); },
      5: function () { v.move('d6r', true, v.slide(sv(0, -34, 16), T(5, '@reads', -150), 520, 160)); v.move('d6e', true, v.slide(sv(0, 38, 16), T(5, '@change', -150), 520, 160)); },
      6: function () { var a = T(6, '@client', -100), b = T(6, '@talk', -250); v.move('d6c', true, v.drop(CL, a, 640, 190)); [['d6w', WIRE], ['d6p', PLUG]].forEach(function (q) { v.move(q[0], true, [[0, Object.assign(back(q[1], 170), { o: 0 })], [b, Object.assign(back(q[1], 170), { o: 0 })], [b + 140, back(q[1], 140), v.IO], [b + 800, q[1]]]); }); },
      7: function () { way('d6q', [[T(7, '@request', 0), RQ[0]], [T(7, '@client', -500), RQ[1], 520], [T(7, '@client#2', -100), RQ[2], 560], [T(7, '@server', -400), RQ[3], 560]], 560, 1); },
      8: function () { way('d6a', [[T(8, '@answer', 0), AN[0]], [T(8, '@comes', -100), AN[1], 560], [T(8, '@same', -200), AN[2], 520], [T(8, '@way', 0), AN[3], 500]], 520, 1); },
      9: function () { lift('d6c', CL, T(9, '@nurse', -100)); [['d6v', Q], ['d6n', sv(-118, -114, 6)], ['d6r', sv(0, -34, 16)], ['d6e', sv(0, 38, 16)]].forEach(function (q) { lift(q[0], q[1], T(9, '@lab', -100)); }); }
    }, 9);
    return { s: s, dy: 14, go: go };
  };

  // step 8: the servers stand still, and then two boxes of glass show on which computer each one runs
  S[8] = function () {
    var t = k.h7, KP = t.KP, B = { s: t.bold }, s = '', LX = 104, LW = 676, IX = 872, IW = 312, Y = [286, 370, 454], C0 = { x: 640, y: 340, rx: -8, ry: -5 }, at = function (x, y, z) { return v.on(C0, { x: x - 640, y: y - 340, z: z || 0 }); };
    var SV = [['g', 'github', 'GitHub server', IX + IW / 2, 'violet'], ['d', 'data', 'Database server', 616, 'mint'], ['b', 'playwright', 'Browser server', 616, 'mint']];
    var q = function (x, y, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="18" fill="#fff" stroke="' + BAD + '" stroke-width="2"/>' + text(x, y + 8.4, '?', { a: 'middle', c: 'badt', s: t.bold }), KP(o)); };
    s += v.scene(v.shade('d7s', 700, 46, .12) + v.solid('d7h', '', 250, 324, 'sky', { d: 30, r: 22 }) + name3('d7t', logo('claude', 26) + 'Claude Code')
      + Y.map(function (y, i) { return v.solid('d7w' + i, '', i ? 116 : 510, 11, 'slate', { d: 11, r: 5 }) + v.solid('d7c' + i, 'Client', 118, 58, 'blue', { d: 34, fs: 23 }); }).join('') + SV.map(function (r) { return v.solid('d7' + r[0], logo(r[1], 26) + r[2], 252, 72, r[4], { d: 40, fs: 23 }); }).join('')
      + v.solid('d7o', 'A computer of GitHub', 252, 64, 'white', { d: 26, fs: 22 }) + v.glass('d7l', LW, 440, '', { d: 96, r: 30, e: 9 }) + v.glass('d7i', IW + 8, 440, '', { d: 96, r: 30, e: 9 }) + name3('d7m', 'Nina’s laptop') + name3('d7k', 'On the internet'), { on: 0 }, 'd7cam', [2600, '50% 40%']);
    s += q(744, Y[1] - 34, { on: 3, off: '4@database', now: [3], wait: '@which' }) + q(744, Y[2] - 34, { on: 3, off: '4@browser', now: [3], wait: '@which' }) + q(1156, Y[0] - 34, { on: 3, off: '6@github', now: [3], wait: '@which' });
    s += t.tag('Local: your own computer', LX + LW / 2, 612, { on: 5, now: ['5@local'], wait: '@local' }) + t.tag('Remote: another computer', IX + IW / 2, 612, { on: 7, now: ['7@remote'], wait: '@remote' });
    var up = function (n, p) { return function (m) { return m >= n && p; }; }, HO = at(262, 362, -40), NM = at(152, 208, -30), CP = Y.map(function (y) { return at(330, y, 2); }), SP = SV.map(function (r, i) { return at(r[3], Y[i], -20); }), WP = Y.map(function (y, i) { return i ? at(442, y, -14) : at(650, y, -14); }), LP = at(LX + LW / 2, 340, 34), IP = at(IX + IW / 2, 340, 34), OP = at(IX + IW / 2, 454, -20), far = function (p) { return Object.assign({}, p, { z: p.z - 420, o: 0 }); };
    var things = [['d7s', up(1, { x: 450, y: 566, z: -220 })], ['d7h', up(1, HO)], ['d7t', up(1, NM)], ['d7o', up(6, OP)], ['d7l', up(4, LP)], ['d7i', up(6, IP)], ['d7m', up(4, at(LX + 26, 134, 40))], ['d7k', up(6, at(IX + 24, 134, 40))]];
    Y.forEach(function (y, i) { things.push(['d7w' + i, up(2, WP[i])], ['d7c' + i, up(2, CP[i])], ['d7' + SV[i][0], up(1, SP[i])]); });
    return { s: s, go: stage(things, {
      1: function () { v.move('d7h', true, v.slide(HO, 100, 700, -160)); v.move('d7t', true, v.slide(NM, 100, 700, -160)); [['g', 0, '@github'], ['d', 1, '@database'], ['b', 2, '@browser']].forEach(function (r) { v.move('d7' + r[0], true, v.drop(SP[r[1]], T(1, r[2], -250), 620, 160)); }); },
      2: function () { var a = T(2, '@client', -200), b = T(2, '@each', -100); Y.forEach(function (y, i) { v.move('d7c' + i, true, v.drop(CP[i], a + i * 180, 520, 110)); var p = WP[i], o = Object.assign({}, p, { x: p.x - 70, o: 0 }); v.move('d7w' + i, true, [[0, o], [b + i * 220, o, v.OUT], [b + i * 220 + 460, p]]); }); },
      4: function () { var a = T(4, '@programs', -200); v.move('d7l', true, [[0, far(LP)], [a, far(LP), v.OUT], [a + 1000, LP]]); v.move('d7m', true, v.slide(at(LX + 26, 134, 40), T(4, '@laptop', -200), 420, 40)); lift('d7d', SP[1], T(4, '@database', -100)); lift('d7b', SP[2], T(4, '@browser', -100)); },
      5: function () { v.glow('d7lr', true, T(5, '@local', -100), 1400); },
      6: function () { var a = T(6, '@computer', -250); lift('d7g', SP[0], T(6, '@github', -100)); v.move('d7i', true, [[0, far(IP)], [a, far(IP), v.OUT], [a + 1000, IP]]); v.move('d7k', true, v.slide(at(IX + 24, 134, 40), a + 700, 420, 40)); v.move('d7o', true, v.drop(OP, a + 500, 560, 120)); },
      7: function () { v.glow('d7ir', true, T(7, '@remote', -100), 1700); }
    }, 7) };
  };

  // step 21: the whole picture. The plate between the clients and the servers is MCP: the same three holes for each plug
  S[21] = function () {
    var t = k.h7, KP = t.KP, B = { s: t.bold }, s = '', Y = [208, 274, 340], A = 96, AW = 1088, TY = 424, VX = [A + 28, A + 300, A + 560, A + 850], P = { x: 406, y: 246, rx: -9, ry: -9 }, at = function (x, y, z) { return v.on(P, { x: x - 406, y: y - 246, z: z || 0 }); };
    var SV = [['d', 'data', 'Database server', 'mint'], ['b', 'playwright', 'Browser server', 'mint'], ['g', 'github', 'GitHub server', 'violet']];
    s += t.who('Nina', 146, 346, 1.3, { on: 2, now: ['2@nina'], wait: 0 }) + t.ar('M182,300 H204', [216, 300], { on: 2, wait: '@works' });
    s += v.scene(Y.map(function (y, i) { return v.solid('d18w' + i, '', 246, 11, 'slate', { d: 11, r: 5 }); }).join('') + v.solid('d18p', '<span style="display:block;text-align:center">' + logo('mcp', 42).replace('margin-right:10px', 'margin:0') + '<br>MCP</span>', 100, 236, 'sky', { d: 40, fs: 26, r: 18 })
      + v.glass('d18h', 348, 268, '', { d: 84, r: 24, e: 8 }) + v.solid('d18m', 'Model', 130, 92, 'violet', { d: 44, fs: 24 }) + Y.map(function (y, i) { return v.solid('d18c' + i, 'Client', 108, 50, 'blue', { d: 30, fs: 22 }) + v.solid('d18s' + i, logo(SV[i][1], 25) + SV[i][2], 250, 56, SV[i][3], { d: 34, fs: 22 }) + v.solid('d18q' + i, '', 26, 26, 'blue', { d: 16, r: 13 }) + v.solid('d18a' + i, '', 26, 26, 'mint', { d: 16, r: 13 }); }).join('') + name3('d18t', logo('claude', 25) + 'Host: Claude Code', 23), { on: 0 }, 'd18cam', [2400, '50% 34%']);
    s += t.txt(1082, 236, 'On her', { on: 4, wait: '@laptop' }, { c: 'k' }) + t.txt(1082, 266, 'laptop', { on: 4, wait: '@laptop' }, { c: 'k' }) + t.txt(1082, 350, 'Internet', { on: 4, wait: '@internet' }, { c: 'k' });
    s += part(k.paper(A, TY, AW, 206, '', NAVY) + text(VX[0], TY + 45, 'Your turn: type', B), KP({ on: 6, now: [], wait: '@open' })) + t.chip(VX[0] + k.tw2('Your turn: type', 24, 650) + 12, TY + 37, 76, '/mcp', { on: 6, now: [], wait: '@slash' }) + part(text(VX[0] + k.tw2('Your turn: type', 24, 650) + 100, TY + 45, 'in your own project', B), KP({ on: 6, wait: '@slash' })) + part('<path class="rule" d="M' + (A + 28) + ',' + (TY + 62) + ' H' + (A + AW - 28) + '"/>', KP({ on: 7, wait: 0 }));
    ['Server', 'Who made it?', 'What can it change?', 'Last used?'].forEach(function (h, i) { var w = [0, '@who', '@change', '@last'][i]; s += t.txt(VX[i], TY + 98, h, { on: 7, wait: w }, { c: 'k' }) + part((i ? '' : k.logo('github', VX[0] + 13, TY + 134, 26)) + text(VX[i] + (i ? 0 : 38), TY + 142, ['GitHub', 'GitHub', 'issues, code', 'today'][i]), KP({ on: 7, wait: k.when(7, w, 0) + 250 })) + t.txt(VX[i], TY + 184, ['Your next one', '?', '?', '?'][i], { on: 7, wait: k.when(7, w, 0) + 500 }, i ? { c: 'badt', s: t.bold } : {}); });
    var up = function (n, p) { return function (m) { return m >= n && p; }; }, MO = at(310, 274, -30), PL = { x: 698, y: 274, z: 10, rx: -9, ry: -9 }, side = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -9, ry: -9 }; }, SP = Y.map(function (y) { return side(944, y, 0); }), CP = Y.map(function (y) { return at(498, y, -30); });
    var things = [['d18h', up(1, P)], ['d18t', up(1, at(250, 122, 6))], ['d18m', up(1, MO)], ['d18p', up(5, PL)]];
    Y.forEach(function (y, i) { things.push(['d18w' + i, up(1, side(690, y, -14))], ['d18c' + i, up(1, CP[i])], ['d18s' + i, up(1, SP[i])], ['d18q' + i, function () { return 0; }], ['d18a' + i, function () { return 0; }]); });
    return { s: s, dy: 6, go: stage(things, {
      1: function () { v.move('d18h', true, [[0, Object.assign({}, P, { ry: -46, z: -160 }), v.OUT], [1000, P]]); v.move('d18m', true, v.drop(MO, 500, 560, 150)); Y.forEach(function (y, i) { v.move('d18c' + i, true, v.drop(CP[i], 700 + i * 130, 500, 120)); v.move('d18s' + i, true, v.slide(SP[i], 800 + i * 130, 560, 200)); var p = side(690, y, -14), o = Object.assign({}, p, { x: p.x - 70, o: 0 }); v.move('d18w' + i, true, [[0, o], [1200 + i * 120, o, v.OUT], [1600 + i * 120, p]]); }); },
      2: function () { v.glow('d18hr', true, T(2, '@host', -100), 1300); lift('d18m', MO, T(2, '@model', -100)); },
      3: function () { Y.forEach(function (y, i) { [['q', '@sends', 574, 806], ['a', '@brings', 806, 574]].forEach(function (r) { var a = T(3, r[1], i * 160), p = side(r[2], y, 26), e = side(r[3], y, 26); v.move('d18' + r[0] + i, true, [[0, Object.assign({}, p, { o: 0 })], [a + 1, Object.assign({}, p, { o: 0 })], [a + 120, p, v.IO], [a + 780, e], [a + 900, Object.assign({}, e, { o: 0 })]]); }); }); },
      4: function () { [0, 1, 2].forEach(function (i) { lift('d18s' + i, SP[i], i < 2 ? T(4, '@laptop', i * 90 - 100) : T(4, '@internet', -100)); }); },
      5: function () { v.move('d18p', true, v.drop(PL, T(5, '@mcp', -100), 720, 240)); }
    }, 7) };
  };
})();
