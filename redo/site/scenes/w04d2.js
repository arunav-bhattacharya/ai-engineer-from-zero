/* w04d2 · Few-shot examples: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub: Bank lines -(V, 8 cells)-> Your code, Examples -(U, 8)-> Your code, Your code -(U, 10)-> The model.
   The left column shows what the request holds in each beat: the rules, the examples, the real line.
   Each step is a run of beats (content/w04d2.tour.json): scene(step, beat) draws the moment a beat is spoken.
   The replies of the model are Say bubbles at the top right. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { app: G.app(28, 0), llm: G.model(168, 70), stmt: G.docs(-84, 56), pool: G.docs(-84, -56) };
  var R1 = { x: 300, y: -150 }, R2 = { x: 300, y: -110 }, NOTE_R = { x: 300, y: -62 }, NOTE_M = { x: 300, y: 150 };
  var COLX = -300, ROW0 = -150, GAP = 26;
  var NAMES = { app: 'Your code', llm: 'The model', stmt: 'Bank lines', pool: 'Examples' };
  var STEPS = [
    { t: 'Rules alone, and the format drifts', short: 'Two ways', sec: 0 },
    { t: 'Inline tags, or message pairs', short: 'Shape', sec: 1 },
    { t: 'Examples teach the shape', short: 'The pool', sec: 2 },
    { t: 'A tilted pool pulls the answer', short: 'How many', sec: 3 },
    { t: 'Five sources, five answers', short: 'The test', sec: 4 },
    { t: 'A small test decides', short: '', sec: 5 }
  ];
  var NB = [4, 4, 3, 4, 3, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['sa'], ['al'], ['al'], ['pa', 'al']], [['pa'], ['pa'], ['al'], ['al']], [['pa'], ['al'], ['sa', 'al']],
    [['pa'], ['sa', 'al'], ['pa'], ['al']], [['pa'], ['pa'], ['al']], [['sa', 'pa'], ['sa', 'al'], ['pa', 'al'], []]];
  var HI = [[['stmt'], ['app', 'llm'], ['llm'], ['pool']], [['pool'], ['pool'], ['llm'], ['llm']], [['pool'], ['llm'], ['stmt', 'llm']],
    [['pool'], ['llm'], ['pool'], ['llm']], [['pool'], ['pool'], ['llm']], [['stmt', 'pool'], ['stmt'], ['pool'], ['app']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var pool = s > 0 || b >= 3, test = s === 5, prefill = s === 1 && b === 3;
    var L = {
      sa: D.Connect(O.stmt, O.app, { id: 'sa', variant: v('sa') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: prefill ? 'cut' : v('al') })
    };
    if (pool) L.pa = D.Connect(O.pool, O.app, { id: 'pa', variant: v('pa') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var guess = (s === 0 && b === 2) || (s === 2 && b === 2) || (s === 3 && b === 1);
    var ents =
      D.Docs({ x: O.stmt.x, y: O.stmt.y, count: test ? 16 : 3, highlight: hi.stmt }) +
      (pool ? D.Docs({ x: O.pool.x, y: O.pool.y, count: test ? 8 : 4, highlight: hi.pool, enter: s === 0 && now(3) }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    var names = Object.assign({}, NAMES, test ? { stmt: 'Test set: 16 cases', pool: 'Example pool: 8' } : {});
    var over = Object.keys(names).map(function (k) {
      if (k === 'pool' && !pool) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      return P({ x: o.x, y: G.under(o), text: names[k], tone: tone });
    }).join('');
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var row = function (i, text, tone, k, dim) { var p = pill({ x: COLX, y: ROW0 + i * GAP }, text, tone, k); return dim ? '<g opacity=".38">' + p + '</g>' : p; };
    var say = function (where, text, tone, k, o) { return S(Object.assign({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 260, enter: now(k) }, o || {})); };
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += row(0, 'Rules: Biller name | type', 'violet', -1) + row(1, 'Types: electric, water, gas …', 'violet', -1);
      over += at(3) ? row(2, 'Examples: 4 solved lines', 'mint', 3) : row(2, 'Examples: none', 'plain', -1, true);
      over += row(3, 'Input: ACH PMT OAKRDG GAS UTIL', 'sand', 0);
      if (b === 2) { over += say(R1, 'Run 1: Oakridge Gas | gas', 'good', 2); over += say(R2, 'Run 2: gas - Oakridge Utility', 'bad', 2); }
      if (b === 3) { over += say(R1, 'Run 1: Oakridge Gas | gas', 'good', 3); over += say(R2, 'Run 2: Oakridge Gas | gas', 'good', 3); }
      if (b === 2) over += pill(NOTE_R, 'same line · 2 runs · 2 shapes', 'danger', 2);
      if (now(0)) go('sa', 'q', 'req');
      if (now(1)) go('al', 'q2', 'req', { duration: 1100 });
      if (now(2)) go('al', 'a', 'back', { duration: 1100, back: true });
      if (now(3)) { go('pa', 'p', 'msg', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += row(0, 'system: rules + types', 'violet', -1);
      if (b === 0) { over += row(1, '<examples> 4 cases </examples>', 'mint', 0); over += row(2, 'user: the real line', 'sand', 0); }
      else {
        var pr = [['user: POS DEBIT AQMR*WTR UTIL', 'plain'], ['assistant: Aquamere Water | water', 'violet'],
          ['user: ONLINE PMT FERNHILL CC', 'plain'], ['assistant: Fernhill Card | card', 'violet'], ['… 2 more pairs', 'plain']];
        pr.forEach(function (p, i) { over += row(i + 1, p[0], b === 1 ? 'mint' : p[1], 1); });
        over += row(6, 'user: the real line', b === 2 ? 'mint' : 'sand', 2);
        if (b === 3) over += row(7, 'assistant: "Oakridge', 'danger', 3);
      }
      if (b === 2) over += say(R1, 'Oakridge Gas | gas', 'good', 2);
      if (b === 3) over += pill(NOTE_R, 'API: 400 error, prefill rejected', 'danger', 3);
      if (now(0) || now(1)) go('pa', 'p', 'msg', { duration: 1100 });
      if (now(2)) { go('al', 'q2', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(3)) go('al', 'x', 'poison', { duration: 1200 });
    }
    if (s === 2) {
      var WRONG = ['BRTVL PWR → loan', 'AQMR WTR → phone', 'FERNHILL CC → gas', 'PINECREST FIBR → water'];
      WRONG.forEach(function (t, i) { over += row(i, t, 'danger', 0); });
      over += row(4, b === 2 ? 'Input: POS DEBIT BRTVL PWR' : 'Input: ACH PMT OAKRDG GAS UTIL', 'sand', 2);
      if (b === 1) { over += say(R1, 'Oakridge Gas | gas', 'good', 1); over += pill(NOTE_R, 'random labels: accuracy barely drops', 'sand', 1); }
      if (b === 2) { over += say(R1, 'Brightvale Power | loan', 'bad', 2); over += pill(NOTE_R, 'a wrong label spreads', 'danger', 2); }
      if (now(0)) go('pa', 'p', 'poison', { duration: 1200 });
      if (now(1)) go('al', 'a', 'back', { duration: 1100, back: true });
      if (now(2)) { go('sa', 'q', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 3) {
      var TILT = [['BRTVL PWR → electric', 'sand'], ['SUNRDG ENERGY → electric', 'sand'], ['CEDARFLS ELEC → electric', 'sand'], ['PINECREST FIBR → internet', 'violet']];
      var EVEN = [['BRTVL PWR → electric', 'violet'], ['AQMR WTR → water', 'violet'], ['FERNHILL CC → card', 'violet'], ['MISC PMT REF 5512 → other', 'mint']];
      (b >= 2 ? EVEN : TILT).forEach(function (r, i) { over += row(i, r[0], r[1], b === 2 ? 2 : 0); });
      if (at(1)) over += row(4, 'Input: PMT SVC CO 0042', 'sand', 1);
      if (b === 0) over += pill(NOTE_R, '3 of 4 examples: electric', 'sand', 0);
      if (b === 1) { over += say(R1, 'Svc Co | electric', 'bad', 1); over += pill(NOTE_R, 'majority-label bias', 'danger', 1); }
      if (b === 2) over += pill(NOTE_R, 'one per type, plus a fallback', 'mint', 2);
      if (b === 3) over += say(R1, 'Svc Co | other', 'good', 3);
      if (now(0) || now(2)) go('pa', 'p', 'msg', { duration: 1100 });
      if (now(1)) { go('sa', 'q', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(3)) go('al', 'a', 'back', { duration: 1100, back: true });
    }
    if (s === 4) {
      var SRC = [['Anthropic: 3 to 5', 0], ['OpenAI, reasoning models: often 0', 0], ['OpenAI GPT-6: only to fix a gap', 1],
        ['DeepSeek-R1: examples hurt it', 1], ['Eugene Yan: at least a dozen', 1]];
      SRC.forEach(function (r, i) { if (at(r[1])) over += row(i, r[0], now(r[1]) ? 'mint' : 'violet', r[1]); });
      if (at(2)) { over += pill(NOTE_R, 'few-shot: 2 to 3 times the input', 'sand', 2); over += pill(NOTE_M, 'only a test on your model decides', 'ink', 2); }
      if (now(0) || now(1)) go('pa', 'p', 'msg', { duration: 1100 });
      if (now(2)) go('al', 't', 'msg', { duration: 1200 });
    }
    if (s === 5) {
      over += row(0, '24 labeled cases', 'violet', 0) + row(1, '8 → example pool', 'violet', 0) + row(2, '16 → test set', 'violet', 0);
      if (at(1)) over += say(R1, 'Zero-shot: 12 of 16 right', 'bot', 1);
      if (at(1)) over += pill(NOTE_R, '3 misses: cancelled → wrong_amount', 'danger', 1);
      if (at(2)) over += say(R2, 'Few-shot: 15 of 16 right', 'good', 2);
      if (at(2)) over += row(3, '3 examples, aimed at the misses', 'mint', 2);
      if (at(3)) over += pill(NOTE_M, 'new model? run the test again', 'ink', 3);
      if (now(0)) { go('sa', 'q', 'req', { duration: 1000 }); go('pa', 'p', 'msg', { duration: 1000 }); }
      if (now(1)) { go('sa', 'q', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(2)) { go('pa', 'p', 'msg', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A few-shot pipeline on an isometric floor. Bank lines and a pile of solved examples go into your code. Your code sends them to the model, and its replies show at the top right. A column on the left lists what the request holds.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var sees = s === 0 ? (b < 3 ? ['Rules only', 'warn'] : ['Rules + 4 solved lines', 'good'])
      : s === 1 ? (b === 0 ? ['Examples inline, in tags', 'good'] : b < 3 ? ['Examples as past turns', 'good'] : ['A fake last turn', 'bad'])
      : s === 2 ? ['4 examples, wrong labels', 'warn'] : s === 3 ? (b < 2 ? ['3 of 4 examples: electric', 'warn'] : ['1 per type, plus other', 'good'])
      : s === 4 ? ['From 0 to a dozen examples', 'warn'] : (b < 2 ? ['Rules only', 'warn'] : ['Rules + 3 aimed examples', 'good']);
    var shape = s === 0 ? (b < 2 ? ['Not run yet', 'warn'] : b === 2 ? ['No: 2 runs, 2 shapes', 'bad'] : ['Yes: name | type', 'good'])
      : s === 1 ? (b === 3 ? ['No reply: error 400', 'bad'] : ['Yes: name | type', 'good'])
      : s === 2 ? (b === 2 ? ['Yes, with a copied wrong label', 'warn'] : ['Yes: the shape still holds', 'good'])
      : s === 3 ? (b === 1 ? ['Yes, but the type is wrong', 'bad'] : b === 3 ? ['Yes, and the type is right', 'good'] : ['Yes: name | type', 'good'])
      : s === 4 ? ['Yes, at a token cost', 'warn'] : ['Yes: one label per case', 'good'];
    var keep = s < 4 ? ['Not tested yet', 'warn'] : s === 4 ? (b < 2 ? ['The sources disagree', 'warn'] : ['Test on your model', 'warn'])
      : b === 0 ? ['Not tested yet', 'warn'] : b === 1 ? ['Zero-shot: 12 of 16', 'warn'] : b === 2 ? ['Few-shot: 15 of 16', 'good'] : ['Yes: 3 misses fixed', 'good'];
    return [['What does the model see?', sees[0], sees[1]], ['Same shape on every run?', shape[0], shape[1]], ['Keep the examples?', keep[0], keep[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w04d2', title: 'Few-shot examples', level: 'Beginner',
    legend: [['bank line', '#f3b47f'], ['reply', '#9fd28f'], ['examples', '#efb041', 1], ['bad input', '#e5534b', 1]],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
