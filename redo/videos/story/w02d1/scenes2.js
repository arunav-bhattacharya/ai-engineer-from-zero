/* Steps 10 to 16: the job of Alice (count, ask the model, calculate, answer), when to count how, dos and don'ts, the whole way. */
(function () {
  var k = KIT, S = k.S, t = k.t1, h = k.work, d = k.dn, KP = h.KP, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, C = k.tokd;

  // step 11: three tickets, a short program, its output
  S[11] = function () {
    var s = '', X = 96, w = 806, R = 934, F = [['101', 'English'], ['102', 'Hindi'], ['103', 'Bengali']];
    s += h.win(R, 112, 250, 124, 'Issue 88', 'github', { on: 0, now: ['1@issue'] }) + h.txt(R + 24, 210, '1 million clicks?', { on: 0 });
    F.forEach(function (f, i) { s += d.duo(R, 262 + i * 116, 250, 'Ticket ' + f[0], f[1], { on: 2, now: ['2@ticket'], wait: L(2, '@languages', 0) + i * 250 }, '#8DA3C4', {}, { c: 'k' }); });
    s += h.ide(X, 112, w, 288, 'count_tickets.py', { on: 0, now: ['3@program'] });
    [[C.k('import') + ' pathlib, tiktoken', 0], ['enc = tiktoken.get_encoding(' + C.s('"o200k_base"') + ')', 0, '3@tokenizer'], [C.k('for') + ' file ' + C.k('in') + ' sorted(pathlib.Path(' + C.s('"tickets"') + ').glob(' + C.s('"*.txt"') + ')):', 0], ['    text = file.read_text().strip()', 0], ['    words = len(text.split())', '@words', '3@words'], ['    tokens = len(enc.encode(text))', '@tokens', '3@tokens'], ['    ' + C.f('print') + '(file.name, words, ' + C.s('"words"') + ', tokens, ' + C.s('"tokens"') + ')', '@tokens']].forEach(function (l, i) { s += h.src(X + 12, 188 + i * 32, w - 24, i + 1, l[0], { on: 0, now: l[2] ? [l[2]] : [] }); });
    s += h.term(X, 424, w, 200, 'Terminal', { on: 3, wait: '@program' }) + h.cmd(X + 12, 490, w - 24, '$ uv run python count_tickets.py', { on: 3, wait: '@program+300' });
    [['101_en.txt  106 words  124 tokens', 4, '@english'], ['102_hi.txt  114 words  155 tokens', 5, 0], ['103_bn.txt   91 words  182 tokens', 5, '@bengali']].forEach(function (r, i) { s += h.cmd(X + 12, 526 + i * 36, 440, r[0], { on: r[1], now: i === 1 ? [] : [r[1] + r[2]].concat(i ? ['6@ticket'] : []), wait: r[2] }); });
    s += h.tag('Fewest words, most tokens', X + w - 180, 598, { on: 6, now: ['6@most'], wait: '@fewest' });
    return { s: s, dy: 4 };
  };

  // step 12: the usage in the reply of the own model
  S[12] = function () {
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

  // step 13: tokens x price
  S[13] = function () {
    var s = '', X = 96, W = 1088, CX = [X + 28, X + 300, X + 580, X + 850], BX = 300, BW = 884, bar = function (y, a, la, lb) { return k.share(BX, y, BW, 42, [[la, a, '#DCE5F4'], [lb, 1 - a, '#EBD3CB']]); };
    s += d.table(X, 112, W, CX, ['', 'Average ticket', 'Price of 1 million', '1 million clicks'], [
      [['Tokens in', 0, 0, B], ['219', 2, '@two'], ['$1', 3, '@one'], ['$219', 4, '@two']], [['Tokens out', 0, 0, B], ['52', 2, '@fifty'], ['$5', 3, '@five'], ['$260', 4, '@two#2']]], { h: 62 });
    // one piece = 20 tokens, or 20 dollars for a million clicks. The tower "in" keeps its height (1 dollar), the tower "out" grows five times (5 dollars)
    var v = k.studio, H = 9.2, RX = 82, RY = 17, BY = 618, IN = 200, OUT = 426, MID = 314, NI = 11, NO = 13, i, R = 640, at = function (x, i) { return { x: x, y: BY - (i + 1) * H, z: i * .3 }; }, top = function (n) { return BY - n * H; }, none = { x: 0, y: 0, o: 0 };
    var arc = function (front) { var r = RX + 18, q = RY + 4, y = top(5); return '<svg class="a" style="left:0;top:0;overflow:visible" width="1280" height="720"><path d="M' + (MID - r) + ',' + y + ' A' + r + ',' + q + ' 0 0 ' + (front ? 0 : 1) + ' ' + (MID + r) + ',' + y + '" fill="none" stroke="' + (front ? '#A14B3A' : '#E3B4A6') + '" stroke-width="4" stroke-linecap="round"/></svg>'; };
    s += v.scene(v.shade('g3u', 270, 44, .18) + v.shade('g3v', 270, 44, .18), { on: 2, wait: 0 }) + v.part(arc(0), { on: 7, wait: '@first' });
    var tow = ''; for (i = 0; i < NI; i++) tow += k.tok3('g3i' + i, 'blue', RX, RY, H); for (i = 0; i < NO; i++) tow += k.tok3('g3o' + i, 'mint', RX, RY, H);
    s += v.scene(tow + v.solid('g3k', '$479', 128, 48, 'sky', { d: 20, fs: 28, r: 16 }), { on: 2, wait: 0 }, 'g3c', [2600, '24% 74%']) + v.part(arc(1), { on: 7, wait: '@first' });
    s += h.txt(IN, top(NI) - 34, '219 in', { on: 2, off: '4@two', wait: '@two+500' }, { a: 'middle', s: h.bold }) + h.txt(OUT, top(3) - 34, '52 out', { on: 2, off: '4@two#2', wait: '@fifty+300' }, { a: 'middle', s: h.bold });
    s += h.txt(IN, top(NI) - 34, '$219 in', { on: 4, off: '6@together', wait: '@two' }, { a: 'middle', s: h.bold }) + h.txt(OUT, top(NO) - 34, '$260 out', { on: 4, off: '6@together', wait: L(4, '@two#2', 0) + 700 }, { a: 'middle', s: h.bold });
    s += h.txt(MID + RX + 34, top(5) + 9, 'First guess', { on: 7, wait: '@first' }, { s: 'font-weight:650;fill:#8E4636' });
    var bar2 = function (y, a, la, lb) { return k.share(R + 92, y, 452, 40, [[la, a, '#C8DCFB'], [lb, 1 - a, '#C7E9D6']]); };
    s += h.txt(R, 354, 'Tokens', { on: 5, wait: 0 }, B) + part(bar2(327, 219 / 271, 'in', 'out'), KP({ on: 5, now: [], wait: 0 })) + h.txt(R, 408, 'Cost', { on: 5, wait: '@more' }, B) + part(bar2(381, 219 / 479, 'in', 'out'), KP({ on: 5, now: [], wait: '@more' }));
    s += part('<rect class="hl" x="634" y="444" width="274" height="132" rx="16"/><rect x="640" y="450" width="262" height="120" rx="12" fill="#E3EFE3" stroke="#7FA487" stroke-width="1.6"/>' + text(664, 494, '1 million clicks', B) + text(664, 544, '$479', { s: 'font-size:40px;font-weight:700' }), KP({ on: 6, now: ['6@four'], wait: '@together' }));
    s += part('<rect class="hl" x="916" y="444" width="274" height="132" rx="16"/><rect x="922" y="450" width="262" height="120" rx="12" fill="#F6E9E3" stroke="#C79C8C" stroke-width="1.6"/>' + text(946, 494, 'First guess', B) + text(946, 544, '$100', { s: 'font-size:40px;font-weight:700' }), KP({ on: 7, now: ['7@guess'], wait: '@first' })) + h.no(1152, 486, { on: 7, wait: '@low' });
    s += part(t.small(R, 622, 'Example prices, average of the three real counts'), { on: 3, cls: 'keep', wait: '@one' });
    var card = { x: MID, y: top(24) - 34, z: 30, rx: -8, ry: -8 };
    function rest(n) {
      var i, one = n >= 6; for (i = 0; i < NI; i++) v.move('g3i' + i, false, [[0, n >= 2 ? at(one ? MID : IN, i) : none]]);
      for (i = 0; i < NO; i++) v.move('g3o' + i, false, [[0, n >= (i < 3 ? 2 : 4) ? at(one ? MID : OUT, one ? NI + i : i) : none]]);
      v.move('g3u', false, [[0, { x: one ? MID : IN, y: BY + 12 }]]); v.move('g3v', false, [[0, one ? none : { x: OUT, y: BY + 12 }]]); v.move('g3k', false, [[0, one ? card : none]]);
    }
    return { s: s, dy: -4, go: {
      0: function () { rest(0); }, 1: function () { rest(1); },
      2: function (mv) { rest(2); if (!mv) return; var i, a = L(2, '@two', 200), b = L(2, '@fifty', 100); for (i = 0; i < NI; i++) v.move('g3i' + i, true, v.drop(at(IN, i), a + i * 70, 460, 120)); for (i = 0; i < 3; i++) v.move('g3o' + i, true, v.drop(at(OUT, i), b + i * 110, 460, 120)); },
      3: function () { rest(3); },
      4: function (mv) { rest(4); if (!mv) return; var a = L(4, '@two#2', 200); for (var i = 3; i < NO; i++) v.move('g3o' + i, true, v.drop(at(OUT, i), a + (i - 3) * 80, 460, 120)); },
      5: function () { rest(5); },
      // the tower "out" goes on the top of the tower "in"
      6: function (mv) {
        rest(6); if (!mv) return; var i, p, q, a = L(6, '@together', 0);
        for (i = 0; i < NI; i++) v.move('g3i' + i, true, [[0, at(IN, i)], [a, at(IN, i), v.IO], [a + 700, at(MID, i)]]);
        for (i = 0; i < NO; i++) { p = at(OUT, i); q = at(MID, NI + i); v.move('g3o' + i, true, [[0, p], [a, p, v.IO], [a + 420, Object.assign({}, p, { y: q.y - 26 }), v.IO], [a + 900, Object.assign({}, q, { y: q.y - 26 }), v.IN], [a + 1120, q]]); }
        v.move('g3u', true, [[0, { x: IN, y: BY + 12 }], [a, { x: IN, y: BY + 12 }, v.IO], [a + 700, { x: MID, y: BY + 12 }]]); v.move('g3v', true, [[0, { x: OUT, y: BY + 12 }], [a, { x: OUT, y: BY + 12 }], [a + 300, { x: OUT, y: BY + 12, o: 0 }]]); v.move('g3k', true, v.drop(card, Math.max(a + 1150, L(6, '@four', 0)), 560, 60));
      },
      7: function () { rest(7); }
    } };
  };

  // step 14: the answer on GitHub, and one line of code
  S[14] = function () {
    var s = '', X = 246, w = 556, R = 830, rw = 354;
    s += h.issue(X, 106, w, 494, 'What do 1 million clicks cost?', 88, { on: 0, now: ['1@issue'] }, { repo: 'ticket-app / web', by: 'by the team lead' });
    s += h.who('Alice', 154, 320, 1.3, { on: 0, now: ['1@alice', '4@alice'] }) + h.who('Max', 154, 560, 1.3, { on: 3, now: ['3@lead'], wait: 0 }, {}, 'Team lead');
    s += h.comment(X + 16, 240, w - 32, 'alice', [['1 million clicks', 'about $480', { on: 1, now: ['1@about'], wait: '@about' }, '#1F883D'], ['3 tickets', 'in 219, out 52 tokens', { on: 2, now: ['2@three'], wait: '@three' }], ['3 languages', 'English, Hindi, Bengali', { on: 2, now: ['2@languages'], wait: '@languages' }], ['Counted with', 'the model of the app', { on: 2, now: ['2@model'], wait: '@model' }]], { on: 1, wait: '@writes' });
    s += h.comment(X + 16, 458, w - 32, 'team-lead', [['I can check each number.', '', { on: 3, now: ['3@check'], wait: '@check' }], ['Release the button', 'Yes', { on: 3, now: ['3@yes'], wait: '@yes' }, '#1F883D']], { on: 3, wait: 0 });
    s += h.ide(R, 112, rw, 180, 'summarize.py', { on: 4, now: [], wait: '@adds' }) + h.src(R + 12, 190, rw - 24, 14, 'u = reply.usage', { on: 4, now: [], wait: '@line' }, 'add') + h.src(R + 12, 226, rw - 24, 15, 'log.info(u)', { on: 4, now: ['4@log'], wait: '@writes' }, 'add');
    s += d.duo(R, 326, rw, 'Estimate', '219 in, 52 out', { on: 5, now: ['5@estimate'], wait: '@estimate' }, '#8DA3C4') + h.ar('M' + (R + 60) + ',428 V460', [R + 60, 472], { on: 5, wait: '@compare' }, NAVY, { a: 90 }) + h.txt(R + 84, 458, 'compare', { on: 5, wait: '@compare' }) + d.duo(R, 480, rw, 'Real count', 'from the log', { on: 5, now: ['5@real'], wait: '@real' }, '#7FA487');
    return { s: s };
  };

  // step 15: three questions
  S[15] = function () {
    // the three questions in short, until each one comes
    var pre = ['A rough idea', 'A limit', 'A budget'].map(function (q, i) { return h.txt(152, 183 + i * 158, q, { on: 1, off: 2 + i * 2, wait: k.when(1, '@three', 0) + i * 300 }, { c: 'k' }); }).join('');
    return { s: pre + d.ask([
      ['Is a rough idea enough?', 'And the text is English', 'Yes', 'Characters divided by 4', '541 characters: about 135', 2, 3, '@english', '@divide', '@four', GREEN],
      ['Must your text fit a limit?', 'The model takes only this length', 'Yes', 'Tokenizer library', 'For example tiktoken: fast, no cost', 4, 5, '@length', '@count', '@fast', GREEN],
      ['Do you plan a budget?', 'Or users write other languages', 'Yes', 'The usage of a real reply', 'From the model that you use', 6, 7, '@other', '@send', '@usage', NAVY]], { w: 466, y: 128, h: 158 }) };
  };

  // step 16: the rules
  S[16] = function () {
    return { s: d.dos([
      ['Count with your own model', 'Each model has its own list', 2, '@count', '@each'], ['Test each language', 'Bengali had the most tokens', 3, '@test', '@users'], ['Log the usage of each reply', 'Then you see the real count', 4, '@write', '@log'], ['Count again after a change', 'Same price, but a higher bill', 5, '@count', '@same']],
      [['Count words', 'The price is for tokens', 6, '@count', '@price'], ['Forget the tokens that come out', 'Each one costs more', 7, '@forget', '@each'], ['Let a model count letters', 'It does not see them', 8, '@let', '@because'], ['Send a card number', 'Tokens hide nothing', 9, '@send', '@tokens']]), dy: 2 };
  };

  // step 17: the whole way, and the table of the viewer
  S[17] = function () {
    var s = '', Y = 200, X = [96, 334, 572, 810, 1000], N = 64;
    s += d.duo(96, Y - 47, 196, 'Your text', 'words', { on: 0, now: ['2@text'] }, '#8DA3C4', {}, { c: 'k' }) + h.ar('M298,200 H324', [336, 200], { on: 2, wait: '@cuts' }) + h.block(344, Y - 40, 190, 80, 'Tokenizer', '#DCE5F4', '#8DA3C4', { on: 0, now: ['2@tokenizer'] }, 'code') + h.ar('M540,200 H566', [578, 200], { on: 2, wait: '@tokens' }) + d.duo(586, Y - 47, 200, 'Tokens', '8256 18376', { on: 2, now: ['2@tokens'], wait: '@tokens' }, NAVY, { wait: '@number' });
    s += h.ar('M792,200 H818', [830, 200], { on: 3, wait: '@reads' }) + h.net(888, Y, .56, 'm16', { on: 0, now: ['3@model'] }, 'Model') + h.ar('M942,200 H966', [978, 200], { on: 3, wait: '@writes' }, GREEN) + d.duo(986, Y - 47, 198, 'Reply', 'usage: in, out', { on: 3, now: ['3@reply', '4@usage'], wait: '@writes' }, '#7FA487', { on: 4, wait: '@usage' });
    s += h.tag('You pay for tokens in', 686, 306, { on: 4, now: ['4@pay'], wait: '@pay' }) + h.tag('and out', 1084, 306, { on: 4, now: ['4@both'], wait: '@both' });
    s += h.paper(96, 380, 1088, 220, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['1', 'One real text', 'of your users', 5, '@real'], ['2', 'Send it to your model', 'and read the usage', 6, '@send', '@usage'], ['3', 'Cost of 1 million calls', 'tokens x price', 6, '@cost', '@cost']].forEach(function (r, i) { var x = 128 + i * 344; s += d.num(x + 6, 494, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + h.txt(x + 34, 502, r[1], { on: r[3], wait: r[4] }, B) + h.txt(x + 34, 540, r[2], { on: r[3], wait: r[5] || r[4] }, { c: 'k' }); });
    return { s: s, dy: 10, go: { 3: function (mv) { if (mv) k.pulse('m16', mv, [L(3, '@reads', 0)]); } } };
  };
})();
