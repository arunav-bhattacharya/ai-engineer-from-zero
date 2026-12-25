/* Step 1, the opening, in the studio look: a customer waits, and a large thick clock counts the seconds until the first word. Nine help pages fly into the clock and become words on its edge. Each word draws a line to each word before it, until a web fills the clock. Then one word looks back, the topic gets its name, and the promise comes. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, R0 = 250, RD = 158, N = 20;
  var A0 = { x: 1010, y: 312, z: -170, ry: -62, rx: 3 }, A = { x: 958, y: 312, ry: -32, rx: 3 }, CUSTOMER = { pose: 'phone', top: '#4F8C94', topD: '#40757C', hair: '#B9653A', cut: 'bun', skin: '#F0CBB0', skinD: '#DDB093', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var pt = function (r, a) { return [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)]; }, dot = function (i) { return pt(RD, i * 360 / N); }, f = function (v) { return v.toFixed(1); };
  // a round block: the clock. Its middle is 0, 0
  function clock() {
    var D = 92, i, j, a, b, s = '<div class="a d3" id="c5w" style="left:' + -R0 + 'px;top:' + -R0 + 'px;width:' + 2 * R0 + 'px;height:' + 2 * R0 + 'px">', ring = '', web = '', dots = '', P, d, last = dot(N - 1);
    for (i = D; i > 0; i -= 1) s += '<div class="a" style="inset:0;border-radius:50%;background:' + (i > D - 3 ? '#9FB2D2' : '#B4C4DF') + ';transform:translateZ(' + -i + 'px)"></div>';
    s += '<div class="a" style="inset:0;border-radius:50%;background:linear-gradient(160deg,#FFFFFF 0%,#FFFFFF 50%,#F1F5FC 100%);box-shadow:inset 0 0 0 1.5px rgba(150,170,205,.6)"></div>';
    for (i = 0; i < 30; i++) { a = pt(R0 - 40, i * 12 + 6); b = pt(R0 - 19, i * 12 + 6); d = 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]); ring += '<path d="' + d + '" stroke="#DCE5F3" stroke-width="13"/>' + (i < 28 ? '<path id="c5k' + i + '" d="' + d + '" stroke="' + (i < 10 ? '#5B91E6' : i < 20 ? '#D98A77' : '#C15E4A') + '" stroke-width="13"/>' : ''); }
    for (i = 1; i < N; i++) { P = dot(i); d = ''; for (j = 0; j < i; j++) d += 'M' + f(P[0]) + ' ' + f(P[1]) + 'L' + f(dot(j)[0]) + ' ' + f(dot(j)[1]); web += '<path id="c5l' + i + '" d="' + d + '" stroke="' + ['#4680DB', '#7FA6EA', '#2F5FB3'][i % 3] + '" stroke-width="1.6" stroke-opacity=".6"/>'; }
    d = ''; for (j = 0; j < N - 1; j++) d += '<path d="M' + f(last[0]) + ' ' + f(last[1]) + 'L' + f(dot(j)[0]) + ' ' + f(dot(j)[1]) + '" stroke="#1F3F7A" stroke-width="' + (j === 7 ? 9 : j === 11 || j === 4 ? 4.5 : 1.8) + '"/>';
    for (i = 0; i < N; i++) dots += '<g id="c5o' + i + '"><circle r="12" fill="' + (i === N - 1 ? '#1F3F7A' : '#5B91E6') + '" stroke="#fff" stroke-width="3"/></g>';
    return s + '<div class="a" style="inset:0;transform:translateZ(1px)"><svg class="a" style="left:0;top:0;overflow:visible" width="' + 2 * R0 + '" height="' + 2 * R0 + '" viewBox="' + -R0 + ' ' + -R0 + ' ' + 2 * R0 + ' ' + 2 * R0 + '" fill="none" stroke-linecap="round">' + ring + web + '<g id="c5b">' + d + '</g>' + dots + '</svg></div></div>';
  }
  // the same clock, small, for the other steps. k.disc3(id, R, {n: words on its edge, marks: how many of 30 are lit, say: text in the middle}): id + 'l' + i = the lines of word i, id + 'k' + i = mark i
  k.disc3 = function (id, R, o) {
    var D = Math.round(R * .34), i, j, a, b, s = '<div class="a d3" id="' + id + '" style="left:' + -R + 'px;top:' + -R + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px">', q = '', n = o.n || 0, p = function (r, i, m) { return pt(r, i * 360 / m); };
    for (i = D; i > 0; i -= 3) s += '<div class="a" style="inset:0;border-radius:50%;background:' + (i > D - 4 ? '#9FB2D2' : '#B4C4DF') + ';transform:translateZ(' + -i + 'px)"></div>';
    s += '<div class="a" style="inset:0;border-radius:50%;background:linear-gradient(160deg,#FFFFFF 0%,#FFFFFF 50%,#F1F5FC 100%);box-shadow:inset 0 0 0 1.5px rgba(120,146,192,.7)"></div>';
    if (o.marks) for (i = 0; i < 30; i++) { a = pt(R * .8, i * 12 + 6); b = pt(R * .91, i * 12 + 6); a = 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(b[0]) + ' ' + f(b[1]); q += '<path d="' + a + '" stroke="#DCE5F3" stroke-width="' + R * .062 + '"/>' + (i < o.marks ? '<path id="' + id + 'k' + i + '" d="' + a + '" stroke="' + (i < 10 ? '#5B91E6' : i < 20 ? '#D98A77' : '#C15E4A') + '" stroke-width="' + R * .062 + '"/>' : ''); }
    for (i = 1; i < n; i++) { a = p(R * .84, i, n); b = ''; for (j = 0; j < i; j++) b += 'M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(p(R * .84, j, n)[0]) + ' ' + f(p(R * .84, j, n)[1]); q += '<path id="' + id + 'l' + i + '" d="' + b + '" stroke="' + ['#4680DB', '#7FA6EA', '#2F5FB3'][i % 3] + '" stroke-width="1.1" stroke-opacity=".62"/>'; }
    for (i = 0; i < n; i++) { a = p(R * .84, i, n); q += '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="4.6" fill="#5B91E6" stroke="#fff" stroke-width="1.4"/>'; }
    return s + '<div class="a" style="inset:0;transform:translateZ(1px)"><svg class="a" style="left:0;top:0;overflow:visible" width="' + 2 * R + '" height="' + 2 * R + '" viewBox="' + -R + ' ' + -R + ' ' + 2 * R + ' ' + 2 * R + '" fill="none" stroke-linecap="round">' + q + '</svg>' + (o.say ? '<div class="a" style="inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;font-size:' + (o.fs || 26) + 'px;font-weight:700;color:#1B2438"><span class="t">' + o.say + '</span>' + (o.sub ? '<span class="t" style="font-size:20px;font-weight:500;color:#4A5876">' + o.sub + '</span>' : '') + '</div>' : '') + '</div></div>';
  };
  // the lines come word by word, or the marks come one after the other: from a to a + ms
  k.grow3 = function (id, c, from, n, mv, a, ms) { for (var i = from; i < n; i++) { var x = a + (i - from) * ms / Math.max(1, n - from); t.move(id + c + i, mv, mv ? [[0, { x: 0, y: 0, o: 0 }], [x, { x: 0, y: 0, o: 0 }], [x + 160, { x: 0, y: 0 }]] : [[0, { x: 0, y: 0 }]]); } };
  k.hide3 = function (id, c, from, n) { for (var i = from; i < n; i++) t.move(id + c + i, false, [[0, { x: 0, y: 0, o: 0 }]]); };
  S[1] = function () {
    var i, s = t.light(), page = function (i) { var q = '<div class="a d3" id="c5p' + i + '" style="left:-46px;top:-60px;width:92px;height:120px">', j; for (j = 7; j > 0; j--) q += '<div class="a" style="inset:0;border-radius:13px;background:#AFBDD5;transform:translateZ(' + -j + 'px)"></div>'; q += '<div class="a" style="inset:0;border-radius:13px;background:linear-gradient(165deg,#fff,#F4F7FC);box-shadow:inset 0 0 0 1.3px rgba(150,170,205,.55)">'; [[44, '#5B91E6'], [60, '#CFDCF0'], [52, '#CFDCF0'], [60, '#CFDCF0'], [38, '#CFDCF0']].forEach(function (r, n) { q += '<div class="a" style="left:16px;top:' + (20 + n * 17) + 'px;width:' + r[0] + 'px;height:8px;border-radius:4px;background:' + r[1] + '"></div>'; }); return q + '</div></div>'; };
    s += t.person('c5q', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c5s', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 6, wait: '@two' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.caustic('c5f', 560, 92) + clock() + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(page).join(''), { on: 0 }, 'c5c');
    s += t.says(326, 58, ['My card expired.', 'What can I do now?'], { on: 1, off: 4, wait: '@question' }, { size: 30, tail: 40 });
    s += t.sheet(402, 214, 262, 150, 'Support app', { on: 1, off: 4, wait: '@now' }, 1) + t.typing('c5d', 436, 304, { on: 1, off: '3@word', wait: '@now' }) + t.words(434, 286, 40, ['You ...'], { on: 3, off: 4, wait: '@word' });
    s += t.stamp(570, 344, '2.8 s', { on: 3, off: 4, wait: '@word' });
    s += t.note(556, 128, '9 help pages from your code', { on: 4, off: 5, wait: '@nine' });
    s += t.words(404, 120, 35, ['Each word meets', 'all words before it'], { on: 5, off: 6, wait: '@compares' });
    s += t.name(84, 96, ['Attention'], ['Each word looks back, and takes', 'what it needs from the words', 'before it'], { on: 6, wait: '@attention' }, '@looks', 116);
    s += t.promise(92, 476, [['How attention works', '@works'], ['Why long text is slow', '@slow'], ['How to make it fast', '@fast']], 7);
    var Z = { x: 0, y: 0 }, at = function (o) { return { x: 0, y: 0, o: o }; }, foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 - 14, y: 302 + 306 * 1.2, z: -300, s: 1.2 }; };
    var spot = function (i) { return { x: 452 + (i % 3) * 104, y: 268 + Math.floor(i / 3) * 62, z: 40 + i * 6, ry: 14, rz: [-4, 3, -2][i % 3] }; };
    // marks: how many are lit; words: 0 to 20 on the edge; web: the lines; back: one word looks back
    function base(P, marks, words, web, back) {
      t.move('c5w', false, [[0, P]]); t.move('c5f', false, [[0, foot(P)]]); var i, p; for (i = 0; i < 28; i++) t.move('c5k' + i, false, [[0, at(i < marks ? 1 : 0)]]);
      for (i = 0; i < N; i++) { p = dot(i); t.move('c5o' + i, false, [[0, { x: p[0], y: p[1], o: i < words ? 1 : 0 }]]); if (i) t.move('c5l' + i, false, [[0, at(web)]]); }
      t.move('c5b', false, [[0, at(back)]]); for (i = 0; i < 9; i++) t.move('c5p' + i, false, [[0, Object.assign(spot(i), { o: 0 })]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { base(A0, 0, 0, 0, 0); },
      1: function (mv) {
        base(A, 0, 0, 0, 0); t.move('c5w', mv, [[0, A0, t.OUT], [1700, A]]); t.move('c5f', mv, [[0, Object.assign(foot(A0), { s: .8 }), t.OUT], [1700, foot(A)]]); t.dots('c5d', mv, L(1, '@now', 300) * k.RATE, 1500);
        if (mv) { t.sway('c5c', 36000, [[0, {}, 'ease-in-out'], [.5, { ry: -3.5, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c5q', 'c5s'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {
        base(A, 28, 0, 0, 0); if (!mv) return; t.dots('c5d', mv, 0, 6400);
        // the marks reach one, two and almost three seconds with the voice
        var P = [[0, L(2, '@nothing', 0)], [10, L(2, '@one', 500)], [20, L(2, '@two', 500)], [28, L(2, '@three', 700)]];
        for (var i = 0; i < 28; i++) { var q = i < 10 ? 0 : i < 20 ? 1 : 2, a = P[q], b = P[q + 1], x = a[1] + (b[1] - a[1]) * (i + 1 - a[0]) / (b[0] - a[0]); t.move('c5k' + i, true, [[0, at(0)], [x, at(0)], [x + 130, at(1)]]); }
      },
      3: function (mv) { base(A, 28, 0, 0, 0); t.dots('c5d', mv, 0, 900); },
      4: function (mv) {
        base(A, 28, 20, 0, 0); if (!mv) return; var a = L(4, '@nine', -500), w0 = a + 1700;
        for (var i = 0; i < 9; i++) {
          var u = spot(i), z = a + i * 110, g = w0 + i * 230, p = dot(i * 2), e = Object.assign(t.on(A, { x: p[0], y: p[1], z: 20 }), { s: .22 }), v = Object.assign({}, u, { x: u.x - 60, y: u.y + 160, z: 260, o: 0 });
          t.move('c5p' + i, true, [[0, v], [z, v, t.OUT], [z + 520, u], [g, u, t.IO], [g + 620, e], [g + 760, Object.assign({}, e, { s: .08, o: 0 })]]);
          (i === 8 ? [16, 17, 18, 19] : [i * 2, i * 2 + 1]).forEach(function (n, j) { var c = dot(n), y = g + 600 + j * 90, h = { x: c[0], y: c[1], s: .2, o: 0 }; t.move('c5o' + n, true, [[0, h], [y, h, t.OUT], [y + 260, { x: c[0], y: c[1] }]]); });
        }
      },
      5: function (mv) {
        base(A, 28, 20, 1, 0); if (!mv) return; var a = L(5, '@compares', -300);
        for (var i = 1; i < N; i++) { var x = a + i * 215, p = dot(i), c = { x: p[0], y: p[1] }; t.move('c5l' + i, true, [[0, at(0)], [x, at(0)], [x + 240, at(1)]]); t.move('c5o' + i, true, [[0, c], [x, c, t.OUT], [x + 150, Object.assign({ s: 1.6 }, c), t.IO], [x + 420, c]]); }
      },
      6: function (mv) { base(A, 28, 20, .22, 1); if (!mv) return; var a = L(6, '@looks', -250); for (var i = 1; i < N; i++) t.move('c5l' + i, true, [[0, at(1)], [a, at(1)], [a + 500, at(.22)]]); t.move('c5b', true, [[0, at(0)], [a, at(0)], [a + 500, at(1)]]); },
      7: function () { base(A, 28, 20, .22, 1); }
    } };
  };
})();
