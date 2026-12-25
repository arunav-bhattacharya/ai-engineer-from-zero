/* Steps 1 to 10 */
(function () {
  var k = KIT, S = k.S, t = k.w6, L = t.L, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, KP = t.KP, at = t.at;
  var R = { x: 372, y: 392, f: 1.5 }, SAM = k.CAST.Sam;

  // the two sides: the questions and the pages, each with its model
  var side = function (y, a, id, o, c) { return t.block(676, y, 200, 60, a, c, o) + t.go('M886,' + (y + 30) + ' H966', [980, y + 30], o); };

  // step 1: the change on one side
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Sam', app: 'Help bot', x: 230, y: 112, w: 390, h: 480, nx: 150, ny: 440 });
    s += C.win({ on: 0 }) + C.who({ on: 0, now: ['1@sam'] }) + C.q(184, ['What is the late fee?'], { on: 1, wait: '@bot' });
    s += t.card(250, 262, 340, ['Late fees', 'the right help page'], { on: 2, now: ['2@page'], wait: '@finds' }, GREEN);
    s += side(150, 'Questions', 'q', { on: 3, now: [], wait: '@teammate' }, t.USER) + t.model(1072, 180, .8, 'a1', { on: 3, off: '5@questions', now: ['3@model', '4@model'], wait: '@model' }, 'Model A');
    s += side(400, 'Help pages', 'p', { on: 3, now: [], wait: '@teammate' }, t.BOT) + t.model(1072, 430, .8, 'b1', { on: 3, now: ['3@model', '4@model', '5@pages'], wait: '@model' }, 'Model A');
    s += t.tag(0, 326, 'Text into numbers', { on: 4, now: ['4@numbers'], off: '5@questions', wait: '@turns' }, { left: 676 });
    s += t.model(1072, 180, .8, 'c1', { on: 5, now: ['5@questions'], wait: '@questions' }, 'Model B') + t.tag(0, 326, 'Changed only here', { on: 5, now: ['5@questions'], wait: '@questions' }, { left: 676, from: [776, 306], to: [776, 214] });
    return { s: s };
  };

  // step 2: the wrong page, and no error
  S[2] = function () {
    var s = '', C = k.chatPlace({ name: 'Sam', app: 'Help bot', x: 230, y: 112, w: 390, h: 480, nx: 150, ny: 440 });
    s += C.win({ on: 0 }) + C.who({ on: 0 }) + C.q(184, ['What is the late fee?'], { on: 0 });
    s += t.card(250, 262, 340, ['AutoPay', 'the wrong help page'], { on: 1, now: ['1@wrong'], wait: '@finds' }, RED) + t.note(250, 386, 'Example', { on: 1, wait: '@finds' });
    s += t.card(690, 150, 494, ['Tests', 'all green'], { on: 2, now: ['2@test'], wait: '@test' }, GREEN) + t.mark(1140, 197, 'ok', { on: 2, wait: '@test' });
    s += t.card(690, 268, 494, ['Errors', 'none'], { on: 2, now: ['2@error'], wait: '@error' }, GREEN);
    s += t.card(690, 414, 494, ['The question', 'What must stay the same?'], { on: 3, now: ['3@same', '4@question'], wait: '@what' });
    return { s: s };
  };

  // step 3: from a text to an arrow
  S[3] = function () {
    var s = '', c = [560, 452], q = 168, e = function (d) { return t.tip(c[0], c[1], q, d); }, a = e(22), b = e(44), z = e(152);
    s += t.block(96, 130, 330, 60, 'Can I skip the late fee?', t.USER, { on: 0, now: ['1@text'] }) + t.go('M436,160 H474', [488, 160], { on: 1, wait: '@reads' }) + t.model(560, 158, .66, 'n3', { on: 0, now: ['1@model'] });
    s += t.go('M632,160 H676', [690, 160], { on: 1, wait: '@returns' }) + part('<rect class="hl" x="696" y="123" width="374" height="74" rx="13"/><rect class="sheet" x="702" y="130" width="362" height="60" rx="9"/>' + k.mono(722, 168, '[0.12, -0.40, 0.33, …]'), KP({ on: 1, now: ['1@vector', '1@numbers'], wait: '@returns' })) + t.note(702, 218, '768 numbers in all', { on: 1, wait: '@numbers' });
    s += t.plot(c[0], c[1], q, { on: 0 }) + t.vec(c[0], c[1], q, 22, 1, NAVY, { on: 2, wait: '@arrow' });
    s += t.tag(0, a[1], 'Can I skip the late fee?', { on: 2, now: ['2@arrow', '4@question'], wait: '@arrow' }, { left: a[0] + 20 });
    s += t.vec(c[0], c[1], q, 44, 1, '#5E86B0', { on: 3, wait: '@similar' }) + t.tag(0, b[1] - 10, 'The page about the late fee', { on: 3, now: ['3@similar', '4@page'], wait: '@similar' }, { left: b[0] + 20 });
    s += t.vec(c[0], c[1], q, 152, 1, RED, { on: 5, wait: '@automatic' }) + t.tag(0, z[1], 'When does AutoPay run?', { on: 5, now: ['5@somewhere'], wait: '@automatic' }, { right: z[0] - 18 });
    return { s: s };
  };

  // step 4: the shelves of the library
  S[4] = function () {
    var s = '', X = 706, W = 478, p = at(R, 6, 2);
    s += t.room(R, { on: 0 }, t.TOWN, ['1@library']) + t.fig(R, 6, 2, { on: 1, now: ['1@sam'], wait: '@sam' }, SAM) + t.tag(p[0], p[1] + 36, 'Sam', { on: 1, now: ['1@sam'], wait: '@sam' });
    s += t.ring(R, 1, { on: 3, off: '3@cook', wait: '@pipes' }) + t.ring(R, 2, { on: 3, off: 4, wait: '@cook' });
    s += t.paper(X, 118, W, 246, 'Library of the town', '#8E9F66', { on: 2, now: ['2@shelf'], wait: '@number' }) + t.row(X, 212, W, 'Shelf 10', 'garden', { on: 2, wait: '@shelf' }) + t.row(X, 264, W, 'Shelf 20', 'pipes and taps', { on: 3, now: ['3@pipes'], wait: '@pipes' }) + t.row(X, 316, W, 'Shelf 40', 'cook books', { on: 3, now: ['3@cook'], wait: '@cook' });
    s += t.block(X, 408, 120, 56, 'text', t.USER, { on: 4, wait: '@texts' }) + t.go('M' + (X + 128) + ',436 H' + (X + 158), [X + 170, 436], { on: 4, wait: '@model' }) + t.model(X + 232, 434, .58, 'n4', { on: 4, now: ['4@model'], wait: '@model' }) + t.go('M' + (X + 294) + ',436 H' + (X + 322), [X + 334, 436], { on: 4, wait: '@place' }) + t.block(X + 342, 408, 136, 56, 'its place', t.BOT, { on: 4, now: ['4@place'], wait: '@place' });
    s += t.card(X, 510, W, ['A place of 768 numbers', 'No list explains each of them'], { on: 5, now: ['5@numbers'], wait: '@hundreds' }, RED) + t.note(96, 622, 'Example numbers', { on: 2, wait: '@number' });
    return { s: s };
  };

  // step 5: an arrow from another model
  S[5] = function () {
    var s = '', c = [820, 340], q = 196, A = [24, 48, 72], e = function (d) { return t.tip(c[0], c[1], q, d); };
    s += t.paper(96, 118, 280, 330, 'Help pages', '#7FA287', { on: 0, now: ['1@pages'] });
    s += [0, 1, 2].map(function (i) { return t.block(120, 196 + i * 80, 232, 62, 'chunk ' + (i + 1), t.BOT, { on: 1, now: ['1@chunks'], wait: L(1, '@pieces') + i * 180 }); }).join('');
    s += t.plot(c[0], c[1], q, { on: 0 }) + t.go('M386,280 H596', [610, 280], { on: 1, wait: '@vector' }) + t.tag(498, 244, 'Model A', { on: 1, now: ['2@model'], wait: '@vector' });
    s += A.map(function (d, i) { return t.vec(c[0], c[1], q, d, 1, '#7FA287', { on: 1, wait: L(1, '@vector') + i * 180 }); }).join('');
    s += t.block(96, 500, 280, 60, 'What is the late fee?', t.USER, { on: 3, now: ['3@question'], wait: '@question' }) + t.go('M386,530 H596', [610, 530], { on: 3, wait: '@model' }, RED) + t.tag(498, 494, 'Model B', { on: 3, now: ['3@model'], wait: '@model' });
    s += t.vec(c[0], c[1], q, 214, 1, RED, { on: 3, wait: '@points' }) + t.tag(0, 572, 'No chunk is here', { on: 3, now: ['3@nothing'], off: 5, wait: '@nothing' }, { left: 730 });
    s += t.card(1036, 118, 148, ['Scores', 'only noise'], { on: 4, now: ['4@noise'], wait: '@scores' }, RED);
    s += t.tag(0, 610, 'Compare only vectors of the same model', { on: 5, now: ['5@same'], wait: '@comparable' }, { left: 610 });
    return { s: s };
  };

  // step 6: the same number in two libraries
  S[6] = function () {
    var s = '', C = { x: 288, y: 372, f: 1.02 }, T = { x: 992, y: 372, f: 1.02 }, m = [640, 420];
    var c4 = t.shelf(C, 2, 84), t4 = t.shelf(T, 2, 84);
    s += t.fig({ x: 640, y: 462, f: 1.3 }, 0, 0, { on: 0, now: ['1@sam', '3@he'] }, SAM) + t.tag(640, 502, 'Sam', { on: 0, now: ['1@sam'] }) + t.tag(640, 322, 'The tap drips', { on: 1, now: ['1@tap'], off: 2, wait: '@tap' });
    s += t.room(C, { on: 0 }, Object.assign({ fs: 20 }, t.CITY), ['2@library']) + t.tag(C.x, 574, 'City library', { on: 2, now: ['2@city'], off: 6, wait: '@catalogue' });
    s += t.ring(C, 2, { on: 2, wait: '@good' }) + t.tag(0, 134, 'Shelf 40: pipes and taps', { on: 2, now: ['2@forty'], wait: '@good' }, { left: 230, from: [c4[0] + 16, 154], to: [c4[0] + 16, c4[1]] });
    s += part('<rect class="hl" x="597" y="285" width="86" height="66" rx="10"/><rect class="sheet" x="604" y="292" width="72" height="52" rx="6"/>' + text(640, 326, '40', { a: 'middle', s: t.bold }), KP({ on: 2, now: ['2@forty', '3@number'], wait: '@forty' })) + t.go('M484,318 H580', [594, 318], { on: 2, wait: '@forty' });
    s += t.room(T, { on: 0 }, Object.assign({ fs: 20 }, t.TOWN), ['3@town']) + t.tag(T.x, 574, 'Library of his town', { on: 3, now: ['3@town'], off: 6, wait: '@library' }) + t.go('M688,318 H784', [798, 318], { on: 3, wait: '@number' });
    s += t.ring(T, 2, { on: 4, wait: '@shelf' }) + t.tag(0, 134, 'Shelf 40: cook books', { on: 4, now: ['4@cook'], wait: '@shelf' }, { right: 1184, from: [t4[0] + 16, 154], to: [t4[0] + 16, t4[1]] });
    s += t.tag(640, 622, 'Each library has its own system', { on: 5, now: ['5@system'], wait: '@system' });
    s += t.tag(C.x, 574, 'Model of the question', { on: 6, now: ['6@question'], wait: '@question' }, { icon: 'model' }) + t.tag(T.x, 574, 'Model of the pages', { on: 6, now: ['6@pages'], wait: '@pages' }, { icon: 'model' });
    s += t.note(96, 632, 'Example numbers', { on: 2, wait: '@forty' });
    return { s: s };
  };

  // a text with its label in front
  var lab = function (y, l, s, c, on, w, o, n) { return part('<rect class="hl" x="90" y="' + (y - 6) + '" width="280" height="72" rx="13"/><rect x="96" y="' + y + '" width="268" height="60" rx="8" fill="' + t.RULE[0] + '" stroke="' + t.RULE[1] + '" stroke-width="1.6"/>' + k.mono(114, y + 38, l), KP({ on: on, wait: w, now: n })) + t.block(376, y, 440, 60, s, c, o); };

  // step 7: the two labels
  S[7] = function () {
    var s = '', ys = [212, 400];
    s += t.say(376, ys[0] - 22, 'A chunk of a page', { on: 0 }) + t.say(376, ys[1] - 22, 'A question', { on: 0 });
    s += part('<rect x="96" y="' + ys[0] + '" width="268" height="60" rx="8" fill="none" stroke="#B9C1D0" stroke-width="1.8" stroke-dasharray="7 6"/><rect x="96" y="' + ys[1] + '" width="268" height="60" rx="8" fill="none" stroke="#B9C1D0" stroke-width="1.8" stroke-dasharray="7 6"/>', KP({ on: 3, wait: '@label' })) + t.say(96, ys[0] - 22, 'Label', { on: 3, now: [], wait: '@label' }) + t.say(96, ys[1] - 22, 'Label', { on: 3, wait: '@label' });
    s += lab(ys[0], 'search_document:', 'Late fees &gt; Courtesy waiver …', t.BOT, 4, '@says', { on: 0 }, ['4@document']) + lab(ys[1], 'search_query:', 'Can I skip the late fee?', t.USER, 5, '@says', { on: 0 }, ['5@query']);
    s += t.go('M826,242 H886 V310 H930', [944, 310], { on: 0 }) + t.go('M826,430 H886 V362 H930', [944, 362], { on: 0 }) + t.model(1056, 336, 1.1, 'n7', { on: 0, now: ['1@model', '2@model'] }, 'nomic-embed-text');
    s += t.tag(456, 548, 'One more thing: a label in front', { on: 2, now: ['2@thing'], wait: '@needs' });
    return { s: s };
  };

  // step 8: short and long, then a guess
  S[8] = function () {
    var s = '', c = [980, 250], q = 128, l = function (on, w) { return { on: on, wait: w }; };
    s += part('<rect class="hl" x="90" y="112" width="372" height="104" rx="14"/><rect x="96" y="118" width="360" height="92" rx="10" fill="' + t.USER[0] + '" stroke="' + t.USER[1] + '" stroke-width="1.6"/>' + text(118, 154, 'Question', t.B) + text(118, 190, 'Can I skip the late fee?'), KP({ on: 0, now: ['2@question'] })) + t.tag(0, 164, 'short, it asks', { on: 2, now: ['2@asks'], wait: '@short' }, { left: 484 });
    s += part('<rect class="hl" x="90" y="242" width="372" height="172" rx="14"/><rect x="96" y="248" width="360" height="160" rx="10" fill="' + t.BOT[0] + '" stroke="' + t.BOT[1] + '" stroke-width="1.6"/>' + text(118, 284, 'Page about late fees', t.B) + '<path d="M118,312 H430 M118,338 H410 M118,364 H434 M118,388 H300" stroke="#A9C0AE" stroke-width="8" stroke-linecap="round"/>', KP({ on: 0, now: ['3@text'] })) + t.tag(0, 328, 'longer, it tells', { on: 3, now: ['3@tells'], wait: '@longer' }, { left: 484 });
    s += t.plot(c[0], c[1], q, { on: 0 }) + t.ghost(96, 468, 1088, 94, { on: 0, off: '5@guess' }) + t.vec(c[0], c[1], q, 130, 1, '#8DA3C4', { on: 3, off: '4@place', wait: '@answers' }) + t.vec(c[0], c[1], q, 28, 1, '#7FA287', l(3, '@answers')) + t.vec(c[0], c[1], q, 46, 1, NAVY, l(4, '@place'));
    s += t.tag(c[0], 412, 'With labels: near its answer', { on: 4, now: ['4@near'], wait: '@near' });
    s += t.card(96, 468, 1088, ['Your guess', 'What happens without the label on the questions?'], { on: 5, now: ['5@guess', '6@forget'], wait: '@guess' }) + [['an error', 96], ['no change', 316], ['worse results', 560]].map(function (z, i) { return t.tag(0, 602, z[0], { on: 6, wait: L(6, '@label') + i * 250 }, { left: z[1] }); }).join('');
    return { s: s };
  };

  // step 9: nothing warns you
  S[9] = function () {
    var s = '';
    s += part('<rect x="96" y="150" width="200" height="60" rx="8" fill="none" stroke="' + RED + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(196, 188, 'no label', { a: 'middle' }), KP({ on: 0 })) + t.block(308, 150, 300, 60, 'Can I skip the late fee?', t.USER, { on: 0 }) + t.go('M618,180 H672', [686, 180], { on: 1, wait: '@search' }) + part('<rect class="hl" x="693" y="133" width="184" height="94" rx="14"/><rect class="sheet" x="700" y="140" width="170" height="80" rx="10"/>' + k.icon('data', 734, 180, 1.2) + text(766, 188, 'Search', t.B), KP({ on: 0, now: ['1@search'] }));
    s += t.tag(0, 180, 'still runs', { on: 1, now: ['1@runs'], wait: '@runs' }, { left: 896 });
    s += t.go('M785,228 V278', [785, 292], { on: 2, wait: '@results' }, NAVY, 90) + t.card(420, 300, 370, ['Results', 'can get worse'], { on: 2, now: ['2@worse'], wait: '@results' }, RED) + t.card(814, 300, 370, ['Errors', 'none'], { on: 2, now: ['2@error'], wait: '@error' }, GREEN);
    s += t.ghost(420, 300, 370, 94, { on: 0, off: '2@results' }) + t.ghost(814, 300, 370, 94, { on: 0, off: '2@error' }) + t.paper(96, 446, 1088, 168, 'The rule', '#5E86B0', { on: 3, now: ['3@same'], wait: '@use' }) + t.block(120, 528, 300, 62, 'the same model', t.USER, { on: 3, now: ['3@model'], wait: '@same' }) + part(k.mono(460, 566, 'search_document:'), KP({ on: 3, wait: '@label' })) + t.plain(690, 566, 'chunks', { on: 3, wait: '@label' }) + part(k.mono(806, 566, 'search_query:'), KP({ on: 3, wait: '@label' })) + t.plain(996, 566, 'questions', { on: 3, wait: '@label' });
    return { s: s };
  };

  // step 10: his Mac or a rented model
  S[10] = function () {
    var s = '', D = { x: 230, y: 380, f: 1.9 }, a = at(D, 6, 21), X = 640, W = 544;
    s += part(draw('Figure', a[0], a[1] + 17, 1.9, Object.assign({ sit: 1, pose: 'type', flip: 1 }, SAM)), KP({ on: 0, now: ['1@sam'] })) + k.solid(draw('Desk', D.x, D.y, 1.9), KP({ on: 0 })) + t.tag(D.x, 478, 'His own Mac', { on: 1, now: ['1@mac'], wait: '@own' });
    s += part('<rect class="hl" x="' + (X - 7) + '" y="105" width="' + (W + 14) + '" height="214" rx="18"/>' + k.win(X, 112, W, 200, 'On the Mac of Sam', 'code', '#E7F0F0') + '<g transform="translate(' + (X + 110) + ' 238) scale(.74)">' + k.net('') + '</g>' + text(X + 230, 210, 'The model', t.B), KP({ on: 1, off: '4@rent', wait: '@model', now: ['1@model'] })) + t.plain(X + 230, 246, 'each call costs nothing', { on: 2, off: '4@rent', wait: '@costs' }) + t.plain(X + 230, 282, 'the texts stay here', { on: 2, off: '4@rent', wait: '@stays' });
    s += t.card(96, 520, 470, ['Costs nothing for each call', 'The text of the customers stays here'], { on: 2, now: ['2@nothing', '3@start'], wait: '@costs' }, GREEN) + t.mark(560, 522, 'ok', { on: 3, wait: '@start' });
    s += part('<rect class="hl" x="' + (X - 7) + '" y="105" width="' + (W + 14) + '" height="214" rx="18"/>' + k.win(X, 112, W, 200, 'A rented model', 'serve', '#EDF1F8') + '<g transform="translate(' + (X + 110) + ' 238) scale(.74)">' + k.net('') + '</g>', KP({ on: 4, now: ['4@rent'], wait: '@rent' })) + t.ghost(X, 370, 196, 100, { on: 0, off: '6@small' }) + t.ghost(X + 286, 374, 252, 92, { on: 0, off: '6@sixteen' }) + t.tag(0, 238, 'pay for each token', { on: 4, now: ['4@token'], wait: '@pay' }, { left: X + 220 });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="364" width="208" height="112" rx="14"/>' + [0, 1, 2, 3].map(function (i) { return k.page(X + 34 + i * 42, 420, 1.3); }).join(''), KP({ on: 6, now: ['6@pages'], wait: '@small' })) + t.note(X, 496, '10,000 pages', { on: 6, wait: '@ten' });
    s += t.go('M' + (X + 214) + ',420 H' + (X + 258), [X + 272, 420], { on: 6, wait: '@pages' }) + part('<rect class="hl" x="' + (X + 280) + '" y="367" width="264" height="106" rx="14"/><rect class="sheet" x="' + (X + 286) + '" y="374" width="252" height="92" rx="10"/><text x="' + (X + 412) + '" y="434" text-anchor="middle" style="font-size:38px;font-weight:700">about $0.16</text>', KP({ on: 6, now: ['6@sixteen'], wait: '@sixteen' }));
    s += t.note(X, 556, 'OpenAI text-embedding-3-small, list price of October 2026', { on: 7, wait: '@list' });
    return { s: s };
  };
})();
