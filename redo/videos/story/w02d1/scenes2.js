/* Steps 21 to 27: the job of Alice (count, ask the model, calculate, answer), when to count how, dos and don'ts, the whole way. */
(function () {
  var k = KIT, S = k.S, t = k.t1, h = k.work, d = k.dn, KP = h.KP, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, C = k.tokd;

  // step 21: three tickets, a short program, its output
  S[21] = function () {
    k.dir = 'ticket-app';
    var s = '', X = 96, w = 806, R = 934, F = [['101', 'English'], ['102', 'Hindi'], ['103', 'Bengali']];
    s += h.win(R, 112, 250, 124, 'Issue 88', 'github', { on: 0, now: ['1@issue'] }) + h.txt(R + 24, 210, '1 million clicks?', { on: 0 });
    F.forEach(function (f, i) { s += d.duo(R, 262 + i * 116, 250, 'Ticket ' + f[0], f[1], { on: 2, now: ['2@ticket'], wait: L(2, '@languages', 0) + i * 250 }, '#8DA3C4', {}, { c: 'k' }); });
    s += h.ide(X, 112, w, 288, 'count_tickets.py', { on: 0, now: ['3@program'] });
    [[C.k('import') + ' pathlib, tiktoken', 0], ['enc = tiktoken.get_encoding(' + C.s('"o200k_base"') + ')', 0, '3@tokenizer'], [C.k('for') + ' file ' + C.k('in') + ' sorted(pathlib.Path(' + C.s('"tickets"') + ').glob(' + C.s('"*.txt"') + ')):', 0], ['    text = file.read_text().strip()', 0], ['    words = len(text.split())', '@words', '3@words'], ['    tokens = len(enc.encode(text))', '@tokens', '3@tokens'], ['    ' + C.f('print') + '(file.name, words, ' + C.s('"words"') + ', tokens, ' + C.s('"tokens"') + ')', '@tokens']].forEach(function (l, i) { s += h.src(X + 12, 188 + i * 32, w - 24, i + 1, l[0], { on: 0, now: l[2] ? [l[2]] : [] }); });
    s += h.term(X, 424, w, 200, 'Terminal', { on: 3, wait: '@program' }) + h.typ('ty21', X + 12, 490, w - 24, '$ uv run python count_tickets.py', { on: 3, wait: '@program+200' }, L(3, '@program', 0) + 500, 44);
    [['101_en.txt  106 words  124 tokens', 4, '@english'], ['102_hi.txt  114 words  155 tokens', 5, 0], ['103_bn.txt   91 words  182 tokens', 5, '@bengali']].forEach(function (r, i) { s += h.cmd(X + 12, 526 + i * 36, 440, r[0], { on: r[1], now: i === 1 ? [] : [r[1] + r[2]].concat(i ? ['6@ticket'] : []), wait: r[2] }); });
    s += h.tag('Fewest words, most tokens', X + w - 180, 598, { on: 6, now: ['6@most'], wait: '@fewest' });
    return k.typed({ s: s, dy: 4 }, 6);
  };

  // step 22: the usage in the reply of the own model
  S[22] = function () {
    var s = '', X = 96, IX = 640, w = 544;
    s += h.win(X, 112, 300, 172, 'The request', 'code', { on: 0, now: ['2@sends'] }) + h.row(X, 208, 300, 'Instruction', '', { on: 2, now: ['2@instruction', '5@instruction'], wait: '@instruction' }) + h.row(X, 254, 300, 'Ticket 101', '', { on: 0, now: ['2@ticket'] });
    s += h.card(X, 396, 480, ['First count: 124 tokens', 'With the list of another model'], { on: 1, off: 5, wait: '@tokenizer' }, '#8DA3C4');
    s += h.ar('M404,196 H440', [452, 196], { on: 2, now: ['2@sends'], wait: '@sends' }) + h.net(514, 196, .62, 'm11', { on: 1, now: ['1@model', '2@model'], wait: '@model' }, 'Her model') + h.ar('M576,196 H620', [632, 196], { on: 3, now: ['3@reply'], wait: '@reply' }, GREEN);
    s += h.ide(IX, 112, w, 248, 'The reply', { on: 3, now: ['3@reply'], wait: '@reply' });
    [[C.p('"content"') + ': ' + C.s('"The customer reports ..."') + ',', 3, '@summary', '3@summary'], [C.p('"usage"') + ': {', 3, '@usage', '3@usage'], ['  ' + C.p('"prompt_tokens"') + ': ' + C.n('152') + ',', 4, '@one', '4@in'], ['  ' + C.p('"completion_tokens"') + ': ' + C.n('42'), 4, '@out', '4@out'], ['}', 3, '@usage']].forEach(function (l, i) { s += h.src(IX + 12, 190 + i * 36, w - 24, i + 1, l[0], { on: l[1], now: l[3] ? [l[3]] : [], wait: l[2] }); });
    s += h.paper(X, 396, 480, 220, 'Why 152, and not 124?', '#8DA3C4', { on: 5, now: ['5@why'], wait: 0 });
    [['The ticket, cut by her model', '@first'], ['The instruction', '@instruction'], ['The marks of the chat format', '@format']].forEach(function (r, i) { s += part(k.hi(X + 12, 488 + i * 46, 456) + k.icon(['chat', 'code', 'model'][i], X + 38, 488 + i * 46, .8) + text(X + 62, 496 + i * 46, r[0]), KP({ on: 5, now: i ? ['5' + r[1]] : [], wait: r[1] })); });
    s += d.table(IX, 396, w, [IX + 26, IX + 246, IX + 412], ['Ticket', 'Tokens in', 'Out'], [[['English', 4, '@one'], ['152', 4, '@one'], ['42', 4, '@forty']], [['Hindi', 6, '@hindi'], ['251', 6, '@hindi'], ['53', 6, '@each']], [['Bengali', 6, '@bengali'], ['254', 6, '@bengali'], ['61', 6, '@each']]], { on: 4, h: 54 });
    s += part(t.small(1184, 643, 'Real run: qwen3.5:4b on a laptop', 'end'), { on: 4, cls: 'keep', wait: '@one' });
    return { s: s, dy: -4, go: { 2: function (mv) { if (mv) k.pulse('m11', mv, [L(2, '@model', 0)]); } } };
  };

  // step 23: tokens x price, one row after the other
  S[23] = function () {
    var s = '', n = k.nums, Z = n.C, bold = h.bold, T = n.table({ x: 96, y: 112, w: 1088, rh: 66, head: 56, cols: [{ t: '', x: 24 }, { t: 'One click', x: 210, w: 100, c: Z.blue }, { t: '1 million clicks', x: 410, w: 170, c: Z.blue }, { t: 'Price of 1 million', x: 690, w: 100, c: Z.navy }, { t: 'Cost', x: 930, w: 120, c: Z.navy }], rows: ['Tokens in', 'Tokens out'] }), y = T.Y, sg = function (x, r, t, o) { return part(text(x, y(r) + 9, t, { a: 'middle', s: bold + ';font-size:26px' }), KP(o)); };
    s += T.sheet({ on: 0 }, 54) + T.names({ on: 0 }, [['4@in', '5@tokens'], ['6@out']]) + T.head(1, { on: 2, wait: 0 }) + T.head(2, { on: 4, wait: '@one' }) + T.head(3, { on: 3, wait: 0 }) + T.head(4, { on: 0 });
    s += T.ask(0, 4, { on: 0, off: '5@two' }) + T.ask(1, 4, { on: 0, off: '7@two#2' }) + part(text(T.X(4) - 22, 346.2, 'Together', { a: 'end', s: bold }) + text(T.mid(4), 346.2, '?', { a: 'middle', s: bold + ';font-size:26px' }), KP({ on: 0, off: '9@four', now: [] }));
    s += T.chip(0, 1, 219, { on: 2, wait: '@two' }) + T.chip(1, 1, 52, { on: 2, wait: '@fifty' }) + T.chip(0, 3, '$1', { on: 3, wait: '@one#2' }) + T.chip(1, 3, '$5', { on: 3, wait: '@five' });
    s += T.chip(0, 2, '219 million', { on: 4, wait: '@two' }) + T.ring(0, 1, { on: 4, off: 5, wait: '@send' }) + T.ring(0, 2, { on: 5, off: 6, wait: 0 }) + T.ring(0, 3, { on: 5, off: 6, wait: '@one' }) + sg(732, 0, '×', { on: 5, wait: '@costs' }) + sg(956, 0, '=', { on: 5, wait: '@cost' }) + T.chip(0, 4, '$219', { on: 5, wait: L(5, '@two', 0) + 60 });
    s += T.chip(1, 2, '52 million', { on: 6, wait: '@fifty' }) + T.ring(1, 3, { on: 6, off: 8, wait: '@five' }) + T.ring(1, 2, { on: 7, off: 8, wait: '@fifty' }) + sg(732, 1, '×', { on: 6, wait: '@costs' }) + sg(956, 1, '=', { on: 7, wait: '@is' }) + T.chip(1, 4, '$260', { on: 7, wait: L(7, '@two#2', 0) + 60 });
    // one piece = 20 tokens, or 20 dollars for a million clicks. The tower "in" keeps its height (1 dollar), the tower "out" grows five times (5 dollars)
    var v = k.studio, H = 7.4, RX = 78, RY = 16, BY = 612, IN = 200, OUT = 420, MID = 310, NI = 11, NO = 13, i, R = 640, at = function (x, i) { return { x: x, y: BY - (i + 1) * H, z: i * .3 }; }, top = function (n) { return BY - n * H; }, none = { x: 0, y: 0, o: 0 };
    var arc = function (front) { var r = RX + 18, q = RY + 4, y = top(5); return '<svg class="a" style="left:0;top:0;overflow:visible" width="1280" height="720"><path d="M' + (MID - r) + ',' + y + ' A' + r + ',' + q + ' 0 0 ' + (front ? 0 : 1) + ' ' + (MID + r) + ',' + y + '" fill="none" stroke="' + (front ? '#A14B3A' : '#E3B4A6') + '" stroke-width="4" stroke-linecap="round"/></svg>'; };
    s += v.scene(v.shade('g3u', 260, 42, .18) + v.shade('g3v', 260, 42, .18), { on: 2, wait: 0 }) + v.part(arc(0), { on: 10, wait: '@first' });
    var tow = ''; for (i = 0; i < NI; i++) tow += k.tok3('g3i' + i, 'blue', RX, RY, H); for (i = 0; i < NO; i++) tow += k.tok3('g3o' + i, 'mint', RX, RY, H);
    s += v.scene(tow, { on: 2, wait: 0 }, 'g3c', [2600, '24% 74%']) + v.part(arc(1), { on: 10, wait: '@first' });
    s += h.txt(IN, top(NI) - 30, '219 in', { on: 2, off: '5@two', wait: '@two+500' }, { a: 'middle', s: bold }) + h.txt(OUT, top(3) - 30, '52 out', { on: 2, off: '7@two#2', wait: '@fifty+300' }, { a: 'middle', s: bold });
    s += h.txt(IN, top(NI) - 30, '$219 in', { on: 5, off: '9@together', wait: '@two' }, { a: 'middle', s: bold }) + h.txt(OUT, top(NO) - 30, '$260 out', { on: 7, off: '9@together', wait: L(7, '@two#2', 0) + 700 }, { a: 'middle', s: bold });
    s += h.txt(MID, top(24) - 28, '$479', { on: 9, wait: L(9, '@seventy', 0) + 300 }, { a: 'middle', s: bold + ';font-size:28px' }) + h.txt(MID + RX + 34, top(5) + 9, 'First guess', { on: 10, wait: '@first' }, { s: 'font-weight:650;fill:#8E4636' });
    // where the averages come from: the three counts of the step before
    s += h.txt(R, 424, 'Average of the three tickets', { on: 2, off: 8, wait: '@average' }, B) + [['in', '(152 + 251 + 254) ÷ 3', '219', '@two'], ['out', '(42 + 53 + 61) ÷ 3', '52', '@fifty']].map(function (q, i) { var y = 472 + i * 46; return h.txt(R, y, q[0], { on: 2, off: 8, wait: '@average' }) + h.txt(R + 62, y, q[1], { on: 2, off: 8, wait: '@average' }) + h.txt(R + 330, y, '= ' + q[2], { on: 2, off: 8, wait: q[3] }, B); }).join('');
    var bar2 = function (y, a) { return k.share(R + 92, y, 452, 40, [['in', a, '#C8DCFB'], ['out', 1 - a, '#C7E9D6']]); };
    s += h.txt(R, 424, 'Tokens', { on: 8, wait: 0 }, B) + part(bar2(396, 219 / 271), KP({ on: 8, now: [], wait: 0 })) + h.txt(R, 480, 'Cost', { on: 8, wait: '@more' }, B) + part(bar2(452, 219 / 479), KP({ on: 8, now: [], wait: '@more' }));
    s += T.ring(0, 4, { on: 9, off: 10, wait: 0 }) + T.ring(1, 4, { on: 9, off: 10, wait: 160 }) + T.sum(4, '$479', { on: 9, now: ['9@four'], wait: L(9, '@four', 0) + 60 }, 'Together');
    s += part('<rect class="hl" x="634" y="510" width="274" height="100" rx="16"/><rect x="640" y="516" width="262" height="88" rx="12" fill="#E3EFE3" stroke="#7FA487" stroke-width="1.6"/>' + text(660, 548, '1 million clicks', B) + text(660, 590, '$479', { s: 'font-size:36px;font-weight:700' }), KP({ on: 9, now: ['9@four'], wait: '@four' }));
    s += part('<rect class="hl" x="916" y="510" width="274" height="100" rx="16"/><rect x="922" y="516" width="262" height="88" rx="12" fill="#F6E9E3" stroke="#C79C8C" stroke-width="1.6"/>' + text(942, 548, 'First guess', B) + text(942, 590, '$100', { s: 'font-size:36px;font-weight:700' }), KP({ on: 10, now: ['10@guess'], wait: '@first' })) + h.no(1152, 548, { on: 10, wait: '@low' });
    s += part(t.small(1184, 638, 'Example prices, average of the three real counts', 'end'), { on: 3, cls: 'keep', wait: '@one#2' });
    function rest(n) {
      var i, one = n >= 9; for (i = 0; i < NI; i++) v.move('g3i' + i, false, [[0, n >= 2 ? at(one ? MID : IN, i) : none]]);
      for (i = 0; i < NO; i++) v.move('g3o' + i, false, [[0, n >= (i < 3 ? 2 : 7) ? at(one ? MID : OUT, one ? NI + i : i) : none]]);
      v.move('g3u', false, [[0, { x: one ? MID : IN, y: BY + 12 }]]); v.move('g3v', false, [[0, one ? none : { x: OUT, y: BY + 12 }]]);
    }
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (mv) { rest(2); if (!mv) return; var i, a = L(2, '@two', 200), b = L(2, '@fifty', 100); for (i = 0; i < NI; i++) v.move('g3i' + i, true, v.drop(at(IN, i), a + i * 70, 460, 120)); for (i = 0; i < 3; i++) v.move('g3o' + i, true, v.drop(at(OUT, i), b + i * 110, 460, 120)); };
    go[7] = function (mv) { rest(7); if (!mv) return; var a = L(7, '@two#2', 200); for (var i = 3; i < NO; i++) v.move('g3o' + i, true, v.drop(at(OUT, i), a + (i - 3) * 80, 460, 120)); };
    // the tower "out" goes on the top of the tower "in"
    go[9] = function (mv) {
      rest(9); if (!mv) return; var i, p, q, a = L(9, '@together', 0);
      for (i = 0; i < NI; i++) v.move('g3i' + i, true, [[0, at(IN, i)], [a, at(IN, i), v.IO], [a + 700, at(MID, i)]]);
      for (i = 0; i < NO; i++) { p = at(OUT, i); q = at(MID, NI + i); v.move('g3o' + i, true, [[0, p], [a, p, v.IO], [a + 420, Object.assign({}, p, { y: q.y - 14 }), v.IO], [a + 900, Object.assign({}, q, { y: q.y - 14 }), v.IN], [a + 1120, q]]); }
      v.move('g3u', true, [[0, { x: IN, y: BY + 12 }], [a, { x: IN, y: BY + 12 }, v.IO], [a + 700, { x: MID, y: BY + 12 }]]); v.move('g3v', true, [[0, { x: OUT, y: BY + 12 }], [a, { x: OUT, y: BY + 12 }], [a + 300, { x: OUT, y: BY + 12, o: 0 }]]);
    };
    return { s: s, go: go };
  };

  // step 24: the answer on GitHub, and one line of code
  S[24] = function () {
    var s = '', X = 246, w = 556, R = 830, rw = 354;
    s += h.issue(X, 106, w, 494, 'What do 1 million clicks cost?', 88, { on: 0, now: ['1@issue'] }, { repo: 'ticket-app / web', by: 'by the team lead' });
    s += h.who('Alice', 154, 320, 1.3, { on: 0, now: ['1@alice', '4@alice'] }) + h.who('Max', 154, 560, 1.3, { on: 3, now: ['3@lead'], wait: 0 }, {}, 'Team lead');
    s += h.comment(X + 16, 240, w - 32, 'alice', [['1 million clicks', 'about $480', { on: 1, now: ['1@about'], wait: '@about' }, '#1F883D'], ['3 tickets', 'in 219, out 52 tokens', { on: 2, now: ['2@three'], wait: '@three' }], ['3 languages', 'English, Hindi, Bengali', { on: 2, now: ['2@languages'], wait: '@languages' }], ['Counted with', 'the model of the app', { on: 2, now: ['2@model'], wait: '@model' }]], { on: 1, wait: '@writes' });
    s += h.comment(X + 16, 458, w - 32, 'team-lead', [['I can check each number.', '', { on: 3, now: ['3@check'], wait: '@check' }], ['Release the button', 'Yes', { on: 3, now: ['3@yes'], wait: '@yes' }, '#1F883D']], { on: 3, wait: 0 });
    s += h.ide(R, 112, rw, 180, 'summarize.py', { on: 4, now: [], wait: '@adds' }) + h.src(R + 12, 190, rw - 24, 14, 'u = reply.usage', { on: 4, now: [], wait: '@line' }, 'add') + h.src(R + 12, 226, rw - 24, 15, 'log.info(u)', { on: 4, now: ['4@log'], wait: '@writes' }, 'add');
    s += d.duo(R, 326, rw, 'Estimate', '219 in, 52 out', { on: 5, now: ['5@estimate'], wait: '@estimate' }, '#8DA3C4') + h.ar('M' + (R + 60) + ',428 V460', [R + 60, 472], { on: 5, wait: '@compare' }, NAVY, { a: 90 }) + h.txt(R + 84, 458, 'compare', { on: 5, wait: '@compare' }) + d.duo(R, 480, rw, 'Real count', 'from the log', { on: 5, now: ['5@real'], wait: '@real' }, '#7FA487');
    return { s: s };
  };

  // step 25: three questions
  S[25] = function () {
    // the three questions in short, until each one comes
    var pre = ['A rough idea', 'A limit', 'A budget'].map(function (q, i) { return h.txt(152, 183 + i * 158, q, { on: 1, off: 2 + i * 2, wait: k.when(1, '@three', 0) + i * 300 }, { c: 'k' }); }).join('');
    return { s: pre + d.ask([
      ['Is a rough idea enough?', 'And the text is English', 'Yes', 'Characters divided by 4', '541 characters: about 135', 2, 3, '@english', '@divide', '@four', GREEN],
      ['Must your text fit a limit?', 'The model takes only this length', 'Yes', 'Tokenizer library', 'For example tiktoken: fast, no cost', 4, 5, '@length', '@count', '@fast', GREEN],
      ['Do you plan a budget?', 'Or users write other languages', 'Yes', 'The usage of a real reply', 'From the model that you use', 6, 7, '@other', '@send', '@usage', NAVY]], { w: 466, y: 128, h: 158 }) };
  };

  // step 26: the rules
  S[26] = function () {
    return { s: d.dos([
      ['Count with your own model', 'Each model has its own list', 2, '@count', '@each'], ['Test each language', 'Bengali had the most tokens', 3, '@test', '@users'], ['Log the usage of each reply', 'Then you see the real count', 4, '@write', '@log'], ['Count again after a change', 'Same price, but a higher bill', 5, '@count', '@same']],
      [['Count words', 'The price is for tokens', 6, '@count', '@price'], ['Forget the tokens that come out', 'Each one costs more', 7, '@forget', '@each'], ['Let a model count letters', 'It does not see them', 8, '@let', '@because'], ['Send a card number', 'Tokens hide nothing', 9, '@send', '@tokens']]), dy: 2 };
  };

  // step 27: the whole way, and the table of the viewer
  S[27] = function () {
    var s = '', Y = 200, X = [96, 334, 572, 810, 1000], N = 64;
    s += d.duo(96, Y - 47, 196, 'Your text', 'words', { on: 0, now: ['2@text'] }, '#8DA3C4', {}, { c: 'k' }) + h.ar('M298,200 H324', [336, 200], { on: 2, wait: '@cuts' }) + h.block(344, Y - 40, 190, 80, 'Tokenizer', '#DCE5F4', '#8DA3C4', { on: 0, now: ['2@tokenizer'] }, 'code') + h.ar('M540,200 H566', [578, 200], { on: 2, wait: '@tokens' }) + d.duo(586, Y - 47, 200, 'Tokens', '8256 18376', { on: 2, now: ['2@tokens'], wait: '@tokens' }, NAVY, { wait: '@number' });
    s += h.ar('M792,200 H818', [830, 200], { on: 3, wait: '@reads' }) + h.net(888, Y, .56, 'm16', { on: 0, now: ['3@model'] }, 'Model') + h.ar('M942,200 H966', [978, 200], { on: 3, wait: '@writes' }, GREEN) + d.duo(986, Y - 47, 198, 'Reply', 'usage: in, out', { on: 3, now: ['3@reply', '4@usage'], wait: '@writes' }, '#7FA487', { on: 4, wait: '@usage' });
    s += h.tag('You pay for tokens in', 686, 306, { on: 4, now: ['4@pay'], wait: '@pay' }) + h.tag('and out', 1084, 306, { on: 4, now: ['4@both'], wait: '@both' });
    s += h.paper(96, 380, 1088, 220, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['1', 'One real text', 'of your users', 5, '@real'], ['2', 'Send it to your model', 'and read the usage', 6, '@send', '@usage'], ['3', 'Cost of 1 million calls', 'tokens x price', 6, '@cost', '@cost']].forEach(function (r, i) { var x = 128 + i * 344; s += d.num(x + 6, 494, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + h.txt(x + 34, 502, r[1], { on: r[3], wait: r[4] }, B) + h.txt(x + 34, 540, r[2], { on: r[3], wait: r[5] || r[4] }, { c: 'k' }); });
    return { s: s, dy: 10, go: { 3: function (mv) { if (mv) k.pulse('m16', mv, [L(3, '@reads', 0)]); } } };
  };
})();
