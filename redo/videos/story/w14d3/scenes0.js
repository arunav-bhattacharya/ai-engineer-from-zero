/* Step 1, the opening: the design of Zoe hangs on a white board: AI agent, Machine, Customer. The interviewer takes the Machine away, only its dashed place stays. A new machine comes and sends the same payment again, and the second 84.50 dollars lie in clay at the customer. Then a history lies below the machine, and only one payment stays. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, I = k.ink, P = { x: 400, y: 236, rx: 3, ry: 13 }, INK = '#16233F';
  var AG = [-222, -40], MA = [-24, -40], CU = [204, -8], SLOT = [22, 88], HI = [-116, 106];
  var pt = function (u, v, z) { return I.at(P, u, v, z || 0); }, way = function (a, b, m) { return Object.assign({ x: b[0] - a[0], y: b[1] - a[1] }, m); }, box = function (w, h, o) { return I.svg(I.box(P, w, h, o)); }, n1 = function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); };
  // a magnet on the board: a block with its word. The middle of the piece is the middle of the block
  var magnet = function (id, q, w, h, c, word, col, fs) { return I.piece(id, pt(q[0], q[1], 20), box(w, h, { c: c, d: 20, r: 18, z: 22, at: [q[0], q[1], 0] }) + I.word(P, word, q[1], 22, fs || 29, col || '#fff', q[0])); };
  // a line of the pen on the board, drawn from its start to its end (pathLength 1)
  var pen = function (id, pts, head) { var e = pts[pts.length - 1], b = pts[pts.length - 2], dx = e[0] - b[0], dy = e[1] - b[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, H = [[e[0] - 15 * ux - 9 * uy, e[1] - 15 * uy + 9 * ux], e, [e[0] - 15 * ux + 9 * uy, e[1] - 15 * uy - 9 * ux]], d = function (Q) { return 'M' + Q.map(function (q) { return n1(pt(q[0], q[1], 1)); }).join('L'); }; return I.svg('<g fill="none" stroke="#24406F" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path id="' + id + '" pathLength="1" stroke-dasharray="1 2" d="' + d(pts) + '"/>' + (head === 0 ? '' : '<path id="' + id + 'h" d="' + d(H) + '"/>') + '</g>'); };
  var draw = function (id, mv, at, ms) { var e = k.el(id), h = k.el(id + 'h'); if (!mv) return; e.animate([{ strokeDashoffset: 1.02 }, { strokeDashoffset: 0 }], { duration: ms * k.RATE, delay: Math.max(0, at) * k.RATE, fill: 'backwards', easing: 'ease-in-out' }); if (h) I.fade(id + 'h', 1, at + ms - 60, 120, 0, 1); };
  S[1] = function () {
    var s = t.light(), html, dash = function () { var q = [[-82, -50], [82, -50], [82, 50], [-82, 50]].map(function (c) { return n1(pt(MA[0] + c[0], MA[1] + c[1], 1)); }); return I.svg('<path d="M' + q.join('L') + 'Z" fill="#F1D3CA" fill-opacity=".35" stroke="#C0614A" stroke-width="3.5" stroke-dasharray="11 9" stroke-linejoin="round" stroke-linecap="round"/>'); };
    var pay = function (id, i, c) { var v = SLOT[i]; return I.piece(id, pt(CU[0], v, 34), box(150, 54, { c: c, d: 12, r: 14, z: 36, at: [CU[0], v, 0] }) + I.word(P, '$84.50', v, 36, 30, '#fff', CU[0])); };
    s += I.room('g1p', 'zoe-office', 'right', { on: 0, off: 6 }) + t.tag(466, 594, 'Zoe', 'developer', { on: 0, off: 6 });
    html = box(664, 372, { c: 'steel', d: 18, r: 22, z: -2 }) + box(636, 344, { c: 'white', d: 3, r: 12, z: 0 }) + box(210, 12, { c: 'mist', d: 34, r: 5, z: 34, at: [150, 190, 0] }) + box(92, 10, { c: 'blue', d: 9, r: 4, z: 22, at: [150, 179, 0] })
      + '<div class="a" id="g1o1" style="inset:0">' + pen('g1l1', [[AG[0] + 82, AG[1]], [MA[0] - 88, MA[1]]]) + '</div><div class="a" id="g1o2" style="inset:0">' + pen('g1l2', [[MA[0] + 86, MA[1]], [CU[0] - 105, MA[1]]])
      + '</div><div class="a" id="g1d" style="inset:0">' + dash() + '</div>'
      + magnet('g1a', AG, 152, 92, 'sky', 'AI agent', INK)
      + I.piece('g1c', pt(CU[0], CU[1], 0), box(194, 276, { c: 'mist', d: 14, r: 20, z: 15, at: [CU[0], CU[1], 0] }) + I.word(P, 'Customer', -108, 15, 29, INK, CU[0]) + I.word(P, 'paid', -72, 15, 26, '#48546B', CU[0]))
      + '<div class="a" id="g1h" style="inset:0">' + pen('g1l3', [[MA[0], 14], [MA[0], 66]]) + magnet('g1hb', HI, 372, 66, 'navy', 'History: paid', '#fff', 30) + '</div>'
      + pay('g1x', 1, 'blue') + pay('g1z', 1, 'clay') + pay('g1y', 0, 'blue')
      + magnet('g1m', MA, 160, 98, 'blue', 'Machine') + magnet('g1n', MA, 160, 98, 'steel', '<div style="text-align:center;line-height:1.15">New<br>machine</div>', INK, 28);
    s += t.part('<div class="a" id="g1w" style="inset:0;transform-origin:400px 236px">' + html + '</div>', { on: 0 });
    s += t.from(158, 462, 'Interviewer', ['This machine stopped.', 'What now?'], { on: 3, off: 6, wait: '@machine' }) + t.stamp(250, 304, 'Paid twice', { on: 5, off: 6, wait: '@two' }, -5);
    s += t.name(84, 70, ['Agent', 'platform'], ['The system around the agents'], { on: 6, wait: '@platform' }, '@around', 96) + t.promise(92, 400, [['Survive a crash', '@survives'], ['Guard the secrets', '@guards'], ['Stop a run in time', '@stops']], 7);
    var no = { o: 0 }, here = {}, G = { x: 496, y: 96, s: .93 }, FROM = way(pt(CU[0], SLOT[0], 34), pt(MA[0], MA[1], 34)), FROM2 = way(pt(CU[0], SLOT[1], 34), pt(MA[0], MA[1], 34));
    // n: -1 only the agent; 0 the design; 1 one payment, the machine is gone; 2 a new machine and two payments; 3 the history and one payment
    function rest(n, sad) {
      t.move('g1w', false, [[0, n === 3 ? G : here]]); t.move('g1a', false, [[0, here]]);
      t.move('g1m', false, [[0, n ? no : here]]); t.move('g1c', false, [[0, n < 0 ? no : here]]); ['g1o1', 'g1o2'].forEach(function (id) { I.fade(id, 0, 0, 0, 0, n < 0 ? 0 : 1); }); t.move('g1n', false, [[0, n > 1 ? here : no]]); t.move('g1y', false, [[0, n > 0 ? here : no]]); t.move('g1x', false, [[0, no]]); t.move('g1z', false, [[0, n === 2 ? here : no]]); t.move('g1hb', false, [[0, n === 3 ? here : no]]);
      I.fade('g1d', 0, 0, 0, 0, n === 1 ? 1 : 0); I.fade('g1h', 0, 0, 0, 0, n === 3 ? 1 : 0); I.fade('g1pq', 0, 0, 0, 0, sad ? 1 : 0);
    }
    function hop(id, a) { a = Math.max(0, a); t.move(id, true, [[0, here], [a, here, t.IO], [a + 240, { y: -10 }, t.IO], [a + 700, here]]); }
    function come(id, a, big) { big = big || 1.35; a = Math.max(0, a); t.move(id, true, [[0, { s: big, o: 0 }], [a, { s: big, o: 0 }, t.IN], [a + 330, { s: .97 }, t.OUT], [a + 460, here]]); }
    // a payment leaves the machine along the line, and lands at the customer
    function send(id, F, a, end) { t.move(id, true, [[0, Object.assign({}, F, { s: .5, o: 0 })], [a, Object.assign({}, F, { s: .5, o: 0 }), t.OUT], [a + 220, Object.assign({}, F, { y: F.y - 6 }), t.IO], [a + 900, end || here]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(-1); },
      1: function (mv) { rest(0); if (!mv) return; draw('g1l1', 1, L(1, '@platform', -200), 520); come('g1m', L(1, '@platform', 250)); draw('g1l2', 1, L(1, '@pay', -300), 520); come('g1c', L(1, '@pay', 150), 1.08); t.sway('g1p', 40000, [[0, {}, 'ease-in-out'], [.5, { s: 1.03 }, 'ease-in-out'], [1, { s: 1.01 }]]); },
      2: function (mv) { rest(0); if (!mv) return; var a = L(2, '@design'); hop('g1a', a); hop('g1m', a + 260); hop('g1c', a + 520); },
      3: function (mv) { rest(1, 1); if (!mv) return; send('g1y', FROM, 0); var a = Math.max(1100, L(3, '@takes', 0)); t.move('g1m', true, [[0, here], [a, here, t.OUT], [a + 260, { s: 1.1, y: -14 }, t.IN], [a + 900, { s: 1.1, x: -40, y: 420, rz: -24 }], [a + 901, { x: -40, y: 420, o: 0 }]]); I.fade('g1d', 1, a + 200, 260, 0, 1); I.fade('g1pq', 1, L(3, '@stopped', 0), 380, 0, 1); },
      4: function (mv) { rest(2, 1); if (!mv) return; var a = L(4, '@new', 0), b = L(4, '@pays', -500); come('g1n', a); I.fade('g1d', 1, a + 200, 200, 1, 0); t.move('g1x', true, [[0, Object.assign({}, FROM2, { s: .5, o: 0 })], [b, Object.assign({}, FROM2, { s: .5, o: 0 }), t.OUT], [b + 220, Object.assign({}, FROM2, { y: FROM2.y - 6 }), t.IO], [b + 900, here], [b + 1400, here], [b + 1420, no]]); I.fade('g1z', 1, b + 960, 340, 0, 1); },
      5: function (mv) { rest(2, 1); if (mv) { var a = L(5, '@paid'); hop('g1y', a); hop('g1z', a + 300); } },
      6: function (mv) { rest(3, 1); if (!mv) return; var a = Math.max(1100, L(6, '@keeps', 0)); t.move('g1w', true, [[0, here], [60, here, t.IO], [900, G]]); I.fade('g1h', 1, a, 200, 0, 1); draw('g1l3', 1, a, 420); t.move('g1hb', true, [[0, { x: -60, y: 120, o: 0 }], [a + 200, { x: -60, y: 120, o: 0 }, t.OUT], [a + 800, here]]); t.move('g1z', true, [[0, here], [a + 1000, here, t.IO], [a + 1400, { s: .7, o: 0 }]]); },
      7: function () { rest(3, 1); }
    } };
  };
})();
