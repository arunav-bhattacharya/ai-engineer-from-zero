/* Steps 11 to 16: the full job in four questions, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.w6, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['Is it still true?', 'A new GIF', 'term'], ['Is it small enough?', 'Under 10 MB', 'serve'], ['Is something private in it?', 'No, and she watched it', 'doc'], ['What if it breaks live?', 'The trace, the video', 'chat']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var red = function (s) { return '<tspan fill="#FFA39A">' + s + '</tspan>'; };
  var DONE = { q: z, a: z };

  // step 11: one command makes the GIF again
  S[11] = function () {
    k.dir = 'bill-app';
    var s = list([{ now: ['2@one'], q: [2, '@one'], a: [4, '@new'] }, {}, {}, {}]), l = function (y, a, o) { return w.cmd(PX + 12, y, PW - 24, a, o); }, P1 = { x: PX + 110, y: 470, rx: -10, ry: -12 }, P2 = { x: PX + 480, y: 470, rx: -10, ry: -12 };
    s += w.ide(PX, 106, PW, 146, 'agent.py', { on: 1, now: ['1@changes'], wait: '@changes' }, 'the reply') + w.src(PX + 12, 184, PW - 24, 88, C.s('"I set up the payment."'), { on: 1, now: [], wait: '@reply' }, 'del') + w.src(PX + 12, 224, PW - 24, 88, C.s('"Paid on the due date, June 24."'), { on: 1, now: [], wait: '@helper' }, 'add');
    s += w.term(PX, 268, PW, 140, 'Terminal', { on: 3, now: [], wait: '@again' }) + w.typ('ty11a', PX + 12, 342, PW - 24, '$ uv run python -m helper.fakedata', { on: 3, now: ['3@resets'], wait: '@again' }, L(3, '@resets', 0), 44) + w.typ('ty11b', PX + 12, 380, PW - 24, '$ vhs helper/demo/demo.tape', { on: 3, now: ['3@plays', '4@command'], wait: '@then' }, L(3, '@then', 0) + 60, 44);
    s += part(arrow('M' + (PX + 206) + ',470 H' + (PX + 378), [PX + 394, 470], GREEN), { on: 4, cls: 'draw keep', wait: '@one' });
    s += w.pr(PX, 534, PW, 104, 'New reply, new demo', 64, { on: 5, now: ['5@pull'], wait: '@puts' }) + w.txt(PX + 24, 620, 'agent.py, demo.tape, demo.gif', { on: 5, now: ['5@tape'], wait: '@code' });
    s += part(label(0, 590, 'She still looks at it', null, { left: LX }), { on: 4, now: ['4@looks'], wait: '@looks' });
    s += v.scene(v.solid('o11', 'Old GIF', 164, 82, 'clay', { d: 40, fs: 29 }) + v.solid('n11', 'New GIF', 164, 82, 'mint', { d: 40, fs: 29 }), { on: 0 }, 'q11c', d.CAM);
    return k.typed({ s: s, dy: 0, go: d.go(5, function (n) { put('o11', n >= 2, P1); put('n11', n >= 4, P2); }, { 2: function () { v.move('o11', true, v.drop(P1, L(2, '@old', 0), 460, 140)); }, 4: function () { v.move('n11', true, v.drop(P2, L(4, '@new', -200), 460, 140)); } }) }, 5);
  };

  // step 12: the check script, a real run on two files
  S[12] = function () {
    k.dir = 'demo';      // the folder with the tape, the GIF and the script
    var s = list([DONE, { now: ['1@two'], q: [1, '@two'], a: [5, '@ok'] }, { now: ['2@three'], q: [2, '@three'], a: [6, '@watches'] }, {}]), l = function (y, a, o, c) { return w.cmd(PX + 12, y, PW - 24, a, o, c); };
    s += w.card(PX, 112, PW, ['The limit: 10 megabytes', 'The page must load fast'], { on: 1, off: 2, now: ['1@limit'], wait: '@page' }, NAVY);
    s += w.term(PX, 106, PW, 184, 'Terminal, first run', { on: 2, now: [], wait: '@private' }) + w.typ('ty12', PX + 12, 180, PW - 24, '$ uv run python preflight.py demo.gif', { on: 2, now: ['2@runs'], wait: '@private' }, L(2, '@runs', 0), 45) + l(222, red('FIX  demo.gif is 12.0 MB'), { on: 3, now: ['3@twelve'], wait: '@twelve' }, 1) + l(262, red('FIX  demo.tape:34 looks like a key.'), { on: 3, now: ['3@line'], wait: '@line' }, 1);
    s += w.card(PX, 306, 302, ['The key', 'Deleted, and replaced'], { on: 4, now: ['4@key', '4@replaces'], wait: '@deletes' }, BAD) + w.card(PX + 316, 306, 302, ['The size', 'Shorter waits'], { on: 4, now: ['4@waits'], wait: '@cuts' }, NAVY);
    s += w.term(PX, 418, PW, 112, 'Terminal, second run', { on: 5, now: [], wait: 0 }) + l(496, 'OK  demo.gif, 3.0 MB, scripts clean', { on: 5, now: ['5@ok'], wait: '@says' });
    s += w.card(PX, 546, PW, ['The script reads only text', 'Zoe watches the full recording herself'], { on: 5, now: ['5@text', '6@herself'], wait: '@reads' }, GREEN);
    s += w.note(LX, 582, 'Real output, made shorter', { on: 2, wait: '@runs' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 13: the live demo with a second plan
  S[13] = function () {
    var s = list([DONE, DONE, DONE, { now: ['1@four'], q: [1, '@what'], a: [7, '@video'] }]), ROW = function (y, a, b, on, wt, ok) { return part('<rect class="hl" x="' + (PX + 12) + '" y="' + (y - 28) + '" width="' + (PW - 24) + '" height="40" rx="8"/>' + (ok ? k.tick : k.xmark)(PX + 36, y - 7) + text(PX + 60, y, a, B) + text(PX + PW - 24, y, b, { a: 'end' }), KP({ on: on, now: [on + wt], wait: wt })); };
    s += w.paper(PX, 106, PW, 224, 'Ten minutes before the call', NAVY, { on: 2, now: [], wait: '@ten' }) + ROW(204, 'Reset the data', 'the same bills', 2, '@resets', 1) + ROW(254, 'Wake the server', 'one request to /health', 3, '@wakes', 1) + ROW(304, 'Open the video', 'in a second tab', 4, '@video', 1);
    s += w.paper(PX, 346, PW, 190, 'The trace of this answer', '#8793AC', { on: 6, now: [], wait: '@trace' }) + part(k.known('trace', PX + PW - 42, 377, 34), KP({ on: 6, now: [], wait: '@trace' })) + ROW(446, 'Find the bill', '0.3 s', 6, '@see', 1) + ROW(496, 'Ask the model', 'no reply after 10 s', 6, '@stopped', 0);
    s += w.card(PX, 552, PW, ['Then the same scene in the video', 'Kate saw all three scenes'], { on: 7, now: ['7@video', '7@saw'], wait: '@scene' }, GREEN);
    s += part(label(0, 590, 'No answer: ten seconds, no more', null, { left: LX }), { on: 5, now: ['5@answer', '5@ten'], wait: '@answer' }) + w.note(LX, 640, 'An example call', { on: 5, wait: '@call' });
    return { s: s, dy: 0 };
  };

  // step 14: four questions, each with its answer
  S[14] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['Somebody opens your project', 'For the first time', 'A short GIF', 'On the first page', 2, '@first', '@gif', GREEN], ['Somebody has two minutes', 'But no call with you', 'A video', 'With your voice', 3, '@two', '@video', GREEN], ['An interview, or a call', 'They can ask questions', 'Show it live', 'The video is ready', 4, '@interview', '@live', NAVY], ['A change for your own team', 'They know the app', 'A picture', 'In the pull request', 5, '@change', '@picture', NAVY]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 15: two columns. Each rule has its reason under it
  S[15] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Start with the problem', 'The viewer does not know your app', 2, '@start', '@viewer'], ['Show one handled fault', 'It builds trust', 3, '@show', '@trust'], ['Practice with a timer', 'A demo gets longer than you think', 4, '@practice', '@longer']]],
      ['Do not', '#F6E9E3', [['Show the code file by file', 'Nobody reads it so fast', 5, '@code', '@nobody'], ['Use real data', 'A video never forgets', 6, '@real', '@video'], ['Say sorry for five minutes', 'Open the second plan', 7, '@sorry', '@open']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 16: the screen again, and now the scenes go in
  S[16] = function () {
    var P = { x: 610, y: 222, rx: -8, ry: -20, s: .74 }, F = d.screen('m16', P), N = ['Good run', 'Safe no', 'Numbers'], IN = function (i, m) { return Object.assign({ x: 0, y: -68 + i * 68, z: 32 }, m); }, VD = { x: 846, y: 330, rx: -8, ry: -20 }, s = '';
    s += w.card(85, 122, 330, ['Three scenes', 'One is a handled fault'], { on: 2, now: ['2@three', '2@fault'], wait: '@three' }, NAVY) + w.card(85, 236, 330, ['Shot list and script', 'You can play it again'], { on: 3, now: ['3@list', '3@again'], wait: '@shot' }, GREEN);
    s += w.card(914, 122, 270, ['The live demo', 'A second plan'], { on: 4, now: ['4@live', '4@second'], wait: '@live' }, NAVY);
    s += w.who('Zoe', 150, 590, 1.35, { on: 0, now: [] }, {}, 0) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Open your project', 'and choose', 5, '@open'], ['2', 'Write three scenes', 'one line for each', 5, '@write'], ['3', 'Run the fault', 'three times', 6, '@run']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="272" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += v.scene(F.wrap(N.map(function (q, i) { return v.solid('n16' + i, q, 220, 56, ['mint', 'blue', 'violet'][i], { d: 24, fs: 34 }); }).join('')) + v.solid('v16', 'Video', 118, 66, 'sand', { d: 34, fs: 27 }), { on: 0 }, 'q16c', d.CAM);
    return { s: s, dy: 2, go: d.go(6, function (n) { F.rest(); N.forEach(function (q, i) { put('n16' + i, n >= 2, IN(i)); }); put('v16', n >= 4, VD); }, {
      1: function () { v.move('m16', true, [[0, Object.assign({}, P, { ry: -56, z: -180 }), v.OUT], [1000, P]]); },
      2: function () { N.forEach(function (q, i) { var a = L(2, '@three', 0) + i * 420, A = IN(i), Z = IN(i, { z: 220 }); v.move('n16' + i, true, [[0, Object.assign({}, Z, { s: .001 })], [a, Object.assign({}, Z, { s: .001 }), v.OUT], [a + 180, Z, 'ease-in'], [a + 620, A]]); }); },
      4: function () { v.move('v16', true, v.drop(VD, L(4, '@second', 0), 460, 130)); }
    }) };
  };
})();
