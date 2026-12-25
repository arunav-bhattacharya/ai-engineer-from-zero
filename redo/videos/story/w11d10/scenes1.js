/* Steps 1 to 7: a busy server, the KV cache, twelve requests, the archive with a full shelf for each client, one box at a time, the map. */
(function () {
  var S = KIT.S, k = KIT, t = k.v1, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, bold = t.bold, L = k.when;
  var MODEL = '#C9D3E6', SOFT = '#D8DCE5', FREE = '#fff', PALE = '#E6ECF6';
  var leo = function (x, y, z, o, f, id) { return part((id ? '<g id="' + id + '">' : '') + k.halo(x, y, 33 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, k.CAST.Leo, f)) + (id ? '</g>' : ''), KP(o)); };
  k.v1.leo = leo;

  // step 1: the answer is "busy"; the memory of the GPU has free space
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Leo', app: 'Bill app', x: 226, y: 112, w: 400, h: 486, nx: 146, ny: 470 }), X = 710, W = 460;
    s += C.who({ on: 1, now: ['1@leo'] }) + C.win({ on: 1, wait: '@app' }) + C.q(190, ['Is my water bill paid?'], { on: 1, now: ['1@water'], wait: '@water' }) + C.a(290, ['Busy, please wait.'], { on: 2, now: ['2@busy', '5@wait'], wait: '@busy' }, '#F3DFD8');
    s += t.model(940, 176, .74, 'm1', { on: 3, now: ['3@model', '4@model'], wait: '@model' }) + part(text(1020, 184, 'Model', B), KP({ on: 3, wait: '@model' }));
    s += part(arrow('M642,176 H844', [858, 176], NAVY), { on: 3, cls: 'draw keep', wait: '@behind' }) + part(arrow('M940,246 V286', [940, 300], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@runs' });
    s += t.paper(X, 308, W, 226, 'GPU: a chip with its own memory', NAVY, { on: 3, now: ['3@gpu'], wait: '@gpu' });
    s += part('<rect x="' + (X + 20) + '" y="426" width="420" height="72" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + text(X + 20, 410, 'Memory') + text(X + 440, 410, '80 GB', { a: 'end', s: bold }), KP({ on: 3, wait: '@memory' }));
    s += t.seg(X + 20, 426, 223, 72, MODEL, 'Model: 42.5 GB', { on: 4, now: ['4@forty'], wait: '@forty' }) + part('<rect class="hl" x="' + (X + 247) + '" y="430" width="189" height="64" rx="4"/>' + text(X + 342, 470, 'Free?', { a: 'middle', s: bold }), KP({ on: 5, now: ['5@half'], wait: '@half' }));
    s += part(label(X + 342, 578, 'What fills the rest?', [X + 342, 500]), { on: 6, now: ['6@fills'], wait: '@fills' });
    return { s: s, go: { 3: function (mv) { k.pulse('m1', mv, [L(3, '@model')]); } } };
  };

  // step 2: six tokens, a key and a value for each one, the KV cache
  var TOK = ['Is', 'my', 'water', 'bill', 'paid', '?'], tx = function (i) { return 256 + i * 168; };
  var cells = function (x, y, c, seed) { var s = '', i; for (i = 0; i < 6; i++) s += '<rect x="' + (x - 66 + i * 22) + '" y="' + (y - 15) + '" width="22" height="30" fill="' + c[(i * 3 + seed * 5 + i * seed) % 4] + '" stroke="#fff" stroke-width="1.2"/>'; return s; };
  var KC = ['#8DA3C4', '#B9C9E0', '#A3B7D4', '#D3DDEC'], VC = ['#93AB90', '#C3D1C0', '#AEC1AA', '#DAE4D7'];
  S[2] = function () {
    var s = '';
    s += part('<rect x="172" y="196" width="1008" height="136" rx="10" fill="#F6F8FC" stroke="#8793AC" stroke-width="1.8" stroke-dasharray="8 6"/>', KP({ on: 4, wait: '@keeps' }));
    s += TOK.map(function (q, i) { return part('<rect class="hl" x="' + (tx(i) - 72) + '" y="108" width="144" height="60" rx="10"/><rect class="sheet" x="' + (tx(i) - 66) + '" y="114" width="132" height="48" rx="8"/>' + text(tx(i), 146, q, { a: 'middle' }), KP({ on: 1, now: i === 2 ? ['1@tokens', '3@find'] : i === 5 ? ['1@tokens', '3@later'] : ['1@tokens'], wait: L(1, '@small') + i * 160 })); }).join('');
    s += t.line(85, 146, 'Token', { on: 1, wait: '@tokens' }, bold) + t.line(85, 242, 'Key', { on: 2, now: ['2@key', '3@key'], wait: '@key' }, bold) + t.line(85, 302, 'Value', { on: 2, now: ['2@value', '3@value'], wait: '@value' }, bold);
    s += TOK.map(function (q, i) { return part('<rect class="hl" x="' + (tx(i) - 72) + '" y="213" width="144" height="42" rx="6"/>' + cells(tx(i), 234, KC, i), KP({ on: 2, now: i === 2 ? ['2@key', '3@key'] : ['2@key'], wait: L(2, '@key') + i * 90 })) + part('<rect class="hl" x="' + (tx(i) - 72) + '" y="273" width="144" height="42" rx="6"/>' + cells(tx(i), 294, VC, i), KP({ on: 2, now: i === 2 ? ['2@value', '3@value'] : ['2@value'], wait: L(2, '@value') + i * 90 })); }).join('');
    s += part(arrow('M' + (tx(5) + 40) + ',172 V184 H' + (tx(2) + 14) + ' V196', [tx(2) + 14, 211], NAVY, { a: 90 }), { on: 3, off: '4@needs', cls: 'draw keep', wait: '@use' });
    s += part(label(0, 376, 'KV cache', null, { left: 186 }), { on: 5, now: ['5@store', '6@cache'], wait: '@store' }) + t.line(334, 384, 'K: key, V: value', { on: 5, now: [], wait: '@for' }) + t.line(560, 384, 'Kept in the memory of the GPU', { on: 4, wait: '@memory' });
    // one request, one part of the cache
    var P = [['Request of Leo', 380, 'A'], ['Another request', 330, 'B'], ['Another request', 298, 'C']], x = 172;
    s += P.map(function (q, i) { var r = t.seg(x, 484, q[1] - 4, 74, t.C[q[2]], q[0], { on: 7, now: i ? ['7@each'] : ['7@one'], wait: i ? L(7, '@each') + i * 300 : '@one' }); x += q[1]; return r; }).join('');
    s += part('<path d="M172,336 V480 M1180,336 L548,480" fill="none" stroke="#A9B5CD" stroke-width="1.8" stroke-dasharray="6 6"/>', KP({ on: 7, wait: '@one' })) + t.line(172, 602, 'The KV cache of three requests', { on: 7, wait: '@part' });
    return { s: s };
  };

  // step 3: 80 GB in scale; the cache is large below: twelve equal parts
  S[3] = function () {
    var X = 90, z = 13.5, y = 136, h = 58, X2 = 90, W2 = 1080, rw = 2.684 / 32.5 * W2, y2 = 356, h2 = 150, s = '', i, u = 1500 / 8192 * h2;
    s += t.line(X, 124, 'Memory of the GPU: 80 GB', { on: 1, wait: 0 }, bold);
    s += t.seg(X, y, 42.5 * z, h, MODEL, 'Model: 42.5 GB', { on: 1, now: ['1@model'], wait: 0 }) + t.seg(X + 42.5 * z, y, 5 * z, h, SOFT, '5', { on: 2, now: ['2@software'], wait: '@software' }) + part(text(X + 45 * z, 124, 'Server software: 5 GB', { a: 'middle' }), KP({ on: 2, wait: '@software' }));
    s += t.seg(X + 47.5 * z, y, 32.5 * z, h, '#fff', 'KV cache: 32.5 GB', { on: 2, now: ['2@cache'], wait: '@thirty' }, 0, 1);
    s += part('<rect class="hl" x="' + (X - 6) + '" y="238" width="268" height="46" rx="8"/><g transform="translate(' + (X + 72) + ' 261) scale(.98)">' + cells(-6, -10, KC, 2).replace(/height="30"/g, 'height="18"') + cells(-6, 14, VC, 2).replace(/height="30"/g, 'height="18"') + '</g>' + text(X + 150, 269, '0.33 MB', B), KP({ on: 1, now: ['1@third'], wait: '@third' })) + t.line(X, 228, 'One token', { on: 1, wait: '@token' });
    s += part('<path d="M' + (X + 47.5 * z) + ',' + (y + h + 6) + ' L' + X2 + ',' + (y2 - 10) + ' M' + (X + 80 * z) + ',' + (y + h + 6) + ' L' + (X2 + W2) + ',' + (y2 - 10) + '" fill="none" stroke="#A9B5CD" stroke-width="1.8" stroke-dasharray="6 6"/>', KP({ on: 4, wait: '@reserves' }));
    s += part('<rect x="' + X2 + '" y="' + y2 + '" width="' + W2 + '" height="' + h2 + '" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.4"/>', KP({ on: 4, wait: '@reserves' }));
    for (i = 0; i < 12; i++) {
      s += part('<rect class="hl" x="' + (X2 + i * rw + 1) + '" y="' + (y2 + 1) + '" width="' + (rw - 2) + '" height="' + (h2 - 2) + '"/><rect x="' + (X2 + i * rw + 2) + '" y="' + (y2 + 2) + '" width="' + (rw - 4) + '" height="' + (h2 - 4) + '" rx="4" fill="' + PALE + '" fill-opacity=".55" stroke="#8793AC" stroke-width="1.6" stroke-dasharray="6 5"/>' + text(X2 + (i + .5) * rw, y2 + 32, String(i + 1), { a: 'middle' }), KP({ on: i ? 5 : 4, now: i ? [] : ['4@maximum'], wait: i ? L(5, '@twelve') + i * 90 : '@maximum' }));
      s += part('<rect x="' + (X2 + i * rw + 4) + '" y="' + (y2 + h2 - 4 - u) + '" width="' + (rw - 8) + '" height="' + u + '" rx="3" fill="#8DA3C4"/>', KP({ on: 6, wait: L(6, '@fifteen') + i * 60 }));
    }
    s += t.line(X2, 544, 'One part: space for 8,192 tokens', { on: 4, now: [], wait: '@thousand' }) + part('<rect x="' + X2 + '" y="566" width="24" height="24" rx="4" fill="#8DA3C4"/>' + text(X2 + 36, 586, 'Used: 1,500 tokens'), KP({ on: 6, wait: '@fifteen' })) + part(label(0, 626, 'Most of it stays empty', null, { left: X2 }), { on: 6, now: ['6@empty'], wait: '@most' });
    s += leo(1120, 622, 1.16, { on: 5, now: ['5@leo'], wait: '@leo' }, { pose: 'phone' }) + part(label(968, 612, 'Leo: number 13'), { on: 5, now: ['5@leo'], wait: '@number' });
    return { s: s };
  };

  // step 4: no space in the office; the archive says that it is full
  S[4] = function () {
    var O = { x: 296, y: 358, f: 1.42 }, A = { x: 944, y: 402, f: 1.42 }, s = '', p = t.at(O, 0, 0), c = t.at(A, -66, -8), d = t.at(A, -10, -34), r = t.at(A, 66, 37, 8);
    s += part(draw('HotelOffice', O.x, O.y, O.f, {}), KP({ on: 1, wait: 0 })) + part(label(296, 552, 'Bills of many years', t.at(O, 66, -18, 6)), { on: 2, now: ['2@bills'], wait: '@years' });
    s += part(draw('ArchiveRoom', A.x, A.y, A.f, { left: ['brick', 0, 0, 0, 'sage', 'sage', 0, 0, 'plum', 0, 0, 0], right: ['teal', 0, 0, 0, 'sand', 0, 0, 0, 'grey', 0, 0, 0] }), KP({ on: 3, wait: '@company' })) + part(label(652, 128, 'Archive for many firms', t.at(A, -106, -44, 92)), { on: 3, now: ['3@firms'], wait: '@papers' });
    s += t.fig(A, -66, -8, { on: 3, now: ['4@company'], wait: '@company' }, t.CLERK) + part(label(784, 604, 'Sorry, the archive is full', [c[0], c[1] + 8]), { on: 4, now: ['4@sorry'], wait: '@sorry' });
    s += part(label(1062, 552, 'Most places are empty', [r[0], r[1]]), { on: 5, now: ['5@empty'], wait: '@most' });
    s += part('<g id="leo4">' + k.halo(p[0], p[1], 34, 16) + draw('Figure', p[0], p[1], 1.42, Object.assign({ pose: 'stand' }, k.CAST.Leo)) + '</g>', KP({ on: 1, now: ['1@leo', '3@he', '5@leo'], wait: 0 }));
    var stay = [d[0] - p[0], d[1] - p[1]];
    return { s: s, go: { 1: function (mv) { k.fly('leo4', false, [[0, [0, 0], 1]]); }, 2: function () { k.fly('leo4', false, [[0, [0, 0], 1]]); }, 3: function (mv) { var a = L(3, '@asks'), b = L(3, '@company'); k.fly('leo4', mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 350, [0, 0], 0], [b + 500, stay, 0], [b + 900, stay, 1]]); }, 4: function () { k.fly('leo4', false, [[0, stay, 1]]); }, 5: function () { k.fly('leo4', false, [[0, stay, 1]]); } } };
  };

  // step 5: a full shelf for each client
  var NAMES = ['Bakery', 'Dentist', 'Garage', 'Law office', 'Flower shop', 'Clinic'];
  S[5] = function () {
    var s = part(t.racks(), KP({ on: 1, wait: 0 })), i;
    [3, 4, 7, 8, 11, 12, 15, 16, 19, 20, 23, 24, 2, 10, 14, 18, 22].forEach(function (n) { if (n === 7 || n === 8) { var p = t.place(n); s += part('<rect x="' + (p.x - 30) + '" y="' + (p.y - 54) + '" width="60" height="52" rx="4" fill="none" stroke="#7F9A7C" stroke-width="1.8" stroke-dasharray="6 5"/>', KP({ on: 3, wait: '@places' })); } });
    s += t.OLD.map(function (q) { return t.boxAt(q[0], q[1], { on: 1, now: q[0] === 5 || q[0] === 6 ? ['3@two'] : [], wait: 0 }); }).join('');
    s += NAMES.map(function (q, i) { return t.edge(i, q, { on: 2, now: ['2@shelf', '4@' + (i ? 'six' : 'six')].concat(i === 1 ? ['3@client'] : []), wait: L(2, '@gets') + i * 200 }); }).join('');
    s += t.pic('Figure', 890, 330, 1.5, { on: 1, now: ['1@woman'], wait: '@woman' }, t.CLERK, 40) + part(label(890, 376, 'Archive'), { on: 1, now: ['1@archive'], wait: '@archive' });
    s += part(label(1072, 180, 'One client:'), { on: 2, now: ['2@client'], wait: '@each' }) + part(label(1072, 234, 'one full shelf'), { on: 2, now: ['2@shelf'], wait: '@full' });
    s += t.line(1072, 300, '6 clients', { on: 4, now: ['4@clients'], wait: '@six' }, bold, 'middle') + t.line(1072, 336, '7 of 24 places used', { on: 5, now: [], wait: '@most' }, '', 'middle');
    s += leo(1110, 576, 1.5, { on: 5, now: ['5@leo'], wait: '@leo' }, { pose: 'stand' }) + t.pic('ArchiveBox', 1010, 574, 1.7, { on: 5, now: ['5@leo'], wait: '@leo' }, { c: 'navy' }, 34) + part(label(1070, 620, 'No place'), { on: 5, now: ['5@place'], wait: '@no' });
    return { s: s };
  };

  // step 6: any free place
  S[6] = function () {
    var s = part(t.racks(), KP({ on: 1, wait: 0 })), n, G = {}, src = [905, 592];
    for (n = 1; n <= 24; n++) { var p = t.place(n); s += part('<rect class="hl" x="' + (p.x - 24) + '" y="' + (p.y + 3) + '" width="48" height="32" rx="6"/>' + text(p.x, p.y + 27, String(n), { a: 'middle' }), KP({ on: 1, now: t.LEO.indexOf(n) >= 0 ? ['5@place'] : [], wait: L(1, '@rule') + n * 14 })); }
    s += t.OLD.map(function (q) { return t.boxAt(q[0], q[1], { on: 1, wait: 0 }); }).join('');
    // boxes of nine more clients
    [[2, 'teal'], [7, 'brick'], [11, 'sand'], [14, 'grey'], [15, 'plum'], [18, 'sage'], [20, 'teal'], [23, 'brick'], [3, 'sand']].forEach(function (q, i) { s += t.boxAt(q[0], q[1], { on: 6, now: ['6@clients'], wait: L(6, '@many') + i * 130 }); });
    s += t.LEO.map(function (n, i) { return t.boxAt(n, 'navy', { on: i + 2 > 3 ? 4 : i + 2, now: [['2@free', '3@next', '4@three'][i], '4@shelves'], wait: 0 }, 'bx' + i); }).join('');
    s += t.paper(836, 112, 344, 236, "List of Leo's boxes", NAVY, { on: 5, now: ['5@list'], wait: '@list' }) + t.LEO.map(function (n, i) { return t.row(836, 210 + i * 50, 344, 'Box ' + (i + 1), 'place ' + n, { on: 5, now: ['5@order', '5@place'], wait: L(5, '@keeps') + i * 250 }); }).join('');
    s += leo(1110, 582, 1.5, { on: 1, now: ['4@leo'], wait: 0 }, { pose: 'stand' }) + part(label(1110, 624, 'Leo'), { on: 1, wait: 0 });
    s += t.line(836, 404, 'Before: 6 clients', { on: 6, wait: '@same' }) + part(label(0, 446, 'Now: 16 clients', null, { left: 836 }), { on: 6, now: ['6@fit'], wait: '@more' });
    var mv1 = function (i, b, w) { return function (mv) { var p = t.place(t.LEO[i]), d = [src[0] - p.x, src[1] - p.y], a = L(b, w); k.fly('bx' + i, mv, [[0, d, 0], [Math.max(10, a - 500), d, 0], [Math.max(20, a - 100), d, 1], [a + 900, [0, 0], 1, 'cubic-bezier(.3,.7,.3,1)']]); t.LEO.forEach(function (q, j) { if (j < i) k.fly('bx' + j, false, [[0, [0, 0], 1]]); }); }; };
    G[2] = mv1(0, 2, '@goes'); G[3] = mv1(1, 3, '@next'); G[4] = mv1(2, 4, '@three'); G[5] = G[6] = function () { [0, 1, 2].forEach(function (j) { k.fly('bx' + j, false, [[0, [0, 0], 1]]); }); };
    return { s: s, go: G };
  };

  // step 7: each part of the archive has its place in the server
  S[7] = function () {
    var X = 85, W = 400, X2 = 630, W2 = 550, y0 = 208, g = 72, s = t.card2(X, 106, W, 500, { on: 1, wait: 300 }) + t.card2(X2, 106, W2, 500, { on: 1, wait: '@server' }) + t.line(X + 118, 146, 'Archive', { on: 1, wait: 300 }, bold) + t.line(X2 + 108, 146, 'Server for a model', { on: 1, wait: '@server' }, bold);
    var shelf = function (x, y) { return '<rect x="' + (x - 40) + '" y="' + (y + 16) + '" width="80" height="6" fill="#DCE2EC" stroke="#8D9AB5" stroke-width="1.2"/>' + PRO.boxFront(x - 26, y + 16, 24, 'sage') + [-6, 14, 34].map(function (d) { return '<rect x="' + (x + d - 9) + '" y="' + (y - 5) + '" width="18" height="20" rx="2" fill="none" stroke="#7F9A7C" stroke-width="1.4" stroke-dasharray="4 3"/>'; }).join(''); };
    var sheet = function (x, y) { return '<rect x="' + (x - 15) + '" y="' + (y - 21) + '" width="30" height="42" rx="2.5" fill="#fff" stroke="#8793AC" stroke-width="1.4"/><path d="M' + (x - 9) + ',' + (y - 10) + ' h18 m-18,8 h18 m-18,8 h11" stroke="#A9B5CD" stroke-width="2.6" stroke-linecap="round"/>'; };
    var rack = function (x, y) { return [-14, 4, 22].map(function (d, j) { return '<rect x="' + (x - 34) + '" y="' + (y + d) + '" width="68" height="5" fill="#DCE2EC" stroke="#8D9AB5" stroke-width="1"/>' + PRO.boxFront(x - 20 + j * 14, y + d, 13, ['brick', 'sage', 'teal'][j]); }).join('') + '<path d="M' + (x - 34) + ',' + (y - 28) + ' v56 M' + (x + 34) + ',' + (y - 28) + ' v56" stroke="#8D9AB5" stroke-width="3"/>'; };
    var list = function (x, y, a) { return sheet(x, y).replace(/<path.*$/, '') + [-10, 0, 10].map(function (d) { return '<rect x="' + (x - 10) + '" y="' + (y + d - 3) + '" width="6" height="6" fill="' + (a || NAVY) + '"/><path d="M' + x + ',' + (y + d) + ' h9" stroke="#A9B5CD" stroke-width="2.4"/>'; }).join(''); };
    var slots = function (x, y, n, w) { var r = '', i; for (i = 0; i < 16; i++) r += '<rect x="' + (x - 2 * w + (i % 4) * w) + '" y="' + (y - 2 * w + Math.floor(i / 4) * w) + '" width="' + w + '" height="' + w + '" fill="' + (i < n ? '#8DA3C4' : '#fff') + '" stroke="#8793AC" stroke-width="1"/>'; return r; };
    var bub = function (x, y) { return '<rect x="' + (x - 28) + '" y="' + (y - 17) + '" width="56" height="34" rx="9" fill="#E6ECF6" stroke="#A9B5CD" stroke-width="1.2"/><path d="M' + (x - 16) + ',' + (y - 4) + ' h32 m-32,9 h20" stroke="#8DA3C4" stroke-width="3" stroke-linecap="round"/>'; };
    var x1 = X + 60, x2 = X2 + 54, Y = function (i) { return y0 + i * g; };
    var R = [['Archive room', 'Memory for the KV cache', '', 2, '@room', '@memory', rack(x1, Y(0)), '<rect x="' + (x2 - 34) + '" y="' + (Y(0) - 16) + '" width="68" height="32" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.6"/><rect x="' + (x2 - 34) + '" y="' + (Y(0) - 16) + '" width="40" height="32" rx="4" fill="#8DA3C4"/>'],
      ['Client', 'Request', '', 3, '@client', '@request', '<g transform="translate(' + x1 + ' ' + (Y(1) + 26) + ') scale(.52)">' + draw('Figure', 0, 0, 1, k.CAST.Leo) + '</g>', bub(x2, Y(1))],
      ['Paper', 'Token', 'with its key and value', 3, '@paper', '@token', sheet(x1, Y(2)), '<g transform="translate(' + (x2 + 3) + ' ' + Y(2) + ') scale(.5)">' + cells(-6, -18, KC, 2) + cells(-6, 18, VC, 2) + '</g>'],
      ['Full shelf', 'Reserved maximum', '', 4, '@shelf', '@maximum', shelf(x1, Y(3)), '<rect x="' + (x2 - 34) + '" y="' + (Y(3) - 18) + '" width="68" height="36" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.6" stroke-dasharray="6 5"/><rect x="' + (x2 - 32) + '" y="' + (Y(3) - 16) + '" width="13" height="32" fill="#8DA3C4"/>'],
      ['Box', 'Block', 'of 16 tokens', 5, '@box', '@block', PRO.boxFront(x1, Y(4) + 22, 44, 'navy'), slots(x2, Y(4), 16, 12)],
      ['List of the client', 'Block table', '', 6, '@list', '@table', list(x1, Y(5)), list(x2, Y(5), '#8DA3C4')]];
    R.forEach(function (q, i) {
      var y = Y(i), n = q[3];
      s += part('<rect class="hl" x="' + (X + 106) + '" y="' + (y - 24) + '" width="' + (W - 118) + '" height="48" rx="8"/>' + q[6] + text(X + 118, y + 8, q[0]), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 + 96) + '" y="' + (y - 24) + '" width="' + (W2 - 108) + '" height="48" rx="8"/>' + q[7] + text(X2 + 108, y + 8, q[1], B) + (q[2] ? text(X2 + 124 + k.tw(q[1]), y + 8, q[2]) : ''), KP({ on: n, now: [n + q[5]], wait: q[5] }));
      s += part(arrow('M' + (X + W + 12) + ',' + y + ' H' + (X2 - 28), [X2 - 14, y], NAVY), { on: n, cls: 'draw keep', wait: q[5] });
    });
    return { s: s };
  };
  k.v1.slots = function (x, y, a, b, c, w, h) { var r = '', i; for (i = a; i < b; i++) r += '<rect x="' + (x + (i % 4) * w) + '" y="' + (y + Math.floor(i / 4) * h) + '" width="' + w + '" height="' + h + '" fill="' + c + '" stroke="#8793AC" stroke-width="1"/>'; return r; };
})();
