/* Steps 2 to 5: the slow answer, the word it, the party (one time), a token does the same */
(function () {
  var k = KIT, S = k.S, t = k.t5, h = k.work, d = k.dn, KP = h.KP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = 'font-weight:650', G = t.G, ORD = ['Baker', 'Plumber', 'Teacher', 'Nurse'], eas = 'cubic-bezier(.4,0,.3,1)';

  // step 2: the slow answer. The chat, the prompt with nine pages, the log
  S[2] = function () {
    var s = '', X = 250, w = 440, R = 726, rw = 460, i;
    s += h.who('Grace', 158, 470, 1.6, { on: 0, now: ['1@grace', '3@grace'] });
    s += h.phone(X + 60, 104, 330, { on: 0, now: ['1@assistant'] }, { h: 400, name: 'Assistant' }) + h.chat(X + 60, 104, 330, [{ me: 1, t: ['The card was declined', 'because it had expired.', 'What can I do now?'], o: { on: 2, now: ['2@customer'], wait: '@card' } }, { t: ['You must add a valid', 'US bank account ...'], o: { on: 3, now: ['3@answer'], wait: '@answer' } }]);
    s += h.txt(X + 225, 250, 'A chat about bills', { on: 1, off: 2, wait: '@pays' }, { a: 'middle', c: 'k' });
    s += h.note(X + 60, 572, 'Runs on her laptop: qwen3.5:4b', { on: 1, wait: '@model' });
    s += h.tag('First word: after almost 3 seconds', X + 225, 526, { on: 3, now: ['3@late'], wait: '@late' });
    s += h.paper(R, 112, rw, 372, 'The prompt', NAVY, { on: 3, now: ['3@prompt'], wait: '@prompt' });
    for (i = 0; i < 9; i++) s += part('<rect x="' + (R + 24) + '" y="' + (182 + i * 25) + '" width="' + (rw - 48) + '" height="20" rx="5" fill="#E8ECF4"/><rect x="' + (R + 34) + '" y="' + (189 + i * 25) + '" width="' + (300 - (i * 47) % 130) + '" height="6" rx="3" fill="#AEB9CE"/>', KP({ on: i ? 4 : 3, wait: i ? L(4, '@nine', 0) + i * 90 : '@text' }));
    s += h.txt(R + rw - 30, 155, '9 help pages', { on: 4, wait: '@nine' }, { a: 'end' }) + part('<rect x="' + (R + 24) + '" y="418" width="' + (rw - 48) + '" height="46" rx="8" fill="#DCE5F4"/>' + text(R + 40, 448, 'The question of the customer', { s: bold }), KP({ on: 4, wait: '@question' }));
    s += h.term(R, 510, rw, 112, 'Log', { on: 5, now: ['5@log'], wait: '@log' }) + h.cmd(R + 8, 572, rw - 16, 'prompt: 1091 tokens', { on: 5, wait: '@log' }) + h.cmd(R + 8, 600, rw - 16, 'read the prompt: 2.8 s', { on: 5, now: ['5@reads'], wait: '@reads' });
    s += h.tag('Why so slow?', X + 225, 612, { on: 6, now: ['6@why'], wait: '@why' });
    return { s: s };
  };

  // step 3: the same numbers in two sentences
  S[3] = function () {
    var s = '', R1 = t.row(96, t.TOK, 14), R2 = t.row(96, ['The', 'build', 'was', 'slow', 'because', 'it', 'had', 'no', 'cache'], 14), i1 = R1[5], i2 = R2[5], w1 = 0;
    s += R1.map(function (r, i) { return part(t.tile(r.x, 150, r.t, { b: i === 5 || i === 1, c: i === 5 ? '#5E9698' : 0 }), { on: 0, now: i === 5 ? ['1@word', '6@token'] : i === 1 ? ['1@card'] : [], cls: 'keep' }); }).join('') + part(label(0, 228, 'One word = one token', null, { left: 96 }), { on: 2, off: 3, now: ['2@one'], wait: '@example' });
    s += part(arrow('M' + i1.x + ',178 V208', [i1.x, 220], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@changes' }) + part(t.strip(i1.x - 120, 258, 236, 1), { on: 3, cls: 'keep', wait: '@list' }) + part(label(0, 258, 'Its meaning as numbers', null, { left: i1.x + 146 }), { on: 3, now: ['3@numbers'], wait: '@numbers' });
    s += R2.map(function (r, i) { return part(t.tile(r.x, 390, r.t, { b: i === 5 || i === 1, c: i === 5 ? '#5E9698' : 0 }), { on: 4, now: i === 5 ? ['5@word', '6@token'] : i === 1 ? ['5@build'] : [], cls: 'keep', wait: L(4, '@build', 0) + i * 130 }); }).join('');
    s += part(arrow('M' + i2.x + ',418 V448', [i2.x, 460], NAVY, { a: 90 }), { on: 6, cls: 'draw keep', wait: '@start' }) + part(t.strip(i2.x - 120, 498, 236, 1), { on: 6, cls: 'keep', wait: '@same' }) + part(label(0, 498, 'The same numbers', null, { left: i2.x + 146 }), { on: 6, now: ['6@same'], wait: '@same' });
    s += part(label(0, 584, 'What does it mean here? The numbers cannot say it', null, { left: 96 }), { on: 7, now: ['7@cannot'], wait: '@cannot' }) + part(label(0, 584, 'It needs its neighbors', null, { left: 730 }), { on: 7, now: ['7@neighbors'], wait: '@needs' });
    return { s: s };
  };

  // step 4: the party, one time
  S[4] = function () {
    var s = '', X = 716, W = 474, E = [-96, -36], T = { Baker: .12, Plumber: 1, Teacher: .42, Nurse: .14 }, HI = ['Baker', 'Plumber', 'Teacher', 'Nurse'], hop = function (a) { return t.by(E, a); }, on = { Baker: [6, '@mix'], Plumber: [4, '@longest'], Teacher: [5, '@listens'], Nurse: [6, '@mix'] };
    s += t.room({ on: 0 }) + ORD.map(function (g, i) { var n = ['3@' + g.toLowerCase()].concat(g === 'Plumber' ? ['4@plumber', '6@plumber'] : g === 'Teacher' ? ['5@teacher'] : []); return t.guest(g, { on: 0, now: n }) + t.tag(g, { on: 3, now: n, wait: '@' + g.toLowerCase() }); }).join('');
    var g0 = t.at(E[0], E[1]), gl = '<path d="M124,606 L' + g0[0].toFixed(0) + ',' + (g0[1] + 6).toFixed(0) + '" stroke="#8DA3C4" stroke-width="1.6"/>';
    s += t.grace(E, { on: 1, wait: '@grace' }, 'gr3') + part(gl, KP({ on: 1, off: 2, wait: '@grace' })) + part(gl, KP({ on: 6, wait: L(6, '@goes', 0) + 1100 })) + part(label(0, 626, 'Grace', null, { left: 96 }), { on: 1, now: ['1@grace', '2@she', '6@she'], wait: '@grace' });
    s += k.solid(draw('Washer', 950, 330, 2.1, { leak: 1 }), { on: 1, off: 4, now: ['1@leak'], wait: '@home' }) + part(label(0, 440, 'At home: a leak', null, { left: 860 }), { on: 1, off: 4, now: ['1@leak'], wait: '@leak' });
    s += part(label(0, 520, 'Who knows about a leak?', null, { left: 818 }), { on: 2, off: 4, now: ['2@hello'], wait: '@hello' });
    s += h.paper(X, 130, W, 300, 'What Grace takes home', NAVY, { on: 4, now: ['6@mix'], wait: 0 }) + ORD.map(function (g, i) { return h.txt(X + 24, 236 + i * 52, g, { on: 4, wait: 100 + i * 80 }) + part('<rect x="' + (X + 150) + '" y="' + (216 + i * 52) + '" width="' + 290 * T[g] + '" height="24" rx="5" fill="' + (g === 'Plumber' ? NAVY : '#A9B5CD') + '"/>', KP({ on: on[g][0], wait: on[g][1] })); }).join('');
    s += h.ltag('Most from the best match', X, 484, { on: 6, now: ['6@most'], wait: '@most' });
    return { s: s, go: { // she stops at each guest: hello
      2: function (mv) { var a = L(2, '@there', 0), w = [[0, [0, 0], 1], [a, [0, 0], 1, eas]]; HI.forEach(function (g, i) { w.push([a + 600 + i * 850, hop(g), 1], [a + 850 + i * 850, hop(g), 1, eas]); }); k.fly('gr3', mv, w); }, 3: function (mv) { k.fly('gr3', mv, [[0, hop('Nurse'), 1]]); }, 4: function (mv) { var a = L(4, '@grace', -300); k.fly('gr3', mv, [[0, hop('Nurse'), 1], [a, hop('Nurse'), 1, eas], [a + 1100, hop('Plumber'), 1]]); }, 5: function (mv) { var a = L(5, '@teacher', 200); k.fly('gr3', mv, [[0, hop('Plumber'), 1], [a, hop('Plumber'), 1, eas], [a + 1100, hop('Teacher'), 1]]); }, 6: function (mv) { var a = L(6, '@goes', 0); k.fly('gr3', mv, [[0, hop('Teacher'), 1], [a, hop('Teacher'), 1, eas], [a + 1100, [0, 0], 1]]); } } };
  };

  // the row of tokens with lines from "it" to each earlier token. Widths = the shares of attention_steps.py
  function looks(y, o, x0, g, hf) { hf = hf || 1;
    var R = t.row(x0 || 150, o.L || t.TOK, g || 26), i0 = R[5], W = { card: 7, was: 1.8, declined: 3, because: 1.8 };
    return { R: R, s: R.map(function (r, i) { return part(t.tile(r.x, y, r.t, { b: i === 5, c: i === 5 ? '#5E9698' : 0 }), Object.assign({ on: 0, cls: 'keep' }, o.t && o.t(r.t, i))); }).join(''), arcs: [1, 2, 3, 4].map(function (i, n) { var r = R[i], h = (60 + (5 - i) * 34) * hf, xs = i0.x - 6, d = 'M' + xs + ',' + (y - 30) + ' C' + (xs - 10) + ',' + (y - 30 - h) + ' ' + (r.x + 20) + ',' + (y - 30 - h) + ' ' + r.x + ',' + (y - (o.w && r.t === 'card' ? 52 : 44)); return part(arrow(d, [r.x, y - 32], r.t === 'card' ? NAVY : '#8DA3C4', { a: 98, w: o.w ? W[r.t] : 2.4, k: o.w && r.t === 'card' ? 1.8 : 1 }), Object.assign({ cls: 'draw keep' }, o.a(r.t, n))); }).join('') };
  }

  // step 5: the token goes round
  S[5] = function () {
    var s = '', y = 396, A = looks(y, { t: function (q, i) { return { now: q === 'it' ? ['1@token', '5@numbers'] : i < 5 && i ? ['2@' + q].concat(q === 'card' ? ['3@card'] : []) : [] }; }, a: function (q) { return { on: 2, off: q === 'card' ? 3 : 4, wait: '@' + q }; } }), A2 = looks(y, { w: 1, a: function (q) { return { on: q === 'card' ? 3 : 4, wait: q === 'card' ? '@most' : '@little' }; } });
    var v = k.studio, BL = A.R, nb = { x: 0, y: 0, o: 0 }, ps = function (i, m) { return Object.assign({ x: BL[i].x, y: y + 4, z: 0, rx: -13, ry: 0 }, m); }, up = { y: y - 4, z: 24 };
    s += v.scene(BL.map(function (q, i) { return v.solid('g5s' + i, q.t, q.w, 46, i === 5 ? 'mint' : i > 5 ? 'slate' : 'sky', { d: 28, fs: 24 }) + (i && i < 5 ? v.solid('g5b' + i, q.t, q.w, 46, 'blue', { d: 28, fs: 24 }) : ''); }).join(''), { on: 0 }, 'g5c', [2600, '40% 54%']) + A.arcs + A2.arcs;
    s += part(label(0, 150, 'Most from “card”', null, { left: 96 }), { on: 3, now: ['3@most'], wait: '@most' }) + part(label(0, 150, 'A little from the others', null, { left: 330 }), { on: 4, now: ['4@little'], wait: '@little' });
    s += part(arrow('M' + A.R[5].x + ',430 V462', [A.R[5].x, 474], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@after' }) + part(t.strip(A.R[5].x - 120, 512, 236, 3) + '<rect x="' + (A.R[5].x - 122) + '" y="490" width="112" height="44" rx="5" fill="' + NAVY + '" fill-opacity=".16"/>', { on: 5, cls: 'keep', wait: '@numbers' }) + part(label(0, 512, 'A part of “card”', [A.R[5].x - 128, 512], { right: A.R[5].x - 170, from: [A.R[5].x - 170, 512] }), { on: 5, now: ['5@part'], wait: '@part' });
    s += part(label(0, 584, 'Attention', null, { left: 96 }), { on: 6, now: ['6@attention'], wait: '@attention' });
    // where each block is when sentence n has ended: the token that gives most is blue
    function rest(n) { BL.forEach(function (q, i) { v.move('g5s' + i, false, [[0, i === 1 && n >= 3 ? nb : ps(i)]]); if (i && i < 5) v.move('g5b' + i, false, [[0, i === 1 && n >= 3 ? ps(i, up) : nb]]); }); }
    return { s: s, go: { 0: function () { rest(0); },
      1: function (mv) { rest(1); if (mv) { BL.forEach(function (q, i) { v.move('g5s' + i, true, v.drop(ps(i), 100 + i * 70, 560, 90)); }); } },
      // it looks at one token after the other: each one lights up and goes back
      2: function (mv) { rest(2); if (mv) [1, 2, 3, 4].forEach(function (i) { var a = Math.max(10, L(2, '@' + BL[i].t, 0) - 60), w = [[0, ps(i)], [a, ps(i), v.OUT], [a + 260, ps(i, up), v.IO], [a + 760, ps(i, up), v.IO], [a + 1020, ps(i)]]; v.move('g5s' + i, true, w); v.move('g5b' + i, true, [[0, ps(i, { s: .001, o: 0 })], [a + 60, ps(i, { o: 0, z: 1 })], [a + 220, ps(i, { y: up.y, z: 25 })], [a + 760, ps(i, { y: up.y, z: 25 })], [a + 1000, ps(i, { z: 1, o: 0 })]]); }); },
      3: function (mv) { rest(3); if (!mv) return; var a = Math.max(10, L(3, '@most', 0)), w = [[0, ps(1)], [a, ps(1), v.OUT], [a + 300, ps(1, { y: y - 26, z: 60 }), v.IO], [a + 700, ps(1, up)]]; v.move('g5s1', true, w); v.tint('g5s1', 'g5b1', w, a + 40, 220); },
      4: function () { rest(4); },
      5: function (mv) { rest(5); var a = Math.max(10, L(5, '@numbers', 0)); v.move('g5s5', mv, [[0, ps(5)], [a, ps(5), v.OUT], [a + 260, ps(5, { y: y - 14, z: 50 }), v.IO], [a + 640, ps(5)]]); },
      6: function () { rest(6); } } };
  };
})();
