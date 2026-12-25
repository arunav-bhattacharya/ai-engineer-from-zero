/* Steps 9 to 16 */
(function () {
  var k = KIT, S = k.S, t = k.w6, L = t.L, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, KP = t.KP, at = t.at, R = t.ROOM;

  // step 9: the check in code
  S[9] = function () {
    var s = '';
    s += t.model(190, 250, 1.1, 'n9', { on: 0, now: ['2@model', '5@model'] }, 'Model') + t.card(330, 118, 300, ['Reply', 'We will refund you.'], { on: 2, now: ['2@promise', '5@text'], wait: '@write' }, '#7FA287');
    s += t.tag(0, 276, 'Only text', { on: 2, now: ['2@cannot'], wait: '@cannot' }, { left: 330 }) + t.note(330, 240, 'Example reply', { on: 2, wait: '@write' });
    s += part('<rect class="hl" x="683" y="161" width="214" height="174" rx="18"/>' + k.win(690, 168, 200, 160, 'Your code', 'code', '#E7F0F0') + text(790, 284, 'check', { a: 'middle', s: t.bold }), KP({ on: 3, now: ['3@code', '3@check', '4@code'], wait: '@code' })) + t.go('M300,310 H664', [676, 310], { on: 3, wait: '@check' });
    s += part('<rect class="hl" x="1000" y="170" width="184" height="150" rx="14"/>' + k.dev('bank', 1092, 246, 1.4), KP({ on: 1, now: ['1@refund', '3@money'], wait: '@refund' })) + t.tag(1092, 346, 'Account', { on: 1, wait: '@refund' });
    s += t.go('M904,250 H986', [1000, 250], { on: 3, off: '5@no', wait: '@moves' });
    s += t.card(600, 410, 584, ['Does this bill have the right to a refund?'], { on: 4, now: ['4@asks'], wait: '@asks' }) + t.go('M790,340 V384', [790, 398], { on: 4, wait: '@asks' }, NAVY, 90);
    s += part('<path d="M904,250 H930 M974,250 H1000" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="6 5"/>', KP({ on: 5, wait: '@no' })) + t.mark(952, 250, 'bad', { on: 5, wait: '@no' }) + t.tag(0, 528, 'No: no money leaves', { on: 5, now: ['5@leaves'], wait: '@no' }, { left: 600 });
    s += t.card(96, 410, 430, ['Must never happen', 'A refund without a reason'], { on: 1, now: ['1@never'], wait: '@never' }, RED);
    return { s: s };
  };

  // step 10: one request in three shapes
  S[10] = function () {
    var s = '', X = [96, 474, 852], W = 332, T = ['Claude', 'Chat Completions', 'Responses'], ON = [2, 3, 4], WD = ['@claude', '@chat', '@responses'], F = ['system', '', 'instructions'], Ls = ['messages', 'messages', 'input'];
    s += t.block(442, 580, 396, 50, 'Rules: never promise a refund', t.RULE, { on: 0, now: ['1@rules', '5@text'] });
    X.forEach(function (x, i) {
      var on = ON[i], w = WD[i], li = i === 1 ? ['system: rules', 'user', 'assistant', 'user'] : ['user', 'assistant', 'user'], y0 = i === 1 ? 222 : 268;
      s += t.paper(x, 112, W, 366, T[i], ['#8E6F7E', '#5E9698', '#5E86B0'][i], { on: i ? on : 1, wait: i ? w : '@interface', now: [on + w] });
      if (i !== 1) s += t.block(x + 24, 190, W - 48, 48, F[i], t.RULE, { on: on, wait: i ? '@instructions' : '@system', now: [on + (i ? '@instructions' : '@system')] });
      s += part('<rect x="' + (x + 24) + '" y="' + (i === 1 ? 190 : 254) + '" width="' + (W - 48) + '" height="' + (i === 1 ? 268 : 204) + '" rx="9" fill="#F6F8FC" stroke="#C3CAD8" stroke-width="1.4"/>' + text(x + 40, i === 1 ? 222 : 286, Ls[i], { c: 'k' }), KP({ on: on, wait: w }));
      li.forEach(function (n, j) { var r = n.indexOf('system') === 0; s += t.block(x + 40, (i === 1 ? 234 : 298) + j * 52, W - 80, 44, n, r ? t.RULE : n === 'user' ? t.USER : t.BOT, { on: on, wait: r ? '@first' : L(on, w) + 200 + j * 80, now: r ? ['3@first'] : [] }); });
    });
    s += t.go('M640,574 V550 H262 V500', [262, 486], { on: 5, wait: '@put' }, NAVY, -90) + t.go('M640,574 V500', [640, 486], { on: 5, wait: '@put' }, NAVY, -90) + t.go('M640,574 V550 H1018 V500', [1018, 486], { on: 5, wait: '@put' }, NAVY, -90);
    s += t.tag(0, 605, 'Helper in your code', { on: 5, now: ['5@helper'], wait: '@helper' }, { left: 96, icon: 'code' });
    return { s: s };
  };

  // step 11: the rules are gone in turn 2
  S[11] = function () {
    var s = '', row = function (y, n, o) { return part('<rect class="hl" x="89" y="' + (y - 7) + '" width="754" height="126" rx="14"/><rect class="sheet" x="96" y="' + y + '" width="740" height="112" rx="10"/>' + text(120, y + 64, n, t.B), KP(o)); };
    s += row(112, 'Turn 1', { on: 0 }) + row(248, 'Turn 2', { on: 1, wait: '@then' });
    s += t.block(220, 143, 230, 50, 'instructions', t.RULE, { on: 0, now: ['2@instructions'] }) + t.block(470, 143, 340, 50, 'first message', t.USER, { on: 0 });
    s += t.block(470, 279, 340, 50, 'number + new question', t.USER, { on: 1, now: ['1@number'], wait: '@number' });
    s += t.block(220, 279, 230, 50, 'no rules', t.EMPTY, { on: 3, off: 4, now: ['3@no'], wait: '@no' }, 1) + t.block(220, 279, 230, 50, 'instructions', t.RULE, { on: 4, now: ['4@instructions'], wait: '@instructions' }) + t.mark(450, 279, 'ok', { on: 4, wait: '@each' });
    s += part('<rect class="hl" x="913" y="105" width="278" height="262" rx="18"/>' + k.win(920, 112, 264, 248, 'OpenAI', 'serve', '#EDF1F8'), KP({ on: 1, now: ['1@openai'], wait: '@openai' })) + t.block(944, 184, 216, 50, 'keeps the chat', t.BOT, { on: 1, now: ['1@keep'], wait: '@keep' });
    s += t.go('M844,168 H900', [912, 168], { on: 1, wait: '@keep' }) + t.go('M844,304 H900', [912, 304], { on: 1, wait: '@number' });
    s += t.tag(0, 398, 'Only for one call', { on: 2, now: ['2@one'], wait: '@one' }, { left: 220 });
    s += t.card(96, 450, 480, ['Server on our computer', 'Ignored the number, gave no error'], { on: 5, now: ['5@ignored'], wait: '@server' }, RED) + t.go('M584,497 H650', [662, 497], { on: 6, wait: '@answer' }) + t.card(676, 450, 508, ['Its answer', 'About calendar dates, not about the bill'], { on: 6, now: ['6@calendar'], wait: '@answer' }, RED);
    s += t.note(96, 584, 'Real run: qwen3.5:4b', { on: 5, wait: '@server' });
    return { s: s };
  };

  // step 12: the stop reason
  S[12] = function () {
    var s = '', X = 96, W = 400, TX = 540, V = [['end_turn', 'Complete: its natural end', 3, '@end', GREEN], ['max_tokens', 'Cut off: it hit your limit', 4, '@max', RED], ['tool_use', 'It wants a tool to run', 5, '@tool', '#5E86B0'], ['refusal', 'It declined the request', 6, '@refusal', '#84749B']];
    s += t.paper(X, 112, W, 400, 'A reply', '#7FA287', { on: 0 }) + part('<path d="M122,212 H460 M122,248 H440 M122,284 H470 M122,320 H300" stroke="#C9D1DF" stroke-width="9" stroke-linecap="round"/>', KP({ on: 0 })) + part('<path d="M322,308 v26" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' + text(338, 329, 'stops here'), KP({ on: 1, wait: '@stop' }));
    s += part('<rect class="hl" x="108" y="398" width="376" height="90" rx="12"/><rect x="118" y="408" width="356" height="70" rx="9" fill="#F6F8FC" stroke="#8DA3C4" stroke-width="1.6"/>' + k.mono(138, 451, 'stop_reason'), KP({ on: 2, now: ['2@field', '7@field'], wait: '@stop' })) + t.plain(330, 451, '= why?', { on: 2, wait: '@why' });
    V.forEach(function (v, i) { s += t.ghost(TX, 112 + i * 104, 644, 88); });
    V.forEach(function (v, i) { var y = 112 + i * 104; s += part('<rect class="hl" x="' + (TX - 7) + '" y="' + (y - 7) + '" width="658" height="102" rx="14"/><rect class="sheet" x="' + TX + '" y="' + y + '" width="644" height="88" rx="10"/><path d="M' + TX + ',' + (y + 12) + ' v64" stroke="' + v[4] + '" stroke-width="5" stroke-linecap="round"/>' + k.mono(TX + 28, y + 52, v[0]) + text(TX + 224, y + 52, v[1]), KP({ on: v[2], wait: v[3], now: [v[2] + v[3]] })); });
    s += t.tag(296, 566, 'Read this first', { on: 7, now: ['7@read'], wait: '@read' }, { to: [296, 488] }) + t.note(TX, 566, 'The names in the Messages API of Claude', { on: 3, wait: '@end' });
    return { s: s };
  };

  // step 13: the thinking uses the limit
  S[13] = function () {
    var s = '', x0 = 96, W = 1088, bar = function (y, n, c, o) { return part('<rect class="hl" x="' + (x0 - 6) + '" y="' + (y - 6) + '" width="' + (W * n / 1024 + 12) + '" height="62" rx="12"/><rect x="' + x0 + '" y="' + y + '" width="' + W * n / 1024 + '" height="50" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/>', KP(o)); }, track = function (y, o) { return part('<rect x="' + x0 + '" y="' + y + '" width="' + W + '" height="50" rx="8" fill="#fff" stroke="#B9C1D0" stroke-width="1.6" stroke-dasharray="7 6"/>', KP(o)); };
    s += t.say(x0, 146, 'Your limit: 1,024 tokens', { on: 0 }) + track(178, { on: 0 });
    s += t.block(420, 112, 200, 42, 'hidden text', t.RULE, { on: 2, now: ['2@hidden', '3@hidden'], wait: '@hidden' }) + t.plain(636, 142, '+', { on: 2, wait: '@then' }) + t.block(664, 112, 160, 42, 'answer', t.BOT, { on: 2, now: ['2@answer', '3@answer'], wait: '@answer' }) + t.tag(0, 134, 'one limit for both', { on: 3, now: ['3@together'], wait: '@together' }, { left: 850 });
    s += bar(178, 85, t.BOT, { on: 4, now: ['4@words'], wait: '@model' }) + t.plain(204, 212, 'answer: about 76 words', { on: 4, wait: '@seventy' }) + t.tag(0, 266, 'stop_reason: end_turn', { on: 4, now: ['4@natural'], wait: '@natural' }, { left: x0 });
    s += t.say(x0, 346, 'The same limit, with hidden text', { on: 5, wait: '@next' }) + track(366, { on: 5, wait: '@next' }) + bar(366, 1024, t.RULE, { on: 5, now: ['5@all'], wait: '@used' }) + t.plain(640, 399, '1,024 tokens of hidden text', { on: 5, wait: '@used' }, 'middle');
    s += t.block(x0, 450, 340, 60, 'answer: empty', t.EMPTY, { on: 6, now: ['6@empty'], wait: '@answer' }, 1) + t.tag(0, 480, 'after about 17 seconds', { on: 6, now: ['6@seventeen'], wait: '@seventeen' }, { left: 480 }) + t.tag(0, 480, 'stop_reason: max_tokens', { on: 6, now: ['6@max'], wait: '@stop' }, { left: 790 });
    s += part('<rect class="hl" x="89" y="313" width="654" height="294" rx="18"/>' + k.win(96, 320, 640, 280, 'Chat of Sam', 'chat', '#EDF1F8') + '<rect x="300" y="388" width="412" height="60" rx="12" fill="' + t.USER[0] + '"/>' + text(320, 425, 'Why did my bill go up?'), KP({ on: 0, off: '5@next', now: [] })) + part('<rect class="hl" x="114" y="482" width="312" height="82" rx="14"/><rect x="120" y="488" width="300" height="70" rx="12" fill="' + t.BOT[0] + '"/>' + text(142, 530, '(empty)'), KP({ on: 1, off: '4@words', wait: '@empty', now: ['1@empty'] })) + part('<rect x="120" y="488" width="480" height="70" rx="12" fill="' + t.BOT[0] + '"/><path d="M144,512 H560 M144,534 H470" stroke="#9DB8A2" stroke-width="9" stroke-linecap="round"/>', KP({ on: 4, off: '5@next', wait: '@words' })) + t.person(960, 430, 1.9, k.CAST.Sam, { on: 0, off: '5@next', now: [] }) + t.tag(960, 556, 'Sam', { on: 0, off: '5@next', now: [] });
    s += t.note(x0, 572, 'Real runs on our computer: qwen3.5:4b, the middle of seven', { on: 5, wait: '@next' });
    return { s: s };
  };

  // step 14: two sheets
  S[14] = function () {
    var s = '', W = 520, X = [96, 664], r = function (i, y, a, o, c) { return part('<rect class="hl" x="' + (X[i] + 14) + '" y="' + (y - 6) + '" width="' + (W - 28) + '" height="72" rx="12"/><rect x="' + (X[i] + 20) + '" y="' + y + '" width="' + (W - 40) + '" height="60" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"/>' + text(X[i] + 42, y + 38, a[0], t.B) + text(X[i] + W - 42, y + 38, a[1], { a: 'end' }), KP(o)); };
    s += t.block(X[0], 118, W, 58, 'Stays the same', t.RULE, { on: 0, now: ['1@same', '2@stays'] }) + t.block(X[1], 118, W, 58, 'Changes in each call', t.DATA, { on: 1, now: ['1@changes', '4@changes'], wait: '@other' });
    s += t.model(X[0] + W / 2, 300, 1.2, 'n14', { on: 0, off: '3@job', now: [] }) + t.person(X[1] + W / 2, 350, 1.6, k.CAST.Sam, { on: 0, off: '4@user', now: [] });
    s += t.tag(X[0] + W / 2, 482, 'System prompt', { on: 2, now: ['2@system'], wait: '@system' });
    s += r(0, 196, ['Job', 'support assistant'], { on: 3, now: ['3@job'], wait: '@job' }, t.RULE) + r(0, 274, ['Rules', 'never promise a refund'], { on: 3, now: ['3@rules'], wait: '@rules' }, t.RULE) + r(0, 352, ['Form', 'two short sentences'], { on: 3, now: ['3@form'], wait: '@form' }, t.RULE);
    s += t.tag(X[1] + W / 2, 482, 'Message of the user', { on: 4, now: ['4@message'], wait: '@message' }) + r(1, 352, ['Question', 'How much do I owe?'], { on: 4, now: ['4@user'], wait: '@user' }, t.USER);
    s += r(1, 196, ['Money to pay', 'for this user'], { on: 5, now: ['5@money'], wait: '@money' }, t.DATA) + r(1, 274, ['Date of today', 'for this day'], { on: 5, now: ['5@date'], wait: '@date' }, t.DATA);
    s += t.tag(640, 566, 'One place for each text', { on: 5, wait: '@today' });
    return { s: s };
  };

  // step 15: the cache
  S[15] = function () {
    var s = '', x0 = 96, sys = 700, d = 130, q = 160, Y = [160, 408], bar = function (y, v, c, o) { return part('<rect x="300" y="' + (y - 18) + '" width="' + v * 330 + '" height="36" rx="6" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/>', KP(o)); };
    s += t.say(x0, 142, 'Data beside the question', { on: 0 }) + t.block(x0, Y[0], sys, 60, 'system prompt', t.RULE, { on: 0, now: ['2@start'] }) + t.block(x0 + sys + 10, Y[0], d, 60, 'data', t.DATA, { on: 0, now: ['3@data'] }) + t.block(x0 + sys + d + 20, Y[0], q, 60, 'question', t.USER, { on: 0 });
    s += part('<path d="M96,232 v10 H796 v-10" fill="none" stroke="' + GREEN + '" stroke-width="2.4"/>', KP({ on: 2, wait: '@keep' })) + t.tag(446, 268, 'the same start: kept in the cache', { on: 2, now: ['2@cache', '4@same'], wait: '@cache' });
    s += part('<rect class="hl" x="89" y="381" width="1102" height="214" rx="18"/>' + k.win(96, 388, 1088, 200, 'Server', 'serve', '#EDF1F8'), KP({ on: 2, wait: '@server', off: '5@put', now: ['2@server'] })) + t.say(130, 520, 'Cache', { on: 2, off: '5@put', wait: '@cache', now: ['2@cache'] }) + t.block(230, 482, 560, 62, 'system prompt', t.RULE, { on: 2, off: '5@put', wait: '@cache', now: ['4@start'] }) + t.plain(820, 520, 'ready for the next call', { on: 4, off: '5@put', wait: '@start' }) + t.say(x0, 330, 'One call', { on: 4, wait: '@call' }) + bar(322, .6, t.BOT, { on: 4, wait: '@six' }) + t.plain(300 + 198 + 16, 330, 'about 0.6 seconds', { on: 4, wait: '@six' });
    s += t.say(x0, 398, 'Data on top', { on: 5, wait: '@data' }) + t.block(x0, Y[1] + 4, d, 60, 'data', t.DATA, { on: 5, now: ['5@data', '6@changed'], wait: '@data' }) + t.block(x0 + d + 10, Y[1] + 4, sys, 60, 'system prompt', t.RULE, { on: 5, wait: '@system' }) + t.block(x0 + sys + d + 20, Y[1] + 4, q, 60, 'question', t.USER, { on: 5, wait: '@system' });
    s += part('<path d="M96,484 v10 H1106 v-10" fill="none" stroke="' + RED + '" stroke-width="2.4"/>', KP({ on: 6, wait: '@changed' })) + t.tag(446, 524, 'a new start: the server reads all of it', { on: 7, now: ['7@everything'], wait: '@read' });
    s += t.say(x0, 584, 'One call', { on: 5, wait: '@data' }) + bar(576, 2, t.DATA, { on: 7, wait: '@two' }) + t.plain(300 + 660 + 16, 584, 'about 2 seconds', { on: 7, wait: '@two' });
    s += t.note(x0, 636, 'Real runs on our computer: qwen3.5:4b, system prompt of about 1,200 tokens', { on: 4, wait: '@call' });
    return { s: s };
  };

  // step 16: all of it one more time
  S[16] = function () {
    var s = t.room({ on: 0 }), sam = at(R, 44, -34), X = 700, W = 484;
    s += t.desk(R, t.DOC2, { on: 0, now: ['2@doctor'] }) + t.desk(R, null, { on: 0 }) + t.file(R, { on: 0, now: ['2@file'] });
    s += t.fig(R, 44, -34, { on: 0, now: ['1@sam'] }, Object.assign({ flip: 1 }, k.CAST.Sam)) + t.tag(sam[0], sam[1] + 34, 'Sam', { on: 0, now: ['1@sam'] });
    s += part(k.msg(0, 112, 'What is my name, and when is my bill due?', { right: X + W }).s, KP({ on: 1, wait: '@what' }));
    s += t.block(X, 184, 270, 48, 'the rules', t.RULE, { on: 3, now: ['3@rules'], wait: '@rules' }) + t.block(X, 242, 270, 48, 'the full list', t.BOT, { on: 3, now: ['3@list', '5@sent'], wait: '@full' }) + t.block(X, 300, 270, 48, 'the new question', t.USER, { on: 3, now: ['3@question'], wait: '@new' });
    s += t.go('M980,266 H1010', [1024, 266], { on: 4, wait: '@reads' }) + t.model(1106, 256, .82, 'n16', { on: 4, now: ['4@model', '5@model'], wait: 0 }, 'Model');
    s += part('<rect class="hl" x="' + (X - 6) + '" y="378" width="' + (W + 12) + '" height="88" rx="16"/><rect x="' + X + '" y="384" width="' + W + '" height="76" rx="14" fill="' + t.BOT[0] + '"/>' + text(X + 20, 416, 'You are Sam,') + text(X + 20, 446, 'and your bill is due on the 20th.'), KP({ on: 4, now: ['4@you'], wait: '@you' }));
    s += t.tag(0, 494, 'Your code sent it', { on: 5, now: ['5@code'], wait: '@code' }, { left: X, icon: 'code' });
    s += t.card(X, 536, W, ['Try it now: two calls', 'The full list, then only the question'], { on: 6, now: ['6@try'], wait: '@try' }, GREEN);
    return { s: s };
  };
})();
