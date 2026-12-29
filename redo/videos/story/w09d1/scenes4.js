/* Step 6: nine or six pieces, by hand. Steps 11 and 12: the four messages between the client and the server.
   One colour for one kind of thing: assistants blue, systems teal, pieces without MCP clay when they are too many; a message to the server is blue, a message back is green */
(function () {
  var k = KIT, S = k.S, t = k.h7, w = k.work, m = k.my, KP = t.KP, B = m.B, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, n = k.nums, C = n.C, AS = C.blue, SY = C.teal;

  // step 6: a table with three rows, and beside it the lines of the row
  S[6] = function () {
    var s = '', T = n.table({ x: 96, y: 104, w: 640, rh: 64, head: 60, rows: ['The team', 'One assistant', 'Ten systems'], cols: [{ t: '', x: 22 }, { t: 'Assistants', x: 186, w: 80, c: AS }, { t: 'Systems', x: 314, w: 80, c: SY }, { t: 'No MCP', x: 424, w: 80, c: 0 }, { t: 'MCP', x: 532, w: 80, c: C.navy }] });
    var y1 = T.bottom + 50, y2 = y1 + 68, DX = 768, DW = 416, XA = DX + 52, XS = DX + DW - 52, XM = DX + DW / 2, YT = 156, YB = 424;
    s += T.sheet({ on: 0 }) + T.names(function (r) { return { on: [0, 5, 8][r], wait: r ? '@' + ['', 'one', 'three'][r] : 0 }; }, [[1, 2, 3, 4], [5, 6, 7], [8]]) + [1, 2, 3, 4].map(function (c) { return T.head(c, { on: 0 }); }).join('');
    // the three rows: what is known first, and an open field for each result
    s += T.chip(0, 1, 3, { on: 0 }) + T.chip(0, 2, 3, { on: 0 }) + T.ask(0, 3, { on: 0, off: '1@nine' }) + T.ask(0, 4, { on: 0, off: '1@six' }) + T.put(0, 3, 9, { on: 1, now: ['2@nine'], wait: '@nine' }, 1) + T.chip(0, 4, 6, { on: 1, now: ['4@six'], wait: '@six' });
    s += T.chip(1, 1, 1, { on: 5, wait: '@one' }) + T.chip(1, 2, 3, { on: 5, wait: '@three' }) + T.ask(1, 3, { on: 5, off: '6@three#2', wait: '@is' }) + T.ask(1, 4, { on: 5, off: '6@four', wait: '@is' }) + T.put(1, 3, 3, { on: 6, wait: '@three#2' }, 1) + part(n.chip(T.X(4), T.Y(1), 80, 4, C.clay), KP({ on: 6, wait: '@four' }));
    s += T.chip(2, 1, 3, { on: 8, wait: '@three' }) + T.chip(2, 2, 10, { on: 8, wait: '@ten' }) + T.ask(2, 3, { on: 8, off: '8@thirty', wait: '@systems' }) + T.ask(2, 4, { on: 8, off: '8@thirteen', wait: '@systems' }) + T.put(2, 3, 30, { on: 8, wait: '@thirty' }, 1) + T.chip(2, 4, 13, { on: 8, wait: '@thirteen' });
    // the two lines of the calculation, always at the same place
    var line = function (y, name, a, sign, b, r, col, on, off, W, bad) { var z = { off: off }; return part(text(112, y + 8.2, name, B), KP({ on: on, off: off, wait: W[0] })) + n.eq(280, y, [{ v: a, w: 80, c: AS, o: { on: on, wait: W[1] } }, sign, { v: b, w: 80, c: SY, o: { on: on, wait: W[2] } }, '=', { v: r, w: 92, c: bad ? C.clay : col, big: !col && !bad, o: { on: on, now: [on + W[3]], wait: W[3] } }], z); };
    s += line(y1, 'Without MCP', 3, '×', 3, 9, 0, 2, 5, [0, '@three', '@three#2', '@nine']) + line(y2, 'With MCP', 3, '+', 3, 6, C.navy, 4, 5, [0, '@three', '@three#2', '@six']);
    s += line(y1, 'Without MCP', 1, '×', 3, 3, 0, 6, 8, [0, '@one', '@three', '@three#2']) + line(y2, 'With MCP', 1, '+', 3, 4, C.navy, 6, 8, ['@but', '@one#2', '@three#3', '@four'], 1);
    s += line(y1, 'Without MCP', 3, '×', 10, 30, 0, 8, 10, ['@that', '@that', '@that', '@thirty']) + line(y2, 'With MCP', 3, '+', 10, 13, C.navy, 8, 10, ['@mcp', '@mcp', '@mcp', '@thirteen']);
    s += part(text(632, y2 + 8.2, 'more work', m.BAD), KP({ on: 7, off: 8, wait: '@more' })) + part(text(632, y1 + 8.2, '17 more', m.BAD), KP({ on: 9, off: 10, wait: '@gain' }));
    // the picture of the row
    s += m.box(DX, 104, DW, 408, { on: 0 }) + t.txt(DX + 26, 142, 'Assistants', { on: 0 }, m.K) + t.txt(DX + DW - 26, 142, 'Systems', { on: 0 }, { a: 'end', c: 'k' });
    var ys = function (N) { return Array.apply(null, Array(N)).map(function (_, i) { return N === 1 ? (YT + YB) / 2 + 10 : YT + 32 + i * (YB - YT) / (N - 1); }); }, TA = ['term', 'edit', 'bot'], TS = ['git', 'bill', 'web'];
    var node = function (x, y, kind, z, c) { return kind ? t.tool(kind, x, y, z) : '<rect x="' + (x - 16) + '" y="' + (y - 11) + '" width="32" height="22" rx="5" fill="' + c + '"/>'; };
    function net(a, b, on, off, wa, ws) { var A = ys(a), Z = ys(b), z = b > 3 ? .3 : .56, r = 54 * z; return { A: A, Z: Z, za: a > 3 ? .3 : .56, r: r, s: A.map(function (y, i) { return part(node(XA, y, TA[i], .56), KP({ on: on, off: off, wait: wa })); }).join('') + Z.map(function (y, i) { return part(node(XS, y, TS[i], z, SY), KP({ on: on, off: off, wait: ws })); }).join('') }; }
    var curve = function (x0, y0, x1, y1, c, W) { var q = (x1 - x0) * .4; return '<path d="M' + x0 + ',' + y0 + ' C' + (x0 + q) + ',' + y0 + ' ' + (x1 - q) + ',' + y1 + ' ' + x1 + ',' + y1 + '" fill="none" stroke="' + c + '" stroke-width="' + (W || 3) + '" stroke-linecap="round"/>'; };
    function pairs(N, on, off, wt) { return N.A.map(function (y, i) { return N.Z.map(function (z, j) { return part(curve(XA + 34, y, XS - N.r - 4, z, i ? (i > 1 ? '#8D9CB8' : '#6B87B8') : NAVY, N.Z.length > 3 ? 2 : 3), KP({ on: on, off: off, wait: wt(i, j) })); }).join(''); }).join(''); }
    function bus(N, on, off, wa, ws, wm) { return N.A.map(function (y, i) { return part(curve(XA + 34, y, XM - 34, (YT + YB) / 2 + 30 + (i - (N.A.length - 1) / 2) * 26, AS, 4), KP({ on: on, off: off, wait: wa(i) })); }).join('') + N.Z.map(function (y, i) { return part(curve(XM + 34, (YT + YB) / 2 + 30 + (i - (N.Z.length - 1) / 2) * (N.Z.length > 3 ? 10 : 26), XS - N.r - 4, y, SY, N.Z.length > 3 ? 3 : 4), KP({ on: on, off: off, wait: ws(i) })); }).join('') + part('<rect x="' + (XM - 36) + '" y="' + ((YT + YB) / 2 - 38) + '" width="72" height="136" rx="13" fill="' + C.navy + '"/>' + text(XM, (YT + YB) / 2 + 38.2, 'MCP', { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP({ on: on, off: off, wait: wm })); }
    var N1 = net(3, 3, 0, 5, 0, 0), N2 = net(1, 3, 5, 8, '@one', '@three'), N3 = net(3, 10, 8, 99, '@three', '@ten');
    s += N1.s + pairs(N1, 1, 3, function (i, j) { return L(1, i ? '@system' : '@each', 0) + i * 160 + j * 160; }) + bus(N1, 3, 5, function (i) { return L(3, '@assistant', 0) + i * 160; }, function (i) { return L(3, '@system', 0) + i * 160; }, '@mcp');
    s += N2.s + pairs(N2, 6, '6@but', function (i, j) { return L(6, '@three', 0) + j * 140; }) + bus(N2, 6, 8, function () { return '@one#2'; }, function (i) { return L(6, '@three#3', 0) + i * 130; }, '@plus');
    s += N3.s + pairs(N3, 8, '8@with', function (i, j) { return L(8, '@that', 0) + i * 90 + j * 25; }) + bus(N3, 8, 99, function (i) { return L(8, '@thirteen', 0) + i * 60; }, function (i) { return L(8, '@thirteen', 0) + 160 + i * 30; }, L(8, '@with', 0) + 320);
    // who writes the pieces
    s += [['claude', 'Claude Code', 'Knows MCP already', 96, '@claude', '@knows'], ['github', 'GitHub', 'Runs its own server', 430, '@github', '@runs']].map(function (q) { return m.box(q[3], 440, 306, 94, { on: 10, now: ['10' + q[4]], wait: q[4] }) + part(k.logo(q[0], q[3] + 44, 487, 44) + text(q[3] + 84, 479, q[1], B), KP({ on: 10, wait: q[4] })) + part(text(q[3] + 84, 513, q[2], m.K), KP({ on: 10, wait: q[5] })) + t.ok(q[3] + 300, 444, { on: 10, wait: q[5] }); }).join('');
    s += t.ltag('More work for one assistant', 768, 552, { on: 7, off: 8, now: ['7@more'], wait: '@more' }) + t.ltag('The gain grows', 768, 552, { on: 9, off: 10, now: ['9@grows'], wait: '@grows' });
    return { s: s, dy: 18 };
  };

  // the two sides of steps 11 and 12, always at the same place
  var HX = 96, HW = 480, CX = 448, CW = 112, SX = 924, SW = 260, G0 = 576, G1 = 924, MX = 604, MW = 292, REQ = C.blue, ANS = C.green;
  function sides(id, now, H) {
    return t.win(HX, 104, HW, H, 'Claude Code', 'claude', { on: 0, now: now.host || [] }) + t.win(SX, 104, SW, H, 'GitHub server', 'github', { on: 0, now: now.server || [] })
      + k.llm(158, 216, .72, id, { on: 0, now: now.model || [] }, 0) + t.txt(212, 224, 'Model', { on: 0 }, B) + t.block(CX, 190, CW, H - 114, 'Client', k.C3.CLI[0], k.C3.CLI[1], { on: 0, now: now.client || [] });
  }
  var to = function (y, o) { return t.ar('M' + (G0 + 10) + ',' + y + ' H' + (G1 - 20), [G1 - 8, y], o, REQ); }, back = function (y, o) { return t.ar('M' + (G1 - 10) + ',' + y + ' H' + (G0 + 20), [G0 + 8, y], o, ANS, { a: 180 }); };
  // a message: its number in a dark field, then its text; rows = [[text, options]]
  function msg(x, y, c, num, rows, o, on) { var H = 22 + rows.length * 36, d = c === REQ ? '#1E3F7F' : '#1F5B3C'; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (MW + 12) + '" height="' + (H + 12) + '" rx="15"/><rect x="' + x + '" y="' + y + '" width="' + MW + '" height="' + H + '" rx="11" fill="' + c + '"/>', KP(o)) + part('<rect class="hl" x="' + (x + 5) + '" y="' + (y + 5) + '" width="58" height="48" rx="13"/><rect class="own" x="' + (x + 11) + '" y="' + (y + 11) + '" width="46" height="36" rx="8" fill="' + d + '"/>' + text(x + 34, y + 37.2, num, { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP(on || o)) + rows.map(function (r, i) { if (k.tw(r[0]) + 86 > MW) throw new Error('message too narrow: ' + r[0]); return part(text(x + 72, y + 37.2 + i * 36, r[0], { s: (i ? '' : 'font-weight:650;') + 'fill:#fff' }), KP(r[1] || o)); }).join(''); }

  // step 11: the list of tools comes, and the model can read it
  S[11] = function () {
    var s = sides('m11', { host: [], client: ['3@client'], server: ['1@server', '3@server'], model: ['1@model', '6@model', '7@model'] }, 528);
    s += m.open(116, 336, 312, 48, { on: 1, off: '6@puts', now: ['1@tools'], wait: '@how' }, 'Which tools are there?');
    s += t.tag('Messages: short texts', (G0 + G1) / 2, 126, { on: 2, now: ['2@short'], wait: '@messages' });
    s += msg(MX, 190, REQ, 1, [['tools/list', 0], ['List your tools', { on: 3, wait: '@list' }]], { on: 3, wait: '@message' }, { on: 3, now: ['3@number', '4@number'], wait: '@number' }) + to(304, { on: 3, now: ['3@goes'], wait: '@goes' });
    s += msg(MX, 350, ANS, 1, [['issue_read', { on: 5, wait: '@name' }], ['Reads an issue', { on: 5, wait: '@does' }], ['Needs: its number', { on: 5, wait: '@input' }]], { on: 4, wait: '@two' }, { on: 4, now: ['4@number'], wait: '@number' }) + back(502, { on: 4, now: ['4@answer'], wait: '@answer' }) + part(text(MX + 72, 387.2, 'One tool', { s: 'font-weight:650;fill:#fff' }), KP({ on: 4, off: '5@name', wait: '@one#2' }));
    // the voice counts the messages; the number in the dark field is another one, so each message has its name above it
    s += t.txt(MX, 180, 'Message 1', { on: 3, wait: '@message' }, m.K) + t.txt(MX, 340, 'Message 2', { on: 4, wait: '@message' }, m.K);
    s += m.open(SX + 20, 222, SW - 40, 64, { on: 0, off: '4@one#2', now: ['1@tools', '3@tools'] }, 'Tools: ?');
    s += t.block(SX + 20, 190, SW - 40, 64, 'issue_read', '#E9E2F1', '#A08FB5', { on: 4, now: ['4@tool'], wait: '@one#2' });
    s += t.paper(116, 312, 312, 190, 'Context', '#8DA3C4', { on: 6, now: ['6@context'], wait: '@puts' }) + ['issue_read', 'Reads an issue', 'Needs: its number'].map(function (q, i) { return t.txt(140, 400 + i * 38, q, { on: 6, wait: L(6, '@text', 0) + i * 140 }, i ? {} : B); }).join('');
    s += m.ms(116, 564, 312, 72, 'Request', 'issue_read, 42', REQ, { on: 7, now: ['7@request'], wait: '@write' }) + t.ok(428, 530, { on: 7, wait: '@forty' });
    return { s: s, dy: 0 };
  };

  // step 12: the call and its answer, and then two calls at the same time
  S[12] = function () {
    var s = sides('m12', { client: ['1@message', '4@each'], server: ['1@server', '3@server'], host: ['3@host'] }, 420);
    s += t.paper(116, 312, 312, 152, 'Context', '#8DA3C4', { on: 0, off: '5@think', now: ['3@rest'] }) + t.txt(140, 400, 'Your chat', { on: 0, off: '5@think' }) + t.txt(140, 438, 'The list of tools', { on: 0, off: '5@think' }) + t.tag('Stays in the host', 272, 494, { on: 3, off: '5@think', now: ['3@rest'], wait: '@rest' });
    s += msg(MX, 190, REQ, 2, [['tools/call', { on: 1, off: '5@think', wait: '@call' }], ['issue_read, 42', { on: 1, off: '5@think', now: [], wait: '@issue' }]], { on: 1, off: '5@think', now: ['3@name'], wait: '@message' }, { on: 1, off: '5@think', now: ['1@number', '2@number', '4@number'], wait: '@number' }) + to(304, { on: 1, off: '5@think', now: ['1@goes'], wait: '@goes' });
    s += msg(MX, 368, ANS, 2, [['Text of issue 42', { on: 2, off: '5@think', wait: '@text' }], ['2 days late, a fee', { on: 2, off: '5@think', wait: '@issue' }]], { on: 2, off: '5@think', wait: '@message' }, { on: 2, off: '5@think', now: ['2@number', '4@number'], wait: '@number' }) + back(482, { on: 2, off: '5@think', wait: '@message' });
    s += t.block(SX + 20, 190, SW - 40, 64, 'issue_read', '#E9E2F1', '#A08FB5', { on: 0, now: ['1@tool'] }) + [['Issue 42', 326, 0], ['Issue 50', 386, 5]].map(function (q) { return part('<rect class="hl" x="' + (SX + 14) + '" y="' + (q[1] - 30) + '" width="' + (SW - 28) + '" height="60" rx="12"/>' + k.icon('github', SX + 44, q[1]) + text(SX + 68, q[1] + 8.2, q[0]), KP({ on: q[2], wait: 0, now: q[2] ? [] : ['2@issue'] })); }).join('');
    s += t.txt(MX, 180, 'Message 3', { on: 1, off: '5@think', wait: '@message' }, m.K) + t.txt(MX, 358, 'Message 4', { on: 2, off: '5@think', wait: '@message' }, m.K);
    s += t.tag('Why a number?', (G0 + G1) / 2, 540, { on: 4, off: 5, now: ['4@why'], wait: '@why' });
    // two calls: what the client waits for, and the two answers
    s += t.paper(116, 312, 312, 196, 'Open calls', '#8DA3C4', { on: 5, wait: '@two' }) + [[2, 'Issue 42', 408, '@two', '@forty'], [3, 'Issue 50', 460, '@three', '@fifty']].map(function (q, i) { return part('<rect class="hl" x="128" y="' + (q[2] - 24) + '" width="288" height="48" rx="9"/><rect class="own" x="140" y="' + (q[2] - 18) + '" width="44" height="36" rx="8" fill="#1E3F7F"/>' + text(162, q[2] + 8.2, q[0], { a: 'middle', s: 'font-weight:650;fill:#fff' }) + text(200, q[2] + 8.2, q[1]), KP({ on: 5, now: i ? ['6@which', '7@fifty'] : [], wait: i ? '@number#2' : '@number' })); }).join('') + m.open(330, 408, 76, 36, { on: 5, off: '7@order', wait: '@number' }) + m.open(330, 460, 76, 36, { on: 5, off: '7@fifty', wait: '@number#2' }) + t.ok(368, 460, { on: 7, wait: '@fifty' }) + t.ok(368, 408, { on: 7, wait: '@order' });
    s += msg(MX, 126, REQ, 2, [['issue_read, 42', 0]], { on: 5, wait: '@number' }) + to(200, { on: 5, wait: '@number' }) + msg(MX, 222, REQ, 3, [['issue_read, 50', 0]], { on: 5, wait: '@number#2' }) + to(296, { on: 5, wait: '@number#2' });
    s += msg(MX, 340, ANS, 3, [['Text of issue ?', { on: 6, off: '7@fifty', wait: '@back' }]], { on: 6, now: ['6@answer'], wait: '@answer' }, { on: 6, now: ['6@three', '7@number'], wait: '@three' }) + part(text(MX + 72, 377.2, 'Text of issue 50', { s: 'font-weight:650;fill:#fff' }), KP({ on: 7, wait: '@fifty' })) + back(414, { on: 6, now: ['6@back'], wait: '@back' }) + t.tag('First', 1054, 450, { on: 6, now: ['6@first'], wait: '@first' });
    s += msg(MX, 436, ANS, 2, [['Text of issue 42', 0]], { on: 7, now: ['7@order'], wait: '@order' }) + back(510, { on: 7, wait: '@order' });
    var q = k.tokd.p, v = k.tokd.s; s += t.ide(96, 540, 1088, 98, 'Message 3 as JSON-RPC, without its input', { on: 8, wait: 0 }) + t.src(108, 614, 1064, 1, '{' + q('"jsonrpc"') + ':' + v('"2.0"') + ', ' + q('"id"') + ':' + k.tokd.n('2') + ', ' + q('"method"') + ':' + v('"tools/call"') + ', ' + q('"params"') + ':{' + q('"name"') + ':' + v('"issue_read"') + '}}', { on: 8, now: ['8@json'], wait: '@format' });
    return { s: s, dy: 0 };
  };
})();
