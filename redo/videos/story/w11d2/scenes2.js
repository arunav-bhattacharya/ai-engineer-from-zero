/* Steps 11 to 16: three commands, what to do if it does not fit, your own code, private or not, local or cloud, dos and don'ts */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, SAND = C.SAND, VIO = C.VIO, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st, kw = C.kw;

  S[14] = function () {
    k.dir = 'notes'; var s = '', X = 96, W = 1088;
    s += w.term(X, 112, W, 326, 'Terminal', { on: 0, now: ['1@commands'] }) + w.cmd(X + 14, 194, W - 28, '$ ollama pull qwen3.5:4b', { on: 1, now: ['1@pull', '1@loads'], wait: '@pull' }) + w.typ('ty14', X + 14, 242, W - 28, '$ ollama run qwen3.5:4b "What did the patient ask?"', { on: 2, now: ['2@run', '2@question'], wait: 0 }, L(2, '@run'), 46) + w.cmd(X + 14, 290, W - 28, '$ ollama ps', { on: 3, now: ['3@third'], wait: '@third' }) + w.cmd(X + 14, 346, W - 28, 'NAME          SIZE      PROCESSOR    CONTEXT', { on: 3, now: [], wait: '@shows' }) + w.cmd(X + 14, 394, 300, 'qwen3.5:4b    ' + yes('5.7 GB'), { on: 3, now: ['3@size'], wait: '@shows' }) + w.cmd(X + 14 + 24 * 11.9, 394, 420, yes('100% GPU') + '     32768', { on: 3, now: ['4@hundred'], wait: L(3, '@shows') });
    s += k.duo(X, 468, 346, 'The file: 4.0 GB', 'In the memory: 5.7 GB', { on: 3, now: ['3@more', '3@chat'], wait: '@more' }, '#8DA3C4', 0, { on: 3, wait: '@more' }) + k.duo(X + 371, 468, 346, '100% GPU', 'It fits, and it is fast', { on: 4, now: ['4@want'], wait: '@hundred' }, '#7FA487', 0, { on: 4, wait: '@fast' }) + k.duo(X + 742, 468, 346, '48%/52% CPU/GPU', 'It does not fit: slow', { on: 5, now: ['5@part', '5@slow'], wait: '@part' }, CLAY, 0, { on: 5, wait: '@fit' });
    s += part(k.small(X, 610, 'A real output of our Mac, shorter'), KP({ on: 3, wait: '@shows' }));
    return k.typed({ s: s, dy: 2 }, 5);
  };

  S[15] = function () {
    var s = '', Q = [['A shorter context', 'The longest text of one chat', 'num_ctx 8192', 2, '@context', '@longest', '#7FA487'], ['One request at a time', 'Each one has its own cache', 'OLLAMA_NUM_PARALLEL=1', 3, '@request', '@cache', '#7FA487'], ['A smaller model', 'With 4 bits', 'qwen3.5:2b', 4, '@smaller', '@bits', '#8DA3C4'], ['Under 4 bits', 'Our weights: 81% became zero at 2', 'only as the last step', 5, '@under', '@weights', CLAY]];
    Q.forEach(function (q, i) { var y = 112 + i * 116; s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@begin') + i * 180 }) + k.duo(146, y, 560, q[0], q[1], { on: q[3], now: [q[3] + q[4], q[3] + q[5]], wait: q[4] }, q[6], 0, { on: q[3], wait: q[5] }) + part('<rect x="736" y="' + (y + 14) + '" width="448" height="66" rx="12" fill="#EDF1F8" stroke="#C3CAD8" stroke-width="1.4"/>' + (i === 3 ? text(760, y + 55, q[2]) : k.mono(760, y + 55, q[2])), KP({ on: q[3], now: [], wait: q[5] })); });
    s += w.txt(146, 604, 'The cheapest change first', { on: 1, now: ['1@cheapest'], wait: '@cheapest' }, B);
    return { s: s, dy: 0 };
  };

  S[16] = function () {
    var s = '', X = 96, W = 1088, ln = function (i, q, op) { return w.src(X + 12, 194 + i * 44, W - 24, i + 1, q, op); };
    s += w.ide(X, 112, W, 280, 'assistant.py', { on: 1, now: ['1@program'], wait: '@program' });
    s += ln(0, 'client = OpenAI(', { on: 1, now: [], wait: '@calls' }) + ln(1, '    base_url=' + st('"http://localhost:11434/v1"') + ',', { on: 1, now: ['2@address', '3@localhost'], wait: L(1, '@calls') + 100 }) + ln(2, '    api_key=' + st('"ollama"') + ')    # any text', { on: 1, now: ['3@key'], wait: L(1, '@calls') + 200 }) + ln(3, 'r = client.chat.completions.create(model=' + st('"qwen3.5:4b"') + ',', { on: 1, now: ['1@calls', '4@model'], wait: L(1, '@calls') + 400 }) + ln(4, '    messages=[{' + st('"role"') + ': ' + st('"user"') + ', ' + st('"content"') + ': question + note}])', { on: 1, now: [], wait: L(1, '@calls') + 600 });
    s += w.win(X, 418, 532, 184, 'The app of the doctor', 'chat', { on: 1, now: ['1@doctor'], wait: 0 }) + t.msg(X + 24, 484, ['Who is allergic to penicillin?'], { on: 1, wait: '@doctor' }) + t.msg(X + 24, 542, ['One patient: note 14.'], { on: 3, wait: '@computer' });
    s += k.duo(652, 418, 532, 'On this computer', 'No key, no cloud', { on: 3, now: ['3@computer'], wait: '@computer' }, '#7FA487', 0, { on: 3, wait: '@key' }) + k.duo(652, 520, 532, 'A large cloud model?', 'Only for data that may leave', { on: 4, now: ['4@public', '4@cloud'], wait: '@public' }, '#8DA3C4', 0, { on: 4, wait: '@cloud' });
    return { s: s, dy: 2 };
  };

  S[17] = function () {
    k.dir = 'notes'; var s = '', X = 96, W = 1088;
    s += k.duo(X, 112, 532, 'qwen3.5:4b', 'Runs on this computer', { on: 1, now: [], wait: '@local' }, '#7FA487') + k.duo(652, 112, 532, 'A name with “cloud”', 'Runs on a server', { on: 1, now: ['1@cloud'], wait: '@cloud' }, CLAY, 0, { on: 1, wait: '@server' });
    s += w.term(X, 234, W, 172, 'Terminal: output shortened', { on: 2, now: ['2@shows'], wait: 0 }) + w.typ('ty17', X + 14, 312, W - 28, '$ lsof -nP -iTCP:11434 -sTCP:LISTEN', { on: 2, now: ['2@port', '2@asks'], wait: 0 }, L(2, '@lsof'), 44) + w.cmd(X + 14, 362, 640, 'ollama   TCP ' + yes('127.0.0.1:11434') + ' (LISTEN)', { on: 3, now: ['3@address', '3@number'], wait: 0 });
    s += k.duo(X, 436, 532, '127.0.0.1', 'Only programs on this computer', { on: 3, now: ['3@programs'], wait: '@number' }, '#7FA487', 0, { on: 3, wait: '@only' }) + k.duo(652, 436, 532, 'OLLAMA_HOST=0.0.0.0', 'The network, and no password', { on: 4, now: ['4@setting', '4@network'], wait: '@setting' }, CLAY, 0, { on: 4, wait: '@network' });
    s += w.block(X, 552, 532, 62, 'A note in a log: not private', BAD[0], BAD[1], { on: 6, now: ['6@log'], wait: '@log' }) + w.block(652, 552, 532, 62, '1,139 open servers found', BAD[0], BAD[1], { on: 5, now: ['5@thousand'], wait: '@thousand' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[18] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 236, 356], P = [['The data must not leave?', 'Or no internet', 'Local', 'On your laptop', 2, '@data', '@run', '#7FA487'], ['The best answers?', 'Or a very long text', 'Cloud', 'A large model', 3, '@best', '@cloud', '#8DA3C4'], ['Many people at once?', 'One laptop is not enough', 'A server', 'Your own, or in the cloud', 4, '@people', '@server', '#84749B']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: 100 + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4] + r[5]], wait: 500 + i * 420 }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[7]); });
    s += w.block(96, 492, 1088, 72, 'Not sure? Ask both the same 20 questions, and count', SAND[0], SAND[1], { on: 5, now: ['5@ask', '5@count'], wait: '@sure' });
    return { s: s, dy: 2 };
  };

  S[19] = function () {
    return { s: k.dos([
      ['Add the open chat to the file', 'It grows with each token', 2, '@add', '@grows'],
      ['Begin with 4 bits', 'Small, fast, and close', 3, '@begin', '@small'],
      ['Look at ollama ps', 'Does the model fit?', 4, '@look', '@fits'],
      ['Test with your own questions', 'An average can hide your case', 5, '@test', '@average']], [
      ['Fill the last gigabyte', 'Other programs need room', 6, '@fill', '@programs'],
      ['Raise the context for no reason', 'You pay for it in memory', 7, '@raise', '@pay'],
      ['Open the server with no login', 'The network can use it', 8, '@open', '@login'],
      ['Take the largest that fits', 'A smaller one can be enough', 9, '@largest', '@smaller']]), dy: 2 };
  };
})();
