/* Steps 2 to 9: green tests, the cook, one table, three gates, the cheap gate, the trap, compare with main, the gate decides */
(function () {
  var k = KIT, S = k.S, h = k.h, w4 = k.work, v = k.studio, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, bold = 'font-weight:650', B = { s: bold }, L = h.L, KP = h.KP, NO = { fill: '#F4E2DD' }, DV = ['chat', 'serve', 'mail'];
  var R = { x: 356, y: 398, f: 1.3 };
  var U = [{ top: '#A9795A', topD: '#8B5F43', hair: '#6B4A35', cut: 'bob', wears: 'jumper' }, { top: '#6E86AB', topD: '#566E93', hair: '#33302F', cut: 'short' }, { top: '#8E9F66', topD: '#74844F', hair: '#B08A5A', cut: 'short', wears: 'jumper' }];
  var users = function (x, y, o, tag) { return U.map(function (u, i) { return h.person(u, x + i * 66, y, 1.2, o, null, 0); }).join('') + h.tag(tag, x + 66, y + 42, o); };

  // step 2: the pull request with green tests; under it the fake model and the real bot
  S[2] = function () {
    var s = '', X = 96, W = 640;
    s += w4.pr(X, 108, W, 262, 'Fewer answers off topic', 52, { on: 0, now: ['1@pull'] }) + w4.txt(X + 26, 196, 'rag/retrieve.py', { on: 0 }, { c: 'k' }) + w4.src(X + 14, 236, W - 28, ' ', 'MIN_SCORE = ' + C.n('0.5'), { on: 0, now: ['2@number'] }, 'del') + w4.src(X + 14, 280, W - 28, ' ', 'MIN_SCORE = ' + C.n('0.7'), { on: 0, now: ['2@number', '3@higher'] }, 'add') + part(k.hi(X + 14, 338, W - 28) + k.tick(X + 38, 338) + text(X + 62, 346, '17 tests pass', B), KP({ on: 1, now: ['3@green'], wait: '@perfect' }));
    s += w4.who('Sam', 960, 300, 1.7, { on: 0, now: ['1@sam', '3@sam'] }) + part(label(960, 408, 'Fewer pages for the model'), { on: 3, now: ['3@higher'], wait: '@higher' });
    s += h.box('code', 'Unit tests', X, 430, 200, { on: 4, now: ['4@tests'], wait: '@tests' }, 72) + w4.ar('M308,466 H372', [386, 466], { on: 4, wait: '@fake' }) + w4.block(400, 434, 190, 64, 'Fake model', '#F1F3F7', '#8793AC', { on: 4, now: ['4@fake'], wait: '@fake' }) + part(label(0, 466, 'Never read a real answer', null, { left: 620 }), { on: 4, now: ['4@never'], wait: '@never' });
    s += h.box('model', 'Eval', X, 532, 200, { on: 5, now: ['5@eval'], wait: '@eval' }, 72) + w4.ar('M308,568 H372', [386, 568], { on: 5, wait: '@sends' }, GREEN) + w4.block(400, 536, 190, 64, 'The real bot', '#E6EFE6', GREEN, { on: 5, now: ['5@bot'], wait: '@bot' }) + part(label(0, 568, 'Reads and scores each answer', null, { left: 620 }), { on: 5, now: ['5@scores'], wait: '@scores' });
    return { s: s };
  };
  S[3] = function () {
    // the cook (cu17: hands forward, and a hand at the mouth) takes a spoon of each soup and tastes it (owner, 26 December: show what the voice says)
    var R = { x: 394, y: 402, f: 1.45 }, x = 730, w = 454, s = part(k.under(R.x, R.y, 118, 76, R.f) + draw('Kitchen', R.x, R.y, R.f), KP({ on: 0 })), p = h.at(R, -72, -26), t = h.at(R, -14, -32), b = function (u, v) { return h.at(R, u, v, 29); };
    var cook = function (pose, o) { return k.solid(draw('Figure', p[0], p[1], R.f * 1.15, { who: 'cu17', nr: pose }), o, k.halo(p[0], p[1], 38, 17)); };
    s += cook(4, { on: 0, off: '3@of', now: ['2@cook', '3@cook'] }) + cook(3, { on: 3, off: '3@then', now: ['3@of'], wait: '@of' }) + cook(4, { on: 3, off: '3@old', now: ['3@then'], wait: '@then' }) + cook(3, { on: 3, now: ['3@old'], wait: '@old' }) + part(draw('KitchenTable', t[0], t[1], R.f), KP({ on: 0 }));
    s += part(k.halo(b(4, -32)[0], b(4, -32)[1], 22, 10) + draw('CreamSoup', b(4, -32)[0], b(4, -32)[1], R.f), KP({ on: 2, now: ['2@soup', '3@new'], wait: '@soup' })) + part(k.halo(b(-34, -32)[0], b(-34, -32)[1], 22, 10) + draw('CreamSoup', b(-34, -32)[0], b(-34, -32)[1], R.f), KP({ on: 3, now: ['3@old'], wait: '@then' }));
    var mo = [p[0] + 9, p[1] - 130], dip = function (q) { return [q[0] - mo[0] + 2, q[1] - 12 - mo[1]]; }, n0 = dip(b(4, -32)), o0 = dip(b(-34, -32)), E = 'ease-in-out', t1 = L(3, '@spoon'), t2 = Math.max(L(3, '@then'), t1 + 700), t3 = Math.max(L(3, '@spoon#2') + 150, t2 + 500);
    s += part('<g transform="translate(' + mo[0] + ' ' + mo[1] + ')"><g id="sp3"><g transform="scale(1.15)"><path d="M4,5 L17,22" stroke="#3B4966" stroke-width="3.8" stroke-linecap="round"/><path d="M4,5 L17,22" stroke="#DCE2EC" stroke-width="2" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="8" ry="4.6" transform="rotate(52)" fill="#DCE2EC" stroke="#3B4966" stroke-width="1"/><ellipse cx="0" cy="0" rx="5.6" ry="2.7" transform="rotate(52)" fill="#D9B45F"/></g></g></g>', KP({ on: 3, wait: '@tastes' }));
    s += h.tag('Cook', 170, 616, { on: 0, now: ['2@cook', '3@cook'] }, h.at(R, -72, -29, 0)) + h.tag('New soup', 540, 616, { on: 2, now: ['2@soup', '3@new', '4@new'], wait: '@soup' }, b(6, -36));
    s += h.paper(x, 112, w, 130, 'New recipe, on paper', '#5E9698', { on: 2, now: ['2@paper'], wait: '@recipe' }) + h.txt(x + 26, 208, 'Looks right', { on: 2, wait: '@looks' }) + h.ok(x + w - 44, 200, { on: 2, wait: '@right' });
    [['3@new', '@new'], ['3@old', '@old']].forEach(function (q, i) { var X = x + i * 236; s += h.slot(X, 268, 218, 150) + part(h.hl(X, 268, 218, 150) + '<rect class="sheet" x="' + X + '" y="268" width="218" height="150" rx="12"/>' + draw('CreamSoup', X + 109, 346, 3) + text(X + 109, 404, i ? 'Old soup' : 'New soup', { a: 'middle', s: h.bold }), KP({ on: 3, now: [q[0]].concat(i ? ['3@old'] : ['4@new']), wait: q[1] })); });
    s += h.ltag('Worse: it stays here', x, 580, { on: 4, now: ['4@stays'], wait: '@stays' });
    return { s: s, go: { 3: function (mv) { k.fly('sp3', mv, [[0, n0, 1], [t1, n0, 1, E], [t1 + 700, [0, 0], 1], [t2, [0, 0], 1, E], [t2 + 500, o0, 1], [t3, o0, 1, E], [t3 + 700, [0, 0], 1]]); } } };
  };
  S[4] = function () {
    var x = 730, w = 454, s = part(k.under(R.x, R.y, 116, 76, R.f) + draw('Cafe', R.x, R.y, R.f, { th: 'olive' }), KP({ on: 0 })), T = [[-48, -8], [36, 2], [-8, -48]], p = h.at(R, 88, 18);
    T.forEach(function (q, i) { var c = h.at(R, q[0], q[1]), a = [c[0] - 40 * R.f, c[1] + 4]; s += part((i === 2 ? k.halo(c[0] - 14, c[1] + 6, 66, 32) : '') + draw('Seated', a[0], a[1], R.f * .92, { who: Object.assign({}, U[i], { pose: 'type' }) }) + draw('CafeTable', c[0], c[1] + 6, R.f, { r: 17 }), KP({ on: 0, now: i === 2 ? ['1@table'] : [] })) + part(draw('CreamSoup', c[0], c[1] + 6 - 28 * R.f, R.f), KP(i === 2 ? { on: 1, now: ['1@soup'], wait: '@soup' } : { on: 0 })); });
    s += k.solid(draw('Figure', p[0], p[1], R.f * 1.05, { who: 'cu17', flip: 1 }), { on: 0, now: ['1@cook'] }, k.halo(p[0], p[1], 32, 14)) + h.tag('Cook', 596, 600, { on: 0, now: ['1@cook'] }, h.at(R, 88, 18, -2));
    s += h.tag('One table: new soup', 300, 612, { on: 1, now: ['1@table'], wait: '@table' }, h.at(R, -8, -56));
    s += h.paper(x, 112, w, 176, 'Old recipe card', '#8E9F66', { on: 2, now: ['2@card'], wait: '@old' }) + part('<circle cx="' + (x + w / 2) + '" cy="118" r="9" fill="' + RED + '"/>', KP({ on: 2, wait: '@stays' })) + h.txt(x + 26, 210, 'Always on the wall', { on: 2, wait: '@wall' }) + h.txt(x + 26, 254, 'Ready at once', { on: 2, wait: '@once' });
    s += h.card(x, 326, w, ['Guests do not like it?', 'The old soup comes back'], { on: 2, now: ['2@old'], wait: '@guests' }, RED);
    s += [['It tastes', '@tastes'], ['It starts small', '@starts'], ['It keeps the way back', '@keeps']].map(function (q, i) { return h.ltag(q[0], x, 478 + i * 52, { on: 3, now: ['3' + q[1], '4@same'], wait: q[1] }); }).join('');
    return { s: s };
  };
  // step 5: the belt with three gates, and the block goes through them
  S[5] = function () {
    var s = '', G = { x: 640, y: 330, rx: -13, ry: -15 }, b = k.belt('b5', G), html = b.html(['Tests', 'Eval', 'Try']) + v.solid('b5n', 'Change', 118, 56, 'blue', { d: 60, fs: 25, r: 12 }), at = [[2, L(2, '@first')], [3, L(3, '@second')], [4, L(4, '@third')]], th = b.base([], at), P = [-420, -340, -130, 95];
    [0, 1, 2].forEach(function (i) { th.push(['b5h' + i, [[0, b.phone(i)]]], ['b5s' + i, [[99, b.phone(i)]]]); });
    th.push(['b5n', [[0, b.box(P[0])], [2, b.box(P[1]), 'go', L(2, '@runs'), 900], [3, b.box(P[2]), 'go', L(3, '@questions') - 200, 1100], [4, b.box(P[3]), 'go', L(4, '@starts') - 200, 1100]]]);
    s += v.scene(html, { on: 0 }, 'b5s', k.cam3) + part(label(0, 126, 'Three gates', null, { left: 96 }), { on: 1, now: ['1@three'], wait: '@three' }) + w4.txt(1184, 134, 'Your customers', { on: 0 }, { a: 'end', s: bold });
    [['Fast tests', 'No model, seconds', 2, '@fast', '@pull'], ['Eval', 'Real questions', 3, '@eval', '@questions'], ['New version', 'No customers yet', 4, '@version', '@customer']].forEach(function (q, i) { s += k.duo(96 + i * 372, 470, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, i === 1 ? GREEN : NAVY, 0, { on: q[2], wait: q[4] }); });
    s += part(k.dev ? '<g transform="translate(120 604)">' + k.logo('github', 0, 0, 34) + '</g>' + text(152, 612, 'GitHub Actions', B) : '', KP({ on: 5, now: [], wait: '@github' })) + w4.chip(420, 604, 380, '.github/workflows/ci.yml', { on: 5, now: ['5@file'], wait: '@file' });
    return { s: s, go: k.d3(5, th) };
  };
  // step 6: the cheap job, the filter, and the job that asks the model
  S[6] = function () {
    var s = '', X = 96, W = 500, R = 664, RW = 520;
    s += w4.win(X, 108, W, 230, 'Job 1: tests, no model', 'code', { on: 0, now: ['1@job'] }) + [['Broken code', '@code'], ['Answers of the API', '@answers'], ['Chat page', '@page']].map(function (q, i) { return w4.txt(X + 26, 206 + i * 48, q[0], { on: 2, wait: q[1] }) + w4.ok(X + W - 40, 198 + i * 48, { on: 2, wait: L(2, q[1]) + 200 }); }).join('');
    s += w4.win(X, 428, W, 130, 'Job 2: eval, minutes', 'model', { on: 3, now: ['3@eval', '5@eval'], wait: '@eval' }) + w4.txt(X + 26, 528, 'Waits for a reason', { on: 3, off: '5@eval', wait: '@waits' }) + w4.txt(X + 26, 528, 'Starts', { on: 5, wait: '@eval' }, B) + w4.ok(X + W - 40, 520, { on: 5, wait: '@starts' });
    s += w4.win(R, 108, RW, 230, 'Filter: the AI files', 'data', { on: 4, now: ['4@filter'], wait: '@filter' }) + [['Prompts', '@prompts'], ['Model names', '@model'], ['Search settings', '@search']].map(function (q, i) { return part(k.hi(R + 14, 198 + i * 48, RW - 28) + text(R + 26, 206 + i * 48, q[0]), KP({ on: 4, now: ['4' + q[1]].concat(i === 2 ? ['5@search'] : []), wait: q[1] })); }).join('');
    s += w4.chip(R, 494, RW, 'rag/retrieve.py changed', { on: 5, now: ['5@changed'], wait: '@changed' }) + w4.ar('M924,468 V364', [924, 350], { on: 5, wait: '@search' }, NAVY, { a: -90 }) + w4.ar('M654,300 C626,330 626,440 618,470', [608, 484], { on: 5, wait: '@eval' }, GREEN, { a: 125 });
    return { s: s };
  };
  S[7] = function () {
    var s = '', X = [85, 680];
    [['Skip the whole workflow', 3, '@whole'], ['Skip one job', 4, '@job']].forEach(function (q, i) { var x = X[i], a = q[1];
      s += h.win(x, 112, 504, 210, i ? 'Workflow 2' : 'Workflow 1', 'serve', { on: 0, now: ['1@filter'] }) + h.box('code', 'Tests', x + 26, 206, 200, { on: 0 }, 72) + h.box('model', 'Eval', x + 278, 206, 200, { on: 0 }, 72);
      s += part(i ? '<rect x="' + (x + 268) + '" y="196" width="220" height="92" rx="12" fill="none" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="7 7"/>' : '<rect x="' + (x + 8) + '" y="166" width="488" height="148" rx="12" fill="none" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="7 7"/>', KP({ on: a, wait: '@skips' }));
      s += h.tag(q[0], x + 252, 358, { on: a, now: [a + q[2]], wait: '@skips' }) + h.ar('M' + (x + 252) + ',386 V404', [x + 252, 416], { on: a, wait: '@check' }, null, { a: 90 }); });
    s += h.card(X[0] + 62, 428, 380, ['Required check', 'Pending: no answer'], { on: 3, now: ['3@check'], wait: '@check' }, RED) + h.card(X[1] + 62, 428, 380, ['Required check', 'Counts as a success'], { on: 4, now: ['4@check'], wait: '@check' }, GREEN);
    s += h.tag('GitHub: this check must pass before a merge', 632, 400, { on: 2, off: 3, now: ['2@check'], wait: '@say' });
    s += h.tag('Merge blocked', X[0] + 220, 580, { on: 3, now: ['3@merge'], wait: '@merge' }) + h.no(X[0] + 350, 580, { on: 3, wait: '@blocked' }) + h.tag('Merge open', X[1] + 220, 580, { on: 4, now: ['4@success'], wait: '@success' }) + h.ok(X[1] + 334, 580, { on: 4, wait: '@success' });
    return { s: s };
  };
  // step 8: two trays with the same ten real questions. First the bot of Sam, then main; the two that only the change lost get a ring of light
  S[8] = function () {
    var s = '', T = { rx: -10, ry: -8 }, YA = 214, YB = 372, BA = [3, 6, 7, 8], BB = [3, 8], html = '', th = [], a1 = L(1, '@ten'), a2 = L(2, '@six'), b4 = L(4, '@runs'), b5 = L(5, '@eight');
    [['8a', YA, BA, 1, a1, 2, a2], ['8b', YB, BB, 4, b4, 5, b5]].forEach(function (q) { var P = Object.assign({ x: 716, y: q[1] }, T), i; html += v.glass('t' + q[0], 720, 104, '', { d: 60, r: 22, e: 7 }); th.push(['t' + q[0], [[q[3], P, 'slide', Math.max(0, q[4] - 600), 600]]]);
      for (i = 0; i < 10; i++) { var I = v.on(P, { x: -315 + i * 70, y: 0, z: -12 }), bad = q[2].indexOf(i) >= 0; html += v.solid(q[0] + 'q' + i, i + 1, 56, 64, 'sky', { d: 32, r: 10, fs: 26 }) + v.solid(q[0] + 'r' + i, i + 1, 56, 64, bad ? 'clay' : 'mint', { d: 32, r: 10, fs: 26 }); th.push([q[0] + 'q' + i, [[q[3], I, 'drop', q[4] + i * 60, 520], [q[5], 0, 'cut', q[6] + i * 60]]], [q[0] + 'r' + i, [[q[5], I, 'in', q[6] + i * 60 - 40], [6, I, q[0] === '8a' && (i === 6 || i === 7) ? 'hop' : 'go', L(6, i === 6 ? '@bounced' : '@strange')]]]); } });
    s += [['Change of Sam', 'MIN_SCORE 0.7', YA, 1, 0, '6 of 10', 2, '@six'], ['Main', 'MIN_SCORE 0.5', YB, 4, '@main', '8 of 10', 5, '@eight']].map(function (q) { return w4.txt(96, q[2] - 6, q[0], { on: q[3], wait: q[4] }, B) + w4.txt(96, q[2] + 26, q[1], { on: q[3], wait: q[4] }, { c: 'k' }) + part(text(1184, q[2] + 10, q[5], { a: 'end', s: 'font-size:28px;font-weight:700' }), KP({ on: q[6], wait: q[7] })); }).join('') + v.scene(html, { on: 0 }, 't8s', k.cam3);
    s += part(label(0, 126, 'Real questions, checked by code', null, { left: 96 }), { on: 1, now: ['1@code'], wait: '@code' }) + part(label(0, 126, 'Bad, or normal?', null, { left: 500 }), { on: 3, now: ['3@bad'], wait: '@bad' });
    s += [['7: My payment bounced. Will you try it again?', '@bounced'], ['8: Someone called and asked for my PIN. Was that you?', '@strange']].map(function (q, i) { return w4.block(96, 452 + i * 66, 700, 54, '', '#fff', '#AEB8CB', { on: 6, now: ['6' + q[1]], wait: q[1] }) + w4.txt(120, 487 + i * 66, q[0], { on: 6, wait: q[1] }) + w4.txt(1184, 487 + i * 66, 'Now: "I don\'t know"', { on: 6, wait: q[1] }, { a: 'end', s: bold }); }).join('') + w4.note(96, 620, 'Real runs of qwen3.5:4b', { on: 2, wait: '@six' });
    return { s: s, go: k.d3(6, th) };
  };
  // step 9: the real output of the gate, and the red check in the pull request
  S[9] = function () {
    var s = '', X = 96, W = 1088, T = [["Smoke eval: 6/10 pass, main had 8", 1, '@compares'], ["Now failing: ['bounced-retry', 'pin-call']", 1, L(1, '@question') + 300], ["BLOCKED: 2 fewer cases pass than on main (allowed: 1)", 4, '@two']];
    s += w4.term(X, 108, W, 236, 'evals/gate.py main.jsonl now.jsonl', { on: 0, now: ['1@gate'] }) + T.map(function (q, i) { return w4.cmd(X + 12, 196 + i * 50, W - 24, q[0], { on: q[1], now: i === 1 ? ['5@names'] : i === 2 ? ['4@two'] : ['1@compares'], wait: q[2] }, i === 2 ? 1 : 0); }).join('');
    s += [['One lost', 'It can be chance', 2, '@one', GREEN, 'ok'], ['Two or more lost', 'The gate says no', 3, '@two', RED, 'no']].map(function (q, i) { return k.duo(X + i * 288, 382, 268, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, q[4], 0, { on: q[2], wait: q[3] }); }).join('');
    s += w4.pr(704, 372, 480, 226, 'Fewer answers off topic', 52, { on: 4, now: ['4@check'], wait: '@check' }) + w4.no(740, 470, { on: 4, wait: '@red' }) + w4.txt(766, 486, 'Smoke eval', { on: 4, wait: '@red' }, B) + w4.txt(1158, 486, 'Failed', { on: 4, off: '5@puts', wait: '@red' }, { a: 'end' }) + w4.block(728, 522, 432, 54, 'Merging is blocked', '#F4E2DD', RED, { on: 4, now: ['4@merge'], wait: '@closes' });
    s += w4.who('Sam', 150, 594, 1.05, { on: 5, now: ['5@sam'], wait: '@sam' }, {}, 0) + w4.src(210, 560, 440, ' ', 'MIN_SCORE = ' + C.n('0.5'), { on: 5, now: ['5@number'], wait: '@old' }, 'add');
    return { s: s };
  };
})();
