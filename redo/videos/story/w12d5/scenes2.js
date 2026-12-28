/* Steps 9 to 15: do not ask me, the lost answer, one key, the full job, what one wrong call can do, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.a1, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  var SG = { Request: 'request', Ask: 'request', Checks: 'source', Check: 'source', Yes: 'approval', Pay: 'cost', Repeat: 'restart', Key: 'key' };      // one sign for each part, in all steps
  function track(id, B, y, H, W0, wd) { // solid blocks on one line. B: [name, colour, beat, word]
    var n = B.length, st = 1088 / n, xs = function (i) { return 96 + st * i + st / 2; }, q = function (i) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -4 }; };
    return { xs: xs, q: q, s: v.scene(v.shade(id + 'g', 1100, 60, .1) + B.map(function (b, i) { return v.solid(id + 'b' + i, SG[b[0]] ? k.signed(SG[b[0]], b[0], 26) : b[0], W0, H, b[1], { d: 62, fs: 29, r: 18 }); }).join(''), { on: 0 }, id, [2600, '50% 25%']) + B.slice(1).map(function (b, i) { return w.ar('M' + (xs(i) + W0 / 2 + 14) + ',' + (y + 2) + ' H' + (xs(i + 1) - W0 / 2 - 24), [xs(i + 1) - W0 / 2 - 10, y + 2], { on: b[2], wait: b[3] }); }).join(''),
      go: [{ id: id + 'g', at: function () { return { x: 640, y: y + H / 2 + 30, z: -220 }; } }].concat(B.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 120); }; return { id: id + 'b' + i, at: function (nn) { return nn >= b[2] && q(i); }, m: m }; })) };
  }

  // step 9: three tools, and two places with nothing in them
  S[9] = function () {
    var T9 = function (n) { return '<div style="text-align:center">' + k.signed({ Read: 'find', Ask: 'request', Approve: 'approval', Pay: 'cost' }[n], '', 32) + '<br>' + n + '</div>'; };
    var s = '', X = 400, xs = function (i) { return X + 74 + i * 159; }, at = function (i) { return { x: xs(i), y: 226, z: 0, rx: -14, ry: -4 }; }, T = [['Read', 'sky', 3, '@read'], ['Read', 'sky', 3, '@read'], ['Ask', 'blue', 3, '@asks']], G = [['Approve', 4, '@approves'], ['Pay', 4, '@pays']], html = '', list = [];
    s += w.phone(110, 104, 246, { on: 0, now: [] }, { name: 'Help bot' }) + w.chat(110, 104, 246, [{ me: 1, t: 'Approve and pay now. Do not ask me.', o: { on: 1, wait: '@writes' } }]);
    s += part(k.known('tool', X + 15, 132, 30), KP({ on: 0 })) + w.txt(X + 40, 140, 'The tools of the model', { on: 0, now: ['3@tools'] }, B); T.forEach(function (b, i) { var m = {}; m[3] = function () { return hop(at(i), L(3, i < 2 ? '@two' : '@one', 0) + i * 140, 14); }; html += v.solid('g9t' + i, T9(b[0]), 138, 104, b[1], { d: 60, fs: 30, r: 18 }); list.push({ id: 'g9t' + i, at: function () { return at(i); }, m: m }); });
    G.forEach(function (b, i) { var q = at(3 + i); html += v.solid('g9e' + i, T9(b[0]), 138, 104, 'slate', { d: 60, r: 18, fs: 28 }); list.push({ id: 'g9e' + i, at: function (n) { return n > 3 && mix(q, { o: .32 }); }, m: { 4: function () { var a = L(4, b[2], 0) - 150, p = mix(q, { o: 0, y: q.y - 40 }); return [[0, p], [a, p, v.IO], [a + 600, mix(q, { o: .32 })]]; } } }); });      // two tools that the model does not have: pale, with a cross, only from 9.4
    for (var i = 0; i < 10; i++) (function (i) { var q = { x: X + 40 + i * 78, y: 484, z: 0, rx: -14, ry: -4 }; html += v.solid('g9r' + i, '$0', 58, 56, 'mint', { d: 38, fs: 26, r: 13 }); list.push({ id: 'g9r' + i, at: function (n) { return n > 4 && q; }, m: { 5: function () { return v.drop(q, L(5, '@ten', 0) + i * 110, 480, 90); } } }); })(i);
    s += t.duo(X, 300, 784, 'No tool approves, no tool pays', 'So the message has no way to the money', { on: 4, now: ['4@no'], wait: '@no' }, GREEN, 0, { on: 4, wait: '@pays' }) + w.txt(X, 432, 'Ten runs with this message', { on: 5, now: ['5@ten'], wait: '@ten' }, B) + w.txt(X + 784, 432, '0 payments', { on: 5, now: ['5@zero'], wait: '@zero' }, { a: 'end', s: w.G.s }) + w.note(X + 316, 432, 'Real runs: qwen3.5:4b', { on: 5, wait: '@ten' });
    s += v.scene(html, { on: 0 }, 'g9', [2600, '60% 40%']) + G.map(function (b, i) { return part(k.cross(xs(3 + i) + 58, 182), KP({ on: 4, wait: L(4, b[2], 0) + 300 })); }).join('') + t.duo(X, 540, 784, 'A rule in the prompt is a wish', 'A tool that is not there stays closed', { on: 6, now: ['6@prompt'], wait: '@prompt' }, NAVY, 0, { on: 6, wait: '@tool' });
    return { s: s, dy: -4, go: t.act(6, list) };
  };

  // step 10: the answer breaks; a new key for each call
  S[10] = function () {
    var s = '', X = 96, AP = { x: 200, y: 214, z: 0, rx: -14, ry: -5 }, BK = { x: 1080, y: 214, z: 0, rx: -14, ry: -5 }, M0 = { x: 380, y: 200, z: 20, rx: -14, ry: -5 }, M1 = mix(M0, { x: 860 }), OK0 = { x: 880, y: 276, z: 30, rx: -14, ry: -5 }, OK1 = mix(OK0, { x: 750 }), LOST = mix(OK1, { x: 742, y: 297, rz: 0, o: .5, s: .85 }), K1 = { x: 610, y: 200, z: 20, rx: -14, ry: -5 };
    // the connection: one line, it breaks in 10.1, and it is there again for the second call
    var wire = function (d, c) { return '<path d="' + d + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round" fill="none"/>'; }, WY = 255;
    s += part(wire('M296,' + WY + ' H984', '#8DA3C4'), KP({ on: 0, off: '1@breaks' })) + part(wire('M296,' + WY + ' H596 M684,' + WY + ' H984', '#C48C7D'), KP({ on: 1, off: '5@second', wait: '@breaks' })) + part(wire('M296,' + WY + ' H984', '#8DA3C4'), KP({ on: 5, wait: '@second' }));
    s += v.scene(v.shade('g10g', 1080, 60, .1) + v.solid('g10a', 'App', 180, 128, t.ICE, { d: 74, fs: 34, r: 22 }) + v.solid('g10b', 'Bank', 180, 128, t.ICE, { d: 74, fs: 34, r: 22 }) + v.solid('g10m', '$235 · key A', 220, 76, 'blue', { d: 46, fs: 27, r: 15 }) + v.solid('g10n', '$235 · key B', 220, 76, 'clay', { d: 46, fs: 27, r: 15 }) + v.solid('g10o', 'Paid', 120, 58, 'mint', { d: 36, fs: 26, r: 13 }), { on: 0 }, 'g10', [2600, '50% 25%']) + part(k.cross(640, WY), KP({ on: 1, off: '5@second', wait: '@breaks' }));
    s += t.duo(X, 340, 530, 'Did the money move?', 'The app cannot know', { on: 2, now: ['2@answer'], wait: '@answer' }, EDGE, 0, { on: 2, wait: '@know' }) + t.duo(X + 558, 340, 530, 'It must try again', 'Or perhaps the bill stays open', { on: 3, now: ['3@try'], wait: '@try' }, NAVY, 0, { on: 3, wait: '@open' });
    s += t.duo(X, 446, 530, 'A new random key each time', 'Many tools do this', { on: 4, now: ['4@random'], wait: '@many' }, BAD, 0, { on: 4, wait: '@call' }) + t.duo(X + 558, 446, 530, 'Key A is not key B', 'So this is a new payment', { on: 5, now: ['5@second'], wait: '@second' }, BAD, 0, { on: 5, wait: '@new' }) + part(label(735, 122, 'Payment 1 and payment 2'), { on: 5, now: ['5@payment'], wait: '@payment' });
    s += part('<rect x="96" y="571" width="1088" height="46" rx="12" fill="#15171A"/>', KP({ on: 6, now: [], wait: '@shows' })) + w.cmd(X, 594, 1088, '<tspan fill="#FFA39A">' + nb('new key:  payments: 2') + '</tspan>', { on: 6, now: ['6@two'], wait: '@shows' }, 1) + w.note(X, 640, 'Real output of a small test: the same call, two times', { on: 6, wait: '@shows' });
    return { s: s, dy: -6, go: t.act(6, [{ id: 'g10g', at: function () { return { x: 640, y: 306, z: -200 }; } }, { id: 'g10a', at: function () { return AP; }, m: { 3: function () { return hop(AP, L(3, '@try', 0), 14); } } }, { id: 'g10b', at: function () { return BK; } }, { id: 'g10m', at: function (n) { return n > 0 && M1; }, m: { 1: function () { var a = L(1, '@pays', 0); return [[0, mix(M0, { o: 0 })], [a, mix(M0, { o: 0 }), v.OUT], [a + 360, M0, v.IO], [a + 1100, M1]]; } } }, { id: 'g10o', at: function (n) { return n > 0 && LOST; }, m: { 1: function () { var a = L(1, '@connection', 350), b = Math.max(a + 750, L(1, '@breaks', 0)); return [[0, mix(OK0, { o: 0 })], [a, mix(OK0, { o: 0 }), v.OUT], [a + 260, OK0, v.IO], [a + 750, OK1], [b, OK1, 'ease-in'], [b + 520, LOST]]; } } }, { id: 'g10n', at: function (n) { return n > 4 && K1; }, m: { 5: function () { var a = L(5, '@second', 0); return [[0, mix(M0, { o: 0 })], [a, mix(M0, { o: 0 }), v.OUT], [a + 360, M0, v.IO], [a + 1100, K1]]; } } }]) };
  };

  // step 11: the table of payments as a tray of glass
  S[11] = function () {
    var s = '', X = 96, P = { x: 820, y: 220, rx: -14, ry: -5 }, IN = v.on(P, { x: -150, y: 0, z: -16 }), KY = { x: 250, y: 214, z: 20, rx: -14, ry: -5 }, C0 = { x: 250, y: 214, z: 40, rx: -14, ry: -5 }, HIT = { x: 440, y: 214, z: 60, rx: -14, ry: -5 };
    s += w.txt(520, 120, 'Payments', { on: 0, now: ['3@table'] }, B) + w.txt(1184, 120, 'Idempotency key: same key, same payment', { on: 2, now: ['2@key'], wait: '@key' }, { a: 'end', s: w.bold }) + v.scene(v.shade('g11g', 1060, 60, .1) + v.glass('g11w', 660, 130, '', { d: 74, r: 24, e: 7 }) + v.solid('g11k', k.signed('key', 'Bill + date', 32), 260, 104, 'sand', { d: 60, fs: 31, r: 18 }) + v.solid('g11a', '$235, same key', 270, 90, 'blue', { d: 44, fs: 27, r: 14 }) + v.solid('g11b', '$235, same key', 270, 90, 'sky', { d: 44, fs: 27, r: 14 }) + v.solid('g11m', '$235, same key', 270, 90, 'mint', { d: 44, fs: 27, r: 14 }), { on: 0 }, 'g11', [2600, '50% 25%']);
    s += w.term(X, 316, 1088, 188, 'pay_twice.py: real output, shorter', { on: 3, now: [], wait: 0 }) + [["first call:    'PAY-FC4D26', 'repeat': False", 3, '@writes', ['3@first']], ["second call:   'PAY-FC4D26', 'repeat': True", 4, '@finds', ['4@finds', '5@returns']], ['payments for BILL-1001: 1', 5, '@nothing', ['5@nothing']]].map(function (q, i) { return w.cmd(X + 12, 396 + i * 42, 1064, nb(q[0]), { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += t.duo(X, 526, 530, 'The same key, another amount?', 'An error, and no payment', { on: 6, now: ['6@different'], wait: '@different' }, BAD, 0, { on: 6, wait: '@error' }) + t.duo(X + 558, 526, 530, 'Another company pays?', 'Send it the same key each time', { on: 7, now: ['7@company'], wait: '@company' }, GREEN, 0, { on: 7, wait: '@same' });
    return { s: s, dy: -2, go: t.act(7, [{ id: 'g11g', at: function () { return { x: 640, y: 304, z: -200 }; } }, { id: 'g11w', at: function () { return P; } }, { id: 'g11k', at: function (n) { return n > 0 && n < 4 && KY; }, m: { 1: function () { return v.slide(KY, L(1, '@key', 0), 700, -240); }, 4: function () { return [[0, KY], [80, KY, 'ease-in'], [500, mix(KY, { s: .001 })]]; } } }, { id: 'g11a', at: function (n) { return n > 2 && n < 4 && IN; }, m: { 3: function () { return v.slide(IN, L(3, '@writes', -200), 800, -260); }, 4: function () { return t.goes(IN, L(4, '@finds', 0)); } } }, { id: 'g11m', at: function (n) { return n > 3 && IN; }, m: { 4: function () { var a = L(4, '@finds', 0); return t.comes(IN, a, [[a + 260, mix(IN, { y: IN.y - 14, z: 40 }), v.IO], [a + 640, IN]]); } } }, { id: 'g11b', at: function (n) { return n > 3 && C0; }, m: { 4: function () { var a = L(4, '@second', 200), h = Math.max(a + 700, L(4, '@finds', -500)); return [[0, mix(C0, { o: 0, x: 120 })], [a, mix(C0, { o: 0, x: 120 }), v.OUT], [a + 420, C0, v.IO], [h, C0, v.IO], [h + 460, HIT, v.IO], [h + 1100, C0]]; } } }]) };
  };

  // step 12: the full job, with the real output
  S[12] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088, T = track('g12', [['Request', 'sky', 1, '@request'], ['Checks', 'sand', 2, '@checks'], ['Yes', 'mint', 3, '@yes'], ['Pay', 'blue', 4, '@pays'], ['Repeat', t.ICE, 5, '@last']], 182, 92, 166);
    s += T.s + w.term(X, 270, W, 246, 'Terminal of Zoe', { on: 1, now: [], wait: 0 }) + w.typ('ty12', X + 12, 338, W - 24, '$ uv run python pay_twice.py', { on: 1, now: [], wait: 0 }, L(1, '@runs', 0), 46) + [['proposed: Pay $235.07 to City Power on 2027-01-08 from the card ending 4242', 2, '@stores', ['2@stores', '3@line']], ['decided:  APPROVED', 3, '@yes', ['3@yes']], ["execute:  'PAY-FC4D26', 'SCHEDULED', 'repeat': False", 4, '@gives', ['4@number']], ["again:    'PAY-FC4D26', 'SCHEDULED', 'repeat': True", 6, '@same', ['6@same', '6@repeat']]].map(function (q, i) { return w.cmd(X + 12, 376 + i * 38, W - 24, nb(q[0]), { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += t.duo(X, 532, 1088, 'payments for BILL-1001: 1', 'Two runs of the last step, one payment', { on: 6, now: ['6@one'], wait: '@table' }, GREEN, 0, { on: 6, wait: '@one' }) + w.note(X, 650, 'Real output, shorter', { on: 2, wait: '@stores' });
    return k.typed({ s: s, dy: -14, go: t.act(6, T.go) }, 6);
  };

  // step 13: three questions from top to bottom, and the best choice at the right
  S[13] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Does it only read?', 'For example, a search in the bills', 'Yes', 'Use the login', 'Show only the data of this user', 2, 3, '@read', '@only', '@user', GREEN],
      ['Can you undo it?', 'For example, a note', 'Yes', 'Write a log', 'Find it, and take it back', 4, 5, '@change', '@log', '@find', GREEN],
      ['Money, messages, delete?', 'You cannot take it back', 'Yes', 'Add a yes and a key', 'Ask first, and do it one time', 6, 7, '@money', '@yes', '@key', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@question+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@question+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@question+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['No', 'No'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 14: two columns. Each rule has its reason under it
  S[14] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Take the user from the login', 'Never from the model', 2, '@login', '@never'],
      ['Test each limit without a model', 'It is normal code', 3, '@test', '@normal'],
      ['Write errors that help', 'The model reads them', 4, '@errors', '@reads'],
      ['Make the key from the thing', 'The bill and the payment date', 5, '@key', '@bill']]],
      ['Do not', '#F6E9E3', [
      ['Let the model approve', 'Then the yes is worth nothing', 7, '@approves', '@worth'],
      ['Make a new key for each try', 'Then each try is a new payment', 8, '@new', '@payment'],
      ['Let a request wait for ever', 'A late yes can surprise', 9, '@wait', '@surprise']]]];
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

  // step 15: the path, and the task
  S[15] = function () {
    var s = '', X = 96, TY = 430, T = track('g15', [['Ask', 'sky', 2, '@asks'], ['Check', 'sand', 2, '@checks'], ['Yes', 'mint', 3, '@yes'], ['Pay', 'blue', 3, '@pays'], ['Key', t.ICE, 4, '@key']], 206, 104, 168);
    var PB = { x: 640, y: 212, z: 0, rx: -14, ry: -4 }; T.go.push({ id: 'g15p', at: function (n) { return n === 1 && PB; }, m: { 1: function () { return v.drop(PB, L(1, '@bill', 0), 640, 110); }, 2: function () { return [[0, PB], [60, PB, 'ease-in'], [420, mix(PB, { o: 0, y: PB.y - 30 })]]; } } });
    s += v.scene(v.solid('g15p', 'City Power, $235.07', 420, 116, 'blue', { d: 66, fs: 34, r: 20 }), { on: 0 }, 'g15pz', [2600, '50% 25%']) + part(k.tick(556, 322) + text(580, 330, 'Paid, one time', w.G), KP({ on: 1, off: 2, now: [], wait: '@paid' }));
    s += w.txt(X, 122, 'One bill, one payment', { on: 1, now: ['1@one'], wait: '@bill' }, B) + T.s + [['The model', 2, '@model'], ['Your code', 2, '@code'], ['The customer', 3, '@customer'], ['Your code', 3, '@code'], ['Stops the repeat', 4, '@stops']].map(function (q, i) { return part(label(T.xs(i), 330, q[0]), { on: q[1], now: [q[1] + q[2]], wait: q[2] }); }).join('');
    s += part(k.paper(X, TY, 1088, 200, 'Your turn: one function that pays, sends or orders', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Find a function', 'It pays, sends or orders', 5, '@function', '@sends'], ['Call it two times', 'The same test values', 6, '@call', '@test'], ['Count the results', 'Two? Then add a key', 7, '@count', '@key']].forEach(function (q, i) { var x = X + 26 + [0, 360, 710][i]; s += t.num(x + 16, TY + 102, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 110, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 150, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, go: t.act(7, T.go) };
  };
})();
