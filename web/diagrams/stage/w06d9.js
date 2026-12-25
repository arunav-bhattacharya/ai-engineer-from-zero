/* w06d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d9 · RAG beyond text: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w06d9.tour.json). The app is the hub: Daniel -(-V)-> App; App -(U)-> Model; App -(-U)-> `mid` -(-U)-> `far`.
   far: the search, then the database, the price table or the chart. mid: the check (steps 3 and 4), the search (5 and 6) or the image model (6).
   low: the test (step 4) or the description of the chart (step 6, only on the wide form). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // doc: the places of steps 5 and 6, because the search is wider than the check. one: steps 1 and 2 on the phone, with no check.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], app: [34, 0], dan: [146, -56], mod: [146, 56], mid: [-64, -49], far: [-176, -105], low: [-190, 14],
      ask: [92, -178, 190, 'bl'], say: [78, -122, 190, 'none'], doc: { mid: [-78, -56], far: [-176, -105], low: [-176, -7] } },
    phone: { viewBox: [-180, -210, 360, 404], app: [0, -13], dan: [-124, 49], mod: [124, 49], mid: [110, -68], far: [-14, -130], low: [-110, -68],
      ask: [-102, -25, 112, 'bl'], say: [84, 156, 150, 'tr'], one: { far: [110, -68], ask: [-86, -66, 160, 'bl'] } }
  };
  var STEPS = ['Four of eleven payments', 'A query on all rows', 'Four walls', 'Errors and wrong totals', 'Tables on a page', 'Pictures without text']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 4, 3, 3];
  var HOT = [[['da'], ['af'], ['am', 'da']], [['af'], ['am'], ['af', 'da']], [['am', 'ag'], ['ag'], ['ag', 'gf'], ['gf']], [['ag', 'gf'], ['am', 'ag', 'gf'], ['gf', 'da'], ['gl']],
    [['gf'], ['gf'], ['gf', 'ag']], [['gf'], ['gf', 'gl'], ['gl', 'ag', 'da']]];
  var HI = [[['dan'], ['far'], ['mod']], [['far'], ['mod'], ['far']], [['mid'], ['mid'], ['far'], ['far']], [['far'], ['mod'], ['dan'], ['low']], [['far'], ['far'], ['far']], [['far'], ['mid'], ['mid']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F0 = FORM[phone ? 'phone' : 'wide'], F = Object.assign({}, F0, s < 2 ? F0.one : s > 3 ? F0.doc : null), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, r, c) { return G[kind](F[k][0], F[k][1], r, c); }, img = s === 5 && b === 1, words = s === 5 && phone && b === 2;   // phone: the description takes the place of the chart
    var rows = s === 4 && b ? 1 : 3, far = s < 4 ? 'vdb' : s === 4 ? 'table' : words ? 'docs' : 'odds', mid = s < 2 ? '' : s < 4 ? 'gate' : img ? 'model' : 'vdb';
    var O = { app: g('app', 'app'), dan: g('person', 'dan'), mod: g('model', 'mod'), far: far === 'odds' ? G.odds(F.far[0], F.far[1], 3, 1.4, 'U') : g(far, 'far', 3, 3) };
    if (mid) O.mid = g(mid, 'mid');
    if (s === 3 && at(3)) O.low = g('table', 'low', 3, 3);
    if (s === 5 && at(1) && !phone) O.low = g('docs', 'low');
    var N = { app: 'Bill app', dan: 'Daniel', mod: 'Model', far: s === 0 ? 'Search' : s < 4 ? 'Database' : s === 4 ? 'Price page' : words ? 'Description' : 'Chart', mid: s < 4 ? 'Check' : img ? 'Image model' : 'Search', low: s === 3 ? 'Test' : 'Description' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', g1: heads === 'end' ? 3 : 6, g2: 6, variant: HOT[s][b].indexOf(id) >= 0 || words && id === 'gf' ? 'solid' : 'dashed', prefer: 'U' }).svg : ''; };
    var links = link('da', 'dan', 'app') + link('am', 'app', 'mod') + (mid ? link('ag', 'app', 'mid') + (s < 4 ? link('gf', 'mid', 'far') : link('gf', 'far', 'mid', 'end')) : link('af', 'app', 'far')) +
      (s === 3 && phone ? link('gl', 'app', 'low') : s === 5 && now(2) ? link('gl', 'low', 'mid', 'end') : link('gl', 'mid', 'low', s === 3 ? 'both' : 'end'));
    var at0 = function (k, o) { return Object.assign({ x: O[k].x, y: O[k].y, highlight: hi[k] }, o || {}); };
    var drawFar = s === 0 ? D.VectorDB(at0('far', { hit: at(1) ? ['#f3b47f'] : null })) : s < 4 ? D.Cylinder(at0('far', { mat: 'green' })) :
      s === 4 ? D.Table(at0('far', { rows: rows, cols: 3, header: b !== 1, hl: b ? 0 : null })) : words ? D.Docs(at0('far')) : D.Odds(at0('far', { axis: 'U', gap: 1.4, max: 44, bars: [{ label: 'Jun', p: .7, t: '' }, { label: 'Jul', p: 1, t: '' }, { label: 'Aug', p: .8, t: '' }] }));
    var drawMid = !mid ? '' : mid === 'gate' ? D.Gate(at0('mid', { state: s === 2 && b < 2 ? 'closed' : 'open', enter: s === 2 && now(0) })) :
      img ? D.Model(at0('mid', { mat: 'green', glow: true, enter: true })) : D.VectorDB(at0('mid', { hit: s === 5 && at(2) ? ['#f3b47f'] : null }));
    var ents = drawFar + drawMid +
      (O.low ? (s === 3 ? D.Table(at0('low', { rows: 3, cols: 3, status: ['ok', 'bad', 'ok'], enter: true })) : D.Docs(at0('low', { enter: now(1) }))) : '') + D.App(at0('app')) +
      D.Person(at0('dan', { role: 'customer', cut: 'curly', hair: '#3B2A20', shirt: '#4F8088', wears: 'shirt', legs: '#5A5346', skin: 'light', face: phone ? 'right' : 'left' })) +
      D.Model(at0('mod', { mat: s === 0 && at(2) || s === 3 && now(2) ? 'orange' : 'blue', glow: hi.mod }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // the notes of `far` stand above it (the first one is the lowest), all others under the name. line: 0 or 1, for a second note of the same object
    var note = function (k, text, tone, from, line) {
      var o = O[k], half = D.measure(text) * 11.5 * .9 / 10.5 / 2 + 8, x = o.x, y = G.under(o) + 23 * (1 + (line || 0));
      if (k === 'far') y = o.y - (s < 5 ? 40 : words ? 34 : 60) - 23 * (line || 0);
      x = phone ? Math.max(-172 + half, Math.min(164 - half, x)) : Math.max(-214 + half, Math.min(186 - half, x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'How much did I pay for water this year?', 'ask', 0);
      if (at(1)) over += note('far', '4 of 11 payments', 'danger', 1);
      if (at(2)) over += say(F.say, 'You paid $171.', 'bad', 2);
      if (now(0)) go('da', 'q', 'req');
      if (now(1)) { go('af', 'q', 'req'); go('af', 'r', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) { go('am', 'p', 'msg'); go('da', 'a', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += note('far', b < 2 ? 'every payment' : '11 rows fit', b < 2 ? 'violet' : 'mint', b < 2 ? 0 : 2);
      if (at(1)) over += note('mod', 'writes a query', 'violet', 1);
      if (at(2)) over += say(F.ask, 'How much did I pay for water this year?', 'ask', 2) + say(F.say, 'You paid $466.', 'good', 2);
      if (now(0)) go('af', 'q', 'req');
      if (now(1)) { go('am', 'd', 'msg'); go('am', 'q', 'req', { back: true, delay: 1000 }); }
      if (now(2)) { go('af', 'q', 'req'); go('af', 'r', 'back', { back: true, delay: 1000 }); go('da', 'a', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 2) {
      over += b < 1 ? note('mid', 'only reads pass', 'sand', 0) : note('mid', 'DELETE: stopped', 'danger', 1);
      if (at(2)) over += note('far', 'read-only, a few views', 'mint', 2);
      if (at(3)) over += note('far', '2 seconds, 50 rows', 'mint', 3, 1);
      if (now(0)) { go('am', 'q', 'req', { back: true }); go('ag', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) go('ag', 'x', 'poison');
      if (now(2)) { go('ag', 'q', 'req'); go('gf', 'q2', 'req', { delay: 1000 }); }
      if (now(3)) go('gf', 'r', 'back', { back: true });
    }
    if (s === 3) {
      over += b < 1 ? note('far', 'error: no such column', 'danger', 0) : b < 2 ? note('far', 'the query runs', 'mint', 1) : note('far', 'a failed payment counted', 'danger', 2);
      if (now(1)) over += note('mod', 'error + real names', 'violet', 1);
      if (now(2)) over += say(F.say, 'You paid $518.', 'bad', 2);
      if (at(3)) over += note('low', '12 known answers', 'mint', 3);
      if (now(0)) go('gf', 'e', 'poison', { back: true });
      if (now(1)) { go('am', 'e', 'poison'); go('am', 'q', 'req', { back: true, delay: 1000 }); go('gf', 'q2', 'req', { delay: 2000 }); }
      if (now(2)) { go('gf', 'r', 'back', { back: true }); go('da', 'a', 'poison', { back: true, delay: 1000 }); }
      if (now(3)) go('gl', 't', 'msg');
    }
    if (s === 4) {
      over += b < 1 ? note('far', 'a table of prices', 'violet', 0) : b < 2 ? note('far', 'one row: 2 of 10', 'danger', 1) : note('far', 'with header: 10 of 10', 'mint', 2);
      go('gf', 't', b === 1 ? 'poison' : 'msg');
      if (now(2)) go('ag', 'r', 'back', { back: true, delay: 1000 });
    }
    if (s === 5) {
      if (b < 1) over += note('far', '0 characters of text', 'danger', 0);
      if (at(1)) over += note(phone ? (b < 2 ? 'mid' : 'far') : 'low', 'July is the highest', 'mint', phone ? b : 1);
      if (at(2)) over += say(F.ask, 'When did I use the most water?', 'ask', 2) + say(F.say, 'You used the most water in July.', 'good', 2);
      if (now(0)) go('gf', 'x', 'poison');
      if (now(1)) { go('gf', 'p', 'msg'); if (!phone) go('gl', 't', 'back', { delay: 1000 }); }
      if (now(2)) { go(phone ? 'gf' : 'gl', 't', 'msg'); go('ag', 'r', 'msg', { back: true, delay: 1000 }); go('da', 'a', 'back', { back: true, delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Daniel asks the bill app for a total. The search brings four of eleven payments, so the answer is 171 dollars, and it is wrong.', 'The model writes a query, the database reads all rows, and the answer is 466 dollars.', 'A check stands between the app and the database. The database is read-only, shows a few views, and stops after 2 seconds.',
        'An error goes back to the model with the real names. A wrong total of 518 dollars brings no error, and a test with 12 known answers finds it.', 'A price table goes into the search. One row alone gives 2 of 10 right answers, and with its header 10 of 10.', 'A chart has no text. An image model describes it in words, and the search finds the description.'][s] };
  }
  window.LESSON_STAGE = { id: 'w06d9', title: 'RAG beyond text: tables, SQL and images', level: 'Intermediate',
    legend: [['question or query', '#f3b47f'], ['rows or answer', '#9fd28f'], ['text', '#efb041', 1], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.776, "beats": [{"t": 0.5, "d": 4.004, "text": "Daniel asks his bill app: how much did I pay for water this year?"}, {"t": 5.254, "d": 3.818, "text": "The search brings the four closest payments, but eleven payments fit."}, {"t": 9.823, "d": 3.653, "text": "So the model adds only four, and its total is far too small."}], "rule": ["warn", "The trap", "A search brings a sample. A total needs each row that fits."]}, {"dur": 15.946, "beats": [{"t": 0.5, "d": 3.977, "text": "The payments stand in a database, and a query can read all of them."}, {"t": 5.227, "d": 3.617, "text": "The model gets a description of the table, and it writes the query."}, {"t": 9.594, "d": 5.052, "text": "Eleven rows fit, and the database sends back one number: 466."}], "rule": ["insight", "Key idea", "The model writes the query, and the database adds the rows."]}, {"dur": 19.636, "beats": [{"t": 0.5, "d": 5.037, "text": "A model also makes mistakes, so code reads each query before it runs."}, {"t": 6.287, "d": 2.985, "text": "A query that deletes payments stops at this check."}, {"t": 10.022, "d": 4.367, "text": "Behind it, the database itself is read-only and shows only a few views."}, {"t": 15.139, "d": 3.196, "text": "A last limit stops each query after two seconds."}], "rule": ["tip", "Rule", "A rule in the prompt is a request. Put the walls into code and into the database."]}, {"dur": 20.493, "beats": [{"t": 0.5, "d": 4.867, "text": "Sometimes the database sends an error, for example for a wrong column name."}, {"t": 6.117, "d": 4.405, "text": "The error goes back to the model with the real names, and the next query runs."}, {"t": 11.272, "d": 3.172, "text": "But a wrong total brings no error, so nobody warns Daniel."}, {"t": 15.194, "d": 3.999, "text": "A small test finds it: questions with known answers, and the rows compared."}], "rule": ["warn", "The trap", "The worst query runs, and its number is wrong."]}, {"dur": 16.713, "beats": [{"t": 0.5, "d": 4.356, "text": "Some answers stand in a table on a page, such as the price of water."}, {"t": 5.606, "d": 5.507, "text": "One row alone does not say what its numbers mean: two of ten answers are right."}, {"t": 11.863, "d": 3.55, "text": "With the header above the row, all ten are right."}], "rule": ["tip", "Tip", "Keep a table in one piece, or repeat its header in each piece."]}, {"dur": 14.262, "beats": [{"t": 0.5, "d": 3.878, "text": "The water bill also has a chart, and a chart has no text to search."}, {"t": 5.128, "d": 3.25, "text": "A model that reads images describes the chart in words."}, {"t": 9.128, "d": 3.834, "text": "Now the search finds this description, and Daniel gets his answer."}], "rule": ["next", "Start here", "Start with descriptions. Search page images only when your own test shows the need."]}]} };
  window.LESSON_STAGE = keep;
})();
