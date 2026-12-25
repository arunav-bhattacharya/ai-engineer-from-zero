/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, t = k.h9, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED, at = t.at, G = t.G, X = 700, W = 484;

  // step 1: forty contracts. The two bars are on one scale: 8,000 tokens are 11.5 units, 320,000 are 460
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Sam', app: 'AI app', x: 236, y: 112, w: 400, h: 470, nx: 146, ny: 460 }), i, g = '';
    s += C.who({ on: 1, now: ['1@sam'] }) + C.win({ on: 1, wait: 0 }) + C.q(178, ['What changed in our', '40 contracts with', 'suppliers?'], { on: 2, wait: '@what' });
    s += part(text(X, 134, '40 contracts with suppliers', B), KP({ on: 1, wait: '@forty' }));
    for (i = 0; i < 40; i++) s += part(k.page(X + 16 + (i % 10) * 47, 178 + Math.floor(i / 10) * 50, .76), KP({ on: 1, wait: L(1, '@forty', 0) + i * 35 }));
    s += part('<rect class="hl" x="' + (X - 5) + '" y="152" width="42" height="52" rx="8"/>' + k.page(X + 16, 178, .76, '#6E86AB'), KP({ on: 3, now: ['3@contract'], wait: '@each' }));
    s += part(t.len(X, 392, 11.5, '', NAVY, 34) + text(X + 28, 400, 'One contract: 8,000 tokens'), KP({ on: 3, now: ['3@tokens'], wait: '@eight' }));
    s += part(t.len(X, 446, 460, 'All: 320,000 tokens', '#C9D3E6', 40), KP({ on: 4, wait: '@three' }));
    s += t.model(X + 58, 556, .62, 'm1', { on: 5, now: ['5@models'], wait: '@models' }, 0) + part(label(0, 532, 'Too much text for one call', null, { left: X + 140 }), { on: 5, now: ['5@much'], wait: '@much' });
    s += part('<rect class="hl" x="246" y="306" width="104" height="58" rx="16"/><rect x="252" y="312" width="92" height="46" rx="14" fill="#F0EDE6"/>' + k.dots(298, 335), KP({ on: 5, wait: '@call' })) + part(label(0, 586, 'Which work can it split?', null, { left: X + 140 }), { on: 6, now: ['6@which'], wait: '@which' });
    s += t.note(X, 636, 'Example numbers', { on: 3, wait: '@thousand' });
    return { s: s };
  };

  // step 2: two bedrooms at the same time
  S[2] = function () {
    var a = { x: 240, y: 300, f: 1.15 }, b = { x: 546, y: 300, f: 1.15 }, c = { x: 956, y: 316, f: 1.2 }, m = [396, 566], s = '', X2 = 740, D = 210, y = 0, R = [[a, t.P1, 0], [b, t.P2, t.PAINT2]];
    s += R.map(function (r, i) { var g = r[0], w = r[1], n = i ? ['4@one', '6@bedrooms'] : ['3@bedroom', '6@bedrooms'];
      return t.room(g, { on: 1, now: ['1@bedrooms'], wait: i ? 300 : 0 }) + t.paint(g, w, .22, { on: 4, wait: L(4, '@bedroom', 0) + 500 }) + t.paint(g, w, .6, { on: 5, wait: '@work' }) + t.paint(g, w, 1, { on: 6, wait: 0 }) + t.bed(g, {}, { on: 1, off: 6, wait: i ? 400 : 100 }) + t.bed(g, i ? { c: '#C9A6A0', d: '#A9837D' } : { c: '#C3CCDD', d: '#97A5BF' }, { on: 6, wait: 100 }) + t.can(g, w, { on: 4, off: 6, wait: '@painters' })
        + t.painter(g, w, .22, { on: 4, off: 5, now: ['4@painters'], wait: L(4, '@painters', 0) + i * 300 }, r[2] || {}) + t.painter(g, w, .6, { on: 5, off: 6, now: ['5@work'], wait: 0 }, r[2] || {}); }).join('');
    s += part(label(0, 412, 'Bedroom 1', null, { left: 96 }), { on: 1, now: ['1@bedrooms'], wait: '@bedrooms' }) + part(label(0, 412, 'Bedroom 2', null, { right: 690 }), { on: 1, now: ['1@bedrooms'], wait: '@bedrooms' });
    s += t.bath({ on: 1, off: 3, wait: '@bathroom' }, c) + t.tub({ on: 1, off: 3, wait: '@bathroom' }, c) + part(label(0, 412, 'Bathroom', null, { left: 790 }), { on: 1, off: 3, now: ['1@bathroom'], wait: '@bathroom' });
    s += part(k.halo(236, 566, 32, 15) + draw('Figure', 236, 566, 1.28, k.CAST.Sam) + label(236, 606, 'Sam'), { on: 1, now: ['1@sam'], wait: 0 }) + part(k.halo(m[0], m[1], 32, 15) + draw('Crew', m[0], m[1], 1.28, { job: 'lead', pose: 'carry', tool: 'plan' }) + label(m[0], 606, 'Site manager'), { on: 2, now: ['2@manager', '4@manager'], wait: '@manager' });
    s += part(arrow('M382,452 L326,396', [317, 387], NAVY, { a: -135 }), KP({ on: 4, cls: 'draw keep', wait: '@sends' })) + part(arrow('M412,452 L470,396', [479, 387], NAVY, { a: -45 }), KP({ on: 4, cls: 'draw keep', wait: '@sends' }));
    s += part(text(X2, 140, 'One painter', B) + t.small(X2 + 4, 176, 'Day 1') + t.small(X2 + D + 4, 176, 'Day 2'), KP({ on: 3, wait: '@painter' })) + t.cell(X2, 212, D - 8, 'Bedroom 1', { on: 3, now: ['3@day'], wait: '@day' }, 's') + t.cell(X2 + D, 212, D - 8, 'Bedroom 2', { on: 3, now: ['3@day'], wait: L(3, '@day', 0) + 400 }, 'b');
    s += part(text(X2, 312, 'Two painters', B) + t.small(X2 + 4, 348, 'Day 1'), KP({ on: 4, wait: '@painters' })) + t.cell(X2, 384, D - 8, 'Bedroom 1', { on: 5, now: ['5@same'], wait: '@same' }, 's') + t.cell(X2, 446, D - 8, 'Bedroom 2', { on: 5, now: ['5@same'], wait: '@same' }, 'b');
    s += part(label(0, 524, 'No room needs the other', null, { left: X2 }), { on: 5, now: ['5@needs'], wait: '@needs' }) + part(label(0, 582, 'Ready after one day', null, { left: X2 }), { on: 6, now: ['6@one', '6@ready'], wait: '@one' });
    return { s: s };
  };

  // step 3: the bathroom, three crews one after the other
  S[3] = function () {
    var s = '', D = 164, x = function (i) { return X + i * D; }, y = [216, 306, 396], J = [['Plumber', 'o', 2, '@plumber'], ['Tiler', 't', 3, '@tiler'], ['Cabinet', '', 4, '@cabinet']];
    s += t.bath({ on: 1, wait: 0 }) + t.pipe(80, { on: 2, now: ['2@pipe'], wait: '@water' }) + t.tiles(80, { on: 3, now: ['3@tiles'], wait: '@covers' }) + t.tub({ on: 1, wait: 0 });
    s += t.cabinet({ cm: 80, pipe: 1 }, { on: 4, now: ['4@cabinet'], wait: '@cabinet' });
    s += t.crew(G, -62, -6, { job: 'pipe', pose: 'hold', tool: 'wrench' }, { on: 2, off: 3, now: ['2@plumber'], wait: '@plumber' }) + t.crew(G, 28, -6, { job: 'tile', pose: 'carry', tool: 'tile', flip: 1 }, { on: 3, off: 4, now: ['3@tiler'], wait: '@tiler' }) + t.crew(G, 44, -22, { job: 'fit', pose: 'stand', flip: 1 }, { on: 4, wait: 0 });
    s += part([0, 1, 2].map(function (i) { return t.small(x(i) + 4, 164, 'Day ' + (i + 1)) + (i ? '<path d="M' + (x(i) - 5) + ',146 V430" stroke="#E1DED7" stroke-width="1.4"/>' : ''); }).join('') + text(X, 128, 'Bathroom', B), KP({ on: 1, wait: '@needs' }));
    s += J.map(function (j, i) { return t.cell(x(i), y[i], D - 10, j[0], { on: j[2], now: ['5@crews'], wait: L(j[2], j[3], 0) + 200 }, j[1]) + (i ? part(arrow('M' + (x(i) - 34) + ',' + (y[i - 1] + 25) + ' V' + y[i] + ' H' + (x(i) - 14), [x(i) - 2, y[i]], NAVY), KP({ on: 5, cls: 'draw keep', wait: L(5, '@needs', 0) + i * 400 })) : ''); }).join('');
    s += part(label(0, 484, 'Each crew needs the work before it', null, { left: X }), { on: 5, now: ['5@needs'], wait: '@needs' }) + part(label(0, 544, 'Three days', null, { left: X }), { on: 6, now: ['6@three'], wait: '@three' });
    return { s: s };
  };

  // the four distances from the corner as bars on one scale: 2.4 units for each centimeter
  var K = 2.4, BX = X + 226, dist = function (y, n, cm, o, c) { return part('<rect class="hl" x="' + (X - 8) + '" y="' + (y - 28) + '" width="' + (W + 8) + '" height="56" rx="10"/>' + text(X + 4, y + 8.4, n) + t.len(BX, y, cm * K, cm + ' cm', c || '#C9D3E6'), KP(o)); };

  // step 4: one wrong pipe
  S[4] = function () {
    var s = '', p = at(G, t.U(80), t.V, t.Z), h = at(G, t.U(80), t.V - 41, t.Z);
    s += t.bath({ on: 1, wait: 0 });
    s += part('<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="13" ry="16" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="5 4"/>', KP({ on: 2, off: 4, wait: '@eighty' }));
    s += t.pipe(100, { on: 3, now: ['3@hundred'], wait: '@puts' }) + t.tiles(100, { on: 4, now: ['6@wall'], wait: '@tiles' }) + t.tub({ on: 1, wait: 0 });
    s += t.crew(G, -62, -6, { job: 'pipe', pose: 'hold', tool: 'wrench' }, { on: 1, off: 4, now: ['1@plumber', '3@plumber'], wait: 0 }) + t.crew(G, 36, -8, { job: 'tile', pose: 'carry', tool: 'tile', flip: 1 }, { on: 4, off: 5, now: ['4@tiler'], wait: 0 }) + t.crew(G, 44, -22, { job: 'fit', pose: 'stand', flip: 1 }, { on: 5, wait: 0 });
    s += part('<path d="M' + h.join(',') + ' L' + p.join(',') + '" stroke="' + RED + '" stroke-width="2.6" stroke-dasharray="7 6"/>', KP({ on: 5, wait: '@cabinet' })) + t.cabinet({ cm: 80, away: 40 }, { on: 5, now: ['5@cabinet'], wait: '@cabinet' }) + part(k.cross(p[0], p[1]), KP({ on: 5, wait: '@not' }));
    s += part(text(X, 134, 'Distance from the corner', B), KP({ on: 2, wait: '@plan' }));
    s += dist(190, 'Plan', 80, { on: 2, now: ['2@eighty'], wait: '@eighty' }) + dist(256, 'Pipe', 100, { on: 3, now: ['3@hundred'], wait: '@hundred' }, '#E6C3B5') + dist(322, 'Hole in the tiles', 100, { on: 4, now: ['4@hundred'], wait: '@hole' }, '#E6C3B5') + dist(388, 'Hole in the cabinet', 80, { on: 5, now: ['5@eighty'], wait: '@hole' });
    s += part('<path d="M' + (BX + 80 * K) + ',152 V422" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="6 5"/>', KP({ on: 5, wait: '@not' })) + part(label(0, 470, 'The cabinet does not fit', null, { left: X }), { on: 5, now: ['5@fit'], wait: '@not' }) + part(label(0, 530, 'Wrong pipe, wrong wall', null, { left: X }), { on: 6, now: ['6@pipe'], wait: '@pipe' });
    s += t.note(X, 600, 'Example numbers', { on: 2, wait: '@eighty' });
    return { s: s };
  };

  // step 5: the site manager measures before the tiles come
  S[5] = function () {
    var s = '', f = G.f, d = -10 * f;
    s += t.bath({ on: 1, wait: 0 }) + t.pipe(100, { on: 1, now: ['5@pipe'], wait: 0 }, G, 'pp5') + part(draw('WallTape', G.x, G.y, f, { cm: 100 }), KP({ on: 3, off: '5@moves', wait: '@tape' })) + part(draw('WallTape', G.x, G.y, f, { cm: 80 }), KP({ on: 5, off: 6, wait: L(5, '@moves', 0) + 900 })) + t.tiles(80, { on: 6, now: ['6@tiles'], wait: '@tiles' }) + t.tub({ on: 1, wait: 0 });
    s += t.crew(G, 34, -8, { job: 'lead', pose: 'carry', tool: 'plan', flip: 1 }, { on: 1, off: 3, now: ['1@manager', '2@she'], wait: 0 }) + t.crew(G, 25, -2, { job: 'lead', pose: 'raise', tool: 'tape', flip: 1 }, { on: 3, now: ['3@she'], wait: 0 }) + t.crew(G, -62, -10, { job: 'pipe', pose: 'hold', tool: 'wrench' }, { on: 5, off: 6, now: ['5@plumber'], wait: 0 });
    s += t.cell(X, 140, 122, 'Plumber', { on: 1, now: ['2@plumber'], wait: '@wait' }, 'o') + part('<circle class="hl" cx="' + (X + 178) + '" cy="140" r="31"/><circle cx="' + (X + 178) + '" cy="140" r="22" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/><rect x="' + (X + 167) + '" y="131" width="22" height="18" rx="4" fill="#A06353"/><circle cx="' + (X + 178) + '" cy="140" r="4.6" fill="#F6EFE4"/>', KP({ on: 2, now: ['2@after', '2@comes'], wait: '@comes' })) + t.cell(X + 234, 140, 92, 'Tiler', { on: 1, now: ['2@tiler'], wait: L(1, '@wait', 0) + 250 }, 't') + t.cell(X + 356, 140, 122, 'Cabinet', { on: 1, now: ['1@end'], wait: L(1, '@wait', 0) + 500 }) + [[126, 146], [202, 224], [330, 346]].map(function (a) { return part(arrow('M' + (X + a[0]) + ',140 H' + (X + a[1]), [X + a[1] + 8, 140], NAVY), KP({ on: 2, wait: '@tiler' })); }).join('');
    s += dist(232, 'Plan', 80, { on: 3, now: ['4@plan'], wait: '@plan' }) + dist(298, 'Tape measure', 100, { on: 4, off: '5@moves', now: ['4@tape'], wait: '@tape' }, '#E6C3B5') + dist(298, 'Tape measure', 80, { on: 5, wait: L(5, '@moves', 0) + 900 }, '#CFE0CB') + part(k.tick(BX + 80 * K + 34, 298), KP({ on: 5, wait: L(5, '@moves', 0) + 1200 }));
    s += part('<rect class="hl" x="' + (X - 8) + '" y="386" width="' + (W + 8) + '" height="60" rx="10"/>' + text(X + 4, 424, 'Before the tiles', B) + text(BX, 424, 'one hour'), KP({ on: 5, now: ['5@hour'], wait: '@hour' })) + part('<rect class="hl" x="' + (X - 8) + '" y="450" width="' + (W + 8) + '" height="60" rx="10"/>' + text(X + 4, 488, 'Behind the tiles', B) + text(BX, 488, 'a new wall'), KP({ on: 6, now: ['6@new'], wait: '@behind' }));
    s += t.note(X, 600, 'Example numbers', { on: 3, wait: '@plan' });
    return { s: s, go: { 5: function (mv) { var w = L(5, '@moves', 0); k.fly('pp5', mv, [[0, [0, 0], 1], [w, [0, 0], 1, 'ease-in-out'], [w + 900, [d, d / 2], 1]]); }, 6: function () { k.fly('pp5', false, [[0, [d, d / 2], 1]]); } } };
  };

  // step 6: each part of the house has its part in the app
  S[6] = function () {
    var s = '', y = function (i) { return 164 + i * 102; }, fan = function (dot) { return [-34, -17, 0, 17, 34].map(function (q) { return '<path d="M-34,0 L26,' + q + '" stroke="' + NAVY + '" stroke-width="2.2"/><circle cx="31" cy="' + q + '" r="6" fill="' + dot + '"/>'; }).join('') + '<circle cx="-36" cy="0" r="9" fill="' + NAVY + '"/>'; };
    var sheet = function (c) { return '<rect x="-23" y="-30" width="46" height="60" rx="4" fill="#fff" stroke="#46536E" stroke-width="1.6"/><rect x="-23" y="-30" width="46" height="11" rx="3" fill="' + c + '"/><path d="M-14,-8 h28 M-14,3 h28 M-14,14 h18" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round"/>'; };
    var I = [draw('Crew', 0, 38, .98, { job: 'lead', pose: 'carry', tool: 'plan' }), draw('Crew', -20, 38, .98, { job: 'paint', pose: 'stand' }) + draw('Crew', 20, 38, .98, { job: 'pipe', pose: 'hold', tool: 'wrench' }), sheet(t.CLAY), fan(t.CLAY), '<rect x="-24" y="-18" width="44" height="38" rx="8" fill="#A06353" stroke="#46536E" stroke-width="1.4"/><circle cx="-2" cy="1" r="9" fill="#F6EFE4"/><path d="M20,14 H44 V22" fill="none" stroke="#A06353" stroke-width="3"/><path d="M22,14 H42" stroke="#F6EFE4" stroke-width="1.6" stroke-dasharray="2 4"/>'];
    var J = ['<g transform="scale(.42)">' + k.net('n6') + '</g>', '<g transform="scale(.42)">' + k.net('') + '</g>', sheet('#8DA3C4'), fan('#8DA3C4'), k.icon('code', 0, 0, 1.6)];
    var M = ['Site manager', 'Crew', 'Work order', 'All crews from one place', 'Tape measure'], N = ['Lead agent', 'Worker', 'Brief', 'Fan-out', 'Checker'], H = ['a model: plans, gives out the parts', 'one more agent, for one part', 'the text that the worker gets', 'many workers from one place', 'compares each result with the source'];
    var ON = [[2, '@manager', 2, '@lead'], [3, '@crew', 3, '@worker'], [4, '@work', 4, '@brief'], [5, '@manager', 6, '@fan'], [7, '@tape', 7, '@checker']];
    var h1 = { x: 236, y: 350, f: .94 }, h2 = { x: 480, y: 350, f: .94 }, lead = function (x1, y1, x2, y2) { var a = Math.atan2(y2 - y1, x2 - x1); return arrow('M' + x1 + ',' + y1 + ' L' + (x2 - 12 * Math.cos(a)).toFixed(1) + ',' + (y2 - 12 * Math.sin(a)).toFixed(1), [x2, y2], NAVY, { a: a * 180 / Math.PI }); };
    s += [h1, h2].map(function (g, i) { return t.room(g, { on: 1, off: 2, wait: i * 200 }) + t.paint(g, i ? t.P2 : t.P1, 1, { on: 1, off: 2, wait: i * 200 }) + t.bed(g, i ? { c: '#C9A6A0', d: '#A9837D' } : { c: '#C3CCDD', d: '#97A5BF' }, { on: 1, off: 2, wait: i * 200 }); }).join('') + part(arrow('M630,340 H704', [716, 340], NAVY), KP({ on: 1, off: 2, cls: 'draw keep', wait: '@app' }));
    s += part(k.win(740, 160, 444, 380, 'AI app') + k.input(756, 478, 412), KP({ on: 1, off: 2, wait: '@app' })) + part('<g transform="translate(962 268) scale(.5)">' + k.net('') + '</g>' + [834, 962, 1090].map(function (q) { return lead(962 + (q - 962) * .18, 306, q, 372) + '<g transform="translate(' + q + ' 408) scale(.36)">' + k.net('') + '</g>'; }).join(''), KP({ on: 1, off: 2, wait: '@split' }));
    s += part(text(222, 116, 'House', B), KP({ on: 2, wait: 0 })) + part(text(726, 116, 'App', B), KP({ on: 2, wait: 0 }));
    s += M.map(function (n, i) { var o = ON[i], Y = y(i), l = k.tw(n) + 28; return part('<g transform="translate(146 ' + Y + ')">' + I[i] + '</g><rect class="hl" x="208" y="' + (Y - 26) + '" width="' + l + '" height="52" rx="9"/>' + text(222, Y + 8.4, n), KP({ on: o[0], now: [o[0] + o[1]], wait: o[1] })) + part(arrow('M' + Math.max(400, 216 + l) + ',' + Y + ' H570', [582, Y], NAVY), KP({ on: o[2], cls: 'draw keep', wait: L(o[2], o[3], 450) })) + part('<g transform="translate(646 ' + Y + ')">' + J[i] + '</g><rect class="hl" x="712" y="' + (Y - 36) + '" width="468" height="74" rx="9"/>' + text(726, Y - 5, N[i], B) + text(726, Y + 27, H[i]), KP({ on: o[2], now: [o[2] + o[3]], wait: o[3] })); }).join('');
    return { s: s };
  };

  // step 7: one worker for each contract
  S[7] = function () {
    var s = '', x = [190, 410, 630, 1070], N = ['1', '2', '3', '40'], LX = 640, LY = 176, go = {};
    s += part(k.halo(130, 246, 30, 14) + draw('Figure', 130, 246, 1.16, Object.assign({ pose: 'phone' }, k.CAST.Sam)), { on: 1, now: ['1@sam'], wait: 0 }) + part(k.msg(180, 138, ['What changed in our', '40 contracts?'], { fill: '#DCE5F4' }).s, KP({ on: 1, wait: '@question' })) + part(arrow('M456,176 H544', [556, 176], NAVY), KP({ on: 1, cls: 'draw keep', wait: '@question' }));
    s += part('<g transform="translate(' + LX + ' ' + LY + ') scale(.74)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('n7') + '</g>', { on: 1, now: ['2@lead', '6@lead'], wait: '@app' }) + part(label(0, 128, 'Lead agent', null, { left: 712 }), { on: 2, now: ['2@lead', '6@lead'], wait: '@lead' });
    s += x.map(function (q, i) { var x1 = LX + (q - LX) * .1, x2 = q + (LX - q) * .03, a = Math.atan2(80, x2 - x1); return part(arrow('M' + x1.toFixed(1) + ',236 L' + (x2 - 12 * Math.cos(a)).toFixed(1) + ',' + (316 - 12 * Math.sin(a)).toFixed(1), [x2, 316], NAVY, { a: a * 180 / Math.PI }), KP({ on: 2, cls: 'draw keep', wait: L(2, '@gives', 0) + i * 160 })) + t.cell(q - 74, 344, 148, 'Contract ' + N[i], { on: 2, now: ['3@contract'], wait: L(2, '@contract', 0) + i * 160 }) + t.model(q, 424, .42, '', { on: 2, now: ['2@worker', '3@worker', '4@worker'], wait: L(2, '@worker', 0) + i * 160 }, 0); }).join('');
    s += part([344, 424].map(function (yy) { return k.dots(850, yy); }).join(''), KP({ on: 2, wait: '@worker' })) + part(text(300, 432, 'Workers', { a: 'middle', s: t.bold }), KP({ on: 2, wait: '@worker' }));
    s += part(label(0, 190, '8,000 tokens each', null, { left: 860 }), { on: 3, off: 4, now: ['3@short'], wait: '@short' }) + part(label(0, 190, 'All start at the same time', null, { left: 860 }), { on: 4, off: 6, now: ['4@same'], wait: '@same' });
    s += part('<rect class="hl" x="90" y="502" width="1100" height="102" rx="15"/><rect x="96" y="508" width="1088" height="90" rx="11" fill="none" stroke="#8793AC" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(700, 562, 'Checker', B), KP({ on: 5, now: ['5@checker'], wait: '@checker' }));
    s += x.map(function (q, i) { return part(arrow('M' + q + ',460 V508', [q, 519], '#8793AC', { a: 90 }), KP({ on: 5, wait: L(5, '@note', 0) + i * 120 })) + part(k.page(q, 554, .9), KP({ on: 5, wait: L(5, '@note', 0) + i * 120 })) + part(k.tick(q + 42, 554), KP({ on: 5, wait: L(5, '@contract', 0) + i * 120 })) + part('<g id="nt7' + i + '">' + k.page(0, 0, .6, '#5C8A67') + '</g>', KP({ on: 6, wait: 0 })); }).join('') + part(k.dots(850, 554), KP({ on: 5, wait: '@note' }));
    s += part(arrow('M716,190 H852', [864, 190], GREEN), KP({ on: 6, cls: 'draw keep', wait: '@writes' })) + part('<rect class="hl" x="874" y="126" width="316" height="108" rx="15"/><rect x="880" y="132" width="304" height="96" rx="14" fill="#EAF1E8"/>' + text(900, 168, 'One answer for Sam', B) + '<path d="M902,190 H1150 M902,208 H1090" stroke="#A9C3AC" stroke-width="6" stroke-linecap="round"/>', KP({ on: 6, now: ['6@answer'], wait: '@writes' }));
    go[2] = function (mv) { k.pulse('n7', mv, [L(2, '@lead', 0)]); };
    go[6] = function (mv) { var w = L(6, '@reads', 0); x.forEach(function (q, i) { k.fly('nt7' + i, mv, [[0, [q, 554], 0], [w + i * 120, [q, 554], 0], [w + 60 + i * 120, [q, 554], 1, 'ease-in-out'], [w + 1000 + i * 120, [LX, 200], 1], [w + 1200 + i * 120, [LX, 200], 0]]); }); k.pulse('n7', mv, [w + 1100]); };
    return { s: s, go: go };
  };
})();
