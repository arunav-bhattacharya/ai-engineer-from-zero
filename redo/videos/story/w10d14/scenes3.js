/* Steps 14 to 17: the audit log as a chain of codes. Step 14: one line for each decision, and why the line before is in the code. Steps 15 to 17: a chain by hand with the lines 4, 7, 2 and the rule: old code x 3 + line, last digit (labs/w10/chain_steps.py).
   Colours: teal = the value of a line, violet = a code, clay = a changed value */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, w = k.work, n = k.nums, d = k.dw, C = n.C, L = d.L, B = d.B, KP = w.KP, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); }, MB = { a: 'middle', s: B.s }, XV = 268, XC = 402, X0 = 588, Y = [206, 294, 382];
  var red = function (s) { return '<tspan fill="#FFA39A">' + nb(s) + '</tspan>'; };

  // step 14: one line for each decision
  S[14] = function () {
    var s = '', X = 96, T = ['R-0001  pass', 'R-0002  block', 'R-0003  block', 'R-0004  pass'], q = function (i) { return { x: 330, y: 146 + i * 66, z: 0, rx: -14, ry: 0 }; }, SH = { x: 330, y: 398, z: -200 };
    s += v.scene(v.shade('g14g', 560, 60, .1) + T.map(function (x, i) { return v.solid('g14l' + i, x, 450, 54, i === 1 ? 'sky' : t.ICE, { d: 70, fs: 26, r: 13 }); }).join(''), { on: 0 }, 'g14', [2600, '50% 35%']);
    s += t.duo(800, 296, 384, 'What did the guard do?', 'Nobody can write it later', { on: 1, now: ['1@asks', '2@nobody'], wait: '@asks' }, NAVY, 0, { on: 2, wait: '@nobody' }) + part(k.halo(880, 268, 50, 15) + k.draw('Figure', 880, 268, 1.85, { who: 'bank', nr: 3 }) + label(0, 196, 'Auditor', null, { left: 950 }), { on: 1, now: ['1@auditor'], wait: '@auditor' });
    s += [0, 1, 2, 3].map(function (i) { var c = 146 + i * 66; return part(label(696, c + 3, 'Code ' + (i + 1)), { on: 4, now: ['4@hash'], wait: L(4, '@hash') + i * 160 }) + w.ar('M566,' + c + ' H628', [640, c], { on: 4, wait: L(4, '@this') + i * 120 }, C.violet) + (i ? w.ar('M696,' + (c - 45) + ' V' + (c - 30), [696, c - 18], { on: 4, wait: L(4, '@before') + (i - 1) * 160 }, C.violet, { a: 90 }) : ''); }).join('') + w.note(X, 408, 'One line for each decision: a request number, and no message', { on: 3, now: [], wait: '@line' });
    // a code that comes only from its own line
    var y = [506, 574], X1 = [330, 610, 820];
    s += d.sheet(X, 426, 1088, 192, { on: 5, wait: 0 }) + d.tx(120, 452, 'If a code came only from its own line', { on: 5, now: ['5@only'], wait: 0 }, B);
    [['Line 2', 'R-0002  block', 'Code A', 0, C.violet], ['Line 2, changed', 'R-0002  pass', 'Code B', C.clay, C.violet]].forEach(function (r, i) {
      var o = function (z, nw) { return { on: i ? 6 : 5, now: nw ? [(i ? 6 : 5) + z] : [], wait: z }; };
      s += d.tx(120, y[i], r[0], o(i ? '@changes' : '@code#2')) + d.at(X1[1] - 180, y[i], r[1], r[3], o(i ? '@changes' : '@code#2', i), 230, 46) + w.ar('M' + (X1[1] - 52) + ',' + y[i] + ' H' + (X1[1] + 38), [X1[1] + 50, y[i]], o(i ? '@calculates' : '@own')) + d.at(X1[1] + 122, y[i], r[2], r[4], o(i ? '@code' : '@own', 1), 120, 46);
    });
    s += w.ok(X1[1] + 214, y[1], { on: 7, now: [], wait: '@fits' }) + d.tx(X1[1] + 238, y[1], 'It fits', { on: 7, now: [], wait: '@fits' }, B) + part(label(0, y[1], 'Nobody sees it', null, { left: 962 }), { on: 7, now: ['7@nobody'], wait: '@nobody' });
    return { s: s, dy: -8, go: t.act(7, [{ id: 'g14g', at: function (m) { return m > 1 && SH; }, m: { 2: function () { var a = L(2, '@first'); return [[0, mix(SH, { o: 0 })], [a, mix(SH, { o: 0 })], [a + 500, SH]]; } } }].concat(T.map(function (x, i) { var m = { 3: function () { return i ? v.drop(q(i), L(3, '@decision') + i * 200, 560, 60) : [[0, q(0)], [10, q(0)]]; } }; if (!i) m[2] = function () { return v.drop(q(0), L(2, '@first'), 560, 60); }; return { id: 'g14l' + i, at: function (nn) { return nn > (i ? 2 : 1) && q(i); }, m: m }; }))) };
  };

  // the two sheets of steps 15 and 16: the log at the left, the calculation at the right, and the way of a code into the next line
  function board(o, title, wt) {
    return d.sheet(96, 108, 380, 344, o) + d.rule(116, 164, 340, o) + d.tx(120, 138, 'The log', o, B) + d.tx(XV, 138, 'Value', o, MB) + d.tx(XC, 138, 'Code', o, MB) + Y.map(function (y, i) { return d.tx(120, y, 'Line ' + (i + 1), o); }).join('')
      + d.sheet(524, 108, 660, 344, wt) + d.rule(544, 164, 620, wt) + d.tx(548, 138, title, wt, B) + d.tx(1104, 138, 'Last digit', wt, MB);
  }
  // one line of the calculation: old x 3 + val = b, last digit; a = old x 3, small, under its two numbers. w: the words for old, a, val, b, digit
  function calc(r, old, a, val, b, c, col, on, W, oldc) {
    var o = function (i, nw) { return { on: on, now: nw === 0 ? [] : [on + W[i]], wait: W[i] }; }, y = Y[r];
    return d.at(X0, y, old, oldc === undefined ? C.violet : oldc, o(0), 58, 44) + d.sg(X0 + 52, y, '×', o(1, 0)) + d.at(X0 + 102, y, 3, 0, o(1, 0), 54, 44) + part('<path d="M' + (X0 - 29) + ',' + (y + 28) + ' v6 h158 v-6" stroke="#8793AC" stroke-width="2" fill="none"/>', KP(o(2, 0))) + d.tx(X0 + 51, y + 48, a, o(2, 0), MB) + d.sg(X0 + 156, y, '+', o(3, 0)) + d.at(X0 + 210, y, val, col, o(3), 58, 44) + d.sg(X0 + 266, y, '=', o(4, 0)) + d.at(X0 + 324, y, b, 0, o(4), 64, 44) + w.ar('M' + (X0 + 370) + ',' + y + ' H' + (X0 + 466), [X0 + 478, y], o(5, 0)) + d.res(X0 + 520, y, c, { on: on, now: [on + W[5]], wait: W[5] }, 60);
  }
  var into = function (r, o) { var y = Y[r]; return w.ar('M' + (XC + 38) + ',' + y + ' C' + (XC + 88) + ',' + y + ' ' + (XC + 78) + ',' + (y + 88) + ' ' + (XC + 138) + ',' + (y + 88), [XC + 151, y + 88], o, C.violet); };

  // step 15: the chain, by hand
  S[15] = function () {
    var s = board({ on: 0 }, 'The calculation', { on: 1, wait: '@numbers' }), VAL = [4, 7, 2], y = 540, R = [[3, '@four'], [4, '@nine'], [5, '@nine#2']];
    s += VAL.map(function (q, i) { return d.at(XV, Y[i], q, C.teal, { on: 1, now: ['1' + ['@four', '@seven', '@two'][i]], wait: ['@four', '@seven', '@two'][i] }, 72, 46); }).join('') + R.map(function (q, i) { return d.ask(XC, Y[i], { on: 0, off: q[0] + q[1], now: [] }, 72, 46) + d.ask(X0 + 520, Y[i], { on: 1, off: ['3@four', '4@digit', '5@nine#2'][i], now: [], wait: '@numbers' }, 60, 44); }).join('');
    s += d.tx(120, 492, 'Our rule for a new code', { on: 2, now: ['2@rule'], wait: '@rule' }, B) + d.eq(120, y, [{ v: 'old code', c: C.violet, w: 130, o: { now: ['2@old'], wait: '@old' } }, '×', { v: 3, c: 0, w: 60, o: { wait: '@times' } }, '+', { v: 'the line', c: C.teal, w: 120, o: { now: ['2@line'], wait: '@line' } }], { on: 2 }) + w.ar('M520,' + y + ' H566', [580, y], { on: 2, wait: '@keep' }) + d.res(720, y, 'only the last digit', { on: 2, now: ['2@digit'], wait: '@last' }, 250);
    s += calc(0, 0, 0, 4, 4, 4, C.teal, 3, ['@zero', '@zero', '@first#2', '@first#2', '@four', '@four'], 0) + d.at(XC, Y[0], 4, C.violet, { on: 3, now: ['3@four', '6@four'], wait: '@four' }, 72, 46);
    s += into(0, { on: 4, wait: 0 }) + calc(1, 4, 12, 7, 19, 9, C.teal, 4, ['@four', '@three', '@twelve', '@seven', '@nineteen', '@digit']) + d.at(XC, Y[1], 9, C.violet, { on: 4, now: ['4@nine', '6@nine'], wait: '@nine' }, 72, 46);
    s += into(1, { on: 5, wait: 0 }) + calc(2, 9, 27, 2, 29, 9, C.teal, 5, ['@nine', '@three', '@twenty', '@two', '@twenty#2', '@nine#2']) + d.at(XC, Y[2], 9, C.violet, { on: 5, now: ['5@nine#2', '6@nine#2'], wait: '@nine#2' }, 72, 46);
    s += d.tx(120, 602, 'The codes in the log', { on: 6, now: [], wait: '@log' }, B) + [['4', '@four'], ['9', '@nine'], ['9', '@nine#2']].map(function (q, i) { return d.at(420 + i * 84, 602, q[0], C.violet, { on: 6, now: ['6' + q[1]], wait: q[1] }, 66, 44); }).join('');
    return { s: s, dy: 2 };
  };

  // step 16: one changed line
  S[16] = function () {
    k.dir = 'bill-app';
    var s = board({ on: 0 }, 'The check calculates again', { on: 1, wait: 0 }), X = 96;
    s += d.at(XV, Y[0], 4, C.teal, { on: 0, off: '1@five', now: ['1@four'] }, 72, 46) + d.at(XV, Y[0], 5, C.clay, { on: 1, now: ['1@five'], wait: '@five' }, 72, 46) + d.at(XV, Y[1], 7, C.teal, { on: 0, now: [] }, 72, 46) + d.at(XV, Y[2], 2, C.teal, { on: 0, now: [] }, 72, 46);
    s += d.at(XC, Y[0], 4, C.violet, { on: 0, off: '3@five', now: ['1@codes', '2@four'] }, 72, 46) + d.at(XC, Y[0], 5, C.clay, { on: 3, now: ['3@five'], wait: '@five' }, 72, 46) + [1, 2].map(function (i) { return d.at(XC, Y[i], 9, C.violet, { on: 0, now: ['1@codes'].concat(i === 1 ? ['4@nine'] : []) }, 72, 46); }).join('');
    s += [0, 1].map(function (i) { return d.ask(X0 + 520, Y[i], { on: i ? 3 : 1, off: i ? '4@two#2' : '2@five#2', now: i ? ['3@second'] : [], wait: i ? '@what' : '@stay' }, 60, 44); }).join('');
    s += calc(0, 0, 0, 5, 5, 5, C.clay, 2, ['@zero', '@three', '@three', '@five', '@five#2', '@five#2'], 0) + into(0, { on: 4, now: ['5@old'], wait: 0 }) + calc(1, 5, 15, 7, 22, 2, C.teal, 4, ['@five', '@three', '@fifteen', '@seven', '@twenty', '@two#2'], C.clay);
    s += [[0, 2, '3@repairs', '@four', 'Log 4, check 5'], [1, 4, 99, '@nine', 'Log 9, check 2']].map(function (q) { return part(label(0, 482, q[4], null, { left: 96 }), { on: q[1], off: q[2], now: [q[1] + q[3]], wait: q[3] }); }).join('');
    s += part(label(0, 482, 'Line 1: the code fits now', null, { left: 96 }), { on: 3, off: 4, now: [], wait: L(3, '@five') + 300 }) + part(label(0, 482, 'The old code goes into the new one', null, { left: 340 }), { on: 5, now: ['5@old'], wait: '@old' });
    s += w.term(X, 513, 1088, 130, 'Terminal of Rosa: the log of her guard', { on: 6, now: [], wait: 0 }) + w.typ('n16t', X + 12, 567, 1064, '$ uv run python -m audit_log', { on: 6, now: [], wait: 0 }, 60, 42) + w.cmd(X + 12, 595, 1064, red('one word changed:       entry 2 was changed'), { on: 6, now: ['6@place'], wait: '@codes' }, 1) + w.cmd(X + 12, 623, 1064, red('entry 2 deleted:        the chain is broken at entry 2'), { on: 6, now: ['6@place'], wait: '@check' }, 1);
    s += d.tx(800, 482, 'A real hash: 64 signs, not 1', { on: 7, now: ['7@longer'], wait: '@hash' }, B);
    return k.typed({ s: s, dy: 2 }, 7);
  };

  // step 17: two tricks that the chain cannot show, and the second place
  S[17] = function () {
    var s = '', X = [96, 470, 844], W = 340, y = [218, 284, 350];
    var head = function (j, a, o, nw) { return d.sheet(X[j], 108, W, 280, o) + d.rule(X[j] + 20, 164, W - 40, o) + d.tx(X[j] + 24, 138, a, mix(o, { now: nw }), B); };
    s += head(0, 'Cut off the end', { on: 0 }, ['1@cut']) + head(1, 'Write it all again', { on: 1, wait: '@write' }, ['1@write', '3@write']);
    var ln = function (j, i, val, vc, code, ov, oc, ol) { return d.tx(X[j] + 24, y[i], 'Line ' + (i + 1), ol || ov) + (val === null ? '' : d.at(X[j] + 164, y[i], val, vc, ov, 66, 44)) + (code === null ? '' : d.at(X[j] + 260, y[i], code, C.violet, oc, 66, 44)); }, G = { on: 0, now: [] };
    s += ln(0, 0, 4, C.teal, 4, G, G) + ln(0, 1, 7, C.teal, 9, G, G) + ln(0, 2, 2, C.teal, 9, { on: 0, off: '2@last', now: [] }, { on: 0, off: '2@last', now: [] }) + part('<rect class="own" x="' + (X[0] + 16) + '" y="' + (y[2] - 27) + '" width="' + (W - 32) + '" height="54" rx="12" fill="#FBF1EE" stroke="' + C.clay + '" stroke-width="2" stroke-dasharray="7 6"/>' + text(X[0] + W / 2, y[2] + 8.2, 'No line 3', { a: 'middle', s: B.s }), KP({ on: 2, now: [], wait: L(2, '@last') + 300 })) + [0, 1].map(function (i) { return w.ok(X[0] + 316, y[i], { on: 2, now: [], wait: L(2, '@fit') + i * 150 }); }).join('');
    // the old log, before it is written again
    s += [[4, 4], [7, 9], [2, 9]].map(function (q, i) { return d.at(X[1] + 164, y[i], q[0], C.teal, { on: 1, off: '3@write', now: [], wait: '@write' }, 66, 44) + d.at(X[1] + 260, y[i], q[1], C.violet, { on: 1, off: '3@write', now: [], wait: '@write' }, 66, 44) + d.tx(X[1] + 24, y[i], 'Line ' + (i + 1), { on: 1, off: 3, now: [], wait: '@write' }); }).join('');
    s += [5, 7, 2].map(function (q, i) { var c = ['@five', '@two', '@eight'][i]; return ln(1, i, q, i ? C.teal : C.clay, [5, 2, 8][i], { on: 3, now: i ? [] : ['3@five'], wait: L(3, '@five') + i * 160 }, { on: 4, now: ['4' + c], wait: c }, { on: 3, now: [], wait: 0 }) + w.ok(X[1] + 316, y[i], { on: 4, now: [], wait: L(4, '@fit') + i * 150 }); }).join('');
    s += [[0, 2, '@nothing'], [1, 4, '@too']].map(function (q) { return t.duo(X[q[0]], 408, W, 'The check finds nothing', 'All codes fit', { on: q[1], now: [q[1] + q[2]], wait: q[2] }, BAD, 0, { on: q[1], wait: q[2] }); }).join('');
    s += t.duo(X[0], 522, 714, 'The rule is no secret', 'Everybody can calculate the codes', { on: 5, off: 8, now: ['5@secret', '5@calculate'], wait: '@rule' }, '#8DA3C4', 0, { on: 5, off: 8, wait: '@everybody' });
    s += head(2, 'Rosa’s second place', { on: 6, wait: 0 }, ['6@second']) + part(k.known('secret', X[2] + W - 42, 138, 36), KP({ on: 6, now: [], wait: '@second' })) + d.tx(X[2] + 24, 206, 'The newest code', { on: 6, now: [], wait: '@newest' }) + d.ask(X[2] + 170, 270, { on: 6, off: '7@nine', now: [], wait: '@newest' }, 210, 58) + d.at(X[2] + 170, 270, 'Line 3: code 9', C.violet, { on: 7, now: ['7@nine'], wait: '@nine' }, 210, 58) + d.tx(X[2] + 24, 346, 'Nobody can change it', { on: 6, now: [], wait: '@change' }, B);
    s += t.duo(X[0], 522, W, 'Line 3 is missing', 'Found', { on: 8, now: ['8@no'], wait: '@no' }, C.green, 0, { on: 8, wait: '@no' }) + t.duo(X[1], 522, W, 'Line 3 has 8, and not 9', 'Found', { on: 8, now: ['8@eight'], wait: '@eight' }, C.green, 0, { on: 8, wait: '@eight' });
    return { s: s, dy: 8 };
  };
})();
