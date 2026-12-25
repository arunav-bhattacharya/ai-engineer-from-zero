/* Steps 1 to 8: the question, the graph of six steps, the plans of a house, and the key of a step. */
(function () {
  var S = KIT.S, k = KIT, t = k.p6, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, A = t.A, RED = t.RED;
  var L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, G = t.G;

  // step 1: the question, and a memo that is still empty
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Sam', app: 'Bill app', x: 236, y: 118, w: 372, h: 470, nx: 146, ny: 460 }), i, m = '';
    s += C.who({ on: 1, now: ['1@sam'] }) + C.win({ on: 1, wait: '@app' }) + C.q(184, ['Do I pay a late fee', 'when I pay one day', 'late?'], { on: 1, wait: '@late' });
    s += part(label(424, 400, 'Helper', null, { icon: 'model' }), { on: 2, now: ['2@helper'], wait: '@helper' });
    s += part(text(690, 152, 'Six steps', B), KP({ on: 3, wait: '@six' }));
    for (i = 0; i < 6; i++) s += part('<rect class="hl" x="' + (684 + i * 82) + '" y="168" width="72" height="72" rx="13"/><rect class="sheet" x="' + (690 + i * 82) + '" y="174" width="60" height="60" rx="10"/>' + k.icon('model', 720 + i * 82, 204, 1.2), KP({ on: 3, now: ['3@call'], wait: L(3, '@six') + i * 140 }));
    s += t.note(1176, 152, 'each one is a call to a model', { on: 3, wait: '@call' }, 'end');
    s += part(arrow('M930,250 V300', [930, 312], NAVY, { a: 90 }), { on: 4, cls: 'draw keep', wait: '@result' }) + t.paper(690, 326, 480, 262, 'Memo', '#3A4F7E', { on: 4, now: ['4@memo'], wait: '@memo' });
    for (i = 0; i < 2; i++) m += 'M716,' + (418 + i * 30) + ' H' + (i ? 1010 : 1140) + ' ';
    s += part('<path d="' + m + '" stroke="#C3CDDC" stroke-width="7" stroke-linecap="round"/>', KP({ on: 4, wait: '@short' })) + t.row(690, 508, 480, 'Answer', 'yes or no', { on: 4, now: ['4@answer'], wait: '@answer' }) + t.row(690, 558, 480, 'Sources', 'for each fact', { on: 4, now: ['4@sources'], wait: '@sources' });
    return { s: s };
  };

  // step 2: the graph grows
  S[2] = function () {
    var s = '';
    s += t.node('plan', { on: 1, now: ['1@plan'], wait: 300 }) + ['yes', 'no', 'fee'].map(function (n, i) { return t.edge('plan', n, { on: 2, wait: L(2, '@three') + i * 160 }) + t.node(n, { on: 2, now: ['2@three', ['3@yes', '3@no', '4@third'][i]], wait: L(2, '@three') + 200 + i * 160 }); }).join('');
    s += part(label(475, 586, 'At the same time'), { on: 2, now: ['2@same'], off: 5, wait: '@same' });
    s += ['yes', 'no', 'fee'].map(function (n, i) { return t.edge(n, 'memo', { on: 5, wait: L(5, '@three') + i * 160 }); }).join('') + t.node('memo', { on: 5, now: ['5@memo'], wait: '@reads' }) + t.edge('memo', 'check', { on: 6 }) + t.node('check', { on: 6, now: ['6@checks'], wait: 300 });
    s += part(label(1075, 420, 'Six steps, six calls'), { on: 6, wait: '@memo' });
    return { s: s };
  };

  // step 3: one old source, and a full new run
  S[3] = function () {
    var s = t.graph({ on: 0 }), six = { on: 3, off: 5, wait: '@all' };
    s += t.mark('yes', 'bad', { on: 1, off: '3@all', wait: '@fault' }) + part(label(475, 110, 'Too old'), { on: 1, now: ['1@old'], off: '3@all', wait: '@old' });
    s += t.edge('yes', 'memo', { on: 2, off: '3@all', wait: '@memo' }, G, RED) + t.mark('memo', 'bad', { on: 2, off: '3@all', wait: '@wrong' });
    s += t.ORDER.map(function (n, i) { return t.mark(n, 'run', Object.assign({}, six, { wait: L(3, '@all') + 450 + i * 110 })); }).join('');
    s += part(label(790, 586, 'Six calls again', null), { on: 3, now: ['3@six'], off: 5, wait: '@six' }) + t.mark('plan', 'ok', { on: 5, off: 5 });
    s += part(text(85, 594, 'Pay again: good steps too'), KP({ on: 4, off: 5, wait: '@good' }));
    s += part(label(620, 586, 'Which steps run again?'), { on: 5, now: ['5@steps'], wait: '@steps' }) + part(label(975, 586, 'Which results stay?'), { on: 5, now: ['5@results'], wait: '@results' });
    return { s: s };
  };

  // step 4: the plans of the second bathroom
  S[4] = function () {
    var s = part(draw('PlanOffice', A.x, A.y, A.f), KP({ on: 0 })), px = 760, sx = 880, mx = 1098, R = [180, 330, 480], z = .7, ppl = ['water', 'wires', 'heat'], W = ['@water', '@wires', '@heating'], N = ['Water', 'Wires', 'Heating'];
    var sh = function (x, y, p, z, o) { return part('<rect class="hl" x="' + (x - 80 * z - 9) + '" y="' + (y - 60 * z - 9) + '" width="' + (160 * z + 18) + '" height="' + (120 * z + 18) + '" rx="10"/>' + draw('PlanSheet', x - 80 * z, y - 60 * z, z, { p: p }), KP(o)); };
    s += t.fig('Sam', A, -88, -34, { on: 0, now: ['1@sam'] }) + part(label(0, 590, 'Sam', at(A, -88, -34, -4), { left: 116 }), { on: 0, now: ['1@sam'] });
    s += t.fig('PlanTable', A, 24, -12, { on: 0, now: ['2@architect'] }, { who: {} }) + part(label(0, 590, 'Architect', at(A, 24, -12, 4), { left: 300 }), { on: 2, now: ['2@architect'], wait: '@architect' });
    s += sh(625, 330, 'floor', z, { on: 2, now: ['2@plan', '3@plan'], wait: '@draws' }) + part(text(625, 402, 'Floor plan', { a: 'middle' }), KP({ on: 2, wait: '@floor' }));
    s += ppl.map(function (p, i) {
      var y = R[i], a = i === 1 ? 'M690,330 H718' : 'M690,' + (330 + (i - 1) * 20) + ' H704 V' + y + ' H718';
      return part(arrow(a, [732, y], NAVY), { on: 3, cls: 'draw keep', wait: L(3, '@three') + i * 160 }) + part(k.halo(px, y + 34, 22, 9) + draw('PlanPerson', px, y + 34, .95, { role: p }), KP({ on: 3, now: ['3@three', '4@one'], wait: L(3, '@three') + 200 + i * 160 })) + sh(sx, y, p, z, { on: 3, now: ['3' + W[i]], wait: W[i] }) + part(text(sx, y + 72, N[i], { a: 'middle' }), KP({ on: 3, wait: W[i] }))
        + part(arrow(i === 1 ? 'M948,330 H1018' : 'M948,' + y + ' H974 V' + (330 + (i - 1) * 20) + ' H1018', [1030, 330 + (i - 1) * 20], NAVY), { on: 5, cls: 'draw keep', wait: L(5, '@puts') + i * 120 });
    }).join('');
    s += sh(mx, 330, 'set', z, { on: 5, now: ['5@set'], wait: '@set' }) + part(text(mx, 402, 'Full set', { a: 'middle' }), KP({ on: 5, wait: '@set' }));
    s += part(arrow('M1098,416 V452', [1098, 464], NAVY, { a: 90 }), { on: 6, cls: 'draw keep', wait: '@clerk' }) + part(draw('CityCounter', mx, 546, .95, { who: {}, stamp: 0 }), KP({ on: 6, now: ['6@clerk'], wait: '@clerk' })) + part(label(0, 612, 'City office', null, { right: 1190 }), { on: 6, now: ['6@office'], wait: '@office' });
    return { s: s };
  };

  // the plans in the layout of the graph; x: parts that differ
  var HS = 58, plans = function (o, skip) {
    skip = skip || {}; var hw = function (a, b) { return [HS, b === 'check' ? 78 : HS + (b === 'memo' ? 0 : 0)]; };
    return t.EDGES.map(function (e) { return t.edge(e[0], e[1], o, G, null, hw(e[0], e[1])); }).join('') + ['plan', 'yes', 'no', 'fee', 'memo'].map(function (n) { return (skip[n] ? '' : t.sheet(n, o)) + t.name(n, o, null, n === 'memo' || n === 'plan' ? 38 : 34); }).join('') + part(draw('CityCounter', t.X.check + 4, 342, .95, { who: {}, stamp: 0 }), KP(o)) + part(text(t.X.check, 430, 'City office', { a: 'middle' }), KP(o));
  };
  var ring = function (n, c, o, w, h) { w = w || 130; h = h || 104; return part('<rect x="' + (t.X[n] - w / 2) + '" y="' + (t.Y(n, G) - h / 2) + '" width="' + w + '" height="' + h + '" rx="13" fill="none" stroke="' + ({ bad: RED, ok: GREEN, run: NAVY }[c]) + '" stroke-width="2.6"/>' + t.badge(t.X[n] + w / 2 - 2, t.Y(n, G) - h / 2 + 4, c), KP(o)); };

  // step 5: only three things again
  S[5] = function () {
    var s = plans({ on: 0 }, { yes: 1 }), y0 = t.Y('yes', G);
    s += t.sheet('yes', { on: 0, off: '1@water' }, { bad: 0 }) + t.sheet('yes', { on: 1, now: ['1@water'], off: '2@new', wait: '@water' }, { bad: 1 }) + t.sheet('yes', { on: 2, now: ['2@new'], wait: L(2, '@new') + 350 });
    s += part(label(0, 128, 'Too thin', [t.X.yes + 38, y0 - 14], { left: 578, from: [578, 128] }), { on: 1, now: ['1@thin'], off: '2@new', wait: '@thin' });
    s += ring('yes', 'bad', { on: 1, off: '2@new', wait: '@fault' }) + ring('yes', 'run', { on: 2, wait: '@draws' }) + part(label(0, 128, 'New sheet', null, { left: 578 }), { on: 2, now: ['2@sheet'], wait: '@sheet' });
    s += t.edge('yes', 'memo', { on: 3, wait: '@sheet' }, G, NAVY, [HS, HS]) + ring('memo', 'run', { on: 3, wait: '@makes' }) + part(label(790, 230, 'New set'), { on: 3, now: ['3@new'], wait: '@new' });
    s += ring('check', 'run', { on: 4, wait: '@clerk' }, 196, 142) + part(label(1075, 220, 'Read again'), { on: 4, now: ['4@read'], wait: '@read' });
    s += part(draw('PlanDrawers', 180, 566, 1.15, { open: 2 }), KP({ on: 5, now: ['5@drawer'], wait: 0 })) + ring('plan', 'ok', { on: 5, wait: '@floor' }) + ring('no', 'ok', { on: 5, wait: '@wires' }) + ring('fee', 'ok', { on: 5, wait: '@heating' });
    s += part(label(0, 590, 'In the drawer', [218, 536], { left: 270, from: [270, 590] }), { on: 5, now: ['5@drawer'], wait: '@stay' }) + part(label(0, 590, 'Three sheets: no new cost', null, { left: 690 }), { on: 6, now: ['6@pay'], wait: '@pay' });
    return { s: s };
  };

  // step 6: a version in the corner of each sheet
  S[6] = function () {
    var z = 1.84, y = 168, xa = 90, xb = 420, lx = 756, lw = 424, s = '', v = function (x, n) { return 'Version ' + n; };
    s += t.big(xa, y, z, { p: 'water', c: 1 }, { on: 0, now: ['3@water'] }) + t.big(xb, y, z, { p: 'wires', c: 1 }, { on: 0, now: ['3@wire'] });
    s += part(text(xa + 80 * z, 140, 'New water sheet', { a: 'middle', s: t.bold }), KP({ on: 0 })) + part(text(xb + 80 * z, 140, 'Wires', { a: 'middle', s: t.bold }), KP({ on: 0 }));
    s += t.ver(xa, y, z, v(0, 1), { on: 2, off: '3@two', wait: '@corner' }) + t.ver(xb, y, z, v(0, 1), { on: 2, wait: '@corner' }) + t.ver(xa, y, z, v(0, 2), { on: 3, wait: L(3, '@two') + 450 });
    s += part(label(0, 460, 'Version', [xa + 127 * z, y + 118 * z], { left: xa + 178 }), { on: 2, now: ['2@version'], off: 3, wait: '@version' }) + part(label(xa + 80 * z, 460, 'Version 2: new'), { on: 3, now: ['3@two'], wait: '@two' }) + part(label(xb + 80 * z, 460, 'Version 1: not new'), { on: 3, now: ['3@still'], wait: '@still' });
    s += t.paper(lx, 128, lw, 262, 'List in the full set', '#3A4F7E', { on: 4, now: ['4@list'], wait: '@set' });
    s += [['Floor plan', 1], ['Water', 2], ['Wires', 1], ['Heating', 1]].map(function (r, i) { return t.row(lx, 218 + i * 48, lw, r[0], 'version ' + r[1], { on: 4, now: i === 1 ? ['5@sheet'] : ['4@each'], wait: L(4, '@version') + i * 130 }); }).join('');
    s += part(arrow('M968,402 V440', [968, 452], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@gives' }) + t.card(lx + 52, 466, 320, ['Full set', 'version 1, now version 2'], { on: 5, now: ['5@new#2'], wait: '@gives' }, '#3A4F7E');
    return { s: s };
  };

  // step 7: each step is a sheet; follow the arrows
  S[7] = function () {
    var g = { y: 352, d: 148, w: 200, h: 84 }, o = { on: 0 }, s = t.graph(o, g), TH = .36, tag = function (n, p) { var x = t.X[n] - 98, y = t.Y(n, g) - 42 - 53; return part((n === 'check' ? draw('PlanPerson', x + 24, y + 44, .56, { role: 'clerk' }) : draw('PlanSheet', x + 2, y, TH, { p: t.SHEET[n] })) + text(x + 68, y + 32, n === 'check' ? 'Clerk' : t.PLAN[n]), KP(p)); };
    s += ['plan', 'yes', 'no', 'fee'].map(function (n, i) { return tag(n, { on: 1, now: ['1@sheet'], wait: L(1, '@step') + i * 130 }); }).join('') + tag('memo', { on: 1, now: ['1@sheet', '2@set'], wait: L(1, '@step') + 520 }) + tag('check', { on: 1, now: ['1@sheet', '2@clerk'], wait: L(1, '@step') + 650 });
    s += part(label(0, 534, 'Graph: steps and arrows', null, { left: 690 }), { on: 3, now: ['3@graph'], off: 4, wait: '@graph' }) + part(label(0, 588, 'Arrow: reads that result', null, { left: 690 }), { on: 3, off: 4, now: ['3@arrow'], wait: '@arrow' }).replace(/translate\(0/g, 'translate(0');
    s += t.mark('yes', 'bad', { on: 4, wait: '@wrong' }, g) + t.edge('yes', 'memo', { on: 4, wait: '@follow' }, g, RED) + t.mark('memo', 'bad', { on: 5, wait: '@way' }, g) + t.edge('memo', 'check', { on: 5, wait: '@carry' }, g, RED) + t.mark('check', 'bad', { on: 5, wait: '@fault' }, g);
    s += part(label(0, 588, 'Stale: too old to use', null, { left: 690 }), { on: 5, now: ['5@stale'], wait: '@stale' });
    s += ['plan', 'no', 'fee'].map(function (n, i) { return t.mark(n, 'ok', { on: 6, wait: L(6, '@other') + i * 160 }, g); }).join('') + part(label(0, 588, 'Stay', null, { right: 1176 }), { on: 6, now: ['6@three'], wait: '@three' });
    return { s: s };
  };

  // step 8: the key of a step, and the cache
  S[8] = function () {
    var s = '', x = 85, w = 420;
    s += t.paper(x, 118, w, 264, 'What the step reads', '#4F7FB5', { on: 1, now: ['1@step'], wait: 200 });
    s += [['Name', 'Source: yes', '@name'], ['Instruction', 'any year', '@instruction'], ['Model', 'qwen3.5:4b', '@model'], ['Results it reads', 'the plan', '@results']].map(function (r, i) { return t.row(x, 208 + i * 48, w, r[0], r[1], { on: 2, now: ['2' + r[2]], wait: r[2] }); }).join('');
    s += part(arrow('M518,250 H556', [570, 250], NAVY), { on: 3, cls: 'draw keep', wait: '@from' }) + part('<rect class="hl" x="576" y="207" width="142" height="86" rx="14"/><rect class="sheet" x="582" y="213" width="130" height="74" rx="12"/>' + k.icon('code', 614, 250, 1.2) + text(640, 258, 'Hash', B), KP({ on: 3, now: ['3@hash'], wait: '@hash' }));
    s += part(arrow('M724,250 H762', [776, 250], NAVY), { on: 3, cls: 'draw keep', wait: '@short' }) + part(k.hi(788, 250, 200) + k.mono(804, 258, '2b0631c855a3'), { cls: 'code', on: 3, now: ['1@key', '3@code'], wait: '@code' }) + part(text(804, 216, 'Key', B), KP({ on: 3, now: [], wait: '@code' }));
    s += part(text(85, 444, 'One letter changes, the key changes', B), KP({ on: 3, wait: '@changes' })) + part(k.hi(85, 484, 540) + k.mono(97, 492, 'Give one source ...') + k.mono(440, 492, '2b0631c855a3'), { cls: 'code', on: 3, wait: '@letter' }) + part(k.hi(85, 530, 540) + k.mono(97, 538, 'give one source ...') + k.mono(440, 538, 'b9447f7fdd6c'), { cls: 'code', on: 3, now: ['3@letter'], wait: L(3, '@letter') + 300 });
    s += t.paper(700, 344, 480, 252, 'Cache: key and result', '#5B8260', { on: 4, now: ['4@store', '4@cache', '5@cache'], wait: '@keeps' });
    s += [['af687076cc87', 'Plan'], ['2b0631c855a3', 'Source: yes'], ['ab508d55a446', 'Source: no']].map(function (r, i) { return part(k.hi(712, 434 + i * 48, 456) + k.mono(724, 442 + i * 48, r[0]), { cls: 'code', on: 4, now: i === 1 ? ['5@looks', '6@key'] : [], wait: L(4, '@result') + i * 160 }) + part(text(1156, 442 + i * 48, r[1], { a: 'end', s: t.bold }), KP({ on: 4, wait: L(4, '@result') + i * 160 })); }).join('');
    s += part(arrow('M890,284 V320', [890, 332], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@looks' }) + part(label(0, 306, 'Key is there: no call', null, { left: 920 }), { on: 6, now: ['6@good'], wait: '@there' });
    return { s: s };
  };
})();
