/* Steps 10 to 17: two libraries, Kotlin, the versions, the choice by the job, the things that Max keeps, the flat again, the lab. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, KP = h.KP, tok = k.tok;
  S[10] = function () {
    var s = h.card(96, 112, 330, ['OpenAI Agents SDK'], o('3@light', '.')), Y = 270;
    [['OpenAI Agents SDK', 'a light loop', 'for your own tools'], ['Claude Agent SDK', 'a loop with tools', 'for files and code']].forEach(function (q, i) { var x = 96 + i * 568; s += h.win(x, 190, 520, 270, q[0], 'code', o(0, '1@libraries 2@similar', '3@light')) + h.net(x + 110, 350, .8, '', o(0, '', '3@light')) + h.b(x + 216, 336, q[1], o('2@different', '', '3@light')) + h.txt(x + 216, 378, q[2], o('2@different', '', '3@light')); });
    s += h.tag('Different jobs', 640, 530, o('2@different', '.', '3@light'));
    s += h.win(490, Y, 300, 120, 'A light loop', 'code', o('3@light', '3@light')) + h.txt(516, Y + 96, 'the bill agent', o('3@light')) + h.ar('M640,462 V414', [640, 402], o('3@tools'), { a: -90 }) + h.card(490, 476, 300, ['Your tools', 'schedule a payment'], o('3@tools', '3@tools'), C.teal);
    s += h.msg(96, Y + 30, ['A question'], o('5@guardrails', '5@input')) + h.ar('M264,330 H296', [308, 330], o('5@guardrails')) + h.card(322, 300, 116, ['Check'], o('5@guardrails', '5@guardrails 5@checks'), h.RED) + h.ar('M450,330 H466', [478, 330], o('5@guardrails')) + h.tag('Guardrail', 380, 404, o('5@guardrails', '.'));
    s += h.ar('M802,330 H870', [882, 330], o('4@handoffs')) + h.tag('Handoff', 842, 236, o('4@handoffs', '.')) + h.win(896, Y, 288, 120, 'Another agent', 'chat', o('4@another', '4@another 6@another')) + h.txt(922, Y + 96, 'for refunds', o('4@another')) + h.msg(896, 440, ['Can I get a refund?'], o('6@question', '6@question'));
    return { s: s };
  };
  S[11] = function () {
    var s = h.win(96, 130, 300, 150, 'Claude Agent SDK', 'code', o(0, '1@anthropic')) + h.txt(122, 224, 'the loop and the tools', o('2@loop')) + h.txt(122, 258, 'of Claude Code', o('2@claude')), T = [['Read files', '3@read'], ['Change files', '3@change'], ['Run commands', '3@run']];
    s += h.ar('M408,205 H486', [498, 205], o('4@permission')) + h.card(512, 175, 210, ['Permission?'], o('4@permission', '.'), h.RED) + h.ar('M734,205 H822', [834, 205], o('4@permission'));
    s += h.paper(848, 112, 336, 230, 'Its own tools', C.teal, o(0, '1@tools 2@tools')) + T.map(function (q, i) { return h.row(848, 216 + i * 50, 336, q[0], '', Object.assign(o('1@tools', q[1]), { wait: k.when(1, '@tools') + i * 200 })); }).join('');
    s += h.tag('Before each tool call', 617, 288, o('4@before', '.'));
    s += h.paper(96, 390, 1088, 210, 'The work decides', NAVY, o('5@choice', '5@choice 5@work'));
    [['Your own business tools', 'OpenAI Agents SDK', '6@own', '6@first'], ['Files and code', 'Claude Agent SDK', '7@files', '7@second']].forEach(function (q, i) { var y = 498 + i * 58; s += h.row(96, y, 1088, q[0], '', o(q[2], '.')) + h.ar('M500,' + (y - 8) + ' H640', [652, y - 8], o(q[3])) + h.b(690, y, q[1], o(q[3])); });
    return { s: s };
  };
  S[12] = function () {
    var I = '&#160;&#160;', s = h.tag('Python', 170, 134, o('1@python', '.')) + h.badge(260, 134, 0, o('1@not'))  + h.win(96, 180, 1088, 270, 'A service of Max: Quarkus, in Kotlin', 'code', o(0, '1@services 2@quarkus'));
    s += h.code(126, 250, 480, 'You write an interface', [[tok.k('@RegisterAiService'), '5@write'], [tok.k('interface') + ' BillHelper', '5@write', '5@interface']], o('5@write', '5@write'), 38, C.sand) + h.note(126, 432, 'Example interface', o('5@write'));
    s += h.ar('M618,328 H668', [680, 328], o('5@library')) + h.txt(126, 290, 'Bills, payments, customers', o(0, '', '5@write')) + h.card(694, 281, 260, ['Code that', 'calls the model'], o('5@library', '5@code'), C.teal) + h.ar('M966,328 H1016', [1028, 328], o('5@calls')) + h.net(1090, 328, .6, '', o('4@model', '4@model 5@model')) + h.tag('Quarkus LangChain4j', 824, 416, o('4@quarkus', '.'));
    s += h.win(96, 490, 1088, 120, 'Temporal', 'code', o('2@kotlin', '2@temporal 6@temporal')) + part([0, 1, 2, 3, 4, 5, 6].map(function (i) { var x = 150 + i * 90; return (i ? '<path d="M' + (x - 74) + ',576 H' + (x - 16) + '" stroke="#8793AC" stroke-width="2.4"/>' : '') + '<circle cx="' + x + '" cy="576" r="13" fill="#EAF1E8" stroke="' + k.GREEN + '" stroke-width="1.8"/>' + k.tick(x, 576); }).join(''), KP(o('2@alive'))) + h.b(1158, 584, 'each run stays alive', o('2@alive'), 'end');
    s += h.tag('A pair: the least new work', 900, 134, o('3@least', '3@least 3@pair'));
    return { s: s };
  };
  S[13] = function () {
    var s = h.paper(96, 112, 520, 250, 'Other choices', C.sand, o(0, '1@choices')) + h.row(96, 220, 520, 'Koog, from JetBrains', 'Kotlin first', o('2@koog', '.')) + h.row(96, 290, 520, 'Spring AI', 'Spring Boot', o('3@spring', '.')), X = 664, W = 520;
    s += h.tag('Check the versions', X + W / 2, 134, o('4@versions', '.'));
    s += h.paper(X, 180, W, 182, 'langchain4j-agentic', h.RED, o('5@one', '5@module')) + h.b(X + 26, 284, '"experimental and is', o('5@experimental')) + h.b(X + 26, 320, 'subject to change"', o('5@experimental'));
    s += h.paper(X, 400, W, 182, 'The latest LangChain4j release?', C.plum, o('6@even', '6@disagree')) + h.row(X, 500, W, 'GitHub', '1.23.0', o('6@sources')) + h.row(X, 550, W, 'Some docs pages', 'older versions', o('6@disagree'));
    s += h.person('Max', 160, 530, 1.25, o(0, '7@pick'), {}) + h.card(270, 440, 346, ['Can your team run it?'], o('7@run', '.'), C.teal) + h.card(270, 522, 346, ['Can your team debug it?'], o('7@debug', '.'), C.teal);
    return { s: s };
  };
  S[14] = function () {
    var s = h.person('Max', 170, 330, 1.35, o(0, '1@max'), {}) + h.person(h.MATE, 170, 560, 1.35, o(0, '1@teammate'), {}, 'A teammate'), X = 290, W = 894;
    s += h.paper(X, 112, W, 420, 'First the job, then the choice', NAVY, o(0, '2@job 2@choice'));
    [['To learn', 'Your own loop', '3@learn', '3@own'], ['A mostly fixed workflow, in Python', 'LangGraph', '4@fixed', '4@langgraph'], ['Work on files and code', 'Claude Agent SDK', '5@files', '5@claude']].forEach(function (q, i) { var y = 236 + i * 112; s += h.row(X, y, W, q[0], '', o('2@job', q[2])) + h.ar('M' + (X + 470) + ',' + (y - 8) + ' H' + (X + 560), [X + 572, y - 8], o(q[3])) + h.b(X + 610, y, q[1], o(q[3])); });
    s += h.tag('You see every message', X + 730, 284, o('3@message', '.'));
    return { s: s };
  };
  S[15] = function () {
    var s = h.person('Max', 150, 270, 1.35, o(0, '1@agent'), {}) + h.card(250, 130, 330, ['The agent moves money'], o(0, '1@money'), h.RED) + h.card(250, 220, 330, ['Each step needs a record'], o('1@record', '.'), h.RED);
    s += h.win(640, 112, 544, 230, 'Temporal', 'code', o(0, '2@temporal')) + h.card(670, 190, 216, ['Your own loop'], o('2@own', '2@own 8@loop')) + h.txt(908, 228, 'or', o('2@framework')) + h.card(954, 190, 204, ['A framework'], o('2@framework', '2@framework 3@framework 8@loop')) + h.tag('Any loop for the job', 912, 300, o('8@any', '.'));
    var X = [96, 468, 840], T = [['A durable run', 'survives a crash', '5@run'], ['Approvals', 'a person says yes, in code', '6@person'], ['Tests', 'check the results', '7@tests']];
    s += h.tag('Three things make it reliable', 640, 400, o('4@three', '.'));
    T.forEach(function (q, i) { s += h.card(X[i], 450, 344, [q[0], q[1]], o(q[2], '. 9@' + ['durable', 'approvals', 'tests'][i]), C.teal) + h.badge(X[i] + 310, 480, 1, o(q[2])); });
    s += h.tag('Under your own control', 640, 600, o('9@control', '.'));
    return { s: s };
  };
  S[16] = function () {
    var a = h.A(70, -30), s = h.flat({ wire: o('2@see', ''), lamp: '1@framework' }) + h.person('Max', a[0], a[1], 1.42, o(0, '1@framework'), {}, 0) + h.tag('Max', 190, 610, o(0, '')) + h.tag('He sees the wires', 366, 610, o('2@see', '.')), X = 690, W = 494;
    s += h.paper(X, 112, W, 490, 'The rules of Max', NAVY, o(0, ''));
    [['One feature that you need', '2@feature'], ['You see what it sends', '2@sends'], ['Start with your own loop', '3@own'], ['Log the exact request', '4@log'], ['Each write after the pause', '5@write'], ['Approvals, durability, tests: yours', '6@approvals']].forEach(function (q, i) { s += h.row(X, 222 + i * 68, W, q[0], '', o(q[1], '.')); });
    return { s: s };
  };
  S[17] = function () {
    var P = tok.d('$') + ' uv run python w09/langgraph_approval.py', s = h.person('Max', 160, 330, 1.4, o(0), {}) + h.code(270, 112, 914, 'The lab', [[P, 0, '2@run'], [P + ' no', 0, '2@run']], o(0, '1@lab'), 50);
    s += h.paper(270, 340, 560, 200, 'The output', C.teal, o(0, '')) + [1, 2].map(function (n, i) { var y = 444 + i * 52; return part(k.hi(282, y - 8, 536) + k.mono(296, y, 'approve node starts (run ' + n + ')'), Object.assign({}, o('2@count', '2@count 2@times'), { cls: 'code', wait: k.when(2, '@count') + i * 500 })); }).join('');
    s += h.tag('Why two times?', 1010, 440, o('2@explain', '.'));
    return { s: s };
  };
})();
