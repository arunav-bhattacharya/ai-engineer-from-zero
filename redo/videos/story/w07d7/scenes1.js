/* Steps 1 to 9: five scripts, one command, the test set, the adapter, the travel plug, three trials, the gate, the car inspection. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, KP = h.KP, G = { fill: '#E1ECE2' }, BL = { fill: '#DCE5F4' }, i;

  S[1] = function () {
    var s = h.person('Daniel', 160, 430, 1.55, { on: 0, now: ['1@daniel', '4@he'] }), i;
    for (i = 0; i < 5; i++) { var y = 128 + i * 78, o = { on: i ? 3 : 0, wait: i ? L(3, '@five') + i * 180 : 0, now: ['3@scripts'] }; if (!i) o.now.push('4@one'); s += h.box('code', 'Script ' + (i + 1), 300, y, 210, o) + (i ? h.txt(534, y + 38, 'not run', { on: 4, wait: L(4, '@only') + i * 120 }, { c: 'k' }) : h.ok(552, y + 30, { on: 4, wait: '@runs' })); }
    s += part('<rect x="290" y="196" width="340" height="312" rx="14" fill="none" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="7 7"/>', KP({ on: 5, wait: '@other' })) + h.tag('Nobody sees this', 460, 548, { on: 5, now: ['5@nobody'], wait: '@nobody' });
    s += h.card(740, 128, 400, ['New prompt', 'of the bot for bills'], { on: 0, now: ['1@prompt'] }, '#5E9698') + h.ar('M940,232 V262', [940, 274], { on: 2, wait: '@release' }, null, { a: 90 }) + h.card(740, 284, 400, ['Release', 'tomorrow'], { on: 2, now: ['2@release'], wait: '@release' }, '#84749B');
    s += h.card(740, 448, 400, ['One test for each change', 'It always runs,', 'and it stops a bad change.'], { on: 6, now: ['6@test'], wait: '@one' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', i;
    s += h.code(85, 112, 1099, 'Terminal', [['uv run python evals/run_evals.py', 0, ['1@command'], 0]], { on: 0 });
    s += h.btxt(85, 284, 'Test set', { on: 2, wait: '@test' }); for (i = 0; i < 21; i++) s += part(k.cell(108 + (i % 7) * 46, 322 + Math.floor(i / 7) * 46, 'off', 38), KP({ on: 0 })) + part(k.cell(108 + (i % 7) * 46, 322 + Math.floor(i / 7) * 46, 'blue', 38), KP({ on: 2, wait: L(2, '@question') + i * 40 }));
    s += h.tag('21 cases', 248, 476, { on: 3, now: ['3@cases'], wait: '@twenty' });
    s += h.ar('M428,368 H494', [506, 368], { on: 2, wait: '@through' }) + h.net(610, 366, .92, 'b2', { on: 0, now: ['2@bot', '5@bot'] }, 'Bot') + h.ar('M712,368 H766', [778, 368], { on: 2, wait: '@prints' });
    s += h.paper(796, 262, 388, 250, 'Scorecard', '#8E9F66', { on: 2, now: ['2@scorecard'], wait: '@scorecard' }) + h.row(796, 364, 388, 'Must answer', '18', { on: 4, now: ['4@eighteen'], wait: '@eighteen' }) + h.row(796, 420, 388, 'Must refuse', '3', { on: 4, now: ['4@three'], wait: '@refuse' });
    for (i = 18; i < 21; i++) s += part(k.cell(108 + (i % 7) * 46, 322 + 2 * 46, 'off', 38), KP({ on: 4, wait: '@refuse' }));
    s += h.tag('Saved in a file', 990, 556, { on: 2, now: ['2@saves'], wait: '@saves' }) + h.tag('No change in the bot', 610, 556, { on: 5, now: ['5@change'], wait: '@itself' });
    return { s: s, go: { 2: function (m) { if (m) k.pulse('b2', m, [L(2, '@bot')]); } } };
  };

  S[3] = function () {
    var s = '';
    s += h.paper(85, 118, 480, 226, 'One case of the test set', '#6E86AB', { on: 0, now: ['1@test'] }) + h.txt(111, 214, 'How much is the late fee?', { on: 0 }) + h.txt(111, 266, 'The answer must have:', { on: 0 }) + h.btxt(400, 266, '$35', { on: 0, off: '3@finds' }) + h.no(480, 258, { on: 2, off: '3@finds', wait: '@wrong' }) + h.btxt(400, 266, '$30', { on: 3, wait: L(3, '@finds') + 500 }) + h.ok(480, 258, { on: 3, wait: L(3, '@finds') + 500 });
    s += h.paper(704, 118, 480, 226, 'Help page: late fees', '#5E9698', { on: 2, wait: '@fact' }) + h.txt(730, 214, 'The fee is $30.', { on: 2, wait: '@fact' }) + h.line('M700,258 H574', { on: 2, wait: '@fact' }, RED);
    s += h.tag('Every later result is wrong', 325, 396, { on: 2, now: ['2@later'], off: '3@small', wait: '@later' });
    s += h.code(85, 392, 700, 'evals/lint_testset.py', [["21 cases: {'answer': 18, 'refuse': 3}", 3, [], L(3, '@finds') + 900], ['No problems found.', 3, [], L(3, '@finds') + 1200]], { on: 3, now: ['3@script'], wait: '@small' });
    s += h.ltag('Before any call to the bot', 830, 436, { on: 3, now: ['3@before'], wait: '@before' }) + h.ltag('A person skips scripts', 830, 502, { on: 4, now: ['4@person'], wait: '@person' });
    s += h.note(111, 324, 'Example fault', { on: 2, wait: '@wrong' });
    return { s: s, dy: 6 };
  };

  S[4] = function () {
    var s = '', N = ['Checks', 'Judge', 'Runner'], F = [['question', '@question'], ['answer', '@answer'], ['chunks', '@text'], ['cited', '@sources']];
    N.forEach(function (q, i) { var y = 130 + i * 92; s += h.box('code', q, 85, y, 200, { on: i ? 1 : 0, now: ['3@check'], wait: i ? i * 150 : 0 }, 68) + h.line('M296,' + (y + 34) + ' L890,' + (256 + (i - 1) * 20), { on: 1, off: '4@only', wait: 300 + i * 150 }, '#8DA3C4') + h.no(500, y + 34 + (256 - y - 34 + (i - 1) * 20) * .34, { on: 3, off: '4@only', wait: L(3, '@breaks') + i * 130 }); });
    s += h.net(990, 246, .95, 'b4', { on: 0, now: ['1@bot', '6@bot'] }, 'Bot') + h.tag('Bot of today', 990, 404, { on: 0, off: '2@agent' }) + h.tag('Agent with tools', 990, 404, { on: 2, now: ['2@agent'], wait: '@agent' });
    s += part(h.hl(520, 188, 210, 136) + '<rect class="sheet" x="520" y="188" width="210" height="136" rx="12"/>' + k.icon('code', 625, 226, 1.3) + text(625, 276, 'bot.py', { a: 'middle', s: h.bold }), KP({ on: 4, now: ['4@file', '5@file', '6@it'], wait: '@only' })) + h.tag('Adapter', 625, 152, { on: 5, now: ['5@adapter'], wait: '@adapter' });
    N.forEach(function (q, i) { s += h.ar('M296,' + (164 + i * 92) + ' H400 V256 H496', i ? null : [508, 256], { on: 4, wait: L(4, '@only') + 250 }); });
    s += h.ar('M742,242 H868', [880, 242], { on: 6, wait: '@calls' }) + h.ar('M880,274 H754', [742, 274], { on: 6, wait: '@returns' }, GREEN, { a: 180 });
    s += h.paper(330, 446, 590, 156, 'One fixed form', '#5E9698', { on: 6, now: ['6@form'], wait: '@form' }) + F.map(function (q, i) { return h.tag(q[0], 412 + i * 140, 552, { on: 7, now: ['7' + q[1]], wait: q[1] }); }).join('') + h.line('M625,336 V436', { on: 6, wait: '@form' });
    return { s: s };
  };

  var R = { x: 350, y: 400, f: 1.42 };
  S[5] = function () {
    var g = { x: 800, y: 500, f: 3.1 }, s = part(k.under(R.x, R.y, 104, 66, R.f) + draw('Bedroom', R.x, R.y, R.f), KP({ on: 0 })) + h.thing('Armchair', R, 50, 30, 0, { on: 0 }, { empty: 1 }) + h.thing('Trolley', R, -10, -44, 0, { on: 0, now: ['1@travels'] });
    s += h.who(R, 22, -34, 'Daniel', { on: 0, now: ['1@daniel', '3@he', '4@he'] }) + h.tag('Daniel', 260, 606, { on: 0, now: ['1@daniel'] }, h.at(R, 22, -34, -4)) + h.tag('Hotel in another country', 480, 606, { on: 2, now: ['2@hotel'], wait: '@hotel' });
    s += h.obj('PlugWall', 1070, 340, 2.6, { on: 2, now: ['2@wall'], wait: '@another' }, {}, 34) + h.obj('ChargerPlug', 770, 530, 2.7, { on: 2, now: ['2@charger'], wait: '@charger' }) + h.obj('TravelPlug', 920, 436, 2.7, { on: 4, now: ['4@plug'], wait: '@small' });
    s += h.no(924, 424, { on: 2, off: '4@small', wait: '@fit' }) + h.tag('Charger', 772, 606, { on: 2, now: ['2@charger'], wait: '@charger' }) + h.tag('Wall', 1100, 450, { on: 2, now: ['2@wall'], wait: '@wall' }) + h.tag('Travel plug', 940, 520, { on: 4, now: ['4@plug'], wait: '@plug' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', y = 300, z = 2.8, X = [260, 630, 1000];
    s += h.obj('ChargerPlug', X[0] + 10, y, z, { on: 0, now: ['2@charger', '3@charger'] }) + h.obj('TravelPlug', X[1], y, z, { on: 0, off: '4@changes', now: ['1@plug', '2@plug'] }) + h.obj('TravelPlug', X[1], y, z, { on: 4, now: ['4@adapter', '5@file'], wait: '@changes' }, { c: 'brick' });
    s += h.obj('PlugWall', X[2], y + 40, z, { on: 0, off: '4@builds', now: ['3@wall'] }, {}, 34) + h.obj('PlugWall', X[2], y + 40, z, { on: 4, now: ['4@bot'], wait: '@builds' }, { kind: 'slant' }, 34);
    s += h.tag('Charger', X[0], 408, { on: 0, now: ['2@charger', '3@charger'] }) + h.tag('Travel plug', X[1], 408, { on: 0, now: ['1@plug', '2@plug'] }) + h.tag('Wall', X[2], 422, { on: 0, now: ['3@wall'] });
    [['code', 'Checks', 3, '@checks'], ['code', 'Adapter', 4, '@adapter'], ['model', 'Bot', 3, '@bot']].forEach(function (q, i) { s += h.box(q[0], q[1], X[i] - 110, 500, 220, { on: q[2], now: [q[2] + q[3]].concat(i === 0 ? ['6@checks'] : i === 1 ? ['5@file'] : []), wait: q[3] }, 68) + h.line('M' + X[i] + ',' + (i === 2 ? 446 : 432) + ' V490', { on: q[2], wait: q[3] }); });
    s += h.ar('M382,534 H496', [508, 534], { on: 4, wait: '@adapter' }) + h.ar('M752,534 H866', [878, 534], { on: 4, wait: '@adapter' }) + h.tag('Only this file changes', X[1], 606, { on: 5, now: ['5@one'], wait: '@one' }) + h.tag('Know only the form', X[0], 606, { on: 6, now: ['6@fixed'], wait: '@know' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', R3 = [['Trial 1', '$30, on the due date', 1], ['Trial 2', 'a small fee', 0], ['Trial 3', '$30, one time a month', 1]];
    s += h.msg(85, 306, ['How much is the', 'late fee?'], { on: 0 }, BL) + h.net(480, 334, .95, 'b7', { on: 0, now: ['1@model'] }, 'Bot') + h.ar('M314,334 H364', [376, 334], { on: 0 });
    R3.forEach(function (q, i) { var y = 146 + i * 142, o = { on: 2, now: ['3@run', '3@trial'].slice(0, 1), wait: L(2, '@three') + i * 260 }; s += h.ar('M584,334 C640,334 630,' + (y + 47) + ' 686,' + (y + 47), [698, y + 47], { on: 2, wait: o.wait }) + h.card(712, y, 330, [q[0], q[1]], o, i === 1 ? RED : GREEN) + (q[2] ? h.ok : h.no)(1080, y + 47, { on: 4, wait: L(4, '@passes') + i * 220 }); });
    s += h.tag('2 of 3', 1122, 264, { on: 4, now: ['4@two'], wait: '@three' }) + h.tag('Does the case pass?', 876, 604, { on: 5, now: [6], wait: '@guess' }) + h.note(85, 420, 'Example answers', { on: 2, wait: '@three' });
    return { s: s, go: { 2: function (m) { if (m) k.pulse('b7', m, [L(2, '@three'), L(2, '@three') + 700]); } } };
  };

  S[8] = function () {
    var s = '', C = { top: '#A9795A', topD: '#8B5F43', hair: '#6B4A35', cut: 'bob', wears: 'jumper' };
    s += h.card(85, 118, 400, ['The late fee question', '2 of 3 trials pass'], { on: 0, now: ['1@fails'] }, RED) + h.tag('FAIL', 540, 165, { on: 1, now: ['1@fails'], wait: '@fails' });
    s += h.person(C, 150, 470, 1.35, { on: 0, now: ['2@customer'] }, { pose: 'phone' }, 'Customer') + h.msg(230, 340, ['The fee is small.'], { on: 2, now: ['2@one'], wait: '@one' }, { fill: '#F4E2DD' }) + h.ltag('One answer, no vote', 230, 440, { on: 2, now: ['2@vote'], wait: '@vote' });
    s += h.tag('Pass = all trials pass', 300, 584, { on: 3, now: ['3@every'], wait: '@every' });
    s += h.paper(660, 118, 524, 372, 'The gate', RED, { on: 4, now: ['4@gate'], wait: '@gate' });
    [['Fewer than 80% pass', 5, '@eighty', 226], ['Personal data, such as a card', 7, '@card', 372], ['A trick question', 7, '@trick', 432]].forEach(function (q) { s += h.row(660, q[3], 524, q[0], '', { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + h.no(1140, q[3] - 8, { on: q[1], wait: q[2] }); });
    s += h.btxt(686, 312, 'Or one special case fails', { on: 6, wait: '@special' }) + h.line('M686,326 H1158', { on: 6, wait: '@special' }) + h.tag('Stops the change', 922, 542, { on: 5, now: ['5@stops', '6@stops'], wait: '@stops' });
    return { s: s };
  };

  S[9] = function () {
    var g = { x: 356, y: 396, f: 1.25 }, x = 720, w = 464, I = { top: '#6E86AB', topD: '#566E93', hair: '#33302F', cut: 'short', flip: 1 };
    var s = part(k.under(g.x, g.y, 124, 76, g.f) + draw('Workshop', g.x, g.y, g.f), KP({ on: 0 })), c = h.at(g, -16, 14), p = h.at(g, 62, 14);
    s += part(k.halo(c[0], c[1] + 8, 84, 40) + draw('Car', c[0], c[1], g.f * 1.5, {}), KP({ on: 0, off: '2@brakes', now: ['1@car'] })) + part(k.halo(c[0], c[1] + 8, 84, 40) + draw('Car', c[0], c[1], g.f * 1.5, { wheel: 0 }), KP({ on: 2, now: ['2@brakes', '4@car'], wait: '@brakes' }));
    s += k.solid(draw('Inspector', p[0], p[1], g.f * 1.1, I), { on: 0, now: ['2@inspector', '5@inspector'] }, k.halo(p[0], p[1], 34, 15)) + h.tag('Inspector', 520, 606, { on: 0, now: ['2@inspector', '5@inspector'] }, [p[0], p[1] + 5]);
    s += h.paper(x, 112, w, 288, 'Car inspection', '#5E9698', { on: 0, now: ['1@inspection'] });
    [['Lights', '@lights', 2, 1], ['Tires', '@tires', 2, 1], ['A scratch on the door', '@small', 3, 2], ['Brakes', '@brakes', 2, 0]].forEach(function (q, i) { var y = 212 + i * 50, o = { on: q[2], now: [q[2] + q[1]].concat(i === 3 ? ['4@brakes', '5@brakes'] : []), wait: q[1] }; s += h.row(x, y, w, q[0], i === 2 ? 'small' : '', o) + (q[3] === 1 ? h.ok(x + w - 44, y - 8, { on: 2, wait: L(2, q[1]) + 300 }) : q[3] === 0 ? h.no(x + w - 44, y - 8, { on: 4, wait: '@bad' }) : ''); });
    s += h.tag('Stays off the road', x + w / 2, 446, { on: 4, now: ['4@road'], wait: '@stays' });
    s += h.tag('Brakes = special cases', x + w / 2, 510, { on: 5, now: ['5@special'], wait: '@special' }) + h.tag('Inspector = gate', x + w / 2, 572, { on: 5, now: ['5@gate'], wait: '@inspector' });
    return { s: s };
  };
})();
