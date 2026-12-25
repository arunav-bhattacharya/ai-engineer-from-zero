/* Step 1, the opening, in the studio look: the prompt is a thick white plate with four rules on it. One rule turns to clay, slides out and is gone, and the alarm on the phone of Sam names a payment that does not exist. Behind the plate, the places of the older copies are empty.
   Then four versions stand side by side, and the sign "live" goes from the new one back to the old one. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, INK = '#1B2438';
  var A0 = { x: 1000, y: 312, z: -170, ry: -62, rx: 3 }, A = { x: 946, y: 312, ry: -34, rx: 3 }, HERE = { x: 186, y: 1000, z: 9.4 };
  // a plate = one version of a prompt: a solid slab with its name and lines of text. k.plate3(id, 'v3', w, h, color, lines, d). lines: [[width 0 to 1, color], ...]
  k.plate3 = function (id, name, w, h, kind, lines, d, right) {
    var g = Math.min(26, (h - 62) / Math.max(1, lines.length)), dark = kind === 'blue' || kind === 'clay';
    return t.solid(id, '', w, h, kind, { d: d || 26, r: 16 }).replace(/<\/div>$/, '<div class="a" style="inset:0;border-radius:16px;box-shadow:inset 0 0 0 1.4px rgba(120,146,192,.5)"></div><div class="a t" style="' + (right ? 'right:16px' : 'left:18px') + ';top:12px;font-size:25px;font-weight:750;color:' + (dark ? '#fff' : INK) + '">' + name + '</div>' + lines.map(function (l, i) { return '<div class="a" style="left:18px;top:' + (54 + i * g) + 'px;width:' + Math.round((w - 36) * l[0]) + 'px;height:9px;border-radius:5px;background:' + (l[1] || (dark ? 'rgba(255,255,255,.55)' : '#C9D7EE')) + '"></div>'; }).join('') + '</div>');
  };
  // the small sign that stands on the live version
  k.live3 = function (id) { return t.solid(id, 'live', 74, 34, 'mint', { d: 14, r: 15, fs: 22 }); };
  S[1] = function () {
    var s = t.light(), SAM = Object.assign({}, k.CAST.Sam, { pose: 'phone' }), RULES = ['Use only the ticket', 'Fact missing? “unknown”', 'Issue: 15 words', 'Reply as JSON'], W = 396, H = 416, i;
    var ry = function (i) { return -H / 2 + 116 + i * 78; };
    s += t.person('p5p', SAM, { on: 0, off: 6 }, HERE) + t.person('p5q', Object.assign({}, SAM, { mood: 'sad' }), { on: 2, off: 6, wait: '@number' }, HERE);
    s += t.tag(96, 604, 'Sam', 'developer', { on: 1, off: 6, wait: '@sam' });
    // the empty places of the older copies, the plate, its rules
    var ghost = function (id) { return '<div class="a" id="' + id + '" style="left:' + -W / 2 + 'px;top:' + -H / 2 + 'px;width:' + W + 'px;height:' + H + 'px;border-radius:40px;border:4px dashed #D98A77;box-sizing:border-box"></div>'; };
    var slot = '<div class="a" id="p5h" style="left:-166px;top:-31px;width:332px;height:62px;border-radius:22px;border:3px dashed #D98A77;box-sizing:border-box;background:rgba(219,131,109,.07)"></div>';
    var plate = t.card('p5w', '', { kind: 'you', w: W, h: H, r: 40, d: 56 }).replace(/<\/div>$/, '<div class="a t" style="left:32px;top:24px;font-size:31px;font-weight:750;color:' + INK + '">The prompt</div></div>');
    s += t.scene(t.caustic('p5f', 600, 96) + ghost('p5g2') + ghost('p5g1') + plate + slot + RULES.map(function (q, i) { return t.card('p5r' + i, q, { kind: 'me', fs: 25, w: 332, h: 62, r: 22, d: 16, pad: 20 }); }).join('') + t.card('p5x', RULES[1], { kind: 'hot', fs: 25, w: 332, h: 62, r: 22, d: 16, pad: 20 }), { on: 0, off: 6 }, 'p5c');
    s += t.sheet(352, 76, 330, 178, 'Alarm of the app', { on: 1, off: 6, wait: '@alarm' }) + t.words(384, 138, 34, ['Check payment'], { on: 1, off: 6, wait: '@check' }) + t.words(384, 173, 34, ['number'], { on: 1, off: 6, wait: '@number' }) + t.words(516, 173, 34, ['app'], { on: 1, off: '2@number', wait: '@app#2' }) + t.words(516, 173, 34, ['app'], { on: 2, off: 6, wait: '@number' }, '#C15E4A');
    s += t.stamp(500, 238, 'Not found', { on: 2, off: 6, wait: '@looks' });
    s += t.note(958, 590, 'The rules for the AI model', { on: 3, off: 5, wait: '@rules' }) + t.note(958, 590, 'No older copy', { on: 5, off: 6, wait: '@old' });
    // the versions
    var VK = ['white', 'white', 'sky', 'blue'], VX = [770, 868, 966, 1064];
    s += t.scene(t.shade('p5u', 620, 80, .18) + VX.map(function (x, i) { return k.plate3('p5v' + i, 'v' + (i + 1), 250, 330, VK[i], [[.9], [.7], [.82], [.6], [.88], [.74]], 34, 1); }).join('') + k.live3('p5l'), { on: 6, wait: 0 }, 'p5d');
    s += t.name(84, 86, ['Prompt', 'versions'], ['Each change is a new copy,', 'and the old one stays'], { on: 6, wait: '@prompt' }, '@each', 116);
    s += t.promise(92, 478, [['Keep prompts as code', '@keep'], ['Test each change', '@test'], ['Go back', '@back']], 7);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 - 10, y: 302 + 300 * 1.2, z: -300, s: 1.2 }; }, on = function (i, m) { return t.on(A, Object.assign({ x: 0, y: ry(i), z: 17 }, m)); };
    var vp = function (i, m) { return Object.assign({ x: VX[i] + 6, y: 330, z: i * 30 - 60, ry: -46, rx: 3 }, m); }, lv = function (i, m) { var p = vp(i); return Object.assign({ x: p.x + 20, y: 140, z: p.z + 40, ry: -20 }, m); };
    function base(P, gone, old) {
      t.move('p5w', false, [[0, P]]); t.move('p5f', false, [[0, foot(P)]]); RULES.forEach(function (q, i) { t.move('p5r' + i, false, [i === 1 && gone ? hide : [0, t.on(P, { x: 0, y: ry(i), z: 17 })]]); });
      t.move('p5x', false, [hide]); t.move('p5h', false, [gone ? [0, on(1, { z: 2 })] : hide]); [1, 2].forEach(function (n) { t.move('p5g' + n, false, [old ? [0, t.on(A, { x: 0, y: 0, z: -70 - n * 66 })] : hide]); });
    }
    function rack(liveAt) { VX.forEach(function (x, i) { t.move('p5v' + i, false, [[0, vp(i)]]); }); t.move('p5l', false, [[0, lv(liveAt)]]); t.move('p5u', false, [[0, { x: 940, y: 560, z: -80 }]]); }
    return { s: s, bare: 1, go: {
      0: function () { base(A0); rack(3); },
      1: function (mv) { base(A); rack(3); var all = [['p5w', 0, 0, 0]].concat(RULES.map(function (q, i) { return ['p5r' + i, 0, ry(i), 17]; })); all.forEach(function (q) { var m = { x: q[1], y: q[2], z: q[3] }; t.move(q[0], mv, [[0, t.on(A0, m), t.OUT], [420, t.on(mid(.45), m), 'linear'], [900, t.on(mid(.82), m), t.OUT], [1600, t.on(A, m)]]); }); t.move('p5f', mv, [[0, Object.assign(foot(A0), { s: .8 }), t.OUT], [1600, foot(A)]]);
        if (mv) { ['p5p', 'p5q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); t.sway('p5c', 40000, [[0, {}, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1 }]]); } },
      2: function () { base(A); rack(3); },
      3: function (mv) { base(A); rack(3); RULES.forEach(function (q, i) { var a = Math.max(20, L(3, '@rules', 0)) + i * 150, p = on(i); t.move('p5r' + i, mv, [[0, p], [a, p, t.OUT], [a + 220, on(i, { z: 64 }), t.IO], [a + 560, p]]); }); },
      // the rule comes out of the plate, turns to clay and is gone
      4: function (mv) { base(A, 1); rack(3); if (!mv) return; var p = on(1), a = Math.max(20, L(4, '@took', 200)), e = Object.assign({}, on(1, { z: 150 }), { x: p.x - 130 }), m = Object.assign({}, on(1, { z: 140 }), { x: p.x - 65 }), head = [[0, p], [a, p, t.OUT], [a + 520, on(1, { z: 130 }), t.IN], [a + 1020, m, t.OUT]], way = head.concat([[a + 1500, e, t.IN], [a + 2300, { x: p.x - 330, y: p.y + 190, z: 260, ry: -10, rz: -14, s: .9 }]]);
        // the blue card goes by its size when the clay card is there: if not, it comes back when the clay card fades
        t.move('p5r1', true, head.concat([[a + 1030, Object.assign({}, m, { s: .001 })], [a + 1040, Object.assign({}, m, { s: .001 })]])); t.tint('p5r1', 'p5x', way, a + 700, 320); fadeOut('p5x', a + 2050, 300); t.move('p5h', true, [[0, on(1, { z: 2, o: 0 })], [a + 200, on(1, { z: 2, o: 0 })], [a + 600, on(1, { z: 2 })]]); },
      5: function (mv) { base(A, 1, 1); rack(3); if (mv) { [1, 2].forEach(function (n) { var a = Math.max(20, L(5, '@old', 300)) + n * 220, e = t.on(A, { x: 0, y: 0, z: -70 - n * 66 }), f = t.on(A, { x: 0, y: 0, z: -40, o: 0 }); t.move('p5g' + n, true, [[0, f], [a, f, t.OUT], [a + 620, e]]); }); } },
      6: function (mv) { base(A, 1, 1); rack(3); if (mv) { VX.forEach(function (x, i) { var a = 250 + i * 330, f = vp(i, { x: vp(i).x + 260, z: 160, o: 0 }); t.move('p5v' + i, true, [[0, f], [a, f, t.OUT], [a + 640, vp(i)]]); }); t.move('p5l', true, t.drop(lv(3), 1900, 560, 90)); t.move('p5u', true, [[0, { x: 940, y: 560, z: -80, o: 0 }], [300, { x: 940, y: 560, z: -80, o: 0 }], [1300, { x: 940, y: 560, z: -80 }]]); } },
      7: function (mv) { base(A, 1, 1); rack(2); if (mv) { var a = Math.max(20, L(7, '@back', 200)), p = lv(3), e = lv(2); t.move('p5l', true, [[0, p], [a, p, t.OUT], [a + 340, Object.assign({}, e, { x: (p.x + e.x) / 2, y: 92 }), t.IN], [a + 760, e]]); } }
    } };
    function mid(f) { return { x: A0.x + (A.x - A0.x) * f, y: 312, z: A0.z * (1 - f), ry: A0.ry + (A.ry - A0.ry) * f, rx: 3 }; }
    function fadeOut(id, a, ms) { k.el(id).animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms * k.RATE, delay: a * k.RATE, fill: 'forwards' }); }
  };
})();
