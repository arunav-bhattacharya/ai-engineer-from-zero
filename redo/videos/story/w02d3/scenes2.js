/* Steps 9 to 16: the coding assistant, a bigger window, the full job, less text or a bigger window, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.t3, w = k.work, u = k.dv, KP = w.KP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, C3 = t.C, C = k.tokd;

  // step 10: /context in the terminal, the log, and three ways to make room
  S[10] = function () {
    var s = '', X = 96, W = 640, RX = 764, RW = 420, IX = X + 16, IW = W - 32, O = function (n, wd) { return { on: n, now: [n + wd], wait: wd }; };
    s += w.claude(X, 106, W, 386, { on: 0, now: ['1@claude'] });
    s += w.you(IX, 244, IW, 'fix the refund test', { on: 0, off: '2@types' }) + w.did(IX, 290, IW, 'Bash', 'pytest refund_test.py', { on: 1, off: '2@types', wait: '@window' }, 1) + w.out(IX, 324, IW, 'FAILED refund_test', { on: 1, off: '2@types', wait: '@look' }, 1) + w.ask(IX, 420, IW, { on: 0, off: '2@types' });
    s += w.you(IX, 244, IW, '/context', { on: 2, now: ['2@slash'], wait: '@slash' });
    s += w.cells(X + 34, 280, [['Rules', 2, '#7DBDAE', '4k', O(3, '@rules')], ['Files', 11, '#7FA3DD', '22k', O(3, '@files')], ['Chat', 7, '#A997D6', '14k', O(3, '@chat')], ['Build log', 48, '#D97757', '96k', O(4, '@build')], ['Free', 32, 0, '64k', { on: 2, wait: '@fills' }]], { on: 2, wait: '@shows' }, { w: 300, gap: 44 });
    s += w.note(X + W - 4, 516, 'Example numbers', { on: 3, wait: '@rules' }, 'end');
    s += w.term(RX, 106, RW, 386, 'build.log', { on: 4, now: ['4@log'], wait: '@build' });
    ['&gt; compile', '&gt; test', '  ... 2,140 lines', 'FAILED refund_test', '  expected 84', '  but was 0', '  ... 310 lines'].forEach(function (l, i) { var e = i > 2 && i < 6; s += w.cmd(RX + 12, 184 + i * 45, RW - 24, e ? '<tspan fill="#FF6B5E">' + l + '</tspan>' : l, { on: 4, now: e ? ['4@error', '5@lines'] : [], wait: L(4, '@pasted', 0) + i * 130 }, e); });
    var q = function (i, a, b, on, wa, wb) { var x = X + i * 368; return u.duo(x, 534, 352, a, b, { on: on, now: [on], wait: wa }, NAVY, {}, { on: on, wait: wb }); };
    s += q(0, 'Next time', 'Only the lines at the error', 5, '@next', '@only') + q(1, 'New task: /clear', 'The chat starts empty', 6, '@new', '@chat') + q(2, 'Same task: /compact', 'A short summary stays', 7, '@same', '@short');
    return { s: s, dy: 6 };
  };

  // step 11: a bigger window
  S[11] = function () {
    var s = '', X = 96, w3 = L(3, '@allows', 0), R = [['A small computer starts with', 4096, 1, '@bigger'], ['A laptop with 32 GB starts with', 32768, 3, 0], ['The model allows', 262144, 3, '@allows']];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="1088" height="248" rx="12"/>' + text(X + 28, 150, 'The window in Ollama is a setting', B) + '<path d="M' + X + ',172 H1184" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 0 }));
    s += R.map(function (r, i) { var y = 208 + i * 54, W = Math.max(8, 480 * r[1] / 262144); return part(text(X + 28, y + 8.2, r[0]) + '<rect class="bar" x="500" y="' + (y - 17) + '" width="' + W + '" height="34" rx="6"/>' + text(500 + W + 12, y + 8.2, r[1].toLocaleString('en-US')), KP({ on: r[2], now: i ? (r[3] ? [r[2] + r[3]] : []) : ['2@small'], wait: i === 1 ? 300 : r[3] })); }).join('');
    s += part(label(0, 140, 'Setting: num_ctx', null, { right: 1160 }), { on: 2, now: ['2@setting'], wait: '@setting' });
    s += part(label(0, 228, 'Needs more memory', null, { right: 1160 }), { on: 3, now: ['3@memory'], wait: '@bigger' });
    s += part('<rect class="sheet" x="' + X + '" y="384" width="1088" height="238" rx="12"/>' + text(X + 28, 426, 'More text, better answer?', B) + '<path d="M' + X + ',446 H1184" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 4, wait: 0 }));
    s += w.note(1160, 426, 'Study by Chroma, 2025: 18 models', { on: 5, wait: '@study' }, 'end');
    s += part('<rect class="hl" x="' + (X + 14) + '" y="458" width="1060" height="66" rx="9"/>' + k.page(144, 491, .8, '#2C4273') + text(270, 499.2, 'Only the right text: about 300 tokens'), KP({ on: 5, now: ['6@three'], wait: '@study' }));
    s += part(k.tick(980, 491) + text(1004, 499.2, 'Better', w.G), KP({ on: 6, wait: '@better' })) + part('<rect class="hl hbad" x="' + (X + 14) + '" y="536" width="1060" height="66" rx="9"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return k.page(144 + i * 12, 569, .8); }).join('') + text(270, 577.2, 'Everything: about 113,000 tokens'), KP({ on: 5, now: ['6@hundred#2'], wait: '@study+300' })) + part(label(0, 569, 'Context rot', null, { left: 962 }), { on: 7, now: ['7@context'], wait: '@context' });
    return { s: s, dy: 6 };
  };

  // steps 11 to 13: the five questions at the left, the work at the right
  var QS = [['Was text cut?', 'Yes: sent 6,080, read 2,051', 'chat'], ['How much fits?', 'Room for 6 notes, so 5', 'code'], ['Which five notes?', 'The closest to the question', 'data'], ['Is the answer right?', 'Yes: $84, by June 12', 'ollama'], ['Can it come back?', 'No: a test finds a cut', 'pytest']];
  var PX = 576, PW = 608, z = [0, 0], old = { num: z, q: z, ans: z };
  var two = function (y, on, sent, read, ws, wr, bad) { var F = 430 / 6080; return [['Sent', sent, ws, '#A9B5CD'], ['Read', read, wr, bad ? '#C07F6E' : '#7FA487']].map(function (r, i) { var W = r[1] * F; return part(text(PX, y + i * 46 + 8, r[0], B) + '<rect x="' + (PX + 74) + '" y="' + (y + i * 46 - 17) + '" width="' + W + '" height="34" rx="6" fill="' + r[3] + '"/>' + text(PX + 74 + W + 12, y + i * 46 + 8, r[1].toLocaleString('en-US')), KP({ on: on, wait: r[2] })); }).join(''); };

  S[12] = function () {
    var s = u.list(QS, [{ now: [2, '7@cut'], num: [1, 300], q: [2, '@was'], ans: [7, '@yes'] }, { num: [1, 500] }, { num: [1, 700] }, { num: [1, 900] }, { num: [1, 1100] }]);
    s += part(k.halo(PX + 52, 270, 46, 22) + k.draw('Figure', PX + 52, 270, 1.5, Object.assign({}, k.CAST.Grace)), KP({ on: 0, off: 3, now: ['1@grace'] })) + w.issue(PX + 128, 112, 480, 232, 'Wrong refund date', 31, { on: 0, off: 3, now: ['1@repairs'] }, { by: 'assigned to Grace' }) + w.comment(PX + 144, 244, 448, 'support', [['The app must say', 'June 12', 0, '#4C7A57']], { on: 0, off: 3 }) + w.card(PX + 128, 368, 480, ['Sent to the model: 12 notes', 'Read by the model: ?'], { on: 2, off: 3, now: ['2@cut'], wait: '@was' });
    s += w.ide(PX, 112, PW, 190, 'support_app.py', { on: 3, now: ['3@server'], wait: 0 });
    s += w.src(PX + 12, 188, PW - 24, 1, 'reply = ' + C.f('ask_model') + '(call)', { on: 3, now: ['3@server'], wait: '@server' }) + w.src(PX + 12, 226, PW - 24, 2, 'read = reply.usage.prompt_tokens', { on: 3, now: ['3@tokens'], wait: '@tokens' }) + w.src(PX + 12, 264, PW - 24, 3, 'log.' + C.f('info') + '(' + C.s('"sent=%d read=%d"') + ', sent, read)', { on: 4, now: ['4@log'], wait: '@writes' }, 'add');
    s += w.term(PX, 330, PW, 142, 'Log of the support app', { on: 5, now: ['5@log'], wait: '@asks' }) + w.cmd(PX + 12, 402, PW - 24, '$ tail -1 app.log', { on: 5, wait: '@looks' }) + w.cmd(PX + 12, 440, PW - 24, 'issue 31: sent=6080 read=2051', { on: 6, now: ['6@sent'], wait: 0 }, 1);
    s += two(524, 6, 6080, 2051, '@six', '@two', 1) + part('<rect x="' + (PX + 74 + 145 + 78) + '" y="553" width="207" height="34" rx="6" fill="' + C3.bad + '" stroke="' + BAD + '" stroke-width="1.2" stroke-dasharray="7 6"/>' + text(PX + 74 + 145 + 78 + 103, 578, 'Cut', { a: 'middle', c: 'badt' }), KP({ on: 7, wait: '@cut' }));
    s += w.note(PX + PW, 624, 'Example numbers', { on: 6, wait: '@two' }, 'end');
    return { s: s, dy: 4 };
  };

  // step 13: the plan. 608 px for 4,096 tokens
  S[13] = function () {
    // the same tray of glass, 4,096 tokens long: first the room for the answer, then the parts that must be there, then as many notes as fit
    var v = k.low, Z = 580 / 4096, W = 580, H = 70, SY = 262, N = [2, 3, 7, 10, 11], w5 = L(5, '@five', 0), ORDER = [3, 2, 7, 10, 11], i;
    var P = { x: PX + W / 2 + 12, y: 203, rx: -14, ry: 0 }, at = function (from, tok, more) { return v.on(P, Object.assign({ x: -W / 2 + (from + tok / 2) * Z, y: 1, z: -14 }, more)); };
    var B13 = [['a', v.icon('<path d="M5 4.500h14a2 2 0 0 1 2 2v8.500a2 2 0 0 1-2 2h-6.500L8 20.500V17H5a2 2 0 0 1-2-2V6.500a2 2 0 0 1 2-2z"/>', 28, '#2F6B4C').replace('margin-left:auto', ''), 3596, 500, 'mint', 20, 2], ['i', v.icon('doc', 28, '#4B3A78').replace('margin-left:auto', ''), 0, 600, 'violet', 20, 3], ['q', '', 600, 80, 'blue', 0, 3]]; for (i = 0; i < 5; i++) B13.push(['n' + i, 'Note', 680 + i * 450, 450, 'sand', 20, 5]);
    var s = u.list(QS, [old, { now: [1], num: z, q: [1, 0], ans: [5, '@five'] }, { now: [6], num: z, q: [6, 0], ans: [7, '@closest'] }, { num: z }, { num: z }]);
    s += v.scene(v.glass('g13w', W + 20, H + 24, '', { d: 66, r: 20, e: 6 }) + B13.map(function (b, m) { return v.solid('g13' + b[0], b[1], Math.max(8, b[3] * Z - 4), H, b[4], { fs: b[5], d: 40 }) + (m > 2 ? v.solid('g13x' + b[0], ORDER[m - 3], b[3] * Z - 4, H, ORDER[m - 3] === 3 ? 'blue' : 'sand', { fs: 24, d: 40 }) : ''); }).join(''), { on: 0 }, 'g13c', [2600, P.x + 'px 30%']) + w.txt(PX, 128, 'The window: 4,096 tokens', { on: 0 }, B);
    s += part(text(PX + (680 + 5 * 450 + 333) * Z + 6, 214, 'Free', { a: 'middle', c: 'k' }), KP({ on: 5, wait: '@free' }));
    s += part('<rect class="sheet" x="' + PX + '" y="' + SY + '" width="' + PW + '" height="208" rx="12"/>', KP({ on: 2, wait: 0 }));
    [['1. Room for the answer', '500', C3.ans, 2, '@answer', '@five'], ['2. Instructions', '600', C3.ins, 3, '@six', '@six'], ['3. Question', '80', '#9DB3DC', 3, '@eighty', '@eighty'], ['4. Left for the notes', '2,916', C3.note, 4, '@left', '@two']].forEach(function (r, i) { var y = SY + 32 + i * 48; s += part('<rect class="hl" x="' + (PX + 10) + '" y="' + (y - 22) + '" width="' + (PW - 20) + '" height="44" rx="8"/><rect x="' + (PX + 24) + '" y="' + (y - 11) + '" width="22" height="22" rx="5" fill="' + r[2] + '" stroke="#8793AC" stroke-width="1.1"/>' + text(PX + 62, y + 8, r[0], i === 3 ? B : {}) + text(PX + PW - 28, y + 8, r[1], { a: 'end', s: w.bold }), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })); });
    s += w.txt(PX, 510, 'The 12 notes of the case', { on: 6, wait: 0 }, B);
    for (i = 0; i < 12; i++) { var p = PX + i * 51.2, q = N.indexOf(i + 1) > -1; s += part('<rect class="card" x="' + p + '" y="528" width="45" height="44" rx="8"/>' + text(p + 22.5, 558.2, i + 1, { a: 'middle' }), { on: 6, now: q ? ['7@closest', 8] : [], wait: i * 50 }); }
    s += part(label(0, 612, 'Note 3 is the first', [PX + 2 * 51.2 + 22, 574], { left: PX + 60 }), { on: 7, now: ['7@three'], wait: '@three' }) + part(label(0, 612, 'Lesson: Embeddings', null, { right: PX + PW }), { on: 8, now: ['8@embeddings'], wait: '@embeddings' });
    var none = { x: 0, y: 0, o: 0 };
    function rest(n) { v.move('g13w', false, [[0, P]]); B13.forEach(function (b, m) { v.move('g13' + b[0], false, [[0, n >= b[6] && !(m > 2 && n >= 7) ? at(b[2], b[3]) : none]]); if (m > 2) v.move('g13x' + b[0], false, [[0, n >= 7 ? at(b[2], b[3]) : none]]); }); }
    var go = {}; [0, 1, 4, 6, 8].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (mv) { rest(2); v.move('g13a', mv, v.drop(at(3596, 500), L(2, '@answer', 100))); };
    go[3] = function (mv) { rest(3); v.move('g13i', mv, v.drop(at(0, 600), L(3, '@instructions', 100))); v.move('g13q', mv, v.drop(at(600, 80), L(3, '@question', 100))); };
    go[5] = function (mv) { rest(5); B13.slice(3).forEach(function (b, m) { v.move('g13' + b[0], mv, v.drop(at(b[2], b[3]), w5 + m * 170)); }); };
    // each note turns over and shows its number; note three is the blue one
    go[7] = function (mv) { rest(7); if (!mv) return; var a = L(7, '@notes', 0), three = L(7, '@three', 100); B13.slice(3).forEach(function (b, m) { var q = at(b[2], b[3]), t = a + m * 130, up = Object.assign({}, q, { y: q.y - 16, z: q.z + 40 });
      v.move('g13' + b[0], true, [[0, q], [t, q, v.IN], [t + 230, Object.assign({}, up, { ry: q.ry + 84 })], [t + 240, Object.assign({}, up, { ry: q.ry + 84, s: .001 })], [t + 900, Object.assign({}, q, { s: .001 })]]);
      v.move('g13x' + b[0], true, [[0, Object.assign({}, up, { ry: q.ry - 84, s: .001 })], [t + 230, Object.assign({}, up, { ry: q.ry - 84, s: .001 })], [t + 240, Object.assign({}, up, { ry: q.ry - 84 }), v.OUT], [t + 620, q], [Math.max(t + 640, three), q, v.IO], [Math.max(t + 640, three) + 260, m ? q : Object.assign({}, q, { y: q.y - 14, z: q.z + 40 }), v.IO], [Math.max(t + 640, three) + 640, q]]); }); };
    return { s: s, dy: 4, go: go };
  };

  // step 14: the answer, the two numbers, the test, the pull request
  S[14] = function () {
    var s = u.list(QS, [old, old, old, { now: [1], num: z, q: [1, 0], ans: [2, '@twelfth'] }, { now: [5], num: z, q: [5, 0], ans: [6, '@fails'] }]);
    s += w.phone(PX, 106, 270, { on: 0 }, { h: 268, name: 0 }) + w.chat(PX, 106, 270, [{ me: 1, t: 'When does my refund come?', o: { on: 0, now: ['2@asks'] } }, { t: '$84 on your card by June 12', o: { on: 2, now: ['2@app'], wait: '@eighty' } }], { at: 54 });
    s += w.term(PX + 300, 112, PW - 300, 98, 'app.log', { on: 0, now: ['3@numbers'] }) + w.cmd(PX + 312, 182, PW - 324, 'sent=2930 read=2950', { on: 2, now: ['3@close'], wait: '@asks' }) + w.card(PX + 300, 234, PW - 300, ['Same model', 'Only new text'], { on: 4, now: ['4@text'], wait: '@model' }, '#7FA487');
    s += w.ide(PX, 382, PW, 134, 'test_window.py', { on: 5, now: ['6@test'], wait: '@fault' });
    s += w.src(PX + 12, 454, PW - 24, 1, 'sent, read = ' + C.f('ask') + '(' + C.s('"issue 31"') + ')', { on: 6, now: ['6@compares'], wait: '@test' }) + w.src(PX + 12, 490, PW - 24, 2, C.k('assert') + ' read &gt; ' + C.n('0.9') + ' * sent', { on: 6, now: ['6@fails'], wait: '@numbers' });
    s += w.pr(PX, 532, 458, 106, 'Plan the call', 32, { on: 7, now: ['7@pull'], wait: '@opens' }) + w.approved(PX + 18, 612, 'Max approved these changes', { on: 7, wait: '@yes' });
    s += part(k.halo(PX + 538, 604, 34, 16) + k.draw('Figure', PX + 538, 604, .92, Object.assign({}, k.CAST.Max, { flip: 1 })), KP({ on: 7, now: ['7@teammate'], wait: '@teammate' })) + w.note(PX + 538, 636, 'Max, teammate', { on: 7, wait: '@teammate' }, 'middle');
    return { s: s, dy: 2 };
  };

  // step 15: three questions
  S[15] = function () {
    return { s: u.when([
      ['Is a part of the text enough?', 'For example one date', 'Yes', 'Send only that part', 'Lower cost, earlier answer', 2, '@part', 3, '@send', '@costs', GREEN],
      ['Must the model read all of it?', 'A summary of the full case', 'Yes', 'Take a bigger window', 'Or summarize in parts', 4, '@summary', 5, '@take', '@summarize', NAVY],
      ['Must one fact be always right?', 'A date that an agent confirmed', 'Yes', 'Give it a database field', 'Send the field in each call', 6, '@date', 7, '@give', '@send', GREEN]
    ], ['A short question, a short text', 'You need no plan', 8, '@short', '@no']), dy: 10 };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: u.dos([
      ['Keep room for the answer first', 'With no room, it stops in the middle', 2, '@keep', '@no'],
      ['Log the tokens: sent and read', 'A cut has no error', 3, '@log', '@because'],
      ['Set the size of the window', 'The start value can be small', 4, '@set', '@because'],
      ['Start an empty chat for a new task', 'Old text still costs tokens', 5, '@start', '@because']], [
      ['Paste a full log or book', 'Text that you do not need can hurt', 6, '@paste', '@because'],
      ['Trust an answer that sounds sure', 'It sounds sure also after a cut', 7, '@trust', '@sounds'],
      ['Send a chat without a limit', 'Write a summary of the old part', 8, '@send', '@write'],
      ['Keep a fact only in the chat', 'A summary can lose it', 9, '@keep', '@because']]), dy: 4 };
  };

  // step 17: the whole picture, and the turn of the viewer
  S[17] = function () {
    var s = '', X = 96, WX = 290, WW = 540, Y = 176, H = 104, TY = 420, V = [X + 28, X + 330, X + 560, X + 830];
    s += w.win(X, 122, 150, 220, 'App', 'chat', { on: 0, now: ['2@app', '5@app'] }) + part(text(X + 75, 222, 'Instructions', { a: 'middle' }) + text(X + 75, 262, 'Best notes', { a: 'middle' }) + text(X + 75, 302, 'Question', { a: 'middle' }), KP({ on: 2, wait: '@instructions' }));
    s += w.ar('M254,' + (Y + 52) + ' H270', [282, Y + 52], { on: 2, now: ['2@sends'], wait: '@sends' }) + w.txt(WX + 12, Y - 34, 'Context window', { on: 1, wait: 300 }, B);
    var v = k.low, P = { x: WX + WW / 2 + 2, y: Y + H / 2, rx: -13, ry: 0 }, B17 = [['i', 'Instructions', 140, 'violet', '@instructions', 2], ['n', 'Best notes', 132, 'sand', '@best', 2], ['q', 'Question', 112, 'sky', '@question', 2], ['a', 'Answer', 104, 'mint', '@answer', 3]], px = -WW / 2 + 22, none = { x: 0, y: 0, o: 0 };
    B17.forEach(function (b) { b.push(px + b[2] / 2); px += b[2] + 3; }); var at = function (b) { return v.on(P, { x: b[6], y: 1, z: -16 }); };
    s += v.scene(v.glass('g17w', WW - 14, H + 14, '', { d: 74, r: 22, e: 7 }) + B17.map(function (b) { return v.solid('g17' + b[0], b[1], b[2], H - 14, b[3], { fs: 22, d: 46 }); }).join(''), { on: 1, wait: 300 }, 'g17c', [2600, P.x + 'px 30%']);
    s += w.ar('M838,' + (Y + 52) + ' H866', [878, Y + 52], { on: 3, wait: 0 }) + w.net(958, Y + 34, .84, 'm16', { on: 1, now: ['3@answer'], wait: 600 }, 'Model');
    s += part(label(560, 338, 'Too long: a cut, no error'), { on: 4, now: ['4@cut'], wait: '@cut' });
    s += w.card(1050, 150, 134, ['Log', 'Sent', 'Read'], { on: 5, now: ['5@two'], wait: '@compares' });
    s += part(k.paper(X, TY, 1088, 210, 'Your turn: one call in your own project', NAVY), KP({ on: 6, now: [], wait: '@open' }));
    ['Call', 'Window', 'You send', 'The model reads'].forEach(function (h, i) { var wd = ['6@one', '7@window', '7@send', '7@reads'][i].split('@'), o = { on: +wd[0], wait: '@' + wd[1] }, o2 = { on: +wd[0], wait: L(+wd[0], '@' + wd[1], 0) + 300 }; s += w.txt(V[i], TY + 100, h, o, { c: 'k' }) + w.txt(V[i], TY + 142, ['Support app', '4,096', '2,930', '2,950'][i], o2) + w.txt(V[i], TY + 184, ['Your call', '?', '?', '?'][i], o2, i ? { c: 'badt', s: w.bold } : B); });
    function rest(n) { v.move('g17w', false, [[0, P]]); B17.forEach(function (b) { v.move('g17' + b[0], false, [[0, n >= b[5] ? at(b) : none]]); }); }
    var go = {}; [0, 1, 5, 6, 7].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (mv) { rest(2); B17.slice(0, 3).forEach(function (b) { v.move('g17' + b[0], mv, v.drop(at(b), L(2, b[4], 100))); }); };
    go[3] = function (mv) { rest(3); v.move('g17a', mv, v.drop(at(B17[3]), L(3, '@answer', 200))); v.glow('g17wr', mv, L(3, '@window', 100), 1500); k.pulse('m16', mv, [L(3, '@answer', 0)]); };
    go[4] = function (mv) { rest(4); v.glow('g17wr', mv, L(4, '@cut', 200), 1500); };
    return { s: s, dy: 6, go: go };
  };
})();
