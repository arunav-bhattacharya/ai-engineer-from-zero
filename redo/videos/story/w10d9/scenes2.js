/* Steps 10 to 17: cost, keys, the new version, the way back, the pins, the four steps, one table, the whole path. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, GREEN = k.GREEN, RED = h.RED, L = h.L, KP = h.KP;
  var U = [{ top: '#A9795A', topD: '#8B5F43', hair: '#6B4A35', cut: 'bob', wears: 'jumper' }, { top: '#6E86AB', topD: '#566E93', hair: '#33302F', cut: 'short' }, { top: '#8E9F66', topD: '#74844F', hair: '#B08A5A', cut: 'short', wears: 'jumper' }];
  var users = function (x, y, o, tag) { return U.map(function (u, i) { return h.person(u, x + i * 66, y, 1.2, o, null, 0); }).join('') + h.tag(tag, x + 66, y + 42, o); };

  S[10] = function () {
    var s = '', X = [85, 654], w = 530;
    s += h.win(X[0], 112, w, 330, 'Pull request', 'code', { on: 0, now: ['1@pull'] }) + h.net(X[0] + 136, 274, .85, 'a10', { on: 0, now: ['1@model'] }, 'Small local model') + h.ltag('Code checks only', X[0] + 276, 236, { on: 1, now: ['1@test'], wait: '@test' }) + h.ltag('Cost: 0 dollars', X[0] + 276, 306, { on: 2, now: ['2@free'], wait: '@free' });
    s += h.win(X[1], 112, w, 330, 'Every night', 'serve', { on: 3, wait: '@paid', now: ['3@night'] }) + h.net(X[1] + 136, 274, .85, 'b10', { on: 3, now: ['3@judge'], wait: '@judge' }, 'Paid judge') + h.ltag('Its own key', X[1] + 276, 236, { on: 3, now: ['3@key'], wait: '@key' }) + h.ltag('Monthly limit', X[1] + 276, 306, { on: 3, now: ['3@limit'], wait: '@monthly' });
    s += h.card(X[0], 478, w, ['Workspace of your own', 'Can have a limit'], { on: 4, now: ['4@workspace'], wait: '@workspace' }, GREEN) + h.ok(X[0] + w - 44, 525, { on: 4, wait: '@own' }) + h.card(X[1], 478, w, ['Default workspace', 'Cannot have a limit'], { on: 4, now: ['4@default'], wait: '@default' }, RED) + h.no(X[1] + w - 44, 525, { on: 4, wait: '@cannot' });
    return { s: s };
  };

  S[11] = function () {
    var s = '';
    s += h.win(85, 112, 400, 190, 'GitHub secrets', 'data', { on: 0, now: ['1@secret', '1@store'] }) + h.mono(111, 208, 'CLAUDE_KEY  ••••••', { on: 0, now: ['1@keys'] }, 300) + h.mono(111, 256, 'OPENAI_KEY  ••••••', { on: 0 }, 300);
    s += h.box('code', 'Your code', 550, 176, 210, { on: 1, now: ['1@code'], wait: '@never' }) + h.no(792, 206, { on: 1, wait: '@code' }) + h.line('M494,206 H540', { on: 1, wait: '@never' }, RED);
    s += h.person({ top: '#7C5468', topD: '#634152', hair: '#8C9099', cut: 'short', flip: 1 }, 1100, 256, 1.2, { on: 0, now: ['2@stranger'] }, null, 'Stranger') + h.tag('No secrets', 940, 206, { on: 2, now: ['2@secrets'], wait: '@secrets' }) + h.txt(1184, 126, 'A copy of the project', { on: 2, wait: '@copy' }, { a: 'end', c: 'k' });
    s += h.line('M85,346 H1184', { on: 0 }) + h.btxt(85, 386, 'Better: no key at all', { on: 3, wait: '@better' });
    s += h.box('serve', 'GitHub run', 85, 430, 216, { on: 4, now: ['4@github'], wait: '@github' }, 72) + h.ar('M312,466 H342', [354, 466], { on: 4, wait: '@signed' }) + h.card(368, 418, 270, ['Signed note', 'Name of the project'], { on: 4, now: ['4@note', '5@note'], wait: '@signed' }, '#84749B') + h.ar('M650,466 H674', [686, 466], { on: 5, wait: '@google' }) + h.box('serve', 'Google Cloud', 700, 430, 230, { on: 5, now: ['5@google'], wait: '@google' }, 72) + h.ar('M942,466 H966', [978, 466], { on: 5, wait: '@access' }) + h.box(null, 'Short access', 992, 430, 192, { on: 5, now: ['5@access', '5@ends'], wait: '@access' }, 72);
    s += h.tag('No key, no leak', 634, 580, { on: 6, now: ['6@leak'], wait: '@never' });
    return { s: s };
  };

  var ver = function (y, t, o) { return h.box('serve', t, 560, y, 300, o, 84); };
  S[12] = function () {
    var s = users(126, 380, { on: 0, now: ['1@users'] }, 'Users');
    s += ver(170, 'Old version', { on: 0, now: ['2@old'] }) + ver(420, 'New version', { on: 2, now: ['2@new', '3@new'], wait: '@new' });
    s += h.ar('M320,330 H430 V212 H534', [546, 212], { on: 0, off: '5@move' }) + h.ar('M320,330 H430 V462 H534', [546, 462], { on: 5, wait: '@move' }, GREEN);
    s += h.tag('Real address', 330, 212, { on: 0, off: '5@move', now: [] }) + h.tag('Real address', 330, 462, { on: 5, now: ['6@address'], wait: '@move' });
    s += h.tag('Its own address', 710, 540, { on: 3, now: ['3@address'], off: '5@users', wait: '@address' }) + h.tag('No users yet', 710, 386, { on: 3, now: ['3@user'], off: '5@users', wait: '@user' });
    s += h.win(930, 330, 254, 210, 'Script', 'code', { on: 4, now: ['4@script', '6@script'], wait: '@script' }) + h.txt(954, 424, 'Known fact', { on: 4, wait: '@real' }) + h.txt(954, 508, 'Off topic', { on: 4, wait: '@questions' }) + h.ar('M920,462 H884', [872, 462], { on: 4, wait: '@asks' }, null, { a: 180 }) + h.ok(1150, 416, { on: 5, wait: '@right' }) + h.ok(1150, 500, { on: 5, wait: L(5, '@right') + 200 });
    s += h.tag('Asks again', 1057, 584, { on: 6, now: ['6@again'], wait: '@asks' });
    return { s: s, dy: 6 };
  };

  S[13] = function () {
    var s = users(126, 380, { on: 0, now: ['1@users'] }, 'Users');
    s += ver(170, 'Old version', { on: 0, now: ['1@old', '2@old'] }) + ver(420, 'New version', { on: 0, now: ['4@new'] });
    s += h.ar('M320,330 H430 V462 H534', [546, 462], { on: 0, off: '1@back' }) + h.ar('M320,330 H430 V212 H534', [546, 212], { on: 1, wait: '@back' }, GREEN);
    s += h.card(930, 414, 254, ['Last check', 'fails'], { on: 0, now: ['1@check'] }, RED) + h.ar('M920,462 H884', [872, 462], { on: 0 }, RED, { a: 180 }) + h.no(1140, 462, { on: 1, wait: '@fails' });
    s += h.card(930, 164, 254, ['No old version?', 'No way back'], { on: 2, now: ['2@exists'], wait: '@only' }, RED) + h.tag('First one: by hand', 710, 136, { on: 3, now: ['3@hand'], wait: '@create' });
    s += h.tag('Prove it first, then the users', 634, 578, { on: 4, now: ['4@prove'], wait: '@prove' });
    return { s: s, dy: 10 };
  };

  S[14] = function () {
    var s = h.person('Sam', 170, 450, 1.7, { on: 0, now: ['3@sam'] }), Y = [['data', 'Packages', '@packages', 'uv.lock'], ['serve', 'Image', '@image', 'id of the commit'], ['model', 'Model', '@model', 'claude-haiku-5-5']];
    s += h.tag('Tested version', 480, 142, { on: 0, now: ['1@tested', '1@version'] }) + h.ar('M588,142 H708', [720, 142], { on: 2, wait: '@ship' }) + h.tag('Shipped version', 836, 142, { on: 2, now: ['2@version'], wait: '@ship' }) + h.ok(970, 142, { on: 2, wait: '@version' });
    s += h.btxt(330, 226, 'Layer', { on: 0 }) + h.btxt(700, 226, 'Its pin', { on: 0 });
    Y.forEach(function (q, i) { var y = 250 + i * 102; s += h.box(q[0], q[1], 330, y, 300, { on: 0, now: ['3' + q[2]] }, 72) + h.slot(698, y + 6, 370, 60) + h.ar('M642,' + (y + 36) + ' H676', [688, y + 36], { on: 3, wait: q[2] }) + h.mono(724, y + 44, q[3], { on: 3, now: ['3' + q[2]], wait: q[2] }, 330) + part('<circle cx="1120" cy="' + (y + 28) + '" r="11" fill="' + RED + '"/><path d="M1120,' + (y + 39) + ' v20" stroke="#8792A8" stroke-width="3.4" stroke-linecap="round"/>', KP({ on: 3, wait: L(3, q[2]) + 150 })); });
    s += h.tag('Pin = a fixed version', 780, 590, { on: 4, now: ['4@pin', '4@fixed'], wait: '@pin' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', C = [['1  Tests', 'All the test cases', 2, '@tests'], ['2  Hidden answers', 'Users do not see them', 3, '@copy'], ['3  Small share', '10% of the users', 4, '@share'], ['4  Everybody', '100% of the users', 6, '@everybody']];
    s += h.net(170, 226, .85, 'n15', { on: 0, now: ['1@model', '2@model'] }, 'New model') + h.person('Sam', 170, 520, 1.3, { on: 0, now: ['1@sam', '5@sam'] });
    C.forEach(function (q, i) { var y = 118 + i * 116; s += h.card(330, y, 370, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, ['#5E9698', '#84749B', '#6E86AB', '#8E9F66'][i]); });
    s += h.ar('M274,226 H296 V165 H306', [318, 165], { on: 2, wait: '@tests' });
    [[1, 0, 3, '@users'], [2, 1, 4, '@share'], [3, 10, 6, '@everybody']].forEach(function (q) { for (var n = 0; n < 10; n++) s += part(k.cell(760 + n * 44, 165 + q[0] * 116, 'off', 36), KP({ on: 0 })) + (n < q[1] ? part(k.cell(760 + n * 44, 165 + q[0] * 116, 'ok', 36), KP({ on: q[2], wait: L(q[2], q[3]) + n * 40 })) : ''); });
    s += h.btxt(742, 172, 'Users with the new model', { on: 0 });
    s += h.tag('Votes', 440, 610, { on: 5, now: ['5@votes'], wait: '@votes' }) + h.tag('Errors', 560, 610, { on: 5, now: ['5@errors'], wait: '@errors' }) + h.tag('Cost', 670, 610, { on: 5, now: ['5@cost'], wait: '@cost' });
    return { s: s };
  };

  var R = { x: 356, y: 398, f: 1.3 };
  S[16] = function () {
    var x = 730, w = 454, s = part(k.under(R.x, R.y, 116, 76, R.f) + draw('Cafe', R.x, R.y, R.f, { th: 'olive' }), KP({ on: 0 })), T = [[-48, -8], [36, 2], [-8, -48]], p = h.at(R, 88, 18);
    T.forEach(function (q, i) { var c = h.at(R, q[0], q[1]), a = [c[0] - 40 * R.f, c[1] + 4]; s += part((i === 2 ? k.halo(c[0] - 14, c[1] + 6, 66, 32) : '') + draw('Seated', a[0], a[1], R.f * .92, { who: Object.assign({}, U[i], { pose: 'type' }) }) + draw('CafeTable', c[0], c[1] + 6, R.f, { r: 17 }), KP({ on: 0, now: i === 2 ? ['2@table', '5@table'] : [] })) + part(draw('CreamSoup', c[0], c[1] + 6 - 28 * R.f, R.f), KP(i === 2 ? { on: 2, now: ['2@soup'], wait: '@soup' } : { on: 0 })); });
    s += k.solid(draw('Cook', p[0], p[1], R.f * 1.05, { cap: 1, hair: '#2F2624', skin: '#B07C57', skinD: '#94643F', flip: 1 }), { on: 0, now: ['2@cook'] }, k.halo(p[0], p[1], 32, 14)) + h.tag('Cook', 596, 600, { on: 0, now: ['2@cook'] }, h.at(R, 88, 18, -2));
    s += h.tag('One table: new soup', 300, 612, { on: 2, now: ['2@table', '5@table'], wait: '@table' }, h.at(R, -8, -56));
    s += h.paper(x, 112, w, 176, 'Old recipe card', '#8E9F66', { on: 3, now: ['3@card', '5@card'], wait: '@old' }) + part('<circle cx="' + (x + w / 2) + '" cy="118" r="9" fill="' + RED + '"/>', KP({ on: 3, wait: '@stays' })) + h.txt(x + 26, 210, 'Always on the wall', { on: 3, wait: '@wall' }) + h.txt(x + 26, 254, 'Ready at once', { on: 4, wait: '@once' });
    s += h.card(x, 326, w, ['Guests do not like it?', 'The old soup comes back'], { on: 4, now: ['4@old'], wait: '@guests' }, RED);
    s += h.itag('data', 'Table = small share of the users', x, 480, { on: 5, now: ['5@table'], wait: '@table' }) + h.itag('serve', 'Card = old version', x, 542, { on: 5, now: ['5@card'], wait: '@card' });
    return { s: s };
  };

  S[17] = function () {
    var s = '', N = [['code', 'Change', 0, 0], ['code', 'Checks', 1, '@pipeline'], ['model', 'Eval', 2, '@asks'], ['data', 'Gate', 2, '@compares'], ['serve', 'Deploy', 5, '@test']];
    N.forEach(function (q, i) { var x = 85 + i * 226, w = 194; s += h.box(q[0], q[1], x, 124, w, { on: q[2], now: q[2] ? [q[2] + q[3]] : [], wait: q[3] }, 72); if (i) s += h.ar('M' + (x - 28) + ',160 H' + (x - 20), [x - 8, 160], { on: q[2], wait: q[3] }); });
    s += h.person('Sam', 170, 500, 1.6, { on: 0, now: [] });
    [['Cheap checks on each change', 3, '@cheap'], ['Never lose a safety case', 4, '@allow'], ['Test with no users', 5, '@test'], ['Pin what you tested', 6, '@pin']].forEach(function (q, i) { s += h.box(null, (i + 1) + '  ' + q[0], 330, 256 + i * 82, 440, { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    s += h.card(830, 256, 354, ['The lab', 'Mark 2 cases as failed.', 'Run the gate.', 'It must say BLOCKED.'], { on: 7, now: ['7@lab', '8@mark', '8@gate'], wait: '@lab' }, '#8E9F66');
    return { s: s, dy: 6 };
  };
})();
