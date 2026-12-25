/* Steps 1 to 9: the question of the teammate, the parts, the furnished flat, the hidden text, the log, LangGraph, the pause. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, KP = h.KP, tok = k.tok;
  var MATE = h.MATE = { top: '#8D8A6B', topD: '#737054', hair: '#3B2E28', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  S[1] = function () {
    var s = h.person('Max', 150, 400, 1.45, o(0, '1@max 6@max'), {}) + h.paper(270, 176, 400, 250, 'The files of Max', C.teal, o(0, '1@hand')), Y = 270;
    s += h.row(270, Y, 400, 'agent_loop_local.py', '', o('2@loop', '2@loop')) + h.row(270, Y + 50, 400, 'approvals.py', '', o('3@approval', '3@approval')) + h.row(270, Y + 100, 400, 'workflow.py', '', o('3@survive', '3@survive'));
    s += h.person(MATE, 1100, 400, 1.45, o(0, '4@teammate'), { flip: 1 }, 'A teammate') + h.msg(0, 176, ['Why by hand?'], o('4@asks', '4@why'), { right: 1040 });
    s += h.sheet(710, 270, 290, 90, o('5@framework', '5@framework')) + h.b(734, 306, 'A framework', o('5@framework')) + h.txt(734, 342, 'all in one import', o('5@import'));
    s += h.msg(96, 112, ['It depends.'], o('6@depends', '6@depends')) + h.badge(290, 134, 0, o('6@not'));
    s += h.card(270, 500, 370, ['A framework: when?'], o('7@framework', '7@framework')) + h.card(670, 500, 370, ['Your own loop: when?'], o('7@own', '7@own'));
    return { s: s };
  };
  S[2] = function () {
    var s = h.paper(96, 112, 480, 400, 'An agent framework', C.plum, o(0, '1@framework 1@library')), X = 650, W = 534;
    [['A tool loop', '2@loop'], ['Some memory', '2@memory'], ['Pauses for approval', '2@pauses'], ['A record of each model call', '3@record']].forEach(function (q, i) { s += h.row(96, 226 + i * 70, 480, q[0], '', o(i ? q[1] : '1@parts', q[1])); });
    s += h.tag('One package', 336, 560, o('1@packs', '.'));
    s += h.paper(X, 112, W, 400, 'The files of Max', C.teal, o(0, '4@owns')) + h.txt(X + 26, 214, 'The loop', o(0)) + h.txt(X + 26, 324, 'The approval step', o(0)) + h.txt(X + 26, 434, 'The durable run', o(0));
    s += h.bar(X + 26, 234, 170, 34, '#8DA3C4', 'about 50 lines', o('5@fifty', '.')) + h.bar(X + 26, 344, 285, 34, '#8DA3C4', 'about 100 lines', o('6@approval', '.')) + h.bar(X + 26, 454, 285, 34, '#8DA3C4', 'about 100 lines', o('6@durable', '.'));
    s += h.tag('Short', X + W / 2, 560, o('4@short', '.'));
    return { s: s };
  };
  var max = function (now, q) { var a = h.A(70, -30); return h.person('Max', q ? q[0] : a[0], q ? q[1] : a[1], 1.42, o(0, now), {}, 0); };
  S[3] = function () {
    var s = h.flat({ lamp: '2@lamp 5@approvals', chair: '2@chair 5@memory', table: '2@table 5@loop', wire: o('3@wires', '') }) + max('1@max'), X = 700, W = 484;
    s += h.tag('Max', 190, 610, o(0, '1@max')) + h.tag('A furnished flat', 356, 610, o(0, '1@furnished 2@moves'));
    s += h.tag('Somebody else chose this', X + W / 2, 140, o('3@chose', '.'));
    s += h.paper(X, 190, W, 330, 'In the flat', C.plum, o(0, '4@framework')) + h.b(X + W - 26, 226, 'In a framework', o('4@framework'), 'end');
    [['Table', 'the loop', '5@loop'], ['Chair', 'the memory', '5@memory'], ['Lamp', 'the approvals', '5@approvals'], ['Wires', 'the texts it sends', '6@wires']].forEach(function (q, i) { s += h.row(X, 304 + i * 56, W, q[0], '', o(['2@table', '2@chair', '2@lamp', '3@wires'][i], '. ' + q[2])) + h.b(X + W - 26, 304 + i * 56, q[1], o(q[2]), 'end'); });
    return { s: s };
  };
  S[4] = function () {
    var L = h.A(3, 46), s = h.flat({ wire: o('2@wire', '') , lamp: '1@lamp' }), X = 700, W = 484, i, t0 = k.when(1, '@flickers');
    for (i = 0; i < 4; i++) s += part('<ellipse cx="' + L[0] + '" cy="' + (L[1] - 88) + '" rx="' + 46 + '" ry="36" fill="#F3D9A4" opacity=".55"/>', KP({ on: 1, wait: t0 + i * 700, off: '1@flickers+' + (350 + i * 700) }));
    s += max('2@max') + h.tag('Max', 190, 610, o(0, '2@max')) + h.tag('Where does it go?', 370, 610, o('2@guess', '.'));
    s += h.paper(X, 130, W, 260, 'What the model gets', C.teal, o('3@agent', '.')) + h.row(X, 236, W, 'The question', '', o('3@agent')) + h.row(X, 288, W, 'The words of Max', '', o('3@agent')) + h.row(X, 340, W, 'A text of the framework', '', o('4@text', '4@text'));
    s += h.ar('M942,402 V448', [942, 460], o('4@strange'), { a: 90 }) + h.card(X, 474, W, ['The agent does something strange'], o('4@strange', '.'), h.RED) + h.tag('Max never saw it', X + W / 2, 590, o('4@never', '.'));
    return { s: s };
  };
  S[5] = function () {
    var s = h.person('Max', 150, 330, 1.35, o(0, '1@max'), {}) + h.tag('Some choices are out of sight', 420, 134, o('2@sight', '.')), X = 640, W = 544;
    s += h.win(250, 200, 300, 110, 'Bill agent', 'chat', o(0, '3@one')) + h.txt(276, 290, 'has the conversation', o(0)) + h.ar('M400,322 V394', [400, 406], o('3@pass'), { a: 90 }) + h.tag('Handoff', 490, 364, o('3@pass', '.')) + h.win(250, 420, 300, 110, 'Refund agent', 'chat', o('3@another', '3@another')) + h.txt(276, 510, 'carries on', o('3@another'));
    s += h.paper(X, 112, W, 420, 'The tools that the model sees', C.plum, o(0, '4@model')) + h.mono(X + 26, 214, 'billpay_schedule_payment', o(0)) + h.txt(X + 26, 252, 'from Max', o(0));
    s += part('<rect x="' + (X + 14) + '" y="286" width="' + (W - 28) + '" height="224" rx="10" fill="#F6E9E4"/>', KP(o('4@extra'))) + h.tag('An extra tool', X + W - 110, 316, o('4@extra', '.')) + h.mono(X + 26, 366, 'transfer_to_refunds_agent', o('5@name')) + h.txt(X + 26, 410, 'and a description', o('5@description')) + h.skel(X + 28, 436, [440, 330], o('5@description'), '#DDBFB5', 20) + h.b(X + 26, 494, 'from the library, not from Max', o('5@library'));
    s += h.tag('The model reads it on every call', X + W / 2, 580, o('6@reads', '.'));
    return { s: s };
  };
  S[6] = function () {
    var s = h.paper(96, 112, 620, 170, 'Anthropic: Building effective agents', C.sand, o(0, '1@anthropic 1@guide')) + h.b(122, 214, '"Start by calling LLM APIs directly"', o('1@start')) + h.txt(122, 254, 'because a framework can hide the prompts', o('1@direct'));
    s += h.tag('Not: never use a framework', 960, 196, o('2@never', '.'));
    s += h.win(96, 360, 240, 120, 'Framework', 'code', o(0, '3@framework')) + h.ar('M348,420 H424', [436, 420], o('3@sends')) + h.paper(450, 340, 330, 160, 'The exact request', C.plum, o('3@exact', '3@request')) + h.skel(478, 430, [260, 200, 240], o('3@exact'), 0, 22) + h.ar('M792,420 H888', [900, 420], o('3@sends')) + h.net(1000, 420, .9, '', o(0)) + h.tag('The model', 1000, 522, o(0));
    s += h.ar('M615,512 V552', [615, 564], o('3@log', '', 9), { a: 90 }) + h.card(450, 578, 330, ['Your log file'], o('3@log', '.'), C.teal);
    return { s: s };
  };
  S[7] = function () {
    var s = h.ltag('LangGraph', 96, 134, o(0, '1@langgraph 2@langgraph')), x = [96, 490, 884], W = 300, N = [['propose', 'a payment'], ['approve', 'wait for a yes'], ['pay', 'the bill']], T = ['5@propose', '5@wait', '5@pay'], i;
    for (i = 0; i < 3; i++) s += part(h.hl(x[i], 190, W, 110, 28) + '<rect class="sheet" x="' + x[i] + '" y="190" width="' + W + '" height="110" rx="24"/>', KP(o(i ? '2@graph' : 0, '3@node ' + T[i] + (i === 1 ? ' 6@waiting' : i === 2 ? ' 7@continues' : '')))) + h.b(x[i] + W / 2, 236, N[i][0], o(i ? '2@graph' : 0), 'middle') + h.txt(x[i] + W / 2, 274, N[i][1], o(T[i]), { a: 'middle' });
    s += h.ar('M408,245 H464', [476, 245], o('3@edge')) + h.ar('M802,245 H858', [870, 245], o('3@edge')) + h.tag('Node: a step', 246, 340, o('3@step', '.', '4@checkpointer')) + h.tag('Edge: what runs next', 836, 340, o('3@next', '.', '4@checkpointer'));
    s += h.paper(96, 410, 1088, 170, 'Checkpointer', C.teal, o('4@checkpointer', '.'));
    for (i = 0; i < 3; i++) s += h.ar('M' + (x[i] + 150) + ',312 V382', [x[i] + 150, 394], Object.assign(o(i === 2 ? '7@continues' : '4@saves'), i === 2 ? { wait: k.when(7, '@continues') + 500 } : i ? o('6@stops') : {}), { a: 90 }) + h.txt(x[i] + 26, 528, ['state after propose', 'state at the pause', 'state after pay'][i], Object.assign(o(i === 2 ? '7@continues' : i ? '6@saved' : '4@state', i === 1 ? '6@saved' : ''), i === 2 ? { wait: k.when(7, '@continues') + 700 } : {}));
    s += h.tag('Stop', 640, 134, o('6@stops', '.', '7@yes')) + h.msg(596, 112, ['yes'], o('7@yes', '7@yes'));
    return { s: s };
  };
  S[8] = function () {
    var I = '&#160;&#160;', X = 720, W = 464, s = h.code(150, 150, 520, 'The approve step (shortened)', [[tok.k('def') + ' approve(state):', 0], [I + 'print(' + tok.s('"approve starts"') + ')', 0, '3@first 4@first 6@write'], [I + 'answer = interrupt(...)', 0, '2@stopped'], [I + tok.k('return') + ' answer == ' + tok.s('"yes"'), 0]], o(0));
    s += h.tag('Here?', 606, 318, o('2@stopped', '.', '3@again')) + h.tag('Or somewhere else?', 410, 440, o('2@somewhere', '.', '3@again'));
    s += part(k.arrow('M138,318 H104 V278 H124', [136, 278], NAVY, {}), Object.assign({}, o('3@again'), { cls: 'draw keep' })) + h.tag('Again from its first line', 410, 440, o('3@again', '.'));
    s += h.paper(X, 150, W, 268, 'The output of the lab', C.teal, o(0, '4@lab'));
    [['approve node starts (run 1)', '0', '4@two 5@print'], ['paused with: ...', '0', ''], ['approve node starts (run 2)', '4@two', '4@two 5@print']].forEach(function (q, i) { var y = 252 + i * 48; s += part(k.hi(X + 12, y - 8, W - 24) + k.mono(X + 26, y, q[0]), Object.assign({}, o(q[1], q[2]), { cls: 'code', wait: q[1] === '0' ? 0 : k.when(4, q[1].slice(1)) + i * 200 })); });
    s += h.card(150, 520, 440, ['A print, two times', 'no harm'], o('5@print', '.'), C.teal) + h.badge(550, 567, 1, o('5@harm')) + h.card(720, 520, 464, ['A write, two times', 'two payments'], o('6@write', '6@two'), h.RED) + h.badge(1144, 567, 0, o('6@two'));
    return { s: s };
  };
  S[9] = function () {
    var L = function (x, rows, now) { return rows.map(function (r, i) { return [r[0], r[1], r[2]]; }); }, s = '';
    s += h.code(96, 112, 520, 'Two writes', [['save_payment()', 0], ['interrupt(...)', 0]], o(0), 44, h.RED) + h.badge(576, 148, 0, o(0)) + h.code(664, 112, 520, 'One write', [['interrupt(...)', '1@put', '1@pause'], ['save_payment()', '1@put', '1@write']], o('1@put', '1@after'), 44, C.teal) + h.badge(1144, 148, 1, o('1@after'));
    s += h.paper(96, 330, 520, 250, 'Or: a key', C.sand, o(0, '2@key')) + h.row(96, 436, 520, 'write 1: BILL-1001', 'saved', o('2@key')) + h.row(96, 490, 520, 'write 2: BILL-1001', 'no change', o('2@second', '2@second 2@nothing')) + h.note(122, 554, 'Example key', o('2@key'));
    s += h.paper(664, 330, 520, 250, 'The saved state', C.plum, o('3@state', '.')) + h.row(664, 436, 520, 'In memory only', '', o('3@memory', '3@memory 3@restart')) + h.txt(1100, 436, 'lost at a restart', o('3@restart'), { a: 'end' }) + h.badge(1140, 428, 0, o('3@restart')) + h.row(664, 506, 520, 'In a database', '', Object.assign(o('3@loses'), { wait: k.when(3, '@loses') + 300 })) + h.txt(1100, 506, 'stays', Object.assign(o('3@loses'), { wait: k.when(3, '@loses') + 300 }), { a: 'end' }) + h.badge(1140, 498, 1, Object.assign(o('3@loses'), { wait: k.when(3, '@loses') + 300 }));
    return { s: s };
  };
})();
