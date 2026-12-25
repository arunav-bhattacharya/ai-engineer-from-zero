/* Steps 9 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.v9, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, X = t.X, W = t.W, BAD = '#A06353', BIG = { s: 'font-size:30px;font-weight:650' };
  var man = function (x, y, z, o, f) { return part(k.halo(x, y, 30 * z, 14 * z) + draw('Figure', x, y, z, Object.assign({}, k.CAST.Victor, f)), o); };

  // step 9: a circle
  S[9] = function () {
    var s = '', w = 256, P = { 1: [268, 186], 6: [440, 466], 5: [96, 466] }, st = function (i, now) { return t.step(i, P[i][0], P[i][1], { on: 0, now: now }, w); };
    s += st(1, ['2@one', '3@first']) + st(6, ['2@six']) + st(5, ['2@five']);
    s += part(arrow('M462,214 L552,428', [557, 440], BAD, { a: 67 }), { on: 2, cls: 'draw keep', wait: '@six' }) + part(arrow('M434,466 H370', [358, 466], BAD, { a: 180 }), { on: 2, cls: 'draw keep', wait: '@five' }) + part(arrow('M236,440 L325,226', [330, 214], BAD, { a: -67 }), { on: 2, cls: 'draw keep', wait: L(2, '@five#2', 700) });
    s += part(text(528, 316, 'waits for'), KP({ on: 2, wait: '@waits' })) + part(label(396, 340, 'No first step'), { on: 3, now: ['3@no'], wait: '@no' });
    // a printed recipe goes only down
    s += t.paper(760, 112, 424, 246, 'A printed recipe', RED, { on: 1, now: ['4@recipe'], wait: 0 }) + part([0, 1, 2, 3].map(function (i) { return t.ln('M800,' + (204 + i * 42) + ' h' + [180, 220, 160, 200][i], '#D3D8E3', 10); }).join(''), KP({ on: 1, wait: 0 })) + part(arrow('M1080,196 V318', [1080, 332], '#6E86AB', { a: 90 }), KP({ on: 4, wait: '@recipe' })) + part(text(1098, 268, 'down', {}), KP({ on: 4, wait: '@recipe' }));
    s += t.paper(760, 392, 424, 164, 'Message of the check', '#5C8A67', { on: 5, now: ['5@circle', '6@names'], wait: '@check' }) + part(k.mono(786, 494, 'cycle:') + k.mono(786, 530, t.ref('s1 -> s6 -> s5 -> s1')), KP({ on: 5, wait: '@found' }));
    s += t.note(760, 590, 'Real message. We built the plan for this test.', { on: 5, wait: '@circle' }) + part(label(396, 566, 'Change one of these arrows'), { on: 6, now: ['6@arrows'], wait: '@arrows' });
    return { s: s };
  };

  // step 10: the time of the recipe and the price of the plan
  S[10] = function () {
    var s = '', x0 = 420, bar = function (x, y, w, c, d) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="7" fill="' + c + '" stroke="' + d + '" stroke-width="1.3"/>'; };
    s += part('<path d="M96,362 H1184" stroke="#D3D8E3" stroke-width="1.6"/>', KP({ on: 0 })) + man(150, 290, 1.5, { on: 0, now: ['3@he'] }, { pose: 'carry', slip: 1 }) + part(label(150, 330, 'Victor'), { on: 0, now: ['3@he'] });
    s += part(text(x0 - 20, 190, 'The recipe', { a: 'end' }) + text(x0 - 20, 262, 'Until dinner', { a: 'end' }), KP({ on: 0 }));
    s += part(bar(x0, 160, 660, '#DDB8AC', BAD) + text(x0 + 18, 190, 'One night, about 12 hours', B), KP({ on: 2, wait: '@night' })) + part(bar(x0, 232, 165, '#A9B9D6', '#6E86AB') + text(x0 + 18, 262, '3 hours', B), KP({ on: 2, wait: '@three' }));
    s += part(label(0, 316, 'Add the times first', null, { left: x0 }), { on: 3, now: ['3@adds'], wait: '@adds' });
    s += k.brain(150, 460, .7, 'm10', { on: 0, now: ['5@model'] }, 'Model');
    s += part(text(x0 - 20, 440, 'The plan', { a: 'end' }), KP({ on: 4, wait: '@code' })) + part(text(x0 - 20, 512, 'The limit', { a: 'end' }), KP({ on: 4, wait: '@code' }));
    s += part(bar(x0, 410, 440, '#DDB8AC', BAD) + text(x0 + 18, 440, 'Find the bill: 4 cents', B), KP({ on: 5, wait: '@four' })) + part(bar(x0 + 440, 410, 220, '#EBD3CB', BAD) + text(x0 + 458, 440, 'Receipt: 2 cents', B), KP({ on: 5, wait: '@two#2' }));
    s += part(bar(x0, 482, 550, '#A9B9D6', '#6E86AB') + text(x0 + 18, 512, '5 cents', B), KP({ on: 6, wait: '@limit' })) + part('<path d="M' + (x0 + 550) + ',456 V538" stroke="#8E4636" stroke-width="2.4" stroke-dasharray="6 6"/>', KP({ on: 6, wait: '@limit' }));
    s += part(label(0, 584, 'Rejected: 6 cents, limit 5', null, { left: x0 }), { on: 6, now: ['6@rejects'], wait: '@rejects' }) + t.note(x0 + 330, 591, 'Example prices, top price for one call', { on: 4, wait: '@price' });
    return { s: s };
  };

  // step 11: all problems in one message
  S[11] = function () {
    var s = '', n1 = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], n2 = [1, 1, 1, 3, 1, 1, 1, 1, 4, 1], gx = 470, cells = function (y, l, b, w) { return l.map(function (n, i) { var x = gx + i * 50; return part('<rect x="' + x + '" y="' + y + '" width="42" height="42" rx="8" fill="' + (n > 1 ? '#F4E2DD' : '#E6EFE6') + '" stroke="' + (n > 1 ? BAD : GREEN) + '" stroke-width="1.5"/>' + text(x + 21, y + 29.4, n, { a: 'middle', s: t.bold }), KP({ on: b, wait: w + i * 70 })); }).join(''); };
    s += t.card(96, 130, 250, ['Bad plan', 'Three mistakes'], { on: 0, now: ['3@plan'] }, RED) + part(arrow('M358,177 H408', [420, 177], NAVY), { on: 2, cls: 'draw keep', wait: '@check' });
    s += t.card(434, 130, 270, ['The check', 'Writes a message'], { on: 2, now: ['2@message'], wait: '@check' }) + part(arrow('M716,177 H766', [778, 177], NAVY), { on: 2, cls: 'draw keep', wait: '@message' });
    s += k.brain(852, 168, .68, 'm11', { on: 1, now: ['1@corrects', '2@model#2'], wait: '@corrects' }) + part(arrow('M922,177 H944', [956, 177], GREEN), { on: 2, cls: 'draw keep', wait: '@writes' }) + t.card(968, 147, 216, ['New plan'], { on: 2, now: ['2@new'], wait: '@writes' }, GREEN);
    s += part('<path d="M96,276 H1184" stroke="#D3D8E3" stroke-width="1.6"/>' + text(gx, 322, 'New plans until the check is happy'.replace('is happy', 'says yes'), B), KP({ on: 3, wait: '@tested' }));
    s += part('<rect class="hl" x="96" y="340" width="876" height="62" rx="8"/>' + text(116, 379, 'All mistakes at once', B), KP({ on: 3, now: ['4@all'], wait: '@ten' })) + cells(350, n1, 4, L(4, '@one')) + part(text(996, 379, '1 each time', B), KP({ on: 4, wait: '@enough' }));
    s += part('<rect class="hl" x="96" y="410" width="876" height="62" rx="8"/>' + text(116, 449, 'Only the first mistake', B), KP({ on: 3, now: ['5@first'], wait: L(3, '@ten', 400) })) + cells(420, n2, 5, L(5, '@first', 400)) + part(text(996, 449, '3 and 4', B), KP({ on: 5, wait: '@three' }));
    s += t.note(gx, 500, 'Real runs of a small model on our computer', { on: 4, wait: '@runs' });
    s += man(140, 610, 1.2, { on: 6, now: ['6@victor'], wait: '@victor' }, { pose: 'carry', slip: 1 }) + part(label(0, 570, 'Victor reads to the last line', null, { left: 200 }), { on: 6, now: ['6@reads'], wait: '@reads' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m11', mv, [L(2, '@model#2')]); } } };
  };

  // step 12: a gap, or an invented name
  S[12] = function () {
    var s = '', w = 536, xb = 652, col = function (x, ti, code, o, now, bad, kind, w1) { return t.paper(x, 112, w, 208, ti, bad ? RED : '#5C8A67', Object.assign({ now: now }, o)) + t.codebox(x + 16, 190, w - 32, code, o, bad) + t.grid(x + 24, 260, t.rep(10, kind), 10, o.on, w1, 45, 38, bad ? '5@stopped' : 99); };
    s += col(96, 'Ten plans with a gap', 'account_id: ' + t.ref('$input.NEW_ACCOUNT_ID').replace('$input.', '$input.'), { on: 0 }, ['2@gap'], 0, 'ok', L(2, '@ten'));
    s += col(xb, 'Ten plans with an invented name', 'account_id: ' + t.ref('new_account'), { on: 3, wait: '@ten' }, ['3@invented'], 1, 'bad', L(3, '@hid'));
    s += t.card(96, 344, 1088, ['New rule: the number of an account always comes from a reference'], { on: 4, now: ['4@rule'], wait: '@rule' }, GREEN);
    s += [xb].map(function (x) { return t.grid(x + 24, 260, t.rep(10, 'ok'), 10, 5, L(5, '@stopped', 500), 45, 38); }).join('') + part(label(0, 446, 'All twenty stopped, no step ran', null, { left: 96 }), { on: 5, now: ['5@all'], wait: '@all' }) + t.note(200, 606, 'Real runs of a small model', { on: 2, wait: '@plans' });
    s += man(136, 606, 1.12, { on: 0, now: ['1@victor', '6@victor'] }, { pose: 'phone' }) + part(k.msg(200, 500, ['What is the number', 'of your new account?']).s, KP({ on: 6, wait: '@asks' })) + part(arrow('M480,538 H540', [552, 538], NAVY), { on: 6, cls: 'draw keep', wait: '@number' });
    s += [1, 2, 3, 4, 5, 6].map(function (i) { var x = 570 + (i - 1) * 102, w0 = L(6, '@runs') + i * 220; return part('<rect class="sheet" x="' + x + '" y="502" width="88" height="72" rx="10"/>' + text(x + 24, 546, i, { a: 'middle', s: t.bold }), KP({ on: 6, wait: '@plan' })) + part(k.tick(x + 58, 538), KP({ on: 6, wait: w0 })); }).join('') + t.note(570, 606, 'Real run with test tools', { on: 6, wait: '@end' });
    return { s: s };
  };

  // step 13: a source is not a proof
  S[13] = function () {
    var s = '', y = 144;
    s += t.card(96, 112, 450, ['Step 5: pay the bill', '', ''], { on: 0 }) + t.codebox(116, 166, 412, 'account_id: ' + t.ref('$input.user_id'), { on: 1, now: ['3@number'], wait: '@value' });
    s += part(arrow('M560,176 H604', [616, 176], NAVY), { on: 1, cls: 'draw keep', wait: '@source' }) + t.card(630, 129, 246, ['User number', 'u-100'], { on: 1, now: ['2@user'], wait: '@source' });
    s += part(k.tick(918, 160) + text(944, 168, 'It has a source'), KP({ on: 1, wait: '@source' })) + part(k.cross(916, 204) + text(944, 212, 'It is not an account'), KP({ on: 1, wait: '@right' }));
    s += t.grid(96, 268, t.rep(15, 'bad', 5, 'off'), 20, 3, L(3, '@fifteen'), 40, 36) + part(label(0, 344, '15 of 20 plans with the wrong number', null, { left: 96 }), { on: 3, now: ['3@fifteen'], wait: '@account' }) + part(label(0, 344, 'The check found no problem', null, { left: 570 }), { on: 4, now: ['4@no'], wait: '@no' }) + t.note(96, 394, 'Real runs of a small model on our computer', { on: 3, wait: '@plans' });
    s += part('<path d="M96,424 H1184" stroke="#D3D8E3" stroke-width="1.6"/>', KP({ on: 0 })) + man(150, 602, 1.3, { on: 0, now: ['5@victor'] }, { pose: 'carry', slip: 1 });
    s += t.card(224, 466, 330, ['Fish for six', ''], { on: 0, now: ['5@kilo'] }, RED) + part(text(246, 538, 'Add one kilo of salt'), KP({ on: 5, wait: '@kilo' })) + part(k.cross(520, 517), KP({ on: 5, wait: '@mistake' })) + part(label(0, 598, 'Victor knows food', null, { left: 224 }), { on: 5, now: ['5@knows'], wait: '@knows' });
    s += t.paper(700, 452, 484, 168, 'Pay City Power $62.40 from u-100?', NAVY, { on: 6, now: ['6@ask'], wait: '@ask' }) + part(['No', 'Yes'].map(function (q, i) { return '<rect class="btn" x="' + (728 + i * 222) + '" y="538" width="206" height="52" rx="9"/>' + text(831 + i * 222, 572, q, { a: 'middle' }); }).join(''), KP({ on: 6, wait: '@user' }));
    return { s: s };
  };

  // step 14: the friend who does not answer
  S[14] = function () {
    var s = t.room({ on: 0 }, 5) + t.victor({ on: 0, now: ['1@victor', '2@he', '5@victor'] }, { pose: 'phone' }) + t.table('whole', { on: 0 }), p = t.at(t.A, 30, -46, 32), x = function (h) { return 744 + (h - 5) * 200; }, y = 408;
    s += part(k.halo(784, 268, 42, 20) + draw('Figure', 784, 268, 1.45, Object.assign({}, t.FRIEND, { flip: 1 })) + label(784, 312, 'Friend'), { on: 1, now: ['1@friend', '2@nobody'], wait: '@friend' }) + part(draw('IceTub', 0, 0, 1).replace(/^.*$/, '') + label(0, 200, 'Brings the dessert', null, { left: 870 }), { on: 1, now: ['1@dessert'], wait: '@dessert' });
    s += part('<path d="M' + (x(5) - 20) + ',' + y + ' H' + (x(7) + 30) + '" stroke="#8793AC" stroke-width="2.6" stroke-linecap="round"/>' + [5, 6, 7].map(function (h) { return '<circle cx="' + x(h) + '" cy="' + y + '" r="8" fill="#fff" stroke="#5D6A84" stroke-width="2.4"/>' + text(x(h), y + 40, h + ' o\u2019clock', { a: 'middle' }); }).join(''), KP({ on: 1, wait: '@guests' }));
    s += part(label(0, 256, 'No answer', null, { left: 870 }), { on: 2, now: ['2@answers'], wait: '@answers' }) + part(k.cross(x(5), y), KP({ on: 2, wait: '@nobody' }));
    s += part('<path d="M' + (x(5) + 24) + ',' + y + ' H' + (x(6) - 16) + '" stroke="' + NAVY + '" stroke-width="7" stroke-linecap="round"/>', KP({ on: 5, wait: '@waits' })) + part(label(x(6), y - 48, 'Limit'), { on: 5, now: ['5@limit'], wait: '@limit' });
    s += part(label(x(6), y - 48, 'How long?'), { on: 3, off: '5@sets', now: ['3@long'], wait: '@long' });
    s += part(label(1118, y + 86, 'Dinner'), { on: 4, now: ['4@guests'], wait: '@guests' });
    s += part(draw('IceTub', p[0], p[1], 1.25), KP({ on: 5, wait: '@ice' })) + part('<rect x="' + X + '" y="522" width="310" height="102" rx="14" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/>' + draw('IceTub', X + 56, 604, 2.2) + text(X + 112, 566, 'Ice cream', B) + text(X + 112, 598, 'from the shop'), KP({ on: 5, wait: '@ice' }));
    s += part(label(338, 610, 'Dinner is safe'), { on: 6, now: ['6@dinner'], wait: '@dinner' });
    return { s: s };
  };

  // step 15: two orders of the same plan
  S[15] = function () {
    var s = '', x = function (i) { return 92 + i * 184; }, ya = 152, yb = 420, KD = { 1: 'read', 2: 'read', 3: 'change', 4: 'read', 5: 'change', 6: 'change' }, O1 = [1, 2, 3, 4, 5, 6], O2 = [1, 2, 4, 3, 5, 6];
    s += part(text(96, 132, 'The order of the model', B), KP({ on: 0 }));
    s += O1.map(function (i, j) { return t.tile(i, x(j), ya, { on: 0, now: i === 4 ? ['1@step', '3@four'] : i === 3 ? ['4@three'] : [] }); }).join('');
    s += O1.map(function (i, j) { return part('<rect x="' + (x(j) + 60) + '" y="' + (ya + 16) + '" width="88" height="7" rx="3.5" fill="' + (KD[i] === 'read' ? '#8DA3C4' : RED) + '"/>', KP({ on: 5, wait: KD[i] === 'read' ? '@read' : '@change' })); }).join('');
    s += part(label(0, 122, 'Time limit: half a second', null, { right: 1184 }), { on: 2, now: ['2@limit'], wait: '@limit' });
    s += [0, 1, 2].map(function (j) { return t.mark('ok', x(j) + 82, ya + 134, { on: 3, wait: L(3, '@bank') + j * 200 }); }).join('') + t.mark('wait', x(3) + 82, ya + 134, { on: 1, wait: '@waits' }) + part(label(0, ya + 134, 'Stopped at step 4', null, { left: x(3) + 112 }), { on: 3, now: ['3@stopped'], wait: '@stopped' });
    s += part(label(0, ya + 184, 'Old payment: gone', null, { right: x(2) + 164 }), { on: 4, now: ['4@cancelled'], wait: '@cancelled' });
    s += part(O1.map(function (i, j) { return '<rect x="' + x(j) + '" y="' + yb + '" width="168" height="108" rx="10" fill="#F6F6F4" stroke="#D3D8E3" stroke-width="1.3" stroke-dasharray="5 5"/>'; }).join('') + text(96, yb - 20, 'A better order', B), KP({ on: 0 })) + part('<rect x="800" y="' + (yb - 31) + '" width="40" height="8" rx="4" fill="#8DA3C4"/>' + text(850, yb - 20, 'only reads') + '<rect x="1000" y="' + (yb - 31) + '" width="40" height="8" rx="4" fill="' + RED + '"/>' + text(1050, yb - 20, 'changes'), KP({ on: 5, wait: '@read' }));
    s += O2.map(function (i, j) { return t.tile(i, x(j), yb, { on: 5, now: i === 3 ? ['6@payment'] : [], wait: L(5, KD[i] === 'read' ? '@read' : '@change') + j * 130 }, KD[i]); }).join('');
    s += [0, 1].map(function (j) { return t.mark('ok', x(j) + 82, yb + 134, { on: 6, wait: L(6, '@bank') + j * 200 }); }).join('') + t.mark('wait', x(2) + 82, yb + 134, { on: 6, wait: '@answer' }) + part(label(0, yb + 134, 'Old payment: still there', null, { left: x(3) }), { on: 6, now: ['6@still'], wait: '@still' });
    s += t.note(96, yb + 184, 'Real runs with test tools', { on: 3, wait: '@run' });
    return { s: s };
  };

  // step 16: a saved plan
  S[16] = function () {
    var s = '', i, pg = function (x, y, z, c) { return k.page(x, y, z, c); };
    s += k.brain(166, 184, .74, 'm16', { on: 0, now: ['2@model'] });
    s += part(text(296, 140, '20 runs, 12 different plans', B), KP({ on: 2, wait: '@twelve' }));
    for (i = 0; i < 12; i++) s += part(pg(318 + (i % 6) * 54, 192 + Math.floor(i / 6) * 70, .95), KP({ on: 2, wait: L(2, '@twelve') + i * 60 }));
    s += t.card(700, 112, 484, ['Saved plan: pay_city_power.json', 'The same six steps each time'], { on: 1, now: ['1@save', '3@saved'], wait: '@text' }, GREEN) + part(k.tick(722, 238) + text(750, 246, 'No new call to the model'), KP({ on: 3, wait: '@no' }));
    s += part('<path d="M96,306 H1184" stroke="#D3D8E3" stroke-width="1.6"/>', KP({ on: 4, wait: 0 }));
    s += part(text(96, 356, 'New plan') + '<rect x="250" y="328" width="440" height="40" rx="7" fill="#DDB8AC" stroke="' + BAD + '" stroke-width="1.3"/>' + text(706, 356, '5.5 seconds', B), KP({ on: 4, now: [], wait: '@five' })) + part(text(96, 414, 'Saved plan') + '<rect x="250" y="386" width="3" height="40" rx="1.5" fill="' + GREEN + '"/>' + text(270, 414, 'less than 1 millisecond', B), KP({ on: 4, wait: '@less' })) + t.note(860, 356, 'Median of 20 real runs', { on: 4, wait: '@five' });
    s += part(label(0, 470, 'Check it again before each run', null, { left: 96 }), { on: 5, now: ['5@check'], wait: '@check' });
    s += t.paper(560, 452, 624, 160, 'Message of the check', RED, { on: 6, now: ['6@rejected'], wait: '@check' }) + part(k.mono(586, 554, 'unknown worker:') + k.mono(586, 590, t.ref('step s6 calls send_receipt')), KP({ on: 6, wait: '@rejected' })) + part(label(0, 522, 'Tool for the receipt: removed', null, { left: 96 }), { on: 6, now: ['6@tool'], wait: '@removed' });
    s += man(120, 646, .92, { on: 7, now: ['7@victor'], wait: '@victor' }, { pose: 'carry', slip: 1 }) + part(label(0, 606, 'Looks into his fridge first', null, { left: 168 }), { on: 7, now: ['7@fridge'], wait: '@looks' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m16', mv, [L(2, '@model')]); } } };
  };

  // step 17: the good plan, and one thing to do
  S[17] = function () {
    var s = '', x = function (i) { return 92 + i * 184; }, O2 = [1, 2, 4, 3, 5, 6], ya = 256, R = [['Each value has a source', '@source', 2], ['No circle', '@circle', 2], ['Under the limit', '@limit', 2]], xx = 96;
    s += part(text(96, 146, 'The plan is checked before step one', B), KP({ on: 0 }));
    s += R.map(function (r) { var w = k.tw(r[0]) + 70, q = part('<rect class="hl" x="' + (xx - 4) + '" y="166" width="' + (w + 8) + '" height="50" rx="10"/><rect class="sheet" x="' + xx + '" y="170" width="' + w + '" height="42" rx="8"/>' + k.tick(xx + 24, 191) + text(xx + 48, 199, r[0]), KP({ on: r[2], now: [r[2] + r[1]], wait: r[1] })); xx += w + 16; return q; }).join('');
    s += (function () { var w = k.tw('A time limit') + 70; return part('<rect class="hl" x="' + (xx - 4) + '" y="166" width="' + (w + 8) + '" height="50" rx="10"/><rect class="sheet" x="' + xx + '" y="170" width="' + w + '" height="42" rx="8"/>' + k.tick(xx + 24, 191) + text(xx + 48, 199, 'A time limit'), KP({ on: 3, now: ['3@time'], wait: '@time' })); })();
    s += O2.map(function (i, j) { return t.tile(i, x(j), ya, { on: 0, now: i === 1 || i === 2 || i === 4 ? ['3@read'] : [] }, i === 1 || i === 2 || i === 4 ? 'read' : 'change'); }).join('');
    s += part(label(0, 410, 'Old payment: still there', null, { left: 96 }), { on: 4, now: ['4@old'], wait: '@old' });
    s += man(1130, 580, 1.34, { on: 0, now: ['1@victor'] }, { pose: 'phone' }) + part(label(1130, 618, 'Victor'), { on: 0, now: ['1@victor'] }) + t.paper(96, 452, 610, 168, 'A plan of your own', NAVY, { on: 5, now: [], wait: '@plan' }) + [0, 1, 2, 3, 4, 5].map(function (i) { var X0 = 122 + i * 94; return part('<rect class="card" x="' + X0 + '" y="540" width="80" height="54" rx="9"/>' + text(X0 + 40, 575, i + 1, { a: 'middle' }), { on: 5, cls: 'keep', now: i === 2 ? ['5@first'] : i > 2 ? ['6@step'] : [], wait: '@own' }); }).join('');
    s += part(label(0, 484, 'No way back', null, { left: 400 }), { on: 5, now: ['5@back'], wait: '@back' }) + part(arrow('M381,484 V516', [350, 530], BAD, { a: 90 }).replace(/M381,484/, 'M388,484 H362 Q350,484 350,496'), KP({ on: 5, wait: '@back' }));
    s += t.card(734, 486, 316, ['Where does each value', 'come from?'], { on: 6, now: ['6@value'], wait: '@where' }, GREEN);
    return { s: s };
  };
})();
