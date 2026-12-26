/* Steps 1 to 8: the problem, the grandfather (one time), the place of the model, tokens, chances, the loop, the luck.
   The replies, chances and token numbers come from real runs of qwen3.5:4b. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, h = k.home, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, E = 'cubic-bezier(.45,0,.2,1)';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], RED = ['#F6E9E3', '#C79C8C'];
  function card(c, id, o) { return part((id ? '<g id="' + id + '">' : '') + c.s + (id ? '</g>' : ''), Object.assign({ cls: 'plain' }, o)); }
  function flyIn(id, mv, u, from, d) { k.fly(id, mv, [[0, from, 0], [u, from, 0], [u + 200, from, 1, E], [u + 200 + (d || 700), [0, 0], 1]]); }
  k.card = card; k.flyIn = flyIn; k.COL = { BLUE: BLUE, OK: OK, RED: RED };

  // step 2: Tom, two answers of the chat app, two errors in the terminal
  S[2] = function () {
    var s = '', PX = 372, PW = 252, X = 660, W = 524, TY = 292, ln = function (i) { return TY + 68 + i * 32; }, c = function (l) { return '<tspan fill="#FF6B5E">' + l + '</tspan>'; };
    s += t.who('Tom', 210, 540, 2.3, { on: 0, now: [1, 2, '3@tom', '5@tom', '6@he'] });
    s += t.phone(PX, 106, PW, { on: 0, off: 3, now: ['1@app'] }, { name: 'Bill app', input: 0 }) + [['Electric bill', 238, 22, 'B'], ['$84', 276, 30, 'B'], ['Due date', 330, 20], ['Saturday, July 4', 360, 22, 'B']].map(function (q) { return part(text(PX + 32, q[1], q[0], { s: 'font-size:' + q[2] + 'px;' + (q[3] ? 'font-weight:680' : 'fill:#66728C') }), KP({ on: 0, off: 3 })); }).join('');
    s += k.duo(X, 150, W, 'paydates.py', 'The dates code of the team', { on: 2, now: [2, '4@file', '5@file'], wait: '@code' });
    s += t.phone(PX, 106, PW, { on: 3, now: ['3@chat'], wait: 0 }, { name: 'Chat app' }) + t.chat(PX, 106, PW, [{ me: 1, t: ['Move the due date to', 'the next working day,', 'with paydates.'], o: { on: 3, wait: '@asks' } }, { t: ['paydates.', 'add_working_day()'], o: { on: 4, now: ['4@add', '6@names'], wait: '@add' } }, { me: 1, t: 'That name fails.', o: { on: 5, wait: '@asks' } }, { t: ['get_next_', 'working_day()'], o: { on: 5, now: ['5@get', '6@names'], wait: '@another' } }]);
    s += t.term(X, TY, W, 290, 'Terminal', { on: 4, now: [], wait: '@answer' }) + t.cmd(X + 12, ln(0), W - 24, '$ python due.py', { on: 4, wait: '@answer' });
    ['AttributeError: module', '\'paydates\' has no attribute', '\'add_working_day\''].forEach(function (l, i) { s += t.cmd(X + 12, ln(1 + i), W - 24, c(l), { on: 4, now: ['4@stops'], wait: L(4, '@stops', 0) + i * 120 }, 1); });
    s += t.cmd(X + 12, ln(4), W - 24, '$ python due.py', { on: 5, wait: '@but' }) + ['ImportError: cannot import name', '\'get_next_working_day\''].map(function (l, i) { return t.cmd(X + 12, ln(5 + i), W - 24, c(l), { on: 5, now: ['5@not'], wait: L(5, '@file', 0) + i * 120 }, 1); }).join('');
    s += t.tag('Where do these names come from?', X + W / 2, 616, { on: 6, now: [6], wait: '@where' });
    return { s: s, dy: 4 };
  };

  // step 3: the grandfather tells a story from memory, one word at a time
  S[3] = function () {
    var s = '', cx = 950, cy = 330, i, books = '', BC = ['#8DA3C4', '#C07F6E', '#93AB90', '#A394B8', '#5E9698', '#8E9F66', '#6E86AB'], W = k.words(h.SX, h.SY, ['Once', 'upon', 'a', 'time', 'there']), G = [520, 316];
    s += h.room({ on: 0 }) + h.child({ on: 0, now: ['1@child', '1@she'] }) + h.seat({ on: 0 }) + h.nChild('Child', { on: 1, off: 4, now: ['1@child'], wait: '@child' }) + part(k.bubble(500, 236, 'A story about a bear!', 404), { on: 1, off: 2, now: ['1@story'], wait: '@wants' });
    s += h.man({ on: 2, now: ['2@grandfather', '4@says', '6@says'], wait: '@grandfather' }) + h.nMan('Grandfather', { on: 2, now: ['2@grandfather'], wait: '@grandfather+300' });
    s += part(draw('Book', 720, 604, 2) + k.cross(720, 594) + label(0, 598, 'No book', null, { left: 768 }), { on: 2, now: ['2@book'], wait: '@book' });
    s += part(k.cloud(cx, cy, 420, 190, 470, 380), { on: 2, now: [], cls: 'keep', wait: '@memory' });
    for (i = 0; i < 14; i++) { var x = cx - 156 + (i % 7) * 52, y = cy - 40 + Math.floor(i / 7) * 78; books += '<g transform="translate(' + x + ' ' + y + ')"><rect x="-17" y="-25" width="34" height="50" rx="3" fill="' + BC[(i * 3) % 7] + '"/><path d="M-11,-25 V25" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><rect x="-5" y="-14" width="16" height="9" rx="1.5" fill="#fff" fill-opacity=".85"/></g>'; }
    s += part(books, KP({ on: 2, now: [3], wait: '@memory+300' })) + t.tag('Stories that he heard', cx, 466, { on: 3, now: [3], wait: '@stories' });
    ['@once', '@upon', '@a'].forEach(function (w, j) { s += card(W[j], '', { on: 4, now: ['4@before', '5' + w], wait: L(4, '@word', 0) + j * 250 }); });
    s += part(k.slot(W[3].x, h.SY, W[3].w, '?'), KP({ on: 4, off: '5@time', now: ['4@fit'], wait: '@fit' })) + part(k.bubble(G[0], G[1] - 20, 'time', 446), { on: 5, off: 6, now: ['5@time'], wait: '@time' }) + card(W[3], 'wt', { on: 6, now: ['6@says'] });
    s += part(k.slot(W[4].x, h.SY, W[4].w, '?'), KP({ on: 6, now: ['6@next'], wait: '@next' })) + part(arrow('M' + (W[4].x + W[4].w + 12) + ',' + h.SY + ' h54', [W[4].x + W[4].w + 78, h.SY], NAVY) + text(W[4].x + W[4].w + 92, h.SY + 8, 'and so on'), { on: 6, now: ['6@grows'], cls: 'draw keep', wait: '@story' });
    return { s: s, go: { 6: function (mv) { flyIn('wt', mv, L(6, '@says', 200), [G[0] - W[3].cx, G[1] - 4 - h.SY], 800); } } };
  };

  // step 4: the name that he does not know, and then the book
  S[4] = function () {
    var s = '', W = k.words(h.SX, h.SY, ['The', 'bear', 'is', 'called', 'Bruno']), O = k.words(W[4].x, h.SY, ['Otto'])[0], G = [530, 296], c = [960, 340], X = 740, Y = 214, PW = 440, R = [308, 356, 404], e = W[4].x + W[4].w;
    s += h.room({ on: 0 }) + h.child({ on: 0, now: ['1@child', '5@child'] }) + h.seat({ on: 0 }) + h.man({ on: 0, off: '5@opens', now: ['2@grandfather', '3@says'] }) + h.man({ on: 5, now: ['5@opens', '6@read'], wait: '@opens' }, { book: 'open' }) + h.nMan('Grandfather', { on: 0, now: ['2@grandfather'] });
    s += part(k.bubble(500, 236, 'What is his name?', 404), { on: 1, off: 3, now: ['1@what'], wait: '@asks' });
    s += part(k.cloud(c[0], c[1], 380, 220, 470, 380) + text(852, 302, 'The forest') + text(852, 350, 'The honey') + k.tick(1062, 294) + k.tick(1062, 342), KP({ on: 1, off: 5, now: [], wait: 400 })) + part(k.hi(838, 390, 244, 1) + text(852, 398, 'The name', { c: 'badt' }) + k.xmark(1062, 390), KP({ on: 2, off: 5, now: ['2@name'], wait: '@name' }));
    ['@the', '@bear', '@is', '@called'].forEach(function (w, i) { s += card(W[i], '', { on: 3, now: ['3' + w], wait: w }); });
    s += part(k.bubble(G[0], G[1], 'Bruno', 446), { on: 3, off: 5, now: ['3@bruno'], wait: '@bruno' }) + card(W[4], '', { on: 3, off: '6@otto', now: ['3@bruno', '4@bruno'], wait: '@bruno' });
    s += part(k.tick(e + 36, h.SY - 1) + text(e + 56, h.SY + 8, 'sounds right'), KP({ on: 4, off: 6, wait: '@right' })) + part(k.xmark(e + 226, h.SY) + text(e + 246, h.SY + 8, 'he made it up', { c: 'badt' }), KP({ on: 4, off: 6, wait: '@made' }));
    s += part(k.bubble(500, 236, 'Look in the book!', 404), { on: 5, off: 6, now: ['5@gives'], wait: '@gives' });
    s += part('<path d="M472,452 L' + X + ',' + (Y + 12) + ' V' + (Y + 238) + ' Z" fill="' + NAVY + '" fill-opacity=".07"/>', KP({ on: 5, now: [], wait: '@opens' })) + part(k.paper(X, Y, PW, 236, 'Page 1', NAVY), KP({ on: 5, now: [], wait: '@opens' }));
    ['Once upon a time', 'there lived a bear.', 'His name was Otto.'].forEach(function (q, i) { s += part(k.hi(X + 14, R[i], PW - 28) + text(X + 30, R[i] + 8.2, q), KP({ on: 5, now: i === 2 ? ['6@otto'] : [], wait: L(5, '@opens', 0) + 300 + i * 250 })); });
    s += card(O, '', { on: 6, now: ['6@otto'], wait: '@otto' }) + part(k.tick(O.x + O.w + 26, h.SY - 1) + text(O.x + O.w + 46, h.SY + 8, 'he read it'), KP({ on: 6, wait: '@read' }));
    return { s: s };
  };

  // step 5: the laptop with the chat app and the file, and the server with the model
  S[5] = function () {
    var s = '', LX = 104, LW = 560, SX = 838, SW = 346, MX = 1011, i, pg = '';
    s += t.laptop(LX, 112, LW, { on: 0, now: ['2@laptop', '7@laptop'] }) + t.txt(LX + 26, 156, 'Tom’s laptop', { on: 0 }, B);
    s += t.win(LX + 24, 176, LW - 48, 156, 'Chat app', 'chat', { on: 0, now: ['1@chat', '6@app'] }) + part(k.msg(0, 246, ['Move the due date to the next', 'working day, with paydates.'], { right: LX + LW - 40 }).s, KP({ on: 1, wait: 0 }));
    s += t.block(LX + 24, 354, 220, 62, 'paydates.py', '#F1F3F7', '#AEB8CB', { on: 1, now: ['7@paydates'], wait: 300 }, 'code');
    s += part('<rect class="hl" x="' + (SX - 7) + '" y="105" width="' + (SW + 14) + '" height="370" rx="20"/><rect x="' + SX + '" y="112" width="' + SW + '" height="356" rx="16" fill="#F5F2FA" stroke="#A08FB5" stroke-width="2" stroke-dasharray="8 7"/>', KP({ on: 1, now: ['2@server'], wait: '@part' })) + t.txt(SX + 24, 156, 'Server on the internet', { on: 2, wait: '@server' }, B);
    s += k.model(MX, 262, 1, 'm4', { on: 1, now: ['1@model', '2@model', '8@memory'], wait: '@part' }) + t.tag('LLM', MX + 118, 354, { on: 3, now: ['3@llm'], wait: '@llm' });
    s += t.block(SX + 28, 394, SW - 56, 56, 'Weights: its memory', BLUE[0], BLUE[1], { on: 4, now: [4, '5@numbers'], wait: '@weights' });
    for (i = 0; i < 7; i++) pg += k.page(SX + 24 + i * 49.6, 576, .92); s += part(pg, KP({ on: 5, now: [], wait: '@texts' })) + part(text(MX, 634, 'Very many texts', { a: 'middle' }), KP({ on: 5, wait: '@texts' })) + t.ar('M' + MX + ',540 V490', [MX, 478], { on: 5, now: ['5@training'], wait: '@training' }, NAVY, { a: -90 }) + t.txt(MX + 18, 516, 'Training', { on: 5, wait: '@training' });
    s += t.ar('M' + (LX + LW - 16) + ',262 H882', [894, 262], { on: 6, now: ['6@sends'], wait: '@sends' }) + t.tag('Prompt', 752, 226, { on: 6, now: ['6@prompt'], wait: '@prompt' }) + part(text(752, 298, 'only this text', { a: 'middle' }), KP({ on: 6, wait: '@only' }));
    s += part('<path class="wire dash" d="M' + (LX + 254) + ',385 H734" stroke="' + BAD + '" stroke-width="2.4"/>' + k.cross(750, 385) + text(750, 430, 'stays here', { a: 'middle', c: 'badt' }), KP({ on: 7, now: ['7@never'], wait: '@stays' }));
    s += k.duo(LX, 526, LW, 'It has no book', 'So it writes from memory', { on: 8, now: [8], wait: '@book' }, BAD, {}, { on: 8, wait: '@write' });
    return { s: s, dy: 4, go: { 3: function (mv) { k.pulse('m4', mv, [L(3, '@reads')]); }, 8: function (mv) { k.pulse('m4', mv, [L(8, '@write')]); } } };
  };

  // the tokens of the line of code, with their numbers (tokenizer of qwen3.5)
  var TOK = ['new', '_due', '=', 'pay', 'dates', '.add', '_working', '_day', '(d', 'ue', ')'], ID = ['902', '73140', '283', '2216', '6193', '1316', '78307', '16271', '1446', '356', '8'];
  function line(x, y, gap, list) { return (list || TOK).map(function (w, i) { var W = Math.max(k.tw(w) + 26, k.tw(ID[i]) + 12 + (gap > 10 ? 0 : -60), 36), r = { x: x, w: W, cx: x + W / 2, y: y, s: '<rect class="card" x="' + x + '" y="' + (y - 21) + '" width="' + W + '" height="42" rx="8"/>' + text(x + W / 2, y + 8.2, w, { a: 'middle' }) }; x += W + gap; return r; }); }

  // step 6: one line of code in eleven tokens, and their numbers
  S[6] = function () {
    var s = '', C = k.tokd, P = line(0, 304, 16), x0 = 640 - (P[10].x + P[10].w) / 2, LT = '_working'.split(''), i;
    P = line(x0, 304, 16);
    s += t.ide(96, 108, 1088, 104, 'due.py', { on: 0, now: ['3@line'] }) + t.src(108, 184, 1064, 5, 'new_due = paydates.' + C.f('add_working_day') + '(due)', { on: 0, now: [] });
    P.forEach(function (w, j) { s += card(w, '', { on: 1, now: ['1@tokens'].concat(j === 0 ? ['2@short'] : j === 3 || j === 4 ? ['2@part', '3@paydates'] : []), wait: L(1, '@pieces', 0) + j * 90 }) + part(arrow('M' + w.cx + ',332 V358', [w.cx, 370], NAVY, { a: 90 }), { on: 4, now: [], cls: 'draw keep', wait: L(4, '@number', 0) + j * 90 }) + part(text(w.cx, 400, ID[j], { a: 'middle', s: t.bold }), KP({ on: 4, wait: L(4, '@number', 0) + 300 + j * 90 })); });
    s += t.tag('Tokens', 150, 247, { on: 1, off: 3, now: ['1@tokens'], wait: '@tokens' }) + t.tag('11 tokens', 160, 247, { on: 3, now: ['3@eleven'], wait: '@eleven' });
    s += part(k.note(x0, 442, 'Real numbers from the model qwen3.5'), KP({ on: 4, wait: '@math' }));
    s += part('<rect class="sheet" x="96" y="470" width="1088" height="150" rx="12"/>', KP({ on: 4, wait: '@math' }));
    for (i = 0; i < 8; i++) s += part('<rect class="card" x="' + (132 + i * 46) + '" y="500" width="40" height="46" rx="7"/>' + text(152 + i * 46, 531, LT[i], { a: 'middle' }), { on: 4, now: ['5@letters'], cls: 'plain', wait: L(4, '@needs', 0) + i * 60 });
    s += t.txt(132, 590, 'You see 8 characters', { on: 4, wait: '@numbers' }) + t.ar('M516,523 H688', [700, 523], { on: 5, wait: '@sees' }) + t.block(716, 494, 170, 58, '78307', BLUE[0], BLUE[1], { on: 5, now: ['5@numbers'], wait: '@numbers' }) + t.txt(716, 590, 'The model sees one number', { on: 5, wait: '@numbers' });
    return { s: s, dy: 4 };
  };

  // the row of steps 6 and 7: a card for the question, then the tokens
  function qcard(x, y) { var w = k.tw('Question') + 66; return { w: w, s: '<rect class="card" x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8"/>' + k.icon('chat', x + 24, y, .86) + text(x + 46, y + 8.2, 'Question') }; }
  // the row of steps 7 to 9 with a body: the question, then the pieces of the answer. n: how many pieces; hot: [index] pieces that a pick brings
  var ROW = function (id, W, extra) { var v = k.studio, mono = function (q) { return '<span style="font-family:\'JetBrains Mono\',monospace;letter-spacing:0">' + q + '</span>'; };
    var P = function (i) { return i < 0 ? { x: 96 + QC.w / 2, y: RY, z: 0, rx: -16 } : { x: W[i].cx, y: RY, z: 0, rx: -16 }; };
    return { P: P, svg: v.solid(id + 'q', 'Question', QC.w - 2, 50, 'sky', { d: 30, fs: 24, r: 12 }) + W.map(function (w, i) { return v.solid(id + i, mono(TOK[i]), w.w - 1, 50, extra && extra.indexOf(i) >= 0 ? 'blue' : ['#F3F7FE', '#E7EFFC', '#DAE5F7', '#A9BEE0', '#1B2438'], { d: 30, fs: 21, r: 10 }); }).join('') }; };
  // a piece rises for a moment when the model reads it
  var HOP = function (p, a, z) { var v = k.studio; return [[0, p], [a, p, v.IO], [a + 200, Object.assign({}, p, { z: z || 44, y: p.y - 6 }), v.IO], [a + 520, p]]; };
  var RY = 160, QC = qcard(96, RY), R7 = line(96 + QC.w + 8, RY, 6), BX = 600, BW = 330, BY = [306, 364, 422, 480];

  // step 7: the chances of the token after "paydates"
  S[7] = function () {
    var s = '', W = R7, i, N = [['.next', 51, '51%', 4, '@next'], ['.move', 19, '19%', 4, '@move'], ['.work', 8, '8%', 5, '@work'], ['.add', 6, '6%', 5, '@add']];
    s += t.txt(96, 115, 'The text so far', { on: 0 }, B);
    var v = k.studio, D = k.d3, R = ROW('r7', W.slice(0, 5)), tr = { r7q: { 0: function () { return [[0, R.P(-1)]]; }, 2: function () { return HOP(R.P(-1), L(2, '@question', 0)); } } };
    for (i = 0; i < 5; i++) (function (i) { tr['r7' + i] = { 0: function () { return [[0, R.P(i)]]; }, 1: function () { return v.slide(R.P(i), 80 + i * 170, 640, 420); }, 2: function () { return HOP(R.P(i), L(2, '@start', 0) + i * 130); } }; })(i);
    tr.r7q[1] = function () { return v.slide(R.P(-1), 0, 640, 420); }; s += v.scene(R.svg, { on: 0 }, 'r7c', [2600, '40% 22%']);
    s += part(k.slot(W[5].x, RY, 74, '?'), KP({ on: 1, now: ['1@name', '7@name'], wait: '@before' }));
    s += k.model(250, 390, 1.1, 'm6', { on: 1, now: ['2@model', '7@model'], wait: 400 }) + t.ar('M250,190 V268', [250, 280], { on: 2, now: ['2@reads'], wait: '@reads' }, NAVY, { a: 90 }) + t.txt(268, 240, 'Read', { on: 2, wait: '@reads' });
    s += t.ar('M366,390 H546', [558, 390], { on: 3, now: ['3@gives'], wait: '@gives' }) + part(text(462, 376, 'Chances', { a: 'middle' }), KP({ on: 3, wait: '@chance' })) + t.txt(BX, 262, 'The next token', { on: 3, wait: '@token' }, B);
    N.forEach(function (n, j) { s += k.odd(BX, BY[j], BW, n[0], n[1], n[2], { on: n[3], now: [n[3] + n[4], 6], wait: n[4] }); });
    s += part(text(BX, 546, 'All other tokens: 16%', { c: 'k' }), KP({ on: 5, wait: '@six' })) + part(k.note(BX, 578, 'Real chances of the small model'), KP({ on: 5, wait: '@six' }));
    s += t.tag('All four look like good names', 760, 620, { on: 6, off: 7, now: [6], wait: '@good' }) + t.tag('Which one is in the file? Not known', 760, 620, { on: 7, now: [7], wait: '@know' });
    return { s: s, go: D.play(tr, 7, { 2: function (mv) { k.pulse('m6', mv, [L(2, '@reads')]); }, 3: function (mv) { k.pulse('m6', mv, [L(3, '@gives')]); } }) };
  };

  // step 8: the loop
  S[8] = function () {
    var s = '', W = R7, i, A = [['.next', 51, '51%'], ['.move', 19, '19%'], ['.work', 8, '8%'], ['.add', 6, '6%']], Z = [['_working', 50, '50%'], ['_day', 14, '14%'], ['_work', 11, '11%'], ['_due', 6, '6%']];
    s += t.txt(96, 115, 'The text so far', { on: 0 }, B);
    var v = k.studio, D = k.d3, NW = W.slice(0, 11), R = ROW('r8', NW, [5, 6, 7, 8, 9, 10]), tr = { r8q: { 0: function () { return [[0, R.P(-1)]]; }, 2: function () { return HOP(R.P(-1), L(2, '@reads', 0)); } } };
    // a picked piece flies from its bar to the end of the row
    var FLY = function (i, from, at) { var p = R.P(i), f = { x: from[0], y: from[1], z: 60, rx: -16 }; return [[0, Object.assign({ o: 0 }, f)], [at, Object.assign({ o: 0 }, f)], [at + 160, f, v.IO], [at + 760, Object.assign({}, p, { y: p.y - 46, z: 70 }), v.IN], [at + 980, p, v.OUT], [at + 1080, Object.assign({}, p, { y: p.y - 4 }), 'ease-in'], [at + 1180, p]]; };
    NW.forEach(function (w, i) { var id = 'r8' + i; tr[id] = { 0: function () { return [[0, i < 5 ? R.P(i) : { o: 0 }]]; } }; if (i < 5) tr[id][2] = function () { return HOP(R.P(i), L(2, '@longer', -200) + i * 90); }; });
    tr.r85[2] = function () { return FLY(5, [BX + 60, BY[3]], 0); }; tr.r86[3] = function () { return FLY(6, [BX + 60, BY[0]], L(3, '@working', -100)); };
    [['@day', 7, 0], ['@date', 8, 0], ['@date', 9, 260], ['@brackets', 10, 0]].forEach(function (q) { tr['r8' + q[1]][4] = function () { return v.drop(R.P(q[1]), L(4, q[0], 0) + q[2], 620, 34); }; });
    s += v.scene(R.svg, { on: 0 }, 'r8c', [2600, '40% 22%']);
    s += part(k.slot(W[5].x, RY, W[5].w, '?'), KP({ on: 0, off: 2 })) ;
    s += k.model(250, 390, 1.1, 'm7', { on: 0, now: ['2@model', '3@gives'] }) + t.ar('M250,190 V268', [250, 280], { on: 0, now: ['2@reads'] }, NAVY, { a: 90 }) + t.txt(268, 240, 'Read', { on: 0 }) + t.ar('M366,390 H546', [558, 390], { on: 0, now: ['3@gives'] }) + part(text(462, 376, 'Chances', { a: 'middle' }), KP({ on: 0 })) + t.txt(BX, 262, 'The next token', { on: 0 }, B);
    A.forEach(function (n, j) { s += k.odd(BX, BY[j], BW, n[0], n[1], n[2], { on: 0, off: 3, now: j === 3 ? ['1@picked', '1@add'] : [] }, j === 3 ? NAVY : 0); });
    Z.forEach(function (n, j) { s += k.odd(BX, BY[j], BW, n[0], n[1], n[2], { on: 3, now: j ? [] : ['3@pick'], wait: L(3, '@new', 0) + j * 120 }, j ? 0 : NAVY); });
    s += t.ar('M1070,280 C1070,216 1010,250 900,232 C840,222 812,214 806,200', [805, 190], { on: 1, now: ['1@picked', '2@goes', '4@loop'], wait: '@picked' }, NAVY, { a: -96 }) + t.txt(1092, 262, 'Pick, add', { on: 1, wait: '@picked' });
    s += t.block(BX, 520, 254, 56, 'Stop: end token', RED[0], RED[1], { on: 5, now: ['5@end'], wait: '@end' }) + t.block(BX + 272, 520, 254, 56, 'Stop: length limit', RED[0], RED[1], { on: 5, now: ['5@limit'], wait: '@limit' });
    s += t.tag('More tokens, more time', 250, 552, { on: 6, now: ['6@time'], wait: '@long' }) + t.tag('Next-token prediction', BX + 263, 614, { on: 7, now: [7], wait: '@next' }) + part(k.note(96, 622, 'Real chances of the small model'), KP({ on: 0 }));
    return { s: s, go: D.play(tr, 7, { 2: function (mv) { k.pulse('m7', mv, [L(2, '@reads')]); }, 3: function (mv) { k.pulse('m7', mv, [0]); }, 4: function (mv) { k.pulse('m7', mv, [0, L(4, '@day'), L(4, '@date')]); } }) };
  };

  // step 9: eight tries, eight answers. Three tries at zero, one answer
  S[9] = function () {
    var s = '', X = 96, W = 1088, Y = 142, H = 52, c = '#A9BBDB', C = k.tokd, F = C.f, LX = 96, LW = 640, LY = 240, RX = 764, RW = 420, ln = function (i) { return LY + 76 + i * 37; };
    s += t.txt(X, 290, 'One question, two names', { on: 0, off: 4 }, B) + t.chip(X, 334, 400, 'paydates.add_working_day(due)', { on: 0, off: 4, now: ['1@two'] }) + t.chip(X + 430, 334, 340, 'get_next_working_day(due)', { on: 0, off: 4, now: ['1@two'] });
    s += t.txt(X, 116, 'The chances of the first token of the name', { on: 1, wait: '@question' }, B);
    var v = k.studio, D = k.d3, x0 = X, SH = [['.next 51%', .51, 'sky'], ['.move 19%', .19, 'mint'], ['.work', .08, 'sand'], ['.add', .06, 'violet'], ['other', .16, 'slate']].map(function (q) { var o = { t: q[0], w: q[1] * W, c: q[2], x: x0 + q[1] * W / 2 }; x0 += q[1] * W; return o; }), tr = {}, SP = function (i, more) { return Object.assign({ x: SH[i].x, y: Y + H / 2, z: 0, rx: -16 }, more); };
    s += v.scene(SH.map(function (q, i) { return v.solid('s9' + i, q.t, q.w - 3, H, q.c, { d: 34, fs: 23, r: 10 }); }).join(''), { on: 1, wait: '@question' }, 's9c', [2600, '50% 20%']);
    SH.forEach(function (q, i) { tr['s9' + i] = { 0: function () { return [[0, { o: 0 }]]; }, 1: function () { return v.slide(SP(i), L(1, '@question', 0) + i * 110, 640, 320); } }; });
    var UP = { y: Y + H / 2 + 4, z: 40 }; tr.s90[2] = function () { return HOP(SP(0), L(2, '@best', 0)); }; tr.s90[6] = function () { var a = L(6, '@best', 0); return [[0, SP(0)], [a, SP(0), v.IO], [a + 420, SP(0, UP)]]; };
    // the pick: the block of .add comes forward, then it goes back when the luck is zero
    tr.s93[3] = function () { var a = L(3, '@luck', 0) + 2000; return [[0, SP(3)], [a, SP(3), v.IO], [a + 420, SP(3, UP)]]; }; tr.s93[6] = function () { return [[0, SP(3, UP)], [200, SP(3, UP), v.IO], [620, SP(3)]]; };
    s += part('<path id="pin8" d="M0,0 l-9,15 h18 Z" fill="' + NAVY + '"/>', { on: 3, off: 6, now: [], cls: 'keep plain', wait: '@luck' });
    s += t.ide(LX, LY, LW, 372, '8 tries, normal setting', { on: 4, now: [], wait: '@asked' });
    ['due.' + F('add_working_days') + '(1)', F('set_due_date') + '(' + F('get_next_working_day') + '(due))', '(due + timedelta(days=1)).' + F('workday') + '()', 'paydates.' + F('add_working_day') + '(due)', F('get_next_working_day') + '(due)', 'paydates.' + F('move_due_date') + '(due)', 'paydates.' + F('working_day') + '(due.date())', F('add_working_days') + '(due, 1)'].forEach(function (q, i) { s += t.src(LX + 12, ln(i), LW - 24, i + 1, q, { on: 4, now: ['4@different'], wait: L(4, '@asked', 0) + 300 + i * 260 }); });
    s += t.card(RX, LY, RW, ['Temperature', 'How much luck is in the pick'], { on: 5, now: ['5@temperature'], wait: '@setting' }) + part(text(RX + 22, LY + 128, 'At zero: the best token wins'), KP({ on: 6, now: [], wait: '@zero' }));
    s += t.ide(RX, 398, RW, 166, '3 tries at zero', { on: 7, now: [], wait: '@asked' }) + [0, 1, 2].map(function (i) { return t.src(RX + 12, 470 + i * 34, RW - 24, i + 1, F('next_working_day') + '(due)', { on: 7, now: ['7@next'], wait: L(7, '@three', 0) + i * 300 }); }).join('');
    s += t.block(RX, 580, RW, 40, 'Not in the file either', RED[0], RED[1], { on: 8, now: ['8@wrong'], wait: '@wrong' }) + part(k.note(LX, 636, 'Real answers of the small model'), KP({ on: 4, wait: '@different' }));
    var P = function (f) { return [X + W * f, Y + H + 10]; };
    return { s: s, go: D.play(tr, 8, { 3: function (mv) { var u = L(3, '@luck', 0); k.fly('pin8', mv, [[0, P(.03), 1], [u, P(.03), 1, E], [u + 700, P(.95), 1, E], [u + 1300, P(.2), 1, E], [u + 2000, P(.81), 1]]); }, 4: function () { k.fly('pin8', false, [[0, P(.81), 1]]); }, 5: function () { k.fly('pin8', false, [[0, P(.81), 1]]); } }) };
  };
})();
