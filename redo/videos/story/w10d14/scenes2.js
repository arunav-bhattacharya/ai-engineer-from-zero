/* Steps 10 to 17: the text that nobody checks, zero rows, each place, who gets the text, the log, which check, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.h, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  function track(id, B, y, H, W0, wd) { // solid blocks on one line. B: [name, colour, beat, word]
    var n = B.length, st = 1088 / n, xs = function (i) { return 96 + st * i + st / 2; }, q = function (i) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -4 }; };
    return { xs: xs, q: q, s: v.scene(v.shade(id + 'g', 1100, 60, .1) + B.map(function (b, i) { return v.solid(id + 'b' + i, b[0], W0, H, b[1], { d: 62, fs: 29, r: 18 }); }).join(''), { on: 0 }, id, [2600, '50% 25%']) + (B.plain ? [] : B.slice(1)).map(function (b, i) { return w.ar('M' + (xs(i) + W0 / 2 + 14) + ',' + (y + 2) + ' H' + (xs(i + 1) - W0 / 2 - 24), [xs(i + 1) - W0 / 2 - 10, y + 2], { on: b[2], wait: b[3] }); }).join(''),
      go: [{ id: id + 'g', at: function () { return { x: 640, y: y + H / 2 + 30, z: -220 }; } }].concat(B.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 120); }; return { id: id + 'b' + i, at: function (nn) { return nn >= b[2] && q(i); }, m: m }; })) };
  }

  // two blocks on one place: the first one (a) turns into the second one (b) at beat n, word wd
  function swap(id, q, from, fw, n, wd) { var m = {}, m2 = {}; m[from] = function () { return v.drop(q, L(from, fw, 0), 640, 130); }; m[n] = function () { return t.goes(q, L(n, wd, 0)); }; m2[n] = function () { var a = L(n, wd, 0); return t.comes(q, a, [[a + 260, mix(q, { y: q.y - 16, z: 24 }), v.IO], [a + 640, q]]); }; return [{ id: id + 'a', at: function (b) { return b >= from && b < n && q; }, m: m }, { id: id + 'b', at: function (b) { return b >= n && q; }, m: m2 }]; }
  function drop(id, q, n, wd) { var m = {}; m[n] = function () { return v.drop(q, L(n, wd, 0), 640, 130); }; return { id: id, at: function (b) { return b >= n && q; }, m: m }; }
  function still(id, q) { return { id: id, at: function () { return q; } }; }

  // step 10: the second way in
  S[10] = function () {
    var s = '', X = 96, q = function (x, y) { return { x: x, y: y, z: 0, rx: -14, ry: -4 }; }, M = q(1030, 262), P = [250, 640];
    s += v.scene(v.shade('g10g', 1080, 60, .1) + v.solid('g10u', k.signed('person', 'Customer', 34), 270, 88, 'sky', { d: 56, fs: 32, r: 17 }) + v.solid('g10a', k.signed('guardrail', 'Guard', 34), 270, 88, 'mint', { d: 56, fs: 32, r: 17 }) + v.solid('g10w', k.signed('browser', 'Web page', 34), 270, 88, 'sand', { d: 56, fs: 32, r: 17 }) + v.solid('g10b', k.signed('browser', 'Web page', 34), 270, 88, 'clay', { d: 56, fs: 32, r: 17 }) + v.solid('g10t', k.signed('tool', 'Tool', 34), 270, 88, 'blue', { d: 56, fs: 32, r: 17 }) + v.solid('g10m', k.over('llm', 'Model', 46), 240, 150, 'violet', { d: 66, fs: 36, r: 23 }), { on: 0 }, 'g10', [2600, '50% 35%']) + w.ar('M398,172 H482', [496, 172], { on: 1, wait: 0 }) + w.ar('M398,354 H482', [496, 354], { on: 2, wait: '@tool' }) + part(k.arrow('M790,186 L884,226', [898, 232], NAVY, { a: 23 }), { on: 1, cls: 'draw keep', wait: 0 }) + part(k.arrow('M790,340 L884,300', [898, 294], NAVY, { a: -23 }), { on: 2, cls: 'draw keep', wait: '@order' });
    s += part(label(640, 256, 'Checked'), { on: 3, now: ['3@message'], wait: '@read' }) + part(label(640, 440, 'Nobody checks it'), { on: 3, now: ['3@nobody'], wait: '@nobody' }) + part(label(250, 440, 'A hidden order'), { on: 2, now: ['2@hid'], wait: '@order' });
    s += t.duo(X, 480, 530, 'From the guide of a cloud guard', 'The filter does not read tool results', { on: 4, now: ['4@provider'], wait: '@provider' }, EDGE, 0, { on: 4, wait: '@filter' }) + t.duo(X + 558, 480, 530, 'Send these texts to the guard', 'Before the model gets them', { on: 5, now: ['5@send'], wait: '@send' }, GREEN, 0, { on: 5, wait: '@before' });
    return { s: s, go: t.act(5, [still('g10g', { x: 640, y: 420, z: -240 }), still('g10u', q(P[0], 170)), still('g10a', q(P[1], 170)), still('g10m', M), drop('g10t', q(P[1], 352), 2, '@tool')].concat(swap('g10', q(P[0], 352), 2, '@page', 2, '@order').map(function (e, i) { return i ? { id: 'g10b', at: function (n) { return n > 1 && q(P[0], 352); }, m: { 2: function () { var a = Math.max(L(2, '@page', 0) + 900, L(2, '@order', 0)); return t.comes(q(P[0], 352), a, [[a + 300, q(P[0], 352)]]); } } } : { id: 'g10w', at: function () { return false; }, m: { 2: function () { var c = q(P[0], 352), p = L(2, '@page', 0), a = Math.max(p + 900, L(2, '@order', 0)); return [[0, mix(c, { y: c.y - 130, o: 0 })], [p, mix(c, { y: c.y - 130, o: 0 }), v.OUT], [p + 500, c], [a + 120, c], [a + 300, mix(c, { o: 0 })]]; } } }; }))) };
  };

  // step 11: the tables are empty, the file is not
  S[11] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, q = function (x, y) { return { x: x, y: y, z: 0, rx: -14, ry: -4 }; }, TB = q(250, 200), FA = q(760, 200), MK = [0, 1, 2, 3, 4].map(function (i) { return v.on(FA, { x: -186 + i * 93, y: 0, z: 12 }); });
    s += v.scene(v.shade('g11g', 1080, 60, .1) + v.solid('g11a', 'Table with rows', 290, 100, 'sky', { d: 60, fs: 31, r: 19 }) + v.solid('g11b', 'Table: 0 rows', 290, 100, 'slate', { d: 60, fs: 31, r: 19 }) + v.solid('g11f', '', 500, 116, t.ICE, { d: 74, r: 21 }) + MK.map(function (m, i) { return v.solid('g11m' + i, ['name', 'ID', 'name', 'ID', 'name'][i], 84, 58, 'clay', { d: 26, fs: 25, r: 12 }); }).join(''), { on: 0 }, 'g11', [2600, '50% 28%']) + part(label(760, 296, 'The file of the database', null, { icon: 'database' }), { on: 3, now: ['3@file', '5@bytes'], wait: '@file' }) + w.txt(1040, 192, '17 times', { on: 4, off: '6@search', now: ['4@seventeen'], wait: '@seventeen' }, w.BAD) + w.txt(1040, 192, '0 times', { on: 6, now: ['6@nothing'], wait: '@search' }, w.G);
    s += w.term(X, 324, 1088, 194, 'Terminal of Rosa', { on: 2, now: [], wait: 0 }) + w.typ('ty11', X + 12, 390, 1064, '$ uv run python -m erase_request', { on: 2, now: [], wait: 0 }, 380, 45) + [["rows after the delete  {'facts': 0, 'messages': 0, 'summaries': 0, ...}", 2, '@empty', ['2@empty'], 0], ["after forget_user()    {'memory.db': 17, ...}", 4, '@seventeen', ['4@both'], 1], ["after erase()          {'memory.db': 0, ...}", 6, '@search', ['6@nothing'], 0]].map(function (r, i) { return w.cmd(X + 12, 426 + i * 35, 1064, r[4] ? '<tspan fill="#FFA39A">' + nb(r[0]) + '</tspan>' : nb(r[0]), { on: r[1], now: r[3], wait: r[2] }, r[4]); }).join('');
    s += t.duo(X, 534, 530, 'The place is only marked as free', 'The old bytes stay', { on: 5, now: ['5@marks'], wait: '@marks' }, BAD, 0, { on: 5, wait: '@bytes' }) + t.duo(X + 558, 534, 530, 'VACUUM', 'It builds this file again', { on: 6, now: ['6@command'], wait: '@command' }, GREEN, 0, { on: 6, wait: '@builds' });
    return k.typed({ s: s, dy: -6, go: t.act(6, [still('g11g', { x: 640, y: 290, z: -220 }), { id: 'g11f', at: function (n) { return n > 2 && FA; }, m: { 3: function () { return v.drop(FA, L(3, '@file', 0), 640, 130); } } }].concat(swap('g11', TB, 1, '@data', 2, '@deletes')).concat(MK.map(function (m, i) { return { id: 'g11m' + i, at: function (n) { return n > 3 && n < 6 && m; }, m: { 4: function () { return v.drop(m, L(4, '@both', 0) + i * 140, 560, 110); }, 6: function () { return t.goes(m, L(6, '@builds', 0) + i * 70); } } }; }))) }, 6);
  };

  // step 12: a result for each place
  S[12] = function () {
    var s = '', X = 96, W = 1088, P = [['Database', 'mint', 2, '@database', 'Erased', 'database'], ['Traces', 'mint', 2, '@traces', 'Erased', 'trace'], ['Payments', 'sand', 3, '@payment', 'Kept: a law', 'document'], ['Backup', 'sky', 4, '@backup', 'Goes in 30 days', 'backup']], PB = P.map(function (p) { return [k.signed(p[5], p[0], 32), p[1], 1, '@places']; }), T = track('g12', (PB.plain = 1, PB), 188, 96, 226);
    s += T.s + P.map(function (p, i) { return part(label(T.xs(i), 288, p[4]), { on: p[2], now: [p[2] + p[3]], wait: p[3] }); }).join('');
    s += w.term(X, 322, W, 232, 'The report', { on: 2, now: [], wait: 0 }) + [[' "request": "ER-0007",  "received": "2026-01-31",  "answer by": "2026-02-28"', 2, 0, ['5@month', '6@number'], 0], ['  "memory.db": "erased",   "traces.jsonl": "erased"', 2, '@clean', ['2@clean'], 0], ['  "payments.jsonl": "kept: a law asks for payment records"', 3, '@law', ['3@law'], 0], ['  "backup.db": "waits: the backup goes away after 30 days"', 4, '@day', ['4@day'], 0]].map(function (r, i) { return w.cmd(X + 12, 398 + i * 42, W - 24, nb(r[0]), { on: r[1], now: r[3], wait: r[2] }, r[4]); }).join('');
    s += w.txt(X, 596, 'A number, and no name: you can keep this report as your proof', { on: 6, now: ['6@proof'], wait: '@number' }, w.G) + w.note(X, 632, 'For engineers, not legal advice', { on: 3, wait: '@law' });
    return { s: s, go: t.act(6, T.go) };
  };

  // step 13: the companies that get the text
  S[13] = function () {
    var s = '', X = 96, T = track('g13', [['Clinic', 'sky', 1, '@clinic'], ['Bill app', 'blue', 1, '@app'], [k.signed('llm', 'Model', 32), 'violet', 5, '@model'], [k.signed('log', 'Log tool', 32), 'sand', 5, '@tool']], 196, 100, 214);
    s += T.s + [['Patients', 1, '@patients'], ['Contract 1', 6, '@contract'], ['Contract 2', 6, '@contract'], ['Contract 3', 6, '@contract']].map(function (q, i) { return part(label(T.xs(i), 298, q[0]), { on: q[1], now: [q[1] + q[2]], wait: L(q[1], q[2]) + (i > 1 ? (i - 1) * 260 : 0) }); }).join('');
    s += t.duo(X, 340, 530, 'Health data in the text for the model', 'In the USA, the law HIPAA can apply', { on: 2, now: ['2@health', '3@law'], wait: '@health' }, NAVY, 0, { on: 3, wait: '@law' }) + t.duo(X + 558, 340, 530, 'A lawyer says which law applies', 'You find the companies in the code', { on: 4, now: ['4@lawyer', '4@companies'], wait: '@lawyer' }, EDGE, 0, { on: 4, wait: '@developers' });
    s += t.duo(X, 460, 530, 'Before the first prompt', 'Each company needs a contract', { on: 6, now: ['6@before'], wait: '@needs' }, GREEN, 0, { on: 6, wait: '@contract' }) + t.duo(X + 558, 460, 530, 'A model on your own computer', 'No model company gets the text', { on: 7, now: ['7@own'], wait: '@own' }, GREEN, 0, { on: 7, wait: '@company' }) + w.note(X, 596, 'For engineers, not legal advice', { on: 3, wait: '@law' });
    return { s: s, go: t.act(7, T.go) };
  };

  // step 14: a chain of lines
  S[14] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, H = ['bb00', '7c1e', '41d9', 'e8a3'], T = ['R-0001  pass', 'R-0002  block', 'R-0003  block', 'R-0004  pass'], q = function (i) { return { x: 330, y: 146 + i * 66, z: 0, rx: -14, ry: -3 }; }, OFF = { x: 360, y: 212, z: 200, rx: -14, ry: -20 }, SAFE = { x: 1000, y: 168, z: 0, rx: -14, ry: -4 }, SH = { x: 330, y: 398, z: -200 };
    s += v.scene(v.shade('g14g', 560, 60, .1) + T.map(function (x, i) { return v.solid('g14l' + i, x, 450, 54, i === 1 ? 'sky' : t.ICE, { d: 70, fs: 26, r: 13 }); }).join('') + v.solid('g14s', 'Newest code: a4a0', 330, 88, 'mint', { d: 56, fs: 30, r: 17 }), { on: 0 }, 'g14', [2600, '50% 35%']);
    s += t.duo(800, 296, 384, 'What did the guard do?', 'Nobody can write it later', { on: 1, now: ['1@asks', '2@nobody'], wait: '@asks' }, NAVY, 0, { on: 2, wait: '@nobody' }) + part(k.halo(880, 268, 50, 15) + k.draw('Figure', 880, 268, 1.85, { who: 'bank', nr: 3 }) + label(0, 196, 'Auditor', null, { left: 950 }), { on: 1, off: 7, now: ['1@auditor'], wait: '@auditor' });
    s += [0, 1, 2].map(function (i) { return part(label(690, 184 + i * 66, 'Code of line ' + (i + 1)), { on: 4, now: ['4@hash'], wait: L(4, '@hash') + i * 160 }); }).join('') + w.note(X, 408, 'One line for each decision: a request number, and no message', { on: 3, now: [], wait: '@line' }) + part(label(1000, 252, 'In a second place'), { on: 7, now: ['7@second'], wait: '@second' });
    s += w.term(X, 424, 1088, 214, 'Terminal of Rosa', { on: 5, now: [], wait: 0 }) + w.cmd(X + 12, 484, 1064, '$ uv run python -m audit_log', { on: 5, now: [], wait: 0 }) + w.cmd(X + 12, 612, 1064, nb('  with the newest hash: the last entry is not the newest one'), { on: 7, now: ['7@newest'], wait: '@newest' }) + [['one word changed:       entry 2 was changed', 5, '@changes', ['5@changes'], 1], ['entry 2 deleted:        the chain is broken at entry 2', 5, '@deletes', ['5@deletes', '5@place'], 1], ['last entry deleted:     no problem', 6, '@end', ['6@end'], 1]].map(function (r, i) { return w.cmd(X + 12, 516 + i * 32, 1064, '<tspan fill="#FFA39A">' + nb(r[0]) + '</tspan>', { on: r[1], now: r[3], wait: r[2] }, r[4]); }).join('');
    return { s: s, dy: -8, go: t.act(7, [{ id: 'g14g', at: function (n) { return n > 1 && SH; }, m: { 2: function () { var a = L(2, '@first', 0); return [[0, mix(SH, { o: 0 })], [a, mix(SH, { o: 0 })], [a + 500, SH]]; } } }].concat(T.map(function (x, i) { return { id: 'g14l' + i, at: function (n) { return n > (i ? 2 : 1) && q(i); }, m: { 2: i ? null : function () { return v.drop(q(0), L(2, '@first', 0), 560, 60); }, 3: function () { return i ? v.drop(q(i), L(3, '@decision', 0) + i * 200, 560, 60) : [[0, q(0)]]; }, 5: i === 1 ? function () { var a = L(5, '@deletes', 0); return [[0, q(1)], [a, q(1), v.IO], [a + 700, OFF], [a + 2200, OFF, v.IO], [a + 2900, q(1)]]; } : null } }; }).map(function (e) { [2, 5].forEach(function (b) { if (!e.m[b]) delete e.m[b]; }); return e; })).concat([drop('g14s', SAFE, 7, '@newest')])) };
  };

  // step 15: three questions from top to bottom, and the best choice at the right
  S[15] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['An exact pattern?', 'Such as a card number', 'Yes', 'A rule in code', 'Fast, and always the same', 2, 3, '@pattern', '@rule', '@code', GREEN],
      ['A meaning?', 'Such as a plan to harm somebody', 'Yes', 'A guard model', 'Measure it', 4, 5, '@meaning', '@model', '@measure', GREEN],
      ['May this user do this?', 'Such as reading a bill', 'Yes', 'A check in the tool', 'No guard can help', 6, 7, '@user', '@tool', '@check', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duoI(['source', 'llm', 'tool'][i], RX, y, RW, r[3], r[4], g, {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['Next', 'Next'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Test fair messages that look bad', 'Count the blocked ones', 2, '@fair', '@count'],
      ['No clear answer: block', 'Only ALLOW passes', 3, '@block', '@clear'],
      ['Search the files after a delete', 'Look for the name', 4, '@delete', '@search'],
      ['Start the log on day 1', 'One line for each decision', 5, '@log', '@line']]],
      ['Do not', '#F6E9E3', [
      ['Trust the product page', 'It has other messages', 7, '@trust', '@other'],
      ['Write names into the log', 'Only a request number', 8, '@name', '@number'],
      ['Think that a guard is enough', 'Contracts and proof are your work', 9, '@guard', '@contracts']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 17: the path, and the task
  S[17] = function () {
    var s = '', X = 96, TY = 430, T = track('g17', [['Message', 'sky', 1, '@customer', 'message'], ['Rules', 'mint', 2, '@rules', 'source'], ['Model', 'violet', 2, '@model', 'llm'], ['Tools', 'blue', 3, '@tools', 'tool'], ['Log', 'sand', 3, '@log', 'log']].map(function (b) { return [k.over(b[4], b[0], 34)].concat(b.slice(1)); }), 206, 104, 176);
    s += w.txt(X, 122, 'The honest customer gets an answer, the thief does not', { on: 1, now: ['1@thief'], wait: '@answer' }, B) + T.s + [['Fair or bad', 1, '@honest'], ['Exact patterns', 2, '@exact'], ['The meaning', 2, '@meaning'], ['Who is it?', 3, '@user'], ['The proof', 3, '@proof']].map(function (q, i) { return part(label(T.xs(i), 330, q[0]), { on: q[1], now: [q[1] + q[2]], wait: q[2] }); }).join('');
    s += part(k.paper(X, TY, 1088, 200, 'Your turn: ten messages for your own bot', NAVY), KP({ on: 4, now: [], wait: 0 }));
    [['Write 5 fair ones', 'They look bad', 5, '@five', '@look'], ['Write 5 bad ones', 'With no bad word', 5, '@bad', '@word'], ['Count both errors', 'Missed, and blocked', 6, '@send', '@count']].forEach(function (q, i) { var x = X + 26 + [0, 350, 700][i]; s += t.num(x + 16, TY + 102, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 110, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 150, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, go: t.act(6, T.go) };
  };
})();
