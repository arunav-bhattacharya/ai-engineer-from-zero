/* w09d11 · A2A: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w09d11.tour.json).
   The coordinator is the hub: Kate -(-V)-> coordinator; the place `in` (MCP tool, Agent Card, task, billing agent, time limit) -(-U)-> coordinator
   -(-U)-> help agent of another team -(-U)-> its docs; in step 4 the user bills stand at `low`. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -210, 492, 384], hub: [34, 0], who: [146, -56], in: [146, 56], near: [-64, -49], far: [-190, -112], low: [-176, 7],
      ask: [84, -178, 150, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -210, 360, 424], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -83], far: [-112, -139], low: [112, -139],
      ask: [-104, 6, 112, 'bl'], bot: [-2, 172, 104, 'tl'] }
  };
  var STEPS = ['Another team owns the agent', 'Read the Agent Card', 'One task, start to end', 'Wrap your own agent, and share it', 'Tokens and timeouts', 'When to use A2A, and dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var LINKS = [['wh', 'who', 'hub'], ['hi', 'hub', 'in'], ['hn', 'hub', 'near'], ['nf', 'near', 'far'], ['nl', 'near', 'low']], ORDER = ['far', 'low', 'near', 'hub', 'who', 'in'];
  var ABOVE = { bot: 44, docs: 32, ledger: 32 };   // from the middle of an object to the note above it
  var GEO = Object.assign({}, G, { bot: G.person, kate: G.person });
  var DRAW = {
    app: D.App, form: D.Form, ledger: D.Ledger, tool: D.Tool, docs: D.Docs, stopwatch: D.Stopwatch,
    bot: function (o, ph) { return D.Person(Object.assign(o, { role: 'bot', face: 'right' })); },
    kate: function (o, ph) { return D.Person(Object.assign(o, { role: 'customer', cut: 'long', hair: '#B9956C', shirt: '#46536E', legs: '#2A3350', skin: 'light', wears: 'shirt', face: ph ? 'right' : 'left' })); }
  };
  var r = function (label, mark) { return { label: label, mark: mark }; }, form = function (name, rows) { return { kind: 'form', name: name, rows: rows }; };
  var TEAM = { hub: { kind: 'app', name: 'Coordinator' }, who: { kind: 'kate', name: 'Kate' }, near: { kind: 'bot', name: 'Help agent' }, far: { kind: 'docs', name: 'Help docs', count: 3 } };
  var team = function (more) { return Object.assign({}, TEAM, more); }, BILL = { kind: 'bot', name: 'Billing agent' };
  var ASK = 'Is there a fee if I pay by debit card?';
  var BEATS = [
    [{ obj: team({ in: { kind: 'tool', name: 'MCP tool' } }), hi: ['who'], hot: ['wh'], say: { ask: [ASK, 'ask'] }, go: [['wh', 'req']] },
      { hi: ['in'], hot: ['hi'], notes: { in: ['a second or two', 'mint'] }, go: [['hi', 'msg'], ['hi', 'back', 1000, 1]] },
      { hi: ['near'], notes: { near: ['can take minutes', 'sand'] } },
      { hi: ['near'], hot: ['hn'], notes: { hub: ['speaks A2A', 'violet'] }, go: [['hn', 'req'], ['hn', 'back', 1000, 1]] }],
    [{ obj: team({ in: form('Agent Card', [r('who'), r('skills'), r('login')]) }), hi: ['in'], hot: ['hn', 'hi'], notes: { near: ['serves its card', 'violet'] }, go: [['hn', 'mine', 0, 1], ['hi', 'mine', 1000]] },
      { obj: { in: form('Agent Card', [r('who', 'ok'), r('skills', 'ok'), r('login')]) }, hi: ['in'], hot: ['hi'], notes: { in: ['1 skill: policy', 'mint'] } },
      { obj: { in: form('Agent Card', [r('who', 'ok'), r('skills', 'ok'), r('login', 'ok')]) }, hi: ['in'], hot: ['hi', 'hn'], notes: { hub: ['sends a token', 'violet'] }, go: [['hn', 'req']] }],
    [{ obj: team({ in: form('Task t-81', [r('sent', 'ok'), r('working'), r('done')]) }), hi: ['in'], hot: ['hn', 'hi'], say: { ask: [ASK, 'ask'] }, notes: { in: ['SUBMITTED', 'sand'] }, go: [['hn', 'req'], ['hn', 'mine', 1000, 1], ['hi', 'mine', 2000]] },
      { obj: { in: form('Task t-81', [r('sent', 'ok'), r('working', 'ok'), r('done')]) }, hi: ['far'], hot: ['nf'], notes: { in: ['WORKING', 'violet'], far: ['searches', 'violet'] }, go: [['nf', 'msg'], ['nf', 'back', 1000, 1]] },
      { hi: ['near'], hot: ['hn'], notes: { near: ['needs more', 'sand'], in: ['waits for you', 'sand'] }, go: [['hn', 'req', 0, 1]] },
      { obj: { in: form('Task t-81', [r('sent', 'ok'), r('working', 'ok'), r('done', 'ok')]) }, hi: ['who'], hot: ['hn', 'wh'], say: { bot: ['No. A debit card is free.', 'good'] }, notes: { in: ['COMPLETED', 'mint'], near: null }, go: [['hn', 'back', 0, 1], ['wh', 'back', 1000, 1]] }],
    [{ obj: team({ in: BILL }), hi: ['near'], hot: ['hn'], notes: { near: ['a server around it', 'violet'] }, go: [['hn', 'req']] },
      { hi: ['hub'], hot: ['hn', 'hi'], notes: { hub: ['one new import', 'violet'], in: ['no change', 'mint'] }, go: [['hi', 'msg']] },
      { hi: ['far'], hot: ['nf'], notes: { far: ['on the card: yes', 'mint'] }, go: [['nf', 'msg'], ['nf', 'back', 1000, 1]] },
      { obj: { low: { kind: 'ledger', name: 'User bills', rows: 6 } }, hi: ['low'], notes: { low: ['out of reach', 'danger'] } }],
    [{ obj: team({ in: { kind: 'stopwatch', name: 'Time limit', value: .1 } }), hi: ['near'], hot: ['hn'], notes: { near: ['checks each token', 'violet'] }, go: [['hn', 'req']] },
      { obj: { in: { kind: 'stopwatch', name: 'Time limit', value: .95 } }, hi: ['in'], hot: ['hi'], notes: { in: ['time is up', 'danger'], hub: ['stops its wait', 'sand'] } },
      { hi: ['near'], hot: ['hn', 'nf'], notes: { near: ['same work twice', 'danger'] }, go: [['hn', 'poison'], ['nf', 'msg', 0], ['nf', 'poison', 1000]] },
      { hi: ['hub'], hot: ['hn'], notes: { hub: ['asks: GetTask', 'mint'] }, go: [['hn', 'req'], ['hn', 'back', 1000, 1]] }],
    [{ obj: team({ in: BILL }), hi: ['near'], hot: ['hn'], notes: { hub: ['a token, a card', 'sand'], near: ['a server, a log', 'sand'] }, go: [['hn', 'req']] },
      { hi: ['near'], hot: ['hn'], notes: { near: ['another team: A2A', 'mint'], hub: null }, go: [['hn', 'req'], ['hn', 'back', 1000, 1]] },
      { hi: ['in'], hot: ['hi'], notes: { in: ['a function', 'mint'] }, go: [['hi', 'msg'], ['hi', 'back', 1000, 1]] }]
  ];
  var SEEN = ['Kate asks the coordinator about a card fee. A tool answers in a second or two. The help agent belongs to another team and can take minutes, and A2A connects the two agents.',
    'The coordinator reads the Agent Card of the help agent: who it is, its skills and the login.',
    'A task moves from sent to working to done. It can wait for input. At the end, Kate gets the answer.',
    'A small server stands around the help agent. It can search the docs, and the bills of the users are out of its reach.',
    'The help agent checks each token. The coordinator stops its wait at the time limit, but the first task goes on, and the retry does the same work twice.',
    'A2A fits the help agent of another team. The billing agent in the same program needs only a function call.'];

  // One beat: hi (blue highlight), hot (solid links), notes {place: [text, tone] or two of them}, ask and bot (bubbles), go (dots on links).
  // Notes and bubbles stay until the step ends or until a later beat gives the same place a new one.
  function state(s, b, key) { var r = {}; for (var i = 0; i <= b; i++) { var m = BEATS[s][i][key] || {}; Object.keys(m).forEach(function (k) { r[k] = { v: m[k], from: i }; }); } return r; }

  function scene(s, b, phone) {
    var NBS = BEATS[s].length; if (b == null || b >= NBS) b = NBS - 1;
    var F = FORM[phone ? 'phone' : 'wide'], T = BEATS[s][b], obj = state(s, b, 'obj'), notes = state(s, b, 'notes'), says = state(s, b, 'say'), O = {}, N = {}, pk = '', anims = [];
    var hi = function (k) { return (T.hi || []).indexOf(k) >= 0; };
    Object.keys(obj).forEach(function (k) { if (obj[k].v) { var v = obj[k].v, p = F[k]; N[k] = v; O[k] = GEO[v.kind](p[0], p[1]); } });
    var links = LINKS.map(function (l) { return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: 'both', variant: (T.hot || []).indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: phone ? 'V' : 'U' }).svg : ''; }).join('');
    var draw = function (k) { var v = N[k], first = obj[k].from; return DRAW[v.kind](Object.assign({}, v, { x: O[k].x, y: O[k].y, highlight: hi(k), enter: first > 0 && first === b && !(state(s, b - 1, 'obj')[k] || {}).v }), phone); };
    var ents = ORDER.filter(function (k) { return O[k]; }).map(draw).join('');
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k].name, tone: hi(k) ? 'mint' : 'plain' }); }).join('');
    var wide = function (t) { return D.measure(t) * 11.5 * .9 / 10.5 + 16; };
    Object.keys(notes).forEach(function (k) {
      if (!notes[k].v || !O[k]) return;
      (typeof notes[k].v[0] === 'string' ? [notes[k].v] : notes[k].v).forEach(function (t, i) {
        var o = O[k], w = wide(t[0]), x = o.x, y = G.under(o) + 23 * (1 + i), kind = N[k].kind;
        if (k === 'far' || phone && (k === 'near' || k === 'low')) y = o.y - (ABOVE[kind] || 40) - 23 * i;   // the note of an upper object stands above it
        over += '<g class="' + (notes[k].from === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: t[0], tone: t[1] }) + '</g>';
      });
    });
    Object.keys(says).forEach(function (k) { var v = says[k].v, w = F[k]; if (v) over += S({ x: w[0], y: w[1], text: v[0], tone: v[1], tail: w[3], max: w[2], hold: phone, enter: says[k].from === b }); });
    (T.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + SEEN[s] };
  }

  window.LESSON_STAGE = { id: 'w09d11', title: 'A2A: agents talking to agents (with Google ADK)', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['call', '#efb041', 1], ['card or task', '#b79ce6'], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: BEATS.map(function (b) { return b.length; }), scene: scene };
})();
