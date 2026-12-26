/* Step 1, the opening in three parts: a customer at his car, the phone with a voice message that comes back as an error, and behind the scene the card of the model: a switch and three lines. The vendor turns the switch off, on a date that nobody read.
   At the title the same card is the card of your own model, and its three lines get their numbers. The numbers are those of steps 3, 7 and 11. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, WAVE = [8, 15, 10, 22, 13, 24, 9, 18, 26, 12, 20, 8];
  var voice = '<svg width="150" height="28" viewBox="0 0 150 28" style="vertical-align:-6px">' + WAVE.map(function (h, i) { return '<rect x="' + i * 12.4 + '" y="' + (14 - h / 2) + '" width="6" height="' + h + '" rx="3" fill="#fff"/>'; }).join('') + '</svg>';
  var OLD = [['How good is it?', 'Good', '#DCE5F2'], ['How fast is it?', 'Fast', '#DCE5F2'], ['How long does it stay?', 'Nobody read this', '#FFFFFF']], NEW = ['40 of 48 right', '0.09 seconds', 'No end date'];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128, R = y + 142, H = 107, STEP = 118, dash = function (v) { return T.dash(x, v, w, H, 13); };
    var lamp = function (id, on, a, b, c) { return T.g(id, T.svg(T.box(x, y, w, 128, 15, on ? '#C6D9F6' : c, 1.4) + T.box(x + w - 138, y + 32, 116, 64, 32, on ? T.BLUE : '#8A97AE', 1.4) + '<circle cx="' + (x + w - (on ? 54 : 106)) + '" cy="' + (y + 64) + '" r="25" fill="#fff" stroke="' + T.INK + '" stroke-width="1.3"/>') + T.t(x + 20, y + 28, a, 25, { b: 2 }) + T.t(x + 20, y + 66, b, 23, { c: c === '#F6D5CB' ? T.CLAY : T.MUT, b: c === '#F6D5CB' ? 2 : 0 })); };
    var line = function (id, i, svg, v, col) { var u = R + i * STEP; return T.g(id + i, T.svg(svg(u)) + T.t(x + 20, u + 18, OLD[i][0], 22, { c: T.MUT }) + T.t(x + 20, u + 51, v, 30, { b: 2, c: col })); }, full = function (c) { return function (u) { return T.box(x, u, w, H, 13, c, 1.3); }; };
    return T.top('h1', '', 'The model of the vendor') + T.top('h2', '', 'Our own model?') + T.top('h3', '1 hour', 'for the answer', T.CLAY) + T.top('h4', '', 'Answer with 3 numbers')
      + lamp('l1', 1, 'Vendor model', 'On', '') + lamp('l2', 0, 'Vendor model', 'Switched off', '#F6D5CB') + lamp('l3', 0, 'Our own model', 'Not decided', '#F3F6FB') + lamp('l4', 1, 'Our own model', 'With numbers', '')
      + OLD.map(function (q, i) { return line('a', i, i < 2 ? full(q[2]) : dash, q[1]) + line('q', i, dash, '?') + line('n', i, full('#CFE8DF'), NEW[i], '#23614A'); }).join('') + line('d', 2, full('#F6D5CB'), 'Until today', T.CLAY);
  };
  sc = k.scr({ id: 'v1', pair: 'cu6-car', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your app', sad: [2, '@error'], three: [2, '@comes'], off: [5, '@review'], panel: panel,
    chat: [{ me: [voice], on: [1, '@voice'] }, { from: 'AI model', it: ['“Please pay', 'my water bill.”'], think: [1, '@yesterday'], on: [1, '@text'] }, { me: [voice], on: [2, '@today'] }, { bad: 'Error', on: [2, '@only'] }] });
  sc.play('h1', {}, [[3, '@own', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[3, '@own', { o: 1 }, 260, -100], [4, '@hour', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[4, '@hour', { o: 1 }, 260, -100], [6, '@three', { o: 0 }, 180, 100]]); sc.play('h4', { o: 0 }, [[6, '@three', { o: 1 }, 260, -100]]);
  sc.play('l1', {}, [[2, '@off', { o: 0 }, 160]]); sc.play('l2', { o: 0 }, [[2, '@off', { o: 1 }, 160], [3, '@own', { o: 0 }, 160]]); sc.play('l3', { o: 0 }, [[3, '@own', { o: 1 }, 240, -120], [6, '@three', { o: 0 }, 160]]); sc.play('l4', { o: 0 }, [[6, '@three', { o: 1 }, 240, -120]]);
  for (var i = 0; i < 3; i++) {
    sc.play('a' + i, {}, [i < 2 ? [3, '@own', { o: 0 }, 160, -i * 90] : [2, '@date', { o: 0 }, 160, -500]]); if (i === 2) sc.play('d2', { o: 0 }, [[2, '@date', { o: 1 }, 260, -620], [3, '@own', { o: 0 }, 160, -180]]);
    sc.play('q' + i, { o: 0 }, [[3, '@own', { o: 1 }, 240, -120 - i * 90], [6, ['@good', '@fast', '@long'][i], { o: 0 }, 160, 100]]); sc.play('n' + i, { o: 0 }, [[6, ['@good', '@fast', '@long'][i], { o: 1 }, 260, -40]]);
  }
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Your own', 'model'], ['The review: from the choice', 'to the crash'], { on: 5, wait: '@review+800' }, '@choice', 104) + t.promise(92, 462, [['How good it is', '@good'], ['How fast it is', '@fast'], ['How long it stays', '@long']], 6) };
  };
})();
