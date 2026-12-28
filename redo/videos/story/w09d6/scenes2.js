/* Steps 9 to 16: the text of the library, the libraries of OpenAI and Anthropic, Java and Kotlin, what stays with you, the choice, dos and don'ts, the whole way.
   The text of the handoff is from the source of openai-agents (handoffs/__init__.py). The counts of step 9: labs/w09/hidden_tool.py, qwen3.5:4b. */
(function () {
  var k = KIT, S = k.S, t = k.g, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd;
  var brand = function (name, x, y, tx, o) { return part((name ? k.logo(name, x + 20, y - 9, 40) : '') + text(x + (name ? 54 : 0), y, tx, B), KP(o)); };
  var lines = function (X, Y, W, a) { return a.map(function (l, i) { return t.src(X + 12, Y + i * 38, W - 24, i + 1, l[0], { on: l[1], now: l[3] || [], wait: l[2] }); }).join(''); };

  // step 9: the full request as a box of glass, with one tool that nobody in the team wrote
  S[9] = function () {
    var F = { d: 44, r: 16, fs: 25 }, s = '', d = k.d3({ id: 'k9', P: { x: 392, y: 290, rx: -7, ry: 13 }, W: 592, H: 376, g: { d: 86 }, title: 'The full request to the model', cam: [2400, '32% 40%'], items: [
      { k: 'i', t: k.signed('prompt', 'Your instruction', 32), w: 500, h: 60, c: 'white', f: F, x: 0, y: -92, z: -12, path: [[0]] },
      { k: 'q', t: k.signed('question', 'The question of the customer', 32), w: 500, h: 60, c: 'white', f: F, x: 0, y: -18, z: -12, path: [[0]] },
      { k: 't', t: k.signed('tool', 'Your tool: get_bill', 32), w: 500, h: 60, c: 'sky', f: F, x: 0, y: 56, z: -12, path: [[0], [3, 'hop', L(3, '@tool', 300)]] },
      { k: 'h', t: k.signed('tool', 'transfer_to_refunds', 32), w: 500, h: 60, c: 'violet', f: F, x: 0, y: 130, z: -12, dx: -280, path: [[3, 'slide', L(3, '@tool', -300), 760], [4, 'hop', L(4, '@reads', 0)], [6, 'hop', L(6, '@change', 0)]] }] });
    s += d.s + t.duo(740, 116, 444, 'Handoff', 'An agent passes the chat to another', { on: 2, now: ['2@pass', '2@handoff'], wait: '@pass' }, '#8DA3C4', 0, { on: 2, wait: '@pass+500' }) + t.duo(740, 222, 444, 'The text of the library', '“Handoff to the Refunds agent ...”', { on: 3, now: ['3@text', '4@text'], wait: '@library' }, '#84749B', 0, { on: 3, wait: '@text' });
    s += t.duo(740, 328, 444, '50 more tokens in each call', 'Wrong handoffs: 0 of 20', { on: 5, now: ['5@fifty', '5@wrong'], wait: '@fifty' }, '#7FA487', t.G, { on: 5, wait: '@wrong' }) + t.duo(96, 500, 1088, 'The next version can change this text', 'Only your log shows it', { on: 6, now: ['6@change', '6@log'], wait: '@next' }, RED, 0, { on: 6, wait: '@log' });
    s += t.note(1184, 628, 'Our test with qwen3.5:4b, and the text of version 0.30', { on: 5, wait: '@test' }, 'end');
    return { s: s, dy: 0, go: d.go };
  };

  // step 10: the library of OpenAI
  S[10] = function () {
    var s = '', X = 96, W = 640;
    s += part(label(300, 128, '1. OpenAI Agents SDK'), { on: 0, now: ['1@companies', '2@openai'] }) + part(label(850, 128, '2. Claude Agent SDK'), { on: 1, now: ['1@two'], wait: '@two' });
    s += t.ide(X, 170, W, 300, 'agent.py', { on: 2, now: ['2@loop'], wait: 0 }) + lines(X, 250, W, [[C.k('from') + ' agents ' + C.k('import') + ' Agent, Runner', 2, '@openai'], ['bills = Agent(name=' + C.s('"Bills"') + ',', 2, '@loop'], ['    tools=[get_bill],', 2, '@tools', ['2@tools']], ['    handoffs=[refunds])', 3, '@passes', ['3@passes']], ['Runner.run_sync(bills, question)', 2, '@write']]);
    s += t.duo(760, 170, 424, 'You bring the tools', 'A light loop around them', { on: 2, now: ['2@tools'], wait: '@tools' }, '#8DA3C4', 0, { on: 2, wait: '@tools+500' }) + t.duo(760, 276, 424, 'Handoff', 'One agent passes the chat on', { on: 3, now: ['3@passes'], wait: '@together' }, '#84749B', 0, { on: 3, wait: '@passes' }) + t.duo(760, 382, 424, 'Guardrails', 'Checks for input and output', { on: 4, now: ['4@checks', '4@guardrails'], wait: '@checks' }, '#7FA487', 0, { on: 4, wait: '@input' });
    s += k.duoI('log', X, 494, 1088, 'A record of each run', 'Each call to the model and to a tool', { on: 5, now: ['5@records'], wait: '@records' }, 0, { on: 5, wait: '@each#2' });
    return { s: s, dy: 6 };
  };

  // step 11: the library of Claude
  S[11] = function () {
    var s = '', X = 96, W = 640;
    s += brand('claude', X, 132, 'Claude Agent SDK', { on: 0, now: ['1@anthropic'] }) + part(label(610, 124, 'The engine of Claude Code'), { on: 1, now: ['1@engine'], wait: '@engine' });
    s += t.ide(X, 170, W, 262, 'repair.py', { on: 1, now: [], wait: '@library' }) + lines(X, 250, W, [[C.k('async for') + ' message ' + C.k('in') + ' query(', 1, '@library+200'], ['    prompt=' + C.s('"Repair the failed test"') + ',', 4, '@failed', ['4@failed']], ['    options=ClaudeAgentOptions(', 2, '@brings'], ['        allowed_tools=[' + C.s('"Read"') + ', ' + C.s('"Edit"') + '])):', 2, '@read', ['2@read', '2@change']]]);
    var d = k.d3({ id: 'k11', P: { x: 968, y: 296, rx: -7, ry: -13 }, W: 400, H: 300, g: { d: 80 }, title: 'Its own tools', cam: [2400, '78% 40%'], items: [['r', 'Read files', 'sky', '@read', 'document'], ['e', 'Change files', 'violet', '@change', 'source'], ['b', 'Run commands', 'blue', '@run', 'shell']].map(function (q, i) { return { k: q[0], t: k.signed(q[4], q[1], 32), w: 330, h: 60, c: q[2], f: { d: 44, r: 16, fs: 25 }, x: 0, y: -48 + i * 74, z: -12, dx: 260, path: [[2, 'slide', L(2, q[3], 0), 700]].concat(i < 2 ? [[4, 'hop', L(4, i ? '@repair' : '@read', 0)]] : []) }; }) });
    s += d.s + t.duo(X, 462, 340, 'Good for', 'Work on files and code', { on: 3, now: ['3@good'], wait: '@good' }, '#7FA487', 0, { on: 3, wait: '@files' }) + t.duo(470, 462, 340, 'Your rules decide', 'Run it, ask, or refuse', { on: 5, now: ['5@rules'], wait: '@rules' }, NAVY, 0, { on: 5, wait: '@run' }) + t.duo(844, 462, 340, 'Read the rules first', 'It can also delete a file', { on: 6, now: ['6@delete'], wait: 0 }, RED, 0, { on: 6, wait: '@delete' });
    s += t.note(1184, 590, 'Shortened', { on: 1, wait: '@library' }, 'end');
    return { s: s, dy: 6, go: d.go };
  };

  // step 12: Java and Kotlin
  S[12] = function () {
    var s = '', X = 96, W = 600, CC = [742, 960];
    s += part(k.logo('kotlin', 986, 120, 30) + text(1012, 129, 'Java and Kotlin', B), KP({ on: 1, now: ['1@java'], wait: '@java' })) + part(label(0, 124, 'Python and TypeScript', null, { left: X }), { on: 0, now: ['1@python'] });
    s += t.ide(X, 166, W, 300, 'BillHelper.java', { on: 2, now: ['2@interface'], wait: '@langchain4j' }) + lines(X, 246, W, [[C.f('@RegisterAiService'), 2, '@write', []], [C.k('interface') + ' BillHelper {', 2, '@interface', ['2@interface']], ['  ' + C.f('@SystemMessage') + '(' + C.s('"You help with bills"') + ')', 2, '@instruction', ['2@instruction']], ['  String ask(String question);', 2, '@method', ['2@method']], ['}', 2, '@model']]);
    s += t.grid(712, 166, 472, 54, 80, CC, [['Library', { on: 3, wait: 0 }], ['Good for', { on: 3, wait: 0 }]], [
      [['LangChain4j', { on: 3, now: ['3@library'], wait: 0 }, B, 206], ['Quarkus, Spring', { on: 3, now: ['3@quarkus'], wait: '@quarkus' }, 0, 220]],
      [['Koog', { on: 4, now: ['4@koog'], wait: '@koog' }, B, 206], ['Kotlin first', { on: 4, now: ['4@kotlin'], wait: '@kotlin' }, 0, 220]],
      [['Spring AI', { on: 4, wait: '@kotlin+500' }, B, 206], ['Spring Boot', { on: 4, wait: '@kotlin+800' }, 0, 220]]], { on: 3, now: [], wait: 0 });
    s += t.duo(X, 490, 532, 'They change fast', 'The agent part is a beta version', { on: 5, now: ['5@fast', '5@beta'], wait: '@fast' }, RED, 0, { on: 5, wait: '@beta' }) + t.duo(652, 490, 532, 'Write down the exact version', 'Read the changes before an update', { on: 6, now: ['6@version'], wait: '@version' }, '#7FA487', 0, { on: 6, wait: '@changes' });
    return { s: s, dy: 6 };
  };

  // step 13: what stays with you
  S[13] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 330, X + 680];
    s += t.grid(X, 110, W, 54, 92, CC, [['The part', { on: 0 }], ['The framework gives', { on: 1, wait: '@libraries' }], ['Your code must', { on: 2, wait: '@stay' }]], [
      [['1. The yes', { on: 2, now: ['2@approval'], wait: '@approval' }, B, 280], ['A pause', { on: 2, wait: '@approval+400' }], ['Say which actions need it', { on: 2, now: ['2@when'], wait: '@when' }, 0, 370]],
      [['2. The crash', { on: 3, now: ['3@crash'], wait: '@crash' }, B, 280], ['A copy after each step', { on: 4, now: ['4@save'], wait: '@save' }], ['Never pay two times', { on: 4, now: ['4@pay'], wait: '@pay' }, 0, 370]],
      [['3. The tests', { on: 5, now: ['5@tests'], wait: '@tests' }, B, 280], ['A record of each run', { on: 5, wait: '@tests+400' }], ['Ask your own questions', { on: 5, now: ['5@questions'], wait: '@questions' }, 0, 370]]], { on: 0 });
    s += w.tag('None of them makes your agent safe', 640, 526, { on: 1, off: 2, now: ['1@none'], wait: '@none' });
    s += t.duo(X, 480, W, 'Keep these three parts in your own code', 'Then you can change the framework later', { on: 6, now: ['6@keep', '6@change'], wait: '@keep' }, '#7FA487', 0, { on: 6, wait: '@change' });
    return { s: s, dy: 12 };
  };

  // step 14: framework or own loop
  S[14] = function () {
    var s = '', A = [['Do you learn, or is it small?', 'One agent, a few tools', 'Yes', 'Your own loop', 'You see each message', 2, 2, '@few', '@own', '@loop'], ['One hard part?', 'A pause of 3 days', 'Yes', 'A framework for it', 'For example LangGraph', 3, 3, '@pause', '@framework', '@part'], ['Work on files and code?', 'Read, change, run', 'Yes', 'A library with these tools', 'The Claude Agent SDK', 4, 4, '@files', '@library', '@tools']]; A.n0 = 2;
    s += t.duo(420, 250, 440, 'A new project with an agent', 'Framework, or your own loop?', { on: 0, off: 2, now: ['1@question', '1@project'] }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@agent' });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Do you have a system for long jobs already?', 'Use it, and add the call to the model', { on: 5, now: ['5@system'], wait: '@system' }, '#8E9F66', 0, { on: 5, wait: '@add' });
    return { s: s, dy: 6 };
  };

  // step 15: dos and don'ts
  S[15] = function () {
    return { s: t.dos([
      ['Log the exact request', 'You see the texts of others', 1, '@log', '@because'],
      ['Test the crash and the pause', 'There the choices show up', 2, '@test', '@because'],
      ['Write down why you took it', 'The next developer will ask', 3, '@write', '@because']], [
      ['Choose by a short demo', 'It has no pause and no crash', 4, '@demo', '@because'],
      ['Send or pay before a pause', 'This line can run again', 5, '@pay', '@because'],
      ['Mix three frameworks', 'Nobody knows all the walls', 6, '@three', '@because']]), dy: 30 };
  };

  // step 16: the whole way, and one thing to do
  S[16] = function () {
    var T = { rx: -11 }, at = function (x) { return Object.assign({ x: x, y: 196, z: 0 }, T); }, s = '', TY = 416, X = 96, F = { d: 50, r: 18 };
    var d = k.d3({ id: 'k16', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'p', t: 'The job', sub: 'Pay a bill', w: 212, h: 104, c: 'sky', f: F, at: at(206), path: [[0], [2, 'hop', L(2, '@job', 0)]] },
      { k: 'q', t: 'One hard part', sub: 'Wait for a yes', w: 212, h: 104, c: 'violet', f: F, at: at(494), up: 120, path: [[2, 'drop', L(2, '@hard', 0), 760]] },
      { k: 'c', t: 'Framework', sub: 'For this part', w: 212, h: 104, c: 'blue', f: F, at: at(782), up: 120, path: [[3, 'drop', L(3, '@framework', 0), 760]] },
      { k: 'r', t: k.signed('log', 'The log', 28), sub: 'Of one run', w: 212, h: 104, c: 'mint', f: F, at: at(1070), up: 120, path: [[3, 'drop', L(3, '@log', 0), 760]] }] });
    s += d.s + t.ar('M324,196 H364', [376, 196], { on: 2, wait: '@names' }) + t.ar('M612,196 H652', [664, 196], { on: 3, wait: '@only' }) + t.ar('M900,196 H940', [952, 196], { on: 3, wait: '@reads' }, GREEN);
    s += t.paper(X, TY - 70, 1088, 224, 'Your turn: one agent with a pause', NAVY, { on: 4, now: [], wait: 0 });
    [['1. Take a graph', 'Yours, or the small one', 4, '@take', '@small'], ['2. Count the lines', 'How often does each run?', 5, '@count', '@runs'], ['3. Decide', 'You know one wire', 6, '@know', '@decide']].forEach(function (q, i) { var x = 124 + i * 356; s += part('<rect class="hl" x="' + (x - 12) + '" y="' + (TY + 14) + '" width="346" height="96" rx="9"/>' + text(x, TY + 52, q[0], B), KP({ on: q[2], now: [q[2]], wait: q[3] })) + t.txt(x, TY + 90, q[1], { on: q[2], wait: q[4] }, t.GREY); });
    return { s: s, dy: 14, go: d.go };
  };
})();
