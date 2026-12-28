/* Steps 1 to 8: the empty chat, the clock, the office of the lawyer (one time), the same in the app, the harness, the limit */
(function () {
  var k = KIT, S = k.S, t = k.o12, w = k.work, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, A = t.A, at = t.at, KP = t.KP, RED = t.RED, X = 700, W = 480;

  // step 2: the chat of the customer, and the trace in the terminal of Kate
  S[2] = function () {
    k.dir = 'bill-app';
    var s = '', PX = 920, PW = 264;
    s += w.who('Kate', 164, 252, 1.5, { on: 0, now: ['1@kate', '4@kate'] }) + w.card(262, 122, 470, ['On call today', 'The app breaks: Kate repairs it'], { on: 1, now: ['1@call'], wait: '@call' });
    s += w.phone(PX, 106, PW, { on: 0, now: ['2@app'] }, { name: 'Bill app' }) + w.chat(PX, 106, PW, [{ t: 'Ask me about your payments', o: { on: 2, now: ['2@chat'], wait: '@assistant' } }, { me: 1, t: 'Did both payments go through? How much do I owe?', o: { on: 3, now: ['3@did'], wait: '@asks' } }, { t: '•  •  •', o: { on: 3, wait: '@owe' } }]);
    s += t.shell(96, 330, 800, 3, 'Terminal: the trace of one run', [['', { on: 4, wait: 0 }], ['call 1: 495 tokens, stop_reason tool_use', { on: 5, now: ['5@one'], wait: '@shows' }], ['█', { on: 5, now: ['5@nothing'], wait: '@nothing' }]], { on: 4, now: ['4@trace'], wait: '@runs' }) + w.typ('ty2', 108, 400, 776, '$ uv run python harness.py', { on: 4, now: [], wait: '@runs' }, L(4, '@same', 0), 46);
    s += t.duo(492, 522, 404, 'Payment service', 'No answer', { on: 6, now: ['6@service'], wait: '@payment' }, RED, w.BAD, { on: 6, wait: '@never' });
    return k.typed({ s: s, dy: 4 }, 6);
  };

  // step 3: the loop in code, and the time line of the run; one second is 8 units
  S[3] = function () {
    var s = '', X0 = 130, x = function (sec) { return X0 + sec * 8; }, Y = 484, ax = Y + 58;
    s += t.file(96, 112, 1088, 'agent_loop.py: run_agent', [[C.k('for') + ' step ' + C.k('in') + ' ' + C.f('range') + '(' + C.n('1') + ', steps + ' + C.n('1') + '):', { now: ['2@loop'] }], ['    ' + C.k('if') + ' time.' + C.f('monotonic') + '() - start &gt; seconds:' + C.c('   # the clock: 60 seconds'), { now: ['1@clock', '3@clock', '5@hand'] }], ['        ' + C.k('return') + ' ' + C.s('f"Stopped: the run took more than {seconds} seconds."')], ['    reply = ' + C.f('model') + '(messages)', { now: ['2@call'] }], ['    text, err = ' + C.f('tool') + '(b.name, b.input)', { now: ['2@tool', '4@waits'] }]], { on: 0 }, 'Shorter here');
    s += part('<path d="M' + X0 + ',' + ax + ' H1160" stroke="#8793AC" stroke-width="2"/>' + [0, 20, 40, 60, 80, 100, 120].map(function (q) { return '<path d="M' + x(q) + ',' + (ax - 6) + ' v12" stroke="#8793AC" stroke-width="2"/>' + text(x(q), ax + 34, q ? q + '' : '0 s', { a: 'middle' }); }).join(''), KP({ on: 1, wait: '@run' }));
    s += part('<path d="M' + x(60) + ',420 V' + ax + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 7"/>', KP({ on: 1, wait: '@sixty' })) + w.tag('60 seconds: the run must end', x(60), 416, { on: 1, now: ['1@sixty'], wait: '@sixty' });
    s += part('<rect class="hl" x="' + (x(0) - 5) + '" y="' + (Y - 31) + '" width="34" height="62" rx="9"/><rect x="' + x(0) + '" y="' + (Y - 26) + '" width="24" height="52" rx="6" fill="#8DA3C4"/>', KP({ on: 3, now: ['3@model'], wait: '@reads' })) + w.ltag('Model', 96, 416, { on: 3, now: ['3@model'], wait: '@model' });
    s += part('<rect class="hl" x="' + (x(3) - 5) + '" y="' + (Y - 31) + '" width="' + (117 * 8 + 10) + '" height="62" rx="10"/><rect x="' + x(3) + '" y="' + (Y - 26) + '" width="' + 117 * 8 + '" height="52" rx="8" fill="#F1E3DC" stroke="' + RED + '" stroke-width="1.6"/>' + text(x(8), Y + 8, 'Payment service: the code waits', B), KP({ on: 4, now: ['4@waits'], wait: '@waits' }));
    s += w.tag('Never back at line 2', x(60), 618, { on: 4, now: ['4@never'], wait: '@never' });
    s += part('<path d="M' + x(120) + ',' + (Y - 40) + ' V' + ax + '" stroke="' + RED + '" stroke-width="4"/>' + label(0, 416, 'Stopped by hand', null, { right: 1184 }), KP({ on: 5, now: ['5@stopped', '5@hand'], wait: '@stopped' }));
    return { s: s };
  };

  // step 4: the office
  S[4] = function () {
    var s = t.room({ on: 1, wait: 0 }) + t.kate({ on: 1, now: ['1@kate', '2@she'], wait: '@kate' }) + t.lawyer({ on: 1, now: ['1@lawyer', '3@lawyer', '4@lawyer'], wait: '@lawyer' }) + t.sec({ on: 5, now: ['5@secretary'], wait: '@secretary' });
    s += part(text(X, 140, 'The flat of Kate: its price', B) + k.share(X, 160, W, 54, [['Kate paid this', .62, '#C9D8C6'], ['', .38, '#EFEBE3']]), KP({ on: 2, wait: '@flat' })) + part('<rect class="hl" x="' + (X + W * .62 - 4) + '" y="154" width="' + (W * .38 + 8) + '" height="66" rx="10"/>' + k.share(X + W * .62, 160, W * .38, 54, [['The bank: ?', 1, '#F1DDD5']]), KP({ on: 2, now: ['2@owes', '3@amount'], wait: '@owes' }));
    s += t.paper(X, 250, W, 122, 'Contract', '#8793AC', { on: 3, now: ['3@contract'], wait: '@needs' }) + part(text(X + 26, 346, 'Still owed to the bank') + text(X + W - 28, 346, '?', { a: 'end', s: t.bold }), KP({ on: 3, now: ['3@amount'], wait: '@amount' }));
    s += part(k.msg(X, 410, ['Lawyer: ask the bank how', 'much Kate still owes.'], {}).s, KP({ on: 4, now: ['4@ask'], wait: '@ask' }));
    s += part(label(0, 530, 'The secretary makes the call', null, { left: X }), { on: 5, now: ['5@call'], wait: '@makes' }) + part(label(0, 584, 'The lawyer talks with Kate', null, { left: X }), { on: 5, now: ['5@talks'], wait: '@talks' });
    return { s: s };
  };

  // step 5: only music
  S[5] = function () {
    var ck = at(A, 82, 78, 64), px = 850, py = 470, T = ['0:20', '1:40', '3:10', '5:00'], w3 = L(3, '@display', 0), s;
    s = t.room({ on: 0 }) + t.kate({ on: 0 }) + t.lawyer({ on: 0 }) + t.sec({ on: 0, off: '4@ends', now: ['1@bank', '4@secretary'] }, A, { off: 1 }) + t.sec({ on: 4, wait: '@ends' });
    s += part(k.dev('bank', X + 56, 160, .9), KP({ on: 1, wait: 0 })) + part(k.msg(X + 128, 134, ['One moment, please.'], {}).s, KP({ on: 1, off: '4@ends', now: ['1@moment'], wait: '@one' })) + part(t.notes(X + 420, 168) + t.notes(X + 452, 160, '#A394B8'), KP({ on: 1, off: '4@ends', now: ['1@music'], wait: '@music' }));
    s += part(label(0, 120, 'Nobody looks at it', ck, { left: 440 }), { on: 2, now: ['2@clock', '2@nobody'], wait: '@clock' });
    s += part(k.halo(px, py - 40, 120, 90) + draw('DeskPhone', px, py, 1.35, { on: 1, t: '' }), KP({ on: 1, off: '4@ends', now: ['3@telephone'], wait: 300 })) + part(k.halo(px, py - 40, 120, 90) + draw('DeskPhone', px, py, 1.35, { t: '' }), KP({ on: 4, wait: '@ends' }));
    s += T.map(function (q, i) { return part(text(px + 32, py - 104, q, { a: 'middle', s: 'font-weight:650;font-size:30px' }), KP({ on: i === 3 ? 4 : i ? 3 : 1, off: i === 3 ? undefined : i === 2 ? '4@five' : i === 1 ? '3@minutes' : '3@display', wait: i === 3 ? '@five' : i === 2 ? '@minutes' : i ? w3 : 400 })); }).join('');
    s += part(label(0, 360, 'This call only', [px + 84, py - 112], { left: 984 }), { on: 3, now: ['3@minutes'], wait: '@minutes' }) + part(label(0, 420, '5 minutes: stop', null, { left: 984 }), { on: 4, now: ['4@five'], wait: '@five' });
    s += t.card(X, 520, W, ['Call book', 'Bank, 10:05, 5 minutes, no answer'], { on: 4, wait: '@call' }, GREEN);
    return { s: s };
  };

  // step 6: the red note
  S[6] = function () {
    var a = at(A, t.SP[0] - 16, t.SP[1] - 2, 34), b = at(A, t.LP[0] + 4, t.LP[1] - 1, 30), s;
    s = t.office({ l: ['1@lawyer', '3@lawyer', '4@lawyer'], s: ['2@secretary'], k: ['5@kate'] });
    s += part(k.msg(X, 124, ['Lawyer: what did the', 'bank say?'], {}).s, KP({ on: 1, off: 2, now: ['1@know'], wait: '@know' }));
    s += t.card(X, 124, W, ['Red note', 'No answer from the bank.', 'Do not guess.'], { on: 2, now: ['2@note', '2@answer', '2@guess'], wait: '@red' }, RED);
    s += part('<g id="rn6">' + t.red(.9) + '</g>', KP({ on: 2, wait: 0 }));
    s += part(label(0, 300, 'On the desk of the lawyer', null, { left: X }), { on: 3, now: ['3@desk'], wait: '@desk' });
    s += part(k.msg(X, 352, ['Lawyer: nobody knows the', 'amount today.'], {}).s, KP({ on: 4, now: ['4@nobody'], wait: '@nobody' }));
    s += part(k.xmark(X + 14, 482) + text(X + 40, 490, 'A number'), KP({ on: 5, wait: '@number' })) + part(k.tick(X + 14, 534) + text(X + 40, 542, 'A true answer', B), KP({ on: 5, now: ['5@true'], wait: '@true' }));
    return { s: s, go: { 2: function (mv) { var w = L(2, '@red', 0); k.fly('rn6', mv, [[0, a, 0], [w, a, 0], [w + 300, a, 1]]); }, 3: function (mv) { var w = L(3, '@puts', 0); k.fly('rn6', mv, [[0, a, 1], [w, a, 1, 'ease-in-out'], [w + 1200, b, 1]]); }, 4: function () { k.fly('rn6', false, [[0, b, 1]]); }, 5: function () { k.fly('rn6', false, [[0, b, 1]]); } } };
  };

  // step 7: each part of the office has its part in the app
  S[7] = function () {
    var s = '', f = .74, sheet = '<rect x="-19" y="-24" width="38" height="48" rx="4" fill="#fff" stroke="#46536E" stroke-width="1.8"/>', ln = function (n, y) { for (var i = 0, a = ''; i < n; i++) a += '<path d="M-11,' + (y + i * 9) + ' h' + (i % 2 ? 15 : 22) + '" stroke="#8793AC" stroke-width="2.2" stroke-linecap="round"/>'; return a; };
    var I = [k.ink.portrait(0, 36, .84, 'Leo', 1, {}), k.ink.portrait(0, 36, .84, 'Mia', 1, {}), k.dev('bank', 0, 0, .56), t.clock(0, 0, 25), t.red(1.4), sheet + '<rect x="-19" y="-24" width="38" height="10" rx="3" fill="#8DA3C4"/>' + ln(3, -6), sheet + '<rect x="-19" y="-24" width="38" height="10" rx="3" fill="#93AB90"/>' + ln(3, -6)];
    var J = [k.known('llm', 0, 0, 46), k.known('source', 0, 0, 46), k.known('tool', 0, 0, 46), '<rect x="-27" y="-17" width="54" height="34" rx="7" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(0, 7.4, '5 s', { a: 'middle', s: 'font-size:21px' }), '<rect x="-27" y="-17" width="54" height="34" rx="7" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/>' + k.xmark(0, 0), k.icon('data', 0, 0, 1.45), sheet + ln(4, -12)];
    var M = ['Lawyer', 'Secretary', 'Bank', 'Five minutes', 'Red note', 'File of Kate', 'Call book'], N = ['Model', 'Code around the model', 'Tool', 'Time limit for one call', 'FAILED', 'Saved state', 'Trace'], H = ['says what to ask next', '', 'a payment service', '', 'the first word of the result', '', ''];
    var ON = [[2, '@lawyer', '@model'], [3, '@secretary', '@code'], [4, '@bank', '@tool'], [5, '@five', '@limit'], [6, '@red', '@failed']];
    s += part(text(236, 122, 'Office', B), KP({ on: 0, now: ['1@office'] })) + part(text(700, 122, 'App', B), KP({ on: 0, now: ['1@app'] }));
    s += M.slice(0, 5).map(function (n, i) { var o = ON[i], b = o[0], Y = 184 + i * 94; return part('<g transform="translate(180 ' + Y + ')">' + I[i] + '</g><rect class="hl" x="224" y="' + (Y - 25) + '" width="180" height="50" rx="8"/>' + text(236, Y + 8.4, n), KP({ on: b, now: [b + o[1]], wait: o[1] })) + part(arrow('M430,' + Y + ' H560', [572, Y], NAVY), { on: b, cls: 'draw keep', wait: L(b, o[2], 450) }) + part('<g transform="translate(636 ' + Y + ')">' + J[i] + '</g><rect class="hl" x="688" y="' + (Y - 25) + '" width="' + (H[i] ? 496 : 300) + '" height="50" rx="8"/>' + text(700, Y + 8.4, N[i], B) + (H[i] ? text(700 + k.tw(N[i]) + 24, Y + 8.4, H[i]) : ''), KP({ on: b, now: [b + o[2]], wait: o[2] })); }).join('');
    return { s: s };
  };


})();
