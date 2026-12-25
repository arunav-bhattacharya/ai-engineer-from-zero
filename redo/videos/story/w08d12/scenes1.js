/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.o12, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, A = t.A, at = t.at, KP = t.KP, RED = t.RED, X = 700, W = 480;
  var dots = function (x, y) { return [0, 1, 2].map(function (i) { return '<circle cx="' + (x + i * 18) + '" cy="' + y + '" r="5.4" fill="#A7B0C2"/>'; }).join(''); };

  // step 1: an empty chat
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Kate', app: 'Bill app', x: 236, y: 112, w: 420, h: 470, nx: 146, ny: 460 }), c = 930;
    s += C.who({ on: 1, now: ['1@kate', '5@kate'] }) + C.win({ on: 1, wait: '@app' });
    s += C.q(178, ['Did both payments go', 'through? How much do', 'I still owe?'], { on: 2, wait: '@did' }) + part('<rect class="hl" x="246" y="306" width="104" height="58" rx="16"/><rect x="252" y="312" width="92" height="46" rx="14" fill="#F0EDE6"/>' + dots(280, 335), KP({ on: 5, now: ['5@empty'], wait: '@looks' }));
    s += t.card(X, 130, W, ['Bill app', 'Payment PAY-0042: what is its status?'], { on: 3, now: ['3@app'], wait: '@app' }) + part(arrow('M908,232 V372', [908, 384], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@calls' }) + t.card(X, 396, W, ['Payment service'], { on: 3, now: ['3@payment', '4@service'], wait: '@payment' });
    s += part(label(0, 300, 'It takes the call', null, { right: 894 }), { on: 4, now: ['4@takes'], wait: '@takes' }) + part(arrow('M1080,388 V244', [1080, 232], '#A7B0C2', { a: -90, dash: 1 }), KP({ on: 4, wait: '@never' })) + part(label(1066, 300, 'No answer') + k.cross(1160, 300), KP({ on: 4, now: ['4@never', '4@answers'], wait: '@never' }));
    s += part(label(446, 440, 'The empty chat'), { on: 5, now: ['5@chat'], wait: '@chat' });
    return { s: s };
  };

  // step 2: the time line of the run; one second is 8 units
  S[2] = function () {
    var s = '', X0 = 130, x = function (sec) { return X0 + sec * 8; }, Y = 350;
    s += part('<path d="M' + X0 + ',' + (Y + 70) + ' H1160" stroke="#8793AC" stroke-width="2"/>' + [0, 20, 40, 60, 80, 100, 120].map(function (q) { return '<path d="M' + x(q) + ',' + (Y + 64) + ' v12" stroke="#8793AC" stroke-width="2"/>' + text(x(q), Y + 104, q ? q + '' : '0 s', { a: 'middle' }); }).join(''), KP({ on: 1, wait: 300 }));
    s += part(text(96, 128, 'One run of the app', B), KP({ on: 1, wait: 0 }));
    s += part('<path d="M' + x(60) + ',214 V' + (Y + 70) + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 7"/>' + t.clock(x(60), 180, 34) + label(0, 180, 'The run must end: 60 seconds', null, { left: x(60) + 48 }), KP({ on: 2, now: ['2@sixty'], wait: '@has' }));
    s += part('<rect class="hl" x="' + (x(0) - 5) + '" y="' + (Y - 31) + '" width="34" height="72" rx="9"/><rect x="' + x(0) + '" y="' + (Y - 26) + '" width="24" height="62" rx="6" fill="#8DA3C4"/>' + label(0, Y - 70, 'Model', [x(0) + 12, Y - 26], { left: 96 }), KP({ on: 3, now: ['3@model'], wait: L(3, '@code', 0) })) + part(label(0, Y - 126, 'Code reads the clock', [x(0), Y + 58], { left: 96, from: [102, Y - 106] }).replace('class="lead"', 'class="lead" style="display:none"').replace('class="dot"', 'class="dot" style="display:none"'), { on: 3, now: ['3@reads', '3@clock'], wait: '@reads' });
    s += part('<g id="wt2"><rect class="hl" x="' + (x(3) - 5) + '" y="' + (Y - 31) + '" width="' + (117 * 8 + 10) + '" height="72" rx="10"/><rect x="' + x(3) + '" y="' + (Y - 26) + '" width="' + 117 * 8 + '" height="62" rx="8" fill="#F1E3DC" stroke="' + RED + '" stroke-width="1.6"/></g>', KP({ on: 4, wait: '@waits' })) + part(text(x(8), Y + 13, 'Payment service: the code waits', B), KP({ on: 4, wait: '@service' }));
    s += part(label(0, 520, 'Nobody reads the clock here', [x(60), Y + 72], { left: x(60) - 160 }), { on: 4, now: ['4@never', '4@clock'], wait: '@never' });
    s += part('<path d="M' + x(120) + ',' + (Y - 44) + ' V' + (Y + 70) + '" stroke="' + RED + '" stroke-width="4"/>' + label(0, Y - 70, 'We stopped it by hand', null, { right: 1186 }), KP({ on: 5, now: ['5@stopped', '5@hand'], wait: '@stopped' }));
    s += t.note(96, 610, 'Real test on our computer: one tool call that never answers, and no limit for this call', { on: 5, wait: '@test' });
    return { s: s };
  };

  // step 3: the office
  S[3] = function () {
    var s = t.room({ on: 1, wait: 0 }) + t.kate({ on: 1, now: ['1@kate', '2@she'], wait: '@kate' }) + t.lawyer({ on: 1, now: ['1@lawyer', '3@lawyer', '4@lawyer'], wait: '@lawyer' }) + t.sec({ on: 5, now: ['5@secretary'], wait: '@secretary' });
    s += part(text(X, 140, 'The flat of Kate: its price', B) + k.share(X, 160, W, 54, [['Kate paid this', .62, '#C9D8C6'], ['', .38, '#EFEBE3']]), KP({ on: 2, wait: '@flat' })) + part('<rect class="hl" x="' + (X + W * .62 - 4) + '" y="154" width="' + (W * .38 + 8) + '" height="66" rx="10"/>' + k.share(X + W * .62, 160, W * .38, 54, [['The bank: ?', 1, '#F1DDD5']]), KP({ on: 2, now: ['2@owes', '3@amount'], wait: '@owes' }));
    s += t.paper(X, 250, W, 122, 'Contract', '#8793AC', { on: 3, now: ['3@contract'], wait: '@needs' }) + part(text(X + 26, 346, 'Still owed to the bank') + text(X + W - 28, 346, '?', { a: 'end', s: t.bold }), KP({ on: 3, now: ['3@amount'], wait: '@amount' }));
    s += part(k.msg(X, 410, ['Lawyer: ask the bank how', 'much Kate still owes.'], {}).s, KP({ on: 4, now: ['4@ask'], wait: '@ask' }));
    s += part(label(0, 530, 'The secretary makes the call', null, { left: X }), { on: 5, now: ['5@call'], wait: '@makes' }) + part(label(0, 584, 'The lawyer talks with Kate', null, { left: X }), { on: 5, now: ['5@talks'], wait: '@talks' });
    return { s: s };
  };

  // the file and the call book at the right, in the steps 4 and 5
  var file = function (a, b, c, now) { return t.paper(X, 112, W, 176, 'File of Kate', '#8DA3C4', Object.assign({ now: now || [] }, a)) + t.line(X, 212, W, 'Contract: read', b) + t.line(X, 260, W, 'Next: ask the bank', c); };

  // step 4: what the secretary does before the call
  S[4] = function () {
    var s = t.room({ on: 0 }) + t.kate({ on: 0 }) + t.lawyer({ on: 0 }) + t.sec({ on: 0, off: '3@calls', now: ['1@secretary', '2@writes'] }) + t.sec({ on: 3, now: ['3@bank'], wait: '@calls' }, A, { off: 1 });
    s += file({ on: 2, wait: '@file' }, { on: 2, now: ['2@done'], wait: '@done' }, { on: 2, now: ['2@next'], wait: '@next' }, ['2@file']) + part(k.tick(X + W - 40, 204), KP({ on: 2, wait: L(2, '@done', 0) + 300 }));
    s += part(k.dev('bank', X + 56, 352, .9) + label(0, 352, 'The bank', null, { left: X + 124 }), KP({ on: 3, now: ['3@bank'], wait: '@bank' }));
    s += t.paper(X, 420, W, 178, 'Call book', '#93AB90', { on: 4, now: ['4@book'], wait: '@each' }) + t.line(X, 520, W, 'Bank, 10:05', { on: 4, now: ['4@line'], wait: '@line' }) + part(label(0, 568, 'Kate pays for the time', null, { left: X + 26 }), { on: 4, now: ['4@pays'], wait: '@pays' });
    return { s: s };
  };

  // step 5: only music
  S[5] = function () {
    var ck = at(A, 82, 78, 64), px = 850, py = 470, T = ['0:20', '1:40', '3:10', '5:00'], w3 = L(3, '@display', 0), s;
    s = t.room({ on: 0 }) + t.kate({ on: 0 }) + t.lawyer({ on: 0 }) + t.sec({ on: 0, off: '4@ends', now: ['1@bank', '4@secretary'] }, A, { off: 1 }) + t.sec({ on: 4, wait: '@ends' });
    s += part(k.dev('bank', X + 56, 160, .9), KP({ on: 1, wait: 0 })) + part(k.msg(X + 128, 134, ['One moment, please.'], {}).s, KP({ on: 1, now: ['1@moment'], wait: '@one' })) + part(t.notes(X + 420, 168) + t.notes(X + 452, 160, '#A394B8'), KP({ on: 1, now: ['1@music'], wait: '@music' }));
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
    var I = [draw('Figure', 0, 30, f, t.LAW), draw('Figure', 0, 30, f, Object.assign({ pose: 'phone' }, t.SEC)), k.dev('bank', 0, 0, .56), t.clock(0, 0, 25), t.red(1.4), sheet + '<rect x="-19" y="-24" width="38" height="10" rx="3" fill="#8DA3C4"/>' + ln(3, -6), sheet + '<rect x="-19" y="-24" width="38" height="10" rx="3" fill="#93AB90"/>' + ln(3, -6)];
    var J = ['<g transform="scale(.33)">' + k.net('n7') + '</g>', k.icon('code', 0, 0, 1.45), k.icon('serve', 0, 0, 1.45), '<rect x="-27" y="-17" width="54" height="34" rx="7" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(0, 7.4, '5 s', { a: 'middle', s: 'font-size:21px' }), '<rect x="-27" y="-17" width="54" height="34" rx="7" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/>' + k.xmark(0, 0), k.icon('data', 0, 0, 1.45), sheet + ln(4, -12)];
    var M = ['Lawyer', 'Secretary', 'Bank', 'Five minutes', 'Red note', 'File of Kate', 'Call book'], N = ['Model', 'Code around the model', 'Tool', 'Time limit for one call', 'FAILED', 'Saved state', 'Trace'], H = ['says what to ask next', '', 'a payment service', '', 'the first word of the result', '', ''];
    var ON = [[2, '@lawyer', '@model'], [3, '@secretary', '@code'], [4, '@bank', '@tool'], [5, '@five', '@limit'], [6, '@red', '@failed'], [7, '@file', '@state'], [7, '@book', '@trace']];
    s += part(text(236, 122, 'Office', B), KP({ on: 1, wait: '@office' })) + part(text(700, 122, 'App', B), KP({ on: 1, wait: '@app' }));
    s += M.map(function (n, i) { var o = ON[i], b = o[0], Y = 166 + i * 70; return part('<g transform="translate(180 ' + Y + ')">' + I[i] + '</g><rect class="hl" x="224" y="' + (Y - 25) + '" width="180" height="50" rx="8"/>' + text(236, Y + 8.4, n), KP({ on: b, now: [b + o[1]], wait: o[1] })) + part(arrow('M430,' + Y + ' H560', [572, Y], NAVY), { on: b, cls: 'draw keep', wait: L(b, o[2], 450) }) + part('<g transform="translate(636 ' + Y + ')">' + J[i] + '</g><rect class="hl" x="688" y="' + (Y - 25) + '" width="' + (H[i] ? 496 : 300) + '" height="50" rx="8"/>' + text(700, Y + 8.4, N[i], B) + (H[i] ? text(700 + k.tw(N[i]) + 24, Y + 8.4, H[i]) : ''), KP({ on: b, now: [b + o[2]], wait: o[2] })); }).join('');
    return { s: s };
  };

  // step 8: where the word harness comes from
  S[8] = function () {
    var s = '', hx = 470, hy = 450, z = 1.7, X8 = 760;
    s += part(text(96, 124, 'Harness', B), KP({ on: 1, now: ['1@harness'], wait: '@harness' }));
    s += part(k.halo(hx, hy - 60, 130, 120) + draw('HorseCart', hx, hy, z, {}), KP({ on: 2, wait: '@farm' }));
    s += part(label(0, 196, 'The straps: the harness', [hx + 4, hy - 146], { left: 344 }), { on: 2, now: ['2@harness', '2@straps', '3@straps', '4@straps'], wait: '@set' }) + part(label(0, 512, 'The horse has the power', [hx + 10, hy - 92], { left: 402 }), { on: 3, now: ['3@horse', '3@power'], wait: '@horse' }) + part(label(0, 512, 'The cart', [hx - 268, hy - 78], { left: 130 }), { on: 3, now: ['3@cart'], wait: '@cart' }) + part(label(0, 196, 'The driver stops it', [hx - 214, hy - 150], { left: 96 }), { on: 4, now: ['4@driver', '4@stop'], wait: '@driver' });
    s += part('<rect class="hl" x="' + (X8 - 6) + '" y="112" width="432" height="350" rx="20"/><rect x="' + X8 + '" y="118" width="420" height="338" rx="16" fill="#F3F6FB" stroke="' + NAVY + '" stroke-width="2.4"/>' + text(X8 + 24, 156, 'Harness: your code', B), KP({ on: 5, now: ['5@harness'], wait: '@harness' }));
    s += t.model(X8 + 116, 262, .78, 'm8', { on: 5, now: ['5@model'], wait: '@model' }) + part(arrow('M' + (X8 + 196) + ',262 H' + (X8 + 270), [X8 + 282, 262], NAVY), { on: 5, cls: 'draw keep', wait: '@tools' }) + part(k.icon('serve', X8 + 332, 262, 2.2) + label(X8 + 332, 352, 'Tools'), { on: 5, now: ['5@tools'], wait: '@tools' }) + part(t.clock(X8 + 50, 420, 20) + text(X8 + 84, 428, 'stops the run in time'), KP({ on: 5, now: ['5@stop'], wait: '@stop' }));
    s += part(label(0, 540, 'Agent = model + harness', null, { left: X8 }), { on: 6, now: ['6@agent'], wait: '@agent' }) + t.note(X8, 594, 'Formula: LangChain, March 2026', { on: 6, wait: '@plus' });
    return { s: s };
  };
})();
