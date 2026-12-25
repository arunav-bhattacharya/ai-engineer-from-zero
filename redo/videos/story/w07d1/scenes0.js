/* Step 1, the opening, in the studio look: the help bot is a wall of right answers, one block for each question. One line of the prompt changes, the front stays nice and everybody likes it. Behind the wall, blocks slip out without a sound, turn to clay and roll to the side. The last one is "9 pm". Then the name, Eval, and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, BW = 92, BH = 80, DX = 96, DY = 84, NC = 5, NR = 5;
  var A0 = { x: 950, y: 318, z: -260, ry: -56, rx: 4 }, A = { x: 962, y: 318, ry: -28, rx: 4, s: .92 };
  var HERE = { x: 186, y: 1000, z: 9.4 }, NINE = 17, BAD = [3, 6, 13], hot = BAD.concat([NINE]);
  S[1] = function () {
    var s = t.light(), all = [], i, tick = '<svg width="40" height="40" viewBox="0 0 30 30" style="display:block"><path d="M7 15.600l5.600 5.600L23.400 10" fill="none" stroke="#17382A" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></svg>', D = { d: 60, r: 14, fs: 27 };
    for (i = 0; i < NC * NR; i++) all.push(i);
    var at = function (i, m) { return Object.assign({ x: (i % NC - 2) * DX, y: (Math.floor(i / NC) - 2) * DY, z: 0 }, m); };
    s += t.person('e1p', k.CAST.Olivia, { on: 0, off: 6 }, HERE) + t.person('e1q', Object.assign({}, k.CAST.Olivia, { mood: 'sad' }), { on: 5, off: 6, wait: '@wrong' }, HERE) + t.tag(100, 604, 'Olivia', 'developer', { on: 0, off: 6 });
    s += t.scene(t.shade('e1f', 620, 90, .15) + '<div class="a d3" id="e1w" style="left:0;top:0">' + all.map(function (i) { return t.solid('e1b' + i, i === NINE ? '9 pm' : tick, BW, BH, 'mint', D); }).join('') + hot.map(function (i) { return t.solid('e1x' + i, i === NINE ? '9 pm' : '', BW, BH, 'clay', D); }).join('') + '</div>', { on: 0 }, 'e1z');
    s += t.sheet(372, 60, 330, 158, 'The prompt', { on: 1, off: 4, wait: '@change' }) + t.words(404, 122, 34, ['Sound friendlier.'], { on: 1, off: 4, wait: '@change' });
    s += t.words(404, 262, 36, ['Everybody likes it'], { on: 2, off: 4, wait: '@likes' }) + t.words(404, 318, 30, ['Errors: 0'], { on: 3, off: 4, wait: '@error' }, '#5B6880');
    s += t.from(424, 86, 'Customer', ['I paid at 9 pm on my', 'last day. Is that late?'], { on: 4, off: 6, wait: '@paid' });
    s += t.sheet(400, 224, 330, 146, 'Help bot', { on: 5, off: 6, wait: 0 }) + t.words(432, 288, 40, ['No, not late.'], { on: 5, off: 6, wait: '@no' }) + t.stamp(600, 198, 'Wrong', { on: 5, off: 6, wait: '@wrong' }) + t.words(432, 392, 32, ['Late fee: $30'], { on: 5, off: 6, wait: '@fee' }, '#A14B3A');
    s += t.name(84, 96, ['Eval'], ['Fixed questions with known answers,', 'again after each change'], { on: 6, wait: '@eval' }, '@fixed', 140);
    s += t.promise(92, 372, [['Build your first eval', '@build'], ['Read its score', '@score'], ['Find broken answers', '@broken']], 7);
    var foot = function (P) { return { x: 646 + (P.x - 640) * 1.12, y: P.y + 236 * (P.s || 1), z: -200, s: P.s || 1 }; }, FALL = {}, gone = function (i) { return at(i, { o: 0 }); };
    [[BAD[0], -570, 10], [BAD[1], -448, -6], [BAD[2], -326, 8], [NINE, -186, -7]].forEach(function (q, j) { FALL[q[0]] = { x: q[1], y: 208, z: j === 3 ? 190 : 20 + j * 10, rx: 8, rz: q[2], s: .96 }; });
    // n: how many blocks lie on the floor
    function rest(P, n) { t.move('e1w', false, [[0, P]]); t.move('e1f', false, [[0, foot(P)]]); all.forEach(function (i) { var j = hot.indexOf(i); t.move('e1b' + i, false, [[0, j >= 0 && j < n ? gone(i) : at(i)]]); }); hot.forEach(function (i, j) { t.move('e1x' + i, false, [[0, j < n ? FALL[i] : gone(i)]]); }); }
    var hide = function (id, a) { k.el(id).animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: 1, delay: a * k.RATE, fill: 'forwards' }); };
    // a block slips out at the back, goes down behind the wall, and rolls out at the side
    var slip = function (i, a) { var f = FALL[i], b = at(i, { z: -190 }), d = { x: b.x, y: 208, z: -190, rz: -20 }; t.move('e1b' + i, false, [[0, at(i)]]); hide('e1b' + i, a); t.move('e1x' + i, true, [[0, gone(i)], [a - 20, gone(i)], [a, at(i), t.IO], [a + 420, b, t.IN], [a + 820, d, t.OUT], [a + 900, { x: f.x * .55 + b.x * .45, y: 200, z: -170, rz: -60 }, t.IO], [a + 1500, Object.assign({}, f, { z: Math.min(f.z, 20), rz: f.rz - 14 }), t.OUT], [a + 1760, f]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) {
        rest(A, 0); t.move('e1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('e1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]);
        if (mv) { t.sway('e1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['e1p', 'e1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(A, 0); if (!mv) return; var a = L(2, '@warm', 0); all.forEach(function (i) { var c = a + (i % NC + Math.floor(i / NC)) * 90; t.move('e1b' + i, true, [[0, at(i)], [c, at(i), t.IO], [c + 240, at(i, { z: 34 }), t.IO], [c + 620, at(i)]]); }); },
      3: function (mv) { rest(A, 3); if (mv) BAD.forEach(function (i, j) { slip(i, L(3, '@wrong', 0) + j * 650); }); },
      4: function (mv) { rest(A, 3); var a = L(4, '@nine', 100); if (mv) t.move('e1b' + NINE, true, [[0, at(NINE)], [a, at(NINE), t.IO], [a + 320, at(NINE, { z: 70 }), t.IO], [a + 1000, at(NINE)]]); },
      5: function (mv) { rest(A, 4); if (mv) slip(NINE, L(5, '@wrong', 0)); },
      6: function () { rest(A, 4); },
      7: function (mv) { rest(A, 4); var a = L(7, '@broken', 0); if (mv) hot.forEach(function (i, j) { var f = FALL[i], c = a + j * 130; t.move('e1x' + i, true, [[0, f], [c, f, t.IO], [c + 260, Object.assign({}, f, { y: f.y - 24 }), t.IO], [c + 700, f]]); }); }
    } };
  };
})();
