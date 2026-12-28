/* Steps 9 to 15: similar but no answer, the number of a chunk, eight questions, how many chunks fit, when to build it, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4';

  // step 9: the same wall. These chunks jump over it, but none has the word
  S[9] = function () {
    var s = '', X = 96, W = 1088, P = { x: 640, y: 250, rx: -14, ry: -6 }, SC = ['0.59', '0.55', '0.53', '0.53'], WALL = v.on(P, { x: -126, y: 14, z: -10 }), FLOOR = v.on(P, { x: 0, y: 92, z: 0 }), MOD = v.on(P, { x: 420, y: 6, z: 0 });
    var before = function (i) { return v.on(P, { x: -236 - i * 86, y: 44, z: 0 }); }, over = v.on(P, { x: -126, y: -124, z: 10 }), after = function (i) { return v.on(P, { x: 272 - i * 86, y: 44, z: 0 }); }, w2 = L(2, '@pass', -700);
    s += v.says(96, 98, ['Do you accept', 'Bitcoin?'], { on: 1, now: [], wait: '@do' }, { size: 25, tail: 36 });
    s += v.scene(v.solid('g9f', '', 1040, 20, 'slate', { d: 90, r: 9 }) + v.solid('g9m', t.over('llm', 'Model', 50), 190, 132, t.ICE, { d: 80, fs: 28, r: 22 }) + v.solid('g9w', '0.5', 104, 170, 'blue', { d: 90, fs: 32, r: 14 }) + SC.map(function (q, i) { return v.solid('g9c' + i, q, 80, 76, 'sand', { d: 24, fs: 25, r: 13 }); }).join(''), { on: 0 }, 'g9', [2400, '50% 25%']);
    s += part(label(800, 128, 'No chunk says Bitcoin'), { on: 3, now: ['3@word', '3@bitcoin'], wait: '@bitcoin' });
    s += w.term(X, 396, 640, 148, 'The small model', { on: 4, now: ['4@test'], wait: 0 }) + w.cmd(X + 12, 466, 616, 'No, Acme BillPay does not accept Bitcoin. …', { on: 4, now: ['4@wrote'], wait: '@wrote' }, 1) + w.cmd(X + 12, 508, 616, nb('Expected: I don’t know based on …'), { on: 4, wait: L(4, '@wrote') + 900 }) + w.note(X, 576, 'Real run (qwen3.5:4b), two times the same', { on: 4, wait: '@wrote' });
    s += t.duo(764, 396, 420, 'It is a guess', 'No page says it', { on: 5, now: ['5@guess'], wait: '@guess' }, BAD, 0, { on: 5, wait: '@page' }) + t.duo(764, 510, 420, 'Test such questions', 'And read each answer', { on: 6, now: ['6@test'], wait: '@test' }, GREEN, 0, { on: 6, wait: '@read' });
    return { s: s, go: t.act(6, [{ id: 'g9f', at: function () { return FLOOR; } }, { id: 'g9m', at: function () { return MOD; }, m: { 3: function () { var a = L(3, '@model', 0); return [[0, MOD], [a, MOD, v.IO], [a + 280, mix(MOD, { y: MOD.y - 14, z: 40 }), v.IO], [a + 700, MOD]]; } } }, { id: 'g9w', at: function () { return WALL; } }].concat(SC.map(function (q, i) { return { id: 'g9c' + i, at: function (n) { return n > 1 ? after(i) : n === 1 && before(i); }, m: { 1: function () { return v.slide(before(i), L(1, '@harder', 0) + i * 160, 700, -300); }, 2: function () { var a = w2 + i * 330; return [[0, before(i)], [a, before(i), 'cubic-bezier(.3,.1,.5,1)'], [a + 420, mix(over, { x: over.x - 30 }), 'cubic-bezier(.5,0,.8,.6)'], [a + 820, after(i), v.OUT], [a + 900, mix(after(i), { y: after(i).y - 6 }), 'ease-in'], [a + 980, after(i)]]; } } }; }))) };
  };

  // step 10: the list of the code is a tray. The number seven has no place in it
  S[10] = function () {
    var s = '', X = 96, W = 1088, TW = 560, P = { x: 392, y: 378, rx: -14, ry: -7 }, at = function (i) { return v.on(P, { x: -TW / 2 + 82 + i * 132, y: 0, z: -14 }); }, N1 = { x: 236, y: 188, z: 20, rx: -10 }, N7 = { x: 376, y: 188, z: 20, rx: -10 }, F7 = { x: 600, y: 488, z: 30, rx: -10, rz: 0, s: .84 }, w3 = L(3, '@name', 0), top = v.on(P, { x: 60, y: -92, z: 10 });
    s += w.txt(X, 128, 'The numbers in the answer', { on: 0, now: ['1@number'] }, B) + w.txt(X, 280, 'The list of your code', { on: 4, now: ['4@list', '5@list'], wait: '@code' }, B);
    s += v.scene(v.glass('g10w', TW, 116, '', { d: 74, r: 22, e: 7 }) + [1, 2, 3, 4].map(function (n) { return v.solid('g10b' + n, 'Chunk ' + n, 122, 84, 'sand', { d: 40, fs: 24, r: 13 }); }).join('') + v.solid('g10n', '[1]', 112, 76, 'sky', { d: 26, fs: 30, r: 14 }) + v.solid('g10s', '[7]', 112, 76, 'sky', { d: 26, fs: 30, r: 14 }) + v.solid('g10x', '[7]', 112, 76, 'clay', { d: 26, fs: 30, r: 14 }), { on: 0 }, 'g10', [2400, '35% 40%']);
    s += t.duo(740, 118, 444, 'A model writes a number', 'Like each other word', { on: 2, now: ['2@model'], wait: '@model' }, EDGE, 0, { on: 2, wait: '@same' }) + t.duo(740, 236, 444, 'It can name chunk 7', 'You sent only four', { on: 3, now: ['3@seven'], wait: '@seven' }, BAD, 0, { on: 3, wait: '@sent' }) + t.duo(740, 354, 444, 'Print from your list', 'Never from the answer', { on: 5, now: ['5@print'], wait: '@print' }, GREEN, 0, { on: 5, wait: '@never' });
    s += w.ide(X, 540, W, 88, 'check_cites.py', { on: 6, now: ['6@list'], wait: 0 }) + w.src(X + 12, 604, W - 24, 1, 'made_up = [n ' + C.k('for') + ' n ' + C.k('in') + ' cited ' + C.k('if') + ' ' + C.k('not') + ' ' + C.n('1') + ' &lt;= n &lt;= ' + C.f('len') + '(hits)]', { on: 6, now: ['6@number', '6@warning'], wait: '@number' });
    var dive = function () { var a = L(6, '@number', 0); return [[0, N7], [a, N7, v.IO], [a + 600, top]]; };
    return { s: s, go: t.act(6, [{ id: 'g10w', at: function (n) { return n > 3 && P; }, m: { 4: function () { return v.slide(P, L(4, '@code', 0), 700, -200); } } }].concat([0, 1, 2, 3].map(function (i) { return { id: 'g10b' + (i + 1), at: function (n) { return n > 3 && at(i); }, m: { 4: function () { return v.drop(at(i), L(4, '@sent', 0) + i * 190, 560, 36); }, 5: function () { var q = at(i), a = L(5, '@sources', 0) + i * 120; return [[0, q], [a, q, v.IO], [a + 240, mix(q, { y: q.y - 16, z: q.z + 34 }), v.IO], [a + 600, q]]; } } }; })).concat([
      { id: 'g10n', at: function (n) { return n > 0 && N1; }, m: { 1: function () { return v.drop(N1, L(1, '@number', 0), 600, 90); } } },
      { id: 'g10s', at: function (n) { return n > 2 && n < 6 && N7; }, m: { 3: function () { return v.drop(N7, L(3, '@seven', 0), 600, 90); }, 6: function () { return dive().concat([[L(6, '@number', 0) + 640, mix(top, { o: 0 })]]); } } },
      { id: 'g10x', at: function (n) { return n > 5 && F7; }, m: { 6: function () { var a = L(6, '@number', 0) + 560; return t.comes(top, a, [[a + 700, F7, v.OUT], [a + 830, mix(F7, { y: F7.y - 10 }), v.IN], [a + 960, F7]]); } } }
    ])) };
  };

  // step 11: the eight questions, and the last line of the terminal
  S[11] = function () {
    var s = '', X = 96, W = 762, Y = 104, H = 46, R = 882, RW = 302, Q8 = [['When does AutoPay run?', 'autopay.md'], ['Can I pay … with another credit card?', 'payment-methods.md'], ['I paid at 9 pm … Is that late?', 'cutoff-times.md'], ['How much is the late fee?', 'late-fees.md'], ['Can I cancel a payment …?', 'scheduled-payments.md'], ['My payment bounced. …', 'failed-payments.md'], ['Someone … asked for my PIN. …', 'security.md'], ['Who won the 1998 World Cup?', 'No page']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (54 + 8 * H + 8) + '" rx="12"/><path d="M' + X + ',' + (Y + 50) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(X + 24, Y + 34, 'A known question', B) + text(X + 438, Y + 34, 'Its page', B), KP({ on: 0, now: [] }));
    s += Q8.map(function (q, i) { var y = Y + 54 + i * H + H / 2; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 20) + '" width="' + (W - 20) + '" height="40" rx="8"/>' + text(X + 24, y + 8, q[0]), KP({ on: 1, now: i === 7 ? ['3@world', '5@world'] : ['3@seven'], wait: L(1, '@whole') + i * 140 })) + w.txt(X + 438, y + 8, q[1], { on: 2, wait: L(2, '@page') + i * 90 }, { c: 'k' }) + w.ok(X + W - 26, y, { on: 6, wait: L(6, '@all') + i * 90 }); }).join('');
    s += t.duo(R, 104, RW, 'A real question misses', 'Its score is too low', { on: 4, now: ['4@miss'], wait: '@miss' }, BAD, 0, { on: 4, wait: '@low' }) + t.duo(R, 222, RW, 'Football finds a page', 'The minimum is too low', { on: 5, now: ['5@cup'], wait: '@cup' }, BAD, 0, { on: 5, wait: '@minimum' });
    s += w.term(R, 340, RW, 122, 'Terminal', { on: 6, now: ['6@run'], wait: 0 }) + w.cmd(R + 12, 420, RW - 24, '8/8 cases passed', { on: 6, now: ['6@pass'], wait: '@pass' });
    s += t.duo(X, 550, 1088, 'A pass checks only the search', 'Read each answer too', { on: 7, now: ['7@pass'], wait: '@pass' }, NAVY, 0, { on: 7, wait: '@reads' });
    return { s: s, dy: -2 };
  };

  // step 12: the limit of one call as a tray: four chunks, then twenty
  S[12] = function () {
    var s = '', X = 96, W = 1088, Z = W / 4096, TW = 1088, P = { x: 640, y: 254, rx: -15, ry: -4 }, G = 185, RUL = 130, at = function (i) { return v.on(P, { x: -TW / 2 + 12 + (RUL + i * G) * Z + G * Z / 2 + 42, y: 0, z: -16 }); }, FR = function (i) { return { x: 160 + i * 74, y: 392, z: 30, rx: -14, rz: 0, s: .9 }; }, RP = v.on(P, { x: -TW / 2 + 36, y: 0, z: -16 }), i, list = [], html = v.glass('g12w', TW, 116, '', { d: 74, r: 22, e: 7 }) + v.solid('g12r', v.icon('doc', 26, '#4B3A78').replace('margin-left:auto', ''), 48, 86, 'violet', { d: 44, r: 11 });
    s += w.txt(X, 156, 'The limit of a small server: 4,096 tokens', { on: 2, now: ['2@limit'], wait: '@server' }, B);
    list.push({ id: 'g12w', at: function (n) { return n > 0 && P; }, m: { 1: function () { return [[0, mix(P, { ry: -30, z: -140, o: 0 })], [200, mix(P, { ry: -30, z: -140 }), v.OUT], [1300, P]]; } } }, { id: 'g12r', at: function (n) { return n > 0 && RP; }, m: { 1: function () { return v.drop(RP, 1100, 600, 130); } } });
    var w4 = L(4, '@twenty', 0), w5 = L(5, '@cut', 0);
    for (i = 0; i < 20; i++) (function (i) {
      var N = at(i), M = mix(at(i + 0), {}), cut = i < 3, sft = i > 18; html += v.solid('g12c' + i, i + 1, G * Z - 7, 86, 'sand', { d: 44, fs: 23, r: 10 }) + (cut ? v.solid('g12x' + i, i + 1, G * Z - 7, 86, 'clay', { d: 44, fs: 24, r: 10 }) : '');
      var m = {}; if (i < 4) m[1] = function () { return v.drop(N, L(1, '@four', 0) + i * 200, 600, 140); }; else m[4] = function () { return v.slide(N, w4 + (i - 4) * 90, 560, 260); };
      if (cut) m[5] = function () { return t.goes(N, w5 + i * 220); };
      list.push({ id: 'g12c' + i, at: function (n) { return (i < 4 ? n > 0 : n > 3) && !(cut && n > 4) && N; }, m: m });
      if (cut) list.push({ id: 'g12x' + i, at: function (n) { return n > 4 && FR(i); }, m: { 5: function () { var a = w5 + i * 220; return t.comes(N, a, v.fall(N, FR(i), 0, 900).slice(1).map(function (q) { return [q[0] + a + 140, q[1], q[2]]; })); } } });
    })(i);
    s += v.scene(html, { on: 0 }, 'g12', [2600, '50% 35%']) + part(label(0, 392, 'Cut, and no warning', null, { left: 420 }), { on: 5, now: ['5@cut', '5@warning'], wait: '@cut' });
    s += [['4 chunks', 'About 800 tokens', 'It fits', 3, '@four', '@eight', '@fit', GREEN], ['20 chunks', 'About 4,000 tokens', 'Too close to the limit', 4, '@twenty', '@thousand', '@limit', BAD]].map(function (r, i) { var y = 440 + i * 62; return part('<rect class="hl" x="90" y="' + (y - 4) + '" width="1100" height="64" rx="12"/><rect class="sheet" x="96" y="' + y + '" width="1088" height="56" rx="12"/>' + text(124, y + 36, r[0], B), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + w.txt(400, y + 36, r[1], { on: r[3], now: [r[3] + r[5]], wait: r[5] }) + w.txt(1156, y + 36, r[2], { on: r[3], wait: r[6] }, { a: 'end', s: i ? w.BAD.s : w.G.s }); }).join('');
    s += t.duo(X, 576, 1088, 'Raise the limit of the server first', 'Then send more chunks', { on: 6, now: ['6@raise'], wait: '@raise' }, NAVY, 0, { on: 6, wait: '@send' });
    return { s: s, dy: -26, go: t.act(6, list) };
  };

  // step 13: three questions from top to bottom, and the best choice at the right
  S[13] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Is the answer in a long text?', 'Help pages, contracts, notes', 'Yes', 'A search and a model', 'Send the best chunks', 2, 3, '@help', '@search', '@best', GREEN],
      ['Is it one value of one customer?', 'The amount of a bill', 'Yes', 'Ask the database', 'No help page has it', 4, 5, '@amount', '@ask', '@page', NAVY],
      ['Only a few short pages?', 'They fit into one prompt', 'Yes', 'Send all of them', 'No search', 6, 7, '@short', '@put', '@search', GREEN]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['No', 'No'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 14: two columns. Each rule has its reason under it
  S[14] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Number each chunk, name its page', 'A person must find it', 2, '@give', '@person'],
      ['Refuse in code first', 'It works each time', 3, '@refuse', '@works'],
      ['Use one exact sentence', 'Then you can count refusals', 4, '@use', '@count'],
      ['Test a similar question', 'With no answer: models guess', 5, '@test', '@guess']]],
      ['Do not', '#F6E9E3', [
      ['Print sources of the model', 'It can invent a number', 7, '@print', '@invent'],
      ['Send many chunks to a small server', 'It can cut them', 8, '@send', '@cut'],
      ['Trust a passed search test alone', 'The answer can be wrong', 9, '@trust', '@wrong']]]];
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

  // step 15: the whole path as solid blocks, and the task
  S[15] = function () {
    var s = '', X = 96, TY = 424, SG = { q: 'question', s: 'find', m: 'guardrail', p: 'prompt', l: 'llm', a: 'answer' }, ST = [['q', 'Question', 'sky', 1, 1], ['s', 'Search', t.ICE, 2, '@search'], ['m', 'Minimum', 'blue', 2, '@minimum'], ['p', 'Prompt', 'violet', 3, '@prompt'], ['l', 'Model', t.ICE, 3, '@model'], ['a', 'Answer', 'mint', 4, '@answer']], xs = function (i) { return X + 74 + i * 188; }, at = function (i) { return { x: xs(i), y: 176, z: 0, rx: -16, ry: -3 }; }, ARO = [0, 1, 2, 3, 4];
    s += v.scene(v.shade('g15g', 1160, 60, .1) + ST.map(function (b) { return v.solid('g15' + b[0], t.over(SG[b[0]], b[1], 34), 150, 92, b[2], { d: 54, fs: 24, r: 16 }); }).join(''), { on: 0 }, 'g15', [2600, '50% 25%']);
    s += ARO.map(function (i) { return w.ar('M' + (xs(i) + 84) + ',180 H' + (xs(i) + 92), [xs(i) + 102, 180], { on: 1, wait: 400 + i * 200 }); }).join('');
    s += t.duo(X + 60, 280, 330, 'No good chunk', 'The code refuses', { on: 2, now: ['2@stops'], wait: '@stops' }, BAD) + t.duo(X + 410, 280, 320, 'Three parts', 'Rules, chunks, question', { on: 3, now: ['3@rules'], wait: '@rules' }, NAVY) + t.duo(X + 750, 280, 338, 'Real sources', 'From your own list', { on: 4, now: ['4@sources'], wait: '@sources' }, GREEN);
    s += part(k.paper(X, TY, 1088, 206, 'Your turn: one bot or search of your own', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Open a bot', 'Or a search', 5, '@open', '@search'], ['Ask what no page says', 'Read what it answers', 6, '@ask', '@read'], ['Find the printed sources', 'Where do they come from?', 7, '@find', '@come']].forEach(function (q, i) { var x = X + 26 + [0, 290, 660][i]; s += t.num(x + 16, TY + 104, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 112, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 152, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, dy: 6, go: t.act(7, [{ id: 'g15g', at: function () { return { x: 640, y: 250, z: -120 }; } }].concat(ST.map(function (b, i) { var q = at(i), m = { 1: function () { return v.drop(q, 100 + i * 200, 620, 120); } }; if (i) m[b[3]] = function () { var a = L(b[3], b[4], 0); return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - 18, z: 36 }), v.IO], [a + 640, q]]; }; return { id: 'g15' + b[0], at: function (n) { return q; }, m: m }; }))) };
  };
})();
