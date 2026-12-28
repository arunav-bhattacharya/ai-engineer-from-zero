/* The 3D diagrams: the harness is a box of glass around the model, and its jobs are solid blocks in it. The payment service is the block with the closed shutter from the opening. */
(function () {
  var k = KIT, S = k.S, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, L = k.when;
  // ---- a small stage for the 3D diagrams. things: [id, function (n) { the pose at the end of sentence n, or 0 when it is not there }]; acts: {n: function () { its motion }}
  var GONE = { x: 0, y: 0, o: 0 };
  function stage(things, acts, last) { var go = {}, n; for (n = 0; n <= last; n++) (function (n) { go[n] = function (mv) { things.forEach(function (q) { v.move(q[0], false, [[0, q[1](n) || GONE]]); }); if (mv && acts[n]) acts[n](); }; })(n); return go; }
  var T = function (b, w, later) { return Math.max(0, k.when(b, w, 0) + (later || 0)); };
  var lift = function (id, P, a) { v.move(id, true, [[0, P], [a + 1, P, v.IO], [a + 260, Object.assign({}, P, { y: P.y - 12, z: (P.z || 0) + 30 }), v.IO], [a + 640, P]]); };
  // a way through some places: [[ms at the start, pose], ...], each part takes `ms`
  var way = function (id, list, ms, hide) { var K = [], i, a = list[0]; K.push([0, hide ? Object.assign({}, a[1], { o: 0 }) : a[1]]); if (hide) { K.push([a[0] + 1, Object.assign({}, a[1], { o: 0 })]); K.push([a[0] + 160, a[1]]); } for (i = 1; i < list.length; i++) { K.push([Math.max(list[i][0], K[K.length - 1][0] + 1), list[i - 1][1], v.IO]); K.push([K[K.length - 1][0] + (list[i][2] || ms || 600), list[i][1]]); } v.move(id, true, K); };
  var logo = function (n, z) { return '<svg width="' + z + '" height="' + z + '" viewBox="' + [-z / 2, -z / 2, z, z].join(' ') + '" style="vertical-align:-' + z * .22 + 'px;margin-right:10px;overflow:visible">' + (n === 'data' || n === 'serve' ? k.icon(n, 0, 0) : k.logo(n, 0, 0, z)) + '</svg>'; };
  var name3 = function (id, s, z) { return '<div class="a" id="' + id + '" style="left:0;top:0;width:0;height:0"><div class="a t" style="left:0;top:0;white-space:nowrap;font-size:' + (z || 24) + 'px;font-weight:650;color:#1F2A44">' + s + '</div></div>'; };
  var up = function (n, p) { return function (m) { return m >= n && p; }; }, back = function (p, d, o) { return Object.assign({}, p, { x: p.x - d }, o); };
  // the payment service: a white block with a slot and a closed shutter, as in the opening
  var service = function (id, w, h, d) { var i, q = ''; for (i = 0; i < 4; i++) q += '<div class="a" style="left:0;right:0;top:' + i * 25 + '%;height:23%;background:linear-gradient(180deg,#B9CAE8,#9DB3DA);border-radius:3px"></div>'; return v.solid(id, '', w, h, 'white', { d: d, r: 18 }).replace(/<\/div>$/, '<div class="a" style="inset:0;border-radius:18px;box-shadow:inset 0 0 0 1.7px rgba(116,143,194,.7);transform:translateZ(1.5px)"><div class="a t" style="left:0;right:0;top:14px;text-align:center;font-size:24px;font-weight:700;color:#1B2438">Payment service</div><div class="a" style="left:' + w * .16 + 'px;right:' + w * .16 + 'px;top:54px;height:12px;border-radius:6px;background:#22304F"></div><div class="a" style="left:' + w * .16 + 'px;right:' + w * .16 + 'px;top:80px;bottom:16px;border-radius:9px;overflow:hidden;background:#7F98C6">' + q + '</div></div></div>'); };

  // step 8: the harness
  S[8] = function () {
    var t = k.o12, w = k.work, KP = t.KP, B = t.B, s = '', P = { x: 446, y: 304, rx: -9, ry: -10 }, at = function (x, y, z) { return v.on(P, { x: x, y: y, z: z === undefined ? -34 : z }); }, Q = { x: 1044, y: 206, z: 0, rx: -9, ry: -10 };
    var J = [['Runs the tools', 3, '@starts', 'sky'], ['Saves the state', 4, '@saves', 'sand'], ['Writes the trace', 5, '@trace', 'sky'], ['Ends the run', 6, '@ends', 'mint']], JP = J.map(function (r, i) { return at(164, -90 + i * 72); }), MO = at(-176, 4), AK = [at(-176, 96, 24), at(164, -46, 40), { x: 866, y: 212, z: 60 }, { x: 1040, y: 300, z: 60 }], RS = [{ x: 1040, y: 262, z: 60 }, { x: 866, y: 262, z: 60 }, at(20, -46, 40), at(-176, 96, 24)];
    s += v.scene(v.shade('e8s', 700, 50, .12) + v.glass('e8h', 700, 380, '', { d: 92, r: 28, e: 9 }) + name3('e8n', 'Harness: the code around the model') + v.solid('e8m', k.signed('llm', 'Model', 30), 178, 122, 'violet', { d: 54, fs: 28 }) + J.map(function (r, i) { return v.solid('e8j' + i, r[0], 288, 62, r[3], { d: 34, fs: 24 }); }).join('') + service('e8p', 250, 170, 60)
      + v.solid('e8a', 'Ask the payment service', 268, 46, 'blue', { d: 12, fs: 21 }) + v.solid('e8r', 'Result', 110, 46, 'mint', { d: 12, fs: 22 }), { on: 0 }, 'e8cam', [2400, '50% 34%']);
    s += part('<rect class="hl" x="834" y="336" width="356" height="156" rx="14"/><rect class="sheet" x="840" y="342" width="344" height="144" rx="10"/>' + k.known('trace', 877, 372, 28) + text(900, 380, 'Trace', B) + ['call 1: the model', 'tool: payment service'].map(function (q, i) { return text(864, 418 + i * 38, q); }).join(''), KP({ on: 5, now: ['5@line'], wait: '@line' }));
    s += w.tag('Agent = model + harness', 640, 556, { on: 7, now: ['7@agent'], wait: '@together' }) + w.note(806, 562, 'Formula: LangChain, March 2026', { on: 7, wait: '@agent' }) + part(k.logo('claude', 392, 610, 34), KP({ on: 8, wait: '@claude' })) + w.ltag('Claude Code: 2 minutes for a command', 424, 610, { on: 8, now: ['8@claude', '8@limit'], wait: '@claude' });
    var things = [['e8s', up(1, { x: 460, y: 512, z: -200 })], ['e8h', up(1, P)], ['e8n', up(1, at(-318, -174, 6))], ['e8m', up(0, MO)], ['e8p', up(2, Q)], ['e8a', function (n) { return n === 2 && AK[0]; }], ['e8r', function (n) { return n >= 3 && RS[3]; }]];
    J.forEach(function (r, i) { things.push(['e8j' + i, up(r[1], JP[i])]); });
    var acts = {
      1: function () { var a = T(1, '@code', -300), F = Object.assign({}, P, { z: 420, ry: -40, o: 0 }), N = at(-318, -174, 6); v.move('e8h', true, [[0, F], [a, F, v.OUT], [a + 1100, P]]); v.move('e8n', true, v.slide(N, T(1, '@harness', -500), 480, 60)); },
      2: function () { lift('e8m', MO, T(2, '@model', -100)); v.move('e8p', true, v.slide(Q, T(2, '@payment', -300), 700, 240)); way('e8a', [[T(2, '@ask', -100), AK[0]]], 500, 1); },
      3: function () { v.move('e8j0', true, v.drop(JP[0], T(3, '@harness', -100), 600, 120)); var a = T(3, '@starts', -200); v.move('e8a', true, [[0, AK[0]], [a, AK[0], v.IO], [a + 420, AK[1], v.IO], [a + 840, AK[2], v.IO], [a + 1250, AK[3]], [a + 1400, Object.assign({}, AK[3], { o: 0 })]]); var b = Math.max(a + 1500, T(3, '@result', -200)); way('e8r', [[b, RS[0]], [b + 200, RS[1], 420], [b + 640, RS[2], 420], [b + 1080, RS[3], 420]], 420, 1); }
    };
    [1, 2, 3].forEach(function (i) { acts[J[i][1]] = function () { v.move('e8j' + i, true, v.drop(JP[i], T(J[i][1], J[i][2], -200), 600, 120)); }; });
    acts[7] = function () { lift('e8m', MO, T(7, '@model', -100)); v.glow('e8hr', true, T(7, '@harness', -100), 1500); }; acts[8] = function () { lift('e8j3', JP[3], T(8, '@limit', -100)); };
    return { s: s, dy: 6, go: stage(things, acts, 8) };
  };

  // step 9: the limit in code, and what happens in time. A gate comes down after five seconds: 5 seconds are 340 units
  S[9] = function () {
    var t = k.o12, w = k.work, C = k.tokd, KP = t.KP, B = t.B, RED = t.RED, s = '', a = 372, b = 450, X0 = 250, X5 = 610, tilt = { rx: -14, ry: 0 }, at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, tilt); };
    s += t.file(96, 104, 1088, 'harness.py: the wait for a tool', [['worker = threading.' + C.f('Thread') + '(target=call, daemon=' + C.k('True') + ')', { now: ['2@thread'] }, 'add'], ['worker.' + C.f('start') + '()', { now: ['2@starts'] }, 'add'], ['worker.' + C.f('join') + '(seconds ' + C.k('or None') + ')' + C.c('    # here: 5 seconds'), { now: ['3@waits', '3@five'] }, 'add']], { on: 0 });
    s += part(text(96, b + 8, 'Tool', B), KP({ on: 2, wait: '@tool' })) + part(text(96, a + 8, 'Main code', B), KP({ on: 3, now: [], wait: '@main' })) + part(text(X5 + 8, 325, '5 seconds', { a: 'middle', s: 'font-weight:650' }), KP({ on: 3, now: [], wait: '@five' }));
    // the call of the tool grows behind a window, so it has no end at the right
    s += v.part('<div class="a" style="left:' + (X0 - 4) + 'px;top:' + (b - 60) + 'px;width:' + (1196 - X0) + 'px;height:104px;overflow:hidden;perspective:2600px;perspective-origin:50% 0"><div class="a d3" style="inset:0">' + v.solid('e9t', '', 1200, 52, 'clay', { d: 30, r: 10 }) + '</div></div>', { on: 2, wait: '@tool' }) + part(text(X0 + 24, b + 8, 'no answer, and no end', { s: 'fill:#fff;font-weight:650' }), KP({ on: 2, wait: '@second' }));
    s += v.scene(v.solid('e9m', 'waits 5 seconds', 344, 52, 'sky', { d: 30, fs: 24, r: 10 }) + v.solid('e9w', 'writes a result itself', 534, 52, 'mint', { d: 30, fs: 24, r: 10 }) + v.solid('e9g', '', 16, 142, 'blue', { d: 54, r: 7 }), { on: 0 }, 'e9cam', [2600, '50% 40%']);
    s += w.card(96, 495, 1088, ['FAILED: get_payment_status gave no answer in 5 s.', 'Do not call it again. Tell the user that this data is not available now.'], { on: 5, now: ['5@failed', '5@call'], wait: '@failed' }, RED);
    s += w.tag('The service is silent', 420, 624, { on: 6, now: ['6@silent'], wait: '@payment' }) + w.tag('The app goes on', 860, 624, { on: 6, now: ['6@goes'], wait: '@app' });
    var TL = { x: 604, y: 62, z: 0, rx: -14 }, TS = Object.assign({}, TL, { x: -600 }), TM = Object.assign({}, TL, { x: 300 - 600 }), M = at(X0 + 172, a), W = at(X5 + 16 + 282, a), G = at(X5 + 8, 414, 30);
    return { s: s, dy: -2, go: stage([['e9t', function (n) { return n < 2 ? TS : n === 2 ? Object.assign({}, TL, { x: -120 }) : TL; }], ['e9m', up(3, M)], ['e9w', up(4, W)], ['e9g', up(3, G)]], {
      2: function () { var q = T(2, '@tool', -100); v.move('e9t', true, [[0, TS], [q, TS, 'linear'], [q + 2300, Object.assign({}, TL, { x: -120 })]]); },
      3: function () { v.move('e9t', true, [[0, Object.assign({}, TL, { x: -120 }), 'linear'], [3300, TL]]); v.move('e9m', true, v.slide(M, T(3, '@waits', -200), 900, -120)); v.move('e9g', true, v.drop(G, T(3, '@five', -200), 640, 220)); },
      4: function () { v.move('e9w', true, v.slide(W, T(4, '@harness', -100), 760, -160)); },
      6: function () { lift('e9w', W, T(6, '@goes', -100)); }
    }, 6) };
  };

  // step 17: the whole picture
  S[17] = function () {
    var t = k.o12, w = k.work, KP = t.KP, B = t.B, s = '', P = { x: 500, y: 250, rx: -9, ry: -9 }, at = function (x, y, z) { return v.on(P, { x: x, y: y, z: z === undefined ? -30 : z }); }, Q = { x: 1050, y: 306, z: 0, rx: -9, ry: -9 }, MO = { x: 1050, y: 154, z: 0, rx: -9, ry: -9 };
    var H = [['Saved state', 2, '@state', 'sand'], ['Limit: 5 seconds', 3, '@waits', 'sky'], ['FAILED', 4, '@failed', 'clay'], ['Trace', 4, '@trace', 'slate']], HP = H.map(function (r, i) { return at(0, -60 + i * 54); });
    s += w.who('cu21', 156, 268, 1.45, { on: 0, now: ['2@customer', '5@customer'] }, 0, 'Customer');
    s += v.scene(v.glass('e17h', 350, 288, '', { d: 84, r: 24, e: 8 }) + name3('e17n', 'Harness') + H.map(function (r, i) { return v.solid('e17j' + i, r[0] === 'Trace' ? k.signed('trace', r[0], 24) : r[0], 280, 46, r[3], { d: 28, fs: 23, r: 10 }); }).join('') + v.solid('e17m', k.signed('llm', 'Model', 28), 200, 86, 'violet', { d: 44, fs: 26 }) + service('e17p', 236, 138, 46), { on: 0 }, 'e17cam', [2400, '50% 34%']);
    s += w.ar('M226,190 H300', [312, 190], { on: 2, wait: '@asks' }) + w.ar('M694,140 H922', [934, 140], { on: 2, wait: '@calls' }) + w.ar('M930,172 H706', [694, 172], { on: 3, wait: '@asks' }, GREEN, { a: 180 }) + w.ar('M694,306 H904', [916, 306], { on: 3, wait: '@waits' }) + part(text(806, 340, 'No answer', { a: 'middle', c: 'badt', s: 'font-weight:650' }), KP({ on: 4, wait: '@no' })) + w.no(890, 332, { on: 4, wait: '@answer' });
    s += w.ar('M310,240 H238', [226, 240], { on: 5, wait: '@tells' }, GREEN, { a: 180 }) + w.tag('Not available now', 192, 372, { on: 5, now: ['5@truth'], wait: '@truth' });
    s += part(k.paper(96, 424, 1088, 190, '', NAVY) + text(124, 468, 'Your turn: one tool call in your own app', B) + '<path class="rule" d="M124,486 H1156"/>', KP({ on: 6, wait: 0 })) + [['1', 'Find a tool call with no time limit', 6, '@find'], ['2', 'Make this tool silent, and look at your app', 7, '@make']].map(function (r, i) { var y = 524 + i * 50; return t.num(142, y - 8, r[0], { on: r[2], wait: r[3] }) + part('<rect class="hl" x="168" y="' + (y - 30) + '" width="640" height="44" rx="8"/>' + text(180, y, r[1]), KP({ on: r[2], now: [r[2]], wait: r[3] })); }).join('');
    var things = [['e17h', up(1, P)], ['e17n', up(1, at(-150, -132, 6))], ['e17m', up(1, MO)], ['e17p', up(3, Q)]]; H.forEach(function (r, i) { things.push(['e17j' + i, up(r[1], HP[i])]); });
    var dr = function (i) { v.move('e17j' + i, true, v.drop(HP[i], T(H[i][1], H[i][2], -200), 560, 110)); };
    return { s: s, dy: 6, go: stage(things, {
      1: function () { v.move('e17h', true, [[0, Object.assign({}, P, { ry: -46, z: -160 }), v.OUT], [1000, P]]); v.move('e17m', true, v.slide(MO, 400, 700, 200)); },
      2: function () { dr(0); lift('e17m', MO, T(2, '@model', -100)); }, 3: function () { dr(1); v.move('e17p', true, v.slide(Q, T(3, '@payment', -300), 700, 220)); }, 4: function () { dr(2); dr(3); }, 5: function () { lift('e17m', MO, T(5, '@model', -100)); }
    }, 7) };
  };
})();
