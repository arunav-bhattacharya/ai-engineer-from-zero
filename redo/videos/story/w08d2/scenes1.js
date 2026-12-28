/* Steps 2 to 9: the issue and the log, what the model sees, the station (one time), the pull request, twenty questions, one full task, the text against the name.
   The runs are real (qwen3.5:4b): w08/rewrite_tool.py (0 and 20 of 20), w08/raw_or_task.py (16 and 29 of 30), the swapped texts (20 and 3 of 20). */
(function () {
  var k = KIT, S = k.S, t = k.g, m = k.m2, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', B = t.B, C = k.tokd, V = k.CAST.Victor;

  // step 2: the issue, and the log of the calls
  S[2] = function () {
    var s = '', X = 96, y = function (i) { return 424 + i * 35; };
    s += w.who('Victor', 1080, 272, 1.5, { on: 0, now: ['1@victor', '3@victor'] });
    s += w.issue(X, 106, 480, 218, 'No answer about bills', 131, { on: 0, now: ['1@issue'] }, { repo: 'bill-app / assistant', by: 'this morning' }) + w.comment(X + 16, 236, 448, 'support', [['It never finds the bill', 'error 400', { on: 1, now: [], wait: '@team' }, '#8E4636']], { on: 1, wait: '@tells' });
    s += t.duo(606, 120, 366, 'get_data(id, type)', '“Gets data.”', { on: 2, now: ['2@tool', '2@name'], wait: '@teammate' }, RED, 0, { on: 2, wait: '@name' }) + t.duo(606, 226, 366, 'id = the number of a bill', 'Nobody wrote that down', { on: 5, now: ['5@number', '5@nobody'], wait: '@tool' }, '#8DA3C4', 0, { on: 5, wait: '@nobody' });
    s += t.term(X, 344, 1088, 262, 'Terminal: calls.log', { on: 3, now: ['3@log'], wait: 0 });
    [['20 questions, model qwen3.5:4b', 3, '@questions', []], ['get_data  id=City Power   type=payments   <tspan fill="#FFA39A">-> error 400</tspan>', 4, '@city', ['4@city']], ['get_data  id=North Gas    type=amount     <tspan fill="#FFA39A">-> error 400</tspan>', 4, '@north', ['4@north', '5@error']], ['get_data  id=Blue Phone   type=debt       <tspan fill="#FFA39A">-> error 400</tspan>', 4, '@amount+500', ['5@error']], ['<tspan fill="#FFA39A">right answers: 0 of 20</tspan>', 6, '@no', ['6@right']]].forEach(function (l, i) { s += t.cmd(X + 12, y(i) + 4, 1064, l[0], { on: l[1], now: l[3], wait: l[2] }, i === 4); });
    return { s: s, dy: 0 };
  };

  // step 3: the code, and the three things that the model sees
  S[3] = function () {
    var s = '', X = 96, V2 = 532;
    s += t.ide(X, 110, V2, 330, 'You see the code', { on: 0, now: ['1@code'] });
    [[C.k('def') + ' ' + C.f('get_data') + '(id, type):', '@see'], ['    ' + C.k('if') + ' type == ' + C.s('"bill"') + ':', '@see+150'], ['        row = db.bill(id)', '@see+300'], ['        ' + C.k('if') + ' row:', '@see+450'], ['            ' + C.k('return') + ' row', '@see+600'], ['    ' + C.k('return') + ' ' + C.s('"error 400"'), '@see+750']].forEach(function (l, i) { s += t.src(X + 12, 190 + i * 38, V2 - 24, i + 1, l[0], { on: 1, now: [], wait: l[1] }); });
    s += t.paper(652, 110, V2, 330, 'The model sees only this', '#84749B', { on: 1, now: ['2@model'], wait: '@model' }) + t.row(652, 226, V2, 'Name', 'get_data', { on: 2, now: ['2@name'], wait: '@name' }) + t.row(652, 300, V2, 'Description', '“Gets data.”', { on: 2, now: ['2@text', '3@text', '4@gets'], wait: '@text' }, t.BAD) + t.row(652, 374, V2, 'Fields', 'id, type', { on: 2, now: ['2@fields'], wait: '@fields' });
    s += t.duo(X, 466, V2, 'A good description says two things', 'What the tool does, and when to use it', { on: 3, now: ['3@says'], wait: '@description' }, '#7FA487', 0, { on: 3, wait: '@does' }) + t.duo(652, 466, V2, 'A model does not ask', 'It guesses and goes on', { on: 5, now: ['5@model', '5@guesses'], wait: '@model' }, RED, 0, { on: 5, wait: '@guesses' });
    return { s: s, dy: 10 };
  };

  // step 4: the station, one time
  S[4] = function () {
    var X = m.PX, Y = m.PY, W = m.PW, s = m.hall({ on: 0 }) + m.machine('old', { on: 0, now: ['2@old', '3@machine'] }) + m.machine('new', { on: 0, now: ['4@new', '5@machine'] });
    s += m.victor('old', { on: 0, off: '4@machine', now: ['1@victor', '3@he'] }) + m.victor('new', { on: 4, now: ['5@he'], wait: '@machine' });
    s += part(label(234, 584, 'Victor', [234, 394]), { on: 0, off: '4@machine', now: ['1@victor', '3@he'] }) + part(label(374, 616, 'Victor', [374, 470]), { on: 4, now: ['5@he'], wait: '@machine' });
    s += part(m.ticket(944, 250, 'To the airport', 1.3), t.KP({ on: 1, off: 2, wait: '@airport' })) + part(label(944, 346, 'Victor needs this ticket'), { on: 1, off: 2, now: ['1@airport'], wait: '@airport' });
    s += m.front('old', 380, { on: 2, off: 4, now: ['3@machine'], wait: 0 }) + m.ftitle('Tickets', { on: 2, off: 4, wait: 0 }) + m.field(0, 'Zone', { on: 2, off: 4, now: ['2@zone'], wait: '@zone' }) + m.field(1, 'Tariff code', { on: 2, off: 4, now: ['2@tariff'], wait: '@tariff' }) + m.field(2, 'Number of the station', { on: 2, off: 4, now: ['2@number'], wait: '@number' });
    s += m.val(0, '2', { on: 3, off: 4, wait: '@guesses' }) + m.val(1, '10', { on: 3, off: 4, wait: '@guesses+250' }) + m.val(2, '1', { on: 3, off: 4, wait: '@guesses+500' });
    s += part('<rect x="' + (X + 42) + '" y="' + (Y + 288) + '" width="' + (W - 84) + '" height="56" rx="8" fill="#F4E2DD" stroke="#A06353" stroke-width="1.6"/>' + k.text(X + W / 2, Y + 325, 'Error 12', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), t.KP({ on: 3, off: 4, now: [], wait: '@error' }));
    // the ticket comes out below the new machine
    s += part('<g id="tk4">' + m.ticket(X + W / 2, Y + 456, 'To the airport', 1.15) + '</g>', t.KP({ on: 6, now: ['6@ticket'], wait: '@same' }));
    s += m.front('new', 392, { on: 4, wait: 0 }) + m.ftitle('Where do you go?', { on: 4, wait: 0 }) + m.btn(0, { on: 4, now: ['4@airport', '5@presses'], wait: '@button' }) + m.btext(0, 'To the airport', { on: 4, wait: '@airport' }) + m.num(0, { on: 4, wait: '@button' }) + m.btn(1, { on: 4, wait: '@button' }) + m.num(1, { on: 4, wait: '@button' }) + m.btext(1, 'City center', { on: 4, wait: '@airport' });
    s += part('<path d="M' + (X + 42) + ',' + (Y + 262) + ' H' + (X + W - 42) + '" stroke="#C6D4E8" stroke-width="1.6"/>' + k.text(X + 42, Y + 300, 'Zone and tariff') + k.text(X + W - 42, Y + 300, 'found inside', { a: 'end' }), t.KP({ on: 5, now: [], wait: '@zone' })) + part(label(0, Y + 341, 'Speaks the language of the traveler', null, { left: X + 34 }), { on: 6, now: ['6@speaks'], wait: '@speaks' });
    return { s: s, go: { 6: function (mv) { var a = k.when(6, '@same', 0); k.fly('tk4', mv, [[0, [0, -118], 1], [a, [0, -118], 1, 'ease-out'], [a + 800, [0, 0], 1]]); } } };
  };

  // step 5: the parts get their real names
  S[5] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 370, X + 740];
    s += t.grid(X, 110, W, 54, 78, CC, [['At the station', { on: 0 }], ['In the app', { on: 1, wait: '@real' }], ['So write it like this', { on: 1, wait: '@name' }]], [
      [['Victor', { on: 1, wait: '@part' }], ['The model', { on: 2, now: ['2@model'], wait: '@model' }, B, 340], ['For a new reader', { on: 2, wait: '@first' }]],
      [['The button, its text', { on: 1, wait: '@part+200' }], ['The name, the description', { on: 3, now: ['3@name', '3@description'], wait: '@name' }, B, 340], ['In the words of the task', { on: 3, wait: '@tool' }]],
      [['Zone, tariff, number', { on: 1, wait: '@part+400' }], ['The fields', { on: 4, now: ['4@fields'], wait: '@fields' }, B, 340], ['Only what the model knows', { on: 4, wait: '@fields+500' }]],
      [['The work inside', { on: 1, wait: '@part+600' }], ['Your code', { on: 5, now: ['5@code'], wait: '@code' }, B, 340], ['Does the hard work', { on: 5, wait: '@code+500' }]]], { on: 0 });
    s += t.duo(X, 502, 340, 'A clear text', 'What, and when', { on: 6, now: ['6@text'], wait: '@clear' }, '#7FA487', 0, { on: 6, wait: '@text' }) + t.duo(470, 502, 340, 'Few fields', 'Each one is easy to fill', { on: 6, now: ['6@fields'], wait: '@few' }, '#8DA3C4', 0, { on: 6, wait: '@fields' }) + t.duo(844, 502, 340, 'Hard work inside', 'In your code', { on: 6, now: ['6@inside'], wait: '@hard' }, NAVY, 0, { on: 6, wait: '@inside' });
    return { s: s, dy: 6 };
  };

  // step 6: the pull request, line by line. Red: the old tool. Green: the new one
  S[6] = function () {
    var s = '', X = 96, W = 1088, y0 = 176, row = function (i, sign, tx, o) { var y = y0 + i * 46, add = sign === '+'; return part('<rect class="hl" x="' + (X + 16) + '" y="' + (y - 4) + '" width="' + (W - 32) + '" height="44" rx="8"/><rect x="' + (X + 20) + '" y="' + y + '" width="' + (W - 40) + '" height="36" rx="6" fill="' + (add ? '#E3F3E9' : sign === '-' ? '#F9E6E0' : '#F5F7FB') + '"/>' + k.mono(X + 36, y + 26, sign + '  ' + tx), t.KP(o)); };
    s += w.pr(X, 106, W, 500, 'A tool that the model understands', 132, { on: 0, now: ['1@pull'] });
    [['-', 'name          get_data', 1, '@again', []], ['+', 'name          find_unpaid_bills', 2, '@find', ['2@name', '2@find']], ['-', 'description   "Gets data."', 1, '@again+250', []], ['+', 'description   "Find the unpaid bills of a company.', 3, '@finds', ['3@finds']], ['+', '               Use it when the user names a company.', 3, '@use', ['3@use']], ['+', '               Returns the company and the amount in dollars."', 4, '@back', ['4@back']], ['-', 'fields        id, type', 1, '@again+500', []], ['+', "fields        company   (for example 'power')", 5, '@company', ['5@company', '5@example']], ['+', "error         no bill for 'x'. Try one word of the name.", 6, '@error', ['6@error', '6@try']]].forEach(function (r, i) { s += row(i, r[0], r[1], { on: r[2], now: r[4], wait: r[3] }); });
    return { s: s, dy: 0 };
  };

  // step 7: the same twenty questions, two times
  S[7] = function () {
    var s = '', tray = function (id, y, b, wd, title, ok) { var items = []; for (var i = 0; i < 20; i++) items.push({ k: 'q' + i, t: i + 1, w: 45, h: 50, c: ok ? 'mint' : 'clay', f: { d: 24, r: 11, fs: 22 }, x: -500 + i * 52.6, y: 24, z: -8, up: 90, path: [[b, 'drop', L(b, wd, 0) + i * 50, 520]] }); return k.d3({ id: id, P: { x: 640, y: y, rx: -13 }, W: 1088, H: 126, g: { d: 46, r: 20, e: 6 }, title: title, items: items, o: { on: b, wait: 0 }, cam: [2600, '50% 40%'] }); };
    var a = tray('k7a', 186, 2, '@no', 'Old tool: 0 of 20', 0), b = tray('k7b', 344, 3, '@twenty', 'New tool: 20 of 20', 1);
    s += part(label(640, 186, 'The same model, the same 20 questions'), { on: 0, off: 2, now: ['1@same'] }) + a.s + b.s;
    s += t.duo(96, 440, 340, 'One call for each', 'And then the answer', { on: 3, now: ['3@one'], wait: '@calls' }, '#8DA3C4', 0, { on: 3, wait: '@one' }) + t.duo(470, 440, 340, 'Not changed', 'The model, the prompt', { on: 4, now: ['4@model', '4@prompt'], wait: '@change' }, '#84749B', 0, { on: 4, wait: '@model' }) + t.duo(844, 440, 340, 'He keeps the test', 'For the next change', { on: 5, now: ['5@keeps'], wait: '@keeps' }, '#7FA487', 0, { on: 5, wait: '@next' });
    s += t.note(1184, 572, 'Our test with qwen3.5:4b', { on: 2, wait: '@old' }, 'end');
    return { s: s, dy: 8, go: k.both(a.go, b.go) };
  };

  // step 8: raw parts, or one full task
  S[8] = function () {
    var s = '', V2 = 532, X = [96, 652], bar = function (x, f, c, o, tx) { return part('<rect x="' + (x + 24) + '" y="396" width="360" height="28" rx="14" fill="#EEF2F9"/><rect x="' + (x + 24) + '" y="396" width="' + 360 * f + '" height="28" rx="14" fill="' + c + '"/>' + k.text(x + V2 - 24, 419, tx, { a: 'end', s: 'font-weight:650' }), t.KP(o)); };
    s += t.paper(X[0], 110, V2, 336, 'The parts of the API', RED, { on: 0, now: ['1@api'] });
    [['list_bills()', '24 IDs', 1, '@lists', '2@list'], ['get_bill(id)', 'one bill', 1, '@opens', '2@open'], ['get_bill(id) ...', 'and compare', 2, '@compare', '2@compare']].forEach(function (r, i) { s += t.row(X[0], 222 + i * 54, V2, r[0], r[1], { on: r[2], now: [r[4]], wait: r[3] }); });
    s += bar(X[0], 16 / 30, '#DDA08F', { on: 3, now: ['3@sixteen'], wait: '@sixteen' }, '16 of 30');
    s += t.paper(X[1], 110, V2, 336, 'One tool for the task', '#7FA487', { on: 4, now: ['4@tool'], wait: 0 }) + t.row(X[1], 222, V2, 'find_unpaid_bills(company)', '', { on: 4, now: ['4@one'], wait: '@one' }) + t.txt(X[1] + 24, 276, 'Your code lists, opens and compares', { on: 4, now: [], wait: '@full' }) + bar(X[1], 29 / 30, '#9CC7AE', { on: 4, now: ['4@twenty'], wait: '@twenty' }, '29 of 30');
    s += t.duo(96, 470, 532, '1. Write the question', '“How much do I owe City Power?”', { on: 5, now: ['5@question'], wait: '@question' }, NAVY, 0, { on: 5, wait: '@customer' }) + t.duo(652, 470, 532, '2. Build the tool that answers it', 'And do not copy the API', { on: 6, now: ['6@tool'], wait: 0 }, '#7FA487', 0, { on: 6, wait: '@answers' });
    s += t.note(1184, 600, 'Our test with qwen3.5:4b, 30 questions', { on: 3, wait: '@sixteen' }, 'end');
    return { s: s, dy: 6 };
  };

  // step 9: two tools, and their texts change places
  S[9] = function () {
    var T = { rx: -9 }, at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, T); }, XA = 366, XB = 914, NF = { d: 50, r: 20, fs: 27 }, TF = { d: 40, r: 18, fs: 24 }, b = Math.max(L(4, '@places', -200), 20);
    var d = k.d3({ id: 'k9', g: 0, cam: [2400, '50% 34%'], more: { 4: function (mv) { if (!mv) return;      // one text goes over the other one, so that they do not touch
      v.move('k9c', true, [[0, at(XA, 280)], [b, at(XA, 280), v.IO], [b + 650, at(640, 250, 170), v.IO], [b + 1300, at(XB, 280)]]); v.move('k9d', true, [[0, at(XB, 280)], [b, at(XB, 280), v.IO], [b + 650, at(640, 300, -90), v.IO], [b + 1300, at(XA, 280)]]); } }, items: [
      { k: 'a', t: k.signed('tool', 'find_bills', 30), w: 440, h: 76, c: 'blue', f: NF, at: at(XA, 158), up: 30, path: [[2, 'drop', L(2, '@finds', 0), 700], [4, 'hop', L(4, '@names', 0)]] },
      { k: 'b', t: k.signed('tool', 'get_payment_status', 30), w: 440, h: 76, c: 'violet', f: NF, at: at(XB, 158), up: 30, path: [[2, 'drop', L(2, '@checks', 0), 700], [4, 'hop', L(4, '@names', 0)]] },
      { k: 'c', t: '“Search the bills of the user”', w: 440, h: 72, c: 'sky', f: TF, at: at(XA, 280), up: 30, path: [[2, 'drop', L(2, '@bills', 0), 700], [4, 'go', L(4, '@places', -200), 1300, at(XB, 280)]] },
      { k: 'd', t: '“Get the status of a payment”', w: 440, h: 72, c: 'white', f: TF, at: at(XB, 280), up: 30, path: [[2, 'drop', L(2, '@payment', 0), 700], [4, 'go', L(4, '@places', -200), 1300, at(XA, 280)]] }] });
    var s = d.s;
    s += t.duo(146, 168, 440, 'The name?', 'find_bills', { on: 1, off: 2, now: ['1@name'], wait: 0 }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@important' }) + t.duo(694, 168, 440, 'Or the text?', '“Search the bills of the user”', { on: 1, off: 2, now: ['1@text'], wait: '@name' }, '#84749B', 0, { on: 1, off: 2, wait: '@text' });
    s += t.duo(146, 356, 440, 'Good texts', '20 of 20 right', { on: 3, now: ['3@right', '3@twenty'], wait: '@good' }, '#7FA487', t.G, { on: 3, wait: '@twenty' }) + t.duo(694, 356, 440, 'The texts in the wrong places', '3 of 20 right', { on: 5, now: ['5@three'], wait: 0 }, RED, t.BAD, { on: 5, wait: '@three' });
    s += t.duo(146, 484, 988, 'It believes the text, and not the name', 'Look at the text each time that you copy a tool', { on: 5, now: ['5@text', '6@copy'], wait: '@believed' }, NAVY, 0, { on: 6, wait: '@copy' });
    s += t.note(1134, 616, 'Our test with qwen3.5:4b, 20 runs', { on: 3, wait: '@runs' }, 'end');
    return { s: s, dy: 6, go: d.go };
  };
})();
