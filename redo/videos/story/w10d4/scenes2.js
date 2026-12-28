/* Steps 9 to 15: the check digit, its limits, the cut, the vault, what to hide, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.f10, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };
  var CARD = '4111 1111 1111 1111', SH = '•••• 1111', DARK = ['#6B7893', '#46536E', '#36425C', '#232C42', '#FFFFFF'];

  // step 9: the Luhn check, digit by digit
  S[9] = function () {
    var s = '', N1 = '4111111111111111'.split(''), V1 = [8, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1], html = '', list = [], xs = function (i) { return 254 + i * 58 + Math.floor(i / 4) * 12; }, at = function (i, y) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -3 }; }, D3 = L(3, '@double', 0);
    s += w.txt(96, 178, 'The card', { on: 0, now: ['1@card'] }, B) + w.txt(96, 298, 'Doubled', { on: 3, wait: '@double' }, B);
    N1.forEach(function (d, i) {
      var q = at(i, 170), r = at(i, 290), dbl = i % 2 === 0, dl = (15 - i) * 90; html += v.solid('g9a' + i, d, 50, 66, i === 15 ? 'violet' : 'sand', { d: 38, fs: 29, r: 12 }) + v.solid('g9b' + i, V1[i], 50, 66, dbl ? 'blue' : t.ICE, { d: 38, fs: 29, r: 12 });
      var m = i === 15 ? { 1: function () { return hop(q, L(1, '@last', 0), 20); }, 3: function () { return hop(q, L(3, '@right', 0), 14); } } : { 1: function () { return hop(q, L(1, '@other', 0) + i * 55, 12); } }; if (i < 15 && dbl) m[3] = function () { return hop(q, D3 + dl, 12); };
      list.push({ id: 'g9a' + i, at: function () { return q; }, m: m }, { id: 'g9b' + i, at: function (n) { return n > 2 && r; }, m: { 3: function () { return v.drop(r, D3 + dl + 120, 460, 90); }, 4: function () { return hop(r, L(4, '@add', 0) + i * 60, 12); } } });
    });
    s += v.scene(html, { on: 0 }, 'g9', [2600, '50% 35%']) + part(label(0, 112, 'Check digit', null, { right: 1184 }), { on: 1, now: ['1@last'], wait: '@last' }) + part(label(0, 112, 'The Luhn check', null, { left: 230 }), { on: 2, now: ['2@luhn'], wait: '@name' });
    s += w.txt(96, 384, 'Blue: every second digit, doubled. Over nine? Subtract nine.', { on: 3, now: ['3@second', '4@subtract'], wait: '@second' });
    s += [['The card', 'Sum 30', 'It ends in 0: the code hides it', 5, '@card', '@thirty', '@zero', GREEN], ['The order', 'Sum 64', 'It does not end in 0: it stays', 6, '@order', '@sixty', '@stays', NAVY]].map(function (r, i) { var y = 420 + i * 92; return part('<rect class="hl" x="90" y="' + (y - 6) + '" width="1100" height="90" rx="13"/><rect class="sheet" x="96" y="' + y + '" width="1088" height="78" rx="12"/><path d="M112,' + (y + 16) + ' v46" stroke="' + r[7] + '" stroke-width="4" stroke-linecap="round"/>' + text(134, y + 48, r[0], B), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + w.txt(330, y + 48, r[1], { on: r[3], now: [r[3] + r[5]], wait: r[5] }, B) + w.txt(560, y + 48, r[2], { on: r[3], now: [], wait: r[6] }); }).join('');
    return { s: s, go: t.act(6, list) };
  };

  // step 10: what the check cannot do
  S[10] = function () {
    var s = '', X = 96, W = 1088, YB = 192;
    s += part(k.paper(X, 104, W, 164, '100,000 random numbers', NAVY) , KP({ on: 0, now: ['1@check'] })) + w.txt(X + 28, 252, '10,056 pass the check', { on: 2, now: ['2@ten'], wait: '@one' }, w.BAD) + w.txt(X + 1060, 252, 'The others stay readable', { on: 3, now: ['3@fewer'], wait: '@fewer' }, { a: 'end', s: w.G.s });
    s += [['Dots between the digits', '4111.1111.1111.1111', 4, '@dots'], ['In words', 'four one one one …', 4, '@words'], ['A name, an address', 'Zoe, Park Road', 5, '@names']].map(function (r, i) { var y = 290 + i * 72; return part('<rect class="hl" x="90" y="' + (y - 5) + '" width="1100" height="72" rx="13"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="62" rx="12"/>' + text(X + 28, y + 40, r[0], B) + text(X + 400, y + 40, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })) + w.txt(X + 1060, y + 40, 'not found', { on: r[2], wait: L(r[2], r[3]) + 500 }, { a: 'end', s: w.BAD.s }); }).join('');
    s += t.duo(X, 520, W, 'Test the mask with texts of your own', 'Count what it misses', { on: 6, now: ['6@test'], wait: '@test' }, GREEN, 0, { on: 6, wait: '@count' });
    // ten blocks for the random numbers: one of ten passes the check and turns to clay
    var html = '', list = []; for (var i = 0; i < 10; i++) (function (i) {
      var q = { x: X + 78 + i * 103.5, y: YB + 14, z: 0, rx: -14, ry: 0 }; html += v.solid('g10n' + i, '', 94, 34, 'mint', { d: 24, r: 9 }) + (i ? '' : v.solid('g10c', '', 94, 34, 'clay', { d: 24, r: 9 }));
      list.push({ id: 'g10n' + i, at: function (n) { return n > 0 && (i || n < 2) && q; }, m: { 1: function () { return v.drop(q, L(1, '@tests', -300) + i * 80, 460, 60); }, 2: function () { return i ? [[0, q]] : t.goes(q, L(2, '@one', 0)); }, 3: function () { return hop(q, L(3, '@fewer', 0) + i * 60, 10); } } });
      if (!i) list.push({ id: 'g10c', at: function (n) { return n > 1 && q; }, m: { 2: function () { var a = L(2, '@one', 0); return t.comes(q, a, [[a + 260, mix(q, { y: q.y - 12, z: 30 }), v.IO], [a + 640, q]]); } } });
    })(i);
    s += v.scene(html, { on: 0 }, 'g10', [2600, '50% 30%']);
    return { s: s, go: t.act(6, list) };
  };

  // step 11: the blade comes before the mask, then after it
  S[11] = function () {
    var s = '', Y1 = 214, Y2 = 446, D1 = '4111111111111111'.split(''), html = '', list = [], xs = function (i) { return 330 + i * 50 + Math.floor(i / 4) * 10; }, at = function (x, y) { return { x: x, y: y, z: 0, rx: -14, ry: -3 }; }, CUT = (xs(13) + xs(14)) / 2, BL = at(CUT, Y1 - 4), cut = L(3, '@cut', 0), UP = mix(BL, { y: Y1 - 66, s: .7 });
    html += v.solid('g11t', 'my card', 170, 66, t.ICE, { d: 40, fs: 28, r: 13 });
    D1.forEach(function (d, i) { var q = at(xs(i), Y1), F = { x: xs(i) + 60, y: Y1 + 86, z: 20, rx: 10, rz: i === 14 ? -10 : 12, s: .001 }; html += v.solid('g11d' + i, d, 44, 66, 'sand', { d: 40, fs: 28, r: 11 }) + (i < 14 ? v.solid('g11x' + i, d, 44, 66, 'clay', { d: 40, fs: 28, r: 11 }) : ''); list.push({ id: 'g11d' + i, at: function (n) { return i < 14 ? n < 5 && q : n < 3 && q; }, m: i < 14 ? { 5: function () { return t.goes(q, L(5, '@stay', 0) + i * 45); } } : { 3: function () { return [[0, q], [cut + 380, q, 'ease-in'], [cut + 700, mix(F, { s: .8, y: F.y - 30 }), 'ease-in'], [cut + 1100, F]]; } } }); if (i < 14) list.push({ id: 'g11x' + i, at: function (n) { return n > 4 && q; }, m: { 5: function () { var a = L(5, '@stay', 0) + i * 45; return t.comes(q, a, [[a + 320, mix(q, { z: 34 }), v.IO], [a + 640, q]]); } } }); });
    var R2 = at(236, Y2), M2 = at(526, Y2), B2 = mix(at(726, Y2 + 4), { s: .72 }), T0 = at(210, Y1);
    html += v.solid('g11k', '', 14, 116, DARK, { d: 90, r: 5 }) + v.solid('g11r', 'my card', 170, 66, t.ICE, { d: 40, fs: 28, r: 13 }) + v.solid('g11m', '[CARD ending 1111', 330, 66, 'mint', { d: 40, fs: 28, r: 13 }) + v.solid('g11l', '', 14, 116, DARK, { d: 90, r: 5 });
    list.push({ id: 'g11t', at: function () { return T0; } }, { id: 'g11k', at: function (n) { return n > 2 ? BL : n === 2 && UP; }, m: { 2: function () { return v.drop(UP, L(2, '@first', 0), 500, 16); }, 3: function () { return [[0, UP], [cut, UP, 'ease-in'], [cut + 380, BL]]; } } });
    list.push({ id: 'g11r', at: function (n) { return n > 5 && R2; }, m: { 6: function () { return v.slide(R2, L(6, '@mask', 0), 600, -160); } } }, { id: 'g11m', at: function (n) { return n > 5 && M2; }, m: { 6: function () { return v.drop(M2, L(6, '@mask', 0) + 200, 640, 130); } } }, { id: 'g11l', at: function (n) { return n > 5 && B2; }, m: { 6: function () { return v.drop(B2, L(6, '@last', 0), 460, 130); } } });
    s += w.txt(96, 128, 'Cut, then mask', { on: 2, now: ['4@after'], wait: '@space' }, B) + part(label(0, 122, 'The trace keeps 300 characters', null, { left: 330 }), { on: 2, now: ['2@three', '2@hundred'], wait: '@three' });
    s += v.scene(html, { on: 0 }, 'g11', [2600, '50% 45%']) + t.duo(96, 284, 530, 'The mask sees only 14 digits', 'For it, this is no card', { on: 4, now: ['4@fourteen'], wait: '@sees' }, EDGE, 0, { on: 4, wait: '@no' }) + t.duo(654, 284, 530, '14 digits stay in the trace', 'Anyone can read them', { on: 5, now: ['5@stay'], wait: '@stay' }, BAD, 0, { on: 5, wait: '@read' });
    s += w.txt(96, 380, '', { on: 6 }) + part(label(0, 446, 'Mask, then cut', null, { right: 1184 }), { on: 6, now: ['6@first'], wait: '@first' }) + t.duo(96, 520, 1088, 'Only the last four digits can be left', 'So mask first', { on: 6, now: ['6@four'], wait: '@four' }, GREEN) + w.note(96, 648, 'Real run of tracer.py', { on: 3, wait: '@cut' });
    s = s.replace(w.txt(96, 380, '', { on: 6 }), '');
    return { s: s, dy: -8, go: t.act(6, list) };
  };

  // step 12: the vault, the token, and the agent with the key
  S[12] = function () {
    var s = '', X = 96, at = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -14, ry: -5 }; }, VA = at(330, 246), NU = v.on(VA, { x: 0, y: 34, z: 92 }), TK = at(800, 180), AG = at(1050, 320), KY = at(836, 320), OP = at(620, 320);
    s += v.scene(v.shade('g12g', 1080, 80, .1) + v.solid('g12v', '', 400, 216, 'slate', { d: 150, r: 26 }) + v.solid('g12n', CARD, 316, 62, 'sky', { d: 20, fs: 28, r: 14 }) + v.solid('g12x', CARD, 316, 62, 'clay', { d: 20, fs: 28, r: 14 }) + v.solid('g12t', 'tok_8f3a', 210, 74, 'mint', { d: 48, fs: 30, r: 16 }) + v.solid('g12a', k.signed('agent', 'Agent', 34), 180, 96, t.ICE, { d: 66, fs: 31, r: 18 }) + v.solid('g12k', k.signed('key', 'Key', 30), 120, 64, 'clay', { d: 40, fs: 30, r: 14 }), { on: 0 }, 'g12', [2400, '50% 40%']);
    s += part(label(330, 184, 'Vault: a locked database', null, { icon: 'secret' }), { on: 2, now: ['2@vault'], wait: '@vault' }) + w.ar('M552,196 C610,180 630,180 666,180', [680, 180], { on: 3, wait: '@code' }, GREEN) + part(label(0, 180, 'Token', null, { left: 932 }), { on: 3, now: ['3@token', '4@token'], wait: '@token' }) + w.ar('M764,320 H572', [558, 320], { on: 5, wait: '@tool' }, BAD, { a: 180 });
    s += t.duo(X, 404, 530, 'The app has only the token', 'Without the vault, it says nothing', { on: 4, now: ['4@safe'], wait: '@safe' }, GREEN, 0, { on: 4, wait: '@nothing' }) + t.duo(X + 558, 404, 530, 'A tool changes it back', 'Now the agent can read the card', { on: 5, now: ['5@tool', '5@back'], wait: '@tool' }, BAD, 0, { on: 5, wait: '@back' });
    s += t.duo(X, 516, 1088, 'This tool is the key to the vault', 'Do not give it to an agent', { on: 6, now: ['6@key'], wait: '@key' }, NAVY, 0, { on: 6, wait: '@give' });
    return { s: s, go: t.act(6, [{ id: 'g12g', at: function () { return { x: 640, y: 372, z: -240 }; } }, { id: 'g12v', at: function () { return VA; } }, { id: 'g12n', at: function (n) { return n > 1 && n < 5 && NU; }, m: { 2: function () { return v.drop(NU, L(2, '@number', 0), 640, 130); }, 5: function () { return t.goes(NU, L(5, '@number', 0)); } } }, { id: 'g12x', at: function (n) { return n > 4 && NU; }, m: { 5: function () { var a = L(5, '@number', 0); return t.comes(NU, a, [[a + 400, mix(NU, { z: NU.z + 40 }), v.IO], [a + 800, NU]]); } } }, { id: 'g12t', at: function (n) { return n > 2 && TK; }, m: { 3: function () { return v.slide(TK, L(3, '@code', 0), 700, -220); }, 4: function () { return hop(TK, L(4, '@token', 0), 14); } } }, { id: 'g12a', at: function (n) { return n > 4 && AG; }, m: { 5: function () { return v.slide(AG, L(5, '@agents', 0), 640, 200); } } }, { id: 'g12k', at: function (n) { return n > 4 && KY; }, m: { 5: function () { return v.slide(KY, L(5, '@tool', 0), 640, 160); }, 6: function () { return hop(KY, L(6, '@key', 0), 16); } } }]) };
  };

  // step 13: three questions from top to bottom, and the best choice at the right
  S[13] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Can the text have such data?', 'A card, an account, an email', 'Yes', 'Mask it at the entry', 'Before the first copy', 2, 3, '@card', '@mask', '@before', GREEN],
      ['Is the full number necessary?', 'For a payment, for example', 'Yes', 'One vault, and a token', 'The app gets only the token', 4, 5, '@need', '@vault', '@token', GREEN],
      ['Does it go to another company?', 'Such as a model provider', 'Yes', 'Ask how long they keep it', 'Or use a local model', 6, 7, '@company', '@ask', '@local', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['Next', 'Next'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 14: two columns. Each rule has its reason under it
  S[14] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Search all files for a test card', 'You do not know each copy', 2, '@search', '@know'],
      ['Mask the answer too', 'A model can repeat it', 3, '@answer', '@repeat'],
      ['Use one short form everywhere', 'Two halves make a number', 4, '@form', '@halves'],
      ['Delete the old logs', 'The new mask is too late there', 5, '@delete', '@mask']]],
      ['Do not', '#F6E9E3', [
      ['Hide it only on the screen', 'The copies are already there', 7, '@screen', '@copies'],
      ['Cut a text before the mask', 'It cannot find half a number', 8, '@cut', '@half'],
      ['Hide each long number', 'People need order numbers', 9, '@long', '@people']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 6 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? 6 : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 15: the path of the message, and the task
  S[15] = function () {
    var s = '', X = 96, TY = 430, at = function (x, y) { return { x: x, y: y, z: 0, rx: -14, ry: -4 }; }, BL = [['m', 'Message', 'sky', 170, 78, 1, '@message', 190, 226], ['k', 'Mask', 'violet', 150, 126, 2, '@mask', 430, 226], ['p', 'Prompt ' + SH, DARK, 270, 48, 3, '@prompt', 720, 130], ['l', 'Log ' + SH, DARK, 270, 48, 3, '@log', 720, 194], ['t', 'Trace ' + SH, DARK, 270, 48, 3, '@trace', 720, 258], ['a', 'Answer ' + SH, DARK, 270, 48, 3, '@answer', 720, 322], ['v', 'Vault', 'slate', 200, 140, 4, '@vault', 1060, 226]];
    var SG = { m: 'message', k: 'guardrail', p: 'prompt', l: 'log', t: 'trace', a: 'answer', v: 'secret' };
    s += v.scene(v.shade('g15g', 1100, 60, .1) + BL.map(function (b) { return v.solid('g15' + b[0], k.signed(SG[b[0]], b[1], 28), b[3], b[4], b[2], { d: 46, fs: 26, r: 15 }); }).join(''), { on: 0 }, 'g15', [2600, '50% 30%']);
    s += w.ar('M286,226 H324', [338, 226], { on: 2, wait: '@mask' }) + [130, 194, 258, 322].map(function (y, i) { return w.ar('M516,226 C544,226 536,' + y + ' 554,' + y, [568, y], { on: 3, wait: ['@prompt', '@log', '@trace', '@answer'][i] }); }).join('') + part(label(352, 128, 'Only numbers that pass'), { on: 2, now: ['2@pass'], wait: '@pass' }) + part(label(1060, 330, 'No key for an agent'), { on: 4, now: ['4@key', '4@agent'], wait: '@agent' });
    s += part(k.paper(X, TY, 1088, 200, 'Your turn: find the copies in your own app', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Send a test card number', 'A public one, not a real one', 5, '@send', '@public'], ['Search for it', 'Logs, traces, test data', 6, '@search', '@logs'], ['Clean each file', 'That still has it', 7, '@file', '@clean']].forEach(function (q, i) { var x = X + 26 + [0, 380, 740][i]; s += t.num(x + 16, TY + 102, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 110, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 150, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, dy: 2, go: t.act(7, [{ id: 'g15g', at: function () { return { x: 640, y: 372, z: -220 }; } }].concat(BL.map(function (b) { var q = at(b[7], b[8]), m = {}; m[b[5]] = function () { return v.drop(q, L(b[5], b[6], 0), 620, 110); }; return { id: 'g15' + b[0], at: function (n) { return n >= b[5] && q; }, m: m }; }))) };
  };
})();
