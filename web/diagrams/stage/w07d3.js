/* w07d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d3 · Building a test set: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w07d3.tour.json). A star: the hub in the middle (the bot, the list of cases or the choice set), and four places
   around it: `tl`, `tr`, `bl`, `br`. Zoe stands at `br` in each step. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34] };
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var STUDENT = ['A student', 'person', { role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7C93A3', skin: 'light' }];
  var BOT = ['Study bot', 'app'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var FB = ['fb', 'tr', 'hub', 'both'], ZB = ['zb', 'br', 'hub'];
  var STEP = [
    { t: 'A perfect score', obj: { hub: BOT, br: ZOE, tr: STUDENT, tl: ['Test questions', 'form', { rows: [r('9 am', 'ok'), r('room', 'ok'), r('late', 'bad'), r('email', 'bad')] }], bl: ['Prompt', 'docs'] },
      links: [['qb', 'tl', 'hub', 'both'], ['pb', 'bl', 'hub'], FB, ['zp', 'br', 'hub']],
      label: 'All 20 test questions of the study bot pass, because Zoe added nine special lines to the prompt. A student writes an issue on GitHub: the bot gives 45 points in place of 65.',
      beats: [
        { hi: 'tl', hot: 'qb', set: { tl: { rows: [r('9 am', 'ok'), r('room', 'ok'), r('late', 'ok'), r('email', 'ok')] } }, note: { tl: ['20 of 20 pass', 'mint'] }, go: [['qb', 'req'], ['qb', 'back', 1000, 1]] },
        { hi: 'bl', hot: 'pb', note: { bl: ['9 special lines', 'violet'] }, go: [['pb', 'mine']] },
        { hi: 'tr', hot: 'fb', ask: 'Issue: my report was late. How many points?', go: [['fb', 'req']] },
        { hi: 'hub', hot: 'fb', note: { hub: ['45, but 65 is right', 'danger'] }, go: [['fb', 'poison', 0, 1]] }] },
    { t: 'Three sets, three jobs', obj: { hub: BOT, br: ZOE, tl: ['Repair set', 'form', { rows: [{}, {}, {}, {}] }], bl: ['Choice set', 'form', { rows: [{}, {}] }], tr: ['Holdout', 'vault'] },
      links: [['rb', 'tl', 'hub', 'both'], ['cb', 'bl', 'hub', 'both'], ['hb', 'tr', 'hub', 'both'], ZB],
      label: 'Three sets around the bot. Zoe reads each wrong answer of the repair set. The choice set gives only a score for each of two versions. The holdout is a closed safe.',
      beats: [
        { hi: 'tl', hot: 'rb zb', set: { tl: { rows: [r('ok', 'ok'), r('wrong', 'bad'), r('ok', 'ok'), r('wrong', 'bad')] } }, note: { tl: ['read each fault', 'violet'] }, go: [['rb', 'poison', 0, 1], ['zb', 'mine', 1000]] },
        { hi: 'bl', hot: 'cb', set: { bl: { rows: [r('old: ?'), r('new: ?')] } }, note: { bl: ['only the score', 'violet'] }, go: [['cb', 'back', 0, 1]] },
        { hi: 'tr', hot: '', note: { tr: ['stays closed', 'sand'] } }] },
    { t: 'What one case holds', obj: { hub: BOT, br: ZOE, tr: STUDENT, tl: ['One case', 'form', { title: '9:10', rows: [r('question'), r('fact'), r('source')] }], bl: ['Its twin', 'form', { title: '9:20', rows: [r('question'), r('fact'), r('source')] }] },
      links: [['ab', 'tl', 'hub', 'both'], ['tb', 'bl', 'hub', 'both'], FB, ZB],
      label: 'One case asks about 9:10, and its twin asks about 9:20. The bot says no to both, so the first case fails. A student asks for the email of the tutor, and the right answer is that the page does not say it.',
      beats: [
        { hi: 'tl', hot: 'ab', set: { tl: { rows: [r('question', 'ok'), r('fact', 'ok'), r('source', 'ok')] } }, note: { tl: ['the fact: yes', 'sand'] }, go: [['ab', 'req']] },
        { hi: 'bl', hot: 'tb', set: { bl: { rows: [r('question', 'ok'), r('fact', 'ok'), r('source', 'ok')] } }, note: { bl: ['the fact: no', 'sand'] }, go: [['tb', 'req']] },
        { hi: 'hub tl', hot: 'ab tb', note: { hub: ['says no to both', 'violet'], tl: ['fails', 'danger'], bl: ['passes', 'mint'] }, go: [['ab', 'poison', 0, 1], ['tb', 'back', 0, 1]] },
        { hi: 'tr', hot: 'fb', ask: 'Can I write an email to the tutor?', note: { hub: ['must refuse', 'mint'] }, go: [['fb', 'req']] }] },
    { t: 'Where cases come from', obj: { hub: ['Test cases', 'form', { rows: [{}, {}, {}, {}] }], br: ZOE, tr: STUDENT, tl: ['Real questions', 'docs'], bl: ['Draft model', 'model', { mat: 'purple' }] },
      links: [['fc', 'tr', 'hub'], ['qc', 'tl', 'hub'], ['mc', 'bl', 'hub'], ['zc', 'br', 'hub']],
      label: 'Three sources fill the list of test cases: a failure in real use, real questions of students, and drafts of a model. Zoe reads each draft and writes each right answer.',
      beats: [
        { hi: 'tr', hot: 'fc', set: { hub: { rows: [r('late', 'ok'), {}, {}, {}] } }, note: { tr: ['1: a real failure', 'mint'] }, go: [['fc', 'mine']] },
        { hi: 'tl', hot: 'qc', set: { hub: { rows: [r('late', 'ok'), r('tutor', 'ok'), {}, {}] } }, note: { tl: ['2: with typos', 'mint'] }, go: [['qc', 'mine']] },
        { hi: 'bl', hot: 'mc', set: { hub: { rows: [r('late', 'ok'), r('tutor', 'ok'), r('draft'), r('draft')] } }, note: { bl: ['3: drafts only', 'sand'] }, go: [['mc', 'req']] },
        { hi: 'br', hot: 'zc', set: { hub: { rows: [r('late', 'ok'), r('tutor', 'ok'), r('draft', 'ok'), r('draft', 'bad')] } }, note: { br: ['writes the facts', 'violet'] }, go: [['zc', 'msg']] }] },
    { t: 'From the issue to the repair', obj: { hub: BOT, br: ZOE, tr: ['Course page', 'docs'], tl: ['Repair set', 'form', { title: '21 cases', rows: [r('20 old', 'ok'), r('late', 'bad')] }], bl: ['Choice set', 'form', { title: '20 cases', rows: [r('old: ?'), r('new: ?')] }] },
      links: [['rb', 'tl', 'hub', 'both'], ['cb', 'bl', 'hub', 'both'], ['pb', 'tr', 'hub'], ZB],
      label: 'The new case fails first. Zoe writes the rule as a clear list on the course page, and the case passes. On the repair set, the old version has 20 of 21 and the clear rule has 19. On the choice set, the old version has 15 of 20 and the clear rule has 19.',
      beats: [
        { hi: 'tl', hot: 'rb', note: { tl: ['the new case fails', 'danger'] }, go: [['rb', 'req'], ['rb', 'poison', 1000, 1]] },
        { hi: 'tr', hot: 'pb rb', set: { tl: { rows: [r('old cases'), r('late', 'ok')] } }, note: { tr: ['one line per day', 'mint'], tl: ['now it passes', 'mint'] }, go: [['pb', 'mine'], ['rb', 'back', 1000, 1]] },
        { hi: 'tl', hot: 'rb', set: { tl: { rows: [r('old: 20'), r('new: 19')] } }, note: { tl: ['cannot decide', 'sand'] }, go: [['rb', 'back', 0, 1]] },
        { hi: 'bl', hot: 'cb', set: { bl: { rows: [r('old: 15'), r('new: 19', 'ok')] } }, note: { bl: ['the clear rule wins', 'mint'] }, go: [['cb', 'back', 0, 1]] }] },
    { t: 'Better, or only lucky?', obj: { hub: ['Compare', 'scales', { left: 'green', right: 'orange', tilt: -1 }], br: ZOE, bl: ['Holdout', 'vault'], tr: ['Special lines', 'form', { title: '20 cases', rows: [r('15 right')] }], tl: ['Clear rule', 'form', { title: '20 cases', rows: [r('19 right')] }] },
      links: [['oc', 'tr', 'hub'], ['nc', 'tl', 'hub'], ['zc', 'br', 'hub', 'both'], ['hc', 'bl', 'hub', 'both']],
      label: 'Two versions on a balance. With 20 cases, 15 and 19 are right, and the ranges overlap. With 80 cases, 57 and 75 are right, and the ranges do not touch. Then the holdout opens one time: 18 of 20 are right.',
      beats: [
        { hi: 'tr', hot: 'oc', note: { tr: ['75% ± 19 points', 'sand'], tl: ['19 of 20 right', 'sand'] }, go: [['oc', 'msg']] },
        { hi: 'hub', hot: 'oc nc', note: { tl: ['95% ± 10 points', 'sand'], hub: ['can be luck', 'danger'] }, go: [['oc', 'msg'], ['nc', 'msg']] },
        { hi: 'hub tl', hot: 'oc nc zc', set: { tr: { title: '80 cases', rows: [r('57 right')] }, tl: { title: '80 cases', rows: [r('75 right', 'ok')] }, hub: { tilt: 1 } }, note: { tr: ['71% ± 10 points', 'sand'], tl: ['94% ± 5 points', 'mint'], hub: ['a safe choice', 'mint'] }, go: [['oc', 'heavy'], ['nc', 'heavy'], ['zc', 'back', 1000, 1]] },
        { hi: 'bl', hot: 'hc', note: { bl: ['18 of 20', 'mint'] }, go: [['hc', 'req'], ['hc', 'back', 1000, 1]] }] },
    { t: 'When you need three sets', obj: { hub: BOT, br: ZOE, tl: ['Five questions', 'form', { rows: [{}, {}, {}, {}] }], bl: ['Repair set', 'form', { rows: [{}, {}, {}] }], tr: ['2 new sets', 'vault'] },
      links: [['fb', 'tl', 'hub'], ['rb', 'bl', 'hub', 'both'], ['hb', 'tr', 'hub', 'both'], ZB],
      label: 'Three situations. For an idea, five questions by hand are enough. For a bot that changes often, a repair set and a script. For a bot that students use, also a choice set and a holdout.',
      beats: [
        { hi: 'tl', hot: 'fb', set: { tl: { rows: [r('ask'), r('read'), r('ask'), r('read')] } }, note: { tl: ['only an idea', 'sand'] }, go: [['fb', 'req']] },
        { hi: 'bl', hot: 'rb', set: { bl: { rows: [r('ok', 'ok'), r('ok', 'ok'), r('wrong', 'bad')] } }, note: { bl: ['many changes', 'violet'] }, go: [['rb', 'back', 0, 1]] },
        { hi: 'tr', hot: 'hb', note: { tr: ['students use it', 'mint'] }, go: [['hb', 'req'], ['hb', 'back', 1000, 1]] }] },
    { t: 'Dos and don’ts', obj: { hub: BOT, br: ZOE, tr: ['Holdout', 'vault'], tl: ['Repair set', 'form', { rows: [r('ok', 'ok'), r('ok', 'ok'), {}] }], bl: ['Small script', 'tool'] },
      links: [['hb', 'tr', 'hub', 'both'], ['rb', 'tl', 'hub', 'both'], ['sb', 'bl', 'hub'], ZB],
      label: 'The holdout opens only before a release. A case that leaks moves to the repair set. A small script finds a case with the wrong room.',
      beats: [
        { hi: 'tr', hot: 'hb', note: { tr: ['at a release', 'mint'] }, go: [['hb', 'req'], ['hb', 'back', 1000, 1]] },
        { hi: 'tl', hot: 'hb rb', set: { tl: { rows: [r('ok', 'ok'), r('ok', 'ok'), r('leaked', 'bad')] } }, note: { tl: ['a leaked case', 'violet'] }, go: [['hb', 'poison'], ['rb', 'poison', 1000, 1]] },
        { hi: 'tl', hot: 'rb', set: { tl: { rows: [r('ok', 'ok'), r('ok', 'ok'), r('room 21', 'bad')] } }, note: { tl: ['page: room 12', 'danger'] } },
        { hi: 'bl', hot: 'sb', note: { bl: ['finds room 21', 'mint'] }, go: [['sb', 'back']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['tl', 'tr', 'hub', 'bl', 'br'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var g = KIND[A.obj[k][1]][0]; O[k] = (g.call ? g : G[g])(F[k][0], F[k][1]); });
    var links = A.links.map(function (l) { return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg; }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k] }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return D[KIND[kind][1]](o);
    }).join('');
    var box = F.viewBox, wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object, inside the frame; in the wide form the note of a low object stands at its inner side,
    // on the phone the note of a high object stands over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var w = wide(q.t) / 2, x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, O[k].x));
      var low = !phone && (k === 'bl' || k === 'br'), y = G.under(O[k]) + 23;
      if (low) { x = O[k].x + (k === 'bl' ? 1 : -1) * ((KIND[A.obj[k][1]][2] > 39 && A.obj[k][1] !== 'person' ? 48 : 38) + w); y = O[k].y + 42; }
      if (phone && k.charAt(0) === 't') y = O[k].y - KIND[A.obj[k][1]][2];
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w07d3', title: 'Building a test set', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['right answer', '#9fd28f'], ['test case', '#b79ce6'], ['wrong answer', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.97, "beats": [{"t": 0.5, "d": 4.355, "text": "The bot gets 20 questions from the test list, and all its answers pass."}, {"t": 5.605, "d": 3.796, "text": "But nine of the answers stand in the prompt, and the bot copies them."}, {"t": 10.151, "d": 2.467, "text": "Then a student writes an issue about a late report."}, {"t": 13.368, "d": 3.302, "text": "The bot says 45 points, but 65 is right."}], "rule": ["warn", "The trap", "A special line repairs one question. It does not teach the rule."]}, {"dur": 17.055, "beats": [{"t": 0.5, "d": 5.594, "text": "The repair set is for changes: Zoe reads each wrong answer, and she changes the bot."}, {"t": 6.844, "d": 4.194, "text": "The choice set compares two versions, and there she looks only at the score."}, {"t": 11.789, "d": 3.967, "text": "The third set is the holdout, and it stays closed until the release."}], "rule": ["insight", "Key idea", "Each case is in one set only, and each set has one job."]}, {"dur": 20.484, "beats": [{"t": 0.5, "d": 3.507, "text": "A test case holds one question and the fact that a good answer needs."}, {"t": 4.757, "d": 4.917, "text": "Its twin changes one detail: 9:20 in place of 9:10."}, {"t": 10.424, "d": 4.491, "text": "The same reply goes to both cases, so the first one fails and the twin passes."}, {"t": 15.664, "d": 3.519, "text": "A question with no answer on the page gets a case of the type refuse."}], "rule": ["insight", "Key idea", "Write the facts that a right answer needs. Then many wordings pass."]}, {"dur": 18.577, "beats": [{"t": 0.5, "d": 3.058, "text": "The question that failed in real use becomes the first new case."}, {"t": 4.308, "d": 4.073, "text": "The chat log gives real questions, with all their typing mistakes."}, {"t": 9.131, "d": 3.771, "text": "A model can draft more questions, and Zoe reads each draft."}, {"t": 13.652, "d": 3.625, "text": "Zoe checks the drafts, and she copies each fact from the course page."}], "rule": ["warn", "Rule", "If a model writes the question and the answer, its mistake looks like the truth."]}, {"dur": 21.319, "beats": [{"t": 0.5, "d": 4.658, "text": "Zoe adds the case from the issue and runs the repair set: the new case fails."}, {"t": 5.908, "d": 3.669, "text": "The course page gets one line for each part of a day, and the case passes."}, {"t": 10.327, "d": 4.621, "text": "But the old version knows this set by heart: 20 right, and the clear rule has 19."}, {"t": 15.698, "d": 4.322, "text": "On the choice set, the clear rule gets 19 of 20, and the old version gets 15."}], "rule": ["insight", "Key idea", "See the new case fail first. Then repair the rule, not the one question."]}, {"dur": 20.64, "beats": [{"t": 0.5, "d": 4.58, "text": "15 of 20 is 75 percent, but the error can be 19 points."}, {"t": 5.83, "d": 4.1, "text": "The ranges of the two versions overlap, so the better score can be luck."}, {"t": 10.68, "d": 4.486, "text": "With 80 cases, each range is half as wide, and a gap opens between them."}, {"t": 15.916, "d": 3.424, "text": "The holdout sends back 18 of 20, close to the choice set."}], "rule": ["warn", "Watch out", "Four times the cases only halve the margin. Report the margin with every score."]}, {"dur": 14.29, "beats": [{"t": 0.5, "d": 4.628, "text": "Zoe only tries an idea, so she asks five questions by hand."}, {"t": 5.878, "d": 4.063, "text": "She changes the bot often, so she needs a repair set and a script."}, {"t": 10.691, "d": 2.299, "text": "When students use it, the two other sets join."}], "rule": ["next", "Rule", "First ask: does the bot change often, and do other people use it?"]}, {"dur": 20.62, "beats": [{"t": 0.5, "d": 5.366, "text": "Zoe opens the holdout only before a release, because each look tells her a little about it."}, {"t": 6.616, "d": 3.644, "text": "If a case leaks into the prompt, it moves to the repair set."}, {"t": 11.01, "d": 4.71, "text": "A case can hold a wrong fact, such as room 21 in place of room 12."}, {"t": 16.47, "d": 2.85, "text": "A small script finds this before the bot runs."}], "rule": ["next", "Rule", "Each new failure becomes a new case. The holdout opens only before a release."]}]} };
  window.LESSON_STAGE = keep;
})();
