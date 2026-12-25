/* Steps 10 to 19 */
(function () {
  var k = KIT, S = k.S, t = k.w6, L = t.L, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, KP = t.KP, at = t.at, ZOE = k.CAST.Zoe, KATE = k.CAST.Kate, G = t.CINE;
  var white = function (s) { return s.replace('<text ', '<text style="fill:#fff" '); };

  // step 10: the tape
  S[10] = function () {
    var s = '', X = 96, W = 640, TX = 790, C = [['Hide', []], ['… reset the data …', []], ['Show', []], ['Type "uv run python -m helper.main …"', ['3@type']], ['Enter', ['3@enter']], ['Sleep 5s', ['3@wait']]];
    s += t.paper(X, 108, W, 396, 'demo.tape', '#8793AC', { on: 1, now: ['2@script', '2@tape'], wait: '@script' });
    C.forEach(function (q, i) { s += part(k.hi(X + 12, 196 + i * 48, W - 24) + k.mono(X + 24, 204 + i * 48, t.tok(q[0])), { cls: 'code', on: i > 2 ? 3 : 2, wait: i > 2 ? ['@type', '@enter', '@wait'][i - 3] : L(2, '@file') + i * 150, now: q[1] }); });
    s += t.go('M746,280 H772', [782, 280], { on: 4, wait: '@plays' }) + t.app(TX, 108, 394, 220, 'Terminal', 'code', { on: 4, now: ['4@terminal'], wait: '@plays' }) + t.desk(987, 290, 2, ZOE, { on: 0, off: '4@plays', now: ['1@she'] }) + t.tag(987, 424, 'Zoe', { on: 0, off: '4@plays', now: ['1@she'] }) + part(k.mono(TX + 24, 200, '$ uv run python …'), KP({ on: 4, wait: '@plays' })) + part(k.mono(TX + 24, 244, '… [autopay.md#2]'), KP({ on: 4, wait: '@real' }));
    s += t.go('M987,336 V366', [987, 380], { on: 4, wait: '@writes' }, NAVY, 90) + t.frame(TX, 390, 394, 114, { on: 4, now: ['4@gif'], wait: '@writes' }, text(987, 455, 'demo.gif', { a: 'middle', s: t.bold }));
    s += t.card(96, 532, 1088, ['Keys', 'never in the tape: it goes into the project'], { on: 5, now: ['5@keys', '5@tape'], wait: '@keys' }, RED);
    return { s: s };
  };

  // step 11: again with one command
  S[11] = function () {
    var s = '';
    s += t.block(96, 118, 300, 90, 'old reply', t.EMPTY, { on: 0, off: '1@changes' }) + t.block(96, 118, 300, 90, 'new reply', t.BOT, { on: 1, now: ['1@changes', '1@reply'], wait: '@changes' }) + t.note(96, 238, 'The helper', { on: 0 });
    s += t.say(470, 142, 'Recorded by hand', { on: 0, now: [] }) + t.frame(470, 160, 320, 150, { on: 0, now: ['2@recording'] }, text(630, 243, 'old reply', { a: 'middle' })) + t.mark(782, 166, 'bad', { on: 2, wait: '@old' }) + t.tag(0, 236, 'old from that moment', { on: 2, now: ['2@old'], wait: '@old' }, { left: 820 });
    s += t.block(96, 390, 300, 90, 'demo.tape', t.RULE, { on: 0, now: ['3@tape'] }) + t.go('M406,435 H446', [460, 435], { on: 4, wait: '@runs' }) + t.say(470, 342, 'Made by the tape', { on: 0 }) + t.frame(470, 360, 320, 150, { on: 0, now: ['4@gif'] }, '') + part(text(630, 443, 'old reply', { a: 'middle' }), KP({ on: 0, off: '4@shows' })) + part(text(630, 443, 'new reply', { a: 'middle', s: t.bold }), KP({ on: 4, wait: '@shows' })) + t.mark(782, 366, 'ok', { on: 4, wait: '@shows' });
    s += part('<rect class="hl" x="813" y="397" width="378" height="74" rx="12"/><rect class="sheet" x="820" y="404" width="364" height="60" rx="10"/>' + k.mono(840, 440, 'vhs demo.tape'), KP({ on: 4, now: ['4@command'], wait: '@command' }));
    s += t.block(96, 556, 230, 60, 'small window', t.BOT, { on: 5, now: ['5@small'], wait: '@small' }) + t.plain(348, 594, 'the text stays large', { on: 5, wait: '@small' }) + t.block(640, 556, 230, 60, 'huge screen', t.DATA, { on: 5, now: ['5@huge'], wait: '@huge' }) + t.plain(892, 594, 'nobody can read it', { on: 5, wait: '@nobody' });
    return { s: s };
  };

  // step 12: private things in the picture
  S[12] = function () {
    var s = '', X = 96, W = 760;
    s += t.frame(X, 104, W, 500, { on: 0, now: ['1@recording', '2@recording'] }, '<rect x="124" y="148" width="704" height="412" rx="8" fill="#F1F3F8" stroke="#D5DBE6" stroke-width="1.4"/><rect x="124" y="148" width="704" height="46" rx="8" fill="#DCE3EE"/><rect x="138" y="156" width="190" height="38" rx="7" fill="#fff"/>' + text(156, 182, 'Bill helper') + '<rect x="338" y="156" width="230" height="38" rx="7" fill="#fff"/>' + text(356, 182, 'Work plan') + '<rect x="148" y="312" width="470" height="222" rx="10" fill="#36425C"/>' + white(k.mono(172, 362, '$ env')) + white(k.mono(172, 408, 'API_KEY=••••••••')) + '<rect x="560" y="214" width="250" height="72" rx="12" fill="#fff" stroke="#B9C6DC" stroke-width="1.4"/>' + text(580, 244, 'New message', { s: t.bold }) + text(580, 272, 'from Daniel'));
    var ring = function (x, y, w, h, on, wa) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="none" stroke="' + RED + '" stroke-width="4.5"/>', KP({ on: on, wait: wa })); };
    s += ring(160, 378, 330, 48, 3, '@key') + ring(554, 208, 262, 84, 4, '@message') + ring(332, 150, 242, 50, 5, '@tab');
    [['A key', 3, '@key', 392], ['A real name', 4, '@name', 250], ['A tab from work', 5, '@employer', 134]].forEach(function (q) { s += t.tag(0, q[3], q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, { left: 890 }); });
    s += t.card(890, 476, 294, ['On the web', 'hard to take back'], { on: 6, now: ['6@back'], wait: '@nobody' }, RED) + t.note(890, 604, 'Example', { on: 0 });
    return { s: s };
  };

  // step 13: the check script
  S[13] = function () {
    var s = '', W = 1088, u = 60;
    s += t.say(96, 140, 'demo.gif', { on: 0 }) + part('<rect x="250" y="112" width="' + 14 * u + '" height="44" rx="7" fill="#fff" stroke="#B9C1D0" stroke-width="1.5"/>', KP({ on: 0 }));
    s += part('<rect class="hl" x="244" y="106" width="' + (12 * u + 12) + '" height="56" rx="11"/><rect x="250" y="112" width="' + 12 * u + '" height="44" rx="7" fill="' + t.DATA[0] + '" stroke="' + t.DATA[1] + '" stroke-width="1.6"/>' + text(274, 141, '12 MB'), KP({ on: 3, off: '6@shorter', now: ['3@size', '5@twelve'], wait: '@size' })) + part('<rect class="hl" x="244" y="106" width="' + (3 * u + 12) + '" height="56" rx="11"/><rect x="250" y="112" width="' + 3 * u + '" height="44" rx="7" fill="' + t.BOT[0] + '" stroke="' + t.BOT[1] + '" stroke-width="1.6"/>' + text(274, 141, '3 MB'), KP({ on: 6, now: ['6@shorter'], wait: '@shorter' }));
    s += part('<path d="M' + (250 + 10 * u) + ',100 V182" stroke="' + RED + '" stroke-width="3.4" stroke-dasharray="8 6"/>', KP({ on: 1, wait: '@limit' })) + t.tag(250 + 10 * u, 204, 'Limit of GitHub: 10 MB', { on: 1, now: ['1@limit', '1@ten'], wait: '@limit' });
    s += t.desk(640, 410, 2.2, ZOE, { on: 0, off: '2@runs', now: ['2@zoe'] }) + t.tag(640, 552, 'Zoe', { on: 0, off: '2@runs', now: ['2@zoe'] });
    s += t.paper(96, 252, W, 232, 'uv run python helper/demo/preflight.py', '#46536E', { on: 2, now: ['2@script'], wait: '@runs' });
    s += part(k.hi(108, 336, W - 24) + k.mono(120, 344, 'FIX  big.gif is 12.0 MB; GitHub takes 10 MB.'), { cls: 'code', on: 5, off: '6@shorter', now: ['5@twelve'], wait: '@twelve' }) + part(k.hi(108, 392, W - 24) + k.mono(120, 400, 'FIX  demo.tape:34 looks like a key.'), { cls: 'code', on: 5, off: '6@shorter', now: ['5@key'], wait: '@key' });
    s += part(k.hi(108, 336, W - 24) + k.mono(120, 344, 'OK  demo.gif, 3.0 MB, scripts clean'), { cls: 'code', on: 6, now: ['6@shorter'], wait: '@shorter' });
    s += t.tag(0, 454, 'reads the size', { on: 3, now: ['3@size'], wait: '@size' }, { left: 120 }) + t.tag(0, 454, 'searches the tape for cards and keys', { on: 4, now: ['4@card', '4@key'], wait: '@searches' }, { left: 330 });
    [['1  delete the line', '@deletes', 96, 330], ['2  replace the key', '@replaces', 475, 330], ['3  shorter waits', '@waits', 854, 330]].forEach(function (q) { s += t.block(q[2], 530, q[3], 72, q[0], t.USER, { on: 6, now: ['6' + q[1]], wait: q[1] }); });
    return { s: s };
  };

  // step 14: eyes
  S[14] = function () {
    var s = '', X = 520;
    s += t.paper(X, 108, 664, 130, 'The check script', '#46536E', { on: 0, now: ['1@script', '2@script'] }) + part(k.mono(X + 24, 206, 'OK  demo.gif, 3.0 MB, scripts clean'), { cls: 'code', on: 0, now: ['1@nothing'] });
    s += t.block(X, 276, 320, 74, 'text: it reads it', t.BOT, { on: 2, now: ['2@text'], wait: '@text' }) + t.block(X + 344, 276, 320, 74, 'picture: it sees nothing', t.DATA, { on: 2, now: ['2@picture'], wait: '@cannot' });
    s += t.frame(X, 392, 664, 216, { on: 0, now: ['3@picture', '4@recording'] }, '<rect x="' + (X + 30) + '" y="432" width="604" height="132" rx="8" fill="#36425C"/>' + white(k.mono(X + 60, 482, '$ env')) + white(k.mono(X + 60, 528, 'API_KEY=••••••••'))) + part('<rect x="' + (X + 46) + '" y="498" width="330" height="48" rx="12" fill="none" stroke="' + RED + '" stroke-width="4.5"/>', KP({ on: 3, wait: '@key' }));
    s += t.desk(260, 340, 2.2, ZOE, { on: 0, now: ['4@zoe', '5@yourself'] }) + t.tag(260, 484, 'Zoe', { on: 0, now: ['4@zoe'] }) + t.card(96, 520, 380, ['Watch it one time', 'from the start to the end'], { on: 4, now: ['4@whole', '5@watch'], wait: '@watches' }, GREEN);
    return { s: s };
  };

  // step 15: the dark screen
  S[15] = function () {
    var s = '', X = 800, W = 384;
    s += t.cine(G, { on: 0, off: '3@stopped' }, { now: ['2@cinema'] }, ['2@zoe']) + t.cine(G, { on: 3, off: '4@went', wait: '@stopped' }, { dark: 1, now: ['3@dark'] }, []) + t.cine(G, { on: 4, wait: '@went' }, {}, []);
    s += t.card(X, 118, W, ['Kate', 'wants to see the helper live'], { on: 1, now: ['1@kate', '1@live'], wait: '@kate' });
    s += t.card(X, 256, W, ['The film stops', 'the screen is dark'], { on: 3, now: ['3@stopped', '3@dark'], wait: '@film' }, RED) + t.card(X, 384, W, ['The plan', 'a second projector is ready'], { on: 4, now: ['4@plan', '4@second'], wait: '@plan' }, GREEN);
    s += t.tag(0, 546, 'A live demo needs a plan too', { on: 5, now: ['5@plan'], wait: '@live' }, { left: X, icon: 'chat' });
    return { s: s };
  };

  // step 16: the notes
  S[16] = function () {
    var s = '', X = 470, W = 714, r = [['Reset the data', 'the bills match the script', 2, '@resets'], ['Wake the server', 'call /health early', 3, '@wakes'], ['Open two tabs', 'the video, and pictures', 4, '@opens'], ['Trace numbers', 'ready to open', 5, '@numbers'], ['Practice', 'one time, with a timer', 6, '@practices']];
    s += t.desk(250, 360, 2.1, ZOE, { on: 0, now: ['1@zoe'] }) + t.tag(250, 498, 'Zoe', { on: 0, now: ['1@zoe'] });
    s += t.paper(X, 104, W, 506, 'Demo notes', '#5E86B0', { on: 0, now: ['1@notes'] });
    r.forEach(function (q, i) { var y = 214 + i * 84; s += part('<path d="M' + (X + 24) + ',' + (y + 32) + ' H' + (X + W - 24) + '" stroke="#E3E8F0" stroke-width="1.4"/><circle cx="' + (X + 48) + '" cy="' + (y - 8) + '" r="18" fill="#EDF1F8"/>' + text(X + 48, y, String(i + 1), { a: 'middle', s: t.bold }), KP({ on: 0 })) + part('<rect class="hl" x="' + (X + 78) + '" y="' + (y - 44) + '" width="' + (W - 90) + '" height="68" rx="8"/>' + text(X + 90, y, q[0], t.B) + text(X + 320, y, q[1]), KP({ on: q[2], wait: q[3], now: [q[2] + q[3]] })); });
    return { s: s };
  };

  // step 17: the trace in the call
  S[17] = function () {
    var s = '', X = 470, W = 714, bar = function (i, n, x, w, c, on, wa, now) { var y = 330 + i * 56; return t.plain(X + 28, y + 27, n, { on: on, wait: wa }) + part('<rect class="hl" x="' + (X + x - 6) + '" y="' + (y - 4) + '" width="' + (w + 12) + '" height="48" rx="9"/><rect x="' + (X + x) + '" y="' + (y + 2) + '" width="' + w + '" height="36" rx="6" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/>', KP({ on: on, wait: wa, now: now || [] })); };
    s += t.desk(250, 230, 1.45, ZOE, { on: 0, now: ['2@zoe', '3@she'] }) + t.tag(250, 328, 'Zoe', { on: 0, now: ['2@zoe'] }) + t.desk(250, 508, 1.45, KATE, { on: 0, now: ['4@both'] }) + t.tag(250, 606, 'Kate', { on: 0, now: ['4@both'] });
    s += t.app(X, 108, W, 124, 'Bill helper, live', 'chat', { on: 0, now: ['1@demo'] }) + t.block(X + 24, 166, 330, 48, 'a question from Kate', t.USER, { on: 0 }) + t.block(X + 378, 166, 312, 48, 'no answer', t.DATA, { on: 1, now: ['1@answer'], wait: '@answer' });
    s += t.paper(X, 264, W, 240, 'Trace of this turn', '#84749B', { on: 0, now: ['2@trace', '3@trace'] }) + bar(0, 'router', 160, 110, t.BOT, 2, '@opens') + bar(1, 'search', 270, 170, t.BOT, 2, '@trace') + bar(2, 'model', 440, 240, t.DATA, 2, '@turn', ['4@step', '4@failed']) + t.mark(X + 680, 446, 'bad', { on: 4, wait: '@failed' });
    s += t.tag(0, 546, 'Let me show you the trace', { on: 3, now: ['3@show'], wait: '@let' }, { left: X, icon: 'chat' }) + t.note(X + W, 552, 'Example', { on: 0 }, 'end') + t.tag(0, 604, 'It can become the best part', { on: 5, now: ['5@best'], wait: '@become' }, { left: X });
    return { s: s };
  };

  // step 18: the results
  S[18] = function () {
    var s = '', g = { x: 300, y: 336, f: .96 }, X = 560, W = 624, r = [['Three scenes', 'good run, failure, numbers', 2, '@three', GREEN], ['Shot list first', 'a failure that repeats', 3, '@shots', NAVY], ['A tape', 'the same GIF again', 4, '@tape', NAVY], ['Before the upload', 'watch the recording', 5, '@watches', RED], ['Live demo', 'a plan when it breaks', 6, '@live', NAVY]];
    s += t.cine(g, { on: 0 }, { now: ['1@show'] }, ['1@zoe']) + part(text(300, 580, 'Two minutes, like a trailer', { a: 'middle', s: t.bold }), KP({ on: 1, wait: '@two' }));
    r.forEach(function (q, i) { var y = 112 + i * 98; s += part('<rect class="hl" x="' + (X - 7) + '" y="' + (y - 7) + '" width="' + (W + 14) + '" height="94" rx="14"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="80" rx="10"/><path d="M' + X + ',' + (y + 12) + ' v56" stroke="' + q[4] + '" stroke-width="5" stroke-linecap="round"/>' + text(X + 26, y + 49, q[0], t.B) + text(X + 270, y + 49, q[1]), KP({ on: q[2], wait: q[3], now: [q[2] + q[3]] })); });
    return { s: s };
  };

  // step 19: the task
  S[19] = function () {
    var s = '', X = 500, W = 684;
    s += t.desk(250, 380, 2.2, ZOE, { on: 0 }) + t.paper(X, 112, W, 230, 'helper/DEMO.md', '#5E86B0', { on: 0, now: ['2@shot'] }) + [['0:00', 'the problem'], ['0:10', '…']].map(function (q, i) { return part(k.mono(X + 24, 214 + i * 44, q[0]) + text(X + 130, 214 + i * 44, q[1]), KP({ on: 2, wait: '@list', now: [] })); }).join('') + t.tag(0, 308, 'a time on each line', { on: 2, now: ['2@time'], wait: '@time' }, { left: X + 24 });
    s += t.paper(X, 380, W, 180, 'The failure, three times', '#7FA287', { on: 3, now: ['3@failure'], wait: '@run' }) + [0, 1, 2].map(function (i) { return t.block(X + 24 + i * 216, 464, 200, 66, 'run ' + (i + 1), t.USER, { on: 3, now: ['3@same'], wait: L(3, '@three') + i * 220 }) + t.mark(X + 216 + i * 216, 468, 'ok', { on: 3, wait: L(3, '@same') + i * 160 }); }).join('');
    s += t.tag(0, 606, 'the same each time?', { on: 3, now: ['3@same'], wait: '@looks' }, { left: X });
    return { s: s };
  };
})();
