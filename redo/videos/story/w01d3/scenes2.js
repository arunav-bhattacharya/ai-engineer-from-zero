/* Steps 9 to 16: the history, the window, the full job (find the cut, a larger window, a check with a test), when to use a local model, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd;
  var mix = t.mix;
  var CLS = ['#DCE5F4', '#8DA3C4'], GRN = ['#E3EFE3', '#7FA487'], EDGE = '#8DA3C4', RD = '<tspan fill="#FF6B5E">';
  // thirty pages in one row. gone: how many are cut at the start; o: time of the row, g: time of the cut
  var row = function (x, y, gap, W, gone, o, g) { var i, s = ''; for (i = 0; i < 30; i++) { s += t.pg(x + i * gap, y, W, i ? '' : 'hot', Object.assign({}, o, gone && i < gone ? { off: g.at } : {})); if (gone && i < gone) s += t.pg(x + i * gap, y, W, 'gone', { on: g.on, now: [], wait: g.wait }); } return s; };

  // step 10: three requests, one under the other
  S[10] = function () {
    var s = '', X = 96, Y = [106, 260, 414], H = 138, R = 720, bl = function (x, y, W, a, u, o) { return w.block(x, y, W, 50, a, u ? CLS[0] : '#F0EDE6', u ? CLS[1] : '#C9C2B4', o); };
    var line = function (y, o) { return part('<rect class="sheet" x="' + X + '" y="' + y + '" width="1088" height="' + H + '" rx="12"/>' + text(616, y + 126, 'Model', { a: 'middle', c: 'k' }), KP(o)); };
    s += line(Y[0], { on: 0 }) + w.txt(X + 24, Y[0] + 36, 'Call 1: one message', { on: 0, now: ['2@asks'] }, B) + w.ar('M544,' + (Y[0] + 87) + ' H550', [560, Y[0] + 87], { on: 2, wait: '@asks' }) + k.llm(616, Y[0] + 66, .56, 'n9a', { on: 1, wait: 0 }, 0) + w.ar('M664,' + (Y[0] + 87) + ' H696', [708, Y[0] + 87], { on: 2, wait: '@gets' }, GREEN) + w.txt(R, Y[0] + 82, 'A good answer', { on: 2, now: ['2@good'], wait: '@gets' }, w.G) + w.txt(R, Y[0] + 114, 'It read 25 tokens', { on: 2, wait: '@good' }, { c: 'k' });
    s += line(Y[1], { on: 3, wait: 0 }) + w.txt(X + 24, Y[1] + 36, 'Call 2: only the new words', { on: 3, wait: 0 }, B) + w.ar('M544,' + (Y[1] + 87) + ' H550', [560, Y[1] + 87], { on: 3, wait: '@make' }) + k.llm(616, Y[1] + 66, .56, 'n9b', { on: 3, wait: '@make' }, 0) + w.ar('M664,' + (Y[1] + 87) + ' H696', [708, Y[1] + 87], { on: 4, wait: '@offers' }, BAD) + w.txt(R, Y[1] + 52, '“I will refine your text to', { on: 4, now: ['4@offers'], wait: '@offers' }) + w.txt(R, Y[1] + 82, 'a concise single sentence.”', { on: 4, now: ['4@offers'], wait: '@offers' }) + w.txt(R, Y[1] + 120, 'It has no text', { on: 4, now: ['4@no'], wait: '@no' }, w.BAD);
    s += line(Y[2], { on: 5, wait: 0 }) + w.txt(X + 24, Y[2] + 36, 'Call 3: the history and the new words', { on: 5, now: ['7@history'], wait: 0 }, B) + w.ar('M544,' + (Y[2] + 87) + ' H550', [560, Y[2] + 87], { on: 5, wait: '@request' }) + k.llm(616, Y[2] + 66, .56, 'n9c', { on: 5, wait: '@request' }, 0) + w.ar('M668,' + (Y[2] + 87) + ' H696', [708, Y[2] + 87], { on: 6, wait: '@writes' }, GREEN) + w.txt(R, Y[2] + 82, 'One good sentence', { on: 6, now: ['6@sentence'], wait: '@writes' }, w.G) + w.txt(R, Y[2] + 114, 'It read 118 tokens', { on: 6, wait: '@sentence' }, { c: 'k' });
    s += w.txt(R, Y[0] + 82, 'It keeps nothing', { on: 1, off: 2, wait: '@nothing' }, w.BAD);
    // each request is a tray of glass: the model gets only what lies in it
    var v = k.studio, TW = 424, P = function (i) { return { x: X + 24 + TW / 2, y: Y[i] + 91, rx: -14, ry: -3 }; }, BL = [['a', 0, 'Explain automatic payments', 330, 'sky', 2, '@asks', 12], ['b', 1, 'Make it shorter', 180, 'sky', 3, '@make', 12], ['c', 2, k.signed('question', 'Question', 22), 126, 'sky', 5, '@question', 8], ['d', 2, k.signed('answer', 'Answer', 22), 112, 'mint', 5, '@answer', 142], ['e', 2, 'Make it shorter', 154, 'sky', 5, '@request', 262]];
    var pose = function (b) { return v.on(P(b[1]), { x: -TW / 2 + b[7] + b[3] / 2 + 2, y: 0, z: -12 }); }, tray = function (i, n) { return { id: 'g9w' + i, at: function (q) { return q >= n && P(i); } }; };
    s += [[0, { on: 0 }], [1, { on: 3, wait: 0 }], [2, { on: 5, wait: 0 }]].map(function (q) { return v.scene(v.glass('g9w' + q[0], TW, 62, '', { d: 40, r: 15, e: 5 }) + BL.filter(function (b) { return b[1] === q[0]; }).map(function (b) { return v.solid('g9' + b[0], b[2], b[3], 46, b[4], { d: 24, fs: b[1] === 2 ? 21 : 22, r: 9 }); }).join(''), q[1], 'g9s' + q[0], [2600, '30% ' + [20, 45, 70][q[0]] + '%']); }).join('');
    var go = t.act(7, [tray(0, 0), tray(1, 3), tray(2, 5)].concat(BL.map(function (b) { var m = {}; m[b[5]] = function () { return v.drop(pose(b), L(b[5], b[6], 150), 600, 90); }; return { id: 'g9' + b[0], at: function (n) { return n >= b[5] && pose(b); }, m: m }; })));
    s += part(label(0, 602, 'Your code keeps the history', null, { left: X }), { on: 7, now: ['7@keeps'], wait: '@code' }) + w.note(1184, 610, 'Real run on our computer (qwen3.5:4b)', { on: 2, wait: '@good' }, 'end');
    return { s: s, go: go };
  };

  // step 11: three bars to scale, then the cut
  S[11] = function () {
    var s = '', X = 96, F = 1088 / 32768, bar = function (y, n, c, o) { return part('<rect x="' + X + '" y="' + y + '" width="' + n * F + '" height="44" rx="7" fill="' + c + '"/>', KP(o)); }, Y = [152, 254, 356], PY = 510;
    s += w.txt(X, 136, 'Context window: the limit of one call', { on: 0, off: '3@laptop', now: ['1@limit'] }, B) + bar(Y[0], 32768, '#DCE5F4', { on: 0, now: ['3@laptop'] });
    s += t.duo(X, 230, 530, 'Ollama sets the limit', 'From the memory of the graphics chip', { on: 2, off: 3, now: ['2@memory'], wait: '@sets' }, '#8DA3C4', 0, { on: 2, off: 3, wait: '@memory' });
    s += part(k.known('laptop', X + 15, 127, 32) + text(X + 42, 136, 'Laptop: a window of 32,768 tokens', B), KP({ on: 3, now: ['3@window'], wait: '@laptop' })) + part(k.known('node', X + 15, 229, 32) + text(X + 42, 238, 'Test server: 4,096 tokens', B), KP({ on: 4, now: ['4@server'], wait: '@server' })) + bar(Y[1], 4096, '#8DA3C4', { on: 4, now: ['4@four'], wait: '@server' });
    s += w.txt(X, 340, 'The text with the fees: 8,782 tokens', { on: 5, now: ['5@text'], wait: '@text' }, B) + bar(Y[2], 8782, NAVY, { on: 5, now: ['5@nine'], wait: '@text' });
    s += part('<path d="M' + (X + 4096 * F) + ',250 V310 M' + (X + 4096 * F) + ',350 V410" stroke="' + BAD + '" stroke-width="2.4" stroke-dasharray="7 6"/>', KP({ on: 5, wait: '@fit' })) + part(label(0, 378, 'Does not fit on the server', null, { left: 420 }), { on: 5, now: ['5@fit'], wait: '@fit' });
    s += w.txt(X, 468, 'llama.cpp cuts the 30 pages', { on: 6, now: ['6@cuts'], wait: '@part' }, B) + part(label(0, 461, 'No error', null, { left: 470 }), { on: 6, now: ['6@error'], wait: '@error' });
    s += part(label(X + 112, 611, 'Page 1 goes away'), { on: 7, now: ['7@one'], wait: '@one' }) + part(label(X + 966, 611, 'Only the end stays'), { on: 7, now: ['7@end'], wait: '@end' });
    // thirty pages as solid blocks. The window of the server is the glass at the right: only seven pages stay in it
    var v = k.studio, G = 36.4, list = [], i, w6 = L(6, '@cuts', 300), w7 = L(7, '@keeps', 0), at = function (i) { return { x: X + i * G + 16, y: PY + 16, z: 0, rx: -16 }; }, off = function (i) { return mix(at(i), { y: PY + 50, rz: 0, s: .8 }); }, GP = { x: X + 23 * G + 126, y: PY + 16, z: 14, rx: -16 }, html = v.glass('g10w', 268, 66, '', { d: 40, r: 15, e: 5 });
    list.push({ id: 'g10w', at: function (n) { return n > 5 && GP; }, m: { 6: function () { return v.drop(GP, w6 + 1500, 700, 120); } } });
    for (i = 0; i < 30; i++) (function (i) {
      html += v.solid('g10p' + i, i ? i === 29 ? '30' : '' : '1', 30, 46, i ? 'sand' : 'blue', { d: 20, fs: 21.5, r: 7 }) + (i < 23 ? v.solid('g10x' + i, i ? '' : '1', 30, 46, i ? 'slate' : 'clay', { d: 20, fs: 27, r: 7 }) : '');
      list.push({ id: 'g10p' + i, at: function (n) { return (n === 6 || n === 7 && i > 22) && at(i); }, m: { 6: function () { return v.slide(at(i), w6 + i * 45, 560, 220); }, 7: i < 23 ? function () { return t.goes(at(i), w7 + (22 - i) * 40); } : null } });
      if (i < 23) list.push({ id: 'g10x' + i, at: function (n) { return n === 7 && off(i); }, m: { 7: function () { var a = w7 + (22 - i) * 40; return t.comes(at(i), a, v.fall(at(i), off(i), 0, 800).slice(1).map(function (q) { return [q[0] + a + 140, q[1], q[2]]; })); } } });
    })(i);
    s += v.scene(html, { on: 6, wait: '@cuts' }, 'g10', [2600, '50% 60%']);
    return { s: s, dy: 4, go: t.act(7, list) };
  };

  // step 12: three questions, the answers, and what they mean
  S[12] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 92, y = function (i) { return Y + HD + i * H + H / 2; }, C1 = 500, C2 = 880;
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(X + 26, Y + 36, 'The question of Jack', B) + text(C1, Y + 36, 'Who answers', B) + text(C2, Y + 36, 'What comes back', B), KP({ on: 0 }));
    [['1. How large is the window?', 2, '@large', 3, '@command', '$ ollama ps', '@four', '4,096 tokens', 1], ['2. How much did it read?', 4, '@many', 5, '@reply', C.f('print') + '(tokens)', '@two', '2,050 tokens', 0], ['3. How long is the full text?', 6, '@many', 7, '@laptop', 'Run on the laptop', '@nine', '8,782 tokens', 1]].forEach(function (r, i) {
      if (i) s += part('<path d="M' + (X + 24) + ',' + (y(i) - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y(i) - 28) + '" width="376" height="56" rx="8"/>' + text(X + 26, y(i) + 8, r[0]), KP({ on: r[1], now: [r[1]], wait: r[2] }));
      s += (i < 2 ? w.chip(C1, y(i), i ? 210 : 176, r[5], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) : w.txt(C1, y(i) + 8, r[5], { on: r[3], wait: r[4] })) + part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (y(i) - 28) + '" width="300" height="56" rx="8"/>' + text(C2, y(i) + 8, r[7], i === 1 ? w.BAD : B), KP({ on: r[3], now: [r[3] + r[6]], wait: r[6] }));
    });
    s += row(X, 484, 36.4, 30, 23, { on: 8, now: [], wait: 0 }, { at: '8@clerk', on: 8, wait: '@clerk' }) + part('<rect class="ring" x="' + (X + 23 * 36.4 - 6) + '" y="476" width="262" height="58" rx="9"/>', KP({ on: 8, wait: '@end' }));
    s += w.txt(X, 584, 'Page 1 was not in the request of the model', { on: 8, now: ['8@never'], wait: '@never' }, w.BAD) + part(text(X + 966, 584, 'The model read this', { a: 'middle' }), KP({ on: 8, wait: '@end' })) + w.note(X, 630, 'The values of the test server are example numbers', { on: 3, wait: '@four' });
    return { s: s };
  };

  // step 13: the terminal of the server, and before and after
  S[13] = function () {
    var s = '', X = 96, W = 700, Y = 104, R = 818, RW = 366, ln = function (y, h, o, bad) { return w.cmd(X + 12, y, W - 24, h, o, bad); };
    // the server is the front of a rack: Ollama and its window stand in the open bay
    s += part('<rect class="hl" x="' + (R - 7) + '" y="' + (Y - 7) + '" width="' + (RW + 14) + '" height="222" rx="20"/><g transform="translate(' + R + ' ' + Y + ')">' + k.rack(RW, 208, '', 'Test server') + '</g>', KP({ on: 0, now: ['2@server'] })) + part(k.logo('ollama', R + 46, Y + 74, 30) + text(R + 72, Y + 82, 'Ollama', B), KP({ on: 0, now: ['1@ollama'] })) + part(text(R + 32, Y + 122, 'Context length', { c: 'k' }), KP({ on: 1, now: ['1@context'], wait: '@context' }));
    s += part(text(R + 32, Y + 160, '4,096 tokens', w.BAD), KP({ on: 1, off: '2@window', wait: '@size' })) + part('<rect class="hl" x="' + (R + 22) + '" y="' + (Y + 131) + '" width="' + (RW - 44) + '" height="42" rx="8"/>' + text(R + 32, Y + 160, '32,768 tokens', w.G), KP({ on: 2, now: ['2@window'], wait: '@window' }));
    k.dir = '~';
    s += w.term(X, Y, W, 120, 'Terminal of the server', { on: 1, wait: '@window' }) + w.typ('ty13', X + 12, Y + 76, W - 24, '$ OLLAMA_CONTEXT_LENGTH=32768 ollama serve', { on: 2, now: ['2@starts'], wait: 0 }, L(2, '@starts', 0), 45);
    k.dir = 'bill-app';
    s += w.term(X, Y + 144, W, 398, 'A second terminal', { on: 3, now: [], wait: 0 }) + ln(Y + 216, '$ ollama ps', { on: 3, now: ['3@looks'], wait: '@needs' }) + ln(Y + 256, 'NAME         PROCESSOR   CONTEXT'.replace(/ /g, '\u00a0'), { on: 3, wait: '@looks' }) + ln(Y + 294, 'qwen3.5:4b   100% GPU    32768'.replace(/ /g, '\u00a0'), { on: 3, now: ['3@model', '4@all'], wait: L(3, '@looks') + 300 });
    s += ln(Y + 360, '$ uv run python ask_fees.py fees.txt', { on: 5, now: ['5@sends'], wait: '@sends' }) + ln(Y + 400, 'answer:      A late payment costs $25.'.replace(/ /g, '\u00a0'), { on: 6, now: ['6@answer'], wait: '@answer' }) + ln(Y + 438, 'tokens read: 8782', { on: 6, now: ['6@tokens'], wait: '@reads' });
    s += k.duoI('gpu', R, 336, RW, 'More memory', 'All on the graphics chip', { on: 3, now: ['3@memory'], wait: '@memory' }, 0, { on: 4, now: ['4@graphics'], wait: '@graphics' }) + t.duo(R, 452, RW, 'Read: 8,782 tokens', 'Page 1 is there', { on: 6, now: ['6@tokens'], wait: '@tokens' }, GREEN, w.G, { on: 6, wait: '@twenty' });
    s += w.ok(R + 12, 592, { on: 6, wait: '@twenty' }) + w.txt(R + 36, 600, '25 dollars: right', { on: 6, wait: '@twenty' }, w.G) + w.note(R, 634, 'Output of a real run', { on: 6, wait: '@twenty' });
    return k.typed({ s: s }, 6);
  };

  // step 14: the check, two texts, the test
  S[14] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088, Y = 104, q = function (a) { return C.s(a); }, ln = function (i, h, o) { return w.src(X + 12, Y + 78 + i * 38, W - 24, i + 1, h, o); }, CY = 322, cw = 532;
    s += w.ide(X, Y, W, 194, 'ask_fees.py', { on: 0, now: ['1@check'] }) + ln(0, C.k('def') + ' ' + C.f('check_read') + '(text, tokens):', { on: 1, wait: '@adds' }) + ln(1, '    ' + C.k('if') + ' ' + C.f('len') + '(text) / tokens > ' + C.n('8') + ':', { on: 3, now: ['3@divides', '4@eight'], wait: '@divides' }) + ln(2, '        ' + C.k('raise') + ' ' + C.f('ValueError') + '(' + C.k('f') + q('"The model read only {tokens} tokens"') + ')', { on: 5, now: ['5@stops'], wait: '@stops' });
    [['On the laptop', '26,158 characters / 8,782 tokens = 3', 'Below 8: go on', 3, '@characters', '@tokens', 1], ['On the small server', '26,158 characters / 2,050 tokens = 13', 'More than 8: stop', 4, '@eight', '@part', 0]].forEach(function (c, i) {
      var x = X + i * (cw + 24), o = { on: c[3], now: [c[3] + c[4]], wait: c[4] };
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (CY - 6) + '" width="' + (cw + 12) + '" height="152" rx="13"/><rect class="sheet" x="' + x + '" y="' + CY + '" width="' + cw + '" height="140" rx="10"/><path d="M' + x + ',' + (CY + 10) + ' v120" stroke="' + (c[6] ? GREEN : BAD) + '" stroke-width="4" stroke-linecap="round"/>' + k.known(i ? 'node' : 'laptop', x + 40, CY + 30, 32) + text(x + 68, CY + 38, c[0], B) + text(x + 24, CY + 78, c[1]), KP(o)) + part((c[6] ? k.tick(x + 36, CY + 108) : k.xmark(x + 36, CY + 108)) + text(x + 62, CY + 116, c[2], c[6] ? w.G : w.BAD), KP({ on: c[3], wait: c[5] }));
    });
    s += t.duo(X, CY, 532, 'By hand: 8,782 and 2,050', 'Again for each call', { on: 1, off: 3, now: ['1@compare'], wait: '@compare' }, BAD, 0, { on: 1, off: 3, wait: '@each' });
    s += w.txt(X, 508, 'English text: about 4 characters for 1 token', { on: 2, now: ['2@four'], wait: '@four' }, B) + w.txt(X, 508 + 38, '26,158 / 2,050 is an example of a small window', { on: 4, wait: '@part' }, { c: 'k' });
    s += w.term(652, 478, 532, 166, 'Terminal', { on: 6, now: ['6@test'], wait: 0 }) + w.typ('ty14', 664, 544, 508, '$ uv run pytest \\', { on: 6, now: ['6@sends'], wait: 0 }, L(6, '@test', 0) + 340, 45) + w.typ('ty14b', 664, 578, 508, '    tests/test_ask_fees.py', { on: 6, now: ['6@sends'], wait: L(6, '@test', 0) + 340 + 15 * 45 + 20 }, L(6, '@test', 0) + 340 + 15 * 45 + 60, 45) + w.cmd(664, 616, 508, '3 passed', { on: 7, now: ['7@pass'], wait: '@pass' }) + w.ok(108, 586, { on: 7, wait: '@finds' }) + w.txt(132, 594, 'The check finds a real cut', { on: 7, now: ['7@finds'], wait: '@finds' }, w.G);
    return k.typed({ s: s }, 7);
  };

  // step 15: three questions from top to bottom, and the best choice at the right
  S[15] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Do you learn or test an idea?', 'You make many calls', 'Yes', 'A local model', 'Each call is free', 2, 3, '@test', '@use', '@free', GREEN],
      ['Must the text stay with you?', 'For example, private data', 'Yes', 'A local model', 'No other company gets the text', 4, 5, '@computer', '@use', '@company', GREEN],
      ['Do customers need the best?', 'Small models make mistakes', 'Yes', 'Compare with a paid model', 'The script stays the same', 6, 7, '@best', '@compare', '@paid', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['No', 'No'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Print the tokens of each call', 'They show a cut, and your cost', 2, '@print', '@shows'],
      ['Test a fact from the first page', 'The start is lost first', 3, '@test', '@start'],
      ['Send the history in each call', 'The model forgets all of it', 4, '@send', '@forgets'],
      ['Copy the model name', 'One wrong letter stops the call', 5, '@copy', '@wrong']]],
      ['Do not', '#F6E9E3', [
      ['Trust a sure answer', 'A wrong one sounds the same', 6, '@trust', '@wrong'],
      ['Think that all windows are equal', 'The server has other memory', 7, '@think', '@memory'],
      ['Send thirty pages each time', 'Each token takes time', 8, '@send', '@token'],
      ['Write a real key into the code', 'Other people can read it', 9, '@write', '@people']]]];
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

  // step 17: the whole trip, and the task for a script of the viewer
  S[17] = function () {
    var s = '', M = 246, A = 96, TY = 424, v = k.studio, B17 = ['Rules', 'History', 'Question'], P = { x: 656, y: M + 4, rx: -8, ry: -16 }, at17 = function (i) { return v.on(P, { x: 0, y: -47 + i * 47, z: -14 }); }, y3 = [M - 84, M - 26, M + 32];
    s += w.win(A, M - 142, 206, 254, 'Your script', 'python', { on: 0, now: ['2@script'] }) + [['Rules', '@rules'], ['History', '@history'], ['Question', '@question']].map(function (q, i) { return w.block(A + 18, y3[i], 170, 46, q[0], CLS[0], CLS[1], { on: 1, now: ['2' + q[1]], wait: 300 + i * 200 }, ['prompt', 'message', 'question'][i]); }).join('');
    s += w.ar('M312,' + M + ' H408', [420, M], { on: 2, now: ['2@request'], wait: '@request' }) + part(text(364, M - 16, 'Request', { a: 'middle' }), KP({ on: 2, wait: '@request' }));
    s += w.win(432, M - 142, 330, 254, 'Ollama', 'ollama', { on: 1, now: ['3@ollama'], wait: 900 }) + k.llm(500, M - 22, .72, 'n16', { on: 1, wait: 1100 }) + v.scene(v.glass('g17w', 180, 160, '', { d: 56, r: 20, e: 6 }) + B17.map(function (q, i) { return v.solid('g17b' + i, k.signed(['prompt', 'message', 'question'][i], q, 24), 150, 40, ['violet', 'sand', 'sky'][i], { d: 30, fs: 22, r: 10 }); }).join(''), { on: 1, wait: 1000 }, 'g17', [2200, '50% 30%']) + part(text(658, M + 106, 'The window', { a: 'middle' }), KP({ on: 3, now: [], wait: '@window' }));
    s += w.ar('M772,' + M + ' H846', [858, M], { on: 4, now: ['4@reply'], wait: '@reply' }, GREEN) + part(text(814, M - 16, 'Reply', { a: 'middle' }), KP({ on: 4, wait: '@reply' })) + t.duo(870, M - 132, 314, 'The text', 'Your user reads it', { on: 4, now: ['4@text'], wait: '@text' }, GREEN) + t.duo(870, M - 4, 314, 'Tokens read', 'Your code checks them', { on: 4, now: ['4@numbers'], wait: '@numbers' }, NAVY, 0, { on: 4, wait: '@checks' });
    s += part(k.paper(A, TY, 1088, 206, 'Your turn: one script of your own', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Find a long text', 'In a call to a model', 5, '@find', '@long'], ['Print the tokens', 'That the model read', 6, '@print', '@read'], ['Ask for a fact', 'From the first page', 7, '@ask', '@first']].forEach(function (q, i) { var x = A + 26 + i * 354; s += t.num(x + 16, TY + 104, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 112, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 152, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, dy: 6, go: t.act(7, [{ id: 'g17w', at: function () { return P; } }].concat(B17.map(function (q, i) { return { id: 'g17b' + i, at: function (n) { return n > 2 && at17(i); }, m: { 3: function () { return v.slide(at17(i), L(3, '@gives', 0) + i * 300, 700, -330); } } }; }))) };
  };
})();
