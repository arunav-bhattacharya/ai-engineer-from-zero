/* w07d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d7 · Build: eval suite for your bot: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w07d7.tour.json). The runner is the hub of an X: Test cases (nw) -> Runner <-> Bot (se); Daniel (ne) <-> Runner -> the place `sw`.
   sw: the five scripts, the scorecard, the gate, the job in the cloud, the grid of the settings. Step 2 is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // x, y: the four arms (10 cells wide, 9 cells on the phone). say: the bubble over Daniel, [x, y, wrap width, tail]. A note stands under the name of its object, and the note of the cases above them.
  var FORM = {
    wide: { viewBox: [-246, -186, 492, 376], x: 140, y: 70, say: [120, -160, 190, 'bl'], right: 226, seq: { x: 0, y: -176, w: 476, row: 37, gap: 26 } },
    phone: { viewBox: [-180, -192, 360, 384], x: 126, y: 63, say: [104, -156, 118, 'bl'], right: 172, seq: { x: 0, y: -182, w: 352, row: 39, gap: 26 } }
  };
  var STEPS = ['One command for all checks', 'One adapter for the bot', 'Three trials and a gate', 'Read the scorecard', 'The same steps in CI', 'A grid picks the settings']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['dr'], ['rs'], ['cr', 'rb', 'rs']], [], [['rb'], ['rb'], ['rs']], [['dr'], ['rs'], ['rs']], [['cr', 'rb', 'rs'], ['rs'], ['dr']], [['dr'], ['rs'], ['rs']]];
  var HI = [[['ne'], ['sw'], ['hub', 'sw']], [], [['se'], ['nw'], ['sw']], [['ne'], ['sw'], ['sw']], [['sw'], ['sw'], ['ne']], [['ne'], ['sw'], ['sw']]];
  var SAY = ['Is my change safe?', '', 'Is 2 of 3 a pass?', 'What went wrong?', 'Who runs it each time?', 'Which settings are the best?'];

  // Step 2 is about who talks to whom, and in which form: a sequence (flat, no floor)
  function adapterSeq(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, phaseGap: F.seq.gap, idp: 'eq', upto: [0, 3, 6][b], hot: [0, 3, 6][b], hiActors: ['ad'],
      actors: [{ id: 'su', name: 'Suite', mat: 'blue' }, { id: 'ad', name: 'Adapter', mat: 'green' }, { id: 'bot', name: 'Bot', mat: 'purple' }],
      phases: [{ at: 0, label: 'the bot of today' }, { at: 4, label: 'a new bot' }],
      msgs: [{ from: 'su', to: 'ad', text: 'one question' }, { from: 'ad', to: 'bot', text: 'the call for this bot' }, { from: 'bot', to: 'ad', text: 'text and chunks', reply: true }, { from: 'ad', to: 'su', text: 'the fixed form', reply: true },
        { from: 'ad', to: 'bot', text: 'another call' }, { from: 'bot', to: 'ad', text: 'another result', reply: true }, { from: 'ad', to: 'su', text: 'the same fixed form', reply: true }] };
    var pk = '', anims = [], go = function (k, id, kind, d) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, { duration: 900, delay: d || 0 }]); };
    if (b === 0) go(0, 'q', 'req');
    if (b === 1) { go(1, 'c', 'req'); go(2, 'r', 'back', 900); go(3, 'f', 'back', 1800); }
    if (b === 2) { go(4, 'c', 'req'); go(5, 'r', 'back', 900); go(6, 'f', 'back', 1800); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. The suite asks the adapter one question. The adapter calls the bot, gets a text and chunks, and gives the suite a result in a fixed form. With a new bot, the call and the result are different, but the suite gets the same fixed form.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 1) return adapterSeq(b, F);
    var hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; }, X = F.x, Y = F.y;
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var kind = s === 0 ? (at(2) ? 'form' : 'docs') : ['', '', 'gate', 'form', 'server', 'table'][s];
    var O = { nw: G.docs(-X, -Y), ne: G.person(X, -Y), hub: G.app(0, 0), se: G.person(X, Y),
      sw: kind === 'table' ? G.table(-X, Y, phone ? 3 : 5, phone ? 2 : 3) : kind === 'server' ? G.server(-X, Y) : G[kind](-X, Y) };
    var N = { nw: 'Test cases', ne: 'Daniel', hub: s === 0 && b < 2 ? 'His Mac' : 'Runner', se: 'Bill-pay bot', sw: s === 0 ? (at(2) ? 'Scorecard' : 'Five scripts') : ['', '', 'Gate', 'Scorecard', 'Cloud job', '24 setups'][s] };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('cr', 'nw', 'hub', 'end') + link('dr', 'ne', 'hub', 'both') + link('rb', 'hub', 'se', 'both') + link('rs', 'hub', 'sw', 'end');
    var w = O.sw, tr = phone ? 3 : 5, tc = phone ? 2 : 3, rows = s === 0 ? [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }] : [{ label: 'FAIL', mark: 'bad' }, { label: 'FLIP', mark: 'bad' }, { label: 'rate', mark: at(2) ? 'ok' : null }];
    var sw = { x: w.x, y: w.y, highlight: hi.sw, enter: s === 0 ? now(2) : now(0) };
    var ents = D.Docs({ x: O.nw.x, y: O.nw.y, count: 21, highlight: hi.nw }) +
      D.Person({ x: O.ne.x, y: O.ne.y, role: 'person', cut: 'curly', hair: '#3B2A20', shirt: '#4F8088', skin: 'light', wears: 'shirt', legs: '#5A5346', hold: 'laptop', face: 'left', highlight: hi.ne }) +
      D.App({ x: 0, y: 0, highlight: hi.hub }) +
      (kind === 'docs' ? D.Docs(Object.assign(sw, { count: 5 })) : kind === 'form' ? D.Form(Object.assign(sw, { rows: rows })) : kind === 'gate' ? D.Gate(Object.assign(sw, { state: at(2) ? 'closed' : 'open' })) :
        kind === 'server' ? D.Server(sw) : D.Table(Object.assign(sw, { rows: tr, cols: tc, highlight: hi.sw && !phone, status: at(1) ? ['ok', 'ok', 'ok', 'bad', 'bad'].slice(5 - tr) : null, hl: at(2) ? 1 : null }))) +
      D.Person({ x: O.se.x, y: O.se.y, role: 'bot', face: 'left', highlight: hi.se });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (t) { return D.measure(t) * 11.5 * .9 / 10.5 + 16; };
    var say = function (text, tone, k) { return S({ x: F.say[0], y: F.say[1], text: text, tone: tone, tail: F.say[3], max: F.say[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], half = wide(text) / 2;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(-F.right + half, Math.min(o.x, F.right - half)), y: k === 'nw' ? o.y - 38 : G.under(o) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 2 ? at(1) : s !== 4 || b < 2) over += say(SAY[s], 'ask', s === 2 ? 1 : 0);
    if (s === 0) {
      if (at(1)) over += b < 2 ? note('sw', 'only one ran', 'danger', 1) : note('hub', 'one command', 'violet', 2) + note('sw', 'one result', 'mint', 2);
      if (now(0)) go('dr', 'q', 'req');
      if (now(1)) go('rs', 'r', 'msg');
      if (now(2)) { go('cr', 'c', 'req'); go('rb', 'c2', 'req', { delay: 1000 }); go('rs', 'r', 'msg', { delay: 2000 }); }
    }
    if (s === 2) {
      over += note('se', 'asked 3 times', 'violet', 0);
      if (at(1)) over += note('nw', '2 of 3: a fail', 'danger', 1);
      if (at(2)) over += note('sw', phone ? 'under 80%' : 'under 80%: stop', 'danger', 2);
      if (now(0)) [0, 1, 2].forEach(function (i) { go('rb', 'q' + i, 'req', { duration: 800, delay: 400 * i }); });
      if (now(1)) { go('rb', 'a0', 'back', { duration: 800, back: true }); go('rb', 'a1', 'back', { duration: 800, back: true, delay: 500 }); go('rb', 'a2', 'poison', { duration: 800, back: true, delay: 1000 }); }
      if (now(2)) go('rs', 'x', 'poison');
    }
    if (s === 3) {
      if (at(1)) over += b < 2 ? note('sw', 'first: which cases', 'violet', 1) : note('sw', 'last: the rate', 'sand', 2);
      if (now(0)) go('dr', 'q', 'req');
      if (now(1) || now(2)) go('rs', 'r', 'msg');
    }
    if (s === 4) {
      if (b < 2) over += b < 1 ? note('sw', 'each pull request', 'violet', 0) : note('sw', 'at night: a judge too', 'violet', 1);
      else over += note('sw', 'red: no merge', 'danger', 2) + say('I repair the bot.', 'ask', 2);
      if (now(0)) { go('cr', 'c', 'req'); go('rb', 'c2', 'req', { delay: 1000 }); go('rs', 'r', 'msg', { delay: 2000 }); }
      if (now(1)) go('rs', 'r', 'msg');
      if (now(2)) go('dr', 'x', 'poison', { back: true });
    }
    if (s === 5) {
      if (at(1)) over += b < 2 ? note('sw', 'a score for each', 'violet', 1) : note('sw', 'cheap and good', 'mint', 2);
      if (now(0)) go('dr', 'q', 'req');
      if (now(1)) go('rs', 'r', 'msg');
      if (now(2)) go('dr', 'a', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Daniel changed his bot. In place of five scripts, one runner sends 21 test cases through the bot, and gives one scorecard.', '',
        'The runner asks the bot each question three times. A case with two right answers of three is a fail, and a closed gate stops the change.',
        'Daniel reads the scorecard. The cases that fail come first, then the cases that changed, and the pass rate comes last.',
        'A job in the cloud runs the same steps for each pull request, and at night also a judge. The build is red, so Daniel repairs the bot.',
        'A table holds a score for each of 24 setups. The cheapest of the best rows wins.'][s] };
  }
  window.LESSON_STAGE = { id: 'w07d7', title: 'Build: eval suite for your bot', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['right answer', '#9fd28f'], ['result', '#efb041', 1], ['wrong answer', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.663, "beats": [{"t": 0.5, "d": 4.676, "text": "Daniel made the answers of his bot shorter, and now an important sentence is missing."}, {"t": 5.926, "d": 4.866, "text": "Five scripts can find this fault, but it was late, and he ran only one."}, {"t": 11.542, "d": 4.82, "text": "So one command now sends 21 cases through the bot, and gives one scorecard."}], "rule": ["warn", "The trap", "A script that a person must remember is a script that a person skips."]}, {"dur": 17.162, "beats": [{"t": 0.5, "d": 5.519, "text": "The suite never calls the bot itself, but asks a small file, the adapter."}, {"t": 6.769, "d": 4.379, "text": "The adapter calls the bot, and it gives back a result in one fixed form."}, {"t": 11.898, "d": 3.964, "text": "If Daniel builds a new bot, only the adapter changes."}], "rule": ["insight", "Key idea", "One file knows the bot. The checks know only the fixed form."]}, {"dur": 15.199, "beats": [{"t": 0.5, "d": 4.121, "text": "Answers vary, so the runner asks the bot each question three times."}, {"t": 5.371, "d": 3.812, "text": "One case passes only two times, and that counts as a fail."}, {"t": 9.932, "d": 3.967, "text": "If fewer than 80 percent of the cases pass, the gate stops the change."}], "rule": ["next", "Rule", "One failed case with personal data or a trick question also stops the change."]}, {"dur": 15.601, "beats": [{"t": 0.5, "d": 3.622, "text": "The gate said no, so Daniel reads the scorecard from the top."}, {"t": 4.872, "d": 5.076, "text": "The first lines name the cases that fail, and the next ones what changed."}, {"t": 10.698, "d": 3.603, "text": "The pass rate comes last, because it does not say why."}], "rule": ["tip", "Habit", "Read the lines that name cases before the one large number."]}, {"dur": 15.126, "beats": [{"t": 0.5, "d": 4.423, "text": "Now a job in the cloud runs the same steps for each pull request."}, {"t": 5.673, "d": 3.175, "text": "Every night, it also runs three trials and a judge."}, {"t": 9.599, "d": 4.227, "text": "When the build is red, Daniel repairs the bot, and never lowers the gate."}], "rule": ["warn", "The trap", "A lower gate gives a green build, and the bot is still wrong."]}, {"dur": 13.56, "beats": [{"t": 0.5, "d": 3.101, "text": "At last, Daniel wants the best settings for his bot."}, {"t": 4.351, "d": 3.21, "text": "A grid tries 24 setups, and it scores each one."}, {"t": 8.311, "d": 3.949, "text": "Some are almost equal, so the cheapest and fastest of them wins."}], "rule": ["next", "Rule", "Write the rule for the winner before you look at the scores."]}]} };
  window.LESSON_STAGE = keep;
})();
