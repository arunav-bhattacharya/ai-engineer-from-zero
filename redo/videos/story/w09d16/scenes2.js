/* Steps 9 to 16: the real run, a library, how much it saves, an old stamp, a pass, two changes, the limit, and what to do. */
(function () {
  var S = KIT.S, k = KIT, t = k.p6, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED;
  var L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var bar = function (x, y, w, c, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h || 26) + '" rx="4" fill="' + c + '"/>'; };

  // step 9: the keys of a real run, and the tokens
  S[9] = function () {
    var x = 85, w = 700, y = function (i) { return 248 + i * 48; }, K = [['Plan', 'af687076cc87'], ['Source: yes', '2b0631c855a3', 'd3d8cc7712b9', 3, '@runs'], ['Source: no', 'ab508d55a446'], ['Fees', '414593c1398a'], ['Memo', '5a214dfe256d', 'c6aa9bba1129', 4, '@memo'], ['Check', 'bf22785224a6', '0bdd91a4044c', 4, '@check']], s = '';
    s += t.paper(x, 118, w, 404, 'The key of each step', '#4F7FB5', { on: 1, now: ['1@run'], wait: 200 });
    s += part(text(268, 206, 'First run') + text(520, 206, 'After the repair'), KP({ on: 1, wait: '@run' }));
    K.forEach(function (r, i) {
      s += part(k.hi(x + 12, y(i) - 8, w - 24) + k.mono(268, y(i), r[1]), { cls: 'code', on: 1, now: r[2] ? [r[3] + (r[4] === '@runs' ? '@key' : r[4])] : ['5@three'], wait: L(1, '@model') + i * 110 }) + part(text(x + 24, y(i), r[0], B), KP({ on: 1, wait: L(1, '@model') + i * 110 }));
      if (r[2]) s += part(k.mono(520, y(i), r[2]), { cls: 'keep', on: r[3], wait: r[4] === '@runs' ? '@key' : r[4] }) + part(t.badge(752, y(i) - 8, 'run'), KP({ on: r[3], wait: r[4] === '@runs' ? '@runs' : L(r[3], r[4]) + 300 }));
      else s += part(text(520, y(i), 'the same key'), KP({ on: 5, wait: L(5, '@same') + i * 120 })) + part(t.badge(752, y(i) - 8, 'ok'), KP({ on: 5, wait: L(5, '@not') + i * 120 }));
    });
    s += part(label(0, 566, 'New instruction: from this year only', null, { left: x }), { on: 2, now: ['2@instruction'], wait: '@instruction' }) + t.note(x, 626, 'Real run of the lab with qwen3.5:4b. The lab sets the fault.', { on: 1, wait: '@computer' });
    s += part(text(840, 158, 'Repair', B) + t.dots(840, 176, 3, 6) + text(1046, 197, '3 calls'), KP({ on: 6, wait: '@three' })) + part(bar(840, 218, Math.round(610 / 1057 * 330), '#8DA3C4', 34) + text(840, 284, '610 tokens'), KP({ on: 6, wait: '@tokens' }));
    s += part(text(840, 366, 'Full new run', B) + t.dots(840, 384, 6, 6) + text(1046, 405, '6 calls'), KP({ on: 7, wait: '@six' })) + part(bar(840, 426, 330, '#C9A79C', 34) + text(840, 492, '1,057 tokens'), KP({ on: 7, wait: '@tokens' }));
    return { s: s };
  };

  // step 10: a library that goes back to a saved point
  S[10] = function () {
    var g = { y: 236, d: 84, w: 176, h: 54 }, s = t.graph({ on: 0 }, g), five = ['yes', 'no', 'fee', 'memo', 'check'], cy = 430, cx = [85, 455, 825], w = 355;
    var card = function (i, a, b, n, o1, o2) { return part('<rect class="hl" x="' + (cx[i] - 6) + '" y="' + (cy - 6) + '" width="' + (w + 12) + '" height="152" rx="13"/><rect class="sheet" x="' + cx[i] + '" y="' + cy + '" width="' + w + '" height="140" rx="10"/>' + text(cx[i] + 22, cy + 38, a, B), KP(o1)) + part(t.dots(cx[i] + 22, cy + 64, n, 6) + text(cx[i] + 22, cy + 122, b), KP(o2)); };
    s += part(label(0, 132, 'LangGraph', null, { left: 85 }), { on: 1, now: ['1@langgraph'], wait: '@langgraph' });
    s += part('<circle cx="292" cy="236" r="11" fill="#fff" stroke="' + NAVY + '" stroke-width="2.6"/><circle cx="292" cy="236" r="4.5" fill="' + NAVY + '"/>' + label(0, 330, 'Saved point', [292, 248], { left: 130, from: [262, 310] }), { on: 2, now: ['2@point', '3@point'], cls: 'keep', wait: '@saves' });
    s += five.map(function (n, i) { return t.mark(n, 'run', { on: 3, off: n === 'no' || n === 'fee' ? '6@three' : 99, wait: L(3, '@five') + i * 130 }, g); }).join('') + ['no', 'fee'].map(function (n) { return t.mark(n, 'ok', { on: 6, wait: L(6, '@three') + 450 }, g); }).join('');
    s += card(0, 'No cache', '5 steps run again', 5, { on: 3, now: ['3@five'], wait: '@went' }, { on: 3, wait: '@five' });
    s += part(label(0, 330, 'Two good steps run again too', null, { left: 664 }), { on: 4, now: ['4@good'], off: 5, wait: '@also' });
    s += card(1, 'Key from the full state', '5 steps run again', 5, { on: 5, now: ['5@cache'], wait: '@cache' }, { on: 5, wait: '@full' });
    s += card(2, 'Key from what a step reads', '3 steps run again', 3, { on: 6, now: ['6@key'], wait: '@key' }, { on: 6, wait: '@three' });
    s += t.note(85, 626, 'Our test with LangGraph 1.3.3: the steps count their runs, without a model', { on: 3, wait: '@five' });
    return { s: s };
  };

  // step 11: the place of the fault decides
  S[11] = function () {
    var s = '', M = 640, bx = 440, W = function (v) { return Math.max(6, Math.round(v / 11655 * 528)); };
    var group = function (y, title, st, a, b, on, ta, tb, tw) {
      return part(t.mini(110, y + 72, 1.35, st), KP({ on: on, wait: 100 })) + part(text(bx, y + 20, title, B), KP({ on: on, wait: 100 }))
        + part(text(bx, y + 62, 'Repair') + bar(bx + 112, y + 42, W(a), '#8DA3C4') + text(bx + 124 + W(a), y + 62, ta, B), KP({ on: on, wait: tw })) + part(text(bx, y + 104, 'Full text') + bar(bx + 112, y + 84, W(b), '#C9A79C') + text(bx + 124 + W(b), y + 104, tb, B), KP({ on: on, wait: L(on, tw) + 450 }));
    };
    s += part(label(0, 134, 'Tokens that the model reads', null, { left: 85 }), { on: 2, now: ['2@compared'], wait: '@study' }) + t.note(1180, 141, 'A small study: 2 tasks, 3 runs for each case', { on: 2, wait: '@study' }, 'end');
    s += group(176, 'A side branch that the final text does not use', { fee: 'bad', cut: 1 }, 382, 11655, 3, '382', '11,655', '@repair');
    s += part(label(0, 218, '30 times fewer', null, { right: 1180 }), { on: 3, now: ['3@thirty'], wait: '@thirty' });
    s += group(330, 'A change in the middle', { no: 'bad', memo: 'bad', check: 'bad' }, 8461, 11404, 4, '8,461', '11,404', '@needed');
    s += part(label(0, 338, 'A quarter fewer', null, { right: 1180 }), { on: 4, now: ['4@quarter'], wait: '@quarter' });
    s += part(t.mini(110, 556, 1.35, { plan: 'bad', yes: 'bad', no: 'bad', fee: 'bad', memo: 'bad', check: 'bad' }), KP({ on: 5, wait: '@plan' })) + part(text(bx, 524, 'The plan is wrong', B), KP({ on: 5, wait: '@plan' })) + part(t.dots(bx, 546, 6, 6) + text(bx + 206, 567, 'all six steps run again'), KP({ on: 5, wait: '@six' })) + part(label(0, 560, 'No saving', null, { right: 1180 }), { on: 5, now: ['5@save'], wait: '@save' });
    return { s: s };
  };

  // step 12: the stamp of the city is for one version
  S[12] = function () {
    var g = { x: 296, y: 372, f: 1.06 }, z = 1.62, xa = 580, xb = 895, y = 176, s = part(draw('CityOffice', g.x, g.y, g.f), KP({ on: 0 }));
    s += t.fig('CityCounter', g, 22, -10, { on: 0, now: ['1@clerk', '2@clerk'] }, { who: {} }) + part(label(0, 590, 'Clerk', at(g, 22, -10, 4), { left: 270 }), { on: 0, now: ['1@clerk'] });
    s += t.big(xa, y, z, { p: 'set', c: 1 }, { on: 1, now: ['1@set', '2@version'], wait: '@set' }) + t.ver(xa, y, z, 'Version 2', { on: 1, wait: '@set' }) + part(text(xa + 80 * z, 136, 'The set that the clerk read', { a: 'middle' }), KP({ on: 1, wait: '@set' }));
    s += t.stamp(xa + 48 * z, y + 98 * z, 1, { on: 1, now: [], wait: L(1, '@stamp') + 250 }) + part(label(xa + 80 * z, 424, 'Stamp: version 2'), { on: 2, now: ['2@two', '5@this'], wait: '@names' });
    s += t.big(xb, y, z, { p: 'set', c: 1, wide: 1 }, { on: 3, now: ['3@makes', '4@version'], wait: '@architect' }) + t.ver(xb, y, z, 'Version 3', { on: 3, wait: '@three' }) + part(text(xb + 80 * z, 136, 'The new set', { a: 'middle' }), KP({ on: 3, wait: '@architect' }));
    s += part('<circle cx="' + (xb + 58 * z) + '" cy="' + (y + 92 * z) + '" r="40" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP({ on: 3, off: 5, wait: '@makes' })) + part(label(xb + 80 * z, 424, 'Set: version 3'), { on: 4, now: ['4@three'], wait: '@three' });
    s += part(label(868, 486, 'Not the same version'), { on: 5, now: ['5@nobody'], wait: '@no' });
    s += part(k.halo(770, 620, 30, 13) + draw('Builder', 770, 620, 1.15, {}), KP({ on: 6, now: ['6@builder'], wait: '@builder' })) + part(label(0, 584, 'Builder: does not start', null, { left: 830 }), { on: 6, now: ['6@start'], wait: '@start' });
    return { s: s };
  };

  // step 13: a pass with hashes
  S[13] = function () {
    var s = '', i, m = '';
    s += t.paper(85, 118, 330, 296, 'Memo', '#3A4F7E', { on: 1, now: ['1@memo'], wait: 200 });
    for (i = 0; i < 3; i++) m += 'M111,' + (208 + i * 34) + ' H' + [385, 360, 290][i] + ' ';
    s += part('<path d="' + m + '" stroke="#C3CDDC" stroke-width="7" stroke-linecap="round"/>', KP({ on: 1, wait: 200 })) + part('<rect class="hl" x="97" y="306" width="306" height="44" rx="8"/>' + text(109, 337, 'TODO: add the fee.', { s: 'fill:' + RED + ';font-weight:650' }), KP({ on: 1, now: ['1@line'], wait: '@adds' })) + part(label(250, 382, 'One more line'), { on: 1, now: ['1@line'], wait: '@line' });
    s += t.paper(445, 118, 320, 296, 'Simple note', '#C07F6E', { on: 2, now: ['2@note'], wait: '@simple' }) + t.row(445, 214, 320, 'Check', 'passed', { on: 2, now: ['2@passed'], wait: '@passed' }) + part(k.cross(478, 338) + text(504, 346, 'Sent, nobody checked'), KP({ on: 2, wait: '@sends' }));
    s += t.paper(795, 118, 385, 296, 'Pass with hashes', '#5B8260', { on: 3, now: ['3@pass'], wait: '@pass' });
    s += part(text(819, 214, 'Memo') + k.mono(990, 214, '939981dd04ce'), KP({ on: 3, wait: '@memo' })) + t.row(795, 262, 385, 'Sources', '3 hashes', { on: 3, now: ['3@source'], wait: '@source' }) + t.row(795, 310, 385, 'Check', 'verify-v1', { on: 3, now: ['3@version'], wait: '@version' });
    s += part(text(819, 374, 'Memo now', { s: 'fill:' + RED }) + k.mono(990, 374, '4515bd0b304f'), KP({ on: 4, wait: '@again' })) + part('<rect x="978" y="186" width="188" height="42" rx="8" fill="none" stroke="' + RED + '" stroke-width="2.4"/><rect x="978" y="346" width="188" height="42" rx="8" fill="none" stroke="' + RED + '" stroke-width="2.4"/>', KP({ on: 4, wait: '@compares' }));
    s += t.code(85, 440, 1095, 'Real output of the lab', [['edit the memo   naive: shipped', 5, ['5@simple'], '@simple'], ['bound: STALE: the memo changed after the check', 5, ['5@hashes'], '@hashes']], { on: 5, wait: '@run' }).replace('k-none', '');
    return { s: s };
  };

  // step 14: two changes to one set
  S[14] = function () {
    var s = '', W = 290, y = 214, xs = [85, 488, 890];
    var doc = function (i, title, rows, o, c) { return t.card(xs[i], y, W, [title].concat(rows), o, c); }, SET = '#3A4F7E', AC = '#5C83AE', BC = '#B57666';
    var who = function (role, x, o, f) { return part(k.halo(x, 194, 24, 10) + draw('PlanPerson', x, 194, .98, Object.assign({ role: role }, f)), KP(o)); };
    s += who('water', 230, { on: 1, now: ['1@people'], wait: '@two' }) + who('wires', 1035, { on: 1, now: ['1@people'], wait: '@two' }, { flip: 1 });
    // the set in the middle: at first, after the first copy, after the second copy, after the merge
    s += doc(1, 'The full set', ['Door: 80 cm', 'Window: 60 cm'], { on: 1, off: '2@puts', wait: '@set' }, SET);
    s += doc(1, 'The full set', ['Door: 90 cm', 'Window: 60 cm'], { on: 2, off: '3@second', wait: L(2, '@puts') + 450 }, SET);
    s += doc(1, 'The full set', ['Door: 80 cm', 'Window: 90 cm'], { on: 3, off: '4@architect', wait: L(3, '@second') + 450 }, SET);
    s += doc(1, 'The full set', ['Door: 90 cm', 'Window: 90 cm'], { on: 4, now: ['4@changes'], wait: L(4, '@architect') + 450 }, SET);
    s += doc(0, 'Full copy', ['Door: 90 cm', 'Window: 60 cm'], { on: 2, off: '4@draft', now: ['2@takes'], wait: '@takes' }, AC) + doc(2, 'Full copy', ['Door: 80 cm', 'Window: 90 cm'], { on: 2, off: '4@draft', now: ['3@second'], wait: '@copy' }, BC);
    s += doc(0, 'Draft', ['Door: 90 cm'], { on: 4, now: ['4@draft'], wait: L(4, '@draft') + 450 }, AC) + doc(2, 'Draft', ['Window: 90 cm'], { on: 4, now: ['4@draft'], wait: L(4, '@draft') + 450 }, BC);
    s += part(arrow('M390,262 H462', [476, 262], NAVY), { on: 2, cls: 'draw keep', wait: '@puts' }) + part(arrow('M876,262 H804', [790, 262], NAVY, { a: 180 }), { on: 3, cls: 'draw keep', wait: '@second' });
    s += part(label(633, 386, 'Door change: lost'), { on: 3, off: '4@architect', now: ['3@lost'], wait: '@lost' }) + part(k.halo(633, 194, 24, 10) + draw('PlanPerson', 633, 194, .98, { role: 'architect' }), KP({ on: 4, now: ['4@architect'], wait: '@architect' })) + part(label(633, 386, 'Both changes'), { on: 4, now: ['4@both'], wait: L(4, '@both') + 300 });
    s += t.note(1180, 392, 'Example sizes', { on: 1, wait: '@set' }, 'end');
    s += part(label(0, 442, 'In the app: one merge step', null, { left: 85 }), { on: 5, now: ['5@merge'], wait: '@merge' });
    s += t.code(85, 478, 1095, 'Real output of the lab', [['C  shared write: 1 of 2 edits lost. Drafts and merge: 0 lost, 0 conflicts', 6, ['6@lost'], '@run']], { on: 6 });
    return { s: s };
  };

  // step 15: what is different in the app
  S[15] = function () {
    var z = 1.42, s = '';
    s += t.big(85, 150, z, { p: 'water', c: 1 }, { on: 1, now: ['2@person'], wait: 0 }) + t.ver(85, 150, z, '?', { on: 2, wait: '@forget' }) + part(label(216, 366, 'A person can forget it'), { on: 2, now: ['2@forget'], wait: '@forget' });
    s += t.card(400, 150, 330, ['Instruction', 'Give one source ...'], { on: 1, wait: 200 }, '#4F7FB5') + part(arrow('M565,254 V292', [565, 306], NAVY, { a: 90 }), { on: 2, cls: 'draw keep', wait: '@hash' }) + part(k.hi(455, 336, 220) + k.mono(471, 344, '2b0631c855a3'), { cls: 'code', on: 2, now: ['2@text'], wait: '@comes' });
    s += t.card(800, 150, 170, ['Fees', 'one step'], { on: 3, now: ['3@step'], wait: '@step' }, '#84749B') + t.card(1040, 150, 140, ['Memo', 'next step'], { on: 3, wait: '@step' }, '#3A4F7E') + part(arrow('M978,197 H1016', [1030, 197], NAVY), { on: 3, cls: 'draw keep', wait: '@step' });
    s += t.card(800, 330, 170, ['File', 'prices.csv'], { on: 3, now: ['3@file'], wait: '@file' }, '#8793AC') + part(label(0, 288, 'No arrow', null, { left: 900 }), { on: 3, off: '5@arrow', now: ['3@arrow'], wait: '@arrow' });
    s += part(label(0, 470, 'The file changes', null, { left: 800 }), { on: 4, now: ['4@key'], off: 5, wait: 0 }) + part(label(0, 524, 'The key stays, the old result stays', null, { left: 800 }), { on: 4, now: ['4@result'], off: 5, wait: '@result' });
    s += part(arrow('M885,322 V270', [885, 256], GREEN, { a: -90 }), { on: 5, cls: 'draw keep', wait: L(5, '@arrow') + 200 }) + part(label(0, 470, 'Show it as an arrow', null, { left: 800 }), { on: 5, now: ['5@arrow'], wait: '@arrow' });
    return { s: s };
  };

  // step 16: four things to do
  S[16] = function () {
    var s = '', y = function (i) { return 118 + i * 126; }, row = function (i, title, sub, pic, w1, w2) { return part('<rect class="hl" x="79" y="' + (y(i) - 6) + '" width="1107" height="116" rx="14"/><rect class="sheet" x="85" y="' + y(i) + '" width="1095" height="104" rx="12"/>' + pic + text(420, y(i) + 46, title, B) + text(420, y(i) + 80, sub), KP({ on: i + 1, now: [(i + 1) + w1], wait: i ? 0 : 200 })); };
    s += row(0, 'Draw the steps of one agent', 'an arrow for each result that a step reads', t.mini(140, y(0) + 52, 1.2, {}), '@draw');
    s += row(1, 'Mark one step as wrong', 'follow the arrows, and count what you can keep', t.mini(140, y(1) + 52, 1.2, { plan: 'ok', no: 'ok', fee: 'ok', yes: 'bad', memo: 'bad', check: 'bad' }), '@mark');
    s += row(2, 'Give each step a key', 'from all that it reads', '<rect x="116" y="' + (y(2) + 30) + '" width="200" height="44" rx="8" fill="#EEF2F8" stroke="#B4BFD0" stroke-width="1.4"/>' + k.mono(133, y(2) + 60, '2b0631c855a3'), '@key');
    s += row(3, 'Keep the hashes with each pass', 'an old pass never counts for a new text', draw('CityStamp', 156, y(3) + 52, 1.1, {}) + '<rect x="204" y="' + (y(3) + 30) + '" width="184" height="44" rx="8" fill="#EEF2F8" stroke="#B4BFD0" stroke-width="1.4"/>' + k.mono(213, y(3) + 60, '939981dd04ce'), '@hashes');
    return { s: s };
  };
})();
