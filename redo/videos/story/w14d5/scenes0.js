/* Step 1, the opening: Zoe at home, and beside her the full window of her coding round: the interviewer, the spoken words, and the shared editor with five lines. No panel "Behind the scene": both people see all of it. Two lines have the mark "AI". All tests get green.
   The interviewer points to line 3, and Zoe cannot explain it: the AI wrote it. At the title the same code stands beside the name, each line with its reason. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, WX = 474, WW = 754, EX = WX + 20, EW = WW - 40, EY = 214, RY = EY + 44, ST = 59, CL = ['60:00', '52:00', '40:00', '20:00'],
    CODE = [['read_question()', 'what the user wants'], ['call_tool()', 'the real payments'], ['if calls >= 3:', 'stops an endless loop'], ['&nbsp;&nbsp;stop_run()', 'then a person helps'], ['return answer', 'only with real facts']];
  var col = function (T, q) { return q.replace(/^(if|return)/, '<span style="color:' + T.kw.key + '">$1</span>').replace('>=', '&gt;=').replace(' 3', ' <span style="color:' + T.kw.num + '">3</span>').replace(/(read_question|call_tool|stop_run)/, '<span style="color:' + T.kw.fn + '">$1</span>'); };
  var free = function (b, T) {
    var say = function (id, who, l) { return T.says(id, EX + 308, 94, EW - 308, who, l, { me: who === 'Zoe', h: 108, z: 23, dark: 1 }); }, half = (EW - 14) / 2;
    return T.win('w', WX, b.y, WW, b.h, 'Coding round', { dark: 1 }, '') + CL.map(function (q, i) { return T.time('c' + i, { x: EX, y: 106, w: EW }, q, { dark: 1 }); }).join('') + T.video({ x: EX, y: 100, w: 292 }, ['cu2', 'Zoe'], ['Interviewer', 'Zoe'], { talk: 1 })
      + say('w0', 'Interviewer', ['Repair this agent, please.', 'You may use an AI assistant.']) + say('w1', 'Zoe', ['All tests are green.', 'I am ready.']) + say('w2', 'Interviewer', ['Line 3:', 'why three?']) + say('w3', 'Zoe', ['I do not know.', 'The assistant wrote it.']) + say('w4', 'Interviewer', ['Thank you.', 'It is a no.'])
      + T.svg(T.box(EX, EY, EW, 344, 12, '#1C2331', 1.3, '#3A465E')) + T.row(EX + 18, EY + 5, 36, T.mono('agent.py'), 21, { c: T.dark.dim }) + T.g('hd', T.row(EX + EW - 258, EY + 5, 36, 'Who wrote it', 21, { c: T.dark.dim, w: 240, al: 'right' }))
      + T.g('hl', T.svg(T.box(EX + 8, RY + 2 * ST + 1, EW - 16, ST - 4, 9, '#26344F', 0))) + T.g('hr', T.svg(T.box(EX + 8, RY + 2 * ST + 1, EW - 16, ST - 4, 9, '#4A2B2B', 0)))
      + CODE.map(function (q, i) { var y = RY + i * ST, ai = i === 2 || i === 3; return T.row(EX + 24, y, ST - 2, T.mono(i + 1), 24, { c: '#6B7486' }) + T.g('l' + i, T.row(EX + 72, y, ST - 2, T.mono(col(T, q[0])), 28, { c: '#E3E6ED' }) + (ai ? T.svg(T.box(EX + EW - 74, y + 11, 56, 36, 10, T.BLUE, 0)) + T.row(EX + EW - 74, y + 11, 36, 'AI', 23, { b: 2, c: '#fff', w: 56, al: 'center' }) : T.row(EX + EW - 98, y, ST - 2, 'Zoe', 22, { c: T.dark.dim, w: 80, al: 'right' }))); }).join('')
      + T.g('fr', T.svg(T.box(EX + 8, RY + 2 * ST + 1, EW - 16, ST - 4, 9, 'none', 3.4, '#7FA3DC')))
      + T.card2('a0', EX, 574, half, 'Tests', 'They run', '') + T.card2('a1', EX, 574, half, 'Tests', '5 of 5 are green', 'ok') + T.card2('b0', EX + half + 14, 574, half, 'Coding round', 'It is open', '') + T.card2('b1', EX + half + 14, 574, half, 'Coding round', 'It is a no', 'bad');
  };
  // beside the title: the same code, and under each line its reason
  var fin = function (B, T) {
    var x = B.x + 22, w = B.w - 44, y = B.y + 92, H = B.h - 114, R = (H - 20) / 5;
    return T.row(x, B.y + 22, 52, 'Each line has a reason', 32, { b: 1 }) + T.svg(T.box(x, y, w, H, 16, '#141A24', 0))
      + CODE.map(function (q, i) { var v = y + 10 + i * R; return (i === 2 ? T.g('fh', T.svg(T.box(x + 8, v + 1, w - 16, R - 2, 10, '#24402F', 0))) : '') + T.row(x + 20, v + 12, 36, T.mono(i + 1), 23, { c: '#6B7486' }) + T.row(x + 58, v + 12, 36, T.mono(col(T, q[0])), 25, { c: '#E3E6ED' }) + T.g('f' + i, T.row(x + 58 + (i === 3 ? 28.5 : 0), v + 52, 32, T.mono('# ' + q[1]), 21.6, { c: T.dark.ok })); }).join('');
  };
  sc = k.scr({ id: 'c1', pair: 'zoe-night', clean: 1, tag: 'Zoe, developer', sad: [4, '@not'], three: [0], off: [6, '@coding'], cue: { want: ['You get a yes', [2, '@green']], got: ['You get a no', [5, '@no']] }, ray: [0, ''], shift: { x: -96 }, big: { x: -96 }, x: WX, wide: WW, panelWidth: 452, fade: 560, free: free, fin: fin });
  // the clock, who speaks, and the words
  [[1, '@assistant'], [1, '@grows'], [2, '@forty']].forEach(function (q, i, A) { sc.play('c' + i, i ? { o: 0 } : {}, (i ? [[A[i - 1][0], A[i - 1][1], { o: 1 }, 10]] : []).concat([[q[0], q[1], { o: 0 }, 10]])); }); sc.play('c3', { o: 0 }, [[2, '@forty', { o: 1 }, 10]]);
  sc.play('talk0', {}, [[1, '@clock', { o: 0 }, 200], [3, '@interviewer', { o: 1 }, 200], [4, '@you', { o: 0 }, 200], [5, '@you', { o: 1 }, 200]]); sc.play('talk1', { o: 0 }, [[2, '@all', { o: 1 }, 200], [3, '@interviewer', { o: 0 }, 200], [4, '@you', { o: 1 }, 200], [5, '@you', { o: 0 }, 200]]);
  [['w0', null, [2, '@all']], ['w1', [2, '@all'], [3, '@points']], ['w2', [3, '@why'], [4, '@do']], ['w3', [4, '@do'], [5, '@get']], ['w4', [5, '@get'], null]].forEach(function (q) { sc.play(q[0], q[1] ? { y: 10, o: 0 } : {}, (q[1] ? [[q[1][0], q[1][1], { y: 0, o: 1 }, 280, -60]] : []).concat(q[2] ? [[q[2][0], q[2][1], { o: 0 }, 160, 120]] : [])); });
  // the code grows; lines 3 and 4 come from the AI
  CODE.forEach(function (_, i) { sc.play('l' + i, i ? { y: 14, o: 0 } : {}, i ? [[1, ['', '@clock', '@assistant', '@helps', '@grows'][i], { y: 0, o: 1 }, 320]] : []); });
  sc.play('a0', {}, [[2, '@green', { o: 0 }, 160]]); sc.play('a1', { o: 0 }, [[2, '@green', { o: 1 }, 260, -120], [5, '@right', { x: 0, y: -6 }, 160], [5, '@right', { y: 0 }, 220, -160]]); sc.play('b0', {}, [[5, '@no', { o: 0 }, 160]]); sc.play('b1', { o: 0 }, [[5, '@no', { o: 1 }, 260, -120]]);
  sc.fade('hl', 0, [[3, '@line', 1, 240]]); sc.play('fr', { o: 0 }, [[3, '@line', { o: 1 }, 240], [4, '@not', { o: 0 }, 160]]); sc.fade('hr', 0, [[4, '@not', 1, 240]]);
  // beside the title: one reason after the other
  sc.fade('fh', 0, [[6, '@how', 1, 280, -560]]); CODE.forEach(function (_, i) { sc.play('f' + i, { x: -10, o: 0 }, [[6, '@how', { x: 0, o: 1 }, 260, -i * 260]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Coding', 'drill'], ['Train how you work,', 'and not only what you write'], { on: 6, wait: '@coding+500' }, '@train', 104) + t.promise(92, 462, [['Learn a way to work', '@way'], ['Repair an agent', '@repair'], ['Train with a clock', '@clock']], 7) };
  };
})();
