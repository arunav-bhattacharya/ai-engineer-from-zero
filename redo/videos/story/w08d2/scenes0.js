/* Step 1, the opening in three parts: a customer at a canteen table, the phone with the question and "I cannot find that", and behind the scene the tool. Its name and its text say nothing, and it sends back only error 400, but the bill is in the database below it.
   At the title the same rows get a clear name, a clear text and one field, and the bill comes out. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, H = 90, Y = 166;
  // label, the bad value, the good value
  var ROWS = [['Name', 'get_data', 'find_unpaid_bills'], ['Text', 'Gets data.', 'Finds the unpaid bills of a company'], ['Fields', 'id ?&nbsp; &nbsp;type ?', 'company: City Power'], ['Sends back', 'error 400', 'City Power: $20.25']];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40;
    return T.top('h1', '', 'The tool') + T.top('h2', '', 'The tool says nothing') + T.top('h3', '', 'A clear tool')
      + ROWS.map(function (q, i) { var y = Y + i * H, h = H - 10, layer = function (id, f) { return T.bar(id + i, x, y, w, h, '', { fill: f }); };
        return layer('r', '#F3F6FB') + layer('b', '#F6D5CB') + layer('g', i === 3 ? '#CFE8DF' : '#DCE7F8') + T.t(x + 18, y + 8, q[0], 20.5, { c: T.MUT }) + T.g('o' + i, T.t(x + 18, y + 37, q[1], 24, { b: 1, c: i === 3 ? T.CLAY : '' })) + T.g('n' + i, T.t(x + 18, y + 37, q[2], i === 1 ? 23 : 24, { b: 1 })); }).join('')
      + T.t(x + 18, 536, 'Your database', 21, { c: T.MUT }) + T.bar('d', x, 568, w, 78, '', { fill: '#F3F6FB' }) + T.bar('dg', x, 568, w, 78, '', { fill: '#CFE8DF' }) + T.row(x + 18, 568, 78, 'City Power', 24) + T.row(x + w - 178, 568, 78, '$20.25', 26, { w: 160, al: 'right', b: 2 });
  };
  sc = k.scr({ id: 'c1', pair: 'cu9-break', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [3, '@sorry'], three: [3, '@bill'], off: [5, '@video'], panel: panel,
    chat: [{ me: ['How much do I', 'owe City Power?'], on: [1, '@how'] }, { from: 'Assistant', it: ['One moment,', 'I look it up.'], think: [1, '@power'], on: [2, '@calls'] }, { from: 'Assistant', it: ['Sorry, I cannot', 'find that.'], think: [2, '@only'], on: [3, '@sorry'] }] });
  sc.play('h1', {}, [[4, '@name', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@name', { o: 1 }, 300, -200], [5, '@model', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@model', { o: 1 }, 300, -200]]);
  sc.fade('dg', 0, [[3, '@database', 1]]);
  ROWS.forEach(function (q, i) {
    var at = i === 3 ? [6, '@repair', 0] : [5, '@understands', -i * 420], bad = [[4, '@name'], [4, '@text'], [4, '@nothing']][i];
    if (i === 3) sc.fade('b3', 1, []); else sc.fade('b' + i, 0, [[bad[0], bad[1], 1]]);
    sc.fade('g' + i, 0, [[at[0], at[1], 1, 320, at[2]]]);
    sc.play('o' + i, {}, [[at[0], at[1], { o: 0 }, 180, at[2]]]); sc.play('n' + i, { o: 0, y: 8 }, [[at[0], at[1], { o: 1, y: 0 }, 300, at[2] - 200]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Good tools'], ['A model understands them', 'at first sight'], { on: 5, wait: '@writing' }, '@understands', 104) + t.promise(92, 400, [['Repair a bad tool', '@repair'], ['Test it', '@test'], ['Learn what it sends back', '@send']], 6) };
  };
})();
