/* Step 1, the opening, in the studio look: an assistant writes a function that is gone. Then the reason: old pages go to the AI model, a glass bell closes over it, and the page with the new name hits the glass and falls. The assistant writes the old name again. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, CX = 846, B = 544, R = 150, TOP = 118, HERE = { x: 178, y: 1000, z: 9.4 };
  var thing = function (id, s) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0">' + s + '</div>'; };
  var flat = function (id, s, z) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:1280px;height:720px"><svg class="a" style="left:0;top:0;overflow:visible;transform:translateZ(' + z + 'px)" width="1280" height="720">' + s + '</svg></div>'; };
  // a page: a thin solid sheet with a name in code letters and two lines of text
  var page = function (id, name, kind) {
    var c = t.KIND[kind], w = 178, h = 112, hot = kind !== 'you', bar = function (y, q) { return '<div class="a" style="left:18px;top:' + y + 'px;width:' + q + 'px;height:9px;border-radius:5px;background:' + (hot ? 'rgba(255,255,255,.5)' : '#D5E0F2') + '"></div>'; };
    return t.card(id, '', { kind: kind, w: w, h: h, r: 18, d: 9 }).replace(/<\/div>$/, '<div class="a t" style="left:17px;top:14px;transform:translateZ(2px);font:700 28px/1.2 \'JetBrains Mono\',monospace;letter-spacing:-.03em;color:' + c[4] + '">' + name + '</div><div class="a" style="inset:0;transform:translateZ(2px)">' + (name ? '' : bar(24, 84)) + bar(62, 142) + bar(82, 104) + '</div></div>');
  };
  var bell = 'M' + (CX - R) + ',' + B + ' V' + (TOP + R) + ' A' + R + ',' + R + ' 0 0 1 ' + (CX + R) + ',' + (TOP + R) + ' V' + B;
  S[1] = function () {
    var VIC = Object.assign({}, k.CAST.Victor, { pose: 'type' }), s = t.light(), g = '';
    s += t.person('c1p', VIC, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, VIC, { mood: 'sad' }), { on: 2, off: 6, wait: '@stops' }, HERE);
    s += t.tag(96, 604, 'Victor', 'developer', { on: 1, off: 6, wait: '@coding' });
    // the stand with the AI model on it
    g += t.caustic('c1f', 560, 100) + flat('c1b', '<defs><linearGradient id="v1s" x1="0" x2="1"><stop offset="0" stop-color="#C9D7EE"/><stop offset=".3" stop-color="#EEF3FB"/><stop offset=".72" stop-color="#D3DFF2"/><stop offset="1" stop-color="#A9BDDF"/></linearGradient><linearGradient id="v1t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF0FA"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient></defs><path d="M' + (CX - 186) + ',' + B + ' v24 a186,33 0 0 0 372,0 v-24 Z" fill="url(#v1s)"/><ellipse cx="' + CX + '" cy="' + B + '" rx="186" ry="33" fill="url(#v1t)" stroke="#fff" stroke-width="1.6"/>', -60);
    g += flat('c1n', '<g transform="translate(' + (CX + 5) + ' 298) scale(1.24)">' + k.net('c1x') + '</g>', -50);
    g += flat('c1k', '<defs><linearGradient id="v1g" x1="0" x2="1"><stop offset="0" stop-color="#C5D6F0" stop-opacity=".5"/><stop offset=".2" stop-color="#EEF4FD" stop-opacity=".22"/><stop offset=".74" stop-color="#EAF1FC" stop-opacity=".2"/><stop offset="1" stop-color="#B4C9EA" stop-opacity=".62"/></linearGradient></defs><path d="' + bell + ' A' + R + ',25 0 0 0 ' + (CX - R) + ',' + B + ' Z" fill="url(#v1g)"/><path d="M' + (CX - R) + ',' + B + ' A' + R + ',25 0 0 1 ' + (CX + R) + ',' + B + '" fill="none" stroke="#B9CAE6" stroke-width="3"/>', -48);
    g += [0, 1, 2, 3].map(function (i) { return page('c1o' + i, i === 3 ? 'trapz' : '', 'you'); }).join('');
    g += flat('c1g', '<defs><linearGradient id="v1h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="v1k" x1="0" x2="1"><stop offset="0" stop-color="#C9D7EE"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#A9BDDF"/></linearGradient></defs><path d="' + bell + ' A' + R + ',25 0 0 1 ' + (CX - R) + ',' + B + ' Z" fill="none" stroke="#A9BFE2" stroke-width="7"/><path d="' + bell + ' A' + R + ',25 0 0 1 ' + (CX - R) + ',' + B + ' Z" fill="none" stroke="#fff" stroke-width="3"/><path d="M' + (CX - R + 24) + ',' + (B - 40) + ' V' + (TOP + R) + ' A' + (R - 24) + ',' + (R - 24) + ' 0 0 1 ' + (CX - 46) + ',' + (TOP + 34) + '" fill="none" stroke="url(#v1h)" stroke-width="15" stroke-linecap="round"/><path d="M' + (CX + R - 18) + ',' + (B - 70) + ' V' + (TOP + R + 40) + '" stroke="#fff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/><rect x="' + (CX - 9) + '" y="' + (TOP - 16) + '" width="18" height="18" rx="4" fill="url(#v1k)"/><circle cx="' + CX + '" cy="' + (TOP - 27) + '" r="19" fill="url(#v1k)" stroke="#fff" stroke-width="2"/>', 26);
    g += t.shade('c1u', 230, 40, .17) + page('c1w', 'trapezoid', 'me') + page('c1h', 'trapezoid', 'hot');
    s += t.scene(g, { on: 0 }, 'c1c');
    s += t.note(CX, 606, 'AI model', { on: 3, off: 6, wait: '@model' });
    // the question and its reply
    s += t.says(300, 48, ['One line for the', 'energy of a server?'], { on: 1, off: 6, wait: '@coding' }, { size: 28, tail: 34 });
    var reply = function (on, off, w0, w1, id) { return t.sheet(376, 190, 292, 152, 'Assistant', { on: on, off: off, wait: w0 }, 1) + (id ? t.typing(id, 408, 274, { on: on, off: on + w1, wait: w0 }) : '') + t.part('<div class="a t" style="left:406px;top:264px;font:700 27px/1.2 \'JetBrains Mono\',monospace;color:#111A2E;letter-spacing:-.04em">np.trapz(load)</div>', { on: on, off: off, wait: w1 }, { from: 'translateY(12px)' }); };
    s += reply(1, 5, '@writes', '@line', 'c1d') + t.sure(604, 202, { on: 1, off: 5, wait: '@perfect' });
    s += t.stamp(478, 320, 'Removed', { on: 2, off: 5, wait: '@removed' }, -5) + t.log(376, 412, 'AttributeError', { on: 2, off: 4, wait: '@stops' });
    s += reply(5, 6, 0, '@writes', 'c1e') + t.sure(604, 202, { on: 5, off: 6, wait: '@sure' }) + t.stamp(478, 320, 'Old name', { on: 5, off: 6, wait: '@old' }, -5);
    s += t.name(84, 92, ['How models', 'are trained'], ['A model learns from text,', 'long before you ask it'], { on: 6, wait: '@how' }, '@learns', 98);
    s += t.promise(92, 466, [['What a model learns', '@learns'], ['Why it likes old names', '@likes'], ['How to add new pages', '@add']], 7);

    var hide = [0, { x: 0, y: 0, o: 0 }], O = [[-10, 530, -3], [8, 512, 2], [-4, 494, -1], [3, 476, 1]], old = function (i) { return { x: CX + O[i][0], y: O[i][1], z: -44 + i, rx: 42, rz: O[i][2], s: 1.06 }; }, UP = { x: 0, y: -640, o: 0 };
    var LIE = { x: 1106, y: 584, z: 60, rx: 46, rz: -8, s: .96 }, under = { x: LIE.x + 2, y: LIE.y + 28, z: 20 };
    function rest(closed) { [0, 1, 2, 3].forEach(function (i) { t.move('c1o' + i, false, [closed ? [0, old(i)] : hide]); }); ['c1k', 'c1g'].forEach(function (id) { t.move(id, false, [[0, closed ? { x: 0, y: 0 } : UP]]); }); t.move('c1w', false, [hide]); t.move('c1h', false, [hide]); t.move('c1u', false, [hide]); t.move('c1f', false, [[0, { x: CX, y: B + 62, z: -120 }]]); }
    function lies() { t.move('c1h', false, [[0, LIE]]); t.move('c1u', false, [[0, under]]); }
    function lift(mv, a) { t.move('c1h', mv, [[0, LIE], [a, LIE, t.IO], [a + 340, Object.assign({}, LIE, { y: LIE.y - 30, z: 120, rx: 24, rz: -4 }), t.IO], [a + 920, LIE]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(0); t.dots('c1d', mv, L(1, '@writes', 0) * k.RATE, 1500); if (mv) { t.sway('c1c', 37000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 37000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function () { rest(0); },
      3: function (mv) {
        rest(1); var a = L(3, '@learned', 500), b = L(3, '@more', -100);
        [0, 1, 2, 3].forEach(function (i) { var d = Math.max(a + i * 480, 1), u = { x: 1330, y: 150 + i * 20, z: 160, ry: -30, rz: 14, o: 0 }; t.move('c1o' + i, mv, [[0, u], [d, u, t.OUT], [d + 220, { x: 1160, y: 150 + i * 20, z: 150, ry: -22, rz: 10 }, t.IO], [d + 800, Object.assign({}, old(i), { y: O[i][1] - 40, z: 20 }), t.IN], [d + 960, old(i)]]); });
        ['c1k', 'c1g'].forEach(function (id) { t.move(id, mv, [[0, UP], [b - 800, UP], [b - 700, { x: 0, y: -600 }, 'cubic-bezier(.45,0,.8,.6)'], [b, { x: 0, y: 0 }, t.OUT], [b + 120, { x: 0, y: -9 }, t.IN], [b + 260, { x: 0, y: 0 }]]); });
      },
      4: function (mv) {
        rest(1); var a = Math.max(L(4, '@page', 300), 60), h = L(4, '@never', 100), u = { x: 1400, y: 210, z: 170, ry: -26, rz: 12, o: 0 }, wait = { x: 1112, y: 236, z: 130, ry: -14, rz: 5 };
        // the page waits for a moment in front of the glass, flies at it, hits it, turns to clay and falls
        var way = [[0, u], [a, u], [a + 200, { x: 1290, y: 220, z: 160, ry: -22, rz: 10 }, t.OUT], [a + 1000, wait, 'ease-in-out'], [h - 420, { x: 1118, y: 230, z: 130, ry: -14, rz: 6 }, t.IO], [h - 260, { x: 1150, y: 226, z: 130, ry: -18, rz: 9 }, t.IN], [h, { x: 1080, y: 242, z: 40, ry: -20, rz: -5 }, t.OUT], [h + 220, { x: 1124, y: 262, z: 70, ry: -10, rz: 12 }, t.IN], [h + 720, LIE, t.OUT], [h + 860, Object.assign({}, LIE, { y: LIE.y - 16, rx: 38, rz: -11 }), t.IN], [h + 1000, LIE]];
        if (mv) { t.move('c1w', true, way); t.tint('c1w', 'c1h', way, h + 40, 360); } else lies();
        var off = Object.assign({ o: 0 }, under); t.move('c1u', mv, [[0, off], [h + 420, off, t.IN], [h + 760, under]]);
        ['c1k', 'c1g'].forEach(function (id) { t.move(id, mv, [[0, { x: 0, y: 0 }], [h, { x: 0, y: 0 }, t.OUT], [h + 90, { x: -5, y: 0 }, t.IO], [h + 300, { x: 0, y: 0 }]]); });
      },
      5: function (mv) { rest(1); lies(); t.dots('c1e', mv, 0, 1300); lift(mv, L(5, '@old', 200)); },
      6: function () { rest(1); lies(); },
      7: function (mv) { rest(1); lies(); lift(mv, L(7, '@pages', 400)); }
    } };
  };
})();
