/* The places of this video: the living room of Nina's father at the left, the doctor's room at the right, one arrow each way between them. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, T = P.T, K = P.K, W = P.W, OAK = P.OAK, box = P.box, face = P.face, r = P.r, n = P.n, HL = P.HL, part = k.part, draw = k.draw, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN;
  var F = 1.25, CX = 390, CY = 408, G = 1.1, LX = 1030, LY = 414;
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; }, dat = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [LX + G * q[0], LY + G * q[1]]; };
  var DAD = { who: 'Leo', top: '#6E7F9E', topD: '#5A6A88', hair: '#A9ADB8', pants: '#5B5348', pantsD: '#4A443B' }, NURSE = { who: 'Mia', top: '#5F9A93', topD: '#477A74', pants: '#4F8780', pantsD: '#3F716B', hair: '#2B2523', badge: 1, long: 1 }, DOC = { who: 'cu13', coat: 1, steth: 1, top: '#fff', topD: '#C9D1DF', hair: '#5A4A42' };
  var dad = at(-4, 18), nu = at(66, 14), ni = at(-46, -44), dk = dat(-34, 8), AY = 396;
  function bag(x, y) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(1.15)"><ellipse cx="2" cy="1" rx="17" ry="6" fill="#17233F" fill-opacity=".15" filter="url(#soft2)"/><path d="M-5,-18 q0,-6 5,-6 q5,0 5,6" fill="none" stroke="#36425C" stroke-width="2.2"/><path d="M-14,-17 H14 L12,0 H-12 Z" fill="#5F9A93" stroke="' + HL + '" stroke-opacity=".6" stroke-width="1"/><path d="M-3,-13 h6 M0,-16 v6" stroke="#fff" stroke-width="2.6" transform="translate(0 4)"/></g>'; }
  function seat(x, y, s, who) { return draw('Chair', x + 10 * s, y - 8 * s, s) + draw('Figure', x + 10 * s, y + 6.8 * s, s, Object.assign({ sit: 1, pose: 'phone' }, who)) + draw('Desk', x, y, s); }
  k.pl = {
    at: at, dat: dat, dad: dad, nu: nu, ni: ni, dk: dk, AY: AY, A0: 616, A1: 846, NURSE: NURSE, DOC: DOC, DAD: DAD, bag: bag, seat: seat,
    room: function (o) { return part(draw('LivingRoom', CX, CY, F), Object.assign({ cls: 'keep' }, o)); },
    father: function (o) { return part(halo(dad[0], dad[1] + 6, 52, 25) + draw('Armchair', dad[0], dad[1], F, { tone: 'navy', who: { who: 'sit2', nr: 2 } }), o); },
    nina: function (o) { return part(halo(ni[0], ni[1], 38, 18) + draw('Figure', ni[0], ni[1], F, k.CAST.Nina), o); },
    // the nurse at the side of the chair. f: the pose; without f she is on the phone
    nurse: function (o, f) { return part(halo(nu[0], nu[1], 40, 19) + draw('Figure', nu[0], nu[1], F, Object.assign({ pose: 'phone' }, NURSE, f)), o); },
    bagOn: function (o) { var b = at(84, -14); return part(bag(b[0], b[1]), o); },
    office: function (o) { return part(draw('Clinic', LX, LY, G), Object.assign({ cls: 'keep' }, o)); },
    doctor: function (o) { return part(halo(dk[0] + 2, dk[1], 74, 36) + seat(dk[0], dk[1], G, DOC), o); },
    cDad: function (t, o, ic) { return part(label(0, 586, t, [dad[0] - 14, dad[1] + 20], { right: 340, from: [306, 566], icon: ic }), o); },
    cNina: function (t, o) { return part(label(0, 586, t, [ni[0], ni[1] + 2], { right: 176, from: [150, 566] }), o); },
    cNurse: function (t, o, ic) { return part(label(0, 586, t, [nu[0] + 2, nu[1] + 4], { left: 460, from: [nu[0] + 2, 566], icon: ic }), o); },
    cDoc: function (t, o, ic) { return part(label(0, 586, t, [dk[0] + 8, dk[1] + 26], { left: 930, from: [dk[0] + 8, 566], icon: ic }), o); },
    // the request of the doctor (navy, to the left) and the result of the nurse (green, to the right)
    ask: function (o, t) { return part(arrow('M' + 846 + ',' + AY + ' H628', [616, AY], NAVY, { a: 180 }) + (t ? text(731, AY - 16, t, { a: 'middle' }) : ''), Object.assign({ cls: 'draw' }, o)); },
    tell: function (o, t) { return part(arrow('M616,' + (AY + 46) + ' H834', [846, AY + 46], GREEN) + (t ? text(731, AY + 80, t, { a: 'middle' }) : ''), Object.assign({ cls: 'draw' }, o)); },
    // a sheet over the two arrows, and one line of it
    sheet: function (h, t, c, o, x, w) { return part(k.paper(x || 624, 112, w || 214, h, t, c), Object.assign({ cls: 'keep' }, o)); },
    line: function (i, t, o, bad, x, w) { var y = 112 + 88 + i * 46, X = x || 624; return part(k.hi(X + 8, y, (w || 214) - 16, bad) + text(X + (w ? 28 : 21), y + 8.2, t, bad ? { c: 'badt' } : {}), o); },
    // the pill box from above: seven places, open where the pill is gone
    pills: function (x, y, gone) { var D = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], s = '<rect x="' + (x - 10) + '" y="' + (y - 12) + '" width="' + (7 * 46 + 16) + '" height="96" rx="12" fill="#DCE5F4" stroke="#8793AC" stroke-width="1.4" filter="url(#lift)"/>'; D.forEach(function (d, i) { var g = gone.indexOf(i) >= 0, X = x + i * 46; s += '<rect x="' + X + '" y="' + y + '" width="40" height="72" rx="7" fill="' + (g ? '#fff' : '#F7F8FB') + '" stroke="#AEB8CB" stroke-width="1.3"/>' + text(X + 20, y + 28, d, { a: 'middle' }) + (g ? '<ellipse cx="' + (X + 20) + '" cy="' + (y + 52) + '" rx="12" ry="7" fill="none" stroke="#C3CAD8" stroke-width="1.6" stroke-dasharray="4 4"/>' : '<ellipse cx="' + (X + 20) + '" cy="' + (y + 52) + '" rx="12" ry="7" fill="#C07F6E"/><path d="M' + (X + 20) + ',' + (y + 45) + ' v14" stroke="#fff" stroke-width="1.6"/>'); }); return s; },
    // the closed box: a lid over the seven places
    lid: function (x, y) { return '<rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (7 * 46 + 6) + '" height="84" rx="9" fill="#C9D6EC" stroke="#8793AC" stroke-width="1.4"/>' + text(x + 158, y + 44, 'Pill box', { a: 'middle' }); },
    // the device for the blood pressure, with its number
    device: function (x, y, a, b) { return '<rect x="' + (x - 74) + '" y="' + (y - 62) + '" width="148" height="124" rx="18" fill="#fff" stroke="#8793AC" stroke-width="1.5" filter="url(#lift)"/><rect x="' + (x - 58) + '" y="' + (y - 48) + '" width="116" height="80" rx="8" fill="#E3EAF6" stroke="#C3CAD8" stroke-width="1.2"/>' + text(x, y - 15, a, { a: 'middle', s: 'font-size:32px;font-weight:650' }) + text(x, y + 20, b, { a: 'middle', s: 'font-size:32px;font-weight:650' }) + '<circle cx="' + x + '" cy="' + (y + 46) + '" r="7" fill="' + NAVY + '"/>'; }
  };
  // the software in the same places: the app with its code and its data at the left, the model at the right
  var S = { x: 96, y: 118, w: 300, h: 330, mx: 1040, my: 262 };
  k.sw = Object.assign(S, {
    app: function (o, t) { return part(k.win(S.x, S.y, S.w, S.h, t || 'Bill app'), Object.assign({ cls: 'keep' }, o)); },
    code: function (o, t) { return part('<g transform="translate(246 262)"><rect class="halo" x="-120" y="-58" width="240" height="126" rx="14"/></g>' + '<rect x="146" y="216" width="200" height="60" rx="9" fill="#F6F8FC" stroke="#C3CAD8" stroke-width="1.3"/><path d="M166,236 h70 M182,252 h96 M250,236 h50" stroke="#A9B5CD" stroke-width="4.4" stroke-linecap="round"/>' + label(246, 304, t || 'Code', null, { icon: 'code' }), o); },
    data: function (o, t) { return part(label(246, 392, t || 'Payments', null, { icon: 'data' }), o); },
    model: function (o, id, t) { return part('<g transform="translate(' + S.mx + ' ' + S.my + ')"><ellipse class="halo" cx="0" cy="0" rx="96" ry="82"/>' + k.net(id || '') + '</g>' + label(S.mx, S.my + 112, t || 'Model'), o); }
  });
  k.C5 = k.chatPlace({ name: 'Nina', app: 'Bill app' });
})();
