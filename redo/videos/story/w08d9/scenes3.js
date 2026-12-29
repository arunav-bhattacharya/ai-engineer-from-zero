/* Steps 6, 7 and 10: replace or add, which node comes next, which copies belong to Rosa.
   Colours: the message of Rosa violet, what the model asks blue, what a tool gives green, a saved copy teal. The small case: labs/w08/reducer_steps.py */
(function () {
  var k = KIT, S = k.S, w = k.work, h = k.hw, KP = w.KP, B = w.B, part = k.part, text = k.text, L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, n = k.nums, C = n.C, RO = C.violet, AI = C.blue, TO = C.green, CO = C.teal, K = k.tokd.k, f = k.tokd.f, q = k.tokd.s;
  var chip = function (x, y, W, t, c, o, H) { H = H || 40; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - H / 2 - 5) + '" width="' + (W + 10) + '" height="' + (H + 10) + '" rx="13"/>' + n.chip(x, y, W, t, c, H), KP(o)); };
  var ask = function (x, y, W, o, H, t) { H = H || 40; return part('<rect class="own" x="' + x + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + 8.2, t || '?', { a: 'middle', s: w.bold }), KP(o)); };

  if (k.known.names.indexOf('server') < 0) k.known.add('server', 'Server', k.known.colour('node'), k.known.sign('node', 0, 0, 15, '#fff'));      // a window with the name 'node' would get the logo of Node.js
  // step 6: one field gets a new value, the other field must keep the old ones
  S[6] = function () {
    var s = '', X = [120, 264, 510, 760, 916], W = 226, WR = 220, R1 = 184, A = [258, 306], Z = [390, 438, 486];
    s += part('<rect class="sheet" x="96" y="104" width="1088" height="420" rx="12"/><path class="rule" d="M116,150 H1164 M116,218 H1164"/>' + ['Field', 'In the state', 'The node returns', 'Rule', 'After it'].map(function (t, i) { return text(X[i], 136, t, B); }).join('') + text(X[0], R1 + 8, 'approved'), KP({ on: 0 }));
    s += chip(X[1], R1, W, 'false', '', { on: 1, now: ['1@old', '2@false'], wait: '@state' }) + chip(X[2], R1, WR, 'true', C.navy, { on: 1, now: ['1@new', '2@true'], wait: '@new' }) + w.txt(X[3], R1 + 8, 'replace', { on: 1, now: ['1@replace'], wait: '@replace' }, B) + ask(X[4], R1, W, { on: 1, off: '2@true', wait: '@replace' }) + chip(X[4], R1, W, 'true', C.navy, { on: 2, now: ['2@true', '2@last'], wait: '@true' });
    // the messages: two are there, one comes
    var two = function (Y, o, nw) { return chip(X[1], Y[0], W, 'Rosa: pay my bill', RO, Object.assign({}, o, { now: nw[0], wait: o.w ? o.w[0] : o.wait })) + chip(X[1], Y[1], W, 'Model: search', AI, Object.assign({}, o, { now: nw[1], wait: o.w ? o.w[1] : o.wait })); };
    s += w.txt(X[0], A[0] + 32, 'messages', { on: 3, now: ['3@messages'], wait: '@messages' }) + two(A, { on: 3, w: ['@request', '@search'] }, [['3@request', '5@old'], ['3@search', '5@old']]);
    s += chip(X[2], A[0] + 24, WR, 'City Power bill', TO, { on: 4, now: ['4@one', '5@message'], wait: '@returns' }) + w.txt(X[3], A[0] + 32, 'replace', { on: 5, now: ['5@replaces'], wait: '@replaces' }, B) + ask(X[4], A[0] + 24, W, { on: 5, off: '6@one', wait: '@many' });
    s += chip(X[4], A[0], W, 'City Power bill', TO, { on: 6, now: ['6@bill'], wait: '@one' }) + part(k.xmark(X[4] + 14, A[1]) + text(X[4] + 38, A[1] + 8, 'only 1, no request', { s: 'font-weight:650;fill:' + BAD }), KP({ on: 6, now: [], wait: '@request' }));
    s += part('<path class="rule" d="M116,346 H1164"/>', KP({ on: 7, wait: 0 })) + w.txt(X[0], Z[1] + 8, 'messages', { on: 7, wait: '@messages' }) + two(Z, { on: 7, wait: '@two' }, [['7@two'], ['7@two']]) + chip(X[2], Z[1], WR, 'City Power bill', TO, { on: 7, now: ['7@one'], wait: '@one' }) + w.txt(X[3], Z[1] - 12, 'add', { on: 7, now: ['7@add'], wait: '@add' }, B) + w.txt(X[3], Z[1] + 34, '2 + 1 = 3', { on: 7, wait: '@three' }, B);
    s += [['Rosa: pay my bill', RO], ['Model: search', AI], ['City Power bill', TO]].map(function (m, i) { return chip(X[4], Z[i], W, m[0], m[1], { on: 7, now: ['7@three'], wait: L(7, '@three') + i * 120 }); }).join('');
    s += w.ltag('Rule 1: replace the old value', 96, 572, { on: 1, off: 3, now: ['1@simplest'], wait: '@simplest' }) + w.ltag('Only the last answer counts', 510, 572, { on: 2, off: 3, now: ['2@last'], wait: '@last' }) + w.ltag('The state has 2 messages', 96, 572, { on: 3, off: 5, now: ['3@two'], wait: '@two' }) + w.ltag('The next node does the search', 510, 572, { on: 4, off: 5, now: ['4@search'], wait: '@search' });
    s += w.ltag('How many messages?', 916, 572, { on: 5, off: 6, now: ['5@many'], wait: '@many' }) + w.ltag('What does Rosa want? The model does not know', 96, 572, { on: 6, off: 7, now: ['6@model'], wait: '@gone' }) + w.ltag('The messages need another rule: add', 96, 572, { on: 7, off: 8, now: ['7@add'], wait: '@rule' });
    s += h.duo(96, 540, 340, 'Reducer', 'the rule for one field', { on: 8, now: ['8@reducer'], wait: '@such' }, NAVY, 0, { on: 8, wait: '@rule' }) + h.duo(470, 540, 340, 'messages: add', 'LangGraph brings it', { on: 9, now: ['9@messages'], wait: '@brings' }, C.green) + h.duo(844, 540, 340, 'No reducer', 'the new value replaces', { on: 9, now: ['9@no'], wait: '@no' }, C.grey);
    return { s: s, dy: 0 };
  };

  // step 7: three ways out of the model
  S[7] = function () {
    var s = '', MX = 200, MY = 292, CX = 452, CW = 170, NX = 800, NW = 330, Y = [168, 292, 416], P = [['Search', AI, '@search'], ['Payment', RO, '@payment'], ['Answer', C.navy, '@answer']], ND = [['Use the tools', 'tools', 2], ['Ask Rosa', 'approve', 4], ['Last check', 'check', 6]], F = ['M262,262 C330,232 370,172 426,168', 'M268,292 H426', 'M262,322 C330,352 370,412 426,416'];
    s += k.llm(MX, MY, 1.15, 'm7', { on: 0, now: ['1@one', '2@model', '3@model'] });
    s += ask(CX, MY, CW, { on: 1, off: 2, wait: '@next' }, 64, 'Next node?');
    // after a search: always back to the model
    var node = function (i, o) { return part('<rect class="hl" x="' + (NX - 7) + '" y="' + (Y[i] - 41) + '" width="' + (NW + 14) + '" height="82" rx="18"/><rect class="sheet" x="' + NX + '" y="' + (Y[i] - 34) + '" width="' + NW + '" height="68" rx="13"/>' + k.known(k.ND[ND[i][1]], NX + 40, Y[i], 40) + text(NX + 76, Y[i] + 8.4, ND[i][0], B), KP(o)); };
    s += node(0, { on: 2, now: ['2@search', '4@search', '5@search'], wait: '@search' }) + w.ar('M' + (NX - 8) + ',146 C640,108 320,104 218,214', [211, 224], { on: 2, wait: '@always' }, GREEN, { a: 124 }) + w.txt(640, 100, 'what came back', { on: 2, wait: '@came' }, { a: 'middle' });
    P.forEach(function (p, i) { s += w.ar(F[i], [438, Y[i]], { on: 3, wait: p[2] }) + chip(CX, Y[i], CW, p[0], p[1], { on: 3, now: ['3' + p[2]].concat(i === 1 ? ['4@payment', '5@payment'] : i ? [] : ['4@search', '5@search']), wait: p[2] }, 52); });
    var go = 'M' + (CX + CW + 12) + ',', a1 = function (o) { return w.ar(go + '292 H' + (NX - 26), [NX - 14, 292], o); };
    s += w.ar(go + '168 H' + (NX - 26), [NX - 14, 168], { on: 4, wait: '@start' }, GREEN) + w.txt(706, 156, 'at once', { on: 4, wait: '@once' }, { a: 'middle' });
    s += node(1, { on: 4, now: ['4@rosa'], wait: '@rosa' }) + a1({ on: 4, off: '5@payment', wait: '@must' }) + w.ar(go + '280 C690,272 730,214 780,190', [790, 185], { on: 5, off: '6@returns', wait: '@same' }, C.clay, { a: -28 }) + w.ltag('Nobody asks Rosa', NX + 60, 354, { on: 5, off: 6, now: ['5@nobody'], wait: '@nobody' }) + a1({ on: 6, now: ['7@edge'], wait: '@returns' });
    s += node(2, { on: 6, wait: '@returns' }) + w.ar(go + '416 H' + (NX - 26), [NX - 14, 416], { on: 6, wait: '@returns' });
    s += w.ltag('After a search: always back to the model', 96, 540, { on: 2, off: 3, now: ['2@model'], wait: '@model' }) + w.ltag('After the model: it depends', 96, 540, { on: 3, off: 4, now: ['3@depends'], wait: '@depends' }) + w.ltag('A payment needs the yes of Rosa first', 96, 540, { on: 4, off: 5, now: ['4@first'], wait: '@first' }) + w.ltag('One fixed way for all: search and payment go the same way', 96, 540, { on: 5, off: 6, now: ['5@fixed', '5@same'], wait: '@fixed' });
    // the function of labs/lg/graph.py
    s += w.ide(96, 478, 620, 160, 'graph.py', { on: 6, now: ['6@function'], wait: 0 }, 'short form') + [K('def') + ' ' + f('after_agent') + '(state):', '    last = state[' + q('"messages"') + '][' + k.tokd.n('-1') + ']', '    ' + K('return') + ' ' + q('"tools"') + ' ' + K('or') + ' ' + q('"approve"') + ' ' + K('or') + ' ' + q('"check"')].slice(0, 2).map(function (c, i) { return w.src(108, 552 + i * 32, 596, i + 1, c, { on: 6, now: i ? ['6@reads'] : ['6@function'], wait: i ? '@reads' : 0 }); }).join('') + w.src(108, 616, 596, 3, '    ' + K('return') + ' name_of_next_node(last)', { on: 6, now: ['6@returns'], wait: '@returns' });
    s += h.duo(748, 484, 436, 'Edge', 'a rule that picks the next node', { on: 7, now: ['7@edge'], wait: '@edge' }, NAVY, 0, { on: 7, wait: '@rule' }) + w.ltag('Nodes + edges = the graph', 748, 616, { on: 8, now: ['8@graph'], wait: '@nodes' });
    return { s: s, dy: 0 };
  };

  // step 10: the copies of two chats, and a yes with no name
  S[10] = function () {
    var s = '', RX = 468, RW = 716, NM = ['route', 'agent', 'tools', 'agent'], Y = [104, 282], ID = ['t7', 't8'], cx = function (i) { return RX + 24 + i * 118; }, c0 = Y[0] + 88;
    s += w.win(96, 104, 300, 330, 'New server', 'server', { on: 0, now: ['1@server', '7@server'] });
    [['Rosa: power bill', '@rosa'], ['Sam: water bill', '@sam']].forEach(function (p, r) {
      var y = Y[r];
      s += part('<rect class="hl" x="' + (RX - 7) + '" y="' + (y - 7) + '" width="' + (RW + 14) + '" height="170" rx="18"/><rect class="sheet" x="' + RX + '" y="' + y + '" width="' + RW + '" height="156" rx="12"/>', KP({ on: 0, now: ['2' + p[1]].concat(r ? [] : ['6@her']) })) + w.txt(RX + 24, y + 42, r ? 'Copies of a chat' : 'Copies of a chat', { on: 0, off: '2' + p[1] }, B) + w.txt(RX + 24, y + 42, p[0], { on: 2, now: [], wait: p[1] }, B) + w.txt(RX + 512, y + 96, 'waits for a yes', { on: 2, now: ['2@yes'], wait: '@still' });
      NM.forEach(function (m, i) { s += chip(cx(i), y + 88, 104, m, i === 3 ? C.green : CO, { on: 0, now: ['1@copies'].concat(r ? [] : i === 3 ? ['7@last', '6@copy'] : ['6@copy']) }, 46); });
      s += ask(RX + 512, y + 34, 180, { on: 4, off: '5@thread', wait: '@number' }, 42, 'Number?') + part('<rect class="hl" x="' + (RX + 506) + '" y="' + (y + 7) + '" width="192" height="54" rx="13"/>' + n.chip(RX + 512, y + 34, 180, 'Thread ' + ID[r], C.navy, 42), KP({ on: 5, now: ['5@thread', '5@id'].concat(r ? [] : ['7@thread']), wait: '@thread' }));
      s += NM.map(function (_, i) { return w.txt(cx(i) + 52, y + 142, ID[r], { on: 6, now: [], wait: r ? L(6, '@copy', 400) : '@copy' }, { a: 'middle' }); }).join('');
    });
    // the yes: first alone, then with its number
    s += part('<rect class="hl" x="90" y="470" width="312" height="72" rx="16"/><rect class="sheet" x="96" y="476" width="300" height="60" rx="12"/>' + k.known('message', 132, 506, 34) + text(162, 514, 'Yes', B), KP({ on: 3, now: ['3@yes', '4@yes', '6@message'], wait: '@yes' })) + w.ar('M246,470 V452', [246, 444], { on: 3, wait: '@comes' }, NAVY, { a: -90 }) + part(n.chip(222, 506, 160, 'Thread t7', C.navy, 42), KP({ on: 6, now: ['6@number'], wait: '@number' }));
    s += [0, 1].map(function (r) { return w.ar('M404,' + (230 + r * 80) + ' H444', [456, 230 + r * 80], { on: 3, off: '5@thread', wait: '@which' }, C.clay, { dash: 1 }); }).join('') + w.ltag('Which bill?', 468, 506, { on: 3, off: 5, now: ['3@which', '4@tell'], wait: '@which' });
    s += h.duo(468, 476, 340, 'Thread id', 'one thread is one chat', { on: 5, now: ['5@id', '5@one'], wait: '@thread' }, NAVY, 0, { on: 5, wait: '@one' }) + h.duo(836, 476, 348, 'Each copy has it too', 'also each message', { on: 6, now: ['6@each#2'], wait: '@each#2' }, CO) + w.note(1184, 612, 'Sam and t8 are an example', { on: 5, wait: '@number' }, 'end');
    // the last copy goes into the new server
    s += w.ltag('Empty memory', 120, 250, { on: 0, off: '7@loads', now: [] }) + part('<g id="cp10">' + part('<rect class="hl" x="' + (cx(3) - 5) + '" y="' + (c0 - 28) + '" width="114" height="56" rx="13"/>' + n.chip(cx(3), c0, 104, 'agent', C.green, 46), KP({ on: 7, now: ['7@copy'], wait: '@loads' })) + '</g>', KP({ on: 7, wait: '@loads' }));
    s += w.txt(120, 330, 'The last copy is back', { on: 7, wait: L(7, '@copy') + 300 }, { s: 'font-weight:650;fill:' + GREEN }) + part(k.known(k.ND.approve, 136, 390, 34) + text(164, 398, 'Next node: approve', B), KP({ on: 8, now: ['8@approve', '8@next'], wait: '@knows' }));
    var D = [130 - cx(3), 230 - c0]; return { s: s, dy: 0, go: { 7: function (mv) { var a = L(7, '@loads') + 120; k.fly('cp10', mv, mv ? [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 900, D, 1]] : [[0, D, 1]]); }, 8: function () { k.fly('cp10', false, [[0, D, 1]]); } } };
  };
})();
