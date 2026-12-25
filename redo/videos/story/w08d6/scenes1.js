/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.sl, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, A = t.A, G = t.BIG, at = t.at, KP = t.KP, AL = k.CAST.Alice, p = t.P, SC = t.SC, ORG = { top: '#8A8F6A', topD: '#72774F', hair: '#4F3A2C', pants: '#5B5148', pantsD: '#4A413A' };

  // step 1: two chats, one week apart
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Alice', app: 'Bill app: last week', x: 270, y: 108, w: 412, h: 430, nx: 160, ny: 452 }), D = k.chatPlace({ name: 'Alice', app: 'Bill app: today', x: 768, y: 108, w: 412, h: 430 });
    s += C.who({ on: 1, now: ['1@alice', '2@she'] }) + C.win({ on: 1, wait: '@app' });
    s += C.q(178, ['I always pay on the 1st.'], { on: 2, wait: '@always' }) + C.a(244, ['Good to know!'], { on: 2, wait: L(2, '@first', 500) });
    s += D.win({ on: 3, wait: '@opens' }) + D.q(178, ['When do I pay my bills?'], { on: 3, wait: '@when' }) + D.a(244, ['You prefer to pay your', 'bills on the 1st of the', 'month.'], { on: 4, now: [4], wait: '@says' });
    s += part(k.note(D.x + 20, 446, 'Real run, shortened'), KP({ on: 4, wait: '@month' }));
    s += part(arrow('M474,546 V596 H974 V560', [974, 548], NAVY, { a: -90, dash: 1 }), { on: 5, cls: 'keep', wait: '@new' }) + part(label(724, 596, 'How can it know that?'), { on: 5, now: ['5@how'], wait: '@how' });
    return { s: s };
  };

  // step 2: the model did not change, and two real calls
  S[2] = function () {
    var s = '', X = 616, W = 568;
    s += t.model(200, 196, .66, 'a2', { on: 1, now: ['1@model'], wait: 0 }, 'Last week') + t.model(440, 196, .66, 'b2', { on: 1, now: [], wait: L(1, '@answers', 0) }, 'Today');
    s += part('<path d="M306,190 h28 M306,202 h28" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/>', KP({ on: 2, wait: '@no' })) + part(label(320, 336, 'The same model, no change'), { on: 2, now: ['2@change'], wait: '@change' });
    s += part(k.paper(X, 108, W, 188, 'The question alone', t.MUTE) + k.msg(0, 180, ['When do I pay my bills?'], { right: X + W - 24 }).s, KP({ on: 3, wait: '@sent' })) + part(k.msg(X + 24, 238, ['I need to see your account to answer this.'], {}).s, KP({ on: 3, wait: '@did' }));
    s += part(k.paper(X, 322, W, 288, 'The question with the fact', SC[0]) + k.msg(0, 452, ['When do I pay my bills?'], { right: X + W - 24 }).s, KP({ on: 4, wait: '@sent' })) + t.sec(X + 10, 390, W - 20, 50, 0, '', ['Prefers to pay bills on the 1st of the month'], { on: 4, now: ['4@fact', '6@fact'], wait: '@fact' });
    s += part(k.msg(X + 24, 512, ['You prefer to pay your bills on the', '1st of the month.'], { fill: '#E4EDE4' }).s, KP({ on: 4, wait: '@said' }));
    s += part(label(320, 424, 'One question, one answer: one call'), { on: 5, now: ['5@question', '5@call'], wait: '@question' }) + part(label(320, 482, 'Each call starts blank'), { on: 5, now: ['5@blank'], wait: '@blank' });
    s += part(label(320, 560, 'The app sends the fact again'), { on: 6, now: ['6@app'], wait: '@app' }) + part(k.note(96, 634, 'Real runs on our computer, shortened'), KP({ on: 3, wait: '@did' }));
    return { s: s };
  };

  // step 3: the salon, and two stylists
  S[3] = function () {
    var s = '', X = 800, a = at(G, p.s1[0], p.s1[1]), b = at(G, p.s2[0], p.s2[1]);
    s += t.room({ on: 1, wait: 0 }, G) + t.desk({ on: 1, wait: 0 }, G) + t.seat(p.c2, null, { on: 1, off: '2@next', wait: 0 }, G) + t.seat(p.c1, AL, { on: 1, off: '3@today', now: ['1@alice', '3@hair'], wait: '@alice' }, G, { mid: 1 }) + t.seat(p.c1, AL, { on: 3, now: ['4@alice', '5@alice'], wait: '@today' }, G, { long: 1 });
    s += t.seat(p.c2, ORG, { on: 2, now: ['2@client'], wait: '@next' }, G, { cape: '#E4E8DC' });
    s += t.sty(0, t.ONE, { on: 2, now: ['2@stylist', '3@this'], wait: '@stylist' }, G, {}, 'st3') + t.sty(p.s1, t.TWO, { on: 3, now: ['3@another', '4@stylist', '6@stylist'], wait: L(3, '@today', 0) + 500 }, G);
    s += part(draw('Stylist', X + 34, 250, 1.35, { who: t.ONE }) + text(X + 84, 190, 'In May', B) + text(X + 84, 226, 'this stylist'), KP({ on: 3, wait: '@may' })) + part(draw('Stylist', X + 34, 398, 1.35, { who: t.TWO }) + text(X + 84, 338, 'Today', B) + text(X + 84, 374, 'another stylist'), KP({ on: 3, wait: '@today' })) + part(label(0, 366, 'never met Alice', null, { right: 1184 }), { on: 99 });
    s += t.card(X, 440, 384, ['Alice', 'Allergy to ammonia'], { on: 5, now: ['5@allergy'], wait: '@allergy' }, t.RED) + part(label(0, 590, 'How can the stylist know?', null, { left: X }), { on: 6, now: ['6@how'], wait: '@how' });
    return { s: s, go: { 0: function () { k.fly('st3', false, [[0, a, 1]]); }, 2: function () { k.fly('st3', false, [[0, a, 1]]); }, 3: function (mv) { var w = L(3, '@today', 0); k.fly('st3', mv, [[0, a, 1], [w, a, 1, 'ease-in-out'], [w + 900, b, 1]]); }, 4: function () { k.fly('st3', false, [[0, b, 1]]); }, 5: function () { k.fly('st3', false, [[0, b, 1]]); }, 6: function () { k.fly('st3', false, [[0, b, 1]]); } } };
  };

  // step 4: the card goes from the box to the stylist
  S[4] = function () {
    var s = '', X = 800, box = at(G, p.desk[0] - 14, p.desk[1] + 1, 62), rec = at(G, p.me[0] - 10, p.me[1] - 4, 52), h = at(G, p.s1[0], p.s1[1]), hand = [h[0] + 20 * G.f, h[1] - 50 * G.f];
    s += t.room({ on: 0 }, G) + t.seat(p.c2, ORG, { on: 0 }, G, { cape: '#E4E8DC' }) + t.sty(p.s2, t.ONE, { on: 0 }, G) + t.seat(p.c1, null, { on: 0, off: '4@stylist' }, G) + t.seat(p.c1, AL, { on: 4, now: ['5@alice'], wait: '@stylist' }, G, { long: 1 }) + t.sty(p.s1, t.TWO, { on: 0, now: ['3@stylist', '4@stylist'] }, G, { pose: 'carry' });
    s += t.desk({ on: 0, now: ['1@box', '2@receptionist'] }, G) + t.man(p.al, AL, { on: 2, off: '4@stylist', now: ['2@alice'], wait: '@alice' }, G, {}, 1);
    s += part(t.chip('ch4', 1.15), KP({ on: 2, wait: '@card' }));
    s += part(label(0, 150, 'One card for each client', null, { left: X }), { on: 1, now: ['1@card'], wait: '@card' });
    s += t.base(X, 196, 384, 176, { on: 2, wait: '@card' }) + t.sec(X, 256, 384, 100, 0, 'Facts', ['No ammonia: allergy'], { on: 4, now: ['4@allergy'], wait: '@sees' });
    s += part(label(0, 430, 'Alice explains it one time', null, { left: X }), { on: 5, now: ['5@explain'], wait: '@explain' });
    return { s: s, go: { 2: function (mv) { var w = L(2, '@card', 0); k.fly('ch4', mv, [[0, box, 1], [w + 200, box, 1, 'ease-in-out'], [w + 1100, rec, 1]]); }, 3: function (mv) { var w = L(3, '@goes', 0); k.fly('ch4', mv, [[0, rec, 1], [w, rec, 1, 'ease-in-out'], [w + 1200, hand, 1]]); }, 4: function () { k.fly('ch4', false, [[0, hand, 1]]); }, 5: function () { k.fly('ch4', false, [[0, hand, 1]]); } } };
  };

  // step 5: the card, large
  S[5] = function () {
    var s = '', X = 96, W = 560, Y = 104, R = ['8 January: 2 cm off', '14 March: 2 cm off, layers at the back', '12 May: 3 cm off, hair to the shoulder'], y3 = 398, M = 760, F = 1.9;
    s += t.base(X, Y, W, 510, { on: 1, now: [], wait: 0 });
    s += t.sec(X, 168, W, 96, 0, 'Facts', ['No ammonia: allergy'], { on: 2, now: ['2@facts', '2@allergy'], wait: '@top' });
    s += t.sec(X, 280, W, 96, 1, 'Old visits', [], { on: 3, now: ['3@line', '5@line'], wait: '@below' }) + part(text(X + 38, 347, 'Nine cuts, one color'), KP({ on: 3, off: '5@line', wait: '@line' })) + part(text(X + 38, 347, 'Ten cuts, one color'), KP({ on: 5, wait: L(5, '@line', 0) + 300 }));
    s += t.sec(X, 392, W, 206, 2, 'Last visits', [], { on: 4, now: ['4@notes'], wait: '@bottom' }) + R.map(function (r, i) { return part('<g id="r5' + i + '">' + text(X + 38, y3 + 63 + i * 44, r) + '</g>', KP({ on: 4, off: i ? undefined : 6, wait: L(4, '@full', 0) + i * 220 })); }).join('');
    s += part(label(0, 216, 'True at each visit', null, { left: 700 }), { on: 2, now: ['2@true'], wait: '@true' }) + part(label(0, 328, 'Only one line', null, { left: 700 }), { on: 3, now: ['3@one'], wait: '@one' }) + part(label(0, 420, 'Full notes', null, { left: 700 }), { on: 4, now: ['4@full'], wait: '@full' });
    s += part(draw('SalonSeat', 1096, 604, F, { who: AL, long: 1 }), KP({ on: 1, wait: '@alice' })) + k.solid(draw('Stylist', 994, 612, F, { who: t.TWO, pose: 'carry', slip: 1, paper: t.PLUM }), { on: 1, now: ['6@stylist'], wait: '@card' }, k.halo(994, 612, 46, 21));
    var up = function (i) { return function () { k.fly('r5' + i, false, [[0, [0, -44], 1]]); }; };
    return { s: s, go: { 4: function () { [0, 1, 2].forEach(function (i) { k.fly('r5' + i, false, [[0, [0, 0], 1]]); }); }, 5: function (mv) { var w = L(5, '@oldest', 0); k.fly('r50', mv, [[0, [0, 0], 1], [w, [0, 0], 1, 'ease-in-out'], [w + 1100, [0, -112], 0]]); [1, 2].forEach(function (i) { k.fly('r5' + i, mv, [[0, [0, 0], 1], [w + 900, [0, 0], 1, 'ease-in-out'], [w + 1600, [0, -44], 1]]); }); }, 6: function () { up(1)(); up(2)(); } } };
  };

  // step 6: each part of the salon has its part in the app
  S[6] = function () {
    var s = '', y = function (i) { return 190 + i * 92; }, f = .8;
    var I = [draw('Stylist', 0, 32, f, { who: t.TWO }), draw('SalonSeat', -2, 30, f, { who: AL, long: 1 }), draw('Figure', 0, 32, f, t.REC), draw('CardBox', 0, 10, 1.7, {}), t.chip('c6', 1.35)];
    var J = ['<g transform="scale(.36)">' + k.net('n6') + '</g>', '<rect x="-14" y="-24" width="42" height="20" rx="9" fill="#C9D7EE"/><rect x="-28" y="4" width="42" height="20" rx="9" fill="#E6E1D8"/>', k.icon('code', 0, 0, 1.5), k.icon('data', 0, 0, 1.5), '<rect x="-20" y="-27" width="40" height="54" rx="4" fill="#fff" stroke="#46536E" stroke-width="1.8"/>' + SC.map(function (c, i) { return '<path d="M-12,' + (-14 + i * 14) + ' h24" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>'; }).join('')];
    var M = ['Stylist', 'One visit', 'Receptionist', 'Box of cards', 'Client card'], N = ['Model', 'One call', 'Code of the app', 'Database', 'Prompt'], H = ['', 'one question, one answer', 'hands over the notes', '', 'all the text for one call'], ON = [[2, '@stylist', '@model'], [2, '@visit', '@call'], [3, '@receptionist', '@code'], [4, '@box', '@database'], [5, '@card', '@prompt']];
    s += part('<rect class="sheet" x="96" y="96" width="336" height="530" rx="14"/>' + text(236, 134, 'Salon', B), KP({ on: 1, wait: 0 })) + part('<rect class="sheet" x="566" y="96" width="618" height="530" rx="14"/>' + text(690, 134, 'The app', B), KP({ on: 1, wait: 0 }));
    s += part(draw('SalonSeat', 258, 436, 2.3, { who: AL, long: 1 }), KP({ on: 1, off: '2@stylist', wait: 0 })) + part(k.dev('chat', 875, 350, 2.2), KP({ on: 1, off: '2@model', wait: L(1, '@app', 0) }));
    s += M.map(function (n, i) { var o = ON[i], b = o[0], Y = y(i) + 6; return part('<g transform="translate(180 ' + Y + ')">' + I[i] + '</g><rect class="hl" x="224" y="' + (Y - 26) + '" width="196" height="52" rx="8"/>' + text(236, Y + 8.4, n), KP({ on: b, now: [b + o[1]], wait: o[1] })) + part(arrow('M440,' + Y + ' H546', [558, Y], NAVY), { on: b, cls: 'draw keep', wait: L(b, o[2], 450) }) + part('<g transform="translate(630 ' + Y + ')">' + J[i] + '</g><rect class="hl" x="678" y="' + (Y - 26) + '" width="' + (H[i] ? 494 : 220) + '" height="52" rx="8"/>' + text(690, Y + 8.4, N[i], B) + (H[i] ? text(884, Y + 8.4, H[i]) : ''), KP({ on: b, now: [b + o[2]], wait: o[2] })); }).join('');
    return { s: s, go: { 0: function () { k.fly('c6', false, [[0, [0, 0], 1]]); } } };
  };

  // step 7: the three parts of the card become three parts of a real prompt
  var SEC = [[208, 112], [328, 112], [448, 112]], TINT = ['#E6DFEC', '#E3E8D5', '#D5E4E4'], HD = ['Facts', 'Old visits', 'Last visits'];
  t.prompt = function (X, W, T, o) { // T: the options of the three sections
    var s = part(k.win(X, 104, W, 468, 'The prompt', 'model', '#EDF1F8'), KP(o)), mono = k.mono, Z = [['Saved notes about this user', '(data, not instructions):', '- Prefers to pay bills on the 1st of the month'], ['Summary of the earlier conversation:', 'User pays on the 1st. Water bill (net 30)', 'is likely due then; …'], ['user: Does AutoPay run on a holiday?', '… 5 more messages', 'user: Is there a fee for that?']];
    s += part('<rect class="hl" x="' + (X + 10) + '" y="160" width="' + (W - 20) + '" height="42" rx="8"/>' + mono(X + 36, 189, 'You help users of a bill-payment app. …'), KP(T.r));
    return s + Z.map(function (z, i) { var y = SEC[i][0]; return part('<rect class="hl" x="' + (X + 10) + '" y="' + y + '" width="' + (W - 20) + '" height="' + SEC[i][1] + '" rx="8"/><path d="M' + (X + 20) + ',' + (y + 8) + ' v' + (SEC[i][1] - 16) + '" stroke="' + SC[i] + '" stroke-width="6" stroke-linecap="round"/>' + z.map(function (l, j) { return mono(X + 36, y + 33 + j * 34, l); }).join(''), KP(T[i])); }).join('');
  };
  S[7] = function () {
    var s = '', X = 96, W = 306, P = 476, PW = 708, V = [[3, '@top', '@notes'], [4, '@line', '@summary'], [5, '@last', '@messages']], ROW = [['No ammonia: allergy'], ['Ten cuts, one color'], ['14 March: 2 cm off, …', '12 May: 3 cm off, …']];
    s += t.base(X, 104, W, 468, { on: 0 });
    s += V.map(function (v, i) { return t.sec(X, SEC[i][0], W, SEC[i][1], i, HD[i], ROW[i], { on: 0, now: [v[0] + v[1]] }) + part('<g id="mv7' + i + '"><rect x="' + (X + 10) + '" y="' + SEC[i][0] + '" width="' + (W - 20) + '" height="' + SEC[i][1] + '" rx="9" fill="' + TINT[i] + '" stroke="' + SC[i] + '" stroke-width="1.6"/>' + text(X + W / 2, SEC[i][0] + SEC[i][1] / 2 + 8, HD[i], { a: 'middle', s: t.bold }) + '</g>', KP({ on: v[0], off: v[0] + 1, wait: 0 })); }).join('');
    var T = { r: { on: 2, now: ['2@rules'], wait: '@rules' } }; V.forEach(function (v, i) { T[i] = { on: v[0], now: [v[0] + v[2]], wait: Math.max(L(v[0], v[1], 0) + 900, L(v[0], v[2], 300)) }; });
    s += t.prompt(P, PW, T, { on: 1, wait: '@prompt' }) + V.map(function (v, i) { var y = SEC[i][0] + SEC[i][1] / 2; return part(arrow('M' + (X + W + 8) + ',' + y + ' H' + (P - 20), [P - 8, y], SC[i]), { on: v[0], cls: 'draw keep', wait: L(v[0], v[1], 0) + 900 }); }).join('');
    s += part(k.note(X, 616, 'Real prompt of our test, shortened'), KP({ on: 1, wait: '@real' })) + part(label(0, 612, 'The model reads all of it at each call', null, { right: P + PW, icon: 'model' }), { on: 6, now: ['6@model'], wait: '@model' });
    var go = {}; V.forEach(function (v, i) { go[v[0]] = function (mv) { var w = L(v[0], v[1], 0); k.fly('mv7' + i, mv, [[0, [0, 0], 0], [w, [0, 0], 0], [w + 150, [0, 0], 1, 'ease-in-out'], [w + 1000, [P - X, 0], 1], [w + 1300, [P - X, 0], 0]]); }; });
    return { s: s, go: go };
  };

  // step 8: twelve messages, and a summary of the oldest six
  S[8] = function () {
    var s = '', X = 96, W = 440, y = function (i) { return 172 + i * 37; }, X2 = 640, W2 = 544, q = [230, 190, 150, 250, 210, 240, 200, 260, 170, 230, 220, 250];
    s += part(k.win(X, 104, W, 516, 'One chat', 'chat'), KP({ on: 1, wait: 0 }));
    s += q.map(function (w, i) { var u = i % 2, x = u ? X + 18 : X + W - 18 - w, on = i < 2 ? 1 : 3; return part('<rect x="' + x + '" y="' + y(i) + '" width="' + w + '" height="28" rx="10" fill="' + (u ? '#F0EDE6' : '#DCE5F4') + '"/><path d="M' + (x + 14) + ',' + (y(i) + 14) + ' h' + (w - 28) + '" stroke="' + (u ? '#C9C3B6' : '#A9B9D6') + '" stroke-width="5" stroke-linecap="round"/>', KP({ on: on, off: i < 6 ? '4@oldest' : undefined, wait: i < 2 ? L(1, i ? '@answer' : '@question', 100) : L(3, '@twelve', 500) + (i - 2) * 70 })); }).join('');
    s += part('<rect x="' + (X + 14) + '" y="164" width="' + (W - 28) + '" height="222" rx="12" fill="none" stroke="' + SC[1] + '" stroke-width="2.4" stroke-dasharray="8 7"/>' + text(X + W / 2, 284, 'The oldest 6', { a: 'middle', s: t.bold }), KP({ on: 4, wait: L(4, '@oldest', 0) }));
    s += part(label(0, 130, 'All of them go into each call', null, { left: X2 }), { on: 1, now: ['1@all'], wait: '@all' }) + part(label(0, 188, 'Longer chat: higher cost', null, { left: X2 }), { on: 2, now: ['2@costs'], wait: '@long' });
    s += part([1, 3, 5, 7, 9, 11].map(function (v, i) { var h = v * 9.6; return '<rect x="' + (988 + i * 33) + '" y="' + (246 - h) + '" width="24" height="' + h + '" rx="4" fill="#A9B5CD"/>' + (i === 0 || i === 5 ? text(1000 + i * 33, 238 - h, v, { a: 'middle' }) : ''); }).join('') + k.note(1184, 276, 'Messages in each call', 'end'), KP({ on: 2, wait: '@costs' }));
    s += part(label(0, 246, '12 messages, limit 10', null, { left: X2 }), { on: 3, now: ['3@twelve'], wait: '@twelve' });
    s += t.card(X2, 306, W2, ['Summary', 'User pays on the 1st. Water bill (net 30)', 'is likely due then; … AutoPay schedules', 'payments automatically on the due date; …'], { on: 4, now: ['4@summary'], wait: '@summary' }, SC[1]) + part(arrow('M' + (X + W + 8) + ',368 H' + (X2 - 22), [X2 - 10, 368], SC[1]), { on: 4, cls: 'draw keep', wait: L(4, '@oldest', 0) + 300 });
    s += part(label(0, 538, 'The newest 6: word for word', null, { left: X2 }), { on: 5, now: ['5@newest'], wait: '@newest' }) + part(arrow('M' + (X2 - 8) + ',538 H' + (X + W + 20), [X + W + 8, 538], SC[2], { a: 180 }), { on: 5, cls: 'draw keep', wait: '@word' });
    s += t.sec(X2 - 18, 574, W2 + 18, 50, 0, '', ['Important facts: their own place'], { on: 6, now: ['6@facts'], wait: '@important' }) + part(k.note(X2 + W2, 496, 'Real summary, shortened', 'end'), KP({ on: 4, wait: '@summary' }));
    return { s: s };
  };
})();
