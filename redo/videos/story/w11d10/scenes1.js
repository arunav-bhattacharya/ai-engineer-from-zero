/* Steps 2 to 5, 8, 10 and 11: three numbers in the log, the archive (one time), what stands for what, the cost of a token, the way to one token, the start log, the test of the limit */
(function () {
  var k = KIT, S = k.S, V = k.v1, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#CDB88E'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#F0808A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes, kw: kw, st: st };

  S[2] = function () {
    var s = '', X = 300, W = 884, cw = 11.9, y = 312, c = function (i, n, q, op) { return w.cmd(X + 14 + i * cw, y, n * cw + 26, q, op); };
    s += w.who('Emma', 180, 330, 1.8, { on: 0, now: ['1@emma', '1@she', '5@emma'] });
    s += w.term(X, 112, W, 238, 'The server of the chat', { on: 1, now: ['1@log'], wait: '@runs' }) + w.cmd(X + 14, 194, W - 28, '$ vllm serve llama-70b --max-num-seqs 12', { on: 1, now: [], wait: '@runs' }) + w.cmd(X + 14, 260, 300, 'INFO  Engine 000:', { on: 1, now: [], wait: '@log' });
    s += c(0, 17, 'Running: ' + yes('12 reqs') + ',', { on: 2, now: ['2@running'], wait: '@twelve' }) + c(19, 17, 'Waiting: ' + no('28 reqs') + ',', { on: 2, now: ['2@waiting'], wait: '@twenty' }) + c(38, 25, 'GPU KV cache usage: ' + yes('17.0%'), { on: 3, now: ['3@cache', '3@seventeen'], wait: '@cache' });
    s += k.duo(X, 380, 280, 'Running: 12', 'They get tokens', { on: 2, now: ['2@running'], wait: '@running' }, '#7FA487') + k.duo(X + 302, 380, 280, 'Waiting: 28', 'Leo is one of them', { on: 2, now: ['2@waiting', '4@people'], wait: '@waiting' }, CLAY) + k.duo(X + 604, 380, 280, 'In use: 17%', '83% is free', { on: 3, now: ['3@seventeen', '4@room'], wait: '@seventeen' }, '#8DA3C4');
    s += w.block(X, 508, 431, 72, 'A larger chip? No', BAD[0], BAD[1], { on: 4, now: ['4@chip'], wait: '@larger' }) + w.block(X + 453, 508, 431, 72, 'What lies in the cache?', SAND[0], SAND[1], { on: 5, now: ['5@cache'], wait: '@wants' });
    return { s: s, dy: 2 };
  };

  // step 3: the archive
  S[3] = function () {
    var s = part(V.racks(), KP({ on: 0 })), X = 836, NM = ['client 1', 'client 2', 'client 3', 'client 4', 'client 5', 'client 6'];
    s += V.OLD.map(function (q) { return V.boxAt(q[0], q[1], { on: 1, now: [], wait: 0 }); }).join('') + NM.map(function (q, i) { return V.edge(i, q, { on: 3, off: '4@rule', now: ['3@shelf'], wait: L(3, '@shelf') + i * 120 }) + V.edge(i, 'shelf ' + (i + 1), { on: 4, now: [], wait: '@free' }); }).join('');
    s += V.pic('Figure', 910, 280, 1.5, { on: 0, now: ['2@clerk'] }, Object.assign({}, V.CLERK, { top: '#B98A7A', topD: '#9E7263' }), 40) + w.tag('Clerk', 910, 320, { on: 0, now: ['2@clerk'] }) + V.pic('Figure', 1110, 280, 1.5, { on: 0, now: ['1@leo', '1@he'] }, Object.assign({}, k.CAST.Leo, { pose: 'hold', flip: 1 }), 40) + w.tag('Leo', 1110, 320, { on: 0, now: ['1@leo'] });
    s += part(k.draw('ArchiveBox', 1076, 220, 1.4, { c: 'navy' }), { on: 0, off: '4@box', now: ['1@box'] }) + V.boxAt(10, 'navy', { on: 4, now: ['4@box', '4@place', '4@list'], wait: '@box' }, 'nb3');
    s += k.duo(X, 356, 348, 'The archive is “full”', '7 of 24 places are used', { on: 2, off: '4@rule', now: ['2@full', '2@empty'], wait: '@full' }, CLAY, 0, { on: 2, off: '4@rule', wait: '@most' }) + k.duo(X, 356, 348, 'The new rule', 'Any free place, and a list', { on: 4, now: ['4@rule', '4@list'], wait: '@rule' }, '#7FA487', 0, { on: 4, wait: '@any' });
    // the list: it says where each box is. The row of Leo and his box glow together
    s += V.paper(X, 466, 348, 176, 'The list', '#7FA487', { on: 4, now: [], wait: '@list' }) + V.row(X, 563, 348, 'Client 1', 'shelf 1, place 1', { on: 4, now: [], wait: '@list+150' }) + V.row(X, 609, 348, 'Leo', 'shelf 3, place 2', { on: 4, now: ['4@where'], wait: '@where' });
    var p0 = V.place(10), d = [1076 - p0.x, 218 - p0.y], a = L(4, '@goes'), go = {}; [0, 1, 2, 3].forEach(function (n) { go[n] = function () { k.fly('nb3', false, [[0, d, 1]]); }; });
    go[4] = function (mv) { k.fly('nb3', mv, [[0, d, 1], [a, d, 1, 'cubic-bezier(.4,0,.2,1)'], [a + 1000, [0, 0], 1]]); };
    return { s: s, dy: 0, go: go };
  };

  S[4] = function () {
    var s = '', Q = [['A client', 'He brings boxes', 'A chat', 'It brings tokens', 1, '@client', '@chat'], ['The full shelf', 'For all that can come', 'The reserved maximum', 'For the longest text', 2, '@shelf', '@longest'], ['A box', 'On any free place', 'A block', '16 tokens, any free place', 3, '@box', '@block'], ['The list', 'Where is each box?', 'The block table', 'Where is each block?', 3, '@list', '@table']];
    Q.forEach(function (q, i) { var y = 110 + i * 108; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duo(726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]], wait: q[6] }, '#8DA3C4'); });
    // sentence 1: the room of the archive is the memory
    s += k.duo(150, 218, 420, 'The room', 'For the boxes of all clients', { on: 1, off: 2, now: ['1@room'], wait: '@room' }, '#A06353') + w.ar('M590,265 H698', [710, 265], { on: 1, off: 2, wait: '@memory' }) + k.duo(726, 218, 420, 'The memory', 'For the tokens of all chats', { on: 1, off: 2, now: ['1@memory'], wait: '@memory' }, '#8DA3C4');
    s += w.block(150, 556, 490, 66, 'A box: one client', SAND[0], SAND[1], { on: 4, now: ['4@clients'], wait: '@clients' }) + w.block(656, 556, 490, 66, 'A block: also two chats', OK[0], OK[1], { on: 4, now: ['4@chats'], wait: '@chats' });
    return { s: s, dy: 0 };
  };

  // step 5: what one token costs, and the memory in scale
  S[5] = function () {
    var s = '', X = 96, W = 1088, F = [['2', 'lists', '@five'], ['80', 'layers', '@layers'], ['8', 'heads', '@layers+350'], ['128', 'numbers', '@layers+700'], ['2', 'bytes', '@layers+1050']], u = W / 80;
    s += k.duo(X, 112, 532, 'A token', 'A word, or a piece of a word', { on: 1, now: ['1@tokens'], wait: '@tokens' }, '#8DA3C4') + k.duo(652, 112, 532, 'The KV cache', 'Two lists for each token: key, value', { on: 2, now: ['2@lists', '2@cache'], wait: '@lists' }, '#84749B');
    s += F.map(function (q, i) { var x = X + i * 156, y = 240; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="130" height="98" rx="15"/><rect x="' + x + '" y="' + y + '" width="120" height="88" rx="12" fill="' + VIO[0] + '" stroke="' + VIO[1] + '" stroke-width="1.4"/>' + text(x + 60, y + 38, q[0], { a: 'middle', s: 'font-weight:700' }) + text(x + 60, y + 70, q[1], { a: 'middle' }), KP({ on: 3, now: ['3@multiply'], wait: q[2] })) + (i < 4 ? w.txt(x + 138, y + 52, '×', { on: 3, wait: q[2] }, { a: 'middle' }) : ''); }).join('');
    // the question of Leo in small pieces, until the five numbers come
    s += ['Is', 'my', 'water', 'bill', 'paid', '?'].map(function (q, i) { return w.block(X + i * 156, 240, 120, 88, q, BLUE[0], BLUE[1], { on: 1, off: 3, now: ['1@small', '2@token'], wait: L(1, '@reads') + i * 160 }); }).join('');
    s += w.block(880, 240, 304, 88, '320 KiB for one token', OK[0], OK[1], { on: 4, now: ['4@token'], wait: '@token' });
    s += w.txt(X, 392, 'The memory of the chip: 80 GB', { on: 5, now: ['5@eighty'], wait: '@chip' }, B) + w.block(X, 412, 42.5 * u, 84, 'The model: 42.5 GB', VIO[0], VIO[1], { on: 5, now: ['5@model'], wait: '@model' }) + w.block(X + 42.5 * u, 412, 5 * u, 84, '5', SAND[0], SAND[1], { on: 5, now: ['5@software'], wait: '@software' }) + w.block(X + 47.5 * u, 412, 32.5 * u, 84, 'The cache: 32.5 GB', BLUE[0], BLUE[1], { on: 6, now: ['6@rest'], wait: '@rest' });
    s += w.txt(X + 47.5 * u, 546, 'about 99,000 tokens for all chats', { on: 6, now: ['6@ninety'], wait: '@ninety' }, B) + part(k.small(X, 546, 'Llama 3.1 70B with 4 bits; 5 GB for the software is an estimate'), KP({ on: 5, wait: '@software' }));
    return { s: s, dy: 2 };
  };

  // step 8: token 37
  S[8] = function () {
    var s = '', X = 96, W = 1088, q = function (x, a, b, c, op) { return k.duo(x, 112, 346, a, b, op, c); };
    s += q(X, 'Token 37', 'The count starts at 0', '#8DA3C4', { on: 1, now: ['1@token'], wait: '@token' }) + q(X + 371, '37 / 16', '2, and 5 is left', '#84749B', { on: 2, now: ['2@divide', '2@two'], wait: '@divide' }) + q(X + 742, 'Block 2, position 5', 'In the order of this chat', '#7FA487', { on: 3, now: ['3@block'], wait: '@block' });
    s += w.paper(X, 236, 430, 218, 'The block table of this chat', '#84749B', { on: 1, now: ['4@table'], wait: 0 }) + [['Block 0', 'place 0'], ['Block 1', 'place 1'], ['Block 2', 'place 6']].map(function (r, i) { return w.row(X, 336 + i * 46, 430, r[0], r[1], { on: 1, now: i === 2 ? ['4@place', '4@six'] : [], wait: 200 + i * 160 }); }).join('');
    s += part('<rect class="sheet" x="592" y="236" width="592" height="218" rx="12"/>' + text(618, 280, 'Place 6 in the memory', B), KP({ on: 4, wait: '@place' })) + part(Array.from({ length: 16 }, function (_, i) { var x = 618 + (i % 8) * 68, y = 306 + Math.floor(i / 8) * 68, z = i === 5; return '<rect x="' + x + '" y="' + y + '" width="58" height="54" rx="9" fill="' + (z ? '#7FA487' : BLUE[0]) + '" stroke="' + (z ? '#5E8567' : BLUE[1]) + '" stroke-width="1.4"/>' + text(x + 29, y + 35, String(i), { a: 'middle', s: z ? 'font-weight:700;fill:#fff' : '' }); }).join(''), KP({ on: 4, now: [], wait: '@place' }));
    s += w.ar('M538,382 H570', [582, 382], { on: 4, wait: '@place' }) + w.block(X, 490, W, 72, 'Your computer does the same: pages of memory, and a page table', SAND[0], SAND[1], { on: 5, now: ['5@computer', '5@pages'], wait: '@computer' });
    return { s: s, dy: 2 };
  };

  // step 10: the start line
  S[10] = function () {
    var s = '', X = 96, W = 1088;
    s += w.term(X, 112, W, 186, 'vllm serve: the start', { on: 0, now: ['1@line'] }) + w.cmd(X + 14, 194, W - 28, 'INFO  GPU KV cache size: ' + yes('99,168 tokens') + ',', { on: 1, now: ['2@size', '2@first'], wait: '@writes' }) + w.cmd(X + 14, 250, W - 28, '      Maximum concurrency for ' + yes('8,192 tokens') + ' per request: ' + yes('12.11x'), { on: 1, now: ['3@concurrency', '3@twelve', '5@line'], wait: L(1, '@writes') + 300 });
    s += k.duo(X, 328, 532, '99,168 tokens', 'For all chats together', { on: 2, now: ['2@tokens'], wait: '@first' }, '#8DA3C4') + k.duo(652, 328, 532, '12.11x', 'Requests of 8,192 tokens each', { on: 3, now: ['3@requests'], wait: '@second' }, '#84749B');
    s += part('<rect class="sheet" x="' + X + '" y="450" width="' + W + '" height="154" rx="12"/>', KP({ on: 4, wait: 0 })) + w.no(X + 38, 490, { on: 4, wait: '@only' }) + w.txt(X + 66, 498, '“Only 12 chats fit”, so: --max-num-seqs 12', { on: 4, now: ['4@limit', '6@limit'], wait: '@only' }) + w.ok(X + 38, 534, { on: 5, wait: '@worst' }) + w.txt(X + 66, 542, 'The worst case: 12 chats, if each one is as long as possible', { on: 5, now: ['5@worst'], wait: '@worst' }) + w.ok(X + 38, 576, { on: 6, wait: '@shorter' }) + w.txt(X + 66, 584, 'Usual chats: 1,500 tokens, so about 65 fit', { on: 6, now: ['6@shorter'], wait: '@shorter' });
    return { s: s, dy: 2 };
  };

  // step 11: the run of the small scheduler
  S[11] = function () {
    var s = '', X = 96, W = 1088, C = [470, 690, 920, 1150], R = [['The old server: 12 places', '99%', '730 steps', '126', 3, '@old', BAD], ['Blocks, limit 12', '17%', '730 steps', '126', 2, '@twelve', BAD], ['Blocks, limit 40', '57%', '1 step', '397', 4, '@forty', OK]];
    s += w.paper(X, 112, W, 312, '40 customers, the same cache', '#8DA3C4', { on: 1, now: ['1@program', '1@customers'], wait: '@tests' }) + part(['Cache taken', 'A chat waits', 'Answers'].map(function (q, i) { return text(C[i + 1], 212, q, { a: 'end', c: 'k' }); }).join(''), KP({ on: 1, wait: '@same' }));
    R.forEach(function (r, i) { var y = 268 + i * 58, g = { on: r[4], wait: r[5] }; s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 34) + '" width="' + (W - 20) + '" height="50" rx="10"/>' + text(X + 26, y, r[0], B) + text(C[1], y, r[1], { a: 'end' }), KP(Object.assign({ now: [r[4] + r[5]].concat(i === 2 ? ['4@one', '5@answers'] : []) }, g))) + part(text(C[2], y, r[2], { a: 'end', s: i === 2 ? w.G.s : w.BAD.s }), KP({ on: r[4], wait: i === 1 ? '@seven' : i ? '@one' : r[5] })) + part(text(C[3], y, r[3], { a: 'end', s: 'font-weight:650' }), KP({ on: 5, now: [], wait: '@answers' })); });
    s += k.duo(X, 454, 532, 'Limit 12: slow as before', 'The blocks do not help', { on: 3, now: ['3@blocks'], wait: '@slow' }, CLAY, 0, { on: 3, wait: '@blocks' }) + k.duo(652, 454, 532, 'Limit 40: 3 times more answers', 'On a real chip: measure the time too', { on: 5, now: ['5@three', '5@measure'], wait: '@three' }, '#7FA487', 0, { on: 5, wait: '@measure' });
    s += part(k.small(X, 590, 'Our small scheduler, no GPU. 1 step = 1 new token for each running chat'), KP({ on: 2, wait: '@step' }));
    return { s: s, dy: 2 };
  };
})();
