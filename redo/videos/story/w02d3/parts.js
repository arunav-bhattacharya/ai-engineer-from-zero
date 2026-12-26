/* The places of this video: the kitchen at the left, the whiteboard large at the right, the frame of the context window. Objects: objects-kitchen.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, BAD = k.BAD, B = { s: 'font-weight:650' };
  var F = 1.42, CX = 372, CY = 424, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var COOKS = [{ top: '#6E7F9E', topD: '#5A6A88', hair: '#4A3325', pants: '#3F4B66', pantsD: '#323D56' }, { top: '#C48C7D', topD: '#A06353', hair: '#241D1B', skin: '#8A5F47', skinD: '#744D38' }, { top: '#8DA3C4', topD: '#6E86AB', hair: '#B08A5A' }];
  var HELP = { who: 'cu25', nr: 4, top: '#7E9C7C', topD: '#667F64', hair: '#8C9099', pants: '#4A5672', pantsD: '#3A4560' };
  var pc = at(-34, -20), pt = at(26, -22), top = at(26, -22, 30), pg = at(-84, -54), ph = at(-98, 4), KB = P.KITCHEN;
  // the text on the board: [text, length of the line on the small board]
  var ROWS = [['40 guests, two without nuts', .96], ['Sunday, lunch at 12', .7], ['Soup, salad, bread, a cake', .9], ['5 tables, 40 chairs', .66], ['Doors open at 11', .58]];
  var X = 716, Y = 128, W = 474, HH = 326, RY = function (i) { return Y + 46 + i * 58; };
  // the cloth of the helper: small in the hand, large on the board. Its middle is (0, 0)
  var CLOTH = '<path d="M-27,-19 q9,-6 19,-2 q10,4 20,-1 q8,-3 14,2 q-3,10 1,19 q3,9 -2,18 q-10,5 -20,1 q-9,-4 -18,0 q-8,3 -15,-1 q3,-9 0,-18 q-3,-9 1,-18 Z" fill="#8FBDB8" stroke="#3F6E70" stroke-width="1.8" stroke-linejoin="round"/><path d="M-15,-8 q12,5 28,-1 M-14,6 q14,5 27,0" fill="none" stroke="#5F8E8A" stroke-width="1.8" stroke-linecap="round"/>';
  k.t3 = {
    // the cloth goes over the first line of the large board, and the line is gone behind it (ids wW and wC, moved by wipe())
    wiper: function (o) { return part('<defs><clipPath id="wClip"><rect x="' + X + '" y="' + (RY(0) - 26) + '" width="' + W + '" height="52"/></clipPath></defs><g clip-path="url(#wClip)"><g id="wW"><rect x="' + (X + 10 - 420) + '" y="' + (RY(0) - 24) + '" width="420" height="48" fill="#fff"/></g></g><g id="wC"><g transform="translate(' + (X + 10) + ' ' + RY(0) + ') scale(1.15)">' + CLOTH + '</g></g>', Object.assign({ cls: 'keep plain' }, o)); },
    wipe: function (mv, a) { ['wW', 'wC'].forEach(function (id) { k.fly(id, mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 1000, [390, 0], 1], [a + 1400, [390, 0], 1]]); }); },
    B: B, at: at, F: F, ROWS: ROWS, X: X, Y: Y, W: W, HH: HH, RY: RY, pc: pc, ph: ph, COOKS: COOKS,
    room: function (o) { return part(draw('Kitchen', CX, CY, F), Object.assign({ cls: 'keep' }, o)); },
    // the light on the board of the room, and its lines
    shade: function (o) { return part('<g class="halo">' + draw('BoardShade', CX, CY, F) + '</g>', o); },
    lines: function (list, from, o) { return part(draw('BoardLines', CX, CY, F, { lines: list, from: from }), Object.assign({ cls: 'keep plain' }, o)); },
    table: function (o, cake) { return part(draw('KitchenTable', pt[0], pt[1], F) + (cake ? '' : ''), Object.assign({ cls: 'keep' }, o)); },
    onTable: function (what, du, o) { var p = at(26 + du, -22, 30); return part('<ellipse class="halo" cx="' + p[0] + '" cy="' + (p[1] - 6) + '" rx="42" ry="30"/>' + draw(what, p[0], p[1], F), Object.assign({ cls: 'keep' }, o)); },
    // the cook looks at the board (flip) or works at the table
    cook: function (o, f) { f = f || {}; return k.solid(draw('Cook', pc[0], pc[1], F, Object.assign({ cap: 1, flip: 1 }, COOKS[f.who || 0], f)), o, halo(pc[0], pc[1], 38, 19)); },
    cCook: function (o, t, ic) { return part(label(0, 626, t || 'Cook', [pc[0], pc[1] + 3], { left: 322, from: [pc[0] + 50, 606], icon: ic }), o); },
    grace: function (o, f) { return k.solid(draw('Figure', pg[0], pg[1], F, Object.assign({ pose: 'carry', slip: 1, paper: '#B0757C' }, k.CAST.Grace, f)), o, halo(pg[0], pg[1], 38, 19)); },
    cGrace: function (o, t, ic) { return part(label(0, 626, t || 'Grace', [pg[0], pg[1] + 3], { left: 96, from: [156, 606], icon: ic }), o); },
    helper: function (o, f) { return k.solid(draw('Figure', ph[0], ph[1], F, Object.assign({ pose: 'type', flip: 1 }, HELP, f)), o, halo(ph[0], ph[1], 34, 17)); },
    cloth: function (o) { return part('<g transform="translate(' + (ph[0] - 26) + ' ' + (ph[1] - 80) + ') scale(.42)">' + CLOTH + '</g>', Object.assign({ cls: 'keep plain' }, o)); },
    // the board, large and flat. rows: [i, options, text]; the frame looks like the one on the wall
    board: function (o, h) { h = h || HH; return part('<rect x="' + (X - 9) + '" y="' + (Y - 9) + '" width="' + (W + 18) + '" height="' + (h + 18) + '" rx="8" fill="#C3CBD9" stroke="#8792A8" stroke-width="1.4" filter="url(#lift)"/><rect x="' + X + '" y="' + Y + '" width="' + W + '" height="' + h + '" rx="3" fill="#fff" stroke="#A9B2C4" stroke-width="1.2"/><rect x="' + (X + 40) + '" y="' + (Y + h + 9) + '" width="150" height="9" rx="3" fill="#8792A8"/>', Object.assign({ cls: 'keep' }, o)); },
    line: function (i, o, t, y) { y = y || RY(i); return part(k.hi(X + 12, y, W - 24) + text(X + 30, y + 8.2, t || ROWS[i][0]), Object.assign({ cls: 'keep' }, o)); },
    // the frame of the context window: a dark open box with its name on top
    frame: function (x, y, w, h, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="#fff" stroke="' + NAVY + '" stroke-width="2.6"/>', Object.assign({ cls: 'keep' }, o)); },
    // one block of tokens. c: colour; bad: red
    block: function (x, y, w, h, c, o, e) { return part('<rect class="hl" x="' + (x - 3) + '" y="' + (y - 6) + '" width="' + (w + 6) + '" height="' + (h + 12) + '" rx="6"/><rect x="' + (x + 1) + '" y="' + y + '" width="' + Math.max(3, w - 2) + '" height="' + h + '" rx="4" fill="' + c + '" stroke="#8793AC" stroke-width="1.1"/>' + (e || ''), Object.assign({ cls: 'keep' }, o)); },
    C: { ins: '#E6DEEE', q: '#DCE5F4', note: '#E9E3D8', ans: '#D3E3DA', bad: '#F0D9D3' },
    small: function (x, y, t, a, c) { return '<text x="' + x + '" y="' + y + '" class="' + (c || 'k') + '" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; },
    NOTES: ['Paid two times', 'We ask the shop', 'Refund by June 12', 'Receipt is here', 'New address', 'Card is safe', 'May statement', 'Copy by email', 'PDF opens now', 'Minimum payment', 'Paid on June 5', 'Alerts are on']
  };
})();
