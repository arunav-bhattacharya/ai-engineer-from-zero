/* Steps 9 to 16: what the loop cannot repair, the graph, the layers, the test of the check, the sentence, which part, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.o14, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  function track(id, B, y, H, W0, wd) { // solid blocks on one line. B: [name, colour, beat, word]
    var n = B.length, st = 1088 / n, xs = function (i) { return 96 + st * i + st / 2; }, q = function (i) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -4 }; };
    return { xs: xs, q: q, s: v.scene(v.shade(id + 'g', 1100, 60, .1) + B.map(function (b, i) { return v.solid(id + 'b' + i, b[0], W0, H, b[1], { d: 62, fs: 29, r: 18 }); }).join(''), { on: 0 }, id, [2600, '50% 25%']) + B.slice(1).map(function (b, i) { return w.ar('M' + (xs(i) + W0 / 2 + 14) + ',' + (y + 2) + ' H' + (xs(i + 1) - W0 / 2 - 24), [xs(i + 1) - W0 / 2 - 10, y + 2], { on: b[2], wait: b[3] }); }).join(''),
      go: [{ id: id + 'g', at: function () { return { x: 640, y: y + H / 2 + 30, z: -220 }; } }].concat(B.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 120); }; return { id: id + 'b' + i, at: function (nn) { return nn >= b[2] && q(i); }, m: m }; })) };
  }

  // an empty place for a block that comes later
  var hole = function (x, y, W, H) { return '<rect class="hl" x="' + (x - W / 2 - 6) + '" y="' + (y - H / 2 - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="23"/><rect x="' + (x - W / 2) + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="18" fill="#F6F8FC" stroke="#A9B7D0" stroke-width="2" stroke-dasharray="8 7"/>'; };

  // step 9: ten runs without the names, ten runs with them
  S[9] = function () {
    var s = '', X = 96, PAT = ['FFFFFFFFFF', 'TTTTTTTTTT'], ROW = [[4, '@ten', 278], [5, '@runs', 398]], html = '', list = [];
    ROW.forEach(function (r, j) { for (var i = 0; i < 10; i++) (function (i) { var q = { x: 496 + i * 72, y: r[2], z: 0, rx: -14, ry: -4 }, id = 'g9r' + j + i, m = {}; html += v.solid(id, '', 58, 66, PAT[j][i] === 'T' ? 'mint' : 'clay', { d: 42, r: 13 }); m[r[0]] = function () { return v.drop(q, L(r[0], r[1], 0) + i * 110, 480, 100); }; list.push({ id: id, at: function (n) { return n >= r[0] && q; }, m: m }); })(i); });
    s += v.scene(html, { on: 0 }, 'g9', [2600, '55% 40%']) + t.duo(X, 104, 1088, 'The loop repairs the same fault again and again', 'The contract permits two names: get_payment_status, get_bill', { on: 1, now: ['1@repairs', '2@names'], wait: '@repairs' }, NAVY, 0, { on: 2, wait: '@contract' });
    s += w.txt(X, 262, 'Names not in the prompt', { on: 3, now: ['3@prompt'], wait: '@prompt' }, B) + w.txt(X, 294, 'Wrong sources: 10 of 10', { on: 4, now: ['4@ten'], wait: '@sources' }, { s: w.BAD.s }) + w.txt(X, 382, 'Names in the prompt', { on: 5, now: ['5@prompt'], wait: '@prompt' }, B) + w.txt(X, 414, 'Wrong sources: 0 of 10', { on: 5, now: ['5@ten'], wait: '@ten' }, w.G) + w.note(X, 468, 'Real runs: qwen3.5:4b, at most three attempts each', { on: 4, wait: '@ten' });
    s += t.duo(X, 494, 1088, 'The same message again and again?', 'Repair the prompt, and not each answer', { on: 6, now: ['6@same', '6@prompt'], wait: '@same' }, GREEN, 0, { on: 6, wait: '@prompt' });
    return { s: s, go: t.act(6, list) };
  };

  // step 10: steps and arrows
  S[10] = function () {
    var s = '', X = 96, W = 1088, T = track('g10', [['Read the payment', 'sky', 2, '@payment'], ['Read the bill', 'sky', 2, '@bill'], ['Write the answer', t.ICE, 2, '@write']], 196, 108, 290);
    s += w.txt(X, 122, 'The graph: steps, and their order', { on: 0, now: ['1@graph'] }, B) + [0, 1, 2].map(function (i) { return part(hole(T.xs(i), 196, 290, 108), KP({ on: 1, off: '2@' + ['payment', 'bill', 'write'][i], now: ['1@steps'], wait: L(1, '@steps') + i * 170 })) + (i ? w.ar('M' + (T.xs(i - 1) + 159) + ',198 H' + (T.xs(i) - 169), [T.xs(i) - 155, 198], { on: 1, now: ['1@order'], wait: L(1, '@order') + (i - 1) * 250 }) : ''); }).join('') + T.s + [['PAY-0043', 0, 2, '@payment'], ['BILL-1002', 1, 3, '@arrow'], ['Metro Water, $41.75', 2, 3, '@result']].map(function (q) { return part(label(T.xs(q[1]), 312, q[0]), { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('');
    s += t.duo(X, 366, 530, 'Each arrow brings a result', 'A step waits until it has all of them', { on: 3, now: ['3@arrow', '4@starts'], wait: '@arrow' }, NAVY, 0, { on: 4, wait: '@all' }) + t.duo(X + 558, 366, 530, 'One more box', 'One more place for a fault', { on: 5, now: ['5@box'], wait: '@box' }, BAD, 0, { on: 5, wait: '@fault' });
    s += t.duo(X, 476, 530, 'A small contract for each box', 'So you find the box with the fault', { on: 5, now: ['5@contract'], wait: '@give' }, GREEN, 0, { on: 5, wait: '@contract' }) + t.duo(X + 558, 476, 530, 'Many agents need no graph', 'One box with a loop is enough', { on: 6, now: ['6@many'], wait: '@many' }, EDGE, 0, { on: 6, wait: '@one' });
    return { s: s, go: t.act(6, T.go) };
  };

  // step 11: five layers, one on the other
  S[11] = function () {
    var s = '', X = 96, LY = [['Contract', 'slate', 2, '@contract', 'document'], ['Checks', 'mint', 2, '@checks', 'test'], ['Loop', 'blue', 3, '@loop', 'restart'], ['Graph', 'violet', 4, '@graph', 'pipeline'], ['Gate', 'sand', 5, '@gate', 'approval']], q = function (i) { return { x: 300, y: 540 - i * 92, z: 0, rx: -20, ry: -14 }; };
    s += v.scene(v.shade('g11s', 520, 70, .13) + LY.map(function (b, i) { return v.solid('g11b' + i, k.signed(b[4], b[0], 34), 330, 76, b[1], { d: 170, fs: 33, r: 18 }); }).join(''), { on: 0 }, 'g11', [2600, '30% 50%']);
    s += LY.map(function (b, i) { return part(hole(300, 540 - i * 92, 330, 72), KP({ on: 1, off: b[2] + b[3], now: [], wait: L(1, '@order') + i * 160 })); }).join('');
    s += [['5', 'A person says yes', 'Where a fault is expensive', 5, '@person', '@expensive', BAD], ['4', 'Only if a step must wait', 'For the result of another step', 4, '@only', '@wait', EDGE], ['3', 'It needs a message', 'And a check writes the message', 3, '@needs', '@message', NAVY], ['2', 'Faults that you really saw', 'Not faults that you imagine', 2, '@faults', '@saw', GREEN], ['1', 'One task, from start to end', 'What done means', 2, '@one', '@contract', EDGE]].map(function (r, i) { return t.num(582, 148 + i * 97, r[0], { on: 1, wait: L(1, '@order') + (4 - i) * 160 }) + t.duo(614, 102 + i * 97, 570, r[1], r[2], { on: r[3], now: [r[3] + r[4]], wait: r[4] }, r[6], 0, { on: r[3], wait: r[5] }); }).join('');
    s += w.note(614, 606, 'Advice from people who build agents, not a tested law', { on: 6, wait: '@advice' });
    return { s: s, dy: -2, go: t.act(6, [{ id: 'g11s', at: function () { return { x: 300, y: 606, z: -160 }; } }].concat(LY.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 680, 180); }; return { id: 'g11b' + i, at: function (n) { return n >= b[2] && q(i); }, m: m }; }))) };
  };

  // step 12: two trays, twenty good and twenty bad answers
  S[12] = function () {
    var s = '', TW = 520, CX = [356, 924], P = CX.map(function (x) { return { x: x, y: 244, rx: -16, ry: -5 }; }), html = '', list = [], K = [14, 8], N = [3, 4], hw = [['@accepted', '@stopped'], ['@stopped', '@passed']];
    s += [['20 good answers', ['2@good']], ['20 bad answers', ['2@bad']]].map(function (q, j) { return w.txt(CX[j], 132, q[0], { on: 2, now: q[1], wait: j ? '@bad' : '@good' }, mid); }).join('');
    P.forEach(function (C0, j) {
      html += v.shade('g12s' + j, 540, 60, .1) + v.glass('g12w' + j, TW, 150, '', { d: 76, r: 25, e: 7 }); list.push({ id: 'g12s' + j, at: function () { return { x: CX[j], y: 346, z: -200 }; } }, { id: 'g12w' + j, at: function () { return C0; } });
      for (var i = 0; i < 20; i++) (function (i) { var q = v.on(C0, { x: -TW / 2 + 47 + (i % 10) * 47.3, y: i < 10 ? -30 : 30, z: -16 }), id = 'g12t' + j + '_' + i, ok = i < K[j], m = {}, z = {}; html += v.solid(id, '', 40, 48, 'slate', { d: 34, r: 10 }) + v.solid(id + 'c', '', 40, 48, ok ? 'mint' : 'clay', { d: 34, r: 10 });
        m[2] = function () { return v.drop(q, L(2, j ? '@bad' : '@good', 0) + i * 40, 440, 90); }; var ti = function () { return L(N[j], hw[j][ok ? 0 : 1], 0) + (ok ? i : i - K[j]) * 60; }; m[N[j]] = function () { return t.goes(q, ti()); }; z[N[j]] = function () { return t.comes(q, ti(), [[ti() + 300, q]]); };
        list.push({ id: id, at: function (n) { return n > 1 && n < N[j] && q; }, m: m }, { id: id + 'c', at: function (n) { return n >= N[j] && q; }, m: z }); })(i);
    });
    s += t.duo(290, 392, 700, 'The bill is from Metro Water', 'The answer: “Pay $41.75 to City Power”', { on: 1, off: 2, now: ['1@wrong'], wait: '@check' }, BAD) + part(label(640, 532, 'The check said yes'), { on: 1, off: 2, now: ['1@yes'], wait: '@yes' });
    s += v.scene(html, { on: 0 }, 'g12', [2600, '50% 30%']);
    s += t.duo(96, 380, 520, '14 accepted, 6 stopped', 'Only because of their format', { on: 3, now: ['3@fourteen', '3@six'], wait: '@fourteen' }, EDGE, 0, { on: 3, wait: '@format' }) + t.duo(664, 380, 520, '8 stopped, 12 passed', 'These twelve go to the customer', { on: 4, now: ['4@eight', '4@twelve'], wait: '@eight' }, BAD, 0, { on: 4, wait: '@twelve' });
    s += t.duo(96, 490, 520, 'Fields', 'Status, amount: the check reads them', { on: 5, now: ['5@fields', '6@fields'], wait: '@fields' }, GREEN, 0, { on: 5, wait: '@status' }) + t.duo(664, 490, 520, 'A sentence for the customer', '“Pay $41.75 to City Power”', { on: 5, now: ['5@sentence', '6@sentence'], wait: '@sentence' }, BAD, 0, { on: 6, wait: '@twelve' }) + w.note(96, 612, 'Green: the check was right. Our own small set: verifier_grid.py', { on: 2, wait: '@forty' });
    return { s: s, go: t.act(6, list) };
  };

  // step 13: the twelve, a small check, a judge
  S[13] = function () {
    var s = '', X = 96, html = '', list = [], q = function (i) { return { x: 142 + i * 90.6, y: 188, z: 0, rx: -14, ry: -4 }; }, T3 = ['City<br>Power', 'A date', '$5'];
    for (var i = 0; i < 12; i++) (function (i) { html += v.solid('g13a' + i, '', 76, 84, 'clay', { d: 46, r: 14 }); list.push({ id: 'g13a' + i, at: function (n) { return !(i < 3 && n > 2) && q(i); }, m: i < 3 ? { 3: function () { return t.goes(q(i), L(3, i ? '@three' : '@city', 0) + i * 160); } } : {} }); if (i < 3) { html += v.solid('g13b' + i, T3[i], 82, 84, 'mint', { d: 46, fs: i ? 22 : 21, r: 14 }); list.push({ id: 'g13b' + i, at: function (n) { return n > 2 && q(i); }, m: { 3: function () { var a = L(3, i ? '@three' : '@city', 0) + i * 160; return t.comes(q(i), a, [[a + 260, mix(q(i), { y: 170, z: 24 }), v.IO], [a + 640, q(i)]]); } } }); } })(i);
    s += w.txt(X, 124, 'The twelve bad answers that passed', { on: 0, now: ['1@sentence'] }, B) + v.scene(html, { on: 0 }, 'g13', [2600, '50% 28%']);
    s += t.duo(X, 268, 530, 'A small check in code', 'Is each fact from the tools?', { on: 1, now: ['1@check', '2@company'], wait: '@check' }, NAVY, 0, { on: 2, wait: '@company' }) + t.duo(X + 558, 268, 530, '3 of 12 stopped', 'No good answer stopped', { on: 3, now: ['3@three'], wait: '@three' }, GREEN, 0, { on: 3, wait: '@good' });
    s += t.duo(X, 378, 1088, 'The judge', 'A second model that reads and understands the full text', { on: 4, now: ['4@judge'], wait: '@judge' }, EDGE, 0, { on: 4, wait: '@second' });
    s += t.duo(X, 488, 530, '15 to 19 of 20 bad answers stopped', 'Some still passed', { on: 5, now: ['5@together', '6@bad'], wait: '@first' }, NAVY, 0, { on: 6, wait: '@bad' }) + t.duo(X + 558, 488, 530, '11 to 13 of 20 good ones accepted', 'Each check has a price', { on: 6, now: ['6@good', '7@price'], wait: '@good' }, BAD, 0, { on: 7, wait: '@price' }) + w.note(X, 610, 'The first check and the judge, three real runs: qwen3.5:4b', { on: 5, wait: '@runs' });
    return { s: s, go: t.act(7, list) };
  };

  // step 14: three questions from top to bottom, and the best choice at the right
  S[14] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Does the model use tools?', 'For example, it reads a bill', 'Yes', 'A harness', 'With a limit for each call', 2, 3, '@tools', '@harness', '@limit', GREEN],
      ['Can the model repair the fault?', 'Your check names the fault', 'Yes', 'A loop', 'With a fixed number of attempts', 4, 5, '@repair', '@loop', '@fixed', GREEN],
      ['Must one step wait?', 'For the result of another step', 'Yes', 'A graph', 'Boxes and arrows', 6, 7, '@wait', '@graph', '@graph', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: 1, now: [r[5]], wait: '@three+' + i * 250 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: 1, wait: '@three+' + (i * 250 + 200) });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['Next', 'Next'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 15: two columns. Each rule has its reason under it
  S[15] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Write the contract first', 'Later you only see what you got', 2, '@contract', '@later'],
      ['Test each layer', 'Then add the next one', 3, '@layer', '@next'],
      ['Keep each message', 'It shows which part to repair', 4, '@message', '@shows'],
      ['Mark some answers by hand', 'Test your check with them', 5, '@mark', '@test']]],
      ['Do not', '#F6E9E3', [
      ['Start with the graph', 'You cannot find the step', 7, '@graph', '@cannot'],
      ['Let a loop run without an end', 'Each attempt costs money', 8, '@loop', '@costs'],
      ['Think that accepted is true', 'Only your checks passed', 9, '@accepted', '@checks']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? c[2][0][2] - 1 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? c[2][0][2] - 1 : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 16: the path, and the task
  S[16] = function () {
    var s = '', X = 96, TY = 430, SG = function (n, q) { return k.signed(n, q, 30).replace('align-items:center;gap:8px', 'flex-direction:column;align-items:center;gap:4px;line-height:1.15'); }, T = track('g16', [[SG('document', 'Contract'), 'slate', 2, '@contract'], [SG('settings', 'Harness'), 'sky', 2, '@harness'], [SG('test', 'Check'), 'mint', 3, '@check'], [SG('restart', 'Loop'), 'blue', 3, '@loop'], [SG('pipeline', 'Graph'), 'violet', 3, '@graph']], 206, 104, 170);
    s += T.s + [['What done means', 2, '@done'], ['One attempt', 2, '@attempt'], ['Finds the fault', 3, '@finds'], ['Repairs', 3, '@repairs'], ['The order', 3, '@order']].map(function (q, i) { return part(label(T.xs(i), 330, q[0]), { on: q[1], now: [q[1] + q[2]], wait: q[2] }); }).join('');
    // the wrong answer from the start, large in the middle: the check stops it
    s += part('<rect class="hl hbad" x="313" y="206" width="654" height="112" rx="20"/><rect x="320" y="213" width="640" height="98" rx="16" fill="#F6E9E4" stroke="#C07F6E" stroke-width="2"/>' + text(640, 272, '“Pay $41.75 to City Power”', { a: 'middle', s: 'font-size:32px;font-weight:650' }), KP({ on: 1, off: 2, now: ['1@wrong'], wait: '@wrong' })) + part(k.cross(960, 213) + label(640, 364, 'Stopped by the check'), KP({ on: 1, off: 2, now: ['1@check'], wait: '@pass' }));
    s += part(k.paper(X, TY, 1088, 200, 'Your turn: test the check of your own app', NAVY), KP({ on: 4, now: [], wait: 0 }));
    [['Take ten answers', 'From your own app', 4, '@ten', '@own'], ['Mark each one', 'Good or bad, one reason', 5, '@mark', '@reason'], ['Count the mistakes', 'Of both kinds', 6, '@count', '@both']].forEach(function (q, i) { var x = X + 26 + [0, 340, 710][i]; s += t.num(x + 16, TY + 102, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 110, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 150, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    var sh = T.go[0].at; T.go[0].at = function (n) { return n > 1 && sh(n); };
    return { s: s, go: t.act(6, T.go) };
  };
})();
