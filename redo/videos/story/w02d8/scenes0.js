/* Step 1, the opening in three parts: Victor in a cafe, the window with his coding assistant, and behind the scene a box: the AI model. Old pages lie in it, then a lid closes it. The page with the new name comes later, falls on the lid and stays outside. So the assistant writes the old name again. */
(function () {
  var k = KIT, S = k.S, t = k.studio, OLD = ['Books', 'Web pages', 'Old code', 'Old docs'], P = 78, sc;
  var panel = function (B, T) {
    var x = B.x + 18, w = B.w - 36, top = B.y + 246, bot = B.y + 612, bx = x + 16, bw = w - 32;
    return T.top('h1', '', 'The AI model') + T.top('h2', '', 'Closed: no new page', T.CLAY) + T.top('h3', '', 'Show it the page', '#2F7D55')
      + T.svg('<path d="M' + (x + 3) + ' ' + top + 'V' + (bot - 14) + 'a14 14 0 0 0 14 14H' + (x + w - 17) + 'a14 14 0 0 0 14-14V' + top + '" fill="#E4ECF9" stroke="' + T.INK + '" stroke-width="6" stroke-linecap="round"/>')
      + OLD.map(function (q, i) { return T.bar('o' + i, bx, bot - 18 - (i + 1) * P + 12, bw, P - 12, q, { fill: '#FFFFFF', z: 24, b: 1, right: 'trapz', rz: 23, rc: T.MUT }); }).join('')
      + T.g('lid', T.svg(T.box(x - 6, top - 26, w + 12, 28, 9, T.BLUE, 1.5)))
      + T.bar('new', bx, top - 26 - P + 11, bw, P - 12, 'New docs', { fill: '#CFE8DF', z: 24, b: 1, right: 'trapezoid', rz: 23, rc: '#1F5F40' });
  };
  sc = k.scr({ id: 'h1', pair: 'victor-cafe', clean: 1, title: 'Editor', tag: 'Victor, developer', sad: [2, '@stops'], three: [0], off: [6, '@how'], ray: [1, '@coding'], x: 500, wide: 338, panelWidth: 350, shift: { x: -96 }, fade: 540, end: { x: -60, y: 0, s: 1 }, panel: panel,
    chat: [{ me: ['One line for the', 'energy, please.'], on: [0, ''] }, { from: 'Coding assistant', it: ['np.trapz(load)'], think: [1, '@coding'], on: [1, '@line'] }, { bad: 'Error: it is removed', on: [2, '@new'] }, { me: ['Please try again.'], on: [3, '@assistant'] }, { from: 'Coding assistant', it: ['np.trapz(load)'], think: [4, '@so'], on: [5, '@writes'] }, { bad: 'The old name again', on: [5, '@again'] }] });
  var OFF = { o: 0 }, ON = { o: 1 };
  sc.play('o0', {}, []); sc.play('o1', {}, []);
  sc.play('o2', { y: -330, o: 0 }, [[3, '@learned', ON, 200, 300], [3, '@learned', { y: 0 }, 620, 100]]); sc.play('o3', { y: -290, o: 0 }, [[3, '@old', ON, 200, 100], [3, '@old', { y: 0 }, 560, -100]]);
  sc.play('lid', { y: -90, o: 0 }, [[3, '@one', ON, 240], [3, '@read', { y: 0 }, 520, 0]]);
  sc.play('new', { y: -90, o: 0 }, [[4, '@page', { y: -40, o: 1 }, 360], [4, '@never', { y: 0 }, 260, 100], [4, '@never', { y: -16 }, 160], [4, '@never', { y: 0 }, 160], [7, '@add', { y: -10 }, 220], [7, '@add', { y: 0 }, 260]]);
  sc.play('h1', {}, [[4, '@never', OFF, 160, 160]]); sc.play('h2', OFF, [[4, '@never', ON], [7, '@add', OFF, 160, 160]]); sc.play('h3', OFF, [[7, '@add', ON]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['How models', 'are trained'], ['A model learns from text,', 'long before you ask it'], { on: 6, wait: '@how+300' }, '@learns', 104) + t.promise(92, 462, [['What a model learns', '@learns'], ['Why it likes old names', '@likes'], ['How to add new pages', '@add']], 7) };
  };
})();
