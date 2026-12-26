/* Step 1, the opening in three parts: Sam in the office at night, the window with an alarm that names a payment that does not exist, and behind the scene the prompt with four rules. One rule falls out and is gone. At the title there are three versions, and version 2 with all its rules comes back to the front.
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
  // ---- the opening. One sheet has a title line (HEAD high) and four rules; TAB = the visible part of a sheet that lies behind
  var RULES = ['Use only the ticket', 'No fact? Say “unknown”', 'Issue: 15 words', 'Reply as JSON'], HEAD = 54, PITCH = 88, RH = 76, TAB = 44, SH = HEAD + 4 * PITCH + 4, OLD = [['Page loads slowly', 'Repaired'], ['Disk is almost full', 'Repaired']];
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y;
    return T.t(x, y, 'Alarms of the app', 23, { b: 1 }) + OLD.map(function (q, i) { var v = y + 44 + i * 94; return T.svg(T.box(x, v, w, 82, 13, '#E8EFFA', 1.2) + T.tick(x + 27, v + 58, 9)) + T.t(x + 16, v + 10, q[0], 23) + T.row(x + 44, v + 44, 28, q[1], 20.5, { c: '#2F7D55', b: 1 }); }).join('')
      + T.g('new', T.svg(T.box(x, y + 232, w, 116, 13, '#F6D5CB', 1.2)) + T.t(x + 16, y + 244, 'New alarm', 20.5, { c: T.MUT }) + T.t(x + 16, y + 274, 'Check the', 24, { b: 1 }) + T.t(x + 16, y + 306, 'payment app', 24, { b: 2, c: T.CLAY }))
      + T.g('nf', T.svg(T.cross(x + 14, y + 384, 13)) + T.row(x + 38, y + 370, 28, 'No such payment', 22, { b: 1, c: T.CLAY })) + T.g('cw', T.svg(T.cross(x + 14, y + 426, 13)) + T.row(x + 38, y + 412, 28, 'A customer waits', 22, { b: 1, c: T.CLAY })) + T.g('nt', T.svg(T.cross(x + 14, y + 468, 13)) + T.row(x + 38, y + 454, 28, 'No test stopped it', 22, { b: 1, c: T.CLAY }));
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 122, two = y + 2 * TAB;
    var sheet = function (id, v, name, fill) { return T.bar(id, x, v, w, SH, '', { fill: fill || '#FFFFFF', r: 14 }) + T.g(id + 'h', T.row(x + 18, v, HEAD, name, 24, { b: 1 })); }, rule = function (id, v, i, c) { return T.bar(id, x + 12, v + HEAD + i * PITCH, w - 24, RH, RULES[i], { fill: c || '#C6D9F6', z: 22 }); };
    return T.top('h1', '', 'Rules for the model') + T.top('h2', '', 'One rule is gone', T.CLAY) + T.top('h3', '', 'No old copy', T.CLAY) + T.top('h4', '', 'Each version stays') + T.top('h5', '', 'Back to version 2')
      + T.g('p1', sheet('p1s', y, 'Prompt 1')) + T.g('p3', sheet('p3s', y + TAB, 'Prompt 3', '#F6D5CB')) + T.g('p2', sheet('p2s', two, 'Prompt 2') + RULES.map(function (q, i) { return rule('w' + i, two, i); }).join(''))
      + T.g('f', sheet('fs', y, 'The prompt') + T.g('f3', T.row(x + 18, y, HEAD, 'Prompt 3', 24, { b: 1 })) + T.g('hole', T.svg('<rect x="' + (x + 12) + '" y="' + (y + HEAD + PITCH) + '" width="' + (w - 24) + '" height="' + RH + '" rx="11" fill="none" stroke="' + T.CLAY + '" stroke-width="2" stroke-dasharray="9 7"/>')) + [0, 2, 3].map(function (i) { return rule('r' + i, y, i); }).join(''))
      + T.g('r1', T.bar('r1a', x + 12, y + HEAD + PITCH, w - 24, RH, '', { fill: '#C6D9F6' }) + T.bar('r1c', x + 12, y + HEAD + PITCH, w - 24, RH, '', { fill: '#F6D5CB' }) + T.row(x + 30, y + HEAD + PITCH, RH, RULES[1], 22), x + w / 2, y + HEAD + PITCH + RH / 2);
  };
  sc = k.scr({ id: 'p5', pair: 'sam-office', clean: 1, tag: 'Sam, developer', title: 'Pager', sad: [2, '@looks'], three: [0], off: [6, '@prompt'], ray: [1, '@alarm'], body: body, panel: panel });
  sc.play('new', { in: 1 }, [[1, '@alarm', {}, 320, 100]]); sc.play('nf', { in: 1 }, [[2, '@payment', {}, 320, 100]]); sc.play('cw', { in: 1 }, [[2, '@customer', {}, 320, 100]]); sc.play('nt', { in: 1 }, [[5, '@no', {}, 320, 100]]);
  [['h1', 0, 0, 4, '@took'], ['h2', 4, '@took', 5, '@old'], ['h3', 5, '@old', 6, '@change'], ['h4', 6, '@change', 7, '@back'], ['h5', 7, '@back']].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1], q[2], { o: 1 }, 260, -100]] : []).concat(q[3] ? [[q[3], q[4], { o: 0 }, 160, 100]] : [])); });
  [0, 2, 3].forEach(function (i) { sc.play('r' + i, {}, [[3, '@rules', { x: 8 }, 220, 100 - i * 180], [3, '@rules', { x: 0 }, 260]]); });
  sc.play('r1', {}, [[3, '@rules', { x: 8 }, 220, -80], [3, '@rules', { x: 0 }, 260], [4, '@took', { x: 14 }, 260, 200], [4, '@took', { x: 0, y: 3 * PITCH + 12 }, 620], [5, '@old', { y: 3 * PITCH + 40, o: 0 }, 320]]); sc.fade('r1c', 0, [[4, '@took', 1]]); sc.play('hole', { o: 0 }, [[4, '@took', { o: 1 }, 260, -100]]);
  // the title: the sheet goes down, two older versions come out behind it; then version 2 and version 3 change their places
  sc.play('f', {}, [[6, '@change', { y: 2 * TAB }, 600], [7, '@back', { x: 40, o: 0 }, 300, 500]]); sc.fade('fsh', 1, [[6, '@change', 0, 140, 100]]); sc.play('f3', { o: 0 }, [[6, '@change', { o: 1 }, 240]]);
  sc.play('p1', { y: 2 * TAB, o: 0 }, [[6, '@change', { o: 1 }, 40, -400], [6, '@change', { y: 0 }, 560]]); sc.play('p2', { y: 0, o: 0 }, [[6, '@change', { o: 1 }, 40, -400], [6, '@change', { y: -TAB }, 420], [7, '@back', { y: 0 }, 500, 400]]); sc.play('p3', { y: TAB, o: 0 }, [[7, '@back', { o: 1 }, 40, 300], [7, '@back', { y: 0 }, 460]]);
  RULES.forEach(function (q, i) { sc.play('w' + i, { o: 0 }, [[7, '@back', { o: 1 }, 200, 500]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Prompt', 'versions'], ['Each change is a new copy,', 'and the old one stays'], { on: 6, wait: '@prompt+300' }, '@each', 104) + t.promise(92, 452, [['Keep prompts as code', '@keep'], ['Test each change', '@test'], ['Go back', '@back']], 7) };
  };
})();
