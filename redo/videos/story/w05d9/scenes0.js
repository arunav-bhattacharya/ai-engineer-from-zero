/* Step 1, the opening in three parts: Grace in her office, the terminal with psql, and behind the scene the disk, a ring of twelve parts that turns below a small head. Five parts are other data (grey), five are the help texts (blue), two are free. Three blue ones get deleted: they get a cross and stay.
   A correction gives one more cross and one new part. Then the disk is full, and a new text finds no place. At the title the parts with a cross are free again. The sizes stand only in the terminal: 84 and 92 MB are the size of one table, not of the disk. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, CX = 1053, CY = 330, R1 = 62, R2 = 136, DEL = [5, 6, 7], OLD = 8, J = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], RAD = Math.PI / 180, DEAD = DEL.concat([OLD]);
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, D = T.dark;
    return T.cmd('c0', x, y, '$ psql support') + T.cmd('c1', x, y + 34, 'help_texts: 84 MB', { c: D.dim })
      + T.cmd('c2', x, y + 82, 'DELETE FROM help_texts …') + T.cmd('c3', x, y + 116, 'DELETE 3000', { c: D.ok }) + T.card2('c4', x, y + 158, w, 'Size after the delete', '84 MB, as before', 'bad')
      + T.cmd('c5', x, y + 256, 'UPDATE help_texts …') + T.cmd('c6', x, y + 290, 'UPDATE 1000', { c: D.ok }) + T.card2('c7', x, y + 332, w, 'Size after the changes', '92 MB', 'bad')
      + T.cmd('c8', x, y + 430, 'INSERT INTO help_texts …') + T.cmd('c9', x, y + 464, 'ERROR: could not extend<br>file: No space left', { c: D.bad, b: 1 });
  };
  var panel = function (B, T) {
    var x = B.x + 24, w = B.w - 48, f = function (r, a) { return (CX + r * Math.sin(a * RAD)).toFixed(1) + ' ' + (CY - r * Math.cos(a * RAD)).toFixed(1); };
    var part = function (i, c, dash) { var a = i * 30 - 13.2, b = i * 30 + 13.2; return '<path d="M' + f(R1, a) + 'L' + f(R2, a) + 'A' + R2 + ' ' + R2 + ' 0 0 1 ' + f(R2, b) + 'L' + f(R1, b) + 'A' + R1 + ' ' + R1 + ' 0 0 0 ' + f(R1, a) + 'Z" fill="' + c + '" stroke="' + (dash ? '#8FA3C8' : T.INK) + '" stroke-width="' + (dash ? 1.8 : 1.3) + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + ' stroke-linejoin="round"/>'; };
    var x9 = function (i) { var c = f(101, i * 30).split(' '); return '<path transform="translate(' + c + ') rotate(' + i * 30 + ')" d="M-12 -12L12 12M12 -12L-12 12" stroke="#A03E28" stroke-width="5.5" stroke-linecap="round"/>'; };
    var leg = function (id, v, ic, s) { return T.g(id, T.svg(ic(x + 17, v + 21)) + T.row(x + 46, v, 42, s, 23)); }, sq = function (c, d) { return function (X, Y) { return '<rect x="' + (X - 15) + '" y="' + (Y - 15) + '" width="30" height="30" rx="7" fill="' + c + '" stroke="' + (d ? '#8FA3C8' : T.INK) + '" stroke-width="1.5"' + (d ? ' stroke-dasharray="5 4"' : '') + '/>'; }; };
    return T.top('h0', '', 'The disk') + T.top('hn', '', 'No new space', T.CLAY) + T.top('h1', '', 'It needs more space', T.CLAY) + T.top('h2', '', 'The disk is full', T.CLAY) + T.top('h3', '', 'Space is free again')
      + T.svg('<circle cx="' + CX + '" cy="' + CY + '" r="' + (R2 + 12) + '" fill="#DCE5F2" stroke="' + T.INK + '" stroke-width="1.5"/>')
      + T.g('d', T.svg(J.map(function (i) { return part(i, '#fff', 1); }).join('')) + J.map(function (i) { return T.g('p' + i, T.svg(part(i, i < 5 ? '#D3D9E4' : '#A9C4EE'))); }).join('') + T.g('f', T.svg(part(11, '#F6D5CB'))) + DEAD.map(function (i) { return T.g('x' + i, T.svg(part(i, '#EEF1F6') + x9(i))); }).join(''), CX, CY)
      + T.svg('<circle cx="' + CX + '" cy="' + CY + '" r="' + (R1 - 10) + '" fill="#fff" stroke="' + T.INK + '" stroke-width="1.5"/>') + T.row(CX - 50, CY - 20, 40, 'Disk', 26, { b: 1, w: 100, al: 'center' })
      + T.g('hd', T.svg(T.box(CX - 13, 162, 26, 52, 8, T.BLUE, 1.5)))
      + leg('l0', 486, sq('#A9C4EE'), 'Help texts') + leg('l4', 528, sq('#D3D9E4'), 'Other data') + leg('l2', 570, sq('#fff', 1), 'Free') + leg('l1', 612, function (X, Y) { return sq('#EEF1F6')(X, Y) + '<path d="M' + (X - 8) + ' ' + (Y - 8) + 'l16 16m0 -16l-16 16" stroke="#A03E28" stroke-width="4" stroke-linecap="round"/>'; }, 'Deleted, but still there')
      + T.g('nw', T.svg(T.box(x, 571, w, 40, 10, '#F6D5CB', 1.2) + T.cross(x + 17, 591, 12)) + T.row(x + 46, 570, 42, 'No free part', 23, { b: 1, c: T.CLAY })) + T.g('cl', T.svg(T.box(x, 613, w, 40, 10, '#CFE8DF', 1.2) + T.tick(x + 17, 633, 12)) + T.row(x + 46, 612, 42, 'The cleanup ran', 23, { b: 1 }));
  };
  sc = k.scr({ id: 'd1', pair: 'grace-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Grace, developer', sad: [4, '@full'], three: [0], off: [5, '@vector'], ray: [1, '@disk'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 560, body: body, panel: panel });
  [['c2', 1, '@deletes'], ['c3', 2, '@done'], ['c4', 2, '@space'], ['c5', 3, '@corrects'], ['c6', 3, '@texts'], ['c7', 3, '@more'], ['c8', 4, '@app'], ['c9', 4, '@save']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  // the disk turns, so that the next part stands below the head; the head goes down to it
  var at = [[1, '@deletes', 5, 500], [1, '@deletes', 6, -350], [1, '@deletes', 7, -1200], [3, '@corrects', 8, 300], [3, '@needs', 10, 300], [4, '@full', 11, 300]], D = [], HD = [];
  at.forEach(function (q) { D.push([q[0], q[1], { rz: -30 * q[2] }, 460, q[3]]); HD.push([q[0], q[1], { y: 14 }, 150, q[3] - 480], [q[0], q[1], { y: 0 }, 170, q[3] - 640]); });
  sc.play('d', { rz: -120 }, D); sc.play('hd', {}, HD);
  [10, 11].forEach(function (i, n) { sc.fade('p' + i, 0, [[at[4 + n][0], at[4 + n][1], 1, 240, -240]]); });
  DEL.forEach(function (i, n) { sc.fade('p' + i, 1, [[7, '@space', 0, 40]]); sc.fade('x' + i, 0, [[1, '@deletes', 1, 200, at[n][3] - 560], [7, '@space', 0, 320, -n * 160]]); }); sc.fade('p' + OLD, 1, [[7, '@space', 0, 40]]); sc.fade('x' + OLD, 0, [[3, '@corrects', 1, 200, -260], [7, '@space', 0, 320, -480]]);
  sc.play('l1', { in: 1 }, [[2, '@but', {}, 320, 200], [6, '@mark', { x: 8 }, 180], [6, '@mark', { x: 0 }, 200], [7, '@space', { o: 0 }, 160, 200]]); sc.play('cl', { in: 1 }, [[7, '@space', {}, 320]]); sc.play('l2', {}, [[4, '@full', { o: 0 }, 160, 200], [7, '@space', { o: 1 }, 260]]); sc.fade('f', 0, [[4, '@full', 1, 240, -240], [7, '@space', 0, 320, -480]]); sc.play('nw', { in: 1 }, [[4, '@full', {}, 320], [7, '@space', { o: 0 }, 160, 200]]);
  sc.play('h0', {}, [[2, '@but', { o: 0 }, 160, 200]]); sc.play('hn', { o: 0 }, [[2, '@but', { o: 1 }, 250], [3, '@more', { o: 0 }, 160, 200]]); sc.play('h1', { o: 0 }, [[3, '@more', { o: 1 }, 250], [4, '@full', { o: 0 }, 160, 0]]); sc.play('h2', { o: 0 }, [[4, '@full', { o: 1 }, 250, -200], [7, '@space', { o: 0 }, 160, 200]]); sc.play('h3', { o: 0 }, [[7, '@space', { o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 80, ['Inside', 'a vector', 'database'], ['A store that finds a text', 'by its meaning'], { on: 5, wait: '@vector+300' }, '@store', 92) + t.promise(92, 504, [['Why a delete frees nothing', '@why'], ['How to get the space back', '@space'], ['Which database fits', '@choose']], 7) };
  };
})();
