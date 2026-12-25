/* Steps 10 to 17: forget in code, the question again, the landlord, the tombstone, the rules, the users, the test, what to do. */
(function () {
  var S = KIT.S, k = KIT, t = k.f8, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, at = t.at, G = t.R;
  var FLAT = ['Zoe', 'Carl', 'Isabel'], TWO = ['Zoe', 'Carl'], ones = function (l) { return function (i) { return l.indexOf(i + 1) >= 0 ? 'bad' : 'ok'; }; };

  // step 10: the function forget
  S[10] = function () {
    var s = '', T = k.tok, X = 85, W = 690, Y = 806, V = 378, H = 104;
    s += t.paper(X, 118, W, 432, 'memory/store.py, shortened', '#8793AC', { on: 0 });
    [[T.k('def') + ' forget(self, user_id, key):', ['1@function']], ['  ' + T.k('with') + ' self.db:', ['5@changes']], ['    self.db.execute(' + T.s('"DELETE FROM facts ..."') + ')', ['2@note']], ['    self.db.execute(' + T.s('"UPDATE messages ..."') + ')', ['3@chat']], ['    self.db.execute(' + T.s('"DELETE FROM answers ..."') + ')', ['4@saved']], ['  self.rebuild_summary(user_id)', ['6@summary']], ['  ' + T.k('return') + ' ' + T.s('"forgotten"'), []]].forEach(function (q, i) { var y = 212 + i * 48; s += part(k.hi(X + 12, y, W - 24) + k.mono(X + 24, y + 8, q[0]), { cls: 'code', on: 0, now: q[1] }); });
    s += part('<path d="M' + (X + 36) + ',286 V426" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>', KP({ on: 5, wait: '@unit' })) + t.lab(X, 600, 'One unit: all changes or none', { on: 5, now: ['5@unit'], wait: '@unit' });
    [[0, '12 Mill Lane ...', 'deleted', '2@deletes'], [1, '12 Mill Lane ...', '[forgotten]', '3@forgotten'], [2, '12 Mill Lane ...', 'deleted', '4@deletes'], [3, '12 Mill Lane ...', '[forgotten]', '6@again']].forEach(function (q, i) {
      var y = 118 + i * 112, a = t.APP[q[0]], ln = +q[3][0], w = '@' + q[3].split('@')[1];
      s += part(t.hl(Y, y, V, H - 8) + '<rect class="sheet" x="' + Y + '" y="' + y + '" width="' + V + '" height="' + (H - 8) + '" rx="10"/><path d="M' + Y + ',' + (y + 10) + ' v' + (H - 28) + '" stroke="' + a[1] + '" stroke-width="5" stroke-linecap="round"/>' + text(Y + 24, y + 38, a[0], B), KP({ on: 0, now: [ln + w] }));
      s += t.txt(Y + 24, y + 74, q[1], { on: 0, off: q[3] }) + t.txt(Y + 24, y + 74, i === 3 ? 'new, with ' + q[2] : q[2], { on: ln, wait: L(ln, w) + 450 }) + t.badge(Y + V - 36, y + 48, 1, { on: ln, wait: L(ln, w) + 600 });
    });
    return { s: s };
  };

  // step 11: the question again
  S[11] = function () {
    var s = '', C = k.chatPlace({ name: 'Zoe', app: 'Chat assistant', x: 236, y: 118, w: 426, h: 440, nx: 146, ny: 450 }), X = 712;
    s += C.who({ on: 0, now: ['1@zoe'] }) + C.win({ on: 0 }) + C.q(186, ['Write a short message to', 'the bike shop: please', 'bring my bike to my home', 'on Friday. Put my address', 'in it.'], { on: 1, wait: '@asks' });
    s += C.a(370, ['I don\u2019t have your address', 'recorded; could you share', 'it with me?'], { on: 2, now: ['2@asks'], wait: '@asks' }) + t.note(449, 594, 'Real run: qwen3.5:4b', { on: 2, wait: '@asks' }, 'middle');
    s += t.txt(X, 144, 'Messages with the old address', { on: 3, wait: '@three' }, B);
    [['Old summary', '10 of 10', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4, '@old', '@all'], ['Search for the exact words', '7 of 10', [1, 2, 4, 5, 7, 9, 10], 5, '@search', '@seven'], ['New summary from the clean chat', '0 of 10', [], 6, '@new', '@none']].forEach(function (q, i) {
      var y = 200 + i * 132; s += part('<rect class="hl" x="' + (X - 10) + '" y="' + (y - 34) + '" width="492" height="116" rx="12"/>' + text(X, y, q[0]), KP({ on: 3, now: [q[3] + q[4]], wait: L(3, '@three') + i * 250 }));
      s += part(text(1184, y, q[1], { a: 'end', s: t.bold }), KP({ on: q[3], wait: q[5] })) + k.cells(X + 20, y + 40, 10, 10, function () { return 'off'; }, { on: 3, off: q[3] + q[5], wait: L(3, '@ten') + i * 100, step: 20 }, 38, 48) + k.cells(X + 20, y + 40, 10, 10, ones(q[2]), { on: q[3], wait: q[5], step: 0 }, 38, 48);
    });
    s += t.note(X, 594, 'Real runs: ten tries for each way', { on: 3, wait: '@ten' });
    return { s: s };
  };

  // step 12: the list of the landlord
  S[12] = function () {
    var s = '', X = 660, W = 250, Y = 948, p = at(G, 6, 20);
    s += t.room('HouseEntry', { on: 0 }) + t.man(t.LORD, p[0], p[1], 1.8, { on: 1, now: ['1@landlord', '2@he'], wait: '@landlord' }, { pose: 'carry' }) + part(label(p[0] - 4, p[1] + 38, 'Landlord'), { on: 1, now: ['1@landlord'], wait: '@landlord' });
    s += t.list(X, 118, FLAT, { on: 1, now: ['1@list', '3@list'], wait: '@list' }, 0, W, 'His old list');
    s += t.bell(Y, 118, TWO.concat(['']), { on: 0, now: ['3@isabel', '6@names'] }) + t.txt(Y + 30, 295, 'Isabel', { on: 3, off: '6@only', wait: '@isabel' });
    s += part('<rect x="' + (Y + 11) + '" y="262" width="172" height="48" rx="9" fill="none" stroke="' + RED + '" stroke-width="2.6"/>', KP({ on: 3, off: '6@only', wait: L(3, '@isabel') + 300 }));
    s += t.lab(Y, 384, 'The name is back', { on: 3, off: 6, now: ['3@back'], wait: '@back' }) + t.lab(Y, 384, 'Two names', { on: 6, now: ['6@names'], wait: '@names' });
    s += part(t.hl(X, 376, W, 130) + '<rect class="sheet" x="' + X + '" y="376" width="' + W + '" height="130" rx="6" style="fill:#F6F0E2"/><circle cx="' + (X + W / 2) + '" cy="388" r="6" fill="#C07F6E"/>' + text(X + 24, 428, 'Isabel moved out.') + text(X + 24, 464, 'Zoe'), KP({ on: 4, now: ['4@note', '5@note'], wait: '@note' }));
    s += t.lab(X, 556, 'He checks this note first', { on: 5, now: ['5@checks'], wait: '@checks' });
    return { s: s };
  };

  // step 13: the tombstone
  S[13] = function () {
    var s = '', X = 85, W = 440, Y = 640, V = 544;
    s += t.paper(X, 118, W, 176, 'Old ticket', '#C2A27E', { on: 0, now: ['1@data', '2@ticket'] }) + t.txt(X + 26, 214, ['address:', '12 Mill Lane, above the old bakery'], { on: 0 });
    s += t.man(t.HELP, 170, 530, 1.9, { on: 2, off: '7@zoe', now: ['2@support'], wait: '@support' }, { pose: 'carry' }) + t.txt(170, 572, 'Support worker', { on: 2, off: '7@zoe', wait: '@support' }, { a: 'middle' });
    s += t.card(270, 372, 255, ['New note', 'address: 12 Mill ...'], { on: 2, off: '7@zoe', now: ['2@note', '6@note'], wait: '@saves' }, '#8DA3C4');
    s += t.zoe(170, 530, 1.9, { on: 7, now: ['7@zoe'], wait: L(7, '@zoe') + 450 }, { pose: 'phone' }) + t.txt(170, 572, 'Zoe', { on: 7, wait: L(7, '@zoe') + 450 }, { a: 'middle' }) + t.card(270, 372, 255, ['Zoe types', 'address: 12 Mill ...'], { on: 7, now: ['7@types'], wait: L(7, '@zoe') + 700 });
    s += t.paper(Y, 118, V, 206, 'Notes about Zoe', '#8DA3C4', { on: 0 }) + t.txt(Y + 26, 216, 'address: deleted', { on: 0, off: '3@mark' });
    s += t.lit(Y + 12, 187, V - 24, 44, { on: 3, off: '7@removes', now: ['3@mark', '4@mark'], wait: '@mark' }) + t.txt(Y + 26, 216, 'Mark: address deleted', { on: 3, off: '7@removes', wait: L(3, '@mark') + 450 }) + t.lab(Y + 376, 208, 'Tombstone', { on: 3, off: '7@removes', now: ['3@tombstone'], wait: '@tombstone' });
    s += t.txt(Y + 26, 302, 'Hash:', { on: 5, off: '7@removes', wait: '@hash' }, { c: 'k' }) + part(k.mono(Y + 100, 302, '58569336545dd3327a81...'), KP({ on: 5, off: '7@removes', wait: '@hash' })) + t.txt(Y + 26, 259, 'No address in clear text', { on: 4, off: '7@removes', wait: '@not' });
    s += t.ar('M533,419 H620', [632, 419], { on: 6, off: '7@removes', wait: '@note' }) + t.txt(Y, 404, 'Hash:', { on: 6, off: '7@removes', wait: '@same' }, { c: 'k' }) + part(k.mono(Y + 74, 404, '58569336545dd3327a81...'), KP({ on: 6, off: '7@removes', wait: '@same' })) + t.txt(Y, 442, 'The same code', { on: 6, off: '7@removes', wait: '@code' });
    s += t.paper(Y, 474, V, 122, 'Answer of the app', RED, { on: 6, off: '7@removes', now: ['6@refuses'], wait: '@refuses' }) + t.txt(Y + 26, 570, 'refused: the user asked to forget this', { on: 6, off: '7@removes', wait: '@refuses' });
    s += t.txt(Y + 26, 216, ['address:', '12 Mill Lane, above the old bakery'], { on: 7, wait: L(7, '@removes') + 500 }) + t.paper(Y, 474, V, 122, 'Answer of the app', GREEN, { on: 7, now: ['7@saves'], wait: L(7, '@removes') + 500 }) + t.txt(Y + 26, 570, 'saved', { on: 7, wait: '@saves' });
    s += t.note(Y, 626, 'Real run: memory/store.py', { on: 6, wait: '@refuses' });
    return { s: s };
  };

  // step 14: who may change a note, and when it ends
  S[14] = function () {
    var s = '', X = 85, W = 1099, y = [272, 336, 400];
    s += t.paper(X, 118, 420, 110, 'Note: address', '#8DA3C4', { on: 0, now: ['2@address'] }) + t.txt(X + 26, 212, '5 Park Road', { on: 0, off: '2@replaces' }) + t.txt(X + 26, 212, '8 Hill Street', { on: 2, wait: L(2, '@replaces') + 450 }) + t.lab(545, 172, 'One fact, one value', { on: 2, now: ['2@never'], wait: '@never' });
    s += part('<rect class="sheet" x="' + X + '" y="252" width="' + W + '" height="228" rx="12"/><path class="rule" d="M' + X + ',302 H1184"/>' + text(X + 26, 286, 'Who', B) + text(X + 270, 286, 'Wants to save', B) + text(X + 500, 286, 'Answer of the app', B), KP({ on: 1, wait: '@rules' }));
    [['Zoe', '8 Hill Street', 'updated', 2, '@zoe', '@gives', '@replaces'], ['Support worker', '5 Park Road', 'kept: a user fact outranks a support note', 3, '@support', '@add', '@cannot'], ['Document', '5 Park Road', 'refused: a document cannot set a fact.', 4, '@document', '@document', '@nothing']].forEach(function (q, i) {
      var Y = 342 + i * 54; s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 34) + '" width="' + (W - 20) + '" height="50" rx="8"/>' + text(X + 26, Y, q[0]), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + t.txt(X + 270, Y, q[1], { on: q[3], wait: q[5] }) + t.txt(X + 500, Y, q[2], { on: q[3], wait: q[6] }, B);
    });
    s += t.note(1184, 508, 'Real run: memory/store.py, example addresses', { on: 2, wait: '@replaces' }, 'end');
    s += part('<path d="M' + (X + 10) + ',566 H1174" stroke="#A9B5CD" stroke-width="3" stroke-linecap="round"/><circle cx="' + (X + 10) + '" cy="566" r="8" fill="' + NAVY + '"/>' + text(X, 604, 'Saved'), KP({ on: 5, wait: '@old' })) + part('<path d="M860,548 V584" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' + text(860, 604 + 6, 'End date', { a: 'middle' }), KP({ on: 5, wait: '@end' }));
    s += part('<rect x="400" y="548" width="122" height="36" fill="#FBFAF7"/>' + text(461, 574, '180 days', { a: 'middle', s: t.bold }), KP({ on: 6, wait: '@one' })) + t.lab(980, 610, 'Note is deleted', { on: 6, now: ['6@goes'], wait: '@goes' });
    return { s: s };
  };

  // step 15: each user has own rows
  S[15] = function () {
    var s = '', X = 85, W = 1099, Y0 = 118, z = [X + 26, X + 220, X + 580];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y0 + '" width="' + W + '" height="196" rx="12"/><path class="rule" d="M' + X + ',172 H1184"/>' + text(z[1], 154, 'Question', B) + text(z[2], 154, 'Saved answer', B), KP({ on: 0 }));
    s += part('<rect class="hl" x="' + (X + 10) + '" y="184" width="' + (W - 20) + '" height="50" rx="8"/>' + text(z[1], 217, 'Which address do you have?') + text(z[2], 217, 'From your notes: address: 8 Hill Street.'), KP({ on: 0, off: '4@deletes', now: ['2@saved'] }));
    s += part(text(z[0], 154, 'User', B) + '<rect class="hl" x="' + (X + 14) + '" y="184" width="170" height="112" rx="8"/>' + '', KP({ on: 3, now: ['3@id'], wait: '@id' })) + t.txt(z[0], 217, 'zoe', { on: 3, off: '4@deletes', wait: '@id' }, B) + t.txt(z[0], 279, 'carl', { on: 3, wait: '@user' }, B);
    s += t.txt(z[1], 279, 'Which address do you have?', { on: 1, wait: '@question' }) + t.txt(z[2], 279, 'From your notes: address: 8 Hill Street.', { on: 2, off: '3@row', wait: '@answer' }) + t.badge(X + W - 40, 270, 0, { on: 2, off: '3@row', wait: '@answer' }, 36) + t.txt(z[2], 279, 'I have no note about that.', { on: 3, wait: '@note' }) + t.badge(X + W - 40, 270, 1, { on: 3, wait: '@note' }, 36);
    s += t.man(t.CARL, 146, 510, 1.7, { on: 1, now: ['1@carl', '2@he'], wait: 0 }, { pose: 'phone' }) + t.txt(146, 552, 'Carl', { on: 1, wait: 0 }, { a: 'middle' });
    s += t.lab(240, 360, 'Rows of Zoe: 0', { on: 4, now: ['4@deletes'], wait: L(4, '@row') }) + t.note(1184, 342, 'Rows and answers: memory/store.py', { on: 3, wait: '@note' }, 'end');
    // the memory part of a prompt with its limit: whole messages only
    var P0 = 240, y = 468, b = function (x, w, q, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="64" rx="8" fill="' + c + '" stroke="#A9B5CD" stroke-width="1.3"/>' + text(x + w / 2, y + 40, q, { a: 'middle' }), KP(o)); };
    s += t.txt(P0, 438, 'Memory in the prompt', { on: 5, wait: '@space' }, B) + part('<rect x="' + (P0 - 8) + '" y="' + (y - 8) + '" width="668" height="80" rx="12" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 5, wait: '@space' })) + b(P0, 120, 'Notes', '#DCE5F4', { on: 5, wait: '@memory' }) + b(P0 + 128, 150, 'Summary', '#E9E2F0', { on: 5, wait: L(5, '@memory') + 150 }) + b(P0 + 286, 150, 'Message', '#DDEBEA', { on: 5, wait: L(5, '@memory') + 300 }) + b(P0 + 444, 150, 'Message', '#DDEBEA', { on: 5, wait: L(5, '@memory') + 450 });
    s += part('<path d="M900,444 V556" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' + text(888, 438, 'Limit', { a: 'end', s: t.bold }), KP({ on: 5, wait: '@limited' })) + b(934, 200, 'Older message', '#F1F3F7', { on: 6, wait: '@message' }) + t.lab(1184, 582, 'Stays out as a whole', { on: 6, now: ['6@out'], wait: '@stays' }, 1);
    return { s: s };
  };

  // step 16: the proof
  S[16] = function () {
    var s = '', xs = [324, 544, 764, 984], w = 200, F = '2,5,8,11'.split(','), i;
    s += t.zoe(180, 330, 2, { on: 0, now: ['3@zoe'] }, { pose: 'carry', slip: 1 }) + part(text(180, 370, 'Zoe', { a: 'middle' }), KP({ on: 0 }));
    s += t.bell(xs[0], 118, TWO, { on: 0, now: ['3@bell'] }, 0, w) + t.post(xs[1], 118, TWO, { on: 0, now: ['3@letter'] }, 0, w) + t.list(xs[2], 118, TWO, { on: 0, now: ['3@list'] }, 0, w) + t.plan(xs[3], 118, t.NEW.slice(0, 2).map(function (q) { return [q[0].replace('March', 'Mar'), q[1]]; }), { on: 0, now: ['3@plan'] }, w, 'New plan');
    ['@bell', '@letter', '@list', '@plan'].forEach(function (q, j) { s += t.badge(xs[j] + w / 2, 318, 1, { on: 3, wait: L(3, q) + 350 }); });
    s += t.lab(330, 370, 'One good answer is no proof', { on: 2, off: 4, now: ['2@proof'], wait: '@good' });
    [['1  Save a fact', '@saves'], ['2  Delete it', '@deletes'], ['3  Search all the text', '@searches']].forEach(function (q, j) { s += part(label(0, 412, q[0], null, { left: [85, 290, 474][j] }), { on: 4, now: ['4' + q[1]], wait: q[1] }); });
    [['Deletes only the note', '9 of 12 passed', 5], ['Complete version', '12 of 12 passed', 6]].forEach(function (q, j) {
      var y = 484 + j * 68, a = j ? '@complete' : '@first'; s += t.txt(85, y + 8, q[0], { on: q[2], wait: a }, B) + k.cells(376, y, 12, 12, function (n) { return !j && [6, 7, 9].indexOf(n) >= 0 ? 'bad' : 'ok'; }, { on: q[2], wait: j ? '@all' : '@three', step: 40 }, 38, 48) + t.txt(966, y + 8, q[1], { on: q[2], wait: j ? '@twelve' : '@failed' }, B);
    });
    s += t.note(85, 624, 'Real run: python -m memory.cases', { on: 5, wait: '@first' });
    return { s: s };
  };

  // step 17: what to do
  S[17] = function () {
    var s = '', X = 85, W = 560, Y = 688, V = 496, row = function (l, gap) { var x = Y; return l.map(function (q) { var a = x; x += k.tw(q) + 30 + gap; return a; }); };
    [['1', 'Save and delete one invented fact', 1, '@invented', '@give'], ['2', 'Search all four places for it', 2, '@search', '@search'], ['3', 'Write down how long data stays', 4, '@long', '@write'], ['4', 'Save facts in one fixed form', 6, '@form', '@save']].forEach(function (q, i) {
      var y = 118 + i * 98; s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="90" rx="14"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="78" rx="11"/><circle cx="' + (X + 42) + '" cy="' + (y + 39) + '" r="19" fill="' + NAVY + '"/><text x="' + (X + 42) + '" y="' + (y + 47.5) + '" text-anchor="middle" style="' + t.bold + ';fill:#fff">' + q[0] + '</text>' + text(X + 80, y + 47, q[1], B), KP({ on: i ? q[2] : 0, now: [q[2] + q[3]], wait: i ? q[4] : 0 }));
    });
    s += t.txt(Y, 142, 'The four places', { on: 2, wait: '@notes' }, B);
    [['Notes', '@notes'], ['Chat', '@chat'], ['Summaries', '@summaries'], ['Answers', '@saved']].forEach(function (q, i) { s += part(label(0, 184, q[0], null, { left: row(['Notes', 'Chat', 'Summaries', 'Answers'], 13)[i] }), { on: 2, now: ['2' + q[1]], wait: q[1] }); });
    s += t.txt(Y, 256, 'More places in a real app', { on: 3, wait: '@more' }, B);
    [['Logs', '@logs'], ['Search index', '@search'], ['Backups', '@backups']].forEach(function (q, i) { s += part(label(0, 298, q[0], null, { left: row(['Logs', 'Search index', 'Backups'], 14)[i] }), { on: 3, now: ['3' + q[1]], wait: q[1] }); });
    s += t.paper(Y, 346, V, 158, 'The mark and a shorter form', RED, { on: 5, now: ['5@mark'], wait: '@mark' }) + t.txt(Y + 26, 444, ['address: 12 Mill Lane'], { on: 5, wait: '@shorter' }) + t.txt(Y + 26, 482, 'Answer of the app:', { on: 5, wait: '@not' }, { c: 'k' }) + t.txt(Y + 244, 482, 'saved', { on: 5, wait: '@refused' }, B) + t.note(Y, 534, 'Real run: memory/store.py', { on: 5, wait: '@not' });
    s += part(label(640, 606, 'One fact has many copies, so a real delete must find each of them'), { on: 7, now: ['7@copies'], wait: '@fact' });
    return { s: s };
  };
})();
