/* Steps 9, 10 and 15: the pages, the prompt and the pieces as solid things, with the gripper of the opening. */
(function () {
  var k = KIT, S = k.S, t = k.h6, w = k.work, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, KP = t.KP, b = function (q) { return '<tspan style="' + bold + '">' + q + '</tspan>'; };
  var num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="17" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.8) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // one issue as a strip: the sign of GitHub, its number, its title
  var GH = k.real.gh, issue = function (n, title, o) { var tw = k.tw2(title, 23, 650); return part('<rect class="hl" x="90" y="98" width="1100" height="60" rx="16"/><g class="own"><rect x="96" y="104" width="1088" height="48" rx="12" fill="#fff" stroke="' + GH.edge + '" stroke-width="1.4" filter="url(#lift)"/><rect x="1078" y="112" width="98" height="32" rx="16" fill="' + GH.green + '"/>' + k.real.open(1098, 128, '#fff') + '</g>' + k.logo('github', 124, 128, 25) + '<text x="1113" y="135" style="font-size:20px;font-weight:600;fill:#fff">Open</text><text x="150" y="136" style="font-size:23px;font-weight:650;fill:' + GH.ink + '">' + title + '</text><text x="' + (160 + tw) + '" y="136" style="font-size:23px;font-weight:400;fill:' + GH.soft + '">#' + n + '</text>', KP(o)); };
  // the question of a customer, as a message in a chat
  var asks = function (t, o) { var W = k.tw2(t, 23, 600) + 52; return part('<defs><linearGradient id="askg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#76A7F0"/><stop offset="1" stop-color="#4F87DE"/></linearGradient></defs><g class="own"><rect x="96" y="164" width="' + W + '" height="48" rx="24" fill="url(#askg)"/></g><text x="122" y="196" style="font-size:23px;font-weight:600;fill:#fff">' + t + '</text>', KP(o)); };
  // a sheet with two lines: a name and what it means
  function duo(x, y, W, a, c, o, col, o2) { [a, c].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 46 > W) throw new Error('card too narrow: ' + q); }); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="98" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="86" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v66" stroke="' + (col || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 36, a, B), KP(o)) + part(text(x + 24, y + 68, c), KP(o2 || Object.assign({}, o, { now: [] }))); }
  // one piece of the gripper: w, h, its middle (y), its place (x)
  function pc(w, h, y, x) { var i, s = ''; for (i = 14; i > 0; i -= 4) s += '<div class="a" style="left:' + (x - w / 2) + 'px;top:' + (y - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:8px;background:#97AED3;transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="a" style="left:' + (x - w / 2) + 'px;top:' + (y - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:8px;background:linear-gradient(170deg,#F4F8FE,#C3D4EE)"></div>'; }

  // step 9: both pages stand in the index
  S[9] = function () {
    k.dir = 'bot';
    var s = '', X = 96, X2 = 652, W = 532, q0 = 'What is the ', v = k.studio, qx = X2 + 26;
    s += w.term(X, 106, W, 182, 'Terminal of Leo', { on: 0, now: ['2@asks'] }) + t.waits(X + 12, 180, w.typ('ty9', X + 12, 180, W - 24, '$ grep -l "cutoff" rag/docs/*.md', { on: 2, now: ['2@word'], wait: 0 }, L(2, '@asks', 0) + 100, 46)) + w.cmd(X + 12, 216, W - 24, 'rag/docs/cutoff-times.md', { on: 2, now: ['3@old'], wait: '@gets' }) + w.cmd(X + 12, 252, W - 24, 'rag/docs/payment-cutoffs.md', { on: 2, now: ['3@new'], wait: '@files' });
    s += v.scene(v.glass('i9w', 700, 218, '', { d: 84, r: 26, e: 8 }) + v.solid('i9n', t.signed('document', 'New page', 26), 200, 150, 'blue', { d: 34, fs: 24, sub: '<span style="font-size:36px;font-weight:750;opacity:1">6 pm</span>' }) + v.solid('i9o', t.signed('document', 'Old page', 26), 200, 150, 'slate', { d: 34, fs: 24, sub: '<span style="font-size:36px;font-weight:750;opacity:1">8 pm</span>' }) + v.solid('i9x', t.signed('document', 'Old page', 26, 'dead'), 200, 150, 'clay', { d: 34, fs: 24, sub: '<span style="font-size:36px;font-weight:750;opacity:1">8 pm</span>' })
      + '<div class="a d3" id="i9g" style="left:0;top:0;width:0;height:0">' + pc(20, 56, -44, 0) + pc(18, 40, 26, -44) + pc(18, 40, 26, 44) + '<div class="a" style="left:0;top:0"></div></div>' + v.solid('i9s', t.signed('find', 'Search', 24), 138, 42, 'white', { d: 22, fs: 22, r: 14 }), { on: 0 }, 'i9c', [2600, '50% 62%']) + part(text(980, 606, 'The index', { a: 'end', s: bold }), KP({ on: 4, wait: '@index' }));
    s += part('<rect x="' + X2 + '" y="150" width="' + W + '" height="100" rx="14" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + text(qx, 186, 'The customer asks', { c: 'k' }), KP({ on: 1, wait: 0 })) + part('<rect x="' + (qx + k.tw(q0 + 'c') - k.tw('c') - 4) + '" y="200" width="' + (k.tw('cutoff') + 8) + '" height="32" rx="6" fill="#C9D8F0"/>', KP({ on: 5, wait: '@word' })) + part(text(qx, 223, 'What is the cutoff time today?'), KP({ on: 1, wait: 0 }));
    s += part(label(0, 280, 'The same word: cutoff', null, { left: qx + 230 }), { on: 5, now: ['5@exactly'], wait: '@exactly' });
    s += t.lab(96, 440, 'Comes later', { on: 6, now: ['6@same'], wait: '@same' }) + part(label(0, 440, 'Comes first', null, { right: 1184 }), { on: 6, now: ['6@old'], wait: '@old' }) + t.lab(X, 626, 'The search does not know which page is still true', { on: 7, now: ['7@know'], wait: '@know' });
    var P = { x: 640, y: 452, rx: -12, ry: -6 }, N = v.on(P, { x: -150, y: 14, z: -24 }), O = v.on(P, { x: 150, y: 14, z: -24 }), GONE = { x: 0, y: 0, o: 0 }, UP = Object.assign({}, O, { y: O.y - 26, z: 70 }), grip = function (x, y, z) { return { x: x, y: y, z: z, rx: -12, ry: -6 }; }, H = 92;
    var claw = function (mv, K) { ['i9g', 'i9s'].forEach(function (id) { v.move(id, mv, K); }); };
    var rest = function (n) { v.move('i9w', false, [[0, n > 3 ? P : GONE]]); v.move('i9n', false, [[0, n > 2 ? N : GONE]]); v.move('i9o', false, [[0, n > 2 && n < 6 ? O : GONE]]); v.move('i9x', false, [[0, n > 5 ? UP : GONE]]); claw(false, [[0, n > 5 ? grip(UP.x, UP.y - H, UP.z) : GONE]]); };
    return k.typed({ s: s, go: {
      0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); },
      3: function (mv) { rest(3); if (mv) { v.move('i9n', true, v.drop(N, L(3, '@new', 0))); v.move('i9o', true, v.slide(O, L(3, '@nobody', 0), 640, 240)); } },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@pieces', 0), q = Object.assign({}, P, { y: P.y + 60, o: 0 }); v.move('i9w', true, [[0, q], [a, q, v.OUT], [a + 700, P]]); v.glow('i9wr', true, L(4, '@index', 0), 1300); } },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@old', 0); v.move('i9o', true, [[0, O], [a, O, v.OUT], [a + 300, Object.assign({}, O, { y: O.y - 12, z: 20 }), v.IO], [a + 900, O]]); } },
      6: function (mv) {
        rest(6); if (!mv) return; var a = L(6, '@same', 0), b = Math.max(a + 1500, L(6, '@old', 0)), S0 = grip(O.x, O.y - 200, 20), OV = grip(O.x, O.y - 170, 20), DN = grip(O.x, O.y - H, O.z), way = [[0, O], [b, O, v.IO], [b + 700, UP]];
        claw(true, [[0, Object.assign({}, S0, { o: 0 })], [a, S0, v.IO], [a + 900, OV, v.IO], [b - 80, DN], [b, DN, v.IO], [b + 700, grip(UP.x, UP.y - H, UP.z)]]);
        v.move('i9o', true, [[0, O], [b, O, v.IO], [b + 320, Object.assign({}, O, { y: O.y - 12 })], [b + 321, { x: -3000, y: 0 }]]); v.move('i9x', true, [[0, Object.assign({}, O, { o: 0 })], [b, Object.assign({}, O, { o: 0 }), v.IO], [b + 320, Object.assign({}, O, { y: O.y - 12 }), v.IO], [b + 700, UP]]);
      },
      7: function () { rest(7); }
    } }, 7);
  };

  // step 10: two pages, two answers
  S[10] = function () {
    var s = '', v = k.studio, X = 96, W = 700, V = ['6', '6+8', '6+8', '6+8', '6', '6+8', '8', '6+8', '6', '6'].map(function (q) { return q === '6+8' ? ['6 or 8', 2] : [q + ' pm', q === '6' ? 1 : 0]; }), tm = function (i) { return V[i][1] === 1 ? L(5, '@four', 0) + i * 90 : V[i][1] === 0 ? L(5, '@one', 0) : L(6, '@five', 0) + i * 90; };
    s += w.txt(X, 134, 'The prompt', { on: 0 }, B) + v.scene(v.glass('p10w', W, 238, '', { d: 74, r: 24, e: 8 }) + [['a', 'Pay before 6 pm Eastern on a business day, …', 'mint'], ['b', 'Payments made before 8 pm Eastern on a …', 'clay'], ['c', 'How late can I pay today, so that it posts the same day?', 'sky']].map(function (q) { return v.solid('p10' + q[0], q[1], W - 48, 58, q[2], { d: 40, fs: 23 }); }).join(''), { on: 0 }, 'p10z', [2600, '36% 38%']);
    s += part('', KP({ on: 0 })) + part(label(0, 370, 'It posts: it counts as paid', null, { left: 868 }), { on: 3, now: ['3@posts'], wait: '@posts' });
    s += part(arrow('M828,226 H900', [912, 226], NAVY), KP({ on: 4, cls: 'draw', wait: 0 })) + t.model(1030, 206, 1, { on: 1, now: ['4@model'], wait: '@answer' });
    s += part(text(X, 458, 'The answers of 10 tries', B), KP({ on: 5, wait: 0 })) + V.map(function (q, i) { return part(t.res(X + i * 110, 506, 100, q[0], [BAD, GREEN, '#5B7195'][q[1]]), KP({ on: q[1] === 2 ? 6 : 5, wait: tm(i) })); }).join('');
    s += t.lab(X, 576, '4 times 6 pm, 1 time 8 pm', { on: 5, now: ['5@four'], wait: '@one' }) + t.lab(X + 350, 576, '5 times both', { on: 6, now: ['6@five'], wait: '@both' }) + part(label(0, 576, 'Two pages, two answers', null, { right: 1184 }), { on: 7, now: ['7@two'], wait: '@two' }) + part(t.small(X, 632, 'Real run of a small model on our computer'), KP({ on: 5, wait: 0 }));
    var P = { x: X + W / 2 + 4, y: 284, rx: -14, ry: -5 }, at = [-70, 0, 70].map(function (y) { return v.on(P, { x: 0, y: y + 2, z: -18 }); }), rest = function (n) { v.move('p10w', false, [[0, P]]); ['a', 'b', 'c'].forEach(function (q, i) { v.move('p10' + q, false, [[0, n >= (i < 2 ? 1 : 2) ? at[i] : { x: 0, y: 0, o: 0 }]]); }); };
    var hop = function (q, i, a) { v.move('p10' + q, true, [[0, at[i]], [a, at[i], v.OUT], [a + 260, Object.assign({}, at[i], { z: at[i].z + 60, y: at[i].y - 6 }), v.IO], [a + 900, at[i]]]); };
    return { s: s, go: {
      0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) { var a = L(1, '@both', 0); v.move('p10a', true, v.slide(at[0], a, 640)); v.move('p10b', true, v.slide(at[1], a + 450, 640)); } },
      2: function (mv) { rest(2); if (mv) v.move('p10c', true, v.slide(at[2], L(2, '@how', 0), 640)); }, 3: function () { rest(3); },
      4: function (mv) { rest(4); if (mv) { hop('a', 0, L(4, '@six', 0)); hop('b', 1, L(4, '@eight', 0)); } }, 5: function () { rest(5); }, 6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };

  // step 15: who may read a page
  S[15] = function () {
    var s = '', v = k.studio, X = 96, W = 640, R = 756, RW = 428, y = function (i) { return 302 + i * 36; }, STAFF = '#A06353', P = [['Second waiver rule', 1], ['Courtesy waiver', 0], ['Fee amount', 0], ['Waiver code', 1]];
    s += issue(95, 'A customer saw a page of the staff', { on: 0, now: ['1@staff'] }) + asks('Can you waive (cancel) a second late fee for me this year?', { on: 2, wait: '@can' });
    s += duo(X, 226, W, 'staff-fee-waivers.md', 'Only the staff may read this page', { on: 1, off: 3, now: ['1@page', '1@staff'], wait: '@page' }, STAFF) + part(label(0, 488, 'Not in the list: closed', null, { right: 1184 }), { on: 5, off: 6, now: ['5@closed'], wait: '@stays' });
    s += part(k.paper(X, 226, W, 214, 'The best four pieces', '#5B7195').replace(/<path class="rule"[^>]*>/, ''), KP({ on: 3, wait: 0 })) + P.map(function (r, i) { var c = r[1] ? STAFF : k.INK; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y(i) - 17) + '" width="' + (W - 20) + '" height="34" rx="7"/>' + text(X + 26, y(i) + 8.2, (i + 1) + '. ' + r[0]) + text(X + W - 26, y(i) + 8.2, r[1] ? 'staff-fee-waivers.md' : 'late-fees.md', { a: 'end', s: 'fill:' + c }), KP({ on: 3, now: r[1] ? ['3@staff', '6@takes'] : [], wait: 100 + i * 150 })); }).join('');
    s += duo(R, 226, RW, 'Instructions', 'Do not show pages of the staff', { on: 4, off: 5, now: ['4@instruction'], wait: '@instruction' }, '#5B7195') + part(arrow('M' + (R + 80) + ',322 V356', [R + 80, 368], NAVY, { a: 90 }), KP({ on: 4, off: 5, cls: 'draw', wait: '@model' })) + t.model(R + 80, 428, .62, { on: 4, off: 5, now: ['4@model'], wait: '@model' }) + part(label(0, 428, 'Can repeat all of it', null, { left: R + 164 }), { on: 4, off: 5, now: ['4@repeat'], wait: '@repeat' });
    s += w.ide(R, 226, RW, 214, 'acl.py', { on: 5, now: ['5@list'], wait: 0 }, 'who may read it');
    ['ACCESS = {', '  ' + C.s('"late-fees.md"') + ': EVERYONE,', '  ' + C.s('"staff-fee-waivers.md"') + ':', '     {' + C.s('"staff"') + '},', '}'].forEach(function (l, i) { s += w.src(R + 12, 296 + i * 30, RW - 24, i + 1, l, { on: 5, now: i === 2 || i === 3 ? ['5@read'] : [], wait: L(5, '@writes', 0) + i * 160 }); });
    var lane = function (Y, N, on, wt, ch, res, ok) { var q = N.map(function (v, i) { var x = X + i * 158, f = v === 'Filter'; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (Y - 29) + '" width="124" height="58" rx="11"/><rect x="' + x + '" y="' + (Y - 24) + '" width="114" height="48" rx="8" fill="' + (f ? '#DCE5F4' : '#fff') + '" stroke="' + (f ? NAVY : '#8793AC') + '" stroke-width="1.6"/>' + text(x + 57, Y + 8.2, v, { a: 'middle', s: f ? bold : '' }), KP({ on: on[i], now: f ? [on[i] + (on[i] === 6 ? '@filters' : '@filter')] : [], wait: wt[i] })) + (i ? part(arrow('M' + (x - 38) + ',' + Y + ' H' + (x - 18), [x - 6, Y], NAVY), KP({ on: on[i], wait: wt[i] })) : ''); }).join('');
      return q + part(text(1184, Y + 8.2, res[0], { a: 'end', s: bold + ';fill:' + (ok ? GREEN : BAD) }), KP({ on: res[1], wait: res[3] })); };
    s += lane(488, ['Filter', 'Rank', 'Keep 4'], [6, 7, 7], ['@filters', '@ranks', '@keeps'], [1, 1, 1, 1], ['4 left', 9, '@gets', '@four'], 1) + lane(562, ['Rank', 'Keep 4', 'Filter'], [8, 8, 8], [0, 150, '@filter'], [0, 1, 1, 0], ['2 left', 8, '@two', '@two#2'], 0);
    s += part(t.small(X, 640, 'Real output of the course search'), KP({ on: 3, wait: '@two' }));
    // lane 1: four pieces for the customer. Lane 2: the filter comes last, and two pieces of the staff fall out
    var YL = [488, 562], CH = [[1, 1, 1, 1], [0, 1, 1, 0]], html = '', GONE = { x: 0, y: 0, o: 0 }, pose = function (l, i) { return { x: 640 + i * 120, y: YL[l], rx: -16, ry: -5 }; }, F = function (i) { var p = pose(1, i); return Object.assign({}, p, { y: 622, rz: 0, x: p.x }); };
    CH.forEach(function (c, l) { c.forEach(function (ok, i) { html += v.solid('f' + l + i, ok ? 'Late fee' : t.signed('person', 'Staff', 22), 110, 42, ok ? 'mint' : 'slate', { d: 30, fs: 21, r: 10 }); if (!ok) html += v.solid('g' + l + i, t.signed('person', 'Staff', 22, 'dead'), 110, 42, 'clay', { d: 30, fs: 21, r: 10 }); }); });
    s += v.scene(html, { on: 0 }, 'f15c', [2600, '64% 74%']);
    var rest = function (n) { CH.forEach(function (c, l) { c.forEach(function (ok, i) { v.move('f' + l + i, false, [[0, ok && n >= (l ? 8 : 9) ? pose(l, i) : GONE]]); if (!ok) v.move('g' + l + i, false, [[0, n >= 8 ? F(i) : GONE]]); }); }); };
    return { s: s, go: {
      0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); }, 7: function () { rest(7); },
      8: function (mv) {
        rest(8); if (!mv) return; var a = 500, b = Math.max(1500, L(8, '@two', 0));
        CH[1].forEach(function (ok, i) { var p = pose(1, i), t0 = a + i * 120, inn = v.slide(p, t0, 460, 120); if (ok) return v.move('f1' + i, true, inn); v.move('f1' + i, true, inn.concat([[b, p], [b + 200, p], [b + 201, { x: -3000, y: 0 }]])); v.move('g1' + i, true, [[0, Object.assign({}, p, { o: 0 })], [b, Object.assign({}, p, { o: 0 })], [b + 200, p]].concat(v.fall(p, F(i), b + 260, 900).slice(1))); });
      },
      9: function (mv) { rest(9); if (mv) CH[0].forEach(function (ok, i) { v.move('f0' + i, true, v.slide(pose(0, i), L(9, '@gets', 0) + i * 140, 500, 140)); }); }
    } };
  };
})();
