/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, t = k.qr, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, small = k.small;
  var CHAT = '#EDF1F8', STEP = '#E9E4F0', FIND = '#E4EFEF';

  // step 1: three words go to the search
  S[1] = function () {
    var C = k.chatPlace({ name: 'Helen', app: 'Help bot' }), X = 850, s = '';
    s += C.win({ on: 1, wait: 0 }) + C.who({ on: 1, now: ['1@helen', '4@helen', '5@her'], wait: 0 });
    s += part(k.dev('cal', 180, 176, 1.1) + label(180, 250, 'Last day to pay'), { on: 1, now: ['1@bill'], wait: '@bill' });
    s += C.q(176, ['How late can I pay, so that', 'it still counts today?'], { on: 2, wait: '@how' }) + C.a(276, ['Before 8 in the evening,', 'on a business day.'], { on: 3, now: ['3@before'], wait: '@before' });
    s += C.q(378, ['and on weekends?'], { on: 4, wait: '@and' }) + part('<rect class="ring" x="' + (C.right - k.tw('and on weekends?') - 42) + '" y="372" width="' + (k.tw('and on weekends?') + 48) + '" height="58" rx="16"/>', KP({ on: 4, now: ['4@and'], wait: '@and' }));
    s += part(k.tick(150, 354) + text(170, 362, 'Clear', B), KP({ on: 5, wait: '@clear' }));
    s += t.box(X, 270, 340, 262, 'Search', 'data', FIND, { on: 6, now: [], wait: '@search' }) + part(t.field(X + 20, 340, 300), KP({ on: 6, wait: '@search' })) + t.go('M728,401 H782 V363 H' + (X - 14), [X - 2, 363], NAVY, { on: 6, wait: '@sends' });
    s += t.words(X + 20, 340, 'and on weekends?', { on: 6, wait: L(6, '@search') + 350 }) + part(label(X + 170, 222, 'Only these three words'), { on: 6, now: ['6@three'], wait: '@exactly' });
    s += [0, 1].map(function (i) { return part('<rect x="' + (X + 20) + '" y="' + (408 + i * 56) + '" width="300" height="44" rx="8" fill="none" stroke="#B9C1D0" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(X + 170, 438 + i * 56, '?', { a: 'middle', s: t.badf }), KP({ on: 7, wait: L(7, '@find') + i * 250 })); }).join('');
    return { s: s };
  };

  // step 2: one line of text, and nothing else
  S[2] = function () {
    var s = '', X = 96, Z = 860, Y = 108, T = 386, r = function (i) { return T + 58 + 56 * i + 28; }, right = X + 326;
    s += t.box(Z, Y, 340, 156, 'Search', 'data', FIND, { on: 1, now: ['1@separate'], wait: 0 }) + part(t.field(Z + 20, Y + 76, 300), KP({ on: 1, wait: 0 }));
    s += t.box(X, Y, 340, 236, 'Chat', 'chat', CHAT, { on: 2, now: ['2@chat'], wait: '@chat' }) + t.msg(X + 14, Y + 62, ['Before 8 in the evening …'], { on: 2, off: '3@another', wait: '@chat' }) + t.msg(0, Y + 122, ['and on weekends?'], { on: 2, off: '3@another', wait: '@chat' }, { right: right });
    s += part(k.cross(612, Y + 38), KP({ on: 2, wait: '@not' })) + part(text(638, Y + 46, 'Does not see it'), KP({ on: 2, off: 99, wait: '@not' })) + part('<path class="wire dash" d="M452,' + (Y + 38) + ' H588" stroke="#A9B1C2" stroke-width="2.4"/>', KP({ on: 2, wait: '@not' }));
    s += t.go('M452,' + (Y + 99) + ' H' + (Z - 14), [Z - 2, Y + 99], NAVY, { on: 2, wait: '@gets' }) + part(label(648, Y + 138, 'One line of text'), { on: 2, now: ['2@one'], wait: '@one' }) + t.words(Z + 20, Y + 76, 'and on weekends?', { on: 2, off: '3@another', wait: '@line' });
    s += t.msg(0, Y + 122, ['How much is it?'], { on: 3, now: ['3@much'], wait: '@much' }, { right: right }) + part(text(X + 20, Y + 92, 'Before: about debit cards', { c: 'k' }), KP({ on: 3, wait: '@debit' })) + t.words(Z + 20, Y + 76, 'How much is it?', { on: 3, off: '6@full', wait: '@much' }) + t.words(Z + 20, Y + 76, 'the full question', { on: 6, off: '7@gets', wait: '@full' }) + t.words(Z + 20, Y + 76, 'How much is it?', { on: 7, wait: '@gets' });
    // the test
    s += part('<rect class="sheet" x="96" y="' + T + '" width="1104" height="170" rx="12"/><path class="rule" d="M96,' + (T + 56) + ' H1200"/>' + text(122, T + 37, 'The line', B) + text(620, T + 37, 'By words', B) + text(850, T + 37, 'By meaning', B), KP({ on: 3, wait: '@tried' }));
    s += part(k.hi(106, r(0), 1084) + text(122, r(0) + 8, 'How much is it?'), KP({ on: 3, now: ['3@much', '4@search', '5@search'], wait: '@much' })) + part(k.xmark(630, r(0)) + text(650, r(0) + 8, 'Nothing'), KP({ on: 4, wait: '@nothing' })) + part(k.xmark(860, r(0)) + text(880, r(0) + 8, 'Other things'), KP({ on: 5, wait: '@other' }));
    s += part(k.hi(106, r(1), 1084) + text(122, r(1) + 8, 'How much does a debit card payment cost?'), KP({ on: 6, now: ['6@full'], wait: '@full' })) + part(k.tick(630, r(1)) + text(650, r(1) + 8, 'The right text, near the top', { s: t.okf }), KP({ on: 6, wait: '@right' }));
    s += part(small(96, 596, 'Our test with the help texts of a bill app'), KP({ on: 4, wait: 0 }));
    s += part(k.tick(Z + 130, Y + 194) + text(Z + 152, Y + 202, 'Works well', { s: t.okf }), KP({ on: 7, wait: '@works' })) + part(label(648, Y + 194, 'A bad question'), { on: 7, now: ['7@bad'], wait: '@bad' });
    return { s: s };
  };

  // step 3: at the library
  S[3] = function () {
    var s = '', b = [700, 392];
    s += part(k.draw('PotBalcony', b[0], b[1], 1.75, { who: k.CAST.Helen, pots: 0 }), { on: 1, off: '2@library', cls: 'keep', wait: 0 }) + part(k.draw('PotBalcony', b[0], b[1], 1.75, { who: k.CAST.Helen }), { on: 1, off: '2@library', cls: 'keep', wait: '@tomatoes' }) + part(label(b[0] - 8, 560, 'Helen'), { on: 1, off: '2@library', now: ['1@helen'], wait: 0 });
    s += t.lib({ on: 2, wait: L(2, '@library') + 500 }, { now: ['3@librarian', '5@librarian'] }, { now: ['2@asks', '4@helen'] });
    s += t.hname({ on: 2, now: ['2@asks', '4@helen'], wait: '@asks' }) + t.lname({ on: 3, now: ['3@librarian', '5@librarian'], wait: '@librarian' });
    s += t.hsay('A book about tomatoes?', { on: 2, off: 4, now: ['2@book'], wait: '@book' }) + t.hsay('And for a balcony?', { on: 4, now: ['4@and'], wait: '@and' });
    s += t.cat({ on: 3, now: [], wait: '@types' }) + t.typed('tomatoes', { on: 3, off: 5, wait: '@tomatoes' }) + t.book('tomato', 940, 396, 1.9, 'Tomatoes', { on: 3, off: 5, now: ['3@shelf'], wait: '@shows' });
    s += part('<g transform="translate(' + t.R.x + ' ' + t.R.y + ') scale(1.6)"><g transform="' + PRO.onU(0, 0, 60, 92) + '"><rect x="30" y="38" width="34" height="20" rx="3" fill="#2C4273" fill-opacity=".12" stroke="#2C4273" stroke-width="1.8"/></g></g>', KP({ on: 3, off: 4, wait: '@shelf' }));
    s += t.typed('?', { on: 5, wait: '@type' }, t.badf) + t.ring(t.C.x + 20, t.C.y + 70, t.C.w - 40, 54, { on: 5, now: ['5@type'], wait: 0 });
    return { s: s };
  };

  // step 4: what she types
  S[4] = function () {
    var s = '', C = t.C;
    s += t.lib({ on: 1, wait: 0 }, { now: ['1@she', '3@she', '4@she'] }, { now: ['6@helen'] }) + t.lname({ on: 1, now: ['1@she', '3@she', '4@she'], wait: 0 }) + t.hname({ on: 1, now: ['6@helen'], wait: 0 });
    s += t.hsay('And for a balcony?', { on: 1, off: 4, wait: 0 }) + t.cat({ on: 1, now: [], wait: 0 });
    s += t.typed('and for a balcony', { on: 1, off: 3, wait: '@and' }) + part(k.cross(C.x + 408, C.y + 97), KP({ on: 1, off: 3, wait: L(1, '@balcony') + 200 }));
    s += t.book('floor', 820, 396, 1.9, 'Balcony floors', { on: 2, off: 3, now: ['2@floors'], wait: '@floors' }) + t.book('chair', 1060, 396, 1.9, 'Garden chairs', { on: 2, off: 3, now: ['2@chairs'], wait: '@garden' });
    s += t.typed('tomatoes in pots', { on: 3, wait: '@tomatoes' }) + t.book('pot', 940, 396, 1.9, 'Tomatoes in pots', { on: 3, now: ['3@pots'], wait: L(3, '@pots') + 300 });
    s += t.hsay('A book about tomatoes?', { on: 4, off: 6, now: ['4@first'], wait: '@first' });
    s += t.ring(C.x + 20, C.y + 70, C.w - 40, 54, { on: 5, now: ['5@line'], wait: 0 }) + part(label(C.x + C.w / 2, 562, 'It sees only this line'), { on: 5, now: ['5@only'], wait: '@sees' });
    s += t.hsay('And for a balcony?', { on: 6, now: ['6@helen'], wait: '@helen' });
    return { s: s };
  };

  // step 5: a new step between the chat and the search
  S[5] = function () {
    var s = '', c = [236, 640, 1044], w = 280, Y = 370, x = function (i) { return c[i] - w / 2; }, F = 262, link = function (i, o) { return part('<path d="M' + c[i] + ',' + (F + 58) + ' V' + (Y - 10) + '" stroke="#9AA5BA" stroke-width="2.4" stroke-dasharray="2 7" stroke-linecap="round"/>', KP(o)); };
    s += k.solid(k.draw('LoanDesk', c[1], F, 1.5, { who: t.LIB }), { on: 1, now: ['1@desk', '3@librarian'], wait: 0 }, k.halo(c[1], F + 4, 106, 52));
    s += part(k.halo(c[0], F + 6, 44, 21) + k.draw('Figure', c[0], F + 6, 1.5, k.CAST.Helen), { on: 1, now: ['2@helen'], wait: 300 }) + part(k.halo(c[2], F + 6, 96, 48) + k.draw('CataloguePc', c[2], F, 1.5, { q: 1 }), { on: 1, now: ['2@catalogue'], wait: 600 });
    s += t.box(x(2), Y, w, 150, 'Search', 'data', FIND, { on: 2, now: ['2@search'], wait: '@search' }) + link(2, { on: 2, wait: '@search' }) + part(t.field(x(2) + 18, Y + 76, w - 36), KP({ on: 2, wait: '@search' }));
    s += t.box(x(0), Y, w, 150, 'Chat', 'chat', CHAT, { on: 2, now: ['2@message'], wait: '@message' }) + link(0, { on: 2, wait: '@message' }) + t.msg(0, Y + 76, ['and on weekends?'], { on: 2, wait: '@message' }, { right: x(0) + w - 16 });
    s += part('<rect x="' + x(1) + '" y="' + Y + '" width="' + w + '" height="150" rx="14" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 6"/>' + text(c[1], Y + 86, '?', { a: 'middle', s: 'font-size:34px;font-weight:650;fill:#5D6A84' }), KP({ on: 1, off: '3@step', wait: '@bot' }));
    s += t.box(x(1), Y, w, 150, 'New step', 'model', STEP, { on: 3, now: ['3@step', '4@model'], wait: '@step' }) + link(1, { on: 3, wait: '@step' }) + part('<g transform="translate(' + c[1] + ' ' + (Y + 100) + ') scale(.62)">' + k.net('n5') + '</g>', KP({ on: 4, wait: '@model' }));
    s += t.go('M' + (x(0) + w + 10) + ',' + (Y + 98) + ' H' + (x(1) - 16), [x(1) - 4, Y + 98], NAVY, { on: 4, wait: '@reads' }) + t.go('M' + (x(1) + w + 10) + ',' + (Y + 98) + ' H' + (x(2) - 16), [x(2) - 4, Y + 98], NAVY, { on: 4, wait: '@writes' }) + t.words(x(2) + 18, Y + 76, 'better question', { on: 4, wait: '@better' });
    s += part(label(c[1], 562, 'Query rewriting'), { on: 5, now: ['5@query'], wait: '@query' }) + part(text(c[1] + 124, 570, 'query = a question to a search'), KP({ on: 5, wait: '@question' })) + part(text(c[1] - 124, 570, 'rewrite = write it again', { a: 'end' }), KP({ on: 6, wait: '@rewrite' }));
    return { s: s, go: { 4: function (mv) { k.pulse('n5', mv, [L(4, '@model', 0)]); } } };
  };

  // step 6: the real request, and the full question
  S[6] = function () {
    var s = '', X = 96, Y = 104, W = 540, A = 846, V = 458;
    s += part(k.paper(X, Y, W, 312, 'The request to the model', '#84749B'), KP({ on: 1, wait: 0 }));
    s += part(t.hl(X + 14, Y + 144, W - 28, 100) + text(X + 28, Y + 172, 'user: How late can I pay, so that it …') + text(X + 28, Y + 204, 'assistant: Before 8 in the evening,') + text(X + 28, Y + 236, 'on a business day.'), KP({ on: 1, now: ['1@messages'], wait: '@messages' }));
    s += part(t.hl(X + 14, Y + 254, W - 28, 44) + text(X + 28, Y + 284, 'Last question: and on weekends?', B), KP({ on: 1, now: ['1@question'], wait: '@question' }));
    s += part(t.hl(X + 14, Y + 70, W - 28, 72) + text(X + 28, Y + 98, 'Rewrite the last question so it makes') + text(X + 28, Y + 130, 'sense on its own.'), KP({ on: 2, now: ['2@rewrite'], wait: '@rewrite' }));
    s += t.go('M646,240 H666', [678, 240], NAVY, { on: 1, wait: '@model' }) + k.brain(750, 234, .72, 'n6', { on: 1, now: ['1@model', '3@model'], wait: '@model' }) + t.go('M818,240 H830', [842, 240], GREEN, { on: 3, wait: '@answers' });
    s += part(t.hl(A, 170, 360, 142) + '<rect class="sheet" x="' + (A + 6) + '" y="176" width="348" height="130" rx="12"/><path d="M' + (A + 6) + ',190 a14,14 0 0 1 14,-14" fill="none"/>' + text(A + 30, 214, 'Do payments on weekends', B) + text(A + 30, 248, 'count on the same day?', B) + small(A + 30, 286, 'Example answer'), KP({ on: 3, now: ['3@payments', '4@standalone'], wait: '@something' }));
    s += part(label(A + 180, 126, 'Standalone question'), { on: 4, now: ['4@standalone'], wait: '@standalone' });
    s += t.box(A + 6, V, 348, 144, 'Search', 'data', FIND, { on: 5, now: ['5@search'], wait: '@search' }) + part(t.field(A + 24, V + 74, 312), KP({ on: 5, wait: '@search' })) + t.go('M' + (A + 180) + ',318 V' + (V - 16), [A + 180, V - 4], NAVY, { on: 5, off: '6@first', wait: '@gets' }, { a: 90 }) + t.words(A + 24, V + 74, 'the full question', { on: 5, off: '6@first', wait: '@gets' });
    s += t.box(X, V, 320, 144, 'Chat', 'chat', CHAT, { on: 5, now: ['5@chat'], wait: '@chat' }) + t.msg(0, V + 74, ['and on weekends?'], { on: 5, off: '6@first', wait: '@chat' }, { right: X + 304 });
    s += t.msg(0, V + 74, ['first question'], { on: 6, wait: '@first' }, { right: X + 304 }) + t.words(A + 24, V + 74, 'first question', { on: 6, wait: '@skips' }) + t.go('M430,' + (V + 97) + ' H' + (A - 10), [A + 2, V + 97], NAVY, { on: 6, wait: '@skips' }) + part(label(634, V + 54, 'No rewrite, no model call'), { on: 6, now: ['6@skips'], wait: '@skips' });
    return { s: s, go: { 3: function (mv) { k.pulse('n6', mv, [L(3, '@model', 0)]); } } };
  };

  // step 7: the wrong subject
  S[7] = function () {
    var s = '', r = function (i) { return 166 + 56 * i + 28; }, end = '5@write', X = 122, Z = 470;
    s += t.lib({ on: 1, off: end, wait: 0 }, { now: ['4@librarian'] }, { now: ['2@helen', '3@she'] }) + t.hname({ on: 1, off: end, now: ['2@helen', '3@she'], wait: 0 }) + t.lname({ on: 1, off: end, now: ['4@librarian'], wait: 0 });
    s += t.book('tomato', 800, 230, 1.9, 'Tomatoes', { on: 2, off: end, now: ['2@tomatoes'], wait: '@tomatoes' }) + t.go('M872,226 H954', [966, 226], '#8793AC', { on: 2, off: end, wait: '@then' }) + t.book('rose', 1040, 230, 1.9, 'Roses', { on: 2, off: end, now: ['2@roses'], wait: '@roses' });
    s += t.hsay('And for a balcony?', { on: 3, off: '4@librarian', now: ['3@and'], wait: '@and' }) + part(text(920, 180, '?', { a: 'middle', s: 'font-size:40px;font-weight:650;fill:#8E4636' }), KP({ on: 3, off: end, wait: '@which' }));
    s += t.lsay('Tomatoes or roses?', { on: 4, off: end, now: ['4@asks'], wait: '@asks' }) + k.brain(800, 420, .8, 'n7', { on: 4, off: end, now: ['4@model'], wait: '@model' }) + t.go('M876,408 H1040 V336', [1040, 324], BAD, { on: 4, off: end, wait: '@picks' }, { a: -90 }) + part(label(1040, 450, 'Picks one, says nothing'), { on: 4, off: end, now: ['4@nothing'], wait: '@picks' });
    // the log
    s += part('<rect class="sheet" x="96" y="108" width="1104" height="230" rx="12"/><path class="rule" d="M96,164 H1200"/>' + text(X, 145, 'The old question', B) + text(Z, 145, 'The new question', B), KP({ on: 5, wait: '@write' }));
    s += [['and on weekends?', 'Do payments on weekends count on the same day?'], ['How much is it?', 'How much does a debit card payment cost?'], ['and on weekends?', 'Does AutoPay run on weekends?']].map(function (q, i) { return part(k.hi(106, r(i), 1084, i === 2) + text(X, r(i) + 8, q[0]), KP({ on: 5, now: i === 2 ? ['6@wrong'] : [], wait: L(5, '@old') + i * 200 })) + part(text(Z, r(i) + 8, q[1]), KP({ on: 5, wait: L(5, '@new') + i * 200 })); }).join('');
    s += part(k.xmark(860, r(2)) + text(882, r(2) + 8, 'Wrong subject', { s: t.badf }), KP({ on: 6, wait: '@wrong' })) + part(small(96, 372, 'Examples of a log'), KP({ on: 5, wait: '@log' }));
    s += [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var q = i % 2, old = i < 3, y = 402 + i * 23; return part('<rect x="' + (q ? 96 : 200) + '" y="' + y + '" width="200" height="17" rx="7" fill="' + (old ? '#ECEEF2' : q ? '#D9D3C8' : '#A9B9D6') + '"/>', KP({ on: 7, wait: L(7, '@short') + i * 60 })); }).join('') + part('<path d="M416,471 h14 V606 h-14" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' + label(0, 539, 'The last 6 messages', null, { left: 446 }), { on: 7, now: ['7@six'], wait: '@last' });
    s += t.box(800, 402, 400, 200, 'Help bot', 'chat', CHAT, { on: 8, now: [], wait: '@question' }) + t.msg(0, 464, ['and on weekends?'], { on: 8, wait: '@question' }, { right: 1186 }) + t.msg(814, 522, ['Do you mean AutoPay?'], { on: 8, now: ['8@ask'], wait: '@ask' });
    return { s: s, go: { 4: function (mv) { k.pulse('n7', mv, [L(4, '@model', 0)]); } } };
  };
})();
