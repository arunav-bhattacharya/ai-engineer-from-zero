/* Steps 2 to 5: the size of the index in Postgres, the flats (one time), the same for an index, and the recall. */
(function () {
  var k = KIT, S = k.S, t = k.h, w = k.work, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, SAM = k.CAST.Sam, L = k.L, SAND = '#5E9698', TEAL = '#5E9698';
  var R = t.R = { x: 340, y: 400, f: 1.62, n: 'Study', U: 92, V: 60, o: { tone: 'sage' } }, TONE = ['brick', 'teal', 'blue', 'olive', 'plum', 'sage'];
  // two lines: a name and what it means
  t.duo = function (x, y, W, a, b, o, c, o2) { [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > W) throw new Error('card too narrow: ' + q); }); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] }))); };
  t.photo = function (x, y, W, i, o, ring) { var h = W * .8; return part('<rect class="hl" x="' + (x - 4) + '" y="' + (y - 4) + '" width="' + (W + 8) + '" height="' + (h + 8) + '" rx="8"/><rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + h + '" rx="5" fill="#E4ECF5"/><path d="M' + (x + .6) + ',' + (y + h * .72) + ' h' + (W - 1.2) + ' v' + h * .26 + ' h' + (1.2 - W) + ' Z" fill="#D7E2D2"/>' + draw('HomeHouse', x + W / 2, y + h * .78, W / 190, { flats: i % 2, tone: TONE[i % 6] }), KP(o)) + (ring ? part('<rect x="' + (x - 3) + '" y="' + (y - 3) + '" width="' + (W + 6) + '" height="' + (h + 6) + '" rx="8" fill="none" stroke="#4680DB" stroke-width="4"/>', KP(ring)) : ''); };

  // step 2: from a question to the size of the index
  S[2] = function () {
    var s = '', X = 548, TY = 408, P = [['I see two payments', '0.03  -0.09   0.11 ...'], ['for the same bill.', '0.07   0.02  -0.05 ...'], ['Please send one back.', '-0.04  0.10   0.01 ...']]; k.dir = 'bot';
    s += w.phone(96, 106, 236, { on: 0, now: ['1@bot'] }, { name: 'Help bot', h: 292 }) + w.chat(96, 106, 236, [{ me: 1, t: 'Why did I pay two times?', o: { on: 1, wait: '@questions' } }]) + w.who('Sam', 432, 296, 1.7, { on: 0, now: ['1@sam', '4@sam'] });
    s += w.win(X, 108, 300, 238, 'Old ticket', 'chat', { on: 2, now: ['2@tickets'], wait: '@tickets' });
    P.forEach(function (p, i) { var y = 196 + i * 52; s += part('<rect x="' + (X + 14) + '" y="' + (y - 24) + '" width="272" height="42" rx="8" fill="#E6ECF6"/>', KP({ on: 3, wait: L(3, '@cut', i * 120) })) + t.txt(X + 26, y + 6, p[0], { on: 2, wait: '@tickets' }) + t.ar('M' + (X + 304) + ',' + (y - 3) + ' H' + (X + 330), [X + 342, y - 3], { on: 3, wait: L(3, '@vector', i * 150) }) + w.chip(X + 350, y - 4, 286, p[1], { on: 3, now: ['3@numbers'], wait: L(3, '@vector', i * 150) }); });
    s += t.note(X + 350, 336, 'Example numbers', { on: 3, wait: '@vector' });
    s += w.term(96, TY, 690, 226, 'Terminal: the test database', { on: 4, now: ['4@postgres'], wait: '@loads' }) + w.typ('ty2', 108, TY + 62, 666, '$ psql help -tc "select count(*) from tickets;"', { on: 4, wait: '@loads' }, L(4, '@loads', 60), 42) + [[' 20000', 4, L(4, '@test', 0)], ['$ psql help -tc "select pg_size_pretty( \\', 4, '@asks'], ['    pg_relation_size(\'tickets_idx\'))"', 4, '@size'], [' 78 MB', 5, '@seventy']].map(function (l, i) { return w.cmd(108, TY + 94 + i * 32, 666, l[0], { on: l[1], now: i === 3 ? ['5@seventy'] : [], wait: l[2] }); }).join('');
    s += t.sheet(804, TY, 380, 180, { on: 5, wait: '@index' }) + [['20,000 pieces', '78 MB', 5, '@seventy'], ['10,000,000 pieces', '39 GB', 6, '@five'], ['Memory of the server', '16 GB', 6, '@needs']].map(function (r, i) { return t.row(804, TY + 48 + i * 52, 380, r[0], r[1], { on: r[2], now: i ? [r[2] + (i === 1 ? '@thirty' : '@gigabytes')] : [], wait: r[3] }, i === 1 ? t.BADT : {}); }).join('');
    return k.typed({ s: s, dy: 6 }, 6);
  };

  // steps 3 and 4: the flats, one time
  var home = function (n) { return t.room(R, { on: 0 }) + t.thing(R, 'LapDesk', 10, -4, 0, { on: 0, now: n }, { who: SAM }, 42) + t.tag('Sam', 340, 604, { on: 0, now: n }); };
  S[3] = function () {
    var s = home(['1@sam']), X = 690, i;
    s += t.tag('He looks for a flat', 800, 190, { on: 1, off: 2, now: ['1@flat'], wait: '@looked' });
    s += w.win(X, 108, 494, 214, 'Full page of one flat', 'web', { on: 2, now: ['2@page'], wait: '@website' }) + t.photo(X + 24, 184, 150, 7, { on: 2, wait: '@full' }) + t.row(X + 180, 214, 304, 'Size', '62 m²', { on: 2, wait: '@sizes' }) + t.row(X + 180, 258, 304, 'Price', '900 a month', { on: 2, wait: '@prices' }) + t.row(X + 180, 302, 304, 'Plan', '3 rooms', { on: 2, wait: '@plans' });
    s += t.tag('400 full pages: too many', X + 247, 354, { on: 3, now: ['3@four'], wait: '@four' });
    s += w.win(X, 386, 494, 222, 'The list: 400 flats', 'web', { on: 4, now: ['4@list'], wait: '@list' }); for (i = 0; i < 12; i++) s += t.photo(X + 22 + (i % 6) * 77, 452 + Math.floor(i / 6) * 74, 66, i, { on: 4, now: [], wait: L(4, '@photo', i * 70) });
    return { s: s, dy: 4 };
  };
  S[4] = function () {
    var s = '', X = 96, i, PICK = [1, 3, 4, 8, 9, 14, 16, 17, 21, 22], page = function (x, y, z, c) { return k.page(x, y, z, c); };
    s += t.sheet(X, 112, 470, 368, { on: 0, now: ['1@photo'] }) + t.txt(X + 24, 150, '400 small photos', { on: 0 }, B);
    for (i = 0; i < 24; i++) s += t.photo(X + 24 + (i % 6) * 72, 170 + Math.floor(i / 6) * 74, 62, i, { on: 0 }, PICK.indexOf(i) >= 0 ? { on: 2, wait: L(2, '@picked', PICK.indexOf(i) * 70) } : 0);
    s += t.ar('M580,296 H622', [634, 296], { on: 2, wait: '@opened' }) + t.sheet(650, 112, 260, 368, { on: 2, now: ['2@thirty', '2@full'], wait: '@thirty' }) + t.txt(674, 150, '30 full pages', { on: 2, wait: '@thirty' }, B);
    for (i = 0; i < 30; i++) s += part(page(690 + (i % 6) * 36, 198 + Math.floor(i / 6) * 58, .8, i % 3 === 1 ? '#5E9698' : '#9FB0CC'), KP({ on: 2, wait: L(2, '@opened', i * 25) }));
    s += t.ar('M922,296 H952', [964, 296], { on: 3, wait: '@found' }) + t.sheet(980, 112, 204, 368, { on: 3, now: ['3@ten'], wait: '@found' }) + t.txt(1004, 150, 'The best 10', { on: 3, wait: '@found' }, B); for (i = 0; i < 10; i++) s += part(page(1046 + (i % 2) * 70, 198 + Math.floor(i / 2) * 58, .9, GREEN), KP({ on: 3, wait: L(3, '@best', i * 50) }));
    s += t.duo(X, 502, 470, 'Photos: quick', 'But two flats can look the same', { on: 1, now: ['1@same'], wait: '@small' }, SAND, { on: 1, wait: '@two' }) + t.duo(650, 502, 534, 'Full pages: slow, but exact', 'So only for the best 30', { on: 2, now: [], wait: '@full' }, GREEN);
    s += t.tag('Photos alone miss some', 331, 624, { on: 4, now: ['4@photos'], wait: '@photos' });
    return { s: s, dy: -6 };
  };

  // step 5: each part gets its place
  S[5] = function () {
    var s = '', M = [['The full page', 'Plans, sizes and prices', 'The full vector', 'All its detail', 2, '@page', '@vector', '@detail'], ['The small photo', 'Quick to look at', 'The small code', 'The same vector, less detail', 3, '@photo', '@code', '@less'], ['All 400 photos', 'He looks through all of them', 'The codes in memory', 'The search is quick there', 4, '@small', '@memory', '@quickly'], ['The best 30 pages', 'Only these he opens', 'Full vectors on the disk', 'Read only for the best results', 5, '@full', '@disk', '@only']];
    s += t.txt(96, 126, 'The flats', { on: 0 }, B) + t.txt(684, 126, 'The index', { on: 0, now: ['1@index'] }, B);
    M.forEach(function (r, i) { var y = 146 + i * 107, n = r[4]; s += t.duo(96, y, 440, r[0], r[1], { on: 0, now: [n + r[5]] }, SAND) + t.ar('M550,' + (y + 47) + ' H656', [668, y + 47], { on: n, wait: r[6] }) + t.duo(684, y, 500, r[2], r[3], { on: n, now: [n + r[6]], wait: r[6] }, NAVY, { on: n, wait: r[7] }); });
    s += t.tag('A small code gives no sign of its loss', 640, 612, { on: 6, now: ['6@code'], wait: '@code' });
    return { s: s, dy: 2 };
  };
})();
