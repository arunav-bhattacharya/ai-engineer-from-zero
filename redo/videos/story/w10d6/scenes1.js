/* Steps 1 to 9: the wait, the pieces, the radio, the two endpoints, the check, the events, the closed page, the two times. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, srv = t.srv, pill = t.pill, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', M = { a: 'middle' }, ASK = ['When does', 'AutoPay run?'];

  // step 1: the phone, the server, the model, two seconds
  S[1] = function () {
    var s = '', y = 250;
    s += t.fig(t.MIA, 140, 420, 1.8, { on: 0, now: ['1@mia', '5@mia'] }, { pose: 'type' }, 'Mia') + t.phone(240, 108, 330, 480, { on: 0, now: ['1@chat', '5@screen'] }, [['me', ASK, 190, { on: 2, wait: 0 }]]);
    s += part('<rect x="266" y="296" width="280" height="256" rx="14" fill="none" stroke="#C3CAD8" stroke-width="2" stroke-dasharray="8 7"/>' + text(406, 432, 'Empty', M), KP({ on: 5, wait: '@empty' }));
    s += t.ar('M584,' + y + ' H644', [656, y], { on: 3, wait: '@question' }) + srv(752, y, 'Your server', { on: 0, now: ['3@server'] }) + t.ar('M846,' + y + ' H930', [942, y], { on: 3, wait: '@asks' }) + t.net(1050, y - 6, 1, 'n1', { on: 0, now: ['3@model', '4@model'] }, 'Model');
    s += t.sheet(640, 420, 544, 150, { on: 0, now: ['4@two'] }) + t.txt(664, 466, 'Time for the full answer', { on: 0 }, B) + t.txt(1160, 466, 'about 2 s', { on: 4, wait: '@two' }, { a: 'end', s: t.bold }) + part('<rect x="664" y="496" width="496" height="36" rx="6" fill="#EEF0F4"/>', KP({ on: 0 })) + part('<rect x="664" y="496" width="496" height="36" rx="6" fill="' + CB + '"/>', KP({ on: 4, wait: '@two' }));
    return { s: s, go: { 4: function (mv) { if (mv) k.pulse('n1', mv, [L(4, '@model')]); } } };
  };

  // step 2: words one after the other, then a break
  S[2] = function () {
    var s = '', y = 250, W = [['AutoPay', 270, 316], ['runs', 382, 316], ['automatically', 270, 364], ['at the', 270, 412], ['end of', 350, 412]];
    s += t.fig(t.MIA, 140, 420, 1.8, { on: 0, now: ['3@mia'] }, { pose: 'type' }, 'Mia') + t.phone(240, 108, 330, 480, { on: 0, now: [] }, [['me', ASK, 190, { on: 0 }]]);
    s += W.map(function (q, i) { return pill(q[1], q[2], q[0], '#EEF0F4', { on: 1, wait: L(1, '@piece') + i * 260 }); }).join('') + t.tag('And then?', 406, 490, { on: 2, now: ['3@see', '4@question'], wait: '@problem' });
    s += srv(752, y, 'Your server', { on: 0, now: ['1@server'] }) + t.net(1050, y - 6, 1, 'n2', { on: 0, now: ['3@model'] }, 'Model') + t.ar('M936,' + y + ' H860', [848, y], { on: 0, off: '3@stops' }, NAVY, { a: 180 }) + t.ar('M656,' + y + ' H596', [584, y], { on: 1, wait: '@send' }, NAVY, { a: 180 });
    s += part('<path d="M936,' + y + ' H910 M878,' + y + ' H850" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' + k.xmark(894, y), KP({ on: 3, wait: '@stops' }));
    s += t.sheet(640, 420, 544, 150, { on: 0, now: ['4@question', '5@back'] }) + t.txt(664, 466, 'The words come as soon as they are ready', { on: 1, off: '3@what', wait: '@piece' }, B) + t.txt(664, 466, 'What does Mia see now?', { on: 3, wait: '@what' }, B) + t.txt(664, 506, 'How does she learn that the answer', { on: 4, wait: '@question' }) + t.txt(664, 538, 'is not complete?', { on: 4, wait: '@question' });
    return { s: s };
  };

  // step 3: the radio and the newspaper
  S[3] = function () {
    var s = t.home(390, 396, 1.62, { mia: ['1@mia', '2@her'], radio: ['2@radio', '4@radio'] }), Z = 780, W = 404;
    s += part('<g fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round" transform="translate(' + (t.rad[0] - 48) + ' ' + (t.rad[1] - 24) + ')"><path d="M0,-8 q-9,12 0,24"/><path d="M-13,-15 q-15,19 0,38"/></g>', KP({ on: 2, wait: '@tells' })) + t.tag('Mia', 160, 616, { on: 0, now: ['1@mia'] });
    s += t.sheet(Z, 112, W, 224, { on: 0, now: ['2@radio', '4@pieces'] }) + t.txt(Z + 24, 152, 'The radio', { on: 0 }, B) + ['He has the ball ...', 'He runs ...', 'Goal!'].map(function (q, i) { return pill(Z + 24 + [0, 60, 120][i], 194 + i * 48, q, '#DCE5F4', { on: 2, wait: L(2, '@each') + i * 350 }); }).join('');
    s += t.sheet(Z, 366, W, 210, { on: 0, now: ['3@newspaper', '4@full'] }) + t.txt(Z + 24, 406, 'The newspaper', { on: 0 }, B) + t.pic('Newspaper', Z + 96, 492, 2.6, { on: 3, wait: '@newspaper' }) + t.txt(Z + 184, 486, 'The whole report,', { on: 3, wait: '@whole' }) + t.txt(Z + 184, 518, 'the next morning', { on: 3, wait: '@next' });
    s += t.tag('In pieces', Z + 316, 146, { on: 4, now: ['4@pieces'], wait: '@pieces' }) + t.tag('A full answer', Z + 304, 400, { on: 4, now: ['4@full'], wait: '@full' });
    return { s: s };
  };

  // steps 4 and 5: one bot, two doors
  var bot = function (o) { return part('<rect class="hl" x="90" y="220" width="196" height="136" rx="14"/><rect class="sheet" x="96" y="226" width="184" height="124" rx="10"/>' + k.icon('chat', 188, 264, 1.3) + text(188, 324, 'One bot', { a: 'middle', s: t.bold }), KP(o)); };
  var door = function (y, name, o) { return part('<rect class="hl" x="394" y="' + (y - 38) + '" width="218" height="76" rx="12"/><rect class="sheet" x="400" y="' + (y - 32) + '" width="206" height="64" rx="8"/>' + k.mono(420, y + 7, name), { cls: 'code keep', on: o.on, now: o.now, wait: o.wait }); };
  var axis = function () { return part('<path d="M300,576 H1184" stroke="#B9C1D0" stroke-width="2"/>' + [0, 1, 2].map(function (v) { return '<path d="M' + (300 + v * 400) + ',570 v12" stroke="#B9C1D0" stroke-width="2"/>' + text(300 + v * 400, 612, v + ' s', M); }).join('') + text(96, 584, 'Time to wait', B), KP({ on: 0 })); };
  var ways = function () { return t.ar('M290,262 C340,256 340,186 384,182', [394, 180], { on: 0 }) + t.ar('M290,314 C340,320 340,392 384,398', [394, 400], { on: 0 }); };
  var words = function (o) { return ['Auto', 'Pay', 'runs', '...'].map(function (q, i) { return pill(664 + [0, 84, 160, 242][i], 178, q, '#DCE5F4', o(i)); }).join(''); };
  S[4] = function () {
    var s = bot({ on: 0, now: ['1@bot'] }) + ways() + door(180, '/ask/stream', { on: 0, now: ['1@endpoints', '4@stream'] }) + door(400, '/ask', { on: 0, now: ['1@endpoints'] }) + axis();
    s += t.fig(t.MIA, 1106, 252, 1.65, { on: 2, now: ['2@mia', '3@she'], wait: '@mia' }, { pose: 'type', flip: 1 }, 'Mia') + words(function (i) { return { on: 3, now: ['4@stream'], wait: L(3, '@words') + i * 260 }; }) + t.ar('M664,222 H1000', [1012, 222], { on: 3, wait: '@reads' });
    s += t.txt(300, 526, 'First word: 57 ms', { on: 5, wait: '@fifty' }, B) + part('<rect x="300" y="542" width="23" height="34" fill="' + NAVY + '" rx="3"/>', KP({ on: 5, wait: '@fifty' })) + t.note(96, 612, 'On our test Mac', { on: 5, wait: '@test' });
    return { s: s };
  };
  S[5] = function () {
    var s = bot({ on: 0 }) + ways() + door(180, '/ask/stream', { on: 0 }) + door(400, '/ask', { on: 0, now: ['2@endpoint', '3@endpoint'] }) + axis();
    s += t.fig(t.MIA, 1106, 252, 1.65, { on: 0, now: [] }, { pose: 'type', flip: 1 }, 'Mia') + words(function () { return { on: 0 }; }) + t.ar('M664,222 H1000', [1012, 222], { on: 0 });
    s += srv(1102, 400, 'Billing', { on: 0, now: ['1@service', '2@it'] }) + part('<rect class="hl" x="678" y="340" width="242" height="120" rx="12"/><rect class="sheet" x="684" y="346" width="230" height="108" rx="8"/>' + k.mono(704, 384, '{ "answer",') + k.mono(704, 424, '"request_id" }'), { cls: 'code keep', on: 3, now: ['3@json'], wait: '@sends' }) + t.ar('M616,400 H666', [678, 400], { on: 3, wait: '@waits' }) + t.ar('M920,400 H1000', [1012, 400], { on: 3, wait: '@complete' });
    s += part('<rect x="300" y="542" width="23" height="34" fill="' + NAVY + '" rx="3"/>', KP({ on: 0 })) + t.txt(300, 526, 'First word: 57 ms', { on: 0 }, B) + part('<rect x="327" y="542" width="813" height="34" fill="' + CB + '" rx="3"/>', KP({ on: 4, wait: '@took' })) + t.txt(1140, 526, 'Full answer: 2.1 s', { on: 4, wait: '@two' }, { a: 'end', s: t.bold }) + t.note(96, 612, 'On our test Mac', { on: 0 });
    return { s: s };
  };

  // step 6: the gate, the id, the rule
  S[6] = function () {
    var s = '', G = 560;
    s += t.txt(96, 146, 'Questions', { on: 0 }, B) + [['When does AutoPay run?', 200, 1], ['(empty)', 270, 0], ['over 2,000 characters', 340, 0]].map(function (q) { return pill(96, q[1], q[0], q[2] ? '#DCE5F4' : '#F4E2DD', { on: q[2] ? 0 : 2, wait: q[2] ? 0 : q[1] === 270 ? '@empty' : '@long' }) + t.ar('M' + (96 + k.tw(q[0]) + 38) + ',' + q[1] + ' H' + (G - 40), [G - 28, q[1]], { on: q[2] ? 1 : 2, wait: q[2] ? '@check' : '@refuses' }); }).join('');
    s += t.sheet(G - 16, 112, 150, 268, { on: 0, now: ['1@check', '2@refuses'] }) + t.txt(G + 59, 152, 'Check', { on: 0 }, { a: 'middle', s: t.bold }) + t.ok(G + 59, 200, { on: 1, wait: '@check' }) + t.no(G + 59, 270, { on: 2, wait: '@empty' }) + t.no(G + 59, 340, { on: 2, wait: '@long' });
    s += t.ar('M' + (G + 146) + ',200 H' + (G + 426), [G + 438, 200], { on: 1, wait: L(1, '@question') }) + t.net(1096, 200, .95, 'n6', { on: 0, now: ['2@model'] }, 'Model') + t.tag('422: refused', G + 236, 308, { on: 2, now: ['2@refuses'], wait: '@refuses' }) + t.note(G + 156, 356, 'The model does not run', { on: 2, wait: '@never' });
    s += part('<rect x="' + (G + 166) + '" y="138" width="212" height="42" rx="8" fill="#E1ECE2"/>', KP({ on: 3, wait: '@id' })) + part(k.mono(G + 186, 166, 'decaab436154'), { cls: 'code keep', on: 3, wait: '@id' }) + t.tag('Request id', G + 272, 240, { on: 3, now: ['3@id', '4@id'], wait: '@id' });
    s += t.paper(96, 420, 1088, 190, 'The first rule', TEAL, { on: 0, now: ['5@rule'] }) + [['People', 'a stream', 6, '@stream', 96], ['Services', 'one complete object', 7, '@send', 640]].map(function (q) { return part('<rect class="hl" x="' + (q[4] + 12) + '" y="512" width="' + (q[4] === 96 ? 500 : 520) + '" height="66" rx="10"/>' + text(q[4] + 92, 553, q[0], B), KP({ on: 0, now: [q[2]] })) + t.ar('M' + (q[4] + 200) + ',545 H' + (q[4] + 250), [q[4] + 262, 545], { on: q[2], wait: q[3] }) + t.txt(q[4] + 280, 553, q[1], { on: q[2], wait: q[3] }); }).join('');
    s += t.fig(t.MIA, 146, 592, .92, { on: 0, now: ['6@people'] }, {}) + part(k.icon('serve', 692, 545, 1.5), KP({ on: 0 }));
    return { s: s };
  };

  // step 7: one open response and its events
  S[7] = function () {
    var s = '', Y = 280, E = [['start', 394, 1], ['Auto', 492, 0], ['Pay', 578, 0], ['runs', 654, 0], ['...', 738, 0], ['done', 850, 2]];
    s += srv(178, Y, 'Your server', { on: 0, now: ['3@server'] }) + t.fig(t.MIA, 1126, Y + 60, 1.8, { on: 0, now: ['1@mia'] }, { pose: 'type', flip: 1 }, 'Mia');
    s += t.sheet(290, Y - 72, 740, 144, { on: 2, wait: '@http', now: ['2@response'] }, '#F6F8FC') + t.txt(314, Y - 94, 'One HTTP response that stays open', { on: 2, wait: '@http' }, B) + t.ar('M310,' + (Y + 46) + ' H992', [1004, Y + 46], { on: 1, wait: '@way' });
    s += pill(312, Y - 14, '200', '#EEF0F4', { on: 2, wait: '@http' }) + E.map(function (q, i) { return pill(q[1], Y - 14, q[0], q[2] ? '#E1ECE2' : '#DCE5F4', { on: q[2] === 1 ? 4 : q[2] === 2 ? 6 : 5, wait: q[2] === 1 ? '@start' : q[2] === 2 ? '@done' : L(5, '@words') + (i - 1) * 220 }); }).join('');
    s += t.tag('Small messages: events', 660, Y + 112, { on: 3, now: ['3@event'], wait: '@messages' });
    s += [['start', 'the request id', 4, '@start', 96, 300], ['23 pieces', 'the words, one small piece in each', 5, '@twenty', 426, 460], ['done', 'the end', 6, '@done', 916, 268]].map(function (q) { var x = q[4]; return t.sheet(x, 460, q[5], 122, { on: q[2], wait: q[3], now: [q[2] + q[3]] }) + t.txt(x + 24, 506, q[0], { on: q[2], wait: q[3] }, B) + t.txt(x + 24, 546, q[1], { on: q[2], wait: q[3] }); }).join('') + t.note(96, 622, 'One measured answer', { on: 5, wait: '@twenty' });
    s += part(k.msg(516, 470, ['When does AutoPay run?'], { fill: '#DCE5F4' }).s, KP({ on: 0, off: 4 })) + t.txt(660, 560, 'The question of Mia', { on: 0, off: 4 }, { a: 'middle', s: t.bold });
    return { s: s };
  };

  // step 8: the headers, then the page closes
  S[8] = function () {
    var s = '', X = 96, W = 620, H = [['content-type:', ' text/event-stream', 1, '@name'], ['cache-control:', ' no-cache', 3, '@caches'], ['x-accel-buffering:', ' no', 3, '@proxies']], DASH = '<rect x="800" y="108" width="280" height="300" rx="28" fill="none" stroke="#B9C1D0" stroke-width="2.4" stroke-dasharray="9 8"/>';
    s += t.paper(X, 112, W, 232, 'The top of the response', '#8793AC', { on: 0, now: [] }) + H.map(function (q, i) { var y = 212 + i * 46; return part(k.hi(X + 14, y - 8, W - 28) + k.mono(X + 24, y, q[0] + q[1]), { cls: 'code keep', on: 0, now: [q[2] + q[3]] }); }).join('');
    s += t.ltag('Server-sent events', X, 392, { on: 1, now: ['1@events'], wait: '@server' }) + t.ltag('FastAPI', X + 246, 392, { on: 2, now: ['2@fast'], wait: '@fast' }) + t.ltag('Do not hold the words', X + 372, 392, { on: 3, now: ['3@hold'], wait: '@hold' });
    s += t.phone(800, 108, 280, 300, { on: 0, now: ['4@close'], off: '5@then' }, [['me', ASK, 190, { on: 0, off: '5@then' }], ['bot', ['AutoPay runs ...'], 300, { on: 0, off: '5@then' }]]) + part(DASH + text(940, 266, 'Page closed', M), KP({ on: 5, wait: '@then' })) + t.fig(t.MIA, 1144, 380, 1.5, { on: 0, now: ['4@mia'] }, { flip: 1 });
    s += t.net(164, 530, .82, 'n8', { on: 0, now: ['6@model'] }, 0) + t.sheet(290, 482, 500, 96, { on: 0, now: [] }, '#F6F8FC') + t.ar('M246,530 H268', [280, 530], { on: 0 }) + ['AutoPay', 'runs', 'each', 'month', 'on'].map(function (q, i, a) { var x = 304; a.slice(0, i).forEach(function (w) { x += k.tw(w) + 33; }); return pill(x, 530, q, i < 2 ? '#DCE5F4' : '#F4E2DD', i < 2 ? { on: 0 } : { on: 5, wait: L(5, '@each') + i * 180 }); }).join('') + t.tag('Nobody reads this', 540, 612, { on: 5, now: ['5@nobody'], wait: '@nobody' });
    s += t.sheet(820, 440, 364, 180, { on: 5, wait: '@costs', now: ['5@costs'] }) + t.txt(844, 486, 'Each word costs', { on: 5, wait: '@costs' }, B) + t.txt(844, 520, 'time or money', { on: 5, wait: '@time' }) + t.tag('So stop the model', 960, 576, { on: 6, now: ['6@stop'], wait: '@stop' });
    return { s: s, go: { 5: function (mv) { if (mv) k.pulse('n8', mv, [L(5, '@word')]); } } };
  };

  // step 9: the two measured times
  S[9] = function () {
    var s = '', X = 96, u = 45, Y = 232;
    s += t.sheet(X, 112, 1088, 408, { on: 0 }) + t.txt(X + 24, 156, 'How long did the model work?', { on: 0, now: [] }, B) + t.txt(X + 24, Y - 14, 'Mia reads to the end', { on: 0 }) + t.txt(X + 24, Y + 118, 'The reader leaves after 20 events', { on: 0 });
    s += t.bar(X + 24, Y, 19.7 * u, 56, CB, { on: 2, wait: '@took' }) + t.txt(X + 24 + 19.7 * u + 16, Y + 36, '19.7 s', { on: 2, wait: '@twenty' }, B);
    s += t.bar(X + 24, Y + 132, .47 * u, 56, GREEN, { on: 3, wait: '@stopped' }) + t.txt(X + 60, Y + 168, '0.47 s', { on: 3, wait: '@half' }, B) + part('<rect x="' + (X + 170) + '" y="' + (Y + 133) + '" width="' + (19.7 * u - 146) + '" height="54" rx="6" fill="none" stroke="#C3CAD8" stroke-width="2" stroke-dasharray="8 7"/>' + text(X + 600, Y + 168, 'work that the model did not do', M), KP({ on: 3, wait: L(3, '@half') + 300 }));
    s += t.note(X + 24, Y + 258, 'Measured on our test Mac, one long answer of 861 events', { on: 1, wait: '@measured' });
    s += t.tag('If the reader leaves, stop the model', 640, 582, { on: 4, now: [4], wait: 0 });
    return { s: s };
  };
})();
