/* The helpers of this video and the practice of the animal doctor.
   New objects (PRO.K): Dog (a dog from the side: lift, red, flip), PetTable (the table of an animal doctor), PetRoom (a room with this table; kind: 'care' or 'doc') */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, r = P.r, box = P.box, onU = P.onU, onV = P.onV, shadow = P.shadow, ln = P.stroke, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E';

  // ---- a dog from the side, it looks right. (x, y): the ground under its belly. 34 units high (a person is 78)
  //      o.flip: it looks left; o.lift: it does not put its front leg down; o.red: a red spot on the front paw; o.leash: [dx, dy] the hand that holds the leash; o.sit
  K.Dog = function (x, y, o) {
    o = o || {}; var C = '#C99A6B', D = '#A97B50', E = '#7E5A39', LT = '#F3E4CF', a = P.lin(-22, 20, [[0, '#B98A5C'], [.5, '#CFA274'], [1, '#D8AE83']]), s = '', st = ' stroke="' + E + '" stroke-width=".8" stroke-linejoin="round" stroke-linecap="round"';
    var leg = function (d, f) { return '<path d="' + d + '" fill="' + f + '"' + st + '/>'; }, sole = function (cx, cy) { return '<path d="M' + (cx - 3) + ',' + (cy - 3.4) + ' q3.4,-1.4 5.4,0 q2.6,.8 2.4,2.6 q-.2,.9 -1.4,.9 h-5.6 q-1.4,0 -1.2,-1.6 Z" fill="' + LT + '"' + st + '/>'; };
    s += '<ellipse cx="1" cy="0" rx="25" ry="5" fill="#1B2B4D" fill-opacity=".2" filter="url(#soft2)"/><defs>' + a.d + '</defs>';
    // the far legs
    s += leg('M-12,-15 L-9.6,-8 L-11,-2 h4.6 L-5,-8.4 L-5.4,-15 Z', D) + sole(-8.6, -.6) + leg('M7,-14 L7.4,-2 h4.4 L13,-14 Z', D) + sole(9.8, -.6);
    // the tail, the body
    s += '<path d="M-18.6,-23.6 C-25,-25 -28.6,-30 -28.4,-36.6 C-28.2,-38.6 -25.8,-38.6 -25.4,-36.8 C-24.6,-32 -21.6,-29 -16.6,-28 Z" fill="' + C + '"' + st + '/>';
    s += '<path d="M-19.6,-24.6 C-15,-29.4 -6,-27.6 2,-28 C6,-28.4 9,-31 11,-35.4 L22,-30 C20.6,-25 19.8,-20 17,-15.4 C13.6,-10.6 6,-12.4 -1,-13.4 C-8,-14.4 -11,-11.4 -16.6,-12 C-22,-13 -23,-20.4 -19.6,-24.6 Z" fill="url(#' + a.id + ')"' + st + '/>';
    s += '<path d="M19.6,-23 C18.6,-18.6 16.6,-14.6 13.4,-13.4 C11.4,-17 13.4,-22.6 16.6,-25.4 Z" fill="' + LT + '"/>';
    // the near legs
    s += leg('M-20.4,-20 C-14,-23.4 -9,-18.4 -10.4,-13 L-13.4,-8.6 L-12.6,-2 h-4.8 L-19,-9 C-21.4,-12.6 -22.4,-17 -20.4,-20 Z', C) + sole(-15, 0);
    if (o.lift) s += leg('M10.4,-19 C14,-20.4 17.4,-18 17,-14.4 L21.4,-11.6 L18.4,-7 L11.6,-11.4 C9.4,-13.4 9,-17 10.4,-19 Z', C) + '<path d="M18,-7.2 q1,-3.6 3.6,-4.6 q3,.6 2.8,3.4 q-.4,3 -3,3.4 q-2.6,0 -3.4,-2.2 Z" fill="' + (o.red ? '#D98A78' : LT) + '"' + st + '/>';
    else s += leg('M10.6,-20 C14.6,-21 17.4,-18.4 16.8,-14 L15.6,-2 h-4.8 L10.4,-12 C9.4,-14.6 9.2,-18 10.6,-20 Z', C) + sole(13.6, 0) + (o.red ? '<ellipse cx="15.2" cy="-2.2" rx="2.6" ry="1.7" fill="#C0584A"/>' : '');
    // the head: skull, muzzle, ear, eye, collar
    s += ln('M10.4,-31 Q15.6,-24.6 21.4,-25.4', '#2C4273', 2.6) + '<circle cx="19.6" cy="-23.6" r="1.7" fill="#E3C27A" stroke="#A3803F" stroke-width=".5"/>';
    s += '<path d="M11.6,-37 C11.6,-43.6 17,-46.4 22,-44.8 C25,-43.8 26.6,-41.4 27.6,-39.4 L34.6,-37.6 C36.8,-36.8 36.8,-33.4 34.8,-32 C31.4,-29.8 26.4,-29.4 22.4,-29.2 C15.6,-29 11.6,-31.8 11.6,-37 Z" fill="url(#' + a.id + ')"' + st + '/>';
    s += '<path d="M27.6,-35.4 C30,-37.4 33,-37.6 35.4,-36.6 C36.6,-35 36.2,-33 34.8,-32 C32,-30.2 28.6,-29.7 25.4,-29.4 C25.2,-31.6 26,-34 27.6,-35.4 Z" fill="' + LT + '"/>' + ln('M34.4,-33.4 Q31.4,-31.6 28.6,-32.4', E, .9);
    s += '<path d="M33.2,-38.2 q3.4,-.4 3.8,1.4 q0,2 -2.2,2.2 q-1.8,-.8 -1.6,-3.6 Z" fill="#3A2C26"/><circle cx="25.4" cy="-38.4" r="1.35" fill="#2F2624"/><circle cx="25.9" cy="-38.9" r=".42" fill="#fff"/>' + ln('M23.6,-41.2 q1.6,-1 3,-.2', E, .8);
    s += '<path d="M14.2,-43.2 C9.4,-42.4 7.4,-35 9,-30.4 C10.2,-27.6 14.4,-28.4 16,-31.4 C17.6,-34.6 18.6,-39.4 17.6,-42.2 C16.8,-43.8 15.6,-43.6 14.2,-43.2 Z" fill="' + D + '"' + st + '/>';
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (o.flip ? ' scale(-1 1)' : '') + '">' + s + '</g>';
  };
  var STEEL = { t: '#E3E9F1', l: '#B4C0D2', r: '#8B9AB3' };
  // ---- the table of an animal doctor; o.dog: the options of a dog that stands on it
  K.PetTable = function (x, y, o) {
    o = o || {}; var s = shadow(x, y, -34, 34, -14, 14), p = Q(x, y, 0, 0, 33.5);
    s += box(x, y, -20, 20, -8, 8, 0, 3.4, { t: '#8792A8', l: '#7683A0', r: '#5A6884' }, { R: 3 }) + box(x, y, -5, 5, -4, 4, 3, 29, STEEL, { R: 2 }) + box(x, y, -34, 34, -14, 14, 28, 32, STEEL, { R: 4 }) + P.plate(x, y, -31, 31, -11.4, 11.4, 32.2, '#C5DAD8', { R: 3 });
    return s + (o.dog ? K.Dog(p[0], p[1] + 2, o.dog) : '');
  };
  // ---- a room of the animal doctor. o.tone: its colour; o.kind: 'care' (brushes, a small wash basin) or 'doc' (an X-ray of a leg)
  K.PetRoom = function (x, y, o) {
    o = o || {}; var U = 80, V = 50, H = 84, c = P.T[o.tone || 'teal'], paw = function (cx, cy, k, f) { return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + k + ')" fill="' + f + '"><path d="M0,-1 C5,-1 8,4 7,7 C6,10 2.4,8.6 0,8.6 C-2.4,8.6 -6,10 -7,7 C-8,4 -5,-1 0,-1 Z"/><ellipse cx="-8" cy="-2.6" rx="2.4" ry="3.4" transform="rotate(-24 -8 -2.6)"/><ellipse cx="-3.2" cy="-7" rx="2.4" ry="3.6"/><ellipse cx="3.2" cy="-7" rx="2.4" ry="3.6"/><ellipse cx="8" cy="-2.6" rx="2.4" ry="3.4" transform="rotate(24 8 -2.6)"/></g>'; };
    var b = P.hang(-70, 12, 28, 28, 2) + r(-70, 12, 28, 28, c.m, { rx: 4 }) + paw(-56, 26, 1.05, '#fff'), w = P.view(-34, 14, 52, 34, 2);
    if (o.kind === 'doc') b += P.hang(-26, 12, 36, 34, 2) + r(-26, 12, 36, 34, '#33456B', { rx: 2 }) + ln('M-14,18 L-8,28 L-13,40', '#DCE7F5', 3.6) + ln('M0,18 L4,28 L-1,40', '#DCE7F5', 3.6) + '<circle cx="-8" cy="28" r="2.8" fill="#DCE7F5"/><circle cx="4" cy="28" r="2.8" fill="#DCE7F5"/>' + P.hang(26, 14, 44, 28, 2) + r(26, 14, 44, 28, '#F6F8FB', { s: 1, rx: 1.8 }) + r(28.6, 16.6, 18, 22.8, '#CFE0E4', { rx: 1 }) + r(49.4, 16.6, 18, 22.8, '#CFE0E4', { rx: 1 }) + P.bottles(29.6, 38, [[12, '#8DA3C4'], [15, '#C48C7D']]) + P.bottles(50.6, 38, [[14, '#7FB3AC'], [11, '#D9C7AC']]);
    else b += r(-28, 36, 92, 2.8, '#C0A47F', { rx: .8 }) + P.bottles(-24, 36, [[14, '#7FB3AC'], [11, '#A9BEDC'], [15, '#D9C7AC']]) + r(8, 25, 22, 11, '#EFEBE4', { s: 1, rx: 1.6 }) + r(10, 21, 18, 5, '#A9BEDC', { s: 1, rx: 1.6 }) + ln('M42,38.8 v9 M52,38.8 v9 M62,38.8 v9', '#8A7A62', 1) + r(39, 47, 6, 15, '#C48C7D', { rx: 2 }) + r(49.4, 47, 5.4, 12, '#6E86AB', { rx: 2 }) + r(59, 47, 6, 15, '#93AB90', { rx: 2 });
    var s = P.room(x, y, U, V, H, c, b, w, 0, { ground: 'tile' }), t = Q(x, y, 18, 4);
    return s + (o.table === 0 ? '' : K.PetTable(t[0], t[1], { dog: o.dog }));
  };

  // the people of the practice and of the choir: they work or sing in the story and have no name
  var MAN = { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  var ASS = { top: '#7FAFA6', topD: '#64938A', hair: '#2F2624', cut: 'pony', skin: '#C99B7C', skinD: '#B08566', wears: 'tee', pants: '#5E7F86', pantsD: '#4B696F' };
  var DOC = { coat: 1, steth: 1, hair: '#7E7A78', cut: 'crop', pants: '#53606F', pantsD: '#434E5B' };
  var ONE = { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'short', skin: '#A97C5F', skinD: '#946A50', wears: 'shirt', pants: '#5B6478', pantsD: '#4A5265' };
  var STU = { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'hoodie', pants: '#4A5568', pantsD: '#3A4456' };
  var MUM = { top: '#8DA3C4', topD: '#6E86AB', hair: '#5B4032', cut: 'long', wears: 'jumper', pants: '#4F5668', pantsD: '#3E4556' };
  // the places of the practice: the desk in the middle, the two rooms at the right
  var R1 = { x: 1034, y: 270, f: 1.12, kind: 'care', tone: 'teal' }, R2 = { x: 1034, y: 538, f: 1.12, kind: 'doc', tone: 'blue' }, BIG = { x: 400, y: 408, f: 2, kind: 'care', tone: 'teal' };
  var at = function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, ln: ln, MAN: MAN, ASS: ASS, DOC: DOC, ONE: ONE, STU: STU, MUM: MUM, R1: R1, R2: R2, BIG: BIG,
    room: function (R, o) { return part(k.under(R.x, R.y, 80, 50, R.f) + draw('PetRoom', R.x, R.y, R.f, { kind: R.kind, tone: R.tone }), KP(o)); },
    // a person in a room; u, v on its floor
    who: function (R, u, v, who, o, f) { var p = at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 30 * R.f, 14 * R.f)); },
    // the dog on the table of a room
    pet: function (R, o, f) { var p = at(R, 18, 4, 33.5); return k.solid(draw('Dog', p[0], p[1] + 2 * R.f, R.f, f || {}), o, halo(p[0], p[1] + 2 * R.f, 30 * R.f, 12 * R.f)); },
    dog: function (x, y, z, o, f) { return part(halo(x, y, 30 * z, 13 * z) + draw('Dog', x, y, z, f || {}), o); },
    desk: function (x, y, z, o, f) { return part(k.under(x, y, 44, 24, z) + draw('PhoneDesk', x, y, z, Object.assign({ who: MAN }, f)), o); },
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c) + (title ? '' : '<path class="rule" d="M' + (x + 26) + ',' + (y + 61) + ' H' + (x + w - 26) + '"/>'), KP(o)); },
    // the title of a sheet that has no title of its own: so the title can change and the sheet stays
    title: function (x, y, s, o) { return part(text(x + 26, y + 43, s, B), KP(o)); },
    sheet: function (x, y, w, h, o) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    // a row of the plan: the danger at the left, what stops it from column m
    prow: function (x, y, w, m, a, b, o, o2) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a), KP(o)) + part(text(x + m, y, b, B), KP(o2 || o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 40, tag) : ''), o); }
  };
  k.v10 = t;
})();
