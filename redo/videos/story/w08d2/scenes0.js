/* Step 1, the opening in three parts: a customer at a canteen table, the phone with the question and "I cannot find that", and behind the scene the tool as the front of a machine: a label plate, a button, two dials with no meaning, and a small display. The plate says almost nothing, the display shows only error 400, but the bill lies in the drawer of the database below it.
   At the title the same machine gets a clear name, a clear text and one dial, and the bill comes out. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // label, the bad value, the good value
  var ROWS = [['Name', 'get_data', 'find_unpaid_bills'], ['Text', 'Gets data.', 'Finds the unpaid bills<br>of a company'], ['Fields', 'id ?&nbsp; &nbsp;type ?', 'company: City Power'], ['Sends back', 'error 400', 'City Power: $20.25']];
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 90, w = B.w, px = x + 24, pw = w - 48, R = [[px, y + 24, pw, 56], [px, y + 80, pw, 78], [x + 132, y + 178, w - 156, 88], [px, y + 286, pw, 84]], dy = y + 396, bx = x + 74, by = y + 222;
    var layer = function (id, i, f) { var q = R[i]; return T.g(id + i, T.svg(T.box(q[0], q[1], q[2], q[3], i === 3 ? 6 : 0, f, 1.4))); }, screw = function (X, Y) { return d.disc(X, Y, 6, d.c.pale, 1.2) + d.line('M' + (X - 3.5) + ' ' + Y + 'h7', 0, 1.2); };
    var knob = function (X, Y, c) { return d.dial(X, Y, 33, 24, 6) + d.disc(X, Y, 20, c, 1.6) + d.line('M' + X + ' ' + (Y - 5) + 'v-13', '#fff', 3); }, val = function (i, q, o) { var v = R[i]; return i === 2 ? '' : T.t(v[0] + 92, v[1] + (i === 0 ? 11 : i === 1 && q.indexOf('<br>') > 0 ? 10 : i === 1 ? 24 : 25), q, i === 1 ? 23 : i === 3 ? 27 : 26, Object.assign({ b: i === 1 ? 1 : 2, lh: i === 1 ? 1.24 : 1.22 }, o)); };
    var fx = R[2][0], fy = R[2][1] + 44, dials = { o: T.svg(knob(fx + 42, fy, d.c.grey) + knob(fx + 176, fy, d.c.grey)) + T.row(fx + 86, fy - 22, 44, 'id ?', 23, { b: 1 }) + T.row(fx + 220, fy - 22, 44, 'type ?', 23, { b: 1 }), n: T.svg(knob(fx + 42, fy, T.BLUE)) + T.t(fx + 90, fy - 31, 'company', 21, { c: T.MUT }) + T.t(fx + 90, fy - 3, 'City Power', 25, { b: 2 }) };
    return T.top('h1', '', 'The tool') + T.top('h2', '', 'The tool says nothing') + T.top('h3', '', 'A clear tool')
      + T.svg(T.box(x, y, w, 396, 12, d.c.blue, 1.8) + [[13, 13], [w - 13, 13], [13, 383], [w - 13, 383]].map(function (q) { return screw(x + q[0], y + q[1]); }).join('') + T.box(px - 1, y + 23, pw + 2, 136, 4, '#fff', 1.6) + d.disc(bx, by, 44, '#fff', 1.6))
      + T.g('btn', T.svg(d.disc(bx, by, 33, T.BLUE, 1.6) + d.disc(bx, by, 25, 'none', 1.3, '#9DB8E6')), bx, by)
      + ROWS.map(function (q, i) { return (i === 2 ? '' : layer('r', i, '#fff')) + layer('b', i, '#F6D5CB') + layer('g', i, i === 3 ? '#CFE8DF' : '#fff') + (i === 3 ? T.t(R[3][0] + 16, R[3][1] + 10, 'Sends', 21, { c: T.MUT }) + T.t(R[3][0] + 16, R[3][1] + 37, 'back', 21, { c: T.MUT }) : i === 2 ? '' : T.t(R[i][0] + 16, R[i][1] + (i ? 26 : 16), q[0], 21, { c: T.MUT })) + T.g('o' + i, i === 2 ? dials.o : val(i, q[1], { c: i === 3 ? T.CLAY : '' })) + T.g('n' + i, i === 2 ? dials.n : val(i, q[2])); }).join('')
      // the database below the machine: one drawer, the bill lies in it
      + T.svg(T.box(x, dy, w, 146, 8, d.c.mid, 1.8) + T.box(x + 14, dy + 14, w - 28, 118, 5, '#fff', 1.4) + T.box(x + w - 168, dy + 31, 128, 14, 7, d.c.mid, 1.6)) + T.t(x + 32, dy + 24, 'Your database', 21, { c: T.MUT })
      + T.g('db', T.svg(T.box(x + 32, dy + 64, w - 64, 54, 3, '#CFE8DF', 1.3)) + T.row(x + 48, dy + 64, 54, 'City Power', 24, { b: 1 }) + T.row(x + w - 212, dy + 64, 54, '$20.25', 27, { w: 164, al: 'right', b: 2 }));
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu9-break', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [3, '@sorry'], three: [2, '@tool'], off: [5, '@video'], cue: { want: ['The City Power bill', [3, '@bill']], got: ['I cannot find that', [3, '@sorry']] }, panel: panel,
    chat: [{ me: ['How much do I', 'owe City Power?'], on: [1, '@how'] }, { from: 'Assistant', it: ['One moment,', 'I look it up.'], think: [1, '@power'], on: [2, '@calls'] }, { from: 'Assistant', it: ['Sorry, I cannot', 'find that.'], think: [2, '@only'], on: [3, '@sorry'] }] });
  sc.play('h1', {}, [[4, '@name', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[4, '@name', { o: 1 }, 300, -200], [5, '@model', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[5, '@model', { o: 1 }, 300, -200]]);
  sc.play('db', { in: 1 }, [[3, '@bill', {}, 320]]); sc.play('btn', {}, [[6, '@repair', { s: .88 }, 140, 260], [6, '@repair', { s: 1 }, 160, 80]]);
  ROWS.forEach(function (q, i) {
    var at = i === 3 ? [6, '@repair', 0] : [5, '@understands', -i * 420], bad = [[4, '@name'], [4, '@text'], [4, '@nothing']][i];
    if (i === 3) sc.fade('b3', 0, [[2, '@error', 1]]); else sc.fade('b' + i, 0, [[bad[0], bad[1], 1]]);
    sc.fade('g' + i, 0, [[at[0], at[1], 1, 320, at[2]]]);
    sc.play('o' + i, i === 3 ? { o: 0 } : {}, (i === 3 ? [[2, '@error', { o: 1 }, 260]] : []).concat([[at[0], at[1], { o: 0 }, 180, at[2]]])); sc.play('n' + i, { o: 0, y: 8 }, [[at[0], at[1], { o: 1, y: 0 }, 300, at[2] - 200]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['Good tools'], ['A model understands them', 'at first sight'], { on: 5, wait: '@writing' }, '@understands', 104) + t.promise(92, 400, [['Repair a bad tool', '@repair'], ['Test it', '@test'], ['Learn what it sends back', '@send']], 6) };
  };
})();
