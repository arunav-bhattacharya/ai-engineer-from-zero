/* Steps 2 to 9: two chats and two numbers, the grandfather (one time), the place of the model, tokens, chances, the loop, the luck.
   The chances, the token numbers and the 100 picks come from real runs of qwen3.5:4b (.work/story/w01d2/facts4). The screens of Claude Code are drawings. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, h = k.home, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, E = 'cubic-bezier(.45,0,.2,1)';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], RED = ['#F6E9E3', '#C79C8C'];
  function card(c, id, o) { return part((id ? '<g id="' + id + '">' : '') + c.s + (id ? '</g>' : ''), Object.assign({ cls: 'plain' }, o)); }
  function flyIn(id, mv, u, from, d) { k.fly(id, mv, [[0, from, 0], [u, from, 0], [u + 200, from, 1, E], [u + 200 + (d || 700), [0, 0], 1]]); }
  k.card = card; k.flyIn = flyIn; k.COL = { BLUE: BLUE, OK: OK, RED: RED };

  // step 2: the terminal with Claude Code at the left; at the right the change, the issue and the rule
  var MONO = function (x, y, q) { return '<text class="mono cc" xml:space="preserve" x="' + x + '" y="' + y + '" style="fill:#fff">' + q + '</text>'; };
  // a request of two lines in Claude Code
  k.you2 = function (x, y, ww, a, b, o) { return part('<rect x="' + x + '" y="' + (y - 19) + '" width="' + ww + '" height="70" rx="3" fill="#33342F"/><path d="M' + (x + 13) + ',' + (y - 6) + ' l6,6 l-6,6" fill="none" stroke="#9A9A96" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>' + MONO(x + 32, y + 7, a) + MONO(x + 32, y + 39, b), Object.assign({ cls: 'code dark' }, o)); };
  S[2] = function () {
    var s = '', X = 96, W = 630, IX = X + 14, IW = W - 28, y = function (i) { return 246 + i * 37; }, RX = 764, RW = 420, A = 'Add a $25 late fee to the bill app.', Z = 'Customers get a few free days first.';
    s += t.claude(X, 106, W, 470, { on: 0, now: ['2@claude'] }, { cwd: '~/bill-app' }) + t.ask(IX, y(0) + 4, IW, { on: 0, off: '2@asks' });
    s += k.you2(IX, y(0), IW, A, Z, { on: 2, off: '6@new', wait: '@asks' }) + t.did(IX, y(2), IW, 'Write', 'fees.py', { on: 3, off: '6@new', now: ['3@code'], wait: '@writes' }) + t.out(IX, y(3), IW, 'GRACE_DAYS = 3', { on: 3, off: '6@new', now: ['5@three'], wait: '@code' }) + t.out(IX, y(4), IW, 'LATE_FEE = 25', { on: 3, off: '6@new', wait: '@code+200' });
    s += t.did(IX, y(5), IW, 'Write', 'test_fees.py', { on: 3, off: '6@new', now: [], wait: '@tests' }) + t.did(IX, y(6), IW, 'Bash', 'uv run pytest', { on: 3, off: '6@new', wait: '@all' }) + t.out(IX, y(7), IW, '3 passed', { on: 3, off: '6@new', now: ['3@pass'], wait: '@pass' }) + t.says(IX, y(8), IW, 'The late fee is ready.', { on: 3, off: '6@new', wait: '@change' });
    // a new chat: the same request, another number
    s += t.you(IX, y(0), IW, '/clear', { on: 6, now: [], wait: '@new' }) + k.you2(IX, y(1) + 4, IW, A, Z, { on: 6, wait: '@chat' }) + t.did(IX, y(3) + 6, IW, 'Write', 'fees.py', { on: 6, wait: '@code' }) + t.out(IX, y(4) + 6, IW, 'GRACE_DAYS = 5', { on: 6, now: ['6@five', '7@numbers'], wait: '@says' }) + t.out(IX, y(5) + 6, IW, 'LATE_FEE = 25', { on: 6, wait: '@five' });
    s += t.who('Tom', 830, 176, 1.05, { on: 0, now: ['1@tom', '2@he', '6@tom', '7@he'] }) + k.duo(920, 128, 264, 'Bill app', 'Pays the bills', { on: 1, now: ['1@app'], wait: '@app' }, '#8DA3C4');
    s += t.pr(RX, 262, RW, 118, 'Add a late fee', 57, { on: 3, off: 4, now: ['3@change'], wait: '@change' }).replace('>Open<', '><') + t.approved(RX + 20, 348, 'It is live', { on: 3, off: 4, wait: '@live' }) + part('<rect x="' + (RX + RW - 144) + '" y="270" width="136" height="40" fill="#fff"/><rect x="' + (RX + RW - 138) + '" y="274" width="122" height="32" rx="16" fill="#8250DF"/>' + k.real.pull(RX + RW - 118, 290, '#fff') + '<text x="' + (RX + RW - 103) + '" y="297" style="font-size:20px;fill:#fff;font-weight:600">Merged</text>', KP({ on: 3, off: 4, now: [], wait: '@change' }));
    s += t.issue(RX, 262, RW, 268, 'A fee on day 5', 61, { on: 4, now: ['4@issue'], wait: '@issue' }, { repo: 'pay-river / bill-app' }) + t.comment(RX + 16, 396, RW - 32, 'support', [['The customer paid', 'on day 5'], ['The app took', '$25', null, '#A03E28']], { on: 4, now: [], wait: '@customer' });
    s += k.duo(RX, 542, RW, 'late-fees, in the wiki', 'The rule: 7 free days', { on: 5, now: ['5@rule', '5@seven'], wait: '@rule' }, '#7FA487');
    s += t.tag('Where do these numbers come from?', X + W / 2, 612, { on: 7, now: [7], wait: '@where' });
    return { s: s, dy: 4 };
  };

  // step 3: the grandfather tells a story from memory, one word at a time
  S[3] = function () {
    var s = '', cx = 950, cy = 330, i, books = '', BC = ['#8DA3C4', '#C07F6E', '#93AB90', '#A394B8', '#5E9698', '#8E9F66', '#6E86AB'], W = k.words(h.SX, h.SY, ['Once', 'upon', 'a', 'time', 'there']), G = [h.head[0] + 34, h.head[1] - 40];
    s += h.room({ on: 0 }) + h.child({ on: 0, now: ['1@child', '1@she'] }) + h.seat({ on: 0 }) + h.nChild('Child', { on: 1, off: 4, now: ['1@child'], wait: '@child' }) + part(k.bubble(540, 236, 'A story about a bear!', 420), { on: 1, off: 2, now: ['1@story'], wait: '@wants' });
    s += h.man({ on: 2, now: ['2@grandfather', '4@says', '6@says'], wait: '@grandfather' }) + h.nMan('Grandfather', { on: 2, now: ['2@grandfather'], wait: '@grandfather+300' });
    s += part(draw('Book', 772, 632, 2) + k.cross(772, 622) + label(0, 626, 'No book', null, { left: 820 }), { on: 2, now: ['2@book'], wait: '@book' });
    s += part(k.cloud(cx, cy, 420, 190, h.head[0] + 34, h.head[1] + 6), { on: 2, now: [], cls: 'keep', wait: '@memory' });
    for (i = 0; i < 14; i++) { var x = cx - 156 + (i % 7) * 52, y = cy - 40 + Math.floor(i / 7) * 78; books += '<g transform="translate(' + x + ' ' + y + ')"><rect x="-17" y="-25" width="34" height="50" rx="3" fill="' + BC[(i * 3) % 7] + '"/><path d="M-11,-25 V25" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><rect x="-5" y="-14" width="16" height="9" rx="1.5" fill="#fff" fill-opacity=".85"/></g>'; }
    s += part(books, KP({ on: 2, now: [3], wait: '@memory+300' })) + t.tag('Stories that he heard', cx, 466, { on: 3, now: [3], wait: '@stories' });
    ['@once', '@upon', '@a'].forEach(function (w, j) { s += card(W[j], '', { on: 4, now: ['4@before', '5' + w], wait: L(4, '@word', 0) + j * 250 }); });
    s += part(k.slot(W[3].x, h.SY, W[3].w, '?'), KP({ on: 4, off: '5@time', now: ['4@fit'], wait: '@fit' })) + part(k.bubble(G[0], G[1], 'time', h.head[0]), { on: 5, off: 6, now: ['5@time'], wait: '@time' }) + card(W[3], 'wt', { on: 6, now: ['6@says'] });
    s += part(k.slot(W[4].x, h.SY, W[4].w, '?'), KP({ on: 6, now: ['6@next'], wait: '@next' })) + part(arrow('M' + (W[4].x + W[4].w + 12) + ',' + h.SY + ' h54', [W[4].x + W[4].w + 78, h.SY], NAVY) + text(W[4].x + W[4].w + 92, h.SY + 8, 'and so on'), { on: 6, now: ['6@grows'], cls: 'draw keep', wait: '@story' });
    return { s: s, go: { 6: function (mv) { flyIn('wt', mv, L(6, '@says', 200), [G[0] - W[3].cx, G[1] + 16 - h.SY], 800); } } };
  };

  // step 4: the name that he does not know, and then the book
  S[4] = function () {
    var s = '', W = k.words(h.SX, h.SY, ['The', 'bear', 'is', 'called', 'Bruno']), O = k.words(W[4].x, h.SY, ['Otto'])[0], G = [h.head[0] + 34, h.head[1] - 40], c = [960, 340], X = 740, Y = 214, PW = 440, R = [308, 356, 404], e = W[4].x + W[4].w;
    s += h.room({ on: 0 }) + h.child({ on: 0, now: ['1@child', '5@child'] }) + h.seat({ on: 0 }) + h.man({ on: 0, off: '5@opens', now: ['2@grandfather', '3@says'] }) + h.man({ on: 5, now: ['5@opens', '6@read'], wait: '@opens' }, { book: 'open' }) + h.book('bk', { on: 5, off: '5@opens', now: ['5@book'], wait: '@gives' }) + h.nMan('Grandfather', { on: 0, now: ['2@grandfather'] });
    s += part(k.bubble(540, 236, 'What is his name?', 420), { on: 1, off: 3, now: ['1@what'], wait: '@asks' });
    s += part(k.cloud(c[0], c[1], 380, 220, h.head[0] + 34, h.head[1] + 6) + text(852, 302, 'The forest') + text(852, 350, 'The honey') + k.tick(1062, 294) + k.tick(1062, 342), KP({ on: 1, off: 5, now: [], wait: 400 })) + part(k.hi(838, 390, 244, 1) + text(852, 398, 'The name', { c: 'badt' }) + k.xmark(1062, 390), KP({ on: 2, off: 5, now: ['2@name'], wait: '@name' }));
    ['@the', '@bear', '@is', '@called'].forEach(function (w, i) { s += card(W[i], '', { on: 3, now: ['3' + w], wait: w }); });
    s += part(k.bubble(G[0], G[1], 'Bruno', h.head[0]), { on: 3, off: 5, now: ['3@bruno'], wait: '@bruno' }) + card(W[4], '', { on: 3, off: '6@otto', now: ['3@bruno', '4@bruno'], wait: '@bruno' });
    s += part(k.tick(e + 36, h.SY - 1) + text(e + 56, h.SY + 8, 'sounds right'), KP({ on: 4, off: 6, wait: '@right' })) + part(k.xmark(e + 226, h.SY) + text(e + 246, h.SY + 8, 'he made it up', { c: 'badt' }), KP({ on: 4, off: 6, wait: '@made' }));
    s += part(k.bubble(540, 236, 'Look in the book!', 420), { on: 5, off: 6, now: ['5@gives'], wait: '@gives' });
    s += part('<path d="M' + (h.knees[0] + 6) + ',' + h.knees[1] + ' L' + X + ',' + (Y + 12) + ' V' + (Y + 238) + ' Z" fill="' + NAVY + '" fill-opacity=".07"/>', KP({ on: 5, now: [], wait: '@opens' })) + part(k.paper(X, Y, PW, 236, 'Page 1', NAVY), KP({ on: 5, now: [], wait: '@opens' }));
    ['Once upon a time', 'there lived a bear.', 'His name was Otto.'].forEach(function (q, i) { s += part(k.hi(X + 14, R[i], PW - 28) + text(X + 30, R[i] + 8.2, q), KP({ on: 5, now: i === 2 ? ['6@otto'] : [], wait: L(5, '@opens', 0) + 300 + i * 250 })); });
    s += card(O, '', { on: 6, now: ['6@otto'], wait: '@otto' }) + part(k.tick(O.x + O.w + 26, h.SY - 1) + text(O.x + O.w + 46, h.SY + 8, 'he read it'), KP({ on: 6, wait: '@read' }));
    // the closed book goes from the bed to his knees
    var d = [h.hand[0] - h.knees[0], h.hand[1] - h.knees[1]], g = L(5, '@book', 0);
    return { s: s, go: { 5: function (mv) { k.fly('bk', mv, [[0, d, 1], [g, d, 1, E], [g + 900, [0, 0], 1]]); } } };
  };

  // step 5: the laptop with Claude Code and the project, the server with the model, and the page of the wiki that nobody sends
  S[5] = function () {
    var s = '', LX = 104, LW = 560, SX = 838, SW = 346, MX = 1011, i, pg = '', RY5 = 526;
    s += t.laptop(LX, 112, LW, { on: 0, now: ['2@laptop'] }) + t.txt(LX + 26, 156, 'Tom’s laptop', { on: 0 }, B);
    s += t.claude(LX + 24, 174, LW - 48, 172, { on: 0, now: ['1@claude', '2@claude', '6@claude'] }, { cwd: '~/bill-app' }) + t.you(LX + 36, 316, LW - 72, 'Add a $25 late fee to the bill app.', { on: 1, now: ['6@request'], wait: 300 });
    s += t.block(LX + 24, 360, 240, 58, 'bills.py', '#F1F3F7', '#AEB8CB', { on: 1, now: ['6@files'], wait: 500 }, 'code') + t.block(LX + 288, 360, 248, 58, 'test_bills.py', '#F1F3F7', '#AEB8CB', { on: 1, now: ['6@files'], wait: 700 }, 'code');
    s += part('<rect class="hl" x="' + (SX - 7) + '" y="105" width="' + (SW + 14) + '" height="370" rx="20"/><rect x="' + SX + '" y="112" width="' + SW + '" height="356" rx="16" fill="#F5F2FA" stroke="#A08FB5" stroke-width="2" stroke-dasharray="8 7"/>', KP({ on: 1, now: ['2@server'], wait: '@part' })) + t.txt(SX + 24, 156, 'Server on the internet', { on: 2, wait: '@server' }, B);
    s += k.model(MX, 262, 1, 'm4', { on: 1, now: ['1@model', '2@model', '8@memory'], wait: '@part' }) + t.tag('LLM', MX + 118, 354, { on: 3, now: ['3@llm'], wait: '@llm' });
    s += part(text(MX, 430, 'Reads text, writes text', { a: 'middle' }), KP({ on: 3, off: 4, wait: '@reads' }));
    s += t.block(SX + 28, 394, SW - 56, 56, 'Weights: its memory', BLUE[0], BLUE[1], { on: 4, now: [4, '5@numbers'], wait: '@weights' });
    for (i = 0; i < 6; i++) pg += k.page(SX + 48 + i * 50, 576, .92); s += part(pg, KP({ on: 5, now: [], wait: '@texts' })) + part(text(MX, 634, 'Very many texts', { a: 'middle' }), KP({ on: 5, wait: '@texts' })) + t.ar('M' + MX + ',540 V490', [MX, 478], { on: 5, now: ['5@training'], wait: '@training' }, NAVY, { a: -90 }) + t.txt(MX + 18, 516, 'Training', { on: 5, wait: '@training' });
    s += t.ar('M' + (LX + LW - 16) + ',262 H882', [894, 262], { on: 6, now: ['6@sends'], wait: '@sends' }) + t.tag('Prompt', 752, 226, { on: 6, now: ['6@prompt'], wait: '@prompt' }) + part(text(752, 298, 'only this text', { a: 'middle' }), KP({ on: 6, wait: '@called' }));
    s += k.duo(LX, RY5, 296, 'late-fees, in the wiki', '7 free days', { on: 7, now: ['7@rule', '7@wiki'], wait: 0 }, '#7FA487') + part('<path class="wire dash" d="M' + (LX + 306) + ',573 H436" stroke="' + BAD + '" stroke-width="2.4"/>' + k.cross(454, 573), KP({ on: 7, now: ['7@never'], wait: '@never' }));
    s += k.duo(484, RY5, 338, 'It has no book', 'So it writes from memory', { on: 8, now: [8], wait: '@book' }, BAD, {}, { on: 8, wait: '@write' });
    return { s: s, dy: 4, go: { 3: function (mv) { k.pulse('m4', mv, [L(3, '@reads')]); }, 8: function (mv) { k.pulse('m4', mv, [L(8, '@write')]); } } };
  };

  // the tokens of the line of code, with their numbers (tokenizer of qwen3.5). In the row of steps 7 and 8 the space is the sign of a space, and the bent arrow is a new line
  var TOK6 = ['GR', 'ACE', '_DAYS', '=', 'space', '3'], ID = ['8362', '5401', '86184', '283', '220', '18'], TOK = ['GR', 'ACE', '_DAYS', '=', '␣', '3', '↵', 'L', 'ATE', '_F', 'EE', '=', '␣', '2', '5'];
  function line(x, y, gap, list, ids) { return list.map(function (w, i) { var W = Math.max(k.tw(w) + 26, ids ? k.tw(ids[i]) + 30 : 0, 38), r = { x: x, w: W, cx: x + W / 2, y: y, s: '<rect class="card" x="' + x + '" y="' + (y - 21) + '" width="' + W + '" height="42" rx="8"/>' + text(x + W / 2, y + 8.2, w, { a: 'middle' }) }; x += W + gap; return r; }); }

  // step 6: one line of code in six tokens, and their numbers
  S[6] = function () {
    var s = '', C = k.tokd, P = line(0, 304, 44, TOK6, ID), n = P.length - 1, x0 = 640 - (P[n].x + P[n].w) / 2, LT = '_DAYS'.split(''), i;
    P = line(x0, 304, 44, TOK6, ID);
    s += t.ide(96, 108, 1088, 104, 'fees.py', { on: 0, now: ['3@line'] }) + t.src(108, 184, 1064, 1, 'GRACE_DAYS = ' + C.n('3'), { on: 0, now: [] });
    P.forEach(function (w, j) { s += card(w, '', { on: 1, now: ['1@tokens'].concat(j < 3 ? ['2@part', '3@name'] : [['3@equal'], ['3@space'], ['3@three#2']][j - 3]), wait: L(1, '@pieces', 0) + j * 130 }) + part(arrow('M' + w.cx + ',332 V358', [w.cx, 370], NAVY, { a: 90 }), { on: 4, now: [], cls: 'draw keep', wait: L(4, '@number', 0) + j * 130 }) + part(text(w.cx, 400, ID[j], { a: 'middle', s: t.bold }), KP({ on: 4, wait: L(4, '@number', 0) + 300 + j * 130 })); });
    s += t.tag('Tokens', 150, 247, { on: 1, off: 3, now: ['1@tokens'], wait: '@tokens' }) + t.tag('6 tokens', 156, 247, { on: 3, now: ['3@six'], wait: '@six' });
    s += part(k.note(96, 446, 'Real numbers from the model qwen3.5'), KP({ on: 4, wait: '@math' }));
    s += part('<rect class="sheet" x="96" y="470" width="1088" height="150" rx="12"/>', KP({ on: 4, wait: '@math' }));
    for (i = 0; i < 5; i++) s += part('<rect class="card" x="' + (132 + i * 46) + '" y="500" width="40" height="46" rx="7"/>' + text(152 + i * 46, 531, LT[i], { a: 'middle' }), { on: 4, now: ['5@letters'], cls: 'plain', wait: L(4, '@needs', 0) + i * 60 });
    s += t.txt(132, 590, 'You see 5 characters', { on: 4, wait: '@numbers' }) + t.ar('M400,523 H688', [700, 523], { on: 5, wait: '@sees' }) + t.block(716, 494, 170, 58, '86184', BLUE[0], BLUE[1], { on: 5, now: ['5@numbers'], wait: '@numbers' }) + t.txt(716, 590, 'The model sees one number', { on: 5, wait: '@numbers' });
    return { s: s, dy: 4 };
  };

  // the row of steps 6 and 7: a card for the question, then the tokens
  function qcard(x, y) { var w = k.tw('Request') + 66; return { w: w, s: '<rect class="card" x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8"/>' + k.icon('chat', x + 24, y, .86) + text(x + 46, y + 8.2, 'Request') }; }
  // the row of steps 7 to 9 with a body: the question, then the pieces of the answer. n: how many pieces; hot: [index] pieces that a pick brings
  var ROW = function (id, W, extra) { var v = k.studio, mono = function (q) { return '<span style="font-family:\'JetBrains Mono\',monospace;letter-spacing:0">' + q + '</span>'; };
    var P = function (i) { return i < 0 ? { x: 96 + QC.w / 2, y: RY, z: 0, rx: -16 } : { x: W[i].cx, y: RY, z: 0, rx: -16 }; };
    return { P: P, svg: v.solid(id + 'q', 'Request', QC.w - 2, 50, 'sky', { d: 30, fs: 24, r: 12 }) + W.map(function (w, i) { return v.solid(id + i, mono(TOK[i]), w.w - 1, 50, extra && extra.indexOf(i) >= 0 ? 'blue' : ['#F3F7FE', '#E7EFFC', '#DAE5F7', '#A9BEE0', '#1B2438'], { d: 30, fs: 21, r: 10 }); }).join('') }; };
  // a piece rises for a moment when the model reads it
  var HOP = function (p, a, z) { var v = k.studio; return [[0, p], [a, p, v.IO], [a + 200, Object.assign({}, p, { z: z || 44, y: p.y - 6 }), v.IO], [a + 520, p]]; };
  var RY = 160, QC = qcard(96, RY), R7 = line(96 + QC.w + 8, RY, 6, TOK), BX = 600, BW = 330, BY = [306, 364, 422, 480];

  // step 7: the chances of the number after "GRACE_DAYS = "
  var N3 = [['3', 74, '74%'], ['5', 21, '21%'], ['7', 3, '3%']];
  S[7] = function () {
    var s = '', W = R7, i, w = ['@three', '@five', '@seven'];
    s += t.txt(96, 115, 'The text so far', { on: 0 }, B);
    var v = k.studio, D = k.d3, R = ROW('r7', W.slice(0, 5)), tr = { r7q: { 0: function () { return [[0, R.P(-1)]]; }, 2: function () { return HOP(R.P(-1), L(2, '@request', 0)); } } };
    for (i = 0; i < 5; i++) (function (i) { tr['r7' + i] = { 0: function () { return [[0, R.P(i)]]; }, 1: function () { return v.slide(R.P(i), 80 + i * 170, 640, 420); }, 2: function () { return HOP(R.P(i), L(2, '@start', 0) + i * 130); } }; })(i);
    tr.r7q[1] = function () { return v.slide(R.P(-1), 0, 640, 420); }; s += v.scene(R.svg, { on: 0 }, 'r7c', [2600, '40% 22%']);
    s += part(k.slot(W[5].x, RY, 60, '?'), KP({ on: 1, now: ['1@number'], wait: '@before' }));
    s += k.model(250, 390, 1.1, 'm6', { on: 1, now: ['2@model', '7@model'], wait: 400 }) + t.ar('M250,190 V268', [250, 280], { on: 2, now: ['2@reads'], wait: '@reads' }, NAVY, { a: 90 }) + t.txt(268, 240, 'Read', { on: 2, wait: '@reads' });
    s += t.ar('M366,390 H546', [558, 390], { on: 3, now: ['3@gives'], wait: '@gives' }) + part(text(462, 376, 'Chances', { a: 'middle' }), KP({ on: 3, wait: '@chance' })) + t.txt(BX, 262, 'The next token', { on: 3, wait: '@token' }, B);
    N3.forEach(function (n, j) { s += k.odd(BX, BY[j], BW, n[0], n[1], n[2], { on: j < 2 ? 4 : 5, now: [(j < 2 ? '4' : '5') + w[j], 6], wait: w[j] }); });
    s += part(k.tick(1162, BY[2]), KP({ on: 5, wait: '@right' })) + part(text(BX, 486, 'All other tokens: 2%', { c: 'k' }), KP({ on: 5, wait: '@three' })) + part(k.note(BX, 522, 'Real chances of a small model'), KP({ on: 5, wait: '@three' }));
    s += t.tag('All of them look good here', 760, 600, { on: 6, off: 7, now: [6], wait: '@good' }) + t.tag('Which one is the rule? Not known', 760, 600, { on: 7, now: [7], wait: '@know' });
    return { s: s, go: D.play(tr, 7, { 2: function (mv) { k.pulse('m6', mv, [L(2, '@reads')]); }, 3: function (mv) { k.pulse('m6', mv, [L(3, '@gives')]); } }) };
  };

  // step 8: the loop
  S[8] = function () {
    var s = '', W = R7, i, Z = [['new line', 99, '99%'], ['0', .6, '0.5%']], F = [['2', 99, '99%'], ['0', .7, '0.7%']];
    s += t.txt(96, 115, 'The text so far', { on: 0 }, B);
    var v = k.studio, D = k.d3, NW = W.slice(0, TOK.length), R = ROW('r8', NW, NW.map(function (q, i) { return i; }).slice(5)), tr = { r8q: { 0: function () { return [[0, R.P(-1)]]; }, 2: function () { return HOP(R.P(-1), L(2, '@reads', 0)); } } };
    // a picked piece flies from its bar to the end of the row
    var FLY = function (i, from, at) { var p = R.P(i), f = { x: from[0], y: from[1], z: 60, rx: -16 }; return [[0, Object.assign({ o: 0 }, f)], [at, Object.assign({ o: 0 }, f)], [at + 160, f, v.IO], [at + 760, Object.assign({}, p, { y: p.y - 46, z: 70 }), v.IN], [at + 980, p, v.OUT], [at + 1080, Object.assign({}, p, { y: p.y - 4 }), 'ease-in'], [at + 1180, p]]; };
    NW.forEach(function (w, i) { var id = 'r8' + i; tr[id] = { 0: function () { return [[0, i < 5 ? R.P(i) : { o: 0 }]]; } }; if (i < 5) tr[id][2] = function () { return HOP(R.P(i), L(2, '@longer', -200) + i * 90); }; });
    tr.r85[2] = function () { return FLY(5, [BX + 60, BY[0]], 0); }; tr.r86[3] = function () { return FLY(6, [BX + 60, BY[0]], L(3, '@line', 200)); };
    for (i = 7; i < 15; i++) (function (i) { tr['r8' + i][4] = function () { return v.drop(R.P(i), i < 13 ? L(4, '@loop', 0) + (i - 7) * 230 : L(4, '@twenty', 0) + (i - 13) * 260, 620, 34); }; })(i);
    s += v.scene(R.svg, { on: 0 }, 'r8c', [2600, '40% 22%']);
    s += part(k.slot(W[5].x, RY, W[5].w, '?'), KP({ on: 0, off: 2 }));
    s += k.model(250, 390, 1.1, 'm7', { on: 0, now: ['2@model', '3@gives'] }) + t.ar('M250,190 V268', [250, 280], { on: 0, now: ['2@reads'] }, NAVY, { a: 90 }) + t.txt(268, 240, 'Read', { on: 0 }) + t.ar('M366,390 H546', [558, 390], { on: 0, now: ['3@gives'] }) + part(text(462, 376, 'Chances', { a: 'middle' }), KP({ on: 0 })) + t.txt(BX, 262, 'The next token', { on: 0 }, B);
    N3.forEach(function (n, j) { s += k.odd(BX, BY[j], BW, n[0], n[1], n[2], { on: 0, off: 3, now: j ? [] : ['1@picked', '1@three'] }, j ? 0 : NAVY); });
    Z.forEach(function (n, j) { s += k.odd(BX, BY[j], BW, n[0], n[1], n[2], { on: 3, off: '4@fee', now: j ? [] : ['3@line'], wait: L(3, '@new', 0) + j * 120 }, j ? 0 : NAVY); });
    F.forEach(function (n, j) { s += k.odd(BX, BY[j], BW, n[0], n[1], n[2], { on: 4, now: j ? [] : ['4@twenty'], wait: L(4, '@fee', -60) + j * 120 }, j ? 0 : NAVY); });
    s += part(k.tick(BX + 12, BY[2] + 4) + text(BX + 34, BY[2] + 12, 'The request has it: a $25 late fee'), KP({ on: 4, now: ['4@right'], wait: '@right' }));
    s += t.ar('M1070,280 C1092,226 960,236 850,230 C740,224 ' + (W[5].cx + 6) + ',226 ' + (W[5].cx + 1) + ',204', [W[5].cx, 192], { on: 1, off: 4, now: ['1@picked', '2@goes'], wait: '@picked' }, NAVY, { a: -96 }) + t.txt(1092, 262, 'Pick, add', { on: 1, off: 4, wait: '@picked' });
    s += t.ar('M1034,282 C1034,236 ' + W[14].cx + ',246 ' + W[14].cx + ',204', [W[14].cx, 192], { on: 4, now: ['4@loop'], wait: '@loop' }, NAVY, { a: -90 }) + t.txt(912, 262, 'Pick, add', { on: 4, wait: 0 });
    s += t.block(BX, 500, 254, 56, 'Stop: end token', RED[0], RED[1], { on: 5, now: ['5@end'], wait: '@end' }) + t.block(BX + 272, 500, 254, 56, 'Stop: length limit', RED[0], RED[1], { on: 5, now: ['5@limit'], wait: '@limit' });
    s += t.tag('More tokens, more time', 250, 568, { on: 6, now: ['6@time'], wait: '@long' }) + t.tag('Next-token prediction', BX + 263, 602, { on: 7, now: [7], wait: '@next' }) + part(k.note(96, 622, 'Real chances of a small model'), KP({ on: 0 }));
    return { s: s, go: D.play(tr, 7, { 2: function (mv) { k.pulse('m7', mv, [L(2, '@reads')]); }, 3: function (mv) { k.pulse('m7', mv, [0]); }, 4: function (mv) { k.pulse('m7', mv, [0, L(4, '@fee'), L(4, '@twenty')]); } }) };
  };

  // step 9: one hundred picks of the number. Three tries at zero, one answer
  S[9] = function () {
    var s = '', X = 96, W = 1088, Y = 142, H = 52, C = k.tokd, LX = 96, LW = 640, LY = 240, RX = 764, RW = 420, i;
    s += t.txt(X, 290, 'One request, two numbers', { on: 0, off: 4 }, B) + t.chip(X, 334, 250, 'GRACE_DAYS = 3', { on: 0, off: 4, now: ['1@three'] }) + t.chip(X + 280, 334, 250, 'GRACE_DAYS = 5', { on: 0, off: 4, now: ['1@five'] });
    s += t.txt(X, 116, 'The chances of the number', { on: 1, wait: 0 }, B) + part(text(X + W, 116, 'Other: 2%', { a: 'end', c: 'k' }), KP({ on: 1, wait: 300 }));
    var v = k.studio, D = k.d3, x0 = X, SH = [['3: 74%', .74, 'sky'], ['5: 21%', .21, 'sand'], ['7', .03, 'mint'], ['', .02, 'slate']].map(function (q) { var o = { t: q[0], w: q[1] * W, c: q[2], x: x0 + q[1] * W / 2 }; x0 += q[1] * W; return o; }), tr = {}, SP = function (i, more) { return Object.assign({ x: SH[i].x, y: Y + H / 2, z: 0, rx: -16 }, more); };
    s += v.scene(SH.map(function (q, i) { return v.solid('s9' + i, q.t, q.w - 3, H, q.c, { d: 34, fs: 23, r: 10 }); }).join(''), { on: 1, wait: 0 }, 's9c', [2600, '50% 20%']);
    SH.forEach(function (q, i) { tr['s9' + i] = { 0: function () { return [[0, { o: 0 }]]; }, 1: function () { return v.slide(SP(i), 60 + i * 110, 640, 320); } }; });
    var UP = { y: Y + H / 2 + 4, z: 40 }; tr.s90[2] = function () { return HOP(SP(0), L(2, '@best', 0)); }; tr.s90[7] = function () { var a = L(7, '@best', 0); return [[0, SP(0)], [a, SP(0), v.IO], [a + 420, SP(0, UP)]]; };
    // the pick: this time the luck falls on the 5. It goes back when the luck is zero
    tr.s91[3] = function () { var a = L(3, '@luck', 0) + 2000; return [[0, SP(1)], [a, SP(1), v.IO], [a + 420, SP(1, UP)]]; }; tr.s91[4] = function () { return [[0, SP(1, UP)], [200, SP(1, UP), v.IO], [620, SP(1)]]; };
    s += part('<path id="pin8" d="M0,0 l-9,15 h18 Z" fill="' + NAVY + '"/>', { on: 3, off: 4, now: [], cls: 'keep plain', wait: '@luck' });
    // the hundred picks: 71 and 29, and an empty line for the 7
    s += part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="372" rx="12"/>' + text(LX + 24, LY + 40, '100 picks of this number', B), KP({ on: 4, now: [], wait: 0 }));
    var cell = function (a, b, c) { var q = ''; for (var j = a; j < b; j++) q += '<rect x="' + (LX + 24 + (j % 20) * 29.6).toFixed(1) + '" y="' + (LY + 62 + Math.floor(j / 20) * 29.6).toFixed(1) + '" width="24" height="24" rx="5" fill="' + c + '"/>'; return q; };
    for (i = 0; i < 10; i++) (function (i) { var a = i * 10, b = a + 10; s += part(cell(a, Math.min(b, 71), '#7E9FDA') + cell(Math.max(a, 71), b, '#D9BE8C'), KP({ on: 4, now: [], wait: L(4, '@pick', 0) + i * 150 })); })(i);
    [['3', '71 times', '#7E9FDA', 4, '@three'], ['5', '29 times', '#D9BE8C', 4, '@five'], ['7', 'never, and it is the rule', '#CFE8DF', 5, '@never']].forEach(function (q, j) { var y = LY + 246 + j * 42; s += part('<rect class="hl" x="' + (LX + 14) + '" y="' + (y - 20) + '" width="' + (LW - 28) + '" height="40" rx="8"/><rect x="' + (LX + 26) + '" y="' + (y - 13) + '" width="26" height="26" rx="6" fill="' + q[2] + '"/>' + k.mono(LX + 68, y + 8, q[0]) + text(LX + 104, y + 8, q[1], j === 2 ? { c: 'badt' } : {}), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += t.card(RX, LY, RW, ['Temperature', 'How much luck is in the pick'], { on: 6, now: ['6@temperature'], wait: '@setting' }) + part(text(RX + 22, LY + 128, 'At zero: the best token wins'), KP({ on: 7, now: [], wait: '@zero' }));
    s += t.ide(RX, 398, RW, 166, '3 tries at zero', { on: 8, now: [], wait: '@asked' }) + [0, 1, 2].map(function (i) { return t.src(RX + 12, 470 + i * 34, RW - 24, i + 1, 'GRACE_DAYS = ' + C.n('3'), { on: 8, now: ['8@three#2'], wait: L(8, '@three', 0) + i * 300 }); }).join('');
    s += t.block(RX, 578, RW, 40, 'The rule says 7', RED[0], RED[1], { on: 9, now: ['9@rule'], wait: '@wrong' }) + part(k.note(LX, 640, 'Real picks of a small model'), KP({ on: 4, wait: '@five' }));
    var P = function (f) { return [X + W * f, Y + H + 10]; };
    return { s: s, go: D.play(tr, 9, { 3: function (mv) { var u = L(3, '@luck', 0); k.fly('pin8', mv, [[0, P(.03), 1], [u, P(.03), 1, E], [u + 700, P(.95), 1, E], [u + 1300, P(.3), 1, E], [u + 2000, P(.85), 1]]); } }) };
  };
})();
