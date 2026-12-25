/* Steps 9 to 15: the script, the limits, the clean clone, the last reader. */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, part = k.part, KP = t.KP, KA = k.CAST.Kate, ZO = k.CAST.Zoe;
  var FR = { top: '#7F93B5', topD: '#64789C', hair: '#7A5B45', cut: 'short', pants: '#5B6478', pantsD: '#4A5265' }, CO = { cap: 1, top: '#EEF1F6', topD: '#D5DAE4', hair: '#4A3A32', skin: '#B98A6B', skinD: '#A27558', pants: '#5B6478', pantsD: '#4A5265' };

  S[9] = function () {
    var s = '', X = 780, V = 404;
    s += t.paper(96, 104, 330, 176, 'The newest full run', C.blue, { on: 0, now: ['2@run'] }) + t.txt(120, 206, 'run-008.jsonl', { on: 0 }, B) + t.txt(120, 246, '23 tasks, 3 trials each', { on: 0 });
    s += t.nd(490, 160, 'The script', { on: 2, now: ['2@script', '4@checks'], wait: '@script' }, NAVY, 210) + t.note(490, 254, 'readme_check.py', { on: 2, wait: '@script' }) + t.ar('M436,191 H470', [482, 191], { on: 2, wait: '@reads' });
    s += t.paper(X, 104, V, 300, 'README.md', NAVY, { on: 2, now: ['2@page'], wait: '@writes' }) + t.ar('M710,191 H760', [772, 191], { on: 2, wait: '@writes' }) + part('<rect class="hl" x="' + (X + 12) + '" y="174" width="' + (V - 24) + '" height="204" rx="10"/>' + k.mono(X + 24, 206, '&lt;!-- results:start --&gt;', { s: 'fill:#6B7690' }) + k.mono(X + 24, 358, '&lt;!-- results:end --&gt;', { s: 'fill:#6B7690' }), KP({ on: 2, now: [], wait: '@table' })) + t.row(X, 256, V, 'All 3 trials pass', '96%', { on: 2, now: ['2@table'], wait: '@table' }) + t.row(X, 306, V, 'The first run', '87%', { on: 2, now: ['2@table'], wait: '@table' });
    s += t.paper(96, 320, 330, 160, 'A run that stopped', C.red, { on: 3, now: ['3@complete'], wait: '@run' }) + t.txt(120, 426, 'not all 23 tasks', { on: 3, wait: '@complete' }) + t.ar('M436,400 H595 V292', [595, 280], { on: 3, wait: '@script' }, C.red, { a: -90 }) + t.tag('No change in the table', 600, 440, { on: 3, now: ['3@change'], wait: '@change' });
    s += t.srow(484, 520, 700, 'ok', 'The links work', { on: 4, now: ['4@links'], wait: '@links' }) + t.srow(484, 566, 700, C.red, 'TODO: a place in the page that is still open', { on: 4, now: ['4@open'], wait: '@lists' });
    s += t.card(96, 520, 330, ['After each test run', 'run the script again'], { on: 5, now: ['5@run', 6], wait: 0 }, C.teal);
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 240, V = 420;
    s += t.person(ZO, 152, 330, 2.1, { on: 0, now: ['1@zoe'] }, { pose: 'phone' }, 'Zoe') + t.win(X, 104, V, 480, 'Bill helper', 'chat', { on: 0, now: ['1@helper'] });
    s += t.msg(X + 52, 176, ['How much is the late fee?'], { on: 1, now: ['1@message', '2@fee'], wait: '@message' }, { fill: '#DCE5F4', right: X + V - 18 }) + t.msg(X + 52, 240, ['Also pay my water bill', 'on its due date.'], { on: 1, now: ['1@message', '2@payment'], wait: '@message' }, { fill: '#DCE5F4', right: X + V - 18 });
    s += t.nd(740, 150, 'One label', { on: 3, now: ['3@label'], wait: '@picks' }, NAVY, 190) + t.ar('M672,181 H718', [730, 181], { on: 3, wait: '@picks' });
    s += t.nd(990, 104, 'payment', { on: 3, now: ['3@path', '4@payment'], wait: '@path' }, C.olive, 194) + t.ar('M940,170 H960 V135 H970', [982, 135], { on: 3, wait: '@path' }) + t.nd(990, 208, 'question', { on: 3, now: [], wait: '@path' }, '#B9C1D0', 194) + t.no(1160, 239, { on: 4, wait: '@nothing' });
    s += t.msg(X + 18, 356, ['Pay the water bill?', 'approve? [y/N]'], { on: 4, now: ['4@yes'], wait: '@asks' }, { fill: '#E1ECE3' }) + t.txt(X + 24, 480, 'No word about the late fee', { on: 4, now: ['4@nothing'], wait: '@nothing' }, { s: 'font-weight:650;fill:#8C3B2B' });
    s += t.paper(740, 320, 444, 176, 'One message, two parts', C.red, { on: 4, now: [5], wait: '@yes' }) + t.srow(740, 420, 444, 'ok', 'Pay the water bill', { on: 4, now: ['4@payment'], wait: '@yes' }) + t.srow(740, 466, 444, 'bad', 'The late fee: no answer', { on: 4, now: ['4@fee', '5@lost'], wait: '@nothing' }) + t.tag('Does she hide this?', 962, 560, { on: 6, now: [6], wait: 0 });
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 96;
    s += t.paper(X, 104, 440, 220, 'A line that says nothing', C.red, { on: 2, now: ['2@nothing'], wait: '@line' }) + t.txt(X + 24, 214, 'The helper can make mistakes.', { on: 2, now: ['2@mistakes'], wait: '@helper' }) + t.srow(X, 284, 440, 'bad', 'Which mistakes?', { on: 2, now: ['2@nothing'], wait: '@nothing' });
    s += t.paper(568, 104, 616, 280, 'README.md: Known limitations', GREEN, { on: 1, now: ['1@page'], wait: 0 }) + t.txt(592, 206, '"How much is the late fee? Also pay my water', { on: 1, now: ['3@message'], wait: '@writes' }) + t.txt(592, 240, 'bill on its due date."', { on: 1, now: ['3@message'], wait: '@writes' }) + t.txt(592, 296, 'It pays the bill. The fee gets no answer.', { on: 3, now: ['3@message'], wait: '@exact' }, B) + t.srow(568, 350, 616, 'ok', 'Zoe found the limit first', { on: 3, now: ['3@limit'], wait: '@zoe' });
    s += t.person(KA, 190, 540, 1.9, { on: 0, now: ['1@writes', '2@kate', '3@her'] }, { pose: 'phone' }, 'Kate') + t.card(300, 420, 884, ['What it is for', 'a demo with fake data, not for real payments'], { on: 4, now: ['4@demo'], wait: '@demo' }, C.plum) + t.card(300, 536, 884, ['A limit that nobody names can cost money', 'one airline had to follow the refund rule that its chatbot invented'], { on: 5, now: ['5@cost', 6], wait: '@nobody' }, C.red);
    return { s: s };
  };

  S[12] = function () {
    var s = '', L = [276, 336], R = [1004, 336], p = t.sl(L[0], L[1]), q = t.sl(R[0], R[1]);
    s += t.cook(L[0], L[1], CO, { on: 0, now: ['3@salt', '6@salt'] }, { on: 0 }, ['2@cook', '5@cook']) + t.tag('Kitchen of the cook', L[0] - 70, 496, { on: 0, now: ['2@cook', '3@kitchen'] });
    s += t.paper(500, 104, 280, 300, 'The recipe', C.teal, { on: 2, now: ['2@recipe', '4@recipe'], wait: '@writes' }) + ['Wash the carrots', 'Cut them', 'Cook them'].map(function (a, i) { return t.txt(524, 204 + i * 42, (i + 1) + '. ' + a, { on: 2, wait: '@recipe' }); }).join('') + t.txt(524, 360, 'No word about salt', { on: 4, now: ['4@name'], wait: '@recipe' }, { s: 'font-weight:650;fill:#8C3B2B' });
    s += t.cook(R[0], R[1], Object.assign({ apron: '#C6DAD8' }, FR), 0, { on: 2, wait: '@friend' }, ['2@friend', '4@friend']) + t.tag('Kitchen of the friend', R[0] - 70, 496, { on: 2, now: ['2@friend'], wait: '@friend' }) + part('<circle cx="' + q[0] + '" cy="' + (q[1] - 14) + '" r="25" fill="#fff" fill-opacity=".7" stroke="#C07F6E" stroke-width="3" stroke-dasharray="7 6"/>', KP({ on: 4, now: ['4@no'], wait: '@no' }));
    s += t.card(96, 534, 510, ['The kitchen of the cook', 'your own computer'], { on: 5, now: [5], wait: '@your' }, NAVY) + t.card(674, 534, 510, ['The salt', 'a package that you installed by hand'], { on: 6, now: [6], wait: '@package' }, C.red);
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, V = 540, U = 676, W = 508, ln = function (x, y, w, c, o) { return part(k.hi(x + 12, y, w - 24) + k.mono(x + 24, y + 8, c), Object.assign({ cls: 'code' }, o)); };
    s += t.paper(X, 104, V, 340, 'README.md', NAVY, { on: 0, now: ['2@page'] }) + t.txt(X + V - 24, 141, 'Run it', { on: 0 }, { a: 'end', s: 'fill:#6B7690' }) + t.win(U, 104, W, 340, 'The new folder', 'code', { on: 0, now: ['2@folder'] });
    [['git clone ... /tmp/review', '@clone', 2], ['uv sync', '@line', 2], ['cp .envrc.example .envrc', '@page', 4], ['uv run python -m rag.ingest', '@line#2', 2]].forEach(function (q, i) {
      var y = 200 + i * 52; s += ln(X, y, V, q[0], i === 2 ? { on: 4, now: ['4@line'], wait: '@line' } : { on: 0, now: [] }) + ln(U, y, W, (i === 2 ? '' : '') + q[0], i === 2 ? { on: 4, now: ['4@page'], wait: '@page' } : { on: i ? 3 : 2, now: [i ? '3@copy' : '2@clone'], wait: i ? '@copy' : '@clone' });
      if (i < 2) s += t.ok(U + W - 34, y, { on: i ? 3 : 2, wait: i ? '@page' : '@folder' }); if (i > 1) s += t.ok(U + W - 34, y, { on: 5, wait: 0 }); if (i === 3) s += t.no(U + W - 34, y, { on: 4, off: 4, now: ['4@fails'], wait: '@fails' });
    });
    s += t.txt(X + V - 24, 312, 'missing', { on: 4, now: [], wait: '@repair' }, { a: 'end', s: 'font-weight:650;fill:#8C3B2B' }) + t.note(U, 474, 'An example of a missing step', { on: 4, wait: '@fails' });
    s += t.card(X, 496, V, ['No key is needed', 'the model runs on the computer'], { on: 5, now: ['5@key'], wait: '@local' }, GREEN) + t.card(U, 496, W, ['Tested from a clean clone', 'with the date of the test'], { on: 6, now: ['6@date'], wait: '@write' }, C.teal);
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 300, V = 380;
    s += t.person(FR, 176, 330, 2.2, { on: 0, now: ['1@reader', '2@person'] }, { pose: 'phone' }, 'A new reader') + t.net(176, 520, .8, 'n14', { on: 2, now: ['2@model'], wait: '@chat' }, 'Or a new chat') + t.paper(X, 104, V, 480, 'README.md', NAVY, { on: 0, now: ['2@page'] });
    ['Title and summary', 'Results', 'How it works', 'Run it', 'Known limitations'].forEach(function (q, i) { s += t.srow(X, 212 + i * 62, V, C.blue, q, { on: 0, now: [] }); });
    s += t.clock(1120, 160, 44, .98, { on: 2, now: ['2@give'], wait: '@give' }) + t.tag('60 seconds', 976, 160, { on: 2, now: [], wait: '@give' });
    s += t.card(740, 248, 444, ['What does the project do?', 'a helper for bills, with fake data'], { on: 3, now: ['3@does'], wait: '@what' }, GREEN) + t.ok(1156, 296, { on: 3, wait: '@does' }) + t.card(740, 372, 444, ['How good is it?', 'I do not know'], { on: 3, now: ['3@good', '4@wrong'], wait: '@how' }, C.red) + t.no(1156, 420, { on: 4, wait: '@wrong' }) + t.tag('Repair this part of the page', 962, 520, { on: 4, now: ['4@page'], wait: '@page' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 270, V = 914;
    s += t.person(KA, 164, 340, 2.3, { on: 0, now: ['1@kate'] }, { pose: 'phone' }, 'Kate') + t.paper(X, 104, V, 350, 'What Kate knows after one minute', NAVY, { on: 0, now: ['1@page'] });
    [['What it is', 'a helper for bills, with fake data', 2, '@does'], ['How good it is', '96% of 23 tasks, 87% in the first run', 3, '@good'], ['Where it fails', 'a question and a payment in one message', 4, '@message'], ['How to start it', 'commands that work in a new folder', 5, '@start']].forEach(function (q, i) { var y = 222 + i * 62; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 38) + '" width="' + (V - 24) + '" height="56" rx="9"/>' + k.tick(X + 42, y - 8) + k.text(X + 70, y, q[0], B) + k.text(X + 320, y, q[1]), KP({ on: q[2], now: [q[2]], wait: q[3] })); });
    s += t.card(96, 510, 330, ['Save the template', 'for your own helper'], { on: 6, now: ['7@template'], wait: '@write' }, C.blue) + t.card(475, 510, 330, ['Run the script', 'readme_check.py'], { on: 7, now: ['7@script'], wait: '@run' }, NAVY) + t.card(854, 510, 330, ['Repair each line', 'that it lists'], { on: 7, now: ['7@repair'], wait: '@repair' }, C.red) + t.ar('M436,558 H457', [467, 558], { on: 7, wait: '@run' }) + t.ar('M815,558 H836', [846, 558], { on: 7, wait: '@repair' });
    return { s: s };
  };
})();
