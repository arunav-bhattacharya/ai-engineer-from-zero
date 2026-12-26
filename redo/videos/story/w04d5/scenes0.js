/* Step 1, the opening in three parts: Sam at night in the kitchen, the phone with an alarm that names a payment that does not exist, and behind the scene the prompt as a board with four hooks, and a rule on each hook. One rule falls down and is gone, its hook is empty. At the title three boards stand one behind the other, and version 3 with all its rules comes back to the front (the numbers of steps 11 to 14: 4 lost the rule, 3 has it).
   k.plate3 and k.live3 draw the versions of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, INK = '#1B2438';
  // a plate = one version of a prompt: a solid slab with its name and lines of text. k.plate3(id, 'v3', w, h, color, lines, d). lines: [[width 0 to 1, color], ...]
  k.plate3 = function (id, name, w, h, kind, lines, d, right) {
    var g = Math.min(26, (h - 62) / Math.max(1, lines.length)), dark = kind === 'blue' || kind === 'clay';
    return t.solid(id, '', w, h, kind, { d: d || 26, r: 16 }).replace(/<\/div>$/, '<div class="a" style="inset:0;border-radius:16px;box-shadow:inset 0 0 0 1.4px rgba(120,146,192,.5)"></div><div class="a t" style="' + (right ? 'right:16px' : 'left:18px') + ';top:12px;font-size:25px;font-weight:750;color:' + (dark ? '#fff' : INK) + '">' + name + '</div>' + lines.map(function (l, i) { return '<div class="a" style="left:18px;top:' + (54 + i * g) + 'px;width:' + Math.round((w - 36) * l[0]) + 'px;height:9px;border-radius:5px;background:' + (l[1] || (dark ? 'rgba(255,255,255,.55)' : '#C9D7EE')) + '"></div>'; }).join('') + '</div>');
  };
  // the small sign that stands on the live version
  k.live3 = function (id) { return t.solid(id, 'live', 74, 34, 'mint', { d: 14, r: 15, fs: 22 }); };
  // ---- the opening. The panel is a board with four hooks, and each hook holds one rule on a tag. One board has a title line (HEAD high) and four hooks; TAB = the visible part of a board that stands behind
  var RULES = ['Use only the ticket', 'No fact? Say “unknown”', 'Issue: 15 words', 'Reply as JSON'], HEAD = 44, PITCH = 99, RH = 60, TAB = 42, SH = 449, DROP;
  // the pager on the phone: one alarm with its three fields, as in step 2
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, no = function (id, v, q) { return T.g(id, T.svg(T.cross(x + 14, y + v + 14, 13)) + T.row(x + 38, y + v, 28, q, 22, { b: 1, c: T.CLAY })); };
    return T.g('none', T.row(x, y, 34, 'No new alarm', 22, { c: T.MUT })) + T.g('new', T.row(x, y, 34, 'New alarm', 25, { b: 2 }) + T.row(x + w - 80, y, 34, '02:14', 22, { c: T.MUT, w: 80, al: 'right' }))
      + T.note('is', x, y + 46, w, ['Issue:', 'unable to log in']) + T.line('am', x, y + 132, w, 'Amount', 'unknown') + T.sum('nr', x, y + 188, w, 'Payment number', 'app', { bad: 1 })
      + no('nf', 306, 'No such payment') + no('cw', 346, 'A customer waits') + no('nt', 386, 'No test stopped it');
  };
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 88, two = y + 2 * TAB, cx = x + w / 2, tw = 348, tx = cx - tw / 2, ty = function (v, i) { return v + HEAD + i * PITCH + 34; };
    var tag = function (v, i, c) { var q = ty(v, i); return T.svg(d.shape('M' + (tx + 14) + ' ' + q + 'H' + (tx + tw - 14) + 'L' + (tx + tw) + ' ' + (q + 14) + 'V' + (q + RH) + 'H' + tx + 'V' + (q + 14) + 'Z', c || '#fff', 1.5) + d.disc(cx, q + 10, 5.5, d.c.blue, 1.3)); }, name = function (v, i) { return T.row(tx, ty(v, i) + 16, RH - 18, RULES[i], 24, { w: tw, al: 'center', b: 1 }); };
    var hooks = function (v) { return T.svg([0, 1, 2, 3].map(function (i) { var q = ty(v, i); return T.box(cx - 9, q - 32, 18, 20, 3, '#fff', 1.4) + d.disc(cx, q - 26, 1.8, d.c.ink, 0) + d.line('M' + cx + ' ' + (q - 18) + 'V' + (q + 7) + 'a5 5 0 0 0 10 0v-5', d.c.ink, 3); }).join('')); };
    var sheet = function (id, v, s, fill) { return T.g(id, T.svg(T.box(x, v, w, SH, 5, fill || d.c.blue, 1.6) + d.disc(x + 14, v + 14, 3.6, '#fff', 1.2) + d.disc(x + w - 14, v + 14, 3.6, '#fff', 1.2) + d.disc(x + 14, v + SH - 14, 3.6, '#fff', 1.2) + d.disc(x + w - 14, v + SH - 14, 3.6, '#fff', 1.2))) + T.g(id + 'h', T.row(x + 30, v, 42, s, 23, { b: 1 })); };
    DROP = y + SH + 14 - ty(y, 1);
    return T.top('h1', '', 'Rules for the model') + T.top('h2', '', 'One rule is gone', T.CLAY) + T.top('h3', '', 'No old copy', T.CLAY) + T.top('h4', '', 'Each version stays') + T.top('h5', '', 'Back to version 3')
      + T.g('p1', sheet('p1s', y, 'Prompt 2')) + T.g('p3', sheet('p3s', y + TAB, 'Prompt 4', d.c.clay)) + T.g('p2', sheet('p2s', two, 'Prompt 3') + RULES.map(function (q, i) { return T.g('w' + i, tag(two, i, i === 1 ? d.c.green : 0) + name(two, i)); }).join('') + hooks(two))
      + T.g('f', sheet('fs', y, 'The prompt') + T.g('f3', T.row(x + 30, y, 42, 'Prompt 4', 23, { b: 1 })) + T.g('hole', T.svg(d.line('M' + (tx + 14) + ' ' + ty(y, 1) + 'H' + (tx + tw - 14) + 'l14 14v' + (RH - 14) + 'H' + tx + 'v' + (14 - RH) + 'Z', d.c.red, 2, '9 7'))) + [0, 2, 3].map(function (i) { return T.g('r' + i, tag(y, i) + name(y, i)); }).join('')
        + T.g('r1', tag(y, 1) + T.g('r1c', tag(y, 1, d.c.clay)) + name(y, 1), cx, ty(y, 1) + RH / 2) + hooks(y));
  };
  sc = k.scr({ id: 'p5', open: 1, pair: 'sam-kitchen', clean: 1, tag: 'Sam, developer', app: 'Pager', field: false, small: .8, gap: 44, sad: [1, '@number'], three: [3, '@model'], off: [6, '@prompt'], cue: { want: ['The word unknown', [4, '@unknown']], got: ['A made-up number', [5, '@made']] }, ray: [1, '@alarm'], body: body, panel: panel });
  sc.play('none', {}, [[1, '@alarm', { o: 0 }, 160, 160]]); sc.play('new', { in: 1 }, [[1, '@alarm']]); sc.play('is', { in: 1 }, [[1, '@app']]); sc.play('am', { in: 1 }, [[1, '@wakes']]); sc.play('nr', { in: 1 }, [[1, '@number', {}, 320, 100]]);
  sc.play('nf', { in: 1 }, [[2, '@payment', {}, 320, 100]]); sc.play('cw', { in: 1 }, [[2, '@customer', {}, 320, 100]]); sc.play('nt', { in: 1 }, [[5, '@no', {}, 320, 100]]);
  [['h1', 0, 0, 4, '@took'], ['h2', 4, '@took', 5, '@old'], ['h3', 5, '@old', 6, '@prompt'], ['h4', 6, '@prevent', 7, '@back'], ['h5', 7, '@back']].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1], q[2], { o: 1 }, 260, -100]] : []).concat(q[3] ? [[q[3], q[4], { o: 0 }, 160, 100]] : [])); });
  [0, 2, 3].forEach(function (i) { sc.play('r' + i, {}, [[3, '@rules', { y: 5 }, 220, 100 - i * 180], [3, '@rules', { y: 0 }, 260]]); });
  sc.play('r1', {}, [[3, '@rules', { y: 5 }, 220, -80], [3, '@rules', { y: 0 }, 260], [4, '@took', { y: -8 }, 260, 200], [4, '@took', { y: DROP }, 620], [5, '@old', { y: DROP + 20, o: 0 }, 320]]); sc.fade('r1c', 0, [[4, '@took', 1]]); sc.play('hole', { o: 0 }, [[4, '@took', { o: 1 }, 260, -100]]);
  // the title: the sheet goes down, two older versions come out behind it; then version 3 and version 4 change their places
  sc.play('f', {}, [[6, '@change', { y: 2 * TAB }, 600], [7, '@back', { x: 40, o: 0 }, 300, 500]]); sc.fade('fsh', 1, [[6, '@change', 0, 140, 100]]); sc.play('f3', { o: 0 }, [[6, '@change', { o: 1 }, 240]]);
  sc.play('p1', { y: 2 * TAB, o: 0 }, [[6, '@change', { o: 1 }, 40, -400], [6, '@change', { y: 0 }, 560]]); sc.play('p2', { y: 0, o: 0 }, [[6, '@change', { o: 1 }, 40, -400], [6, '@change', { y: -TAB }, 420], [7, '@back', { y: 0 }, 500, 400]]); sc.play('p3', { y: TAB, o: 0 }, [[7, '@back', { o: 1 }, 40, 300], [7, '@back', { y: 0 }, 460]]);
  RULES.forEach(function (q, i) { sc.play('w' + i, { o: 0 }, [[7, '@back', { o: 1 }, 200, 500]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html.replace('>9:41<', '>02:14<') + t.name(84, 86, ['Prompt', 'versions'], ['Each change is a new copy,', 'and the old one stays'], { on: 6, wait: '@prompt+300' }, '@each', 104) + t.promise(92, 452, [['Keep prompts as code', '@keep'], ['Test each change', '@test'], ['Go back', '@back']], 7) };
  };
})();
