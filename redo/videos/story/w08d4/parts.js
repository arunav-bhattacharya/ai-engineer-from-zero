/* The places of this video: a garage with a car wash and a workshop. The workshop, the car and the mechanic are those of w08d3 (objects-garage.js).
   New objects, PRO.K:
   CarWash {lane}            the room of the wash: a door for cars, the belt along u, and in front of it the side lane (lane: 0 leaves it out)
   WashArch {kind, front}    one station over the belt: soap | brush | water | air. It has two layers, so that a car can stand between them: front: 0 the back post, front: 1 the front post and the beam
   WashGate {open}           the bar across the lane at the entrance
   CardReader {state}        the post with the reader; state: '' | 'yes' | 'no'
   CarMore {dirt, box}       lies on top of a Car: dirt on its side, a box on its roof
   Bucket                    a bucket with a sponge
   The projection is the same: u right and down, v right and up, z up. */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, T = P.T, box = P.box, face = P.face, onU = P.onU, onV = P.onV, r = P.r, n = P.n, HL = P.HL, shadow = P.shadow;
  var STEEL = { t: '#E3E7EE', l: '#C9D1DF', r: '#A9B2C4' }, DARK = { t: '#5A6884', l: '#46536E', r: '#36425C' };
  var ln = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var W = { U: 172, V: 72, H: 96, L: 26, V0: 3, V1: 49, D: 12, AT: { soap: -34, brush: 6, water: 46, air: 86 }, TONE: { soap: T.blue, brush: T.brick, water: T.teal, air: T.sage } };
  P.WASH = W;
  var flat = function (x, y, u0, u1, v0, v1, f, o) { return face([Q(x, y, u0, v0), Q(x, y, u1, v0), Q(x, y, u1, v1), Q(x, y, u0, v1)], f, o || { s: 0 }); };
})();
/*KIT*/
/* The scenes: the garage in two sizes, and flat cards (the helpers of w08d3) */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  // W: the wash alone at the left, S: the workshop alone at the left; WL and SR: both places, side by side
  var W = { x: 396, y: 410, f: 1.2 }, S = { x: 346, y: 420, f: 1.3 }, WL = { x: 326, y: 362, f: .94 }, SR = { x: 946, y: 354, f: 1.12 };
  var MECH = { who: 'work2', nr: 2, top: '#5A6884', topD: '#46536E', pants: '#5A6884', pantsD: '#46536E', hair: '#8A6A4A' }, HOST = { top: '#5E9698', topD: '#47787B', hair: '#2F2A2A', long: 1 }, WASHER = { top: '#93AB90', topD: '#748D72', hair: '#5A4030', skin: '#8A5F47', skinD: '#744D38' }, GUEST = { top: '#B79A72', topD: '#977C58', hair: '#7A4A2E', pants: '#4A4F5E', pantsD: '#3C4150' }, RED = '#C07F6E';
  var KIND = ['soap', 'brush', 'water', 'air'], CARU = -122, CARV = 26, HOSTP = [-146, -30], MAXP = [-98, -30], RD = [-62, -14], GT = [-52, 3], SIDE = [36, -48], WP = [104, -46], BK = [88, -54];
  var CAR = [-62, 28], MP = [-6, 30], DP = [70, -40], CP = [10, -66];
  var t = {
    B: B, bold: bold, KP: KP, at: at, W: W, S: S, WL: WL, SR: SR, RED: RED, MUTE: '#8793AC', LILAC: '#A394B8', MECH: MECH, HOST: HOST, WASHER: WASHER, GUEST: GUEST, KIND: KIND,
    CARU: CARU, CARV: CARV, HOSTP: HOSTP, MAXP: MAXP, RD: RD, GT: GT, SIDE: SIDE, WP: WP, BK: BK, CAR: CAR, MP: MP, DP: DP, CP: CP,
    obj: function (name, g, u, v, o, f, z) { var q = at(g, u, v); return part((z ? halo(q[0], q[1], z[0] * g.f, z[1] * g.f) : '') + draw(name, q[0], q[1], g.f, f), KP(o)); },
    man: function (g, p, c, o, f) { var q = at(g, p[0], p[1]); return k.solid(draw('Figure', q[0], q[1], g.f, Object.assign({}, c, f)), o, halo(q[0], q[1], 30 * g.f, 14 * g.f)); },
    // the wash: the room, one layer of the stations, a car on the belt
    wash: function (g, o, f) { return part(draw('CarWash', g.x, g.y, g.f, f), KP(o)); },
    arch: function (g, kind, front, o) { var W0 = P.WASH, q = at(g, W0.AT[kind] + 6, W0.V0); return part((front ? halo(q[0], q[1], 26 * g.f, 12 * g.f) : '') + draw('WashArch', g.x, g.y, g.f, { kind: kind, front: front }), KP(o)); },
    arches: function (g, front, o) { return KIND.map(function (n) { return t.arch(g, n, front, o); }).join(''); },
    car: function (g, u, v, o, f, id) { var p = at(g, u, v); f = f || {}; return part((id ? '<g id="' + id + '">' : '<g transform="translate(' + p + ')">') + (f.halo ? halo(0, 0, 62 * g.f, 32 * g.f) : '') + (f.only ? '' : draw('Car', 0, 0, g.f, { c: f.c || 'brick', wheel: f.wheel })) + (f.dirt || f.box ? draw('CarMore', 0, 0, g.f, f) : '') + '</g>', KP(o)); },
    gate: function (g, open, o) { return t.obj('WashGate', g, GT[0], GT[1], o, { open: open }, [26, 12]); },
    reader: function (g, st, o) { return t.obj('CardReader', g, RD[0], RD[1], o, { state: st }, [26, 12]); },
    // the small wash of the steps that show both places: a clean room with a car on the belt
    washL: function (o, now) { return t.wash(WL, o) + t.arches(WL, 0, o) + t.car(WL, 30, CARV, Object.assign({}, o, { now: now || [] }), { halo: 1 }) + t.arches(WL, 1, o) + t.gate(WL, 0, o) + t.reader(WL, '', o); },
    shop: function (g, o) { return part(draw('Workshop', g.x, g.y, g.f), KP(o)); },
    mech: function (g, o, f) { return t.man(g, MP, MECH, o, Object.assign({ flip: 1 }, f)); },
    desk: function (g, o, f) { var q = at(g, DP[0], DP[1]); return k.solid(draw('ServiceDesk', q[0], q[1], g.f, f || {}), o, halo(q[0], q[1] + 12, 52 * g.f, 24 * g.f)); },
    noise: function (g, o) { var c = at(g, CAR[0] + 25, CAR[1] - 15, -4); return part([10, 18, 26].map(function (q) { return '<path d="M' + (c[0] - q * .5) + ',' + (c[1] + q * .9) + ' a' + q + ',' + q + ' 0 0 0 ' + q * 1.4 + ',' + -q * .1 + '" fill="none" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'; }).join(''), KP(o)); },
    // a name card under the picture, with a line up to the object at p
    tag: function (s, p, x, o, y, q) { return part(label(0, y || 624, s, p, Object.assign({ left: x, from: [p[0] > x + 14 ? p[0] : x + 30, (y || 624) - 20] }, q)), o); },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 18, n || 'Model')), o); },
    card: function (x, y, w, rows, o, c, H, pl) { var h = H || 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i || pl ? {} : B); }).join(''), KP(o)); },
    msg: function (x, y, w, s, c, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="60" rx="11"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="50" rx="8"/><path d="M' + x + ',' + (y + 9) + ' v32" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 20, y + 33, s), KP(o)); },
    sq: function (x, y, c) { var m = [x + 21, y]; return '<rect x="' + x + '" y="' + (y - 21) + '" width="42" height="42" rx="7" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: k.GREEN }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + (c === 'x' ? '<path d="M' + (m[0] - 8) + ',' + (y - 8) + ' l16,16 m0,-16 l-16,16" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' : c === 'v' ? k.tick(m[0], y) : c === '-' ? '<path d="M' + (m[0] - 8) + ',' + y + ' h16" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' : ''); },
    tries: function (x, y, L, per, o, from, step) { return L.map(function (c, i) { return part(t.sq(x + (i % per) * 49, y + Math.floor(i / per) * 49, c), KP(Object.assign({}, o, { wait: from + i * (step || 70) }))); }).join(''); },
    rep: function (c, n) { for (var a = []; n--;) a.push(c); return a; }
  };
  k.l4 = t;
})();
