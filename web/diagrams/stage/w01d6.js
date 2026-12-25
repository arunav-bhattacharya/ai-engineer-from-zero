/* w01d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d6 · Evals in one picture: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w01d6.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34] };
  var TOM = ['Tom', 'person', { role: 'engineer', cut: 'short', hair: '#6B4A35', shirt: '#5E9698', skin: 'light' }];
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7C93A3', skin: 'light' }];
  var BOT = ['Chat bot', 'app'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var TB = ['tb', 'br', 'hub', 'both'];
  var STEP = [
    { t: 'A change that looked fine', obj: { hub: BOT, br: TOM, tr: CUST, tl: ['Instructions', 'form', { rows: [r('facts'), r('unsure')] }], bl: ['Help text', 'docs'] },
      links: [['ib', 'tl', 'hub'], ['hb', 'bl', 'hub'], ['cb', 'tr', 'hub', 'both'], TB],
      label: 'The instructions of the chat bot get a new line. Tom tries two questions, and both replies are right. Then a customer asks if students pay less, and the bot makes up a rule that is not in the help text.',
      beats: [
        { hi: 'tl', hot: 'ib', set: { tl: { rows: [r('facts'), r('unsure'), r('short')] } }, note: { tl: ['one new line', 'violet'] }, go: [['ib', 'mine']] },
        { hi: 'br', hot: 'tb', note: { br: ['2 good replies', 'mint'] }, go: [['tb', 'req'], ['tb', 'back', 1000, 1]] },
        { hi: 'tr', hot: 'cb', ask: 'Do students pay a lower late fee?', go: [['cb', 'req']] },
        { hi: 'hub', hot: 'cb hb', note: { bl: ['no rule for students', 'sand'], hub: ['makes up a rule', 'danger'] }, go: [['cb', 'poison', 0, 1]] }] },
    { t: 'The parts of an eval', obj: { hub: ['Script', 'tool'], tl: ['Questions', 'form', { rows: [{}, {}, {}, {}] }], tr: BOT, bl: ['Grader', 'scales', { left: 'green', right: 'orange', tilt: 0 }], br: ['Records', 'docs'] },
      links: [['qs', 'tl', 'hub'], ['sb', 'hub', 'tr', 'both'], ['sg', 'hub', 'bl', 'both'], ['sr', 'hub', 'br']],
      label: 'A script reads the questions, sends each one to the chat bot three times, gives the replies to the grader, and saves a record of each try.',
      beats: [
        { hi: 'tl', hot: 'qs', set: { tl: { rows: [r('fee'), r('typos'), r('refund'), r('student')] } }, note: { tl: ['8 questions', 'violet'] }, go: [['qs', 'req']] },
        { hi: 'tr', hot: 'sb', note: { tr: ['3 tries for each', 'sand'] }, go: [['sb', 'req'], ['sb', 'back', 1000, 1]] },
        { hi: 'bl', hot: 'sg', note: { bl: ['pass or fail', 'mint'] }, go: [['sg', 'msg'], ['sg', 'back', 1000, 1]] },
        { hi: 'br', hot: 'sr', note: { br: ['24 records', 'violet'] }, go: [['sr', 'msg']] }] },
    { t: 'A rule decides', obj: { hub: ['Grader', 'scales', { left: 'green', right: 'orange', tilt: 0 }], tl: ['Reply 1', 'docs'], bl: ['Reply 2', 'docs'], tr: ['Test case', 'form', { title: 'late fee', rows: [{}, {}] }], br: TOM },
      links: [['cg', 'tr', 'hub'], ['ag', 'tl', 'hub', 'both'], ['bg', 'bl', 'hub', 'both'], ['tc', 'br', 'hub']],
      label: 'The test case says that a right reply must contain 25. Two replies with different words go to the grader, and both pass.',
      beats: [
        { hi: 'tr', hot: 'cg', set: { tr: { rows: [r('has 25')] } }, note: { tr: ['the rule', 'violet'] }, go: [['cg', 'mine']] },
        { hi: 'tl', hot: 'ag', note: { tl: ['"It is $25."', 'mint'] }, go: [['ag', 'msg'], ['ag', 'back', 1000, 1]] },
        { hi: 'bl', hot: 'bg', note: { bl: ['"You pay $25 extra."', 'mint'], hub: ['both pass', 'mint'] }, go: [['bg', 'msg'], ['bg', 'back', 1000, 1]] }] },
    { t: 'Three tries, two ways to count', obj: { hub: BOT, tl: ['Card question', 'docs'], tr: ['3 replies', 'form', { rows: [{}, {}, {}] }], bl: ['pass@3', 'form', { rows: [{}] }], br: ['pass^3', 'form', { rows: [{}] }] },
      links: [['qb', 'tl', 'hub'], ['hr', 'hub', 'tr']],
      label: 'One question goes to the bot three times. The replies are right, wrong, right. With pass at 3 the question passes, and with pass to the power 3 it fails.',
      beats: [
        { hi: 'tl', hot: 'qb', note: { tl: ['3 times', 'sand'] }, go: [['qb', 'req'], ['qb', 'req', 400], ['qb', 'req', 800]] },
        { hi: 'tr', hot: 'hr', set: { tr: { rows: [r('try 1', 'ok'), r('try 2', 'bad'), r('try 3', 'ok')] } }, go: [['hr', 'back'], ['hr', 'poison', 400], ['hr', 'back', 800]] },
        { hi: 'bl', hot: '', set: { bl: { rows: [r('pass', 'ok')] } }, note: { bl: ['one is enough', 'mint'] } },
        { hi: 'br', hot: '', set: { br: { rows: [r('fail', 'bad')] } }, note: { br: ['all must be right', 'danger'] } }] },
    { t: 'The check on the pull request', obj: { hub: ['GitHub', 'app'], tl: ['Pull request', 'form', { rows: [r('line 1'), r('check')] }], tr: ['Eval', 'tool'], bl: ['Wrong replies', 'docs'], br: TOM },
      links: [['pg', 'tl', 'hub', 'both'], ['ge', 'hub', 'tr', 'both'], ['wr', 'bl', 'hub'], ['tg', 'br', 'hub', 'both']],
      label: 'The pull request starts the eval on GitHub. 20 of 24 replies are right, so the check is red. Tom reads the four wrong replies. With a second line, all 24 are right, and the check is green.',
      beats: [
        { hi: 'tr', hot: 'pg ge', go: [['pg', 'req'], ['ge', 'req', 1000]], note: { tr: ['24 tries', 'sand'] } },
        { hi: 'tl', hot: 'pg ge', set: { tl: { rows: [r('line 1'), r('check', 'bad')] } }, note: { tr: ['20 of 24', 'danger'], tl: ['red cross', 'danger'] }, go: [['ge', 'poison', 0, 1], ['pg', 'poison', 1000, 1]] },
        { hi: 'bl br', hot: 'wr tg', note: { bl: ['4 made-up rules', 'danger'] }, go: [['wr', 'poison'], ['tg', 'poison', 1000, 1]] },
        { hi: 'tl tr', hot: 'pg ge', set: { tl: { rows: [r('line 1'), r('line 2'), r('check', 'ok')] } }, note: { tr: ['24 of 24', 'mint'], tl: ['green tick', 'mint'] }, go: [['pg', 'req'], ['ge', 'back', 1000, 1]] }] },
    { t: 'Choose the grader', obj: { hub: ['Reply', 'docs'], tl: ['Code', 'tool'], bl: ['Second model', 'model', { mat: 'purple' }], tr: ['Database', 'vault'], br: ['A person', 'person', TOM[2]] },
      links: [['hc', 'hub', 'tl'], ['hm', 'hub', 'bl'], ['hp', 'hub', 'br'], ['hd', 'hub', 'tr']],
      label: 'Four ways to check a reply: code, a second model, a person, and the database for an action.',
      beats: [
        { hi: 'tl', hot: 'hc', note: { tl: ['a number, a format', 'mint'] }, go: [['hc', 'msg']] },
        { hi: 'bl', hot: 'hm', note: { bl: ['the tone', 'violet'] }, go: [['hm', 'msg']] },
        { hi: 'br', hot: 'hp', note: { br: ['new faults', 'sand'] }, go: [['hp', 'msg']] },
        { hi: 'tr', hot: 'hd', note: { tr: ['is it really there?', 'mint'] }, go: [['hd', 'req']] }] },
    { t: 'When you need an eval', obj: { hub: BOT, tl: ['Eval', 'tool'], bl: ['Normal code', 'docs'], tr: ['Customers', 'person', CUST[2]], br: TOM },
      links: [['eb', 'tl', 'hub', 'both'], ['nb', 'bl', 'hub'], ['cb', 'tr', 'hub', 'both'], TB],
      label: 'Only Tom tries an idea: he asks by hand. Normal code gets a normal test. Customers use the bot: each change starts the eval.',
      beats: [
        { hi: 'br', hot: 'tb', note: { br: ['asks by hand', 'sand'] }, go: [['tb', 'req'], ['tb', 'back', 1000, 1]] },
        { hi: 'bl', hot: 'nb', note: { bl: ['a normal test', 'sand'] } },
        { hi: 'tr tl', hot: 'cb eb', note: { tr: ['use the bot', 'violet'], tl: ['for each change', 'mint'] }, go: [['cb', 'req'], ['eb', 'req', 1000]] }] },
    { t: 'Dos and don’ts', obj: { hub: ['Test cases', 'form', { rows: [r('fee'), r('typos'), {}, {}] }], tl: CUST, bl: ['Help text', 'docs'], tr: ['Team', 'person', { role: 'engineer', cut: 'bun', hair: '#241D1B', shirt: '#A06353', skin: 'tan' }], br: TOM },
      links: [['ch', 'tl', 'hub'], ['hh', 'bl', 'hub'], ['ht', 'hub', 'tr'], ['th', 'br', 'hub']],
      label: 'A real complaint and a question without an answer in the help text become test cases. The team gets the score with its counts.',
      beats: [
        { hi: 'tl', hot: 'ch', set: { hub: { rows: [r('fee'), r('typos'), r('student', 'ok'), {}] } }, note: { tl: ['a real fault', 'danger'] }, go: [['ch', 'mine']] },
        { hi: 'br', hot: 'th', set: { hub: { rows: [r('fee'), r('typos'), r('student', 'ok'), r('in parts', 'ok')] } }, note: { br: ['no answer in the text', 'violet'] }, go: [['th', 'mine']] },
        { hi: 'tr', hot: 'ht', note: { tr: ['20 of 24', 'mint'] }, go: [['ht', 'back']] }] }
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
  window.LESSON_STAGE = { id: 'w01d6', title: 'Evals in one picture', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['right reply', '#9fd28f'], ['text or rule', '#b79ce6'], ['wrong reply', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 20.677, "beats": [{"t": 0.5, "d": 3.775, "text": "A pull request puts one new line into the instructions of the bot."}, {"t": 5.025, "d": 4.037, "text": "Tom sends two questions, and both replies come back right."}, {"t": 9.811, "d": 3.705, "text": "The next day, a customer sends a question that Tom did not try."}, {"t": 14.266, "d": 5.11, "text": "The help text says nothing about students, but the bot sends back an invented fee rule."}], "rule": ["warn", "The trap", "Two good replies can be luck."]}, {"dur": 16.37, "beats": [{"t": 0.5, "d": 2.467, "text": "The script takes the questions from a file."}, {"t": 3.717, "d": 2.861, "text": "It sends each question to the chat bot, three times."}, {"t": 7.328, "d": 4.271, "text": "Each reply goes to the grader, and a pass or a fail comes back."}, {"t": 12.349, "d": 2.722, "text": "The script saves the full text of each try."}], "rule": ["insight", "Key idea", "Use the same questions on every run. Only then can you compare two scores."]}, {"dur": 13.725, "beats": [{"t": 0.5, "d": 3.832, "text": "The test case gives its rule to the grader: look for 25."}, {"t": 5.082, "d": 2.342, "text": "The first reply goes in and gets a pass."}, {"t": 8.174, "d": 4.251, "text": "The second reply has other words, but the number is in it: pass."}], "rule": ["tip", "Tip", "Look for the one thing that a right reply must have."]}, {"dur": 16.097, "beats": [{"t": 0.5, "d": 2.654, "text": "The credit card question goes in three times."}, {"t": 3.904, "d": 3.136, "text": "Two good replies and one bad reply come out."}, {"t": 7.791, "d": 3.498, "text": "The first count takes the best try, so it says pass."}, {"t": 12.038, "d": 2.758, "text": "The second count needs all three, so it says fail."}], "rule": ["insight", "Key idea", "More tries push pass@k up and pass^k down. So first ask how a score was counted."]}, {"dur": 19.232, "beats": [{"t": 0.5, "d": 3.701, "text": "The pull request starts the eval on a computer of GitHub."}, {"t": 4.951, "d": 3.799, "text": "The eval sends a fail, and the pull request gets a red cross."}, {"t": 9.501, "d": 3.06, "text": "Tom takes the four wrong replies and looks for the cause."}, {"t": 13.31, "d": 4.622, "text": "A second line goes in, the eval starts again, and a green tick comes back."}], "rule": ["next", "Rule", "Read real outputs first. Then write graders for the failures that you find."]}, {"dur": 14.94, "beats": [{"t": 0.5, "d": 2.763, "text": "A reply with a number goes to a few lines of code."}, {"t": 4.013, "d": 2.66, "text": "A question of tone goes to a second model."}, {"t": 7.423, "d": 2.203, "text": "A strange new fault goes to a person."}, {"t": 10.376, "d": 3.263, "text": "After a payment by an agent, the check goes to the database."}], "rule": ["warn", "Rule", "For an agent, check the end state in the database. A claim of success passes nothing."]}, {"dur": 12.586, "beats": [{"t": 0.5, "d": 3.506, "text": "Only Tom tries the idea: he types some questions himself."}, {"t": 4.756, "d": 2.592, "text": "Code with a fixed output gets a normal test."}, {"t": 8.098, "d": 3.188, "text": "Customers write to the bot, so each change starts the eval."}], "rule": ["next", "Rule", "First ask: do other people use it, and will it change?"]}, {"dur": 14.678, "beats": [{"t": 0.5, "d": 3.96, "text": "The complaint of a customer goes into the list as a new test case."}, {"t": 5.21, "d": 3.321, "text": "Tom adds a question that the help text cannot answer."}, {"t": 9.281, "d": 4.097, "text": "The score goes to the team with its counts: 20 of 24, three tries each."}], "rule": ["tip", "Tip", "Write down the date and the model with each score."]}]} };
  window.LESSON_STAGE = keep;
})();
