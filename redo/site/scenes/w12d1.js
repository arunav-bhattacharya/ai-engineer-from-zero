/* w12d1 · Pick and scope the project: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w12d1.tour.json). The helper is the hub, and Zoe (`who`) builds it. The upper left (`doc`), the lower left (`low`) and
   the lower right (`right`) show what the step adds: the reviewer, the jobs, the chain of steps, the two pages, the numbers, the data. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var FORM = {
    wide: { viewBox: [-248, -204, 492, 360], hub: [0, -28], who: [148, -102], doc: [-126, -91], low: [-126, 35], right: [126, 35], ask: [-126, -170, 170, 'bl'] },
    phone: { viewBox: [-188, -200, 372, 384], hub: [0, -10], who: [124, -72], doc: [-112, -66], low: [-112, 46], right: [112, 46], ask: [-100, -146, 170, 'bl'] }
  };
  var STEPS = ['What a reviewer looks for', 'Three jobs from old parts', 'Small on purpose', 'Two pages before code', 'A number for each metric', 'Fake data only', 'How much scope, and dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 4, 4, 4, 4, 4, 3];
  var ORDER = ['doc', 'who', 'hub', 'low', 'right'], GEO = { Layers: 'slab', Fake: 'table' }, NAMEDY = { Odds: -18 };
  var ALWAYS = { who: ['Person', 'Zoe', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }], hub: ['App', 'Bill helper', {}] };
  // the three levels of the numbers: three slabs, one above the other
  var DRAW = { Layers: function (o) { return [28, 14, 0].map(function (d, i) { return D.Slab({ x: o.x, y: o.y + d, a: o.a, t: 6, mat: ['purple', 'blue', 'slab'][i], highlight: o.highlight && !i, enter: o.enter }); }).join(''); } };
  // the fake data: first the papers, then the table of bills
  DRAW.Fake = function (o) { return o.both ? D.Table({ x: o.x, y: o.y, rows: 4, cols: 3, highlight: o.highlight }) : D.Docs({ x: o.x, y: o.y, highlight: o.highlight, enter: o.enter }); };
  var hw = ['hw', 'who', 'hub'], TOP = [0, -40];
  var MAP = [
    { doc: ['Person', 'Hiring manager', { role: 'manager', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: 'medium' }], low: ['Table', 'Numbers', { rows: 4, cols: 3, status: ['ok', 'ok', 'bad', 'ok'] }, [4, 3], 1], right: ['Ledger', 'What broke', { rows: 4 }, [], 2],
      links: [hw, ['dh', 'doc', 'hub'], ['lh', 'low', 'hub'], ['rh', 'right', 'hub']], hot: [['dh'], ['lh'], ['rh'], ['dh']], hi: [['doc'], ['low'], ['right'], ['hub']],
      notes: [[0, 'doc', 'a few minutes', 'sand', 0], [1, 'low', 'score, cost, speed', 'mint'], [2, 'right', 'and the repair', 'mint'], [3, 'hub', 'one call: too little', 'danger']],
      go: [[['dh', 'req']], [['lh', 'msg']], [['rh', 'msg']], [['dh', 'req']]],
      label: 'A hiring manager looks at the project for a few minutes. They want numbers, and a story of what broke and how Zoe repaired it. One model call alone proves little.' },
    { doc: ['Docs', 'Policy papers', {}], low: ['Table', 'Bills', { rows: 4, cols: 3 }, [4, 3], 2], right: ['Gate', 'Payment', function (b) { return { state: 'closed' }; }, [], 3],
      links: [hw, ['dh', 'doc', 'hub'], ['lh', 'low', 'hub'], ['rh', 'hub', 'right']], hot: [['hw'], ['dh'], ['lh'], ['rh']], hi: [['hub'], ['doc'], ['low'], ['right']],
      notes: [[0, 'hub', 'three jobs', 'violet', 0], [1, 'doc', '1: answer', 'violet', null, TOP, TOP], [2, 'low', '2: look up', 'violet'], [3, 'right', '3: ask, then pay', 'violet']],
      go: [[['hw', 'req']], [['dh', 'msg']], [['lh', 'msg']], [['rh', 'req']]],
      label: 'The helper has three jobs. It answers from the policy papers, it looks up bills, and it prepares one payment that a person must approve.' },
    { doc: ['Docs', 'First plan', {}], low: ['Gate', 'One write action', { state: 'closed' }, [], 3], right: ['Odds', 'Turns that work', function (b, phone) { return { axis: 'U', gap: 1.6, max: phone ? 26 : 40, pct: false, pick: b === 1 ? 1 : b > 1 ? 2 : -1, bars: [['1', .95], ['3', .86], ['12', .54]].map(function (q, i) { return { label: q[0], p: i <= b ? q[1] : 0, t: '' }; }) }; }, [3, 1.6, 'U'], 1],
      links: [hw, ['dh', 'doc', 'hub'], ['lh', 'hub', 'low'], ['rh', 'right', 'hub']], hot: [['dh'], ['rh'], ['rh'], ['lh']], hi: [['doc'], ['right'], ['right'], ['low']],
      notes: [[0, 'doc', '5 agents, voice', 'danger', null, TOP, TOP], [1, 'right', '3 steps: 86%', 'sand', 1], [2, 'right', '12 steps: 54%', 'danger'], [3, 'hub', 'three jobs', 'mint']],
      go: [[['dh', 'poison']], [['rh', 'msg']], [['rh', 'poison']], [['lh', 'req']]],
      label: 'The first plan has five agents and a voice. Bars show the share of turns that work: 95 percent with one step, 86 percent with three steps, 54 percent with twelve steps. So Zoe keeps three jobs and one write action.' },
    { doc: ['Table', 'SQL query', { rows: 4, cols: 3 }, [4, 3]], low: ['Form', 'Canvas', { rows: [{}, {}, {}, {}] }, [], 1], right: ['Form', 'Scope', function (b) { return { rows: ['jobs', 'numbers', 'out'].map(function (t) { return { label: t, mark: b > 2 ? 'ok' : '' }; }) }; }, [], 2],
      links: [hw, ['dh', 'doc', 'hub'], ['lh', 'low', 'hub'], ['rh', 'right', 'hub']], hot: [['dh'], ['lh'], ['rh'], ['rh']], hi: [['doc'], ['low'], ['right'], ['right']],
      notes: [[0, 'doc', 'is this enough?', 'ask', 0, TOP, TOP], [1, 'low', 'nine short fields', 'violet'], [2, 'right', 'and what is out', 'violet', 2], [3, 'right', 'script: pass', 'mint']],
      go: [[['dh', 'req']], [['lh', 'msg']], [['rh', 'msg']], [['rh', 'back']]],
      label: 'Zoe asks if a query is enough. Then she fills in a canvas with nine fields. The canvas becomes a scope, and a script checks the scope before she writes code.' },
    { doc: ['Stopwatch', 'Speed', function (b) { return { value: b ? .3 : .75 }; }], low: ['Layers', 'Three levels', function (b, phone) { return { a: phone ? 42 : 52 }; }, function (phone) { return [phone ? 42 : 52, 34]; }, 2], right: ['Gate', 'Payment', { state: 'closed' }, [], 3],
      links: [hw, ['dh', 'doc', 'hub'], ['lh', 'low', 'hub'], ['rh', 'hub', 'right']], hot: [['dh'], ['dh'], ['lh'], ['rh']], hi: [['doc'], ['doc'], ['low'], ['right']],
      notes: [[0, 'doc', '"fast": no test', 'danger', 0, TOP, TOP], [1, 'doc', 'under 4 seconds', 'mint', null, TOP, TOP], [2, 'low', 'result, use, model', 'violet'], [3, 'right', 'without a yes: 0', 'mint']],
      go: [[['dh', 'poison']], [['dh', 'msg']], [['lh', 'msg']], [['rh', 'req']]],
      label: 'A plan that says fast cannot fail a test. Under 4 seconds can. Zoe sets numbers at three levels, and the number of payments without a yes must stay at zero.' },
    { doc: ['Vault', 'Real data', {}], low: ['Fake', function (b) { return b > 1 ? 'Fake bills' : 'Fake papers'; }, function (b) { return { both: b > 1 }; }, [4, 3], 1], right: ['Card', 'Test card', { last4: '4242' }, [], 3],
      links: [hw, ['lh', 'low', 'hub'], ['rh', 'right', 'hub']], hot: [[], ['lh'], ['lh'], ['rh']], hi: [['doc'], ['low'], ['low'], ['right']],
      notes: [[0, 'doc', 'keep it out', 'danger', null, TOP, TOP], [1, 'low', 'made up', 'violet', 1], [2, 'low', 'same in each run', 'mint'], [3, 'right', 'only 4 digits', 'mint']],
      go: [[], [['lh', 'msg']], [['lh', 'msg']], [['rh', 'msg']]],
      label: 'The real data stays out, with no line to the helper. The papers, the users and the bills are made up, and only four digits of a test card go in.' },
    { doc: ['Docs', 'One sentence', {}], low: ['Form', 'Scope', { rows: [{ label: 'jobs', mark: 'ok' }, { label: 'numbers', mark: 'ok' }, { label: 'out', mark: 'ok' }] }, [], 1], right: ['Gate', 'Guardrails', { state: 'closed' }, [], 2],
      links: [hw, ['dh', 'doc', 'hub'], ['lh', 'low', 'hub'], ['rh', 'hub', 'right']], hot: [['dh'], ['lh'], ['rh']], hi: [['doc'], ['low'], ['right']],
      notes: [[0, 'doc', 'a try of one day', 'mint', null, TOP, TOP], [1, 'low', 'others wait', 'violet'], [2, 'right', 'money, private data', 'sand']],
      go: [[['dh', 'msg']], [['lh', 'msg']], [['rh', 'req']]],
      label: 'A try of one day needs one sentence. A feature that others wait for needs the scope. Money or private data also need guardrails and a person who says yes.' }
  ];
  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var M = MAP[s], F0 = FORM[phone ? 'phone' : 'wide'], F = Object.assign({}, F0, (F0.move || {})[s]), hi = {}, O = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    M.hi[b].forEach(function (k) { hi[k] = true; });
    // an object: [kind, name, what it shows (or a function of the beat), the numbers of its outline, its first beat]
    var spec = {}; ORDER.forEach(function (k) { var c = M[k] || ALWAYS[k]; if (c && at(c[4] || 0)) spec[k] = c; });
    var keys = ORDER.filter(function (k) { return spec[k]; });
    keys.forEach(function (k) { O[k] = G[GEO[spec[k][0]] || spec[k][0].toLowerCase()].apply(null, F[k].concat(typeof spec[k][3] === 'function' ? spec[k][3](phone) : spec[k][3] || [])); });
    var links = M.links.map(function (l) { return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: M.hot[b].indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg : ''; }).join('');
    var ents = keys.map(function (k) {
      var c = spec[k], o = typeof c[2] === 'function' ? c[2](b, phone) : c[2];
      return (DRAW[c[0]] || D[c[0]])(Object.assign({ x: F[k][0], y: F[k][1], highlight: hi[k], enter: !!c[4] && now(c[4]) }, c[0] === 'Person' ? { face: F[k][0] < F.hub[0] ? 'right' : 'left' } : {}, c[0] === 'Model' ? { glow: hi[k] } : {}, o));
    }).join('');
    var spot = function (k) { return G.under(O[k]) + (NAMEDY[spec[k][0]] || 0); };
    var over = keys.map(function (k) { return P({ x: O[k].x, y: spot(k), text: typeof spec[k][1] === 'function' ? spec[k][1](b) : spec[k][1], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], half = function (t) { return (D.measure(t) * 11.5 * .9 / 10.5 + 16) / 2; };
    // a note: [first beat, object, text, tone, last beat, place, place on the phone]. place: under the name, or [dx, dy] from the object
    (M.notes || []).forEach(function (q) {
      if (!at(q[0]) || q[4] != null && b > q[4]) return;
      var o = O[q[1]], pl = phone ? q[6] : q[5], x = o.x + (pl ? pl[0] : 0), y = pl ? o.y + pl[1] : spot(q[1]) + 23, h = half(q[2]), V = phone ? FORM.phone.viewBox : FORM.wide.viewBox;
      x = Math.max(V[0] + 10 + h, Math.min(V[0] + V[2] - 10 - h, x));
      over += '<g class="' + (now(q[0]) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q[2], tone: q[3] }) + '</g>';
    });
    // a bubble: [first beat, place, text, tone, last beat]
    (M.says || []).forEach(function (q) {
      if (!at(q[0]) || q[4] != null && b > q[4]) return;
      var w = F[q[1]]; over += S({ x: w[0], y: w[1], text: q[2], tone: q[3], tail: w[3], max: w[2], hold: phone, enter: now(q[0]) });
    });
    // the dots: [link, kind, delay, back]
    (M.go[b] || []).forEach(function (q, i) { pk += K({ id: 'p' + i, kind: q[1] }); anims.push([q[0], 'p' + i, { duration: 1000, delay: q[2] || 0, back: !!q[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + M.label };
  }
  window.LESSON_STAGE = { id: 'w12d1', title: 'Pick and scope the project', level: 'Intermediate',
    legend: [['question or action', '#f3b47f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
