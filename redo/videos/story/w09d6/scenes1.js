/* Steps 2 to 8: the issue and the log, what a framework packs, the flat (one time), the graph with its pause, the step that starts again, the repair.
   The run of step 8 is real: labs/w09/message_twice.py with LangGraph 1.3.3. */
(function () {
  var k = KIT, S = k.S, t = k.g, h = k.h, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', B = t.B, C = k.tokd, MAX = k.CAST.Max;

  // step 2: the issue, the one line of code, and the log of one run
  S[2] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, y = function (i) { return 438 + i * 40; };
    s += part(k.halo(1080, 284, 42, 18) + k.draw('Figure', 1080, 284, 1.7, MAX) + label(1080, 316, 'Max'), { on: 0, now: ['1@max', '2@he'] });
    s += w.issue(X, 106, 480, 218, 'The app asks two times', 95, { on: 0, now: ['1@issue'] }, { repo: 'bill-app / agent', by: 'this morning' }) + w.comment(X + 16, 236, 448, 'support', [['One yes, two messages', 'Paid?', { on: 1, now: [], wait: '@message' }, '#8E4636']], { on: 1, wait: '@second' });
    s += t.duo(606, 120, 366, 'In the code: 1 time', 'send_message(...)', { on: 2, now: ['2@line', '6@line'], wait: '@code' }, '#7FA487', 0, { on: 2, wait: '@one' }) + t.duo(606, 226, 366, 'In the log: 2 times', 'Something runs it again', { on: 5, now: ['5@log', '6@two'], wait: '@log' }, RED, 0, { on: 6, wait: '@runs' });
    s += t.term(X, 344, 1088, 270, 'Terminal: agent.log', { on: 3, now: ['3@log'], wait: 0 });
    [['message    Pay $84.20 to City Power?', 3, '@log', ['3@message']], ['pause      waits for the customer', 3, '@waits', ['3@waits']], ['answer     yes', 4, '@yes', ['4@yes']], ['<tspan fill="#FFA39A">message    Pay $84.20 to City Power?</tspan>', 4, '@message', ['4@message']], ['payment    $84.20, one time.  errors: 0', 5, '@log', ['5@error', '5@money']]].forEach(function (l, i) { s += t.cmd(X + 12, y(i) - 8, 1064, l[0], { on: l[1], now: l[3], wait: l[2] }, i === 3); });
    s += t.note(1184, 639, 'A made-up log in the form of our test', { on: 3, wait: '@run' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 3: the parts fall into the box
  S[3] = function () {
    var P = { x: 384, y: 318, rx: -7, ry: 13 }, W = 576, F = { d: 46, r: 16, fs: 25 }, it = [['l', 'The loop', 'blue', 1, '@loop', -72, 'restart'], ['c', 'Keeps the chat', 'sky', 4, '@chat', -4, 'message'], ['w', 'Waits for a person', 'violet', 4, '@stop', 64, 'clock'], ['s', 'Saves the work', 'mint', 5, '@saves', 132, 'backup'], ['r', 'Records each call', 'white', 5, '@records', 200, 'log']];
    var d = k.d3({ id: 'k3', P: P, W: W, H: 440, g: { d: 90 }, title: 'Framework', o: { on: 3 }, cam: [2400, '30% 40%'], items: it.map(function (q) { return { k: q[0], t: k.signed(q[6], q[1], 32), w: 480, h: 56, c: q[2], f: F, x: 0, y: q[5] - 28, z: -12, up: 170, path: [[q[3] === 1 ? 3 : q[3], 'drop', L(q[3] === 1 ? 3 : q[3], q[3] === 1 ? '@loop' : q[4], 0), 720]].concat(q[3] === 1 ? [[6, 'hop', L(6, '@parts', 0)]] : []) }; }) });
    var s = d.s, bx = function (x, y, W, H, n, o, c, g) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="15"/><rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/>' + k.known(g, x + W / 2 - k.tw2(n, 24, 650) / 2 - 3, y + H / 2, 34) + k.text(x + W / 2 + 22, y + H / 2 + 9, n, { a: 'middle', s: w.bold }), w.KP(o)); };
    // sentences 1 and 2: the loop itself, before the framework comes
    s += bx(110, 270, 180, 90, 'Model', { on: 0, off: 3, now: ['1@model'] }, t.PLUM, 'llm') + bx(480, 270, 180, 90, 'Your code', { on: 1, off: 3, now: ['1@code'], wait: '@tool' }, t.SKY, 'source');
    s += w.ar('M200,262 C200,176 570,176 570,248', [570, 260], { on: 1, off: 3, now: ['1@asks'], wait: '@asks' }, NAVY, { a: 90 }) + t.mid(385, 182, 'asks for a tool', { on: 1, off: 3, wait: '@asks' }) + w.ar('M570,368 C570,454 200,454 200,382', [200, 370], { on: 1, off: 3, now: ['1@runs'], wait: '@runs' }, GREEN, { a: -90 }) + t.mid(385, 466, 'gives the result', { on: 1, off: 3, wait: '@runs' });
    s += t.duo(720, 116, 464, 'An agent = a model in a loop', 'It asks, and your code runs the tool', { on: 0, now: ['1@agent', '1@loop'] }, '#8DA3C4', 0, { on: 1, wait: '@asks' }) + t.duo(720, 222, 464, 'Your own loop', 'About 50 lines of code', { on: 2, now: ['2@yourself', '2@fifty'], wait: '@write' }, '#7FA487', 0, { on: 2, wait: '@fifty' });
    s += t.duo(720, 328, 464, 'A framework', 'The loop, and more parts around it', { on: 3, now: ['3@framework'], wait: 0 }, NAVY, 0, { on: 3, wait: '@more' }) + t.duo(720, 434, 464, 'Somebody else decided', 'How each part works', { on: 6, now: ['6@somebody'], wait: '@somebody' }, RED, 0, { on: 6, wait: '@work' });
    return { s: s, dy: 2, go: d.go };
  };

  // step 4: the flat, one time. The lamp goes on and off, and its wire is in the wall
  S[4] = function () {
    var s = h.flat({ lamp: '3@lamp', chair: '2@sit', table: '2@eat' });
    s += h.fig('Max', h.A(-44, 28)[0], h.A(-44, 28)[1], h.F, { on: 0, now: ['1@max'] }, {}) + h.evening(k.CAST.Max, { on: 3, off: '5@if', wait: '@evening' }, { on: 3, off: '5@if', wait: '@lamp' }) + h.wires({ on: 4, now: ['4@wires'], wait: '@wires' });
    s += w.tag('Sit', 330, 366, { on: 2, off: 3, now: ['2@sit'], wait: '@sit' }) + w.tag('Eat', 330, 492, { on: 2, off: 3, now: ['2@eat'], wait: '@eat' }) + w.tag('Sleep', 560, 440, { on: 2, off: 3, now: ['2@sleep'], wait: '@sleep' });
    s += part(k.draw('HomeHouse', 690, 622, 1.25, {}), w.KP({ on: 5, now: [], wait: '@builds' }));
    s += t.duo(790, 130, 394, 'A flat with furniture', 'He rents it', { on: 1, now: ['1@flat'], wait: '@flat' }, '#8DA3C4', 0, { on: 1, wait: '@rents' }) + t.duo(790, 236, 394, 'Ready on the first day', 'It saves weeks of work', { on: 2, now: ['2@day'], wait: '@day' }, '#7FA487', 0, { on: 2, wait: '@saves' });
    s += t.duo(790, 342, 394, 'The lamp goes on and off', 'The wire is in the wall. Where?', { on: 3, now: ['3@lamp', '4@wall'], wait: '@lamp' }, RED, 0, { on: 4, wait: '@wires' }) + t.duo(790, 448, 394, 'His own house', 'He knows each wire, after a year', { on: 5, now: ['5@house'], wait: '@builds' }, '#84749B', 0, { on: 5, wait: '@knows' });
    return { s: s, go: { 3: function (mv) { h.flicker(mv, k.when(3, '@lamp', 0)); }, 4: function (mv) { k.fly('lampL', mv, [[0, [0, 0], 1]]); }, 5: function (mv) { k.fly('lampL', mv, [[0, [0, 0], 1]]); } } };
  };

  // step 5: the parts get their real names
  S[5] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 370, X + 700];
    s += t.grid(X, 110, W, 54, 84, CC, [['In the flat', { on: 0 }], ['In the code', { on: 1, wait: '@framework' }], ['For example', { on: 1, wait: '@like' }]], [
      [['The furniture', { on: 1, wait: '@flat' }], ['The parts', { on: 2, now: ['2@parts'], wait: '@parts' }, B, 310], ['Loop, pause, record', { on: 2, now: ['2@loop'], wait: '@loop' }]],
      [['The wires in the wall', { on: 1, wait: '@flat+200' }], ['The hidden choices', { on: 3, now: ['3@choices'], wait: '@choices' }, B, 310], ['A step that runs again', { on: 4, now: ['4@step'], wait: '@step' }]],
      [['Your own house', { on: 1, wait: '@flat+400' }], ['Your own loop', { on: 5, now: ['5@build'], wait: '@build' }, B, 310], ['You know each line', { on: 5, wait: '@yourself' }]]], { on: 0 });
    s += t.duo(X, 454, 532, 'Another hidden choice', 'A text that goes to the model', { on: 4, now: ['4@text'], wait: '@text' }, RED, 0, { on: 4, wait: '@model' }) + t.duo(652, 454, 532, 'Look into the walls', 'Before you move in', { on: 5, now: ['5@look'], wait: '@look' }, NAVY, 0, { on: 5, wait: '@before' });
    return { s: s, dy: 12 };
  };

  // step 6: the graph, and the saver under it
  S[6] = function () {
    var T = { rx: -11 }, at = function (x, y) { return Object.assign({ x: x, y: y || 238, z: 0 }, T); }, s = '', F = { d: 50, r: 18, fs: 28 };
    var d = k.d3({ id: 'k6', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'a', t: 'Send and wait', sub: 'One message, one pause', w: 360, h: 116, c: 'violet', f: F, at: at(420), up: 130, path: [[1, 'drop', L(1, '@app', 0), 760], [2, 'hop', L(2, '@step', 0)], [5, 'hop', L(5, '@first', 0)]] },
      { k: 'b', t: 'Pay', sub: '$84.20', w: 300, h: 116, c: 'blue', f: F, at: at(890), up: 130, path: [[1, 'drop', L(1, '@max', 0), 760], [2, 'hop', L(2, '@next', -200)], [5, 'hop', L(5, '@second', 0)]] },
      { k: 'c', t: k.signed('backup', 'Copy 1', 28), w: 190, h: 60, c: 'mint', f: { d: 30, r: 16, fs: 24 }, at: at(420, 392), up: 100, path: [[3, 'drop', L(3, '@saves', 0), 640], [4, 'hop', L(4, '@go', 0)]] },
      { k: 'd', t: k.signed('backup', 'Copy 2', 28), w: 190, h: 60, c: 'mint', f: { d: 30, r: 16, fs: 24 }, at: at(890, 392), up: 100, path: [[3, 'drop', L(3, '@work', 0), 640]] }] });
    s += part(k.logo('langgraph', 124, 128, 40) + k.text(160, 137, 'LangGraph', { s: 'font-weight:650' }), t.KP({ on: 0, now: ['1@langgraph'] })) + part(label(880, 128, 'An agent as a graph'), { on: 1, now: ['1@graph'], wait: '@graph' }) + d.s;
    s += t.ar('M620,238 H716', [728, 238], { on: 2, now: ['2@arrow'], wait: '@arrow' }) + t.txt(96, 402, 'Checkpointer', { on: 3, now: ['3@checkpointer'], wait: '@checkpointer' }, B);
    s += t.duo(96, 462, 340, 'It can stop', 'And wait for 3 days', { on: 4, now: ['4@stop'], wait: '@stop' }, '#8DA3C4', 0, { on: 4, wait: '@three' }) + t.duo(470, 462, 340, 'Step 1', 'Sends, waits for the yes', { on: 5, now: ['5@sends'], wait: '@first' }, '#84749B', 0, { on: 5, wait: '@waits' }) + t.duo(844, 462, 340, 'Step 2', 'Pays', { on: 5, now: ['5@pays'], wait: '@second' }, NAVY, 0, { on: 5, wait: '@pays' });
    return { s: s, dy: 12, go: d.go };
  };

  // step 7: the lines of one step as blocks. The marker jumps from the pause to the first line
  S[7] = function () {
    var P = { x: 400, y: 286, rx: -7, ry: 13 }, F = { d: 46, r: 16, fs: 26 }, m = function (i) { return v.on(P, { x: -238, y: -56 + i * 86, z: 26 }); }, J = v.on(P, { x: -330, y: 20, z: 120 }), b = L(2, '@starts', 0);
    var d = k.d3({ id: 'k7', P: P, W: 600, H: 340, g: { d: 84 }, title: 'Step 1: send and wait', cam: [2400, '32% 40%'], items: [
      { k: 'a', t: '1. send the message', w: 420, h: 66, c: 'violet', c2: 'clay', f: F, x: 36, y: -56, z: -12, path: [[0], [3, 'hop', L(3, '@first', 0), 760, 0, 1]] },
      { k: 'b', t: '2. pause: wait for the yes', w: 420, h: 66, c: 'sky', c2: 'mint', f: F, x: 36, y: 30, z: -12, path: [[0], [4, 'hop', L(4, '@answer', 0), 760, 0, 1]] },
      { k: 'c', t: '3. go on', w: 420, h: 66, c: 'white', f: F, x: 36, y: 116, z: -12, path: [[0], [4, 'hop', L(4, '@not', 0)]] },
      { k: 'm', t: '', w: 44, h: 44, c: 'blue', f: { d: 20, r: 22 }, at: m(1), path: [[0]] }],
      more: { 0: function () { v.move('k7m', false, [[0, m(1)]]); }, 1: function () { v.move('k7m', false, [[0, m(1)]]); }, 2: function (mv) { v.move('k7m', mv, [[0, m(1)], [b, m(1), v.IO], [b + 420, J, v.IO], [b + 900, m(0)]]); }, 3: function () { v.move('k7m', false, [[0, m(0)]]); },
        4: function (mv) { var e = L(4, '@pause', 0), g = L(4, '@not', 0); v.move('k7m', mv, [[0, m(0)], [e, m(0), v.IO], [e + 600, m(1), v.IO], [Math.max(g, e + 700), m(1), v.IO], [Math.max(g, e + 700) + 600, m(2)]]); }, 5: function () { v.move('k7m', false, [[0, m(2)]]); }, 6: function () { v.move('k7m', false, [[0, m(2)]]); }, 7: function () { v.move('k7m', false, [[0, m(2)]]); } } });
    var s = d.s;
    s += t.duo(760, 116, 424, 'You think', 'It goes on at line 2', { on: 1, now: ['1@where'], wait: '@where' }, '#8DA3C4', 0, { on: 2, wait: '@line' }) + t.duo(760, 222, 424, 'LangGraph', 'Starts the step at line 1', { on: 2, now: ['2@langgraph'], wait: '@langgraph' }, RED, 0, { on: 2, wait: '@starts' }) + t.duo(760, 328, 424, 'Messages: 2', 'The first line ran two times', { on: 3, now: ['3@second'], wait: '@out' }, RED, t.BAD, { on: 3, wait: '@second' });
    s += t.duo(96, 482, 532, 'Not a fault: it is in the documents', '“The node restarts from the beginning”', { on: 5, now: ['5@documents'], wait: '@fault' }, '#7FA487', 0, { on: 5, wait: '@clearly' }) + t.duo(652, 482, 532, 'A line that pays, in this place', 'Also runs two times', { on: 6, now: ['6@pays', '6@two'], wait: '@pays' }, RED, 0, { on: 6, wait: '@two' });
    return { s: s, dy: 2, go: d.go };
  };

  // step 8: the pull request and the count
  S[8] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088, row = function (i, sign, tx, o) { var y = 166 + i * 44, add = sign === '+'; return part('<rect class="hl" x="' + (X + 16) + '" y="' + (y - 4) + '" width="' + (W - 32) + '" height="42" rx="8"/><rect x="' + (X + 20) + '" y="' + y + '" width="' + (W - 40) + '" height="34" rx="6" fill="' + (add ? '#E3F3E9' : '#F9E6E0') + '"/>' + k.mono(X + 36, y + 25, sign + '  ' + tx), t.KP(o)); };
    s += w.pr(X, 98, W, 244, 'Send in a step of its own', 96, { on: 0, now: ['1@two'] });
    [['-', 'graph:  send_and_wait  ->  pay', 1, '@first', []], ['+', 'graph:  send  ->  wait  ->  pay', 1, '@makes', ['1@steps']], ['+', 'send:   sends the message', 2, '@sends', ['2@sends']]].forEach(function (r, i) { s += row(i, r[0], r[1], { on: r[2], now: r[4], wait: r[3] }); });
    s += t.term(X, 348, W, 168, 'Terminal', { on: 3, now: ['4@runs'], wait: '@again' }) + w.typ('ty8', X + 12, 412, W - 24, '$ uv run python message_twice.py', { on: 3, now: [], wait: '@again' }, L(3, '@again', 0) + 200, 44) + t.cmd(X + 12, 448, W - 24, '<tspan fill="#FFA39A">send and wait in one step : ... messages before the yes: 1, after it: 2</tspan>', { on: 4, now: ['4@old'], wait: '@old' }, 1) + t.cmd(X + 12, 488, W - 24, 'send in a step of its own : ... messages before the yes: 1, after it: 1', { on: 4, now: ['4@new'], wait: '@new' });
    s += t.duo(X, 526, 532, 'Before a pause: change nothing', 'Do not send, do not pay', { on: 5, now: ['5@rule', '5@nothing'], wait: '@rule' }, NAVY, 0, { on: 5, wait: '@nothing' }) + t.duo(652, 526, 532, 'Not possible? Use a key', 'Your code skips the second one', { on: 6, now: ['6@key', '6@skips'], wait: '@key' }, '#7FA487', 0, { on: 6, wait: '@skips' });
    s += part(label(640, 315, 'After the yes, only “wait” starts again'), { on: 3, off: 4, now: ['3@only'], wait: '@only' });
    s += t.note(1184, 656, 'Our run with LangGraph 1.3.3, lines shortened', { on: 4, wait: '@old' }, 'end');
    return k.typed({ s: s, dy: 0 }, 6);
  };
})();
