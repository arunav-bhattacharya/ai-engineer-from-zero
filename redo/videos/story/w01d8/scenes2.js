/* Steps 10 to 17: too much text, one section, a reply for code, the schema, the wrong bill, when to use what, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.g, KP = t.KP, B = t.B, part = k.part, draw = k.draw, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, C = k.tokd, when = k.when, RED = '#C07F6E';
  var msg = function (x, y, L, o, f) { return part(k.msg(x, y, L, f).s, KP(o)); };
  // forty small pages in rows of ten; one: the number of a page that is marked
  function pages(x, y, o, o2) { var s = '', i, p = function (i, c, f) { return '<rect x="' + (x + (i % 10) * 47) + '" y="' + (y + Math.floor(i / 10) * 58) + '" width="37" height="48" rx="4" fill="' + f + '" stroke="' + c + '" stroke-width="1.8"/><path d="M' + (x + (i % 10) * 47 + 8) + ',' + (y + Math.floor(i / 10) * 58 + 14) + ' h21 m-21,10 h21 m-21,10 h13" stroke="' + c + '" stroke-width="2" stroke-linecap="round"/>'; }; for (i = 0; i < 40; i++) if (i !== 11 && i !== 39) s += p(i, '#A9B3C6', '#F6F8FC'); return part(s + p(11, '#A9B3C6', '#F6F8FC') + p(39, '#A9B3C6', '#F6F8FC'), KP(o)) + part(p(11, RED, '#F6E9E3'), KP(o2)) + part(p(39, GREEN, '#EAF1E8'), KP(Object.assign({}, o2, { wait: '@new' }))); }

  S[12] = function () {
    var s = '', X = 96, Z = 640, V = 544;
    s += t.win(X, 108, 510, 310, 'The policy: 40 sections', 'data', { on: 0, now: ['1@forty'] }) + pages(X + 24, 174, { on: 0 }, { on: 3, wait: '@old' });
    s += t.duo(X, 446, 243, 'Each token', 'costs money', { on: 2, now: ['2@token'], wait: '@token' }, '#8DA3C4', 0, { on: 2, wait: '@money' }) + t.duo(X + 267, 446, 243, 'Each token', 'costs time', { on: 2, now: [], wait: '@time' }, '#8DA3C4');
    s += t.duo(Z, 108, 260, 'Old section', '$35', { on: 3, now: ['3@old'], wait: '@old' }, RED, t.BAD) + t.duo(Z + 284, 108, 260, 'New section', '$25', { on: 3, now: ['3@new'], wait: '@new' }, '#7FA487', t.G);
    s += t.win(Z, 232, V, 378, 'How much is the late fee? 20 times', 'qwen', { on: 4, now: ['4@twenty'], wait: '@tests' }) + k.w8.three(Z + 24, 326);
    s += t.txt(X, 588, 'No answer says: two different fees', { on: 6, wait: '@no' }, B);
    return { s: s, dy: 4 };
  };

  S[13] = function () {
    var s = '', X = 96, V = 600, u = .17, Z = 740, U = 444;
    // forty sections stand in the tray, and thirty-nine of them fall out
    var L = when, items = []; for (var i = 0; i < 40; i++) items.push({ k: 's' + i, t: '', w: 9, h: 86, c: i === 39 ? 'mint' : 'sand', c2: i === 39 ? 0 : 'slate', f: { d: 24, r: 3 }, x: -273 + i * 14, y: 28, z: -20, path: i === 39 ? [[0], [2, 'hop', L(2, '@one', 100)]] : [[0], [2, 'fall', L(2, '@leaves', 200) + i * 26, 760, { x: 122 + i * 13.4, y: 404, z: 10, s: .62 }, 1]] });
    var d = k.d3({ id: 'k13', P: { x: X + V / 2 - 4, y: 212, rx: -12, ry: 6 }, W: V - 24, H: 176, g: { d: 60 }, items: items, title: 'The policy in the call', cam: [2400, '34% 30%'] }); s += d.s;
    s += t.txt(X + 6, 342, 'All 40 sections', { on: 0, off: 2, now: [] }, B) + t.txt(X + 6, 342, 'Only section 40', { on: 2, now: ['2@one'], wait: '@one' }, B) + t.txt(X + 440, 342, '39 left out', { on: 2, now: [], wait: '@leaves' }, { c: 'k' }) + t.txt(X + 230, 342, '40 times smaller', { on: 3, now: ['3@smaller'], wait: '@forty' }, t.G);
s += k.work.phone(Z, 106, 270, { on: 0 }, { h: 344, name: 'Pay River' }) + k.work.chat(Z, 106, 270, [{ me: 1, t: 'How much is the late fee?', o: { on: 1, wait: '@question' } }, { t: 'The late fee is $25. It is charged five days after the due date.', o: { on: 4, now: ['4@answers'], wait: '@ten' } }]) + t.ok(1050, 262, { on: 4, wait: '@all' }) + t.txt(1074, 270, '10 of 10', { on: 4, wait: '@all' }, t.G) + t.txt(1074, 304, 'are right', { on: 4, wait: '@all' }, t.G);
    s += t.duo(X, 476, 532, 'Now: Kate picks the section by hand', 'She knows which one is right', { on: 5, now: ['5@kate'], wait: '@kate' }, '#8DA3C4', 0, { on: 5, wait: '@hand' }) + t.duo(652, 476, 532, 'Thousands of pages: a search', 'See the lesson: RAG in one picture', { on: 6, now: ['6@search'], wait: '@thousands' }, NAVY, 0, { on: 6, wait: '@lesson' });
    return { s: s, dy: 6, go: d.go };
  };

  S[14] = function () {
    var s = '', X = 96;
    s += msg(X, 110, ['I was charged 25 dollars on bill B-1042,', 'but I paid on the due date.'], { on: 0, now: ['1@tickets', '1@messages'] });
    s += t.block(652, 116, 180, 76, 'The bot', t.SKY[0], t.SKY[1], { on: 0, now: ['1@bot'] }, 'llm') + t.ar('M844,154 H892', [904, 154], { on: 2, wait: '@program' }) + t.duo(920, 107, 264, 'Billing team', 'A program reads it', { on: 2, now: ['2@program'], wait: '@program' }, '#7FA487', 0, { on: 2, wait: '@reads' });
    s += t.paper(X, 236, 316, 300, 'The program needs', NAVY, { on: 3, now: ['3@needs'], wait: '@needs' }) + [['label', '@label'], ['bill number', '@bill'], ['amount', '@amount']].map(function (q, i) { return t.row(X, 338 + i * 62, 316, q[0], '', { on: 3, now: ['3' + q[1]], wait: q[1] }); }).join('');
    s += k.w8.json(440, 236);
    return { s: s, dy: 4 };
  };

  S[15] = function () {
    var s = '', X = 96, W = 640, y = function (i) { return 188 + i * 40; }, Z = 790, V = 394;
    s += t.ide(X, 108, W, 274, 'contract.py', { on: 0, now: ['1@class'] });
    [[C.k('class') + ' ' + C.f('Triage') + '(BaseModel):', 1, '@class', ['1@class']], ['    label: Literal[' + C.s('"late_fee"') + ', ' + C.s('"refund"') + ', …]', 1, '@line', ['2@label']], ['    bill_id: str | ' + C.k('None'), 1, '@field', []], ['    amount_usd: float | ' + C.k('None'), 1, '@field+250', ['2@amount']], ['    needs_human: bool', 1, '@field+500', []]].forEach(function (l, i) { s += t.src(X + 12, y(i), W - 24, i + 1, l[0], { on: l[1], now: l[3], wait: l[2] }); });
    s += t.duo(Z, 108, V, 'JSON schema', 'The fields and their types', { on: 3, now: ['3@schema', '4@schema'], wait: '@schema' }, NAVY, 0, { on: 3, wait: '@fields' }) + t.ar('M745,155 H764', [776, 155], { on: 3, wait: '@schema' });
    s += k.llm(987, 280, .56, 'm13', { on: 4, now: ['4@model'], wait: '@model' }) + t.ar('M987,208 V218', [987, 230], { on: 4, wait: '@request' }, NAVY, { a: 90 });
    k.dir = 'support-bot'; s += t.term(X, 396, W, 226, 'Terminal', { on: 5, now: ['5@ten'], wait: 0 });
    k.w8.schema.forEach(function (l, i) { var y = 470 + i * 38; s += i ? t.cmd(X + 12, y, W - 24, l, { on: 5, now: i === 3 ? ['5@same'] : [], wait: ['', '@times+520', '@times+770', '@all'][i] }) : t.typ('ty15', X + 12, y, W - 24, l, { on: 5, now: [], wait: 0 }, 260, 44); });
    s += t.duo(Z, 402, V, 'The code checks each reply', 'Three tries at most', { on: 6, now: ['6@checks'], wait: '@checks' }, '#7FA487', 0, { on: 6, wait: '@three' }) + t.duo(Z, 520, V, 'Still wrong?', 'A person takes the ticket', { on: 6, now: ['6@person'], wait: '@calls' }, RED, 0, { on: 6, wait: '@person' });
    return k.typed({ s: s, dy: 4 }, 6);
  };

  S[16] = function () {
    var s = '', X = 96, W = 532, Z = 652;
    s += msg(X, 106, ['I was charged 25 dollars', 'on bill B-1024.'], { on: 0, now: [] }) + t.txt(X + 340, 150, 'The bill is B-1042', { on: 1, wait: '@two' }, t.BAD);
    s += t.ide(X, 226, W, 222, 'The reply', { on: 2, now: ['2@reply'], wait: 0 });
    [['{' + C.p('"label"') + ': ' + C.s('"refund"') + ',', '@model'], [' ' + C.p('"bill_id"') + ': ' + C.s('"B-1024"') + ',', '@number'], [' ' + C.p('"amount_usd"') + ': ' + C.n('25.0') + ',', '@reply'], [' ' + C.p('"needs_human"') + ': ' + C.k('true') + '}', '@reply+200']].forEach(function (l, i) { s += t.src(X + 12, 302 + i * 38, W - 24, 0, l[0], { on: 2, now: i === 1 ? ['2@number', '4@number'] : [], wait: l[1] }); });
    s += t.duo(X, 482, W, 'The schema says yes', 'Right names, right types', { on: 3, now: ['3@schema'], wait: '@name' }, '#7FA487', t.G) + t.ok(X + W - 36, 528, { on: 3, wait: '@yes' });
    s += t.win(Z, 108, W, 222, 'Database: bills', 'data', { on: 4, now: ['4@database'], wait: '@database' }) + ['B-1040', 'B-1041', 'B-1042'].map(function (q, i) { return t.row(Z, 206 + i * 48, W, q, ['$61.20', '$84.75', '$25.00'][i], { on: 4, wait: when(4, '@database', 0) + 150 * (i + 1) }); }).join('');
    s += t.duo(Z, 362, W, 'No bill B-1024', 'The code stops and asks the customer', { on: 4, now: ['4@no'], wait: '@no' }, RED, 0, { on: 5, wait: '@looks' }) + t.txt(Z + 4, 494, 'The code of Kate checks:', { on: 5, wait: '@code' }, B) + t.no(Z + 300, 486, { on: 5, wait: '@bill' }) + t.txt(Z + 322, 494, 'the bill', { on: 5, wait: '@bill' }) + t.ok(Z + 420, 486, { on: 5, wait: '@amount' }) + t.txt(Z + 442, 494, 'amount', { on: 5, wait: '@amount' });
    s += t.duo(Z, 520, 256, 'Schema', 'Checks the shape', { on: 6, now: ['6@shape'], wait: '@schema' }, NAVY) + t.duo(Z + 276, 520, 256, 'Your code', 'Checks the values', { on: 6, now: ['6@values'], wait: '@code' }, NAVY);
    return { s: s, dy: 4 };
  };

  S[17] = function () {
    var s = '', A = [
      ['Is the rule true for each call?', 'Such as: two sentences, no lists', 'Yes', 'System prompt', 'One time, for all calls', 3, 3, '@rule', '@belongs', '@system'],
      ['A fact of your company?', 'Such as: the late fee', 'Yes', 'Your code adds the fact', 'Only what this question needs', 4, 4, '@fact', '@puts', '@call'],
      ['Does a program read the reply?', 'Such as: the billing team', 'Yes', 'Schema, and a check', 'Shape first, then the values', 5, 5, '@reply', '@send', '@values']]; A.n0 = 2;
    [['Support bot', 'Answers customers', '@bot'], ['Script', 'Sorts the tickets', '@script'], ['Coding assistant', 'Works in your repository', '@coding']].forEach(function (q, i) { s += t.duo(420, 130 + i * 150, 440, q[0], q[1], { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }, '#8DA3C4'); });
    return { s: s + ['A rule', 'A fact', 'A program'].map(function (q, i) { return t.txt(156, 168 + i * 130, q, { on: 2, off: 3 + i, wait: '@three' }, { c: 'k' }); }).join('') + t.ask3(A, 0) + t.duo(146, 510, 500, 'A person reads the reply?', 'Plain text is enough', { on: 6, now: ['6@person'], wait: '@person' }, '#8E9F66', 0, { on: 6, wait: '@plain' }) + t.duo(684, 510, 500, 'One quick question?', 'One clear sentence is enough', { on: 7, now: ['7@quick'], wait: '@quick' }, '#8E9F66', 0, { on: 7, wait: '@clear' }), dy: 6 };
  };

  S[18] = function () {
    return { s: t.dos([
      ['Keep the prompt in the repository', 'Your team can see each change', 1, '@keep', '@see'],
      ['Test it many times', 'One good answer is no proof', 2, '@test', '@one'],
      ['Give each rule its reason', 'It then helps in more cases', 3, '@give', '@helps'],
      ['Put the question last', 'After the long documents', 4, '@put', '@after']], [
      ['Send all the text that you have', 'Old and new text can disagree', 5, '@send', '@old'],
      ['Mix customer words with rules', 'Put a tag before and after them', 6, '@mix', '@tag'],
      ['Act on a value with no check', 'The form is right, the value not', 7, '@act', '@form'],
      ['Ask again without a limit', 'Each try costs money', 8, '@ask', '@each']]), dy: 4 };
  };

  S[19] = function () {
    var s = '', X = 96, TY = 452, V = [124, 654];
    var L = when, d = k.d3({ id: 'k19', P: { x: X + 164, y: 262, rx: -7, ry: 13 }, W: 318, H: 306, g: { d: 72 }, cam: [2200, '24% 36%'], title: 'Context window', items: [['System prompt', 'violet', '@briefing', 'prompt'], ['The right facts', 'sand', '@facts', 'document'], ['The chat', 'mint', '@chat', 'message'], ['The question', 'sky', '@question', 'question']].map(function (q, i) { return { k: 'm' + i, t: k.signed(q[3], q[0]), w: 266, h: 50, c: q[1], f: { d: 44, r: 13 }, x: 0, y: -66 + i * 58, z: -12, up: 160, path: [[2, 'drop', L(2, q[2], 150), 700]] }; }) });
    s += d.s;
    s += k.llm(540, 236, .9, 'm17', { on: 1, now: ['3@model'], wait: 0 }) + t.ar('M438,236 H460', [472, 236], { on: 3, wait: '@reads' }) + t.ar('M610,236 H640', [652, 236], { on: 3, wait: '@writes' }, GREEN);
    s += t.duo(668, 104, 250, 'Schema', 'The shape', { on: 1, now: ['4@schema'], wait: 200 }, NAVY) + t.duo(668, 236, 250, 'Your code', 'The values', { on: 1, now: ['4@code'], wait: 400 }, NAVY) + t.ok(890, 138, { on: 4, wait: '@shape' }) + t.ok(890, 270, { on: 4, wait: '@values' }) + t.ar('M793,206 V216', [793, 228], { on: 4, wait: '@code' }, GREEN, { a: 90 });
    s += t.ar('M926,283 C960,283 950,236 978,236', [990, 236], { on: 4, now: ['4@acts'], wait: '@acts' }, GREEN) + t.block(1002, 186, 182, 100, 'The app', t.LOC[0], t.LOC[1], { on: 4, now: ['4@app'], wait: '@app' }, 'code');
    s += t.paper(X, TY, 1088, 170, 'Your turn: print the full text of one call', NAVY, { on: 5, now: [], wait: '@print' });
    [['1. Mark each rule with no reason', 'Then add the reason', '@mark'], ['2. Mark text that does not help', 'Then leave it out', '@each#2']].forEach(function (q, i) { var x = V[i]; s += part('<rect class="hl" x="' + (x - 12) + '" y="' + (TY + 72) + '" width="506" height="84" rx="9"/>' + text(x, TY + 106, q[0], B) + text(x, TY + 140, q[1], { c: 'k' }), KP({ on: 6, now: [6], wait: q[2] })); });
    return { s: s, dy: 4, go: d.go };
  };
})();
