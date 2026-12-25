/* Steps 9 to 17: the exam, the hour, the pairs, sixty tokens, the type of a block, the old line, the repair, the key, the end. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, tok = k.tok, L = t.L, st = tok.s, nu = tok.n;
  var R = { x: 352, y: 396, f: 1.48 }, TEACH = { top: '#B08A72', topD: '#8F6D57', hair: '#8C9099', cut: 'bob', glasses: 1, wears: 'cardigan', pants: '#4A5265', pantsD: '#3B4254' }, SX = 738, SW = 212, AX = 974, PLUM = '#84749B', OTH = [{ top: '#93AB90', topD: '#748D72', hair: '#8A5A36', cut: 'pony' }, { top: '#D9C7AC', topD: '#B9A582', hair: '#2B2E3B', cut: 'crop' }, { top: '#B98D8A', topD: '#99706D', hair: '#4A3A33', cut: 'bob' }];
  // the exam room, and at the right the two papers from close up with the bar of the hour
  function room(full, late) {
    var a = full && late ? t.at(R, 56, -30) : t.at(R, 62, 30), q = t.at(R, 8, -38), s = t.pic('Classroom', R.x, R.y, R.f, { on: 0 }, { hour: 200, min: 0 });
    s += [[-62, 34, OTH[0]], [-4, 34, OTH[1]], [-60, -38, OTH[2]]].map(function (z) { var c = t.at(R, z[0], z[1]); return part(draw('WorkDesk', c[0], c[1], R.f * .8, { kind: 'exam', who: z[2], full: 1 }), { on: 0 }); }).join('');
    var de = part(k.halo(q[0], q[1], 76, 36) + draw('WorkDesk', q[0], q[1], R.f * .94, { kind: 'exam', who: k.CAST.Max, full: full }), KP({ on: 0, now: full ? ['1@max', '2@he'] : ['1@max'] }));
    s += part(k.halo(a[0], a[1], 60, 28) + draw('Figure', a[0], a[1], R.f, Object.assign({ flip: 1 }, TEACH)), KP({ on: full ? 0 : 5, now: full ? ['4@teacher', '5@she'] : ['5@teacher'], wait: full ? 0 : '@teacher' }));
    s += de;
    return s + t.tag('Max', 190, 604, { on: 0, now: full ? ['1@max'] : ['1@max'] }) + t.tag('Teacher', 470, 604, { on: full ? 0 : 5, now: full ? ['4@teacher'] : ['5@teacher'], wait: full ? 0 : '@teacher' });
  }
  function hour(o) { return t.txt(SX, 510, 'The hour of the exam', o, B) + part('<rect x="' + SX + '" y="526" width="448" height="34" rx="8" fill="#EEF0F4" stroke="#C3CAD8" stroke-width="1.2"/>', KP(o)); }
  // step 9
  S[9] = function () {
    var s = room(0), i;
    s += hour({ on: 2, wait: '@hour' });
    s += t.paper(SX, 118, SW, 340, 'Rough paper', PLUM, { on: 2, now: ['3@rough'], wait: '@paper' }) + t.paper(AX, 118, SW, 340, 'Answer sheet', NAVY, { on: 4, now: ['4@answer', '5@answer'], wait: 0 });
    s += ['First ideas', 'Calculations'].map(function (q, j) { return t.txt(SX + 26, 222 + j * 44, q, { on: 3, wait: j ? '@calculations' : '@ideas' }); }).join('') + t.txt(AX + 26, 222, 'The answer', { on: 4, wait: '@answer#2' });
    s += t.tag('She reads only this one', 1048, 610, { on: 5, now: ['5@only'], wait: '@only' });
    return { s: s };
  };
  // step 10
  S[10] = function () {
    var s = room(1), i, w = [150, 118, 156, 96, 140, 156, 110, 146];
    s += hour({ on: 0 }) + t.paper(SX, 118, SW, 340, 'Rough paper', PLUM, { on: 0, now: ['1@notes', '3@notes'] }) + t.paper(AX, 118, SW, 340, 'Answer sheet', NAVY, { on: 4, wait: '@takes', now: ['4@sheet', '6@sheet'] });
    for (i = 0; i < 8; i++) s += part('<path d="M' + (SX + 28) + ',' + (208 + i * 31) + ' h' + w[i] + '" stroke="#A99BBF" stroke-width="6" stroke-linecap="round"/>', KP(i < 2 ? { on: 1, wait: L(1, '@notes') + i * 300 } : { on: 2, wait: L(2, '@fills') + (i - 2) * 330 }));
    for (i = 0; i < 8; i++) s += part('<rect x="' + (SX + 3 + i * 55.4) + '" y="529" width="' + 54 + '" height="28" rx="' + 4 + '" fill="#A99BBF"/>', KP(i < 2 ? { on: 1, wait: L(1, '@notes') + i * 300 } : i < 6 ? { on: 2, wait: L(2, '@fills') + (i - 2) * 450 } : { on: 3, wait: L(3, '@use') + (i - 6) * 350 }));
    s += t.tag('The notes used all of it', 962, 610, { on: 3, now: ['3@hour'], wait: '@hour' });
    s += t.txt(AX + 26, 240, 'Empty', { on: 4, off: '5@writes', wait: '@empty' }, { c: 'k' }) + part('<rect class="hl" x="' + (AX + 14) + '" y="196" width="184" height="96" rx="10"/><rect x="' + (AX + 20) + '" y="202" width="172" height="84" rx="8" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.6"/>' + text(AX + 106, 236, 'The time', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }) + text(AX + 106, 268, 'is over', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 5, now: ['5@time', '6@time'], wait: '@writes' }));
    return { s: s };
  };
  // step 11: the pairs
  S[11] = function () {
    var s = t.txt(220, 136, 'In the exam', { on: 0 }, B) + t.txt(760, 136, 'In the reply of the model', { on: 0 }, B), y0 = 204, H = 114, rows = [['Rough paper', 'Block: thinking', 2, '@thinking', '@rough', PLUM, '#E2DAEA'], ['Answer sheet', 'Block: text', 3, '@text', '@answer', GREEN, '#E6EFE6'], ['One hour for all', 'max_tokens', 4, '@max', '@hour', '#8DA3C4', '#DCE5F4'], ['The time is over', 'stop_reason: max_tokens', 5, '@stop', '@teacher', RED, '#F4E2DD']];
    rows.forEach(function (q, i) {
      var y = y0 + i * H, X = 150, sheet = function (f) { return '<rect x="' + (X - 27) + '" y="' + (y - 38) + '" width="54" height="74" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.6"/><path d="M' + (X - 27) + ',' + (y - 30) + ' v-3 a5,5 0 0 1 5,-5 h44 a5,5 0 0 1 5,5 v3 Z" fill="' + q[5] + '"/>' + f; };
      var pic = i === 0 ? sheet('<path d="M' + (X - 18) + ',' + (y - 16) + ' h30 m-30,11 h36 m-36,11 h26 m-26,11 h34 m-34,11 h20" stroke="#A99BBF" stroke-width="4" stroke-linecap="round" fill="none"/>') : i === 1 ? sheet('') : i === 2 ? '<g transform="translate(' + X + ' ' + y + ')">' + draw('KitchenTimer', 0, 0, 2.3, {}) + '</g>' : draw('Figure', X, y + 44, 1.12, TEACH), left = { on: 0, now: [q[2] + q[4]] }, right = { on: q[2], wait: q[3], now: [q[2] + q[3]] };
      if (i === 2) pic = draw('KitchenTimer', X, y, 2.3, {});
      s += part(pic, KP({ on: 0 })) + t.block(220, y - 30, 270, 60, q[0], '#fff', '#AEB8CB', left);
      s += t.ar('M512,' + y + ' H720', [734, y], { on: q[2], wait: Math.max(L(q[2], q[3]), L(q[2], q[4])) + 150 }) + t.block(760, y - 30, 390, 60, q[1], q[6], q[5], right);
    });
    s += t.txt(545, 136, 'Notes first', { on: 1, wait: '@notes' }, { s: 'font-weight:650;fill:#84749B' });
    return { s: s };
  };
  // step 12: sixty tokens, two times
  S[12] = function () {
    var s = '', X = 104, g = 36, o1 = { on: 1, wait: '@thinking', step: 22 };
    s += t.txt(96, 146, 'Thinking on, cap of 60 tokens', { on: 0 }, B) + t.cells(X + 8, 180, 60, 'off', { on: 0, step: 0 }, 28, 36, 30) + t.cells(X + 8, 180, 60, 'think', o1, 28, 36, 30) + t.tag('60 for the thinking, 0 for the answer', 316, 264, { on: 1, now: ['1@sixty'], wait: '@sixty' });
    s += t.txt(96, 330, 'Thinking off, the same cap', { on: 2, wait: '@off' }, B) + t.cells(X + 8, 364, 60, 'off', { on: 2, wait: '@off', step: 0 }, 28, 36, 30) + t.cells(X + 8, 364, 36, 'ok', { on: 3, wait: '@answer', step: 22 }, 28, 36, 30) + t.tag('36 for the full answer', 236, 448, { on: 3, now: ['3@thirty'], wait: '@needed' });
    s += t.note(1184, 146, 'Real run on our computer', { on: 0 }, 'end');
    s += t.card(96, 498, 340, ['A larger cap', 'max_tokens=1024'], { on: 4, now: ['4@larger'], wait: '@larger' }) + t.card(470, 498, 340, ['No thinking', 'for a simple question'], { on: 4, now: ['4@off'], wait: '@turn' });
    s += t.txt(96, 630, '300 tokens: still no answer', { on: 5, wait: '@three' }, { s: 'font-weight:650;fill:#8E4636' }) + t.card(844, 498, 340, ['llm.py does both', 'thinking off, cap 4,096'], { on: 6, now: ['6@helper'], wait: '@helper' }, GREEN);
    return { s: s };
  };
  // step 13: by position, by type
  S[13] = function () {
    var s = '', X = 96, Y1 = 176, Y2 = 294, TH = ['#E2DAEA', PLUM], TX = ['#E6EFE6', GREEN];
    s += t.txt(X, Y1 + 8, 'Reply 1', { on: 0 }, B) + t.block(230, Y1 - 32, 230, 64, 'text', TX[0], TX[1], { on: 0, now: ['2@answer'] }) + t.txt(X, Y2 + 8, 'Reply 2', { on: 3, wait: '@thinks' }, B) + t.block(230, Y2 - 32, 230, 64, 'thinking', TH[0], TH[1], { on: 3, now: ['3@first#2'], wait: '@thinks' }) + t.block(484, Y2 - 32, 230, 64, 'text', TX[0], TX[1], { on: 3, wait: L(3, '@thinks') + 350, now: ['5@only'] });
    s += t.txt(248, 126, 'first block', { on: 1, wait: '@first' }, { c: 'k' }) + t.ok(496, Y1, { on: 2, wait: '@works' }) + t.no(740, 252, { on: 4, wait: '@fails' });
    s += t.code(X, 372, 500, 'Old line', [['resp.content[0].text', { on: 1, wait: '@takes', now: ['1@first', '4@line'] }]], { on: 0 }, RED);
    s += part('<rect x="760" y="196" width="424" height="112" rx="10" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.6"/>' + text(784, 236, "'ThinkingBlock' object has", {}) + text(784, 272, "no attribute 'text'", {}), KP({ on: 4, wait: '@error' }));
    s += t.code(X, 516, 1088, 'Better line', [['text = ' + st('""') + '.join(b.text ' + tok.k('for') + ' b ' + tok.k('in') + ' resp.content ' + tok.k('if') + ' b.type == ' + st('"text"') + ')', { on: 5, wait: '@looks', now: ['5@type'] }]], { on: 5, wait: '@better' }, GREEN);
    return { s: s };
  };
  // step 14: the old line
  S[14] = function () {
    var s = '', X = 96, W = 474, Y = 262;
    s += t.code(X, 112, W, 'The old script', t.OLD.map(function (l, i) { return [l[0], { on: 0, now: i === 3 ? ['1@line', '2@temperature', '5@line'] : [] }, i === 3]; }), { on: 0 });
    s += t.card(X, 476, W, ['Temperature', 'how much chance for each token'], { on: 2, now: ['2@chance'], wait: '@chance' }, '#84749B');
    s += t.win(664, 176, 220, 172, 'Claude SDK', 'code', { on: 3, now: ['5@sdk', '6@stops'], wait: '@rules' }) + t.net(1064, 240, .95, 'm14', { on: 0, now: ['3@claude'] }, 'Claude');
    s += t.ar('M584,' + Y + ' H640', [652, Y], { on: 4, wait: '@request' }) + t.txt(686, 266, 'API version', { on: 4, wait: '@version' }) + t.txt(686, 304, '2026-10-21', { on: 4, wait: '@date' }, B);
    s += t.tag('No temperature', 774, 392, { on: 5, now: ['5@temperature'], wait: '@no' }) + t.ar('M896,' + Y + ' H942', 0, { on: 6, wait: '@stops' }, RED) + t.no(956, Y, { on: 6, wait: '@stops' });
    s += part('<rect class="hl" x="614" y="470" width="576" height="100" rx="14"/><rect x="620" y="476" width="564" height="88" rx="10" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.6"/>' + k.mono(640, 512, "TypeError: ... got an unexpected") + k.mono(640, 546, "keyword argument 'temperature'"), KP({ on: 6, now: ['6@error'], wait: '@raises' })) + t.note(620, 598, 'Real error, shortened', { on: 6, wait: '@raises' });
    return { s: s };
  };
  // step 15: the repair
  S[15] = function () {
    var s = '', X = 96, W = 520, y = function (i) { return 202 + i * 42; };
    s += t.paper(X, 112, W, 332, 'The script of Max', '#6484B4', { on: 0, now: [] }) + t.OLD.map(function (l, i) { return i === 3 ? t.line(X + 12, y(3), W - 24, l[0], { on: 0, off: '1@deletes', now: [] }, 1) : t.line(X + 12, y(i), W - 24, l[0], { on: 0 }); }).join('');
    s += part('<path d="M' + (X + 24) + ',' + y(3) + ' H' + (X + W - 24) + '" stroke="#C3CAD8" stroke-width="2" stroke-dasharray="6 7"/>', KP({ on: 1, wait: L(1, '@deletes') + 350 }));
    s += t.win(680, 112, 504, 332, 'The message', 'chat', { on: 0, now: [] }) + part(k.msg(0, 188, ['Summarize this bill.'], { right: 1166 }).s, KP({ on: 0 })) + part(k.msg(0, 250, ['Use two short sentences,', 'in a friendly tone.'], { right: 1166 }).s, KP({ on: 2, wait: '@tone' })) + t.ltag('Tone and length', 704, 380, { on: 2, now: ['2@length'], wait: '@length' }) + t.note(1166, 388, 'Example', { on: 2, wait: '@tone' }, 'end');
    s += [['Local model', 'temperature: yes', 3, '@local', 'ok'], ['Claude', 'the prompt', 3, '@only', 'off'], ['OpenAI, GPT-6', 'the prompt', 3, '@only', 'off']].map(function (q, i) { var x = X + i * 372; return t.card(x, 490, 344, [q[0], q[1]], { on: q[2], wait: q[3], now: i ? [] : ['3@accepts'] }, i ? '#8793AC' : GREEN) + t.ok(x + 314, 516, { on: 4, wait: L(4, '@works') + i * 250 }); }).join('');
    return { s: s };
  };
  // step 16: the key
  S[16] = function () {
    var s = '', D = [322, 398], X = 610, W = 574;
    s += t.pic('Study', 322, 396, 1.62, { on: 0 }) + part(k.halo(D[0], D[1], 110, 54) + draw('WorkDesk', D[0], D[1], 1.75, { kind: 'laptop', who: k.CAST.Max }), KP({ on: 0, now: ['1@max'] })) + t.tag('Local model: no key, no cost', 322, 604, { on: 1, now: ['1@key', '1@model'], wait: '@key' });
    s += t.ltag('Paid service: a key that can spend money', X, 138, { on: 2, now: ['2@paid', '2@key'], wait: '@paid' });
    s += [['1  Set a spend limit for each month', 'A loop that does not stop: a failed call', 3, '@limit', '@loop'], ['2  Type the key as hidden input', 'It is gone when the window closes', 4, '@type', '@gone'], ['3  Never write a key into a file', 'A deleted line stays in the Git history', 5, '@never', '@line']].map(function (q, i) { var y = 186 + i * 140; return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="122" rx="13"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="110" rx="10"/><path d="M' + X + ',' + (y + 10) + ' v90" stroke="' + [GREEN, '#5E9698', RED][i] + '" stroke-width="4" stroke-linecap="round"/>' + text(X + 24, y + 44, q[0], B), KP({ on: q[2], wait: q[3], now: [q[2] + q[3]] })) + t.txt(X + 52, y + 84, q[1], { on: q[2], wait: q[4] }); }).join('');
    return { s: s };
  };
  // step 17: the end
  S[17] = function () {
    var s = '', y = 176;
    s += t.who('Max', 130, 236, 1.25, { on: 0, now: [] }, { pose: 'type' }, 0) + t.block(220, y - 34, 220, 68, 'One request', '#DCE5F4', '#8DA3C4', { on: 0, now: ['1@request'] }) + t.net(640, y, .85, 'm17', { on: 0, now: ['1@model'] }, 'Model') + t.block(850, y - 34, 220, 68, 'One reply', '#E6EFE6', GREEN, { on: 1, now: ['1@reply'], wait: '@reply' });
    s += t.ar('M452,' + y + ' H530', [542, y], { on: 0 }) + t.ar('M740,' + y + ' H826', [838, y], { on: 1, wait: '@reply' }, GREEN);
    s += [['Block types', "['thinking']", '@block'], ['Stop reason', 'max_tokens', '@stop'], ['Tokens', '60 of 60', '@tokens']].map(function (q, i) { var x = 96 + i * 372; return t.paper(x, 316, 344, 134, q[0], [PLUM, RED, '#6E86AB'][i], { on: 2, wait: q[2], now: ['2' + q[2]] }) + t.line(x + 12, 412, 320, q[1], { on: 3, wait: ['@empty', '@max', '@used'][i], now: i === 1 ? ['3@max'] : [] }, 1); }).join('');
    s += t.tag('The thinking used the cap', 640, 494, { on: 3, now: ['3@used'], wait: '@used' });
    s += t.ltag('1  Make llm.py', 96, 572, { on: 4, now: ['4@helper'], wait: '@helper' }) + t.ltag('2  Run first_call.py', 330, 572, { on: 4, now: ['4@first'], wait: '@run' }) + t.ltag('3  Ask: why did the model stop?', 620, 572, { on: 5, now: ['5@why'], wait: '@why' });
    return { s: s };
  };
})();
