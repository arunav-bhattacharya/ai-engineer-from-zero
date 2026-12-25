/* Steps 1 to 10: the report, the wrong fee, four faults, the thirty pages, the finance office, the ledger, two versions, copy the words, the four questions, the receipts. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP;
  S[1] = function () {
    var X = 560, W = 624, s = h.person('Helen', 160, 390, 1.45, o(0, '1@helen 2@she'), {}) + h.net(390, 250, .95, '', o(0, '2@agent')) + h.tag('Research agent', 390, 376, o(0, '2@agent')) + h.ar('M216,250 H290', [302, 250], o('2@sends'));
    s += h.card(96, 500, 400, ['The late fees of 4 billers', 'for her bill app'], o(0, '1@fee'));
    s += h.ar('M478,250 H532', [544, 250], o('3@comes')) + h.paper(X, 112, W, 420, 'The report: 12 answers', C.teal, o('3@comes', '3@comes 4@report'));
    [['City Power: 1.5% after 10 days', 1], ['Aqua Water: no fee for cards', 1], ['Metro Gas: $2.00 credit', 1], ['NetFast: 7 days of grace', 0], ['Late fee: at most 5%', 1]].forEach(function (q, i) { var y = 226 + i * 60, d = function (w, a) { return { on: 3, wait: k.when(3, w) + i * a }; }; s += h.txt(X + 26, y, q[0], d('@twelve', 150)); if (q[1]) s += h.pic('<rect x="' + (X + 412) + '" y="' + (y - 27) + '" width="70" height="38" rx="8" fill="#DCE5F4"/>' + text(X + 447, y, 'link', { a: 'middle' }) + '<rect x="' + (X + 494) + '" y="' + (y - 27) + '" width="100" height="38" rx="8" fill="#E1ECE2"/>' + text(X + 544, y, '"quote"', { a: 'middle' }), d('@link', 120)); else s += h.txt(X + 594, y, 'nothing', d('@link', 120), { a: 'end' }); });
    s += h.tag('It looks finished', X + W / 2, 586, o('4@finished', '.'));
    return { s: s };
  };
  S[2] = function () {
    var s = h.person('Helen', 160, 390, 1.45, o(0, '2@helen 3@she 4@helen'), {}), i, x0 = 960;
    s += h.paper(290, 130, 290, 210, 'One quote', C.sand, o(0, '2@quote')) + h.txt(316, 236, 'City Power', o(0)) + h.b(316, 282, '1.5%', o(0)) + h.badge(540, 274, 0, o('2@false'));
    s += h.ar('M592,235 H648', [660, 235], o(0)) + h.win(674, 130, 220, 330, 'Bill app', 'chat', o(0, '1@app 2@app')) + h.txt(700, 236, 'Late fee', o(0)) + h.b(700, 276, '1.5%', o(0)) + h.txt(700, 330, 'City Power', o(0)) + h.badge(850, 268, 0, o('2@wrong'));
    for (i = 0; i < 6; i++) { var f = h.fig({ top: ['#5E9698', '#C48C7D', '#8E9F66', '#84749B', '#8DA3C4', '#C9B08F'][i], topD: '#5B6785', hair: ['#3B2E28', '#6B4A35', '#C2A27E'][i % 3], long: i % 2 }, x0 + (i % 3) * 86, 250 + Math.floor(i / 3) * 170, 1.05, o(0, '1@customers 2@people'), {}); s += f; }
    s += h.tag('Customers', 1046, 470, o(0, '1@customers 2@people')) + h.card(290, 390, 330, ['30 pages', 'too many to read again'], o('3@read', '.'), h.RED) + h.card(290, 520, 604, ['Which answers can Helen trust?'], o('4@which', '4@which 5@question'));
    return { s: s };
  };
  S[3] = function () {
    var X = [96, 658], Y = [112, 356], W = 526, s = '', T = ['A quote about card fees', 'A quote about the 5% limit', 'A quote about City Power', 'Two quotes about Aqua Water'], Q0 = [['"Aqua Water never charges', 'a fee for card payments."'], ['"The Board reviews', 'fee rules each year."'], ['"A late fee of 1.5%', 'applies after 10 days."'], ['"waives the first late fee"', '"does not offer waivers"']], R = ['not on the page', 'says nothing about 5%', 'from an old version', 'opposite things'], at = ['2@one', '4@one', '5@one', '6@two'], f = ['3@quotation', '4@nothing', '5@old', '6@opposite'], c = [h.RED, C.plum, C.sand, C.teal];
    T.forEach(function (t, i) { var x = X[i % 2], y = Y[i >> 1], z = i < 1 ? 0 : i < 2 ? 0 : '1@four'; s += h.paper(x, y, W, 222, t, c[i], o(z, at[i])) + h.txt(x + 26, y + 100, Q0[i][0], o(z)) + h.txt(x + 26, y + 134, Q0[i][1], o(z)) + h.badge(x + 42, y + 180, 0, o(i ? f[i] : '2@not')) + h.b(x + 72, y + 189, R[i], o(i ? f[i] : '2@not')); });
    s += h.tag('its own words', 512, 292, o('3@own', '.'));
    return { s: s };
  };
  S[4] = function () {
    var s = h.person('Helen', 150, 390, 1.45, o(0, '2@helen'), {}) + h.win(270, 112, 560, 390, '30 local pages', 'code', o(0, '4@thirty 5@billers')), i;
    for (i = 0; i < 30; i++) { var x = 322 + (i % 10) * 50.5, y = 214 + Math.floor(i / 10) * 78; s += part(k.page(x, y, .95), KP(o(0))) ; }
    s += h.txt(296, 436, '4 billers, a regulator, 2 blogs', o('4@pages')) + h.b(296, 476, 'All made up', o('5@made'));
    s += h.card(872, 112, 312, ['The same check', 'for each quote'], o(0, '2@method 2@same')) + h.card(872, 242, 312, ['It runs offline', 'only your computer'], o('3@offline', '.'), C.teal) + h.card(872, 372, 312, ['You can look', 'for each fault'], o('5@look', '.'), C.sand);
    s += h.tag('Check it before you trust it', 550, 568, o('7@check', '.'));
    return { s: s };
  };
  var X = 720, W = 464;
  S[5] = function () {
    var s = h.office('1@helen 2@she', '3@clerk 4@clerk');
    s += h.paper(X, 112, W, 220, 'Expense report', C.teal, o(0, '2@report')) + [['Hotel', '$240'], ['Taxi', '$18'], ['Lunch', '$14']].map(function (q, i) { return h.row(X, 216 + i * 48, W, q[0], q[1], o(0, '4@line')); }).join('') + h.note(X + W - 26, 154, 'Example costs', o(0), 'end');
    s += [['Hotel', '$240'], ['Taxi', '$18']].map(function (q, i) { return h.rec(X + i * 160, 380, 144, 110, q[0], [[q[1], '']], Object.assign(o('2@receipt', '2@receipt 4@receipt'), { wait: k.when(2, '@receipt') + i * 200 })); }).join('') + h.badge(X + 124, 474, 1, o('4@looked')) + h.badge(X + 284, 474, 1, o('4@looked'));
    s += h.sheet(X + 320, 380, 144, 110, o('5@no', '.')) + h.txt(X + 392, 444, 'nothing', o('5@no'), { a: 'middle' }) + h.txt(X + 392, 416, 'Lunch', o('5@no'), { a: 'middle' }) + h.badge(X + 444, 474, 0, o('5@count'));
    s += h.tag('No good receipt: it does not count', X + W / 2, 560, o('5@count', '.'));
    return { s: s };
  };
  S[6] = function () {
    var s = h.sheet(96, 112, 330, 120, o(0, '4@line')) + h.b(122, 158, 'Hotel', o(0)) + h.b(400, 158, '$240', o(0), 'end') + h.txt(122, 200, 'a line of the report', o(0)) + h.ar('M438,172 H506', [518, 172], o('4@points')) + h.rec(532, 104, 200, 118, 'Hotel', [['Nov 12', '$240']], o('3@receipts', '3@receipts 4@receipt')) + h.tag('a date', 800, 172, o('4@date', '.'));
    s += h.paper(96, 280, 1088, 270, 'Evidence ledger: one row for each piece of evidence', C.teal, o(0, '1@ledger 2@row'));
    [['claim', 'C01', 122, '5@claim'], ['page', 'P03', 240, '6@page'], ['version', '2', 350, '6@version'], ['quote', '"A late fee of 2% applies after 15 days"', 480, '7@words'], ['stance', 'refutes', 1030, '8@refute']].forEach(function (q, i) { s += h.b(q[2], 382, q[0], o(0)) + h.txt(q[2], 434, q[1], o(q[3])); });
    s += h.ar('M150,452 V486', [150, 498], o('5@points'), { a: 90 }) + h.txt(122, 530, 'City Power charges 1.5%', o('5@points')) + h.tag('the exact words', 700, 502, o('7@exact', '.')) + h.tag('supports or refutes', 1046, 502, o('8@support', '.'));
    return { s: s };
  };
  S[7] = function () {
    var s = '';
    s += h.paper(96, 130, 440, 290, 'City Power, version 1', C.sand, o(0, '3@old')) + h.txt(122, 232, 'Late fee', o(0)) + h.b(510, 232, '1.5%', o('3@percent'), 'end') + h.txt(122, 282, 'After', o(0)) + h.b(510, 282, '10 days', o('3@ten'), 'end') + h.tag('old', 180, 366, o('2@changed', '3@old'));
    s += h.ar('M548,275 H606', [618, 275], o('2@changed')) + h.paper(632, 130, 552, 290, 'City Power, version 2', C.teal, o('2@changed', '4@new')) + h.txt(658, 232, 'Late fee', o('2@changed')) + h.b(1158, 232, '2%', o('4@two'), 'end') + h.txt(658, 282, 'After', o('2@changed')) + h.b(1158, 282, '15 days', o('4@fifteen'), 'end') + h.tag('true today', 742, 366, o('5@true', '.'));
    s += h.tag('The words are on both pages', 640, 470, o('5@both', '.'));
    s += h.card(96, 514, 526, ['A receipt', 'never changes'], o('6@receipt', '.')) + h.card(658, 514, 526, ['A web page', 'changes'], o('6@web', '.'), h.RED);
    return { s: s };
  };
  S[8] = function () {
    var s = h.paper(96, 130, 420, 220, 'The page of Aqua Water', C.teal, o(0, '')) + h.quote(118, 218, 376, ['Card payments', 'carry no fee.'], o(0, '2@words 4@words'), '#DCE5F4');
    s += h.ar('M528,200 H640', [652, 200], o('2@copy')) + h.tag('copy', 590, 166, o('2@copy', '.')) + h.quote(668, 160, 420, ['"Card payments', 'carry no fee."'], o('2@copy', '2@copy 4@copy'), '#E1ECE2') + h.badge(1140, 200, 1, o('2@words'));
    s += h.ar('M306,362 V462 H640', [652, 462], o('2@never')) + h.tag('type again', 480, 430, o('2@type', '.')) + h.quote(668, 420, 420, ['"Aqua Water never charges', 'a fee for card payments."'], o('2@type', '3@false'), '#F6E9E4') + h.badge(1140, 462, 0, o('3@false'));
    s += h.tag('A summary in quotation marks', 878, 550, o('3@summary', '.')) + h.tag('Store the version too', 878, 290, o('4@version', '.')) + h.tag('One habit', 170, 420, o(0, '1@habit'));
    return { s: s };
  };
  S[9] = function () {
    var X1 = 560, W1 = 624, s = h.card(96, 490, 400, ['The rows of the agent', '15 rows, one after the other'], o(0, '1@row')) + h.paper(96, 112, 400, 330, 'One row of the ledger', C.teal, o(0, '1@row'));
    [['page', 'P15', '2@page'], ['version', '1', '2@version'], ['stance', 'supports', '5@claim']].forEach(function (q, i) { s += h.row(96, 214 + i * 48, 400, q[0], q[1], o(0, q[2])); }); s += h.quote(118, 338, 356, ['"The Board reviews', 'fee rules each year."'], o(0, '3@words 5@words'));
    s += h.ar('M508,270 H534', [546, 270], o(0)) + h.paper(X1, 112, W1, 330, 'A small script asks', NAVY, o(0, '1@script'));
    [['1. Does this page exist?', '2@page', '2@page 2@version'], ['2. Are the words on it, exactly?', '3@words', '3@words 3@exactly'], ['3. Is it the current version?', '4@current', '4@current'], ['4. Do the words carry the claim?', '5@words', '5@words 6@fourth']].forEach(function (q, i) { s += h.row(X1, 220 + i * 58, W1, q[0], '', i ? o(q[1], q[2]) : o('1@four', q[2])); });
    s += h.card(560, 490, 624, ['The fourth question is about the meaning', 'people often forget it'], o('6@fourth', '.'), h.RED);
    return { s: s };
  };
  S[10] = function () {
    var s = h.office('', '1@clerk') + h.rec(X, 112, 222, 120, 'Hotel', [['Nov 12', '$240']], o(0, '2@real')) + h.rec(X + 242, 112, 222, 120, 'Hotel', [['last year', '$210']], o(0, '3@last')) + h.badge(X + 196, 138, 1, o('2@real')) + h.badge(X + 438, 138, 0, o('3@not'));
    s += h.sheet(X, 280, 222, 118, o('4@line', '.')) + h.txt(X + 18, 322, 'The line says', o('4@line')) + h.b(X + 18, 366, 'Hotel, $240', o('4@line')) + h.rec(X + 242, 280, 222, 112, 'Lunch', [['Nov 12', '$14']], o('5@lunch', '.')) + h.badge(X + 438, 306, 0, o('5@not'));
    [['Is it a real receipt?', '2@is', '2@real'], ['Is it from this trip?', '3@is', '3@trip'], ['Does it show what the line says?', '4@show', '4@show 5@prove']].forEach(function (q, i) { s += h.ltag(q[0], X, 450 + i * 54, o(q[1], q[2])); });
    return { s: s };
  };
})();
