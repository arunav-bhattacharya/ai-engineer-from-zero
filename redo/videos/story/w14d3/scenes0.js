/* Step 1, the opening, in the studio look: the design of Zoe as blocks: Agent, Worker and a glass box, Payments. The interviewer takes the Worker away; a new one comes and pays again, and the second payment turns to clay. Then the name, Agent platform: the History slides under the worker, and one payment stays. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var A0 = { x: 806, y: 372, z: -300, ry: -44, rx: 12 }, A = { x: 800, y: 384, ry: -20, rx: 12, s: .81 }, C = { x: 868, y: 452, ry: -22, rx: 12, s: .76 }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var s = t.light(), html = '', Z = k.CAST.Zoe;
    s += t.person('g1p', Z, { on: 0, off: 5 }, HERE) + t.person('g1q', Object.assign({}, Z, { mood: 'sad' }), { on: 4, off: 6, wait: '@again' }, HERE) + t.tag(100, 604, 'Zoe', 'developer', { on: 0, off: 6 });
    html += t.solid('g1f', '', 960, 22, 'slate', { d: 240, r: 14 }) + t.solid('g1a', 'Agent', 200, 150, 'violet', { d: 150, r: 18, fs: 42 }) + t.solid('g1w', 'Worker', 220, 150, 'blue', { d: 150, r: 18, fs: 42 }) + t.solid('g1n', 'New worker', 220, 150, 'sky', { d: 150, r: 18, fs: 33 }) + t.glass('g1g', 260, 210, '', { d: 170, r: 24, e: 9 }) + t.solid('g1l', 'Payments', 200, 44, 'slate', { d: 12, r: 12, fs: 28 }) + t.solid('g1h', 'History', 520, 52, 'mint', { d: 60, r: 14, fs: 32 }) + t.solid('g1c', '$84.50', 170, 60, 'mint', { d: 90, r: 14, fs: 34 }) + t.solid('g1b', '$84.50', 170, 60, 'mint', { d: 90, r: 14, fs: 34 }) + t.solid('g1x', '$84.50', 170, 60, 'clay', { d: 90, r: 14, fs: 34 });
    s += t.scene(t.shade('g1s', 1020, 130, .14) + '<div class="a d3" id="g1m" style="left:0;top:0">' + html + '</div>', { on: 0 }, 'g1z');
    s += t.from(424, 62, 'Interviewer', ['This machine stopped.', 'What now?'], { on: 3, off: 6, wait: '@takes' });
    s += t.stamp(960, 92, 'Paid twice', { on: 5, off: 6, wait: '@two' });
    s += t.name(84, 60, ['Agent platform'], ['It keeps the work,', 'the secrets and the limits'], { on: 6, wait: '@platform' }, '@keeps', 108) + t.promise(84, 360, [['Survive a crash', '@survives'], ['Guard the secrets', '@guards'], ['Stop a run in time', '@stops']], 7);
    var foot = function (P) { return { x: P.x, y: P.y + 180 * (P.s || 1), z: -260, s: P.s || 1 }; }, NO = { x: 0, y: 0, o: 0 }, P = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0 }, m); }, small = function (p) { return Object.assign({}, p, { s: .001 }); };
    var AG = P(-340, 0), W = P(-60, 0), BIN = P(280, -30), ONE = P(280, 28, 10), TWO = P(280, -36, 10), H = P(-60, 100, 150), OUT = P(-60, -90, -330);
    // n: 0 the first design; 1 one payment, no worker; 2 a new worker, two payments; 3 the history and one payment
    function rest(G, n) {
      t.move('g1m', false, [[0, G]]); t.move('g1s', false, [[0, foot(G)]]); t.move('g1f', false, [[0, P(0, 88, 0)]]); t.move('g1a', false, [[0, AG]]); t.move('g1g', false, [[0, BIN]]); t.move('g1l', false, [[0, P(280, 100, 112)]]);
      t.move('g1w', false, [[0, n === 0 ? W : NO]]); t.move('g1n', false, [[0, n > 1 ? W : NO]]); t.move('g1h', false, [[0, n === 3 ? H : NO]]); t.move('g1c', false, [[0, n ? ONE : NO]]); t.move('g1b', false, [[0, NO]]); t.move('g1x', false, [[0, n === 2 ? TWO : NO]]);
    }
    var pay = function (id, e, at) { var a = P(-60, -10, 90), m = P(110, -200, 60), u = P(e.x, -190, 10); t.move(id, true, [[0, small(a)], [at, small(a), t.OUT], [at + 160, a, t.IO], [at + 560, m, t.IO], [at + 820, u, t.IN], [at + 1200, e, t.OUT], [at + 1290, P(e.x, e.y - 12, 10), t.IN], [at + 1380, e]]); };
    var hop = function (id, p, at) { t.move(id, true, [[0, p], [at, p, t.IO], [at + 240, P(p.x, p.y - 18, p.z), t.IO], [at + 720, p]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); t.move('g1m', mv, [[0, A0, t.OUT], [1500, A]]); t.move('g1s', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); if (!mv) return; hop('g1a', AG, L(1, '@agents')); hop('g1g', BIN, L(1, '@bills'));
        t.sway('g1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { rest(A, 0); },
      3: function (mv) { rest(A, 1); if (!mv) return; var a = L(3, '@takes', 300); pay('g1c', ONE, 0); a = Math.max(a, 1300); t.move('g1w', true, [[0, W], [a, W, t.IO], [a + 200, P(-60, 8), t.OUT], [a + 900, OUT, t.IO], [a + 1200, small(OUT)]]); },
      4: function (mv) { rest(A, 2); if (!mv) return; var a = L(4, '@new', -100), b = Math.max(a + 900, L(4, '@pays', -500)), up = P(-60, -90, 0); t.move('g1n', true, [[0, small(up)], [a, small(up), t.OUT], [a + 160, up, t.IN], [a + 620, W]]); pay('g1b', TWO, b); t.move('g1b', true, [[0, small(P(-60, -10, 90))], [b, small(P(-60, -10, 90)), t.OUT], [b + 160, P(-60, -10, 90), t.IO], [b + 560, P(110, -200, 60), t.IO], [b + 820, P(280, -190, 10), t.IN], [b + 1200, TWO], [b + 1300, TWO], [b + 1340, small(TWO)]]); t.move('g1x', true, [[0, small(TWO)], [b + 1290, small(TWO)], [b + 1330, TWO, t.OUT], [b + 1450, P(280, -50, 10), t.IN], [b + 1580, TWO]]); },
      5: function () { rest(A, 2); },
      6: function (mv) { rest(C, 3); if (!mv) return; t.move('g1m', true, [[0, A], [330, A, t.IO], [1300, C]]); t.move('g1s', true, [[0, foot(A)], [330, foot(A), t.IO], [1300, foot(C)]]); var a = L(6, '@keeps', 0), far = P(-60, 100, 420); t.move('g1x', true, [[0, TWO], [a + 700, TWO, t.IO], [a + 1000, small(TWO)]]); t.move('g1h', true, [[0, small(far)], [a, small(far), t.OUT], [a + 160, far, t.IN], [a + 700, H]]); },
      7: function () { rest(C, 3); }
    } };
  };
})();
