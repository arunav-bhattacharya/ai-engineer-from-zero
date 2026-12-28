/* Step 10: what a container is. First the three parts by hand, then the same database in one sealed package. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, BAD = k.BAD, NAVY = k.NAVY, GREEN = k.GREEN, X = 96, W = 436, MX = 576, MW = 608;
  var sheet = function (x, y, w, h, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); };
  // one part that she installs by hand, as a tile with its name
  var piece = function (i, name, a, o, state) { var x = MX + 20 + i * 191; return part('<rect class="hl" x="' + (x - 5) + '" y="183" width="196" height="110" rx="14"/><rect x="' + x + '" y="188" width="186" height="100" rx="10" fill="' + (state ? '#F6E9E3' : '#EEF3FB') + '" stroke="' + (state ? '#C07F6E' : '#8DA3C4') + '" stroke-width="1.8"/>' + k.known(name, x + 93, 220, 46, state ? { state: 'dead' } : {}) + text(x + 93, 273, a, { a: 'middle', s: t.bold }) + (state ? k.xmark(x + 170, 204) : ''), KP(o)); };
  S[10] = function () {
    var s = '', Y = [166, 272, 378];
    s += k.duoI('database', X, 112, W, 'Part four: the database', 'It stores the data of the labs', { on: 1, off: 2, now: ['1@database'], wait: 0 }, 0, { on: 1, off: 2, wait: '@stores' });
    // the Mac with her other tools
    s += sheet(MX, 112, MW, 346, { on: 0, now: ['2@mac', '9@container'] }) + part(k.known('laptop', MX + 34, 146, 34) + text(MX + 62, 154, 'The Mac of Zoe', B), KP({ on: 0 }));
    s += part('<path class="rule" d="M' + (MX + 24) + ',376 h' + (MW - 48) + '"/>', KP({ on: 0 })) + part('<rect class="hl" x="' + (MX + 14) + '" y="388" width="' + (MW - 28) + '" height="58" rx="10"/>' + text(MX + 28, 425, 'Her other tools') + [['git', 'Git'], ['uv', 'uv'], ['vscode', 'VS Code']].map(function (q, i) { var x = MX + 252 + [0, 94, 176][i]; return k.logo(q[0], x, 417, 28) + text(x + 24, 425, q[1], B); }).join(''), KP({ on: 0, now: ['9@tools'] }));
    // first try: three parts, one by one
    s += t.ltag('First try: by hand', X, 132, { on: 2, off: '5@together', now: ['2@hand'], wait: '@hand' }) + t.ltag('Now: one sealed package', X, 132, { on: 5, now: ['5@sealed'], wait: L(5, '@together', 0) + 250 });
    s += k.duoI('database', X, Y[0], W, 'The database', 'In the right version', { on: 3, now: ['3@version', '5@version'], wait: '@needs' }, 0, { on: 3, wait: '@version' }) + k.duoI('adapter', X, Y[1], W, 'An add-on', 'It must fit the database', { on: 3, now: ['3@add', '5@add'], wait: '@then' }, 0, { on: 3, wait: '@add' }) + k.duoI('key', X, Y[2], W, 'A user', 'With a password', { on: 3, now: ['3@user', '6@user'], wait: '@user' }, 0, { on: 3, wait: '@password' });
    var off = '5@together'; [0, 1, 2].forEach(function (i) { s += part('<rect class="own" x="' + (MX + 21 + i * 191) + '" y="189" width="184" height="98" rx="10" fill="#F8FAFD" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="8 7"/>' + text(MX + 113 + i * 191, 246, '?', { a: 'middle', s: t.bold }), KP({ on: 2, off: ['3@version+350', '3@add+350', '3@user+350'][i], wait: L(2, '@installs', 0) + i * 150 })); });
    s += piece(0, 'database', 'Database', { on: 3, off: off, wait: L(3, '@version', 0) + 350 }) + piece(1, 'adapter', 'Add-on', { on: 3, off: '4@wrong', wait: L(3, '@add', 0) + 350 }) + piece(1, 'adapter', 'Add-on', { on: 4, off: off, now: ['4@wrong'], wait: '@wrong' }, 1) + piece(2, 'key', 'User', { on: 3, off: off, wait: L(3, '@user', 0) + 350 });
    s += part(k.xmark(MX + 40, 328) + text(MX + 64, 336, 'A lab stops with an error', { s: 'font-weight:650;fill:' + BAD }), KP({ on: 4, off: off, wait: '@stops' })) + t.txt(MX + 352, 336, 'Which part is it?', { on: 4, off: off, wait: '@find' });
    // the same two parts in one sealed package
    s += part('<rect class="hl" x="' + (MX + 172) + '" y="174" width="392" height="136" rx="16"/>' + k.crate(MX + 178, 180, 380, 124, 'Database + add-on', { sign: 'database', sub: 'They fit each other' }), KP({ on: 5, off: '9@deletes', now: ['5@sealed', '6@package', '7@container'], wait: L(5, '@together', 0) + 250 }));
    s += t.ar('M544,425 C574,425 560,242 ' + (MX + 152) + ',242', [MX + 166, 242], { on: 6, off: '9@deletes', now: ['6@user'], wait: '@user' }, NAVY) + part(k.tick(MX + 196, 339) + text(MX + 220, 347, 'The database runs', { s: 'font-weight:650;fill:' + GREEN }), KP({ on: 6, off: '9@deletes', wait: '@runs' }));
    s += t.ltag('A package that runs = a container', X, 522, { on: 7, now: ['7@container'], wait: '@called' });
    // the same package on a different computer
    s += sheet(MX, 484, MW, 146, { on: 8, now: ['8@computer'], wait: '@different' }) + part(k.known('laptop', MX + 34, 518, 34) + text(MX + 62, 526, 'A different computer', B), KP({ on: 8, wait: '@different' })) + part(k.crate(MX + 312, 500, 280, 74, 'Database + add-on', { fs: 22 }), KP({ on: 8, wait: '@package' })) + part(k.tick(MX + 306, 602) + text(MX + 328, 610, 'The same database runs', { s: 'font-weight:650;fill:' + GREEN }), KP({ on: 8, wait: '@database' }));
    // it goes away, and nothing else moves
    s += part('<rect class="own" x="' + (MX + 178) + '" y="180" width="380" height="124" rx="12" fill="#F8FAFD" stroke="#AEB8CB" stroke-width="2" stroke-dasharray="8 7"/>' + text(MX + 368, 250, 'Deleted', { a: 'middle', c: 'k' }), KP({ on: 9, wait: L(9, '@deletes', 0) + 250 })) + t.txt(X, 596, 'All other tools: as they were', { on: 9, wait: '@were' }, B) + t.ok(MX + MW - 34, 416, { on: 9, wait: '@stay' });
    return { s: s, dy: 0 };
  };
})();
