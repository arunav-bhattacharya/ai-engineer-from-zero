/* Steps 10 to 18: the user ID, the check of the values, errors, small results, the cost of each tool, a tool that pays, when, dos and don'ts, the whole way.
   The runs are real (qwen3.5:4b): w08/invent_id.py (19 of 20), the limit of 50 (11 of 20), w08/error_retry.py (0 and 13 of 20), the three results, w08/tool_tokens.py. */
(function () {
  var k = KIT, S = k.S, t = k.g, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd;
  var RUN = 'Our test with qwen3.5:4b, 20 runs';

  // step 10: the field for the user ID leaves the form
  S[10] = function () {
    var P = { x: 372, y: 246, rx: -7, ry: 13 }, IT = { d: 42, r: 16, fs: 25 }, s = '';
    var d = k.d3({ id: 'k10', P: P, W: 552, H: 270, g: { d: 76 }, title: 'The fields of the tool', cam: [2400, '30% 40%'], items: [
      { k: 'a', t: 'company = City Power', w: 486, h: 60, c: 'sky', f: IT, x: 0, y: -32, z: -10, path: [[0], [1, 'hop', L(1, '@fields', 0)]] },
      { k: 'b', t: 'user_id = ?', w: 486, h: 60, c: 'white', f: IT, x: 0, y: 50, z: -10, path: [[1, 'drop', L(1, '@id', 0), 640], [2, 'hop', L(2, '@chat', 0)], [3, 'out', L(3, '@made', 0)]] },
      { k: 'c', t: 'user_id = current_user', w: 486, h: 60, c: 'clay', f: IT, x: 0, y: 50, z: -10, dx: 260, path: [[3, 'slide', L(3, '@made', -330), 640], [4, 'out', L(4, '@take', 0)]] },
      { k: 'd', t: 'user_id = u-100', w: 340, h: 66, c: 'mint', f: IT, at: { x: 924, y: 390, z: 10, rx: -8 }, up: 100, path: [[4, 'drop', L(4, '@real', 0), 700], [5, 'hop', L(5, '@safe', 0)]] }] });
    s += d.s + t.duo(700, 118, 484, 'The chat does not have the ID', 'But the model leaves no field empty', { on: 2, now: ['2@chat', '2@empty'], wait: '@chat' }, '#8DA3C4', 0, { on: 2, wait: '@empty' }) + t.duo(700, 222, 484, 'A false ID in 19 of 20 runs', 'Most often: current_user', { on: 3, now: ['3@nineteen', '3@current'], wait: '@nineteen' }, RED, t.BAD, { on: 3, wait: '@current' });
    s += t.duo(96, 470, 532, 'Your code knows the user', 'Take the ID from the login', { on: 4, now: ['4@code'], wait: '@signed' }, '#7FA487', 0, { on: 4, wait: '@code' }) + t.duo(652, 470, 532, 'And the data stays safe', 'The chat cannot open other bills', { on: 5, now: ['5@safe', '5@chat'], wait: '@safe' }, NAVY, 0, { on: 5, wait: '@chat' });
    s += t.note(1184, 600, RUN, { on: 3, wait: '@nineteen' }, 'end');
    return { s: s, dy: 6, go: d.go };
  };

  // step 11: rules in the schema are a request, and the code is the guard
  S[11] = function () {
    var s = '', X = 96, W = 1088;
    s += t.ide(X, 106, W, 176, 'The fields of the tool', { on: 0, now: ['1@fields'] });
    [[C.s('"status"') + ':  ' + C.s('enum') + '  [' + C.s('"UNPAID"') + ', ' + C.s('"PAID"') + ', ' + C.s('"ANY"') + ']', 1, '@status', ['2@status', '2@list']], [C.s('"limit"') + ':   integer, 1 to 10', 1, '@limit', ['1@limit', '4@limit']]].forEach(function (l, i) { s += t.src(X + 12, 192 + i * 42, W - 24, i + 1, l[0], { on: l[1], now: l[3], wait: l[2] }); });
    s += t.duo(X, 304, 340, 'A fixed list: enum', 'Unpaid, paid or any', { on: 2, now: ['2@fixed'], wait: '@fixed' }, '#8DA3C4', 0, { on: 2, wait: '@list' }) + t.duo(470, 304, 340, 'For many models', 'Rules are only a request', { on: 3, now: ['3@request'], wait: '@models' }, '#84749B', 0, { on: 3, wait: '@request' }) + t.duo(844, 304, 340, 'We asked for 50 bills', 'It sent 50 in 11 of 20 runs', { on: 4, now: ['4@fifty', '5@eleven'], wait: '@asked' }, RED, t.BAD, { on: 5, wait: '@eleven' });
    s += t.ide(X, 414, W, 176, 'Your code', { on: 6, now: ['6@code'], wait: 0 });
    [[C.k('if not') + ' ' + C.n('1') + ' <= limit <= ' + C.n('10') + ':', '@checks'], ['    ' + C.k('raise') + ' ValueError(' + C.s('f"limit must be 1 to 10, got {limit}. Try 5."') + ')', '@before']].forEach(function (l, i) { s += t.src(X + 12, 500 + i * 42, W - 24, i + 1, l[0], { on: 6, now: ['6' + l[1]], wait: l[1] }); });
    s += t.note(1184, 624, RUN, { on: 4, wait: '@asked' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 12: two errors for the same search
  S[12] = function () {
    var s = '', X = 96, V2 = 532, dots = function (n, x, b, wd) { var r = ''; for (var i = 0; i < 20; i++) r += '<rect x="' + (x + (i % 10) * 47) + '" y="' + (388 + Math.floor(i / 10) * 40) + '" width="40" height="32" rx="9" fill="' + (i < n ? '#BFDFCB' : '#EEF0F5') + '"/>'; return part(r, KP({ on: b, wait: wd })); };
    s += t.duo(X, 106, 1088, 'A check gives an error', 'The model reads it too', { on: 1, off: 2, now: ['1@check'], wait: 0 }, RED, 0, { on: 1, off: 2, wait: '@reads' });
    s += t.term(X, 106, 1088, 104, 'The call of the model', { on: 2, now: ['2@search'], wait: 0 }) + t.cmd(X + 12, 188, 1064, 'find_unpaid_bills  company=gas   -> nothing found', { on: 2, now: [], wait: '@gas' });
    s += t.paper(X, 232, V2, 248, 'error 400', RED, { on: 3, now: ['3@error'], wait: 0 }) + t.txt(X + 24, 336, 'New tries: 0 of 20', { on: 3, now: ['3@never'], wait: '@never' }, t.BAD) + dots(0, X + 28, 3, '@never');
    s += t.paper(652, 232, V2, 248, 'No unpaid bill for gas. Try status ANY', '#7FA487', { on: 4, now: ['4@error'], wait: '@error' }) + t.txt(676, 336, 'New tries: 13 of 20', { on: 5, now: ['5@thirteen'], wait: '@thirteen' }, t.G) + dots(13, 680, 5, '@thirteen');
    s += t.duo(X, 502, V2, '1. What went wrong', 'No unpaid bill for gas', { on: 6, now: ['6@wrong'], wait: '@wrong' }, '#8DA3C4', 0, { on: 6, wait: '@wrong' }) + t.duo(652, 502, V2, '2. What to do next', 'Try the status ANY', { on: 6, now: ['6@next'], wait: '@next' }, '#7FA487', 0, { on: 6, wait: '@next' });
    s += t.note(1184, 630, RUN + ' for each error', { on: 3, wait: '@never' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 13: sixty rows, or one card
  S[13] = function () {
    var P = { x: 330, y: 268, rx: -8, ry: 17 }, items = [], i, s = '';
    for (i = 0; i < 60; i++) items.push({ k: 'r' + i, t: '', w: 38, h: 36, c: i === 34 ? 'blue' : 'slate', f: { d: 44, r: 9, fs: 22 }, x: -196 + (i % 10) * 43.5, y: -76 + Math.floor(i / 10) * 44, z: -12, up: 30, path: [[2, 'drop', L(2, '@sixty', -200) + i * 20, 520]].concat(i === 34 ? [[4, 'hop', L(4, '@company', 0)]] : []) });
    var a = k.d3({ id: 'k13', P: P, W: 468, H: 330, g: { d: 104 }, title: '60 bills, all fields', items: items, cam: [2300, '26% 40%'], o: { on: 2, wait: 0 } });
    var b = k.d3({ id: 'k13b', g: 0, cam: [2300, '74% 40%'], items: [{ k: 'x', t: 'City Power: $20.25', sub: '1 bill, 5 fields', w: 340, h: 104, c: 'blue', f: { d: 26, r: 20, fs: 27 }, at: { x: 918, y: 214, z: 30, rx: -7, ry: -13 }, dx: -360, path: [[4, 'slide', L(4, '@one', 0), 900]] }] });
    s += t.duo(420, 220, 440, 'The model reads all of it', 'And you pay for it', { on: 0, off: 2, now: ['1@reads'], wait: 0 }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@pay' }) + a.s + b.s;
    s += t.mid(330, 480, 'More than 10,000 tokens', { on: 2, now: ['2@tokens'], wait: '@ten' }, t.BAD) + t.mid(918, 330, 'Fewer than 400 tokens', { on: 4, now: ['4@fewer'], wait: '@fewer' }, t.G) + t.txt(748, 392, 'Token: a small piece of text', { on: 3, now: ['3@token'], wait: '@token' }, t.GREY);
    s += t.duo(96, 512, 532, 'A long result is a risk', 'A small model read a wrong amount', { on: 5, now: ['5@risk', '5@wrong'], wait: '@risk' }, RED, 0, { on: 5, wait: '@wrong' }) + t.duo(652, 512, 532, 'Filter in your code', 'And say: 59 more results', { on: 6, now: ['6@filter', '6@more'], wait: '@filter' }, '#7FA487', 0, { on: 6, wait: '@more' });
    s += t.note(1184, 636, 'Our test: 10,447 and 385 tokens', { on: 4, wait: '@fewer' }, 'end');
    return { s: s, dy: 0, go: k.both(a.go, b.go) };
  };

  // step 14: tokens for 1, 10 and 30 tools
  S[14] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 280, X + 940], bar = function (n, o) { return function (y) { return part('<rect x="' + CC[1] + '" y="' + (y - 16) + '" width="620" height="32" rx="16" fill="#EEF2F9"/><rect x="' + CC[1] + '" y="' + (y - 16) + '" width="' + Math.max(32, 620 * n / 7350) + '" height="32" rx="16" fill="' + (n > 5000 ? '#DDA08F' : '#8FB2E6') + '"/>', KP(o)); }; };
    s += t.grid(X, 110, W, 54, 84, CC, [['Tools', { on: 0 }], ['The model reads in each call', { on: 1, wait: '@reads' }], ['Tokens', { on: 1, wait: '@reads+300' }]], [
      [['1 tool', { on: 1, now: ['2@one'], wait: '@tool' }, B, 220], bar(457, { on: 2, wait: '@fewer' }), ['457', { on: 2, now: ['2@five'], wait: '@fewer' }, B, 130]],
      [['10 tools', { on: 1, wait: '@tool+200' }, B, 220], bar(2590, { on: 2, wait: '@tokens' }), ['2,590', { on: 2, wait: '@tokens' }, B, 130]],
      [['30 tools', { on: 1, now: ['3@thirty'], wait: '@tool+400' }, B, 220], bar(7350, { on: 3, wait: '@seven' }), ['7,350', { on: 3, now: ['3@seven'], wait: '@seven' }, t.BAD, 130]]], { on: 0 });
    s += t.duo(X, 454, 532, '8 calls: 8 times', 'About 59,000 tokens with 30 tools', { on: 4, now: ['4@eight', '4@times'], wait: '@eight' }, RED, 0, { on: 4, wait: '@times' }) + t.duo(652, 454, 532, 'Only the tools that its users need', 'Fewer tokens, and less to mix up', { on: 5, now: ['5@only'], wait: '@only' }, '#7FA487', 0, { on: 5, wait: '@need' });
    s += t.note(1184, 584, 'Our count with qwen3.5:4b, with a short question', { on: 2, wait: '@fewer' }, 'end');
    return { s: s, dy: 8 };
  };

  // step 15: a person says yes, and one key pays one time
  S[15] = function () {
    var T = { rx: -11 }, at = function (x, y) { return Object.assign({ x: x, y: y || 190, z: 0 }, T); }, s = '', F = { d: 50, r: 18 };
    var d = k.d3({ id: 'k15', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'a', t: k.signed('llm', 'The model', 26), sub: 'Asks for the payment', w: 236, h: 104, c: 'violet', f: F, at: at(214), path: [[0], [3, 'hop', L(3, '@model', 0)]] },
      { k: 'b', t: k.signed('person', 'The customer', 26), sub: 'Says yes or no', w: 236, h: 104, c: 'sky', f: F, at: at(640), up: 30, path: [[2, 'drop', L(2, '@customer', 0), 760]] },
      { k: 'c', t: k.signed('source', 'Your code', 26), sub: 'Pays one time', w: 236, h: 104, c: 'blue', f: F, at: at(1066), path: [[0], [4, 'hop', L(4, '@code', 0)]] },
      { k: 'e', t: k.signed('key', 'pay-7F3A', 26), w: 190, h: 60, c: 'mint', f: { d: 30, r: 16, fs: 25 }, at: at(1066, 312), up: 30, path: [[4, 'drop', L(4, '@key', 0), 700], [5, 'hop', L(5, '@key', 0)]] },
      { k: 'f', t: k.signed('key', 'pay-7F3A', 26), w: 190, h: 60, c: 'clay', f: { d: 30, r: 16, fs: 25 }, at: at(214, 312), dx: -200, path: [[5, 'slide', L(5, '@same', 0), 700]] }] });
    s += d.s + t.ar('M346,190 H496', [508, 190], { on: 2, wait: '@shows' }) + t.ar('M772,190 H922', [934, 190], { on: 2, wait: '@yes' }, GREEN) + t.mid(427, 172, '$20.25?', { on: 2, wait: '@amount' }, B) + t.mid(853, 172, 'Yes', { on: 2, wait: '@yes' }, t.G);
    s += t.ar('M324,312 H944', [956, 312], { on: 5, wait: '@again' }, RED) + t.mid(640, 296, 'The same key: nothing moves', { on: 5, now: ['5@no'], wait: '@no' }, t.G);
    s += t.duo(96, 402, 340, 'Pays, sends or deletes?', 'Then ask a person first', { on: 1, now: ['1@pays', '2@runs'], wait: '@care' }, NAVY, 0, { on: 1, wait: '@pays' }) + t.duo(470, 402, 340, 'The same call two times', 'A model can do that', { on: 3, now: ['3@two'], wait: '@same' }, RED, 0, { on: 3, wait: '@two' }) + t.duo(844, 402, 340, 'One key for one payment', 'Made before the question', { on: 4, now: ['4@key'], wait: '@key' }, '#7FA487', 0, { on: 4, wait: '@before' });
    return { s: s, dy: 22, go: d.go };
  };

  // step 16: when
  S[16] = function () {
    var s = '', A = [['Does it need data or an action?', 'That it does not have', 'Yes', 'Write a tool', 'For one full task', 2, 2, '@have', '@write', '@tool'], ['Do two tools always follow?', 'First list, then open', 'Yes', 'Make one tool', 'Your code does both', 3, 3, '@other', '@make', '@one'], ['Does it take the wrong tool?', 'Look at the log', 'Yes', 'Repair the text first', 'And only then the code', 4, 4, '@wrong', '@repair', '@code']]; A.n0 = 2;
    [['A help bot', 'Find the bill', '@help'], ['An agent', 'Book the meeting', '@agent'], ['A coding assistant', 'Run the tests of our team', '@coding']].forEach(function (q, i) { s += t.duo(420, 130 + i * 150, 440, q[0], q[1], { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }, '#8DA3C4'); });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Always the same data?', 'Your code adds it to the prompt, with no tool', { on: 5, now: ['5@same'], wait: '@always' }, '#8E9F66', 0, { on: 5, wait: '@add' });
    return { s: s, dy: 6 };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: t.dos([
      ['Write for a new teammate', 'The model sees it for the first time', 1, '@teammate', '@because'],
      ['Give an example for each field', 'The model copies its form', 2, '@example', '@because'],
      ['Say when to take another tool', 'Similar tools are easy to mix up', 3, '@another', '@because']], [
      ['Send the error of the database', 'It can show private data', 4, '@error', '@because'],
      ['Ask the model for the user', 'Your code knows who is signed in', 5, '@ask', '@because'],
      ['Stop after one good answer', 'Only many runs show the rate', 6, '@one', '@because']]), dy: 30 };
  };

  // step 18: the whole way, and one thing to do
  S[18] = function () {
    var T = { rx: -11 }, at = function (x) { return Object.assign({ x: x, y: 196, z: 0 }, T); }, s = '', TY = 416, X = 96, F = { d: 50, r: 18 };
    var d = k.d3({ id: 'k18', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'p', t: k.signed('person', 'Customer', 26), sub: 'Asks', w: 212, h: 104, c: 'sky', f: F, at: at(206), path: [[0], [2, 'hop', L(2, '@customer', 0)]] },
      { k: 'q', t: k.signed('llm', 'Model', 26), sub: 'Reads the texts', w: 212, h: 104, c: 'violet', f: F, at: at(494), up: 30, path: [[2, 'drop', L(2, '@model', 0), 760]] },
      { k: 'c', t: k.signed('source', 'Your code', 26), sub: 'Checks and works', w: 212, h: 104, c: 'blue', f: F, at: at(782), up: 30, path: [[3, 'drop', L(3, '@code', 0), 760]] },
      { k: 'r', t: 'Short result', sub: 'City Power: $20.25', w: 220, h: 104, c: 'mint', f: F, at: at(1070), up: 30, path: [[3, 'drop', L(3, '@sends', 0), 760]] }] });
    s += d.s + t.ar('M324,196 H364', [376, 196], { on: 2, wait: '@reads' }) + t.ar('M612,196 H652', [664, 196], { on: 3, wait: '@checks' }) + t.ar('M900,196 H936', [948, 196], { on: 3, wait: '@result' }, GREEN);
    s += t.paper(X, TY - 70, 1088, 224, 'Your turn: one tool of your own', NAVY, { on: 4, now: [], wait: 0 });
    [['1. Hide its code', 'Open only the definition', 4, '@hide', '@code'], ['2. Read three things', 'Name, text, fields', 5, '@read', '@name'], ['3. Not clear?', 'New text, ten questions', 6, '@not', '@ten']].forEach(function (q, i) { var x = 124 + i * 356; s += part('<rect class="hl" x="' + (x - 12) + '" y="' + (TY + 14) + '" width="346" height="96" rx="9"/>' + text(x, TY + 52, q[0], B), KP({ on: q[2], now: [q[2]], wait: q[3] })) + t.txt(x, TY + 90, q[1], { on: q[2], wait: q[4] }, t.GREY); });
    return { s: s, dy: 14, go: d.go };
  };
})();
