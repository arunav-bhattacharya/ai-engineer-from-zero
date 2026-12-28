/* The places of this video: the gym at the left with the ring and eight marks, and Tom's sheet at the right. P.K objects: objects-sport.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD;
  var F = 1.32, CX = 410, CY = 434, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var SON = { who: 'Jack', top: '#8DA3C4', topD: '#6E86AB', hair: '#6B4A35', pants: '#2C4273', pantsD: '#22345C', shorts: 1 }, MATE = Object.assign({}, SON, { who: undefined, hair: '#241D1B', skin: '#A97C5F', skinD: '#946A50' });
  // the eight marks: 1 and 2 near the ring, 8 in the corner
  var M = [[84, -8], [64, 22], [60, -36], [26, -2], [16, -58], [14, 48], [-36, -10], [128, -70]];
  var ring = at(134 - 14, 0, 118), foot = at(108, -8, 5), stand = function (i) { var m = M[i - 1]; return at(m[0], m[1]); }, feet = function (i) { var p = stand(i); return [p[0], p[1] - 14]; }, hand = function (i) { var p = feet(i); return [p[0] + 20 * F, p[1] - 53 * F]; };      // the ball starts in his hands, in front of his chest
  // the path of one throw from mark i: keys for k.fly. t0 = start; good: through the ring; else it hits the ring and falls beside it
  function shot(i, t0, good, end) {
    var a = hand(i), b = good ? [ring[0], ring[1] - 4] : [ring[0] - 15, ring[1] - 8], o = [], j, N = 8, D = 600, up = 62;
    o.push([t0, a, 1]); for (j = 1; j <= N; j++) { var t = j / N; o.push([t0 + D * t, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 4 * up * t * (1 - t)], 1]); }
    if (good) o.push([t0 + D + 110, [ring[0], ring[1] + 34], 1], [t0 + D + 340, [ring[0] - 4, foot[1]], 1, 'cubic-bezier(.4,0,1,.6)']); else o.push([t0 + D + 130, [b[0] - 30, b[1] - 22], 1], [t0 + D + 380, [b[0] - 22, foot[1] + 12], 1, 'cubic-bezier(.4,0,1,.6)']);
    o.push([t0 + D + 420, o[o.length - 1][1], end === 'stay' ? 1 : 0]); return o;
  }
  k.gym = {
    feet: feet, at: at, M: M, stand: stand, hand: hand, ring: ring, foot: foot, SON: SON, MATE: MATE, F: F,
    room: function (o) { return part(draw('Gym', CX, CY, F), Object.assign({ cls: 'keep' }, o)); },
    hoop: function (o) { var p = at(134, 0); return part('<ellipse class="halo" cx="' + ring[0] + '" cy="' + (ring[1] + 4) + '" rx="46" ry="38"/>' + draw('Hoop', p[0], p[1], F), Object.assign({ cls: 'keep' }, o)); },
    // the son at mark i with a pose; the ball flies on its own (ball)
    son: function (i, o, pose) { var p = feet(i); return part(halo(p[0], p[1] + 1, 34, 17) + draw('Figure', p[0], p[1], F * .94, Object.assign({}, SON, { pose: pose || 'type' })), o); },
    // the son beside Tom: both look at the phone with the film
    beside: [at(-78, -46)[0] + 66, at(-78, -46)[1] + 14], watch: function (o) { var p = k.gym.beside; return part(halo(p[0], p[1] + 1, 34, 17) + draw('Figure', p[0], p[1], F * .94, Object.assign({}, SON, { pose: 'stand', flip: 1 })), o); },
    cWatch: function (o) { var p = k.gym.beside; return part(label(0, 626, 'His son', [p[0], p[1] + 1], { left: 310, from: [350, 606] }), o); },
    ball: function (id, o) { return part('<g id="' + id + '">' + draw('Ball', 0, 0, F) + '</g>', Object.assign({ cls: 'plain keep' }, o)); },
    // throws, one after the other: [[mark, good], ...] that start at the times t
    fly: function (id, mv, list, t, stay) { var K = []; list.forEach(function (q, j) { K = K.concat(shot(q[0], t[j], q[1], stay && j === list.length - 1 ? 'stay' : 0)); }); if (K[0][0] > 0) K.unshift([0, K[0][1], 1]); k.fly(id, mv, K); },
    hold: function (id, i) { k.fly(id, false, [[0, hand(i), 1]]); }, lie: function (id) { k.fly(id, false, [[0, [ring[0] - 4, foot[1]], 1]]); },
    mark: function (i, o) { var p = stand(i); return part('<ellipse class="halo" cx="' + p[0] + '" cy="' + p[1] + '" rx="30" ry="17"/><ellipse class="card" cx="' + p[0] + '" cy="' + p[1] + '" rx="20" ry="12.5"/>' + text(p[0], p[1] + 7, i, { a: 'middle', s: 'font-size:20px;font-weight:650' }), o); },
    tom: function (o, pose) { var p = at(-78, -46); return part(halo(p[0], p[1], 36, 18) + draw('Figure', p[0], p[1], F, Object.assign({ pose: 'carry', slip: 1 }, k.CAST.Tom, pose ? { pose: pose } : {})), o); },
    mate: function (o) { var p = at(112, -52); return part(halo(p[0], p[1], 34, 17) + draw('Figure', p[0], p[1], F, Object.assign({ pose: 'phone', flip: 1 }, MATE)), o); },
    cMate: function (o) { var p = at(112, -52); return part(label(0, 626, 'Another player', [p[0], p[1] + 2], { left: 446, from: [510, 606] }), o); },
    cTom: function (o) { var p = at(-78, -46); return part(label(0, 626, 'Tom', [p[0], p[1] + 2], { right: p[0] + 4, from: [p[0] - 22, 606] }), o); },
    cSon: function (i, o, t) { var p = feet(i); return part(label(0, 626, t || 'His son', i === 8 ? [p[0] + 8, p[1] - 16] : [p[0], p[1] + 1], i === 8 ? { left: 576, from: [598, 606] } : { left: 310, from: [370, 606] }), o); },
    // one box of a score: 1 right, 0 wrong
    box: function (x, y, ok) { return '<rect x="' + (x - 15) + '" y="' + (y - 15) + '" width="30" height="30" rx="6" fill="' + (ok ? '#E4EEE2' : '#F4E2DD') + '" stroke="' + (ok ? GREEN : BAD) + '" stroke-width="1.5"/><g transform="translate(' + (ok ? x : x) + ' ' + y + ') scale(.78)">' + (ok ? k.tick(-1, 0) : k.xmark(0, 0)) + '</g>'; }
  };
  // the sheet of Tom: a row for each mark, three boxes. rows: {mark: [results]}, wait(mark, j) = [sentence, word]
  k.gym.SX = 812; k.gym.rowY = function (i) { return 196 + (i - 1) * 48; };
  k.gym.sheet = function (o, t, w) { return part(k.paper(k.gym.SX, 104, w || 330, 482, t || 'Sheet of Tom', NAVY), Object.assign({ cls: 'keep' }, o)); };
  k.gym.line = function (i, o, w) { var y = k.gym.rowY(i), X = k.gym.SX; return part(k.hi(X + 12, y, (w || 330) - 24) + '<ellipse cx="' + (X + 48) + '" cy="' + y + '" rx="20" ry="12.5" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/>' + text(X + 48, y + 7, i, { a: 'middle', s: 'font-size:20px;font-weight:650' }), Object.assign({ cls: 'keep' }, o)); };
  // the film: a phone on its side with the son in it. miss: the hand turns to the left (three small frames show it)
  k.gym.film = function (x, y, o) { return part('<rect x="' + x + '" y="' + y + '" width="380" height="216" rx="20" fill="#36425C"/><clipPath id="fl' + x + '"><rect x="' + (x + 14) + '" y="' + (y + 12) + '" width="352" height="192" rx="9"/></clipPath><g clip-path="url(#fl' + x + ')"><rect x="' + x + '" y="' + y + '" width="380" height="216" fill="#EDF1F6"/><rect x="' + x + '" y="' + (y + 164) + '" width="380" height="60" fill="#EBDCC6"/>' + draw('Hoop', x + 318, y + 206, 1.05) + draw('Figure', x + 130, y + 188, 1.56, Object.assign({ pose: 'throw' }, SON)) + draw('Ball', x + 196, y + 34, 1.5) + '</g><path d="M' + (x + 32) + ',' + (y + 190) + ' v-14 l12,7 Z" fill="#2C4273"/><path d="M' + (x + 54) + ',' + (y + 183) + ' h294" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M' + (x + 54) + ',' + (y + 183) + ' h170" stroke="#2C4273" stroke-width="5" stroke-linecap="round"/>', Object.assign({ cls: 'keep' }, o)); };
  // a hand from the back at the end of a throw: straight, or turned to the left
  k.gym.palm = function (x, y, ok, name, o) { var c = ok ? GREEN : BAD, g = '<rect class="sheet" x="' + (x - 46) + '" y="' + y + '" width="92" height="124" rx="10"/><path d="M' + x + ',' + (y + 74) + ' V' + (y + 14) + '" stroke="#C3CAD8" stroke-width="2" stroke-dasharray="5 5"/><path d="M' + x + ',' + (y + 124) + ' V' + (y + 82) + '" stroke="#C99477" stroke-width="17"/><g transform="translate(' + x + ' ' + (y + 82) + ') rotate(' + (ok ? 0 : -34) + ')"><path d="M-4.6,0 V-24 M1,0 V-28 M6.4,0 V-24" stroke="#C99477" stroke-width="6.6" stroke-linecap="round"/><path d="M0,2 V-10" stroke="#C99477" stroke-width="17" stroke-linecap="round"/><path d="M-7,-4 L-14,-14" stroke="#B98264" stroke-width="6" stroke-linecap="round"/><g transform="translate(1 -44)">' + draw('Ball', 0, 0, 1.6) + '</g></g>'; return part(g + text(x, y + 156, name, { a: 'middle' }) + '<path d="M' + (x - 34) + ',' + (y + 1.5) + ' H' + (x + 34) + '" stroke="' + c + '" stroke-width="3"/>', Object.assign({ cls: 'keep' }, o)); };
  k.gym.res = function (i, j, ok, o, x0) { return part(k.gym.box((x0 || k.gym.SX + 130) + j * 60, k.gym.rowY(i), ok), Object.assign({ cls: 'keep' }, o)); };
  // the eight questions of the test, and the real results (facts/runs2.json)
  k.QS = [['What is the late fee?', '25'], ['wat is teh lat fee??', '25'], ['When is a payment late?', '5 p.m.'], ['I paid twice. When do I get my money back?', '5 business days'], ['How do I stop autopay?', 'Settings'], ['Do students pay a lower late fee?', 'I do not know'], ['Can I pay the late fee in two parts?', 'I do not know'], ['Is there a fee when I pay by credit card?', 'I do not know']];
  k.AFTER = [[1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1], [0, 0, 0], [1, 1, 1], [1, 0, 1]];
})();
/* The flat parts of the steps that show the work of Tom: two-line sheets, numbers, and the list of the full job */
(function () {
  var k = KIT, w = k.work, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, t = { B: B, KP: KP, L: w.L };
  t.duo = function (x, y, W, a, b, o, c, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > W) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  t.num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  // the three questions of the full job at the left. Each row: q, ans = [beat, word]
  var LX = 85, LW = 452, LY = 112, RH = 102, QS = [['Does the new line break it?', 'Yes: only 20 of 24 are right', 'test'], ['What went wrong?', 'The bot makes up rules', 'trace'], ['How to repair it?', 'A second line: 24 of 24', 'prompt']];
  t.list = function (rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (3 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.ans) s += part(text(LX + 62, y + 79, QS[i][1], { c: 'k' }) + (i < 2 ? k.xmark : k.tick)(LX + LW - 29, y + 71), KP({ on: r.ans[0], wait: r.ans[1] })); });
    return s;
  };
  k.e6 = t;
})();
