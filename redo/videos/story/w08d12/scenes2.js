/* Steps 9 to 16 */
(function () {
  var k = KIT, S = k.S, t = k.o12, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED, X = 700, W = 480;

  // step 9: the limit in code, and what happens in time; 5 seconds are 380 units
  S[9] = function () {
    var s = '', x0 = 300, x5 = 680, a = 372, b = 446;
    s += t.code(96, 112, 1088, 'labs/w08/harness.py: the wait for a tool', [['worker = threading.Thread(target=call, daemon=True)', 2, ['2@thread'], '@starts'], ['worker.start()', 2, ['2@starts'], '@tool'], ['worker.join(seconds or None)' + '<tspan fill="#6B7690">    # here: 5 seconds</tspan>', 3, ['3@waits', '3@five'], '@waits']], { on: 1, wait: 0 });
    s += part(text(96, a + 8, 'Main code', B) + '<rect x="' + x0 + '" y="' + (a - 21) + '" width="' + (x5 - x0) + '" height="42" rx="7" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.6"/>' + text(x0 + 20, a + 8, 'waits 5 seconds'), KP({ on: 3, now: ['3@waits'], wait: '@main' }));
    s += part(text(96, b + 8, 'Tool', B) + '<path d="M' + x0 + ',' + (b - 21) + ' H1150 V' + (b + 21) + ' H' + x0 + ' Z" fill="#F1E3DC" stroke="' + RED + '" stroke-width="1.6" stroke-dasharray="8 6"/>', KP({ on: 2, wait: '@tool' })) + part(text(x0 + 20, b + 8, 'no answer, and no end'), KP({ on: 4, wait: '@no' }));
    s += part('<path d="M' + x5 + ',' + (a - 30) + ' V' + (b + 30) + '" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 4, wait: '@no' })) + part('<rect x="' + (x5 + 4) + '" y="' + (a - 21) + '" width="466" height="42" rx="7" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.6"/>' + text(x5 + 22, a + 8, 'goes on with a result of its own'), KP({ on: 4, now: ['4@harness'], wait: '@harness' }));
    s += t.card(96, 512, 1088, ['FAILED: get_payment_status gave no answer in 5 s. Do not call it again.', 'Tell the user that this data is not available now.'], { on: 5, now: ['5@failed', '5@call'], wait: '@failed' }, RED);
    return { s: s };
  };

  // step 10: the real run
  S[10] = function () {
    var s = '', q = k.msg(0, 104, ['Did both payments go through, and how much do I still owe?'], { right: 1184 }), P1 = '  tool get_payment_status {"payment_id": "PAY-0042"}: 5.0 s, error', P2 = P1.replace('42', '43');
    s += part(q.s, KP({ on: 1, now: ['1@question'], wait: 0 }));
    s += t.code(96, 172, 1088, 'The trace of this run', [['call 1: 495 tokens, stop_reason tool_use', 2, ['2@model'], '@model'], [P1, 2, ['2@five', '3@two', '5@two'], '@each'], [P2, 2, ['2@five', '3@two', '5@two'], L(2, '@each', 0) + 300], ['call 2: 607 tokens, stop_reason end_turn', 3, ['3@reads'], '@reads'], ['stop: answer after 2 calls, 1102 tokens, 20.8 s in this run', 5, ['5@last'], '@last']], { on: 1, wait: '@limit' });
    s += part('<rect class="hl" x="90" y="466" width="1008" height="88" rx="18"/>' + k.msg(96, 472, ['The system could not provide the information for payments PAY-0042 and', 'PAY-0043 right now. I apologize, but this data is currently unavailable to me.'], {}).s, KP({ on: 4, now: ['4@writes'], wait: '@writes' }));
    s += part(label(0, 592, 'The end looks normal', null, { left: 96 }), { on: 5, now: ['5@normal'], wait: '@looks' }) + t.note(400, 600, 'Real run of a small model on our computer (qwen3.5:4b); the same result in 5 of 5 runs', { on: 4, wait: '@available' });
    return { s: s };
  };

  // step 11: an answer with no data in it
  S[11] = function () {
    var s = '', lx = 204, ly = 384, z = 1.62;
    s += part(k.halo(lx, ly - 100, 150, 150) + draw('Letter', lx, ly, z), KP({ on: 1, now: ['1@letter'], wait: '@letter' })) + part(text(lx - 78, ly - 46, 'All is okay.', B), KP({ on: 2, wait: '@okay' })) + part(text(lx - 78, ly - 14, 'Amount:') + '<rect x="' + (lx + 22) + '" y="' + (ly - 36) + '" width="58" height="28" rx="4" fill="none" stroke="' + RED + '" stroke-width="2" stroke-dasharray="6 5"/>', KP({ on: 2, wait: '@amount' }));
    s += t.code(360, 118, 400, 'Result of a tool', [['{"id": "BILL-1002",', 3, [], '@tool'], [' "status": "ok"}', 3, ['3@status'], '@status']], { on: 3, wait: '@tool' }) + part(label(0, 306, 'No amount in it', null, { left: 360 }), { on: 3, now: ['3@amount'], wait: '@amount' });
    s += part(text(96, 456, 'Invented answers in a study', B) + t.small(420, 456, 'NeurIPS 2026, 1,024 questions'), KP({ on: 4, wait: '@study' }));
    s += k.bars(96, 502, 1088, [['okay, but no data', 45.3, '45.3 of 100', { on: 4, now: ['4@forty'], cls: 'keep', wait: '@invented' }], ['clear error', 0, '0.0 of 100', { on: 5, now: ['5@invented'], cls: 'keep', wait: '@error' }]], 100, { name: 240, h: 58 });
    s += t.card(800, 118, 384, ['Harness', 'Is there data in the result?', 'If not, it writes FAILED.'], { on: 6, now: ['6@harness', '6@failed'], wait: '@harness' });
    return { s: s };
  };

  // step 12: the file, and the saved state
  S[12] = function () {
    var s = t.room({ on: 0 }) + t.kate({ on: 0 }) + t.lawyer({ on: 0 }) + t.sec({ on: 0, off: '1@ill', now: ['1@secretary'] }) + t.sec({ on: 1, now: ['1@colleague', '2@colleague'], wait: '@colleague' }, t.A, { who: t.COL }), y1 = 356, y2 = 446, x = [812, 846, 986, 1022];
    s += t.paper(X, 112, W, 176, 'File of Kate', '#8DA3C4', { on: 2, now: ['2@file'], wait: '@opens' }) + t.line(X, 212, W, 'Contract: read', { on: 2, wait: '@file' }) + part(k.tick(X + W - 40, 204), KP({ on: 2, wait: '@file' })) + t.line(X, 260, W, 'Next: ask the bank', { on: 2, now: ['2@last'], wait: '@file' });
    s += part(text(X, y1 + 8, 'Start 1', B), KP({ on: 3, wait: '@harness' })) + t.save(x[0], y1, { on: 3, now: ['3@saves'], wait: '@saves' }) + t.cell(x[1], y1, 106, 'Call 1', { on: 3, wait: '@call' }, 'v') + t.save(x[2], y1, { on: 3, now: ['3@state'], wait: L(3, '@call', 0) + 400 });
    s += t.cell(x[3], y1, 106, 'Call 2', { on: 4, now: ['4@stopped'], wait: '@test' }, 'x') + part(k.cross(1158, y1), KP({ on: 4, wait: '@stopped' }));
    s += part(text(X, y2 + 8, 'Start 2', B), KP({ on: 5, wait: '@start' })) + part(arrow('M' + x[2] + ',' + (y1 + 28) + ' V' + y2 + ' H' + (x[3] - 18), [x[3] - 6, y2], NAVY), { on: 5, cls: 'draw keep', wait: '@start' }) + t.cell(x[3], y2, 106, 'Call 2', { on: 5, now: ['5@two'], wait: '@went' }, 'b') + part(label(0, y2, 'No call 1', null, { left: x[1] - 6 }), { on: 5, now: ['5@nobody'], wait: '@nobody' });
    s += part(label(0, 532, 'It went on at call 2: 5 of 5', null, { left: X }), { on: 5, now: ['5@each'], wait: '@two' }) + t.note(X, 588, 'Real test on our computer (qwen3.5:4b)', { on: 4, wait: '@test' });
    return { s: s };
  };

  // step 13: the same step two times
  S[13] = function () {
    var s = '', y1 = 146, y2 = 232, row = function (y, o, c, id) { return t.save(250, y, o) + t.cell(300, y, 300, 'Model asks for a payment', o, 'b') + t.cell(616, y, 150, 'Payment', Object.assign({}, o, { now: id }), c); };
    s += part(text(96, y1 + 8, 'Start 1', B), KP({ on: 1, wait: 0 })) + row(y1, { on: 1, wait: 0 }, 'v', ['1@middle']) + part('<path d="M786,' + (y1 - 34) + ' V' + (y1 + 34) + '" stroke="' + RED + '" stroke-width="4"/>' + label(0, y1, 'Stop', null, { left: 804 }), KP({ on: 1, now: ['1@stop'], wait: '@stop' }));
    s += part(text(96, y2 + 8, 'Start 2', B), KP({ on: 2, wait: '@last' })) + part(label(0, y2 + 62, 'The last save', [250, y2 + 26], { left: 180 }), { on: 2, now: ['2@save'], wait: '@save' }) + row(y2, { on: 2, wait: '@step' }, 'x', ['2@again']) + part(label(0, y2, 'The full step runs again', null, { left: 804 }), { on: 2, now: ['2@full'], wait: '@full' });
    s += part(text(96, 384, 'Two times:', B) + text(250, 384, 'a question') + k.tick(384, 376) + text(404, 384, 'no harm'), KP({ on: 3, wait: '@question' })) + part(text(616, 384, 'a payment') + k.xmark(752, 376) + text(774, 384, 'Kate pays two times'), KP({ on: 3, wait: '@payment' }));
    s += [0, 1].map(function (i) { return t.cell(96, 470 + i * 72, 330, 'Payment, number 71', { on: 4, now: ['4@number'], wait: L(4, '@number', 0) + i * 260 }, 'b'); }).join('') + t.note(96, 616, 'The name of this number in code: idempotency key', { on: 4, wait: '@own' });
    s += part(arrow('M434,470 H604', [616, 470], GREEN), { on: 5, cls: 'draw keep', wait: '@pays' }) + part(arrow('M434,542 H604', [616, 542], '#A7B0C2', { dash: 1 }), KP({ on: 5, wait: '@only' })) + t.card(630, 446, 554, ['Payment service', 'Number 71: paid one time', 'Number 71 again: not paid again'], { on: 5, now: ['5@service', '5@one'], wait: '@service' }, GREEN);
    return { s: s };
  };

  // step 14: the fault test
  S[14] = function () {
    var s = '', X0 = 470, y = function (i) { return 194 + i * 62; }, R = [['The service is silent', 'vvvv-'], ['The service breaks', 'vvvvv'], ['Okay, but no data', 'vvvvv'], ['The program stops', 'vvvvv']], TR = { top: '#93AB90', topD: '#748D72', hair: '#C79A6B', long: 1 }, d = [246, 300];
    s += part(k.halo(d[0], d[1] + 8, 96, 46) + draw('PhoneDesk', d[0], d[1], 1.5, { who: TR, off: 1, book: 1 }), KP({ on: 2, now: ['2@secretary'], wait: '@secretary' })) + part(label(0, 402, 'New secretary', null, { left: 96 }), { on: 2, now: ['2@trains'], wait: '@new' });
    s += part(k.halo(166, 566, 40, 19) + draw('Figure', 166, 566, 1.3, Object.assign({ pose: 'phone' }, t.COL)), KP({ on: 2, now: ['2@colleague'], wait: '@colleague' })) + part(label(0, 540, 'Plays a silent bank', null, { left: 206 }), { on: 2, now: ['2@plays', '2@silent'], wait: '@plays' });
    s += part(text(X0 + 20, 140, 'What we break', B) + text(X0 + 330, 140, 'Harness reacted, five runs', B) + '<path d="M' + X0 + ',158 H1184" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 3, wait: '@break' }));
    s += R.map(function (r, i) { return part('<rect class="hl" x="' + X0 + '" y="' + (y(i) - 27) + '" width="714" height="54" rx="9"/>' + text(X0 + 20, y(i) + 8.4, r[0]), KP({ on: 3, now: [], wait: L(3, '@break', 0) + 250 + i * 160 })) + r[1].split('').map(function (c, j) { return part(t.sq(X0 + 330 + j * 48, y(i), ''), KP({ on: 4, off: 5, wait: '@five' })) + part(t.sq(X0 + 330 + j * 48, y(i), c), KP({ on: 5, wait: i * 150 + j * 60 })); }).join(''); }).join('');
    s += part(t.small(X0 + 590, y(0) - 4, 'not called') + t.small(X0 + 590, y(0) + 20, 'in this run'), KP({ on: 5, wait: '@time' })) + t.note(X0, 440, 'Real test with qwen3.5:4b. The full table is in the lesson.', { on: 4, wait: '@small' });
    s += part(label(0, 502, 'Answers with an invented amount: 2 of 20', null, { left: X0 }), { on: 6, now: ['6@two'], wait: '@model' }) + part(label(0, 560, 'Check each amount in the answer', null, { left: X0 }), { on: 7, now: ['7@check'], wait: '@check' });
    return { s: s };
  };

  // step 15: the default limits
  S[15] = function () {
    var s = '', y = function (i) { return 218 + i * 92; }, x = [116, 420, 720], R = [['OpenAI Agents SDK', '10 turns', 2, '@openai', '@ten'], ['Claude Agent SDK', 'no limit', 3, '@claude', '@no'], ['LangGraph', 'about 10,000 steps', 4, '@langgraph', '@ten']];
    s += part(text(x[0], 150, 'Framework', B) + text(x[1], 150, 'Stops by itself after', B) + '<path d="M96,170 H1184" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 1, wait: '@framework' }));
    s += R.map(function (r, i) { var b = r[2], g = i === 0 ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (q) { return '<rect x="' + (x[2] + q * 24) + '" y="' + (y(i) - 12) + '" width="18" height="24" rx="4" fill="#8DA3C4"/>'; }).join('') : i === 2 ? '<rect x="' + x[2] + '" y="' + (y(i) - 12) + '" width="440" height="24" rx="4" fill="#8DA3C4"/>' + '<path d="M' + (x[2] + 262) + ',' + (y(i) + 18) + ' l12,-36 h12 l-12,36 z" fill="#FBFAF7"/><path d="M' + (x[2] + 262) + ',' + (y(i) + 18) + ' l12,-36 m12,0 l-12,36" stroke="#2C4273" stroke-width="1.8"/>' : ''; return part('<rect class="hl" x="96" y="' + (y(i) - 36) + '" width="1090" height="72" rx="11"/>' + text(x[0], y(i) + 8.4, r[0], B), KP({ on: b, now: [b], wait: r[3] })) + part(text(x[1], y(i) + 8.4, r[1]) + g, KP({ on: b, wait: r[4] })) + (i === 1 ? part(arrow('M' + x[2] + ',' + y(i) + ' H1140', [1152, y(i)], RED, { w: 4 }), { on: b, cls: 'draw keep', wait: '@limit' }) : ''); }).join('');
    s += part(label(0, 490, 'Set your own limits', null, { left: 96 }), { on: 5, now: ['5@set'], wait: '@set' }) + t.note(96, 556, 'From the documentation of the three frameworks, December 2026', { on: 4, wait: '@versions' });
    return { s: s };
  };

  // step 16: what to do
  S[16] = function () {
    var s = '', R = [['A time limit for each tool call', 1, '@limit'], ['Silence, error, no data: FAILED', 2, '@silence'], ['Save the state before each call', 3, '@save'], ['Break each part, five runs each', 4, '@break']], d = [930, 330];
    s += R.map(function (r, i) { var Y = 160 + i * 84; return part('<rect class="hl" x="96" y="' + (Y - 32) + '" width="500" height="64" rx="11"/><circle cx="130" cy="' + Y + '" r="18" fill="#E3EAF5"/>' + text(130, Y + 8.4, i + 1, { a: 'middle', s: t.bold }) + text(166, Y + 8.4, r[0]), KP({ on: r[1], now: [r[1]], wait: i ? r[2] : 0 })); }).join('');
    s += part(k.halo(d[0], d[1] + 10, 150, 72) + draw('PhoneDesk', d[0], d[1], 2.3, { who: t.SEC, book: 1 }), KP({ on: 1, now: ['5@harness'], wait: 200 }));
    s += part(t.clock(760, 160, 34), KP({ on: 1, wait: '@time' })) + part('<g transform="translate(1110 190)">' + t.red(2) + '</g>', KP({ on: 2, wait: '@failed' })) + part(label(0, 440, 'File', [d[0] - 36, d[1] - 58], { left: 700 }), { on: 3, now: ['3@state'], wait: '@state' });
    s += part(label(0, 548, 'Model: picks the next step', null, { left: 96 }), { on: 5, now: ['5@model'], wait: '@model' }) + part(label(0, 548, 'Harness: decides how the run ends', null, { left: 700 }), { on: 5, now: ['5@harness'], wait: '@harness' });
    return { s: s };
  };
})();
