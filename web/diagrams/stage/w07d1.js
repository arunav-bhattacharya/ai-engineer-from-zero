/* w07d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d1 · Why gut feel fails: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w07d1.tour.json). The bill bot is the hub in the middle. Olivia (nw) asks it; the places ne, sw and se change from step to step:
   customers, trials, score, checks or outputs (ne), the questions (sw), the search, the hard cases, the judge or the chunks (se).
   In step 6 Olivia is linked to the outputs along the top (roof). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // Arms of 10 cells (wide) and 9 cells (phone) from the hub. ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -178, 492, 372], ax: 140, ay: 70, ask: [-74, -146, 176, 'bl'], bot: [0, -108, 170, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], ax: 119, ay: 59.5, ask: [-88, -156, 150, 'bl'], bot: [0, -124, 170, 'none'] }
  };
  var STEPS = ['Three good answers', 'One question, four trials', 'A fixed test set', 'Two kinds of eval', 'Checks first, judges later', 'Read before you score']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 4, 3, 3, 3, 3];
  var ok = { mark: 'ok' }, bad = { mark: 'bad' }, row = function (l, m) { return { label: l, mark: m }; };
  // place: [from beat, kind, name, options by beat]
  var ON = [
    { ne: [0, 'crowd', 'Customers'], sw: [0, 'docs', 'Old questions'] },
    { ne: [0, 'form', 'Four trials'], sw: [0, 'form', 'At least one right'], se: [0, 'form', 'All three right'] },
    { sw: [0, 'table', 'Test set'], se: [0, 'vdb', 'Search'], ne: [0, 'form', 'Code check'] },
    { se: [0, 'table', 'Hard cases'], sw: [0, 'table', 'Old cases'], ne: [0, 'form', 'Scores'] },
    { sw: [0, 'table', 'Tasks'], ne: [0, 'form', 'Rule checks'], se: [2, 'scales', 'Judge model'] },
    { sw: [0, 'table', 'Questions'], ne: [0, 'ledger', 'outputs.jsonl'], se: [0, 'docs', 'Chunks'] }
  ];
  var HOT = [[['nw'], ['nw'], ['ne'], []], [['nw'], ['ne'], ['sw'], ['se']], [['sw'], ['sw', 'se'], ['ne']], [['se'], ['sw'], ['se', 'sw']], [['sw'], ['ne'], ['se']], [['sw'], ['ne'], ['roof']]];
  var HI = [['nw', 'nw', 'ne', 'sw'], ['nw', 'ne', 'sw', 'se'], ['sw', 'se', 'ne'], ['se', 'sw', 'sw'], ['sw', 'ne', 'se'], ['sw', 'ne', 'nw']];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var XY = { nw: [-F.ax, -F.ay], ne: [F.ax, -F.ay], sw: [-F.ax, F.ay], se: [F.ax, F.ay] }, O = { hub: G.person(0, 0), nw: G.person(-F.ax, -F.ay) }, N = { hub: 'Bill bot', nw: 'Olivia' };
    var rows = s === 3 || s === 5 && !phone ? 4 : phone ? 3 : 5, flat = phone && s === 3;   // phone: no header row, so that the ring stays in the frame
    var kids = ['ne', 'sw', 'se'].map(function (k) {
      var c = ON[s][k]; if (!c || b < c[0]) return '';
      var x = XY[k][0], y = XY[k][1], o = { x: x, y: y, highlight: HI[s][b] === k, enter: c[0] === b && b > 0 }, kind = c[1], svg;
      N[k] = c[2];
      if (kind === 'crowd') { O[k] = G.person(x, y); svg = D.Person(Object.assign(o, { role: 'customer', cut: 'curly', hair: '#3B2A20', shirt: '#A9744F', skin: 'deep', face: 'left' })); }
      if (kind === 'docs') { O[k] = G.docs(x, y); svg = D.Docs(o); }
      if (kind === 'vdb') { O[k] = G.vdb(x, y); svg = D.VectorDB(o); }
      if (kind === 'scales') { O[k] = G.scales(x, y); svg = D.Scales(o); }
      if (kind === 'ledger') { O[k] = G.ledger(x, y); o.rows = at(1) ? 12 : 0; svg = D.Ledger(o); }
      if (kind === 'table') {
        O[k] = G.table(x, y, flat ? 3 : rows, 2); if (flat) o.header = false; o.rows = rows; o.cols = 2;
        if (s === 3) o.status = k === 'sw' ? (at(1) ? ['ok', 'ok', 'ok', 'ok'] : null) : at(2) ? ['ok', 'ok', 'ok', 'ok'] : ['ok', 'bad', 'ok', 'bad'];
        svg = D.Table(o);
      }
      if (kind === 'form') {
        O[k] = G.form(x, y);
        o.rows = s === 1 ? (k === 'ne' ? (at(1) ? [row('run 1', 'ok'), row('run 2', 'ok'), row('run 3', 'bad'), row('run 4', 'ok')] : [row('run 1'), row('run 2'), row('run 3'), row('run 4')])
          : k === 'sw' ? (at(2) ? [bad, ok, bad] : [{}, {}, {}]) : at(3) ? [ok, ok, ok] : [{}, {}, {}])
          : s === 2 ? (at(2) ? [ok, ok, bad, ok] : [{}, {}, {}, {}]) : s === 3 ? [row('hard', at(2) ? 'ok' : 'bad'), row('old', at(1) ? 'ok' : '')] : (at(1) ? [row('cites', 'ok'), row('refuses', 'ok'), row('no card', 'bad')] : [row('cites'), row('refuses'), row('no card')]);
        svg = D.Form(o);
      }
      return svg;
    });
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    // into the bot: questions; both ways: Olivia, customers, the search; out of the bot: answers and scores
    var L = '', link = function (id, a, z, heads, o) { if (O[a] && O[z]) L += D.Connect(O[a], O[z], Object.assign({ id: id, heads: heads, variant: v(id) }, o || {})).svg; };
    link('nw', 'nw', 'hub', 'both');
    if (s === 0) link('ne', 'ne', 'hub', 'both'); else link('ne', 'hub', 'ne', 'end');
    if (s === 1) { link('sw', 'hub', 'sw', 'end'); link('se', 'hub', 'se', 'end'); }
    else { link('sw', 'sw', 'hub', 'end'); if (s === 4) link('se', 'hub', 'se', 'end'); else link('se', 'se', 'hub', s === 2 ? 'both' : 'end'); }
    if (s === 5 && at(2)) link('roof', 'nw', 'ne', 'both', { prefer: 'V' });
    var ents = D.Person({ x: XY.nw[0], y: XY.nw[1], role: 'engineer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', legs: '#4A4F5E', face: 'right', highlight: HI[s][b] === 'nw' }) +
      kids[0] + D.Person({ x: 0, y: 0, role: 'bot', face: 'left' }) + kids[1] + kids[2];
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: HI[s][b] === k ? 'mint' : 'plain' }); }).join('');
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name; over an upper object (top: how far), because another object stands below it
    var note = function (k, text, tone, from, top) { return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: O[k].x, y: top ? O[k].y - top : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>'; };
    var pk = '', anims = [], go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'When does AutoPay run?', 'ask', 0);
      over += b < 1 ? note('hub', 'gets 3 questions', 'violet', 0) : note('hub', '3 fine answers: live', 'mint', 1);
      if (at(2)) over += note('ne', 'hundreds more', 'danger', 2, 56);
      if (at(3)) over += note('sw', 'not run again', 'danger', 3);
      if (now(0)) go('nw', 'q', 'req'); if (now(1)) go('nw', 'a', 'back', { back: true }); if (now(2)) go('ne', 'q', 'req');
    }
    if (s === 1) {
      over += say(F.ask, 'Can I cancel a payment that says Processing?', 'ask', 0);
      if (at(1)) over += note('ne', '3 of 4: 75%', 'sand', 1, 30);
      if (at(2)) over += note('sw', 'pass@3: 98%', 'mint', 2);
      if (at(3)) over += note('se', 'pass^3: 42%', 'danger', 3);
      if (now(0)) [0, 1, 2, 3].forEach(function (i) { go('nw', 'q' + i, 'req', { duration: 900, delay: 350 * i }); });
      if (now(1)) go('ne', 'a', 'back');
    }
    if (s === 2) {
      over += note('sw', 'the same each time', 'violet', 0);
      if (at(2)) over += note('ne', '7 of 10 pass', 'sand', 2, 30);
      if (at(1)) over += say(F.bot, 'AutoPay runs 2 days before the due date.', 'bot', 1);
      if (now(0)) go('sw', 'c', 'mine'); if (now(1)) { go('sw', 'c', 'mine'); go('se', 'r', 'msg', { back: true, delay: 1200 }); } if (now(2)) go('ne', 'a', 'back');
    }
    if (s === 3) {
      if (b < 2) over += say(F.bot, 'What did it cost, and when does it post?', 'ask', 0);
      over += b < 2 ? note('se', '2 of 4 pass', 'sand', 0) : note('se', 'all pass', 'mint', 2);
      if (at(1)) over += b < 2 ? note('sw', '8 of 8 pass', 'mint', 1) : note('sw', 'gets the hard cases', 'violet', 2);
      if (now(0)) go('se', 'c', 'mine'); if (now(1)) go('sw', 'c', 'mine'); if (now(2)) { go('se', 'm', 'mine'); go('sw', 'm2', 'mine', { back: true, delay: 1200 }); }
    }
    if (s === 4) {
      over += note('sw', '20 to 50, early', 'violet', 0);
      if (at(1)) over += say([phone ? 14 : 36, F.bot[1] + 26, 150, 'bl'], 'I don\'t know.', 'bot', 1);
      if (at(1)) over += note('ne', '3 rules, early', 'mint', 1, 30);
      if (at(2)) over += note('se', 'later', 'sand', 2, 27);
      if (now(0)) go('sw', 'c', 'mine'); if (now(1)) go('ne', 'a', 'back');
    }
    if (s === 5) {
      over += note('sw', '10, 3 runs each', 'violet', 0);
      if (at(1)) over += note('ne', '30 answers', 'sand', 1, 34);
      if (at(2)) over += note('nw', 'one note for each', 'mint', 2, 56);
      if (now(0)) go('sw', 'c', 'mine'); if (now(1)) [0, 1, 2].forEach(function (i) { go('ne', 'a' + i, 'back', { duration: 900, delay: 350 * i }); }); if (now(2)) go('roof', 'r', 'msg', { back: true });
    }
    return { links: L, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Olivia asks the bill bot a question. Customers ask hundreds of other questions, and her old questions do not run again.', 'One question runs four times: three right answers and one wrong. At least one of three is right 98% of the time, and all three 42% of the time.',
        'A test set goes through the bot and its search, and a code check passes 7 of 10 answers.', 'The hard cases start at 2 of 4. The old cases pass 8 of 8. When all hard cases pass, they join the old cases.',
        'Tasks and rule checks come early. A judge model comes later.', 'Ten questions with three runs each give 30 answers in one file. Olivia reads each answer next to its chunks.'][s] };
  }
  window.LESSON_STAGE = { id: 'w07d1', title: 'Why gut feel fails', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['test case', '#b79ce6'], ['text from the search', '#efb041', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.938, "beats": [{"t": 0.5, "d": 4.319, "text": "Olivia changes the prompt of a bill bot, and she asks it three questions."}, {"t": 5.569, "d": 2.94, "text": "The three answers look fine, so the change goes live."}, {"t": 9.259, "d": 3.923, "text": "But customers ask hundreds of other questions, and she tried none of them."}, {"t": 13.932, "d": 3.706, "text": "She did not run her old questions again, so nobody saw what broke."}], "rule": ["warn", "The trap", "A fluent answer feels like a right answer."]}, {"dur": 20.188, "beats": [{"t": 0.5, "d": 4.439, "text": "Now Olivia asks one question four times, and each run is a trial."}, {"t": 5.689, "d": 4.605, "text": "Three answers are right and one is wrong, so the rate is 75%."}, {"t": 11.044, "d": 4.276, "text": "In three tries, at least one answer is right 98% of the time."}, {"t": 16.07, "d": 2.818, "text": "But all three are right only 42% of the time."}], "rule": ["insight", "Key idea", "A money answer must be right every time. Watch pass^k."]}, {"dur": 15.855, "beats": [{"t": 0.5, "d": 4.869, "text": "So Olivia writes a test set: fixed questions that she runs again after each change."}, {"t": 6.119, "d": 3.366, "text": "Every question goes through the real bot, with its real search."}, {"t": 10.234, "d": 4.32, "text": "A code check looks for one fact in each answer, and 7 of 10 pass."}], "rule": ["tip", "Analogy", "A vibe check is one test payment. An eval is the end-of-day reconciliation."]}, {"dur": 16.703, "beats": [{"t": 0.5, "d": 5.257, "text": "A capability eval asks what the bot cannot do well yet, so it starts low."}, {"t": 6.507, "d": 4.876, "text": "A regression eval asks if the old skills still work, so it stays near 100%."}, {"t": 12.133, "d": 3.27, "text": "When the hard cases always pass, they move into the regression set."}], "rule": ["insight", "Key idea", "A low capability score is a plan. A drop in the regression score is the bad news."]}, {"dur": 19.007, "beats": [{"t": 0.5, "d": 5.433, "text": "Olivia writes the tasks early: real questions, each with the outcome that she expects."}, {"t": 6.683, "d": 6.098, "text": "She also checks the rules early: it cites, it refuses, and it never repeats a card number."}, {"t": 13.53, "d": 4.176, "text": "A judge model comes later, when she knows a failure that code cannot catch."}], "rule": ["next", "Rule", "Write tasks and rule checks early. Write judges after error analysis."]}, {"dur": 14.072, "beats": [{"t": 0.5, "d": 4.501, "text": "First of all, she collects real answers: 10 questions, with 3 runs each."}, {"t": 5.751, "d": 2.485, "text": "All 30 answers go into one file."}, {"t": 8.985, "d": 3.787, "text": "Then Olivia reads each answer next to its chunks, and she writes a note."}], "rule": ["tip", "Habit", "Read 20 to 50 outputs after every big change."]}]} };
  window.LESSON_STAGE = keep;
})();
