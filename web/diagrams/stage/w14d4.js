/* w14d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d4 · Concept drill: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The drill loop is a diamond: the card deck -(U)-> you -(V)-> the check (a scorecard of core points) -(-U)-> the miss log
   -(-V)-> back to the deck. The stopwatch -(V)-> you times each answer.
   On the right, one topic pair on one U line shows what the answer is about: the transformer (a model chip) -(U)-> the
   KV cache (a GPU), the temperature gate -(U)-> the Claude API, a lens on weak answers, and your code -(U)-> a payments API.
   The two groups mirror each other about the stage centre line x = -28: the diamond is centred on (-168, -28), each
   topic pair on (112, -28), where the lone lens stands. Notes stand in two columns at x = -28 ± 245.
   Numbers: Llama 3 8B needs 128 KiB of KV cache per token (2 x 32 layers x 8 KV heads x 128 x 2 bytes), so one request
   of 128k tokens needs 16 GiB. API version 2026-10-21 of Claude returns a 400 error for temperature.
   All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    deck: G.docs(-280, -28), you: G.person(-168, 28), check: G.form(-56, -28), log: G.ledger(-168, -84),
    clock: G.stopwatch(-280, 84),
    a: { x: 56, y: -56 }, b: { x: 168, y: 0 }
  };
  var TOPIC = {
    2: { a: G.model(56, -56), b: G.gpu(168, 0), an: 'transformer: 32 blocks', bn: 'KV cache' },
    3: { a: G.gate(56, -56), b: G.model(168, 0), an: 'temperature', bn: 'Claude API' },
    4: { a: G.lens(112, -28), an: 'your answer, read closely' },
    5: { a: G.app(56, -56), b: G.server(168, 0), an: 'your retry code', bn: 'payments API' }
  };
  var STEPS = [
    { t: 'Recall first, then check', short: 'Four moves in a minute', sec: 0 },
    { t: 'Four moves in a minute', short: 'Two internals answers', sec: 1 },
    { t: 'Two internals answers', short: 'Stale facts', sec: 2 },
    { t: 'Stale facts', short: 'Where answers go wrong', sec: 3 },
    { t: 'Where answers go wrong', short: 'Your backend years', sec: 4 },
    { t: 'Your backend years', short: '', sec: 5 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script
  var UP = { log: 1, check: 1 };  // names above (so the left lists keep to one row: the name of the log sits under row 1)

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  function left(items, on, from) { return list(-273, -160, items, on, from); }
  function right(items, on, from) { return list(217, -160, items, on, from); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  var NAMES = { deck: 'the cards', you: 'you', check: 'core points', log: 'misses', clock: '60 seconds' };
  var LOOP = [['deck', 'you'], ['you', 'check'], ['check', 'log'], ['log', 'deck'], ['clock', 'you']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = {}, dim = {};
    var H = function (ks) { ks.forEach(function (k) { hi[k] = true; }); };
    if (s === 0) H([['deck', 'you'], ['check'], ['log', 'deck']][b]);
    if (s === 1) H([['clock'], ['you'], ['check']][b]);
    if (s === 2) { dim.log = dim.deck = true; H([['a'], ['b'], ['b']][b]); }
    if (s === 3) { dim.log = dim.deck = dim.clock = true; H([['you'], ['a', 'b'], ['check']][b]); }
    if (s === 4) { dim.deck = dim.clock = true; H([['a', 'check'], ['a'], ['log']][b]); }
    if (s === 5) { dim.log = dim.deck = dim.clock = true; H([['you'], ['a', 'b'], ['you']][b]); }
    var tp = TOPIC[s];
    var L = {};
    LOOP.forEach(function (c) {
      var id = c[0] + c[1];
      L[id] = D.Connect(O[c[0]], O[c[1]], { id: id, variant: dim[c[0]] || dim[c[1]] ? 'dashed' : 'solid' });
    });
    if (tp && tp.b) L.ab = D.Connect(tp.a, tp.b, { id: 'ab', variant: s === 3 && b < 2 ? 'cut' : 'solid' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Ledger({ x: O.log.x, y: O.log.y, rows: s === 0 && at(2) ? 7 : 5, highlight: hi.log, dim: dim.log }) +
      D.Docs({ x: O.deck.x, y: O.deck.y, count: s === 1 ? 24 : null, highlight: hi.deck, dim: dim.deck }) +
      D.Form({ x: O.check.x, y: O.check.y, rows: [{ label: 'define', mark: s === 1 && at(1) ? 'ok' : null },
        { label: 'why', mark: s === 1 && at(1) ? 'ok' : null }, { label: 'number', mark: s === 1 && at(2) ? 'ok' : s === 4 ? 'bad' : null },
        { label: 'trade', mark: s === 1 && at(2) ? 'ok' : null }], highlight: hi.check, dim: dim.check }) +
      D.Stopwatch({ x: O.clock.x, y: O.clock.y, value: s === 1 ? [.25, .6, .95][b] : .3, highlight: hi.clock, dim: dim.clock }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'student', face: 'right', highlight: hi.you, dim: dim.you });
    if (s === 2) ents += D.Model({ x: tp.a.x, y: tp.a.y, label: 'LLM', highlight: hi.a }) +
      D.Gpu({ x: tp.b.x, y: tp.b.y, memory: [{ f: .5, mat: 'purple' }, { f: at(2) ? .9 : at(1) ? .6 : .5, mat: 'yellow' }], highlight: hi.b });
    if (s === 3) ents += D.Gate({ x: tp.a.x, y: tp.a.y, state: 'closed', highlight: hi.a }) + D.Model({ x: tp.b.x, y: tp.b.y, label: 'Claude', highlight: hi.b });
    if (s === 4) ents += D.Lens({ x: tp.a.x, y: tp.a.y, highlight: hi.a });
    if (s === 5) ents += D.App({ x: tp.a.x, y: tp.a.y, highlight: hi.a }) + D.Server({ x: tp.b.x, y: tp.b.y, highlight: hi.b });
    var over = Object.keys(NAMES).map(function (k) {
      if (dim[k]) return '';
      var tone = hi[k] ? 'mint' : 'plain', o = O[k];
      if (k === 'clock') return P({ x: o.x - 66, y: o.y + 18, text: NAMES[k], tone: tone });
      return P({ x: o.x, y: UP[k] ? o.y - 40 : G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    if (tp) {
      over += P({ x: tp.a.x, y: tp.a.y - 42, text: tp.an, tone: hi.a ? 'mint' : 'plain' });
      if (tp.b) over += P({ x: tp.b.x, y: G.under(tp.b), text: tp.bn, tone: hi.b ? 'mint' : 'plain' });
    }
    var m = mover();
    if (s === 0) {
      if (now(0)) m.go('deckyou', 'c', 'req');
      if (at(1)) over += enterG(now(1), D.Say({ x: -300, y: 132, text: 'A token is a piece of a word…', from: 'person', tail: 'tr', max: 220 }));
      if (now(1)) m.go('youcheck', 'y', 'mine');
      if (at(2)) over += left([['a miss comes back first', 'sand']], now(2)) + right([['learn the core of each answer', 'violet']], now(2));
      if (now(2)) { m.go('checklog', 'r', 'back'); m.go('logdeck', 'r2', 'back', { delay: 1100 }); }
    }
    if (s === 1) {
      over += right([['1. define it · 2. why it matters', 'violet']], now(0));
      if (now(0)) m.go('clockyou', 't', 'req');
      if (at(1)) { over += right([['3. one number · 4. the trade-off', 'violet']], now(1), 1); }
      if (now(1)) m.go('youcheck', 'y', 'mine');
      if (at(2)) over += left([['semantic cache answer: 66 words', 'mint']], now(2));
    }
    if (s === 2) {
      over += right([['attention · MLP · residual · norm · RoPE', 'violet']], now(0));
      if (now(0)) m.go('ab', 'k', 'req');
      if (at(1)) over += P({ x: tp.b.x + 96, y: tp.b.y + 4, text: '128 KiB a token', tone: 'sand' });
      if (at(2)) over += right([['one 128k request: 16 GiB', 'danger']], now(2), 1) + left([['PagedAttention · sliding window', 'mint']], now(2));
      if (now(1)) m.go('ab', 'k', 'mine');
    }
    if (s === 3) {
      over += enterG(now(0), D.Say({ x: -300, y: 132, text: 'Set temperature to 0.', from: 'person', tail: 'tr', max: 220 }));
      if (at(1)) over += right([['temperature: 400 error', 'danger'], ['effort: how hard it works', 'mint']], now(1));
      if (now(1)) m.go('ab', 'q', 'req');
      if (at(2)) over += left([['structured output · validation · evals', 'mint']], now(2));
    }
    if (s === 4) {
      over += left([['no production effect · no number', 'danger']], now(0));
      if (at(1)) over += right([['a framework name · false certainty', 'danger']], now(1));
      if (at(2)) over += right([['a stale fact: check the date', 'danger']], now(2), 1);
      if (now(2)) m.go('checklog', 'r', 'back');
    }
    if (s === 5) {
      over += left([['a model in the middle of a backend', 'sand']], now(0));
      if (at(1)) over += right([['retries · keys · Temporal · traces', 'violet']], now(1));
      if (now(1)) { m.go('ab', 'w', 'req'); m.go('ab', 'w2', 'req', { delay: 1300 }); }
      if (at(2)) over += P({ x: tp.b.x, y: G.under(tp.b) + 26, text: 'same key: one charge', tone: 'mint' }) +
        right([['patterns only, no internal names', 'mint']], now(2), 1);
    }
    return { links: links, ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A drill loop on an isometric floor: you draw a card from the deck, answer it out loud against a stopwatch, check it against the core points, and log each miss, which goes back to the deck. On the right, the topic of each step: a model and its KV cache on a GPU, a closed temperature gate in front of the Claude API, a lens on weak answers, and retry code in front of a payments API.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var how = s === 0 ? [['From memory, out loud', 'good'], ['Then check the back', 'good'], ['Misses come back first', 'good']][b]
      : ['Recall first, then check', 'good'];
    var len = s === 0 ? ['No limit yet', 'warn'] : s === 1 ? [['About one minute', 'good'], ['Four moves', 'good'], ['Four moves, one number', 'good']][b]
      : ['One minute, four moves', 'good'];
    var fresh = s < 3 ? ['Not checked yet', 'warn'] : s === 3 ? [['"Temperature 0" is stale', 'bad'], ['Checked: no temperature', 'good'], ['Checked: current facts', 'good']][b]
      : ['Checked: current facts', 'good'];
    return [['How do you practice?', how[0], how[1]], ['How long is an answer?', len[0], len[1]], ['Is each fact current?', fresh[0], fresh[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w14d4', title: 'Concept drill', level: 'Intermediate',
    legend: [['a card', '#f3b47f'], ['your answer', '#b79ce6'], ['a result', '#9fd28f']],
    viewBox: [-468, -193, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.224, "beats": [{"t": 0.5, "d": 6.717, "text": "Today is practice, with no new material. You draw a card, and you answer it out loud, from memory."}, {"t": 7.967, "d": 5.245, "text": "Only then do you check the back. Recall is what makes answers come fast under pressure."}, {"t": 13.962, "d": 6.962, "text": "A miss goes to the log, and it comes back first next time. Learn the core of each answer, never its exact words."}], "rule": ["insight", "Key idea", "Recall builds speed under pressure."]}, {"dur": 15.65, "beats": [{"t": 0.5, "d": 3.197, "text": "Most concept answers fit into one minute, with four moves."}, {"t": 4.447, "d": 5.023, "text": "Define it in one plain sentence. Then say why it matters in production."}, {"t": 10.22, "d": 4.13, "text": "Give one number. Then name the trade-off, or what you measure."}], "rule": ["tip", "Tip", "One number shows that you measured it."]}, {"dur": 33.204, "beats": [{"t": 0.5, "d": 8.249, "text": "First: walk me through a transformer. Attention lets each token read the earlier tokens, and the MLP works on each token alone."}, {"t": 9.499, "d": 9.609, "text": "Second: the KV cache keeps a key and a value for every earlier token. On Llama 3 8B, it needs 128 KiB per token."}, {"t": 19.858, "d": 12.046, "text": "Llama 3.1 8B has the same shape, so one request of 128k tokens needs 16 GiB. PagedAttention, sliding windows and FlashAttention cut the cost."}], "rule": ["insight", "Key idea", "On Llama 3.1 8B, one request of 128k tokens needs 16 GiB of cache."]}, {"dur": 20.998, "beats": [{"t": 0.5, "d": 4.461, "text": "Many prep guides still say: set temperature to 0 for repeatable output."}, {"t": 5.711, "d": 6.551, "text": "The current Claude API rejects temperature with a 400 error. Effort sets how hard the model works."}, {"t": 13.012, "d": 6.686, "text": "Repeatable behavior comes from structured outputs, validation and evals. Also, MCP is now stateless."}], "rule": ["warn", "Watch out", "Check the date of every prep guide."]}, {"dur": 21.588, "beats": [{"t": 0.5, "d": 4.768, "text": "A weak answer gives a definition with no production effect, or no number at all."}, {"t": 6.018, "d": 6.195, "text": "Other weak answers name a framework in place of a mechanism, or claim certainty about how a model behaves."}, {"t": 12.962, "d": 7.326, "text": "The last failure is a stale fact. Each failure has a simple fix: add the effect, the number or the date."}], "rule": ["warn", "Watch out", "A definition alone tells the interviewer nothing."]}, {"dur": 19.476, "beats": [{"t": 0.5, "d": 3.32, "text": "Some concept questions are backend questions with a model in the middle."}, {"t": 4.569, "d": 6.557, "text": "Retries with jittered backoff, idempotency keys, durable runs in Temporal, and traces with a span per call."}, {"t": 11.876, "d": 6.3, "text": "Answer them from your payments work, in general terms. Internal names and real volumes stay out of the room."}], "rule": ["next", "Next", "Lesson 124: Coding drill is a drill on coding rounds."]}]} };
  window.LESSON_STAGE = keep;
})();
