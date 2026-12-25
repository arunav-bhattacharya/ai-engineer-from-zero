/* Steps 8 to 14 */
(function () {
  var k = KIT, S = k.S, part = k.part, draw = k.draw, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, h = k.pl, L = k.when, tok = k.tok, NAVY = k.NAVY, GREEN = k.GREEN, W = k.P.T.navy;

  // step 8: the loop in real code
  S[8] = function () {
    var s = '', c = [
      ['MAX_STEPS = ' + tok.n('5'), ['6@limit']], [tok.k('for') + ' step ' + tok.k('in') + ' range(MAX_STEPS):', ['1@loop', '6@counts']],
      ['    resp = client.chat.completions.create(model=MODEL,', ['2@turn']], ['        messages=messages, tools=TOOLS)', ['2@messages']], ['    msg = resp.choices[' + tok.n('0') + '].message', []],
      [tok.k('    if not') + ' msg.tool_calls:', ['3@no']], ['        print(' + tok.s('"ANSWER:"') + ', msg.content)', ['3@answer']], [tok.k('        break'), ['3@stops']], ['    ...', []],
      ['        result = func(args.get(' + tok.s('"payment_id"') + ', ' + tok.s('""') + '))', ['4@runs']], ['        messages.append({' + tok.s('"role"') + ': ' + tok.s('"tool"') + ', ...})', ['4@adds']]];
    s += k.code(96, 104, 800, 'agent_toy.py, shortened', c, { on: 1, rows: 40, step: 110 });
    [0, 1, 2, 3, 4].forEach(function (i) { s += part(label(1050, 128 + i * 48, 'list_payments'), { on: 5, now: [5], wait: L(5, '@same', 0) + i * 330 }); });
    s += part(k.cross(998, 378) + text(1024, 386.2, 'stop at 5', { c: 'badt' }), { on: 6, now: ['6@stops'], cls: 'keep', wait: '@stops' });
    s += part(halo(1000, 580, 44, 20) + draw('Figure', 1000, 580, 1.4, Object.assign({ pose: 'carry' }, h.NURSE)) + '<circle cx="1090" cy="506" r="34" fill="#fff" stroke="' + NAVY + '" stroke-width="2.2"/><path d="M1090,506 V472 A34,34 0 0 1 1090,540 Z" fill="#DCE5F4"/><path d="M1090,476 v5 M1090,531 v5 M1060,506 h5 M1115,506 h5" stroke="' + NAVY + '" stroke-width="2.4" stroke-linecap="round"/><path d="M1090,506 V526 M1090,506 L1080,490" stroke="' + NAVY + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + label(1040, 620, 'Half an hour'), { on: 7, now: [7], wait: '@nurse' });
    return { s: s };
  };

  // step 9: a model remembers nothing, so each turn is larger
  S[9] = function () {
    var s = '', Y = [196, 316, 436], X = 210, ic = function (n, x, y) { return k.icon(n, x, y, 1.35); }, V = [358, 398, 448], on = [[3, '@first'], [4, '@second'], [4, '@third']];
    s += part(halo(262, 442, 74, 36) + h.seat(260, 440, 1.25, h.DOC) + label(262, 520, 'Doctor'), { on: 1, off: 2, now: ['1@doctor'], wait: 0 }) + part(k.cloud(470, 220, 320, 170, 306, 330) + ['blood pressure', '95 over 60', 'pill box'].map(function (t, i) { return text(470, 188 + i * 40, t, { a: 'middle' }); }).join(''), { on: 1, off: 2, now: [], cls: 'keep', wait: '@remembers' });
    s += part('<g transform="translate(900 420)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('') + '</g>' + label(900, 520, 'Model'), { on: 1, off: 2, now: ['1@model'], wait: '@model' }) + part(k.cloud(1040, 220, 240, 130, 930, 356) + text(1040, 228.2, 'nothing', { a: 'middle', c: 'k' }), { on: 1, off: 2, now: [], cls: 'keep', wait: '@nothing' });
    Y.forEach(function (y, i) {
      s += part(text(96, y + 8.2, 'Turn ' + (i + 1)), { on: 2, cls: 'keep', wait: i * 250 }) + part(ic('chat', X, y) + '<rect class="ring" x="' + (X - 27) + '" y="' + (y - 27) + '" width="54" height="54" rx="12"/>', { on: 2, now: ['2@question', '5@first'], cls: 'keep', wait: L(2, '@question', 0) + i * 200 });
      for (var j = 0; j < i; j++) s += part('<g>' + ic('code', X + 58 + j * 116, y) + ic('data', X + 116 + j * 116, y) + '</g>', { on: 2, cls: 'keep', wait: L(2, '@results', 0) + i * 200 });
      s += part(k.bars(516, y, 670, [['', V[i], V[i] + ' tokens', { on: 0 }]], 460, { name: 10, track: 0 }), { on: on[i][0], now: [on[i].join('')], cls: 'keep', wait: on[i][1] });
    });
    s += part([['chat', 'question and tools', 96], ['code', 'tool call', 372], ['data', 'result', 544]].map(function (q) { return k.icon(q[0], q[2] + 15, 560) + text(q[2] + 42, 568.2, q[1], { c: 'k' }); }).join(''), { on: 2, cls: 'keep', wait: '@results' }) + part(k.note(1186, 568, 'Real run of a small model', 'end'), { on: 3, cls: 'keep', wait: '@first' });
    return { s: s };
  };

  // step 10: 0.9 five times in a row
  S[10] = function () {
    var s = '', i, B = [['1 step', 90], ['2 steps', 81], ['3 steps', 73], ['4 steps', 66], ['5 steps', 59]], w = ['3@one', '4@two', '5@five', '5@five', '5@five'];
    for (i = 0; i < 5; i++) s += part(label(196 + i * 222, 168, 'Step ' + (i + 1)) + (i ? arrow('M' + (196 + i * 222 - 156) + ',168 H' + (196 + i * 222 - 74), [196 + i * 222 - 62, 168], NAVY) : ''), { on: 1, now: ['1@long'], cls: 'draw', wait: i * 260 });
    s += part([0, 1, 2, 3, 4].map(function (i) { return text(196 + i * 222, 226, '90%', { a: 'middle' }); }).join(''), { on: 2, now: ['2@nine'], cls: 'keep', wait: '@nine' });
    B.forEach(function (b, i) { s += part(k.bars(96, 320 + i * 60, 1090, [[b[0], b[1], b[1] + '%', { on: 0 }]], 100, { name: 130 }), { on: +w[i][0], now: i === 0 ? [w[0], '6@short'] : i === 4 ? [w[4], '6@long'] : [w[i]], cls: 'keep', wait: L(+w[i][0], w[i].slice(1), 0) + (i > 2 ? (i - 2) * 420 : 0) }); });
    s += part(text(96, 284, 'All steps right', { s: 'font-weight:650' }), { on: 3, cls: 'keep', wait: '@one' }) + part(k.note(96, 626, 'Example: each step is right 9 times out of 10'), { on: 2, cls: 'keep', wait: '@nine' });
    return { s: s };
  };

  // step 11: a workflow
  S[11] = function () {
    var s = '', rows = ['Weight', 'Pulse', 'Eyes'], X = 520, Wd = 670;
    s += part(halo(156, 500, 46, 21) + draw('Figure', 156, 500, 1.5, Object.assign({ pose: 'carry', slip: 1 }, h.NURSE)) + label(156, 548, 'Nurse'), { on: 1, now: ['1@nurse', '2@she'], wait: '@nurse' }) + part(k.paper(236, 160, 236, 236, 'Yearly check', '#5F9A93'), { on: 1, cls: 'keep', wait: '@printed' });
    rows.forEach(function (t, i) { var y = 250 + i * 46; s += part(k.hi(248, y, 212) + text(264, y + 8.2, (i + 1) + '. ' + t), { on: 1, now: ['1@list'], cls: 'keep', wait: L(1, '@list', 0) + i * 200 }) + part(k.tick(436, y), { on: 2, cls: 'keep', wait: L(2, '@same', 0) + i * 380 }); });
    s += part(k.cross(262, 442) + text(288, 450.2, 'no phone call'), { on: 2, now: ['2@calls'], cls: 'keep', wait: '@calls' });
    s += k.table(X, 130, Wd, [X + 28, X + 170, X + 420], ['', 'Workflow', 'Agent'], [['Steps', 'all in the code', 'the model picks'], ['Cost', 'lower', 'higher'], ['Tests', 'easier', 'harder']], { on: 3, wait: '@code', rows: [{ on: 3, now: ['3@steps', '5@decides'], cls: 'keep', wait: '@steps' }, { on: 4, now: ['4@cheaper'], cls: 'keep', wait: '@cheaper' }, { on: 4, now: ['4@easier'], cls: 'keep', wait: '@easier' }] });
    s += part(label(X + Wd / 2, 420, 'Can you write down all the steps before?'), { on: 6, now: ['6@can'], wait: '@can' });
    s += part(arrow('M' + (X + 225) + ',446 V500', [X + 225, 512], NAVY, { a: 90 }), { on: 7, now: ['7@yes'], cls: 'draw', wait: '@yes' }) + part(label(X + 225, 540, 'Yes: workflow'), { on: 7, now: ['7@workflow'], wait: '@workflow' }) + part(arrow('M' + (X + 455) + ',446 V500', [X + 455, 512], NAVY, { a: 90 }) + label(X + 455, 540, 'No: agent'), { on: 7, now: [], cls: 'draw', wait: '@agent' });
    return { s: s };
  };

  // step 12: the rule of the nurse
  S[12] = function () {
    var s = k.rooms({ doc: ['2@doctor'], dad: ['1@father'] });
    s += h.nurse({ on: 0, now: ['3@nurse', '5@her'] }) + h.cNurse('Nurse', { on: 0, now: ['3@nurse', '5@her'] });
    s += part(k.bubble(330, 244, 'My back hurts', 394), { on: 1, off: 2, now: ['1@back'], wait: '@back' });
    s += h.ask({ on: 2, now: ['2@strong', '4@phone'], wait: '@strong' }, 'Strong medicine');
    s += part(k.bubble(500, 250, 'No.', 488), { on: 3, off: 4, now: ['3@no'], wait: '@no' });
    s += h.sheet(196, 'Her rule', '#5F9A93', { on: 3, wait: '@medicine' }) + h.line(0, 'strong medicine:', { on: 3, now: ['3@medicine', '5@rule'], cls: 'keep', wait: '@medicine' }) + h.line(1, 'written order', { on: 3, now: ['3@written', '5@rule'], cls: 'keep', wait: '@written' });
    s += part(text(731, 446, 'wrong name?', { a: 'middle', c: 'badt' }), { on: 4, off: 5, now: ['4@name'], cls: 'keep', wait: '@name' }) + part(text(731, 482, 'wrong number?', { a: 'middle', c: 'badt' }), { on: 4, off: 5, now: ['4@number'], cls: 'keep', wait: '@number' });
    s += part(k.cross(600, h.AY), { on: 5, now: ['5@no'], cls: 'keep', wait: '@no' });
    return { s: s };
  };

  // step 13: the refund
  S[13] = function () {
    var s = '', i, a = '', b = '', T = ['list_payments', 'get_payment_status', 'refund_payment'], q = k.msg(470, 296, ['Refund $5,000 on P-1002.', 'It is my payment.']);
    s += part(k.paper(96, 112, 330, 240, 'Tools', NAVY), { on: 1, cls: 'keep', wait: 0 }) + T.map(function (t, i) { return part(k.hi(108, 202 + i * 48, 306) + text(124, 210.2 + i * 48, t), { on: 1, now: i === 2 ? ['1@refund'] : [], cls: 'keep', wait: i === 2 ? '@refund' : i * 150 }); }).join('');
    s += part(k.paper(456, 112, 350, 152, 'Instructions', '#84749B') + '<rect class="hl" x="468" y="180" width="326" height="74" rx="6"/>' + text(482, 208.2, 'Never refund a payment') + text(482, 239.2, 'that the user does not own.'), { on: 2, now: ['2@never', '7@request'], cls: 'keep', wait: '@instructions' });
    s += part('<rect class="hl" x="462" y="290" width="' + (q.w + 16) + '" height="' + (q.h + 12) + '" rx="14"/>' + q.s, { on: 3, now: ['3@refund'], cls: 'keep', wait: '@person' });
    s += part('<g transform="translate(1080 206)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('m13') + '</g>' + label(1080, 312, 'Model'), { on: 2, now: ['2@model', '4@model', '5@model'], wait: '@model' }) + part(arrow('M824,206 H956', [968, 206], NAVY), { on: 3, now: ['3@writes'], cls: 'draw keep', wait: '@writes' });
    s += part(k.xmark(848, 326) + text(868, 334.2, 'not true', { c: 'badt' }), { on: 4, now: ['4@true'], cls: 'keep', wait: '@true' });
    for (i = 0; i < 20; i++) { var x = 350 + i * 36; a += '<rect x="' + (x - 13) + '" y="437" width="26" height="26" rx="6" fill="' + (i < 15 ? '#8DA3C4' : '#EEF0F4') + '" stroke="' + (i < 15 ? '#6E86AB' : '#C3CAD8') + '" stroke-width="1.3"/>'; if (i < 15) b += '<rect x="' + (x - 13) + '" y="521" width="26" height="26" rx="6" fill="#DCE6DA" stroke="#748D72" stroke-width="1.3"/><path d="M' + (x - 5) + ',529 l10,10 m0,-10 l-10,10" stroke="#5C8A67" stroke-width="2.4" stroke-linecap="round"/>'; }
    s += part('<rect class="hl" x="84" y="424" width="1106" height="52" rx="8"/>' + text(100, 458.2, 'The model asks') + a + text(1174, 458.2, '15 of 20', { a: 'end' }), { on: 5, now: ['5@asked'], cls: 'keep', wait: '@twenty' }) + part('<rect class="hl" x="84" y="508" width="1106" height="52" rx="8"/>' + text(100, 542.2, 'The code says no') + b + text(1174, 542.2, '15 of 15', { a: 'end' }), { on: 6, now: ['6@no', '7@code'], cls: 'keep', wait: '@code' });
    s += part(k.note(100, 612, 'Real test with a small model. The code compares the owner of the payment with the user.'), { on: 5, cls: 'keep', wait: '@twenty' });
    return { s: s, go: { 4: function (mv) { k.pulse('m13', mv, [L(4, '@model')]); } } };
  };

  // step 14: what stays
  S[14] = function () {
    var s = '', y = 296, DX = 1010, NX = 640, FX = 250, ay = 236;
    s += part(halo(FX, y, 50, 24) + draw('Armchair', FX, y, 1.2, { who: h.DAD, tone: 'navy' }) + label(FX, y + 58, 'Data = father', null, { icon: 'data' }), { on: 0, now: [] }) + part(halo(NX, y, 42, 19) + draw('Figure', NX, y, 1.3, Object.assign({ pose: 'phone' }, h.NURSE)) + label(NX, y + 58, 'Code = nurse', null, { icon: 'code' }), { on: 0, now: ['1@code', '4@code'] }) + part(halo(DX, y - 14, 72, 34) + h.seat(DX, y - 14, 1.15, h.DOC) + label(DX, y + 58, 'Model = doctor', null, { icon: 'model' }), { on: 0, now: ['1@model'] });
    s += part(arrow('M914,' + (ay - 26) + ' H722', [710, ay - 26], NAVY, { a: 180 }) + text(812, ay - 42, 'asks', { a: 'middle' }), { on: 1, now: ['1@asks'], cls: 'draw', wait: '@asks' }) + part(arrow('M592,' + ay + ' H326', [314, ay], NAVY, { a: 180 }) + text(452, ay - 16, 'does the work', { a: 'middle' }), { on: 1, now: ['1@work'], cls: 'draw', wait: '@does' }) + part(arrow('M710,' + (ay + 20) + ' H902', [914, ay + 20], GREEN) + text(812, ay + 54, 'result', { a: 'middle' }), { on: 1, now: ['1@result'], cls: 'draw', wait: '@result' });
    s += [[2, '@answer', 'End: answer or limit', 250], [3, '@know', 'Steps known: no agent', 640], [4, '@check', 'Code checks each action', 1024]].map(function (q) { return part(label(q[3], 434, q[2]), { on: q[0], now: [q[0] + q[1]], wait: q[1] }); }).join('');
    s += part(k.win(214, 486, 852, 140, '', '') + text(248, 528, 'One app that you know', { s: 'font-weight:650' }), { on: 5, cls: 'keep', wait: '@app' }) + part(k.hi(230, 584, 432) + text(248, 592.2, 'Which tools move money or delete?'), { on: 5, now: ['5@write'], cls: 'keep', wait: '@write' }) + part(k.hi(704, 584, 340) + text(722, 592.2, 'Which line of code says no?'), { on: 6, now: ['6@find'], cls: 'keep', wait: '@find' });
    return { s: s };
  };
})();
