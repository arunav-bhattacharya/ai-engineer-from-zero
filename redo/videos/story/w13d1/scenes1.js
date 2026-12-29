/* Steps 2 to 8 */
(function () {
  var k = KIT, S = k.S, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, DAN = k.CAST.Daniel, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }

  var SG = { Router: 'router', Search: 'find', Answer: 'answer', Model: 'llm' }, sg = function (t, z) { return SG[t] ? k.signed(SG[t], t, z) : t; };
  // step 2: three steps, each with a question mark
  S[2] = function () {
    var s = '', N = [['r', 'Router', 'violet', 'picks the way', 3, '@router'], ['s', 'Search', 'sky', 'finds the text', 4, '@search'], ['a', 'Answer', 'sand', 'writes the reply', 5, '@answer']], pos = function (i) { return { x: 270 + i * 370, y: 420, rx: -12, ry: -5 }; };
    s += k.person('Daniel', 170, 246, 1.5, { on: 0, now: ['1@daniel', '2@he'] }) + w.issue(324, 110, 860, 132, 'The helper does not know a rule of the help pages', 402, { on: 1, now: ['1@repair'], wait: '@helper' }, { by: 'support', repo: 'billbird / helper' });
    s += v.scene(v.shade('b2sh', 900, 60, .12) + N.map(function (n) { return v.solid('b2' + n[0], sg(n[1], 40), 300, 132, n[2], { d: 54, fs: 38, r: 20, sub: n[3] }); }).join(''), { on: 0 }, 'b2z', [2600, '50% 58%']) + [0, 1].map(function (i) { return w.ar('M' + (430 + i * 370) + ',420 H' + (468 + i * 370), [480 + i * 370, 420], { on: 4 + i, wait: ['@search', '@answer'][i] }, NAVY); }).join('');
    s += [0, 1, 2].map(function (i) { return w.tag('Is it this one?', 270 + i * 370, 536, { on: 6, now: ['6@each'], wait: L(6, '@each', i * 220) }); }).join('') + w.tag('A guess can repair the wrong one', 640, 600, { on: 6, now: ['6@guesses'], wait: '@guesses' });
    function rest(n) { v.move('b2sh', false, [[0, { x: 640, y: 512, z: -80, o: n > 4 ? 1 : 0 }]]); N.forEach(function (q, i) { v.move('b2' + q[0], false, [[0, n >= q[4] ? pos(i) : GONE]]); }); }
    var come = function (n) { N.forEach(function (q, i) { if (q[4] === n) v.move('b2' + q[0], true, v.drop(pos(i), L(n, q[5], 0), 640, 150)); }); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) come(3); }, 4: function (mv) { rest(4); if (mv) come(4); }, 5: function (mv) { rest(5); if (mv) come(5); }, 6: function () { rest(6); } } };
  };

  // step 3: the new bathroom, the bill with one line, the work list
  S[3] = function () {
    // 3.1: the water runs in the shower, and then it runs out over the floor; 3.5: the edge with no seal is red
    var R = { x: 352, y: 400, f: 1.8 }, at = function (u, v) { var q = PRO.Q(0, 0, u, v); return [R.x + R.f * q[0], R.y + R.f * q[1]]; }, p = at(-40, 8), c = at(PRO.SHOWER.corner[0], PRO.SHOWER.corner[1]), m = at(PRO.SHOWER.corner[0], 12), put = function (n) { return draw(n, R.x, R.y, R.f); };
    var s = part(put('BathRoom') + put('Shower'), KP({ on: 0 })) + '<g transform="translate(' + c[0] + ' ' + c[1] + ')"><g id="fw3">' + part('<g transform="scale(' + R.f + ')">' + PRO.K.FloorWater() + '</g>', KP({ on: 1, wait: '@out' })) + '</g></g>' + part(put('ShowerWater'), KP({ on: 1, off: 2, wait: '@water' })) + part(put('ShowerGap') + k.cross(m[0] - 4, m[1] - 4), KP({ on: 5, wait: '@seal' })) + k.solid(draw('Figure', p[0], p[1], R.f, DAN), { on: 0, now: ['1@daniel'] }, k.halo(p[0], p[1], 50, 24));
    s += w.tag('Water on the floor', 330, 616, { on: 1, now: ['1@out'], wait: '@out' }) + w.paper(690, 110, 494, 128, 'The bill', '#C48C7D', { on: 2, now: ['2@bill'], wait: '@bill' }) + w.txt(714, 210, 'One bathroom', { on: 2, wait: '@one' }) + w.txt(1160, 210, '3 days', { on: 2, wait: '@three' }, { a: 'end' });
    s += w.paper(690, 262, 494, 340, 'The work list', '#5E9698', { on: 3, now: ['3@list', '5@reads'], wait: '@list' }) + [['Walls', '6 hours', 0, 3, '@job'], ['Plumber', '9 hours', 0, 3, '@name'], ['The pipes', '5 hours', 1, 4, '@pipes'], ['The shower', '4 hours', 1, 4, '@shower'], ['Paint', '8 hours', 0, 3, '@time']].map(function (q, i) { var y = 362 + i * 50, x = 714 + q[2] * 40, bad = i === 3; return (bad ? part('<rect x="702" y="' + (y - 32) + '" width="470" height="44" rx="8" fill="#F6E1DA"/>', KP({ on: 5, wait: '@shower' })) : '') + (q[2] ? part('<path d="M' + (x - 24) + ',' + (y - 30) + ' v22 h16" fill="none" stroke="#B4C2DA" stroke-width="2.4"/>', KP({ on: q[3], wait: q[4] })) : '') + w.txt(x, y, q[0], { on: q[3], wait: q[4] }) + w.txt(1160, y, q[1], { on: q[3], wait: q[4] }, { a: 'end', c: 'k' }) + (bad ? w.txt(x + 150, y, 'no seal', { on: 5, wait: '@seal' }, w.BAD) : ''); }).join('');
    return { s: s, go: { 1: function (mv) { var t = L(1, '@out', 0); k.morph('fw3', mv, [[0, [0, 0], .12, 1], [t, [0, 0], .12, 1, 'ease-out'], [t + 1100, [0, 0], 1, 1]]); } } };
  };

  // step 4: the pairs
  S[4] = function () {
    return { s: d.table(96, 104, 1088, [132, 500], ['In the bathroom', 'In the helper'], [
      [['The work list', 1, '@list'], ['The trace: the record of one message', 1, '@trace']], [['One line', 2, '@line'], ['A span: one step, start and end', 2, '@span']], [['A job inside a job', 3, '@job'], ['A child span: all of them are a tree', 3, '@child']],
      [['A proof for the customer', 4, '@proof'], ['Only for you, with gaps after a crash', 5, '@only']]], { H: 96, HD: 58 }) + w.tag('Never the proof of a payment', 640, 602, { on: 5, now: ['5@never'], wait: '@never' }) };
  };

  // step 5: the real tree as solid bars: 952.9 ms, 74.0, 10.4, 866.4
  var bar = function (id, x, y, ww, c, h) { return { id: id, w: ww, c: c, h: h || 54, p: { x: x + ww / 2, y: y, rx: -12, ry: -2 } }; };
  S[5] = function () {
    var s = '', X = 150, K = 940 / 952.9 /* all four bars to scale, each at its real start */, N = [bar('t5a', X + 40, 176, 940, 'slate'), bar('t5b', X + 40, 290, 74 * K, 'violet'), bar('t5c', X + 40 + 74 * K, 404, 10.4 * K, 'sky'), bar('t5e', X + 40 + 84.4 * K, 518, 866.4 * K, 'sand')], T = [['The full turn', '0.95 s', 2, '@top'], ['Router', '0.074 s', 3, '@router'], ['Search', '0.010 s', 3, '@search'], ['Answer', '0.87 s', 3, '@answer']];
    s += v.scene(N.map(function (n) { return v.solid(n.id, '', n.w, n.h, n.c, { d: 44, fs: 24, r: Math.min(12, n.w / 3) }); }).join(''), { on: 0 }, 't5z', [2600, '50% 50%']);
    s += T.map(function (q, i) { var y = N[i].p.y - 46; return (i ? part(k.known(SG[q[0]], X + 54, y - 8, 28), KP({ on: q[2], wait: q[3] })) : '') + w.txt(X + (i ? 76 : 40), y, q[0], { on: q[2], wait: q[3] }, B) + w.txt(X + 216, y, q[1], { on: 4, wait: L(4, '@long', i * 200) }, { c: 'k' }); }).join('') + part('<path d="M' + (X + 28) + ',176 H' + (X + 8) + ' V518 M' + (X + 8) + ',290 h20 M' + (X + 8) + ',404 h20 M' + (X + 8) + ',518 h20" fill="none" stroke="#B4C2DA" stroke-width="3"/>', KP({ on: 3, wait: '@children' }));
    s += w.tag('The longest step', 640, 596, { on: 5, now: ['5@most'], wait: '@most' }) + w.note(1184, 640, 'Real run with a small local model', { on: 1, wait: '@real' }, 'end');
    function rest(n) { N.forEach(function (q, i) { v.move(q.id, false, [[0, n >= (i ? 3 : 1) ? q.p : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('t5a', true, v.slide(N[0].p, L(1, '@tree', 0), 760, -300)); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) [1, 2, 3].forEach(function (i) { v.move(N[i].id, true, v.slide(N[i].p, L(3, T[i][3], 0), 680, -240)); }); }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };

  // step 6: one span in code, and its line
  S[6] = function () {
    var s = '', X = 96, W = 1088, f = C.f, q = C.s, kw = C.k || function (x) { return x; }, T = [[kw('with') + ' trace.' + f('span') + '(' + q('"chat qwen3.5:4b"') + ', step=' + q('"router"') + ') ' + kw('as') + ' a:', 1, '@block', ['1@block', '2@start']], ['    reply = ' + f('ask_model') + '(message)', 3, '@code', ['3@code']], ['    a[' + q('"route"') + '] = ' + q('"policy"'), 3, '@facts', ['3@facts', '3@route']]];
    s += w.ide(X, 110, W, 190, 'intent.py', { on: 0 }, 'Python') + code(X, 188, W, T, 38);
    s += [['1. Start', 'an id, and the clock', 2, '@start', '#8DA3C4'], ['2. Work', 'your code adds facts', 3, '@works', '#84749B'], ['3. End', 'one line, with the time', 4, '@end', '#7FA487']].map(function (r, i) { return d.duo(X + i * 370, 330, 348, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[4], { c: 'k' }, { on: r[2], wait: r[3] }); }).join('');
    s += w.term(X, 450, W, 162, 'traces.jsonl', { on: 4, wait: '@writes' }) + w.cmd(X + 12, 524, W - 24, '{"name": "chat qwen3.5:4b", "status": "ok", "ms": 74.0, …}', { on: 4, now: ['4@line'], wait: '@line' }) + w.cmd(X + 12, 566, W - 24, '{"name": "chat fake-model", "status": "error", "error.type": "TimeoutError"}', { on: 5, now: ['5@name', '5@error'], wait: '@line' }, 1);
    s += w.note(X, 640, 'Shortened from the lab', { on: 1, wait: '@block' });
    return { s: s };
  };

  // step 7: the variable with one place
  S[7] = function () {
    var s = '', P = { x: 900, y: 270, rx: -12, ry: -10 }, IN = v.on(P, { x: 0, y: 6, z: -20 }), OUT = [{ x: 250, y: 210, rx: -12, ry: 8 }, { x: 250, y: 350, rx: -12, ry: 8 }, { x: 250, y: 490, rx: -12, ry: 8 }], N = [['a', 'The turn', 'slate'], ['b', 'Router', 'violet'], ['c', 'Search', 'sky']];
    s += w.txt(900, 138, 'The span that you are in now', { on: 2, wait: '@variable' }, { a: 'middle', s: 'font-weight:650' }) + v.scene(v.shade('v7f', 300, 60, .14) + v.glass('v7g', 380, 176, '', { d: 92, r: 34, e: 11 }) + N.map(function (n) { return v.solid('v7' + n[0], sg(n[1], 36), 270, 100, n[2], { d: 48, fs: 34, r: 18 }); }).join(''), { on: 0 }, 'v7z', [2600, '50% 45%']);
    s += part('<path d="M250,270 V288 M250,410 V428" stroke="#B4C2DA" stroke-width="3"/>', KP({ on: 90 })) + w.txt(410, 358, 'parent: the turn', { on: 5, wait: '@back' }, { c: 'k' }) + w.txt(900, 408, 'parent: the turn', { on: 4, wait: '@parent' }, { a: 'middle', c: 'k' }) + w.tag('Who is my parent?', 640, 420, { on: 1, off: 2, now: ['1@parent'], wait: '@parent' });
    s += w.ide(620, 440, 564, 120, 'trace.py', { on: 3, wait: 0 }, 'Python') + w.src(632, 518, 540, 1, '_current = ' + C.f('ContextVar') + '(' + C.s('"current_span"') + ')', { on: 3, now: ['3@variable'], wait: 0 }) + w.tag('No id goes through your functions', 640, 606, { on: 6, now: ['6@no'], wait: '@no' });
    function rest(n) { v.move('v7f', false, [[0, { x: 900, y: 372, z: -80 }]]); v.move('v7g', false, [[0, P]]); v.move('v7a', false, [[0, n < 1 ? GONE : n === 3 ? IN : OUT[0]]]); v.move('v7b', false, [[0, n < 4 ? GONE : n === 4 ? IN : OUT[1]]]); v.move('v7c', false, [[0, n < 5 ? GONE : IN]]); }
    var go = function (id, a, b, t0) { v.move(id, true, [[0, a], [t0, a, v.IO], [t0 + 800, b]]); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) go('v7a', OUT[0], IN, L(3, '@goes', 0)); },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@takes', -400), b = L(4, '@router', 0); go('v7a', IN, OUT[0], a); v.move('v7b', true, v.drop(OUT[1], b, 620, 110).concat([[Math.max(a + 250, b + 640), OUT[1], v.IO], [Math.max(a + 1000, b + 1360), IN]])); } },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@ends', 0), b = L(5, '@back', 0), c = L(5, '@search', 0); go('v7b', IN, OUT[1], a); v.move('v7a', true, [[0, OUT[0]], [b, OUT[0], v.IO], [b + 700, IN], [c + 300, IN, v.IO], [c + 1000, OUT[0]]]); v.move('v7c', true, v.drop(OUT[2], c, 500, 110).concat([[c + 700, OUT[2], v.IO], [c + 1500, IN]])); } }, 6: function () { rest(6); } } };
  };

  // step 8: what falls into the span, and what stays outside
  S[8] = function () {
    var s = '', P = { x: 640, y: 236, rx: -12, ry: -4 }, W = 218, N = [['a', 'Model', 'violet', '@model', 'qwen3.5:9b'], ['b', 'Tokens', 'sky', '@tokens', '759 in, 31 out'], ['c', 'Time', 'sand', '@time', 'in milliseconds'], ['e', 'Stop', 'mint', '@reason', 'why it ended']], pos = function (i) { return v.on(P, { x: (i - 1.5) * (W + 14), y: 6, z: -28 }); }, STAY = { x: 330, y: 470, z: 20, rx: -10, ry: 8 };
    s += w.txt(130, 118, 'One span', { on: 1, wait: '@span' }, B) + v.scene(v.shade('n8f', 900, 80, .14) + v.glass('n8w', 1010, 176, '', { d: 88, r: 34, e: 10 }) + N.map(function (n) { return v.solid('n8' + n[0], sg(n[1], 32), W, 104, n[2], { d: 46, fs: 30, r: 16, sub: n[4] }); }).join('') + v.solid('n8x', '"Can I schedule …?"', 380, 110, 'clay', { d: 40, fs: 32, r: 18, sub: 'the words of the customer' }), { on: 0 }, 'n8z', [2600, '50% 48%']);
    s += w.tag('Stays out: private data', 330, 566, { on: 3, now: ['3@not', '3@private'], wait: '@not' }) + d.duo(652, 402, 532, 'HELPER_TRACE_CONTENT=1', 'Text on: only for a test with fake data', { on: 4, now: ['4@test', '4@text'], wait: '@test' }, '#C9B07F', { c: 'k' }, { on: 4, wait: '@text' }) + d.duo(652, 512, 532, 'card [CARD], [EMAIL], [PHONE]', 'The mask works also then', { on: 5, now: ['5@mask'], wait: '@mask' }, '#7FA487', { c: 'k' }, { on: 5, wait: '@mask' });
    function rest(n) { v.move('n8f', false, [[0, { x: 640, y: 332, z: -80 }]]); v.move('n8w', false, [[0, P]]); N.forEach(function (q, i) { v.move('n8' + q[0], false, [[0, n > 1 ? pos(i) : GONE]]); }); v.move('n8x', false, [[0, n > 2 ? STAY : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) N.forEach(function (q, i) { v.move('n8' + q[0], true, v.drop(pos(i), L(2, q[3], 0), 640, 140)); }); }, 3: function (mv) { rest(3); if (mv) { var a = L(3, '@question', 0), up = { x: 330, y: 372, z: 90, rx: -10, ry: 8 }; v.move('n8x', true, [[0, Object.assign({}, STAY, { s: .001 })], [a, Object.assign({}, STAY, { s: .001 })], [a + 80, Object.assign({}, STAY, { s: .5 }), v.IO], [a + 600, STAY, v.IO], [a + 1200, up, v.OUT], [a + 1900, STAY]]); v.glow('n8wr', true, a + 1050, 900); } }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };
})();
