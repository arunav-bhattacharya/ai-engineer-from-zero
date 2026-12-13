/* w08d8 · Agentic RAG: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your loop sits where two axis lines cross, with two mirror pairs of spokes. The customer is 10 cells up the -U line,
   with the router (a signpost) halfway, at 5 cells, and the model is 10 cells along V; the search tools are 8 cells
   along -V and the bill-pay tools 8 cells along U, with their table further down that line (14 cells). In step 1 the
   pipeline has no router and no bill-pay tools. Bubbles stand in a column top left (x 28 - 272) and notes in its
   mirror top right (x 28 + 272); a step that ends with no bubble puts one note top left.
   Each step is a run of beats (content/w08d8.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { app: G.app(-84, 0), user: G.person(-224, -70), post: G.signpost(-154, -35), llm: G.model(56, -70),
    docs: G.shelf(-196, 56), tool: G.tool(28, 56), db: G.ledger(112, 98) };
  var C = 28, LX = C - 272, RX = C + 272;
  var USER_SAY = { x: LX, y: -146 }, BOT_SAY = { x: LX, y: -138 }, POST_NAME = { x: -234, y: 3 };   // the two bubbles never show at once
  var LN0 = { x: LX, y: -150 };   // a step that ends with no bubble puts one note where the bubbles stand
  var R = function (i) { return { x: RX, y: -150 + i * 28 }; };   // the right column of notes, the mirror of the bubbles
  var STEPS = [
    { t: 'A pipeline searches once, on a fixed path', short: 'Router', sec: 0 },
    { t: 'A router picks the path first', short: 'Queries', sec: 1 },
    { t: 'The model writes the queries', short: 'Weak search', sec: 2 },
    { t: 'A weak search gets one retry', short: 'The check', sec: 2 },
    { t: 'A check runs before the reply leaves', short: 'Measure', sec: 3 },
    { t: 'Measure both bots on the same cases', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // the route that the router picks, per step and beat ('' = no router yet, or no pick)
  var ROUTE = [['', '', '', ''], ['direct', 'docs', 'account', 'docs'], ['docs', 'docs', 'docs', 'docs'],
    ['docs', 'docs', 'docs', 'docs'], ['account', 'account', 'account', 'account'], ['', '', '', '']];
  var HI = [[['user'], ['docs'], ['llm'], ['app']], [['post'], ['post', 'docs'], ['post', 'tool'], ['post']], [['user'], ['llm'], ['docs'], ['docs']],
    [['docs'], ['llm'], ['docs'], ['app']], [['tool'], ['docs'], ['llm'], ['app']], [['user'], ['app'], ['llm'], ['post']]];
  var HOT = [[['ua'], ['ad'], ['am'], ['ua']], [['up', 'pa'], ['pa', 'ad'], ['pa', 'at'], ['up', 'pa']], [['up', 'pa'], ['am'], ['ad'], ['ad']],
    [['ad'], ['am', 'ad'], ['ad'], ['pa', 'up']], [['at', 'tl'], ['ad'], ['am'], ['pa', 'up']], [['up', 'pa'], ['am'], ['am', 'ad', 'at'], []]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var route = ROUTE[s][b], pipe = s === 0;
    var noDocs = s === 1 && b === 0, noTool = pipe || (s === 1 && b !== 2) || s === 2 || s === 3;   // tools the path does not get
    var L = pipe ? { ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }) } :
      { up: D.Connect(O.user, O.post, { id: 'up', heads: 'end', variant: v('up') }), pa: D.Connect(O.post, O.app, { id: 'pa', heads: 'both', variant: v('pa') }) };
    L.am = D.Connect(O.app, O.llm, { id: 'am', heads: 'both', variant: v('am') });
    L.ad = D.Connect(O.app, O.docs, { id: 'ad', heads: 'both', variant: noDocs ? 'off' : v('ad') });
    L.at = D.Connect(O.app, O.tool, { id: 'at', heads: 'both', variant: noTool ? 'off' : v('at') });
    L.tl = D.Connect(O.tool, O.db, { id: 'tl', heads: 'both', variant: noTool ? 'off' : v('tl') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var arm = function (dir, label) { return { dir: dir, label: label, on: route === label }; };
    var ents = D.Ledger({ x: O.db.x, y: O.db.y, rows: 3, highlight: hi.db, dim: noTool }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, mat: 'orange', highlight: hi.tool, dim: noTool }) +
      D.Shelf({ x: O.docs.x, y: O.docs.y, highlight: hi.docs, dim: noDocs }) +
      (pipe ? '' : D.Signpost({ x: O.post.x, y: O.post.y, highlight: hi.post, arms: [arm('V', 'direct'), arm('-V', 'docs'), arm('U', 'account')] })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: s === 5 ? 'bot' : 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: O.app.x, y: G.under(O.app), text: pipe ? 'RAG pipeline' : s === 5 ? 'Both bots' : 'Your agent loop', tone: tone('app') }) +
      P({ x: O.user.x - 64, y: O.user.y + 20, text: s === 5 ? 'compare.py' : 'Customer', tone: tone('user') }) +
      P({ x: O.llm.x, y: G.under(O.llm), text: 'The model', tone: tone('llm') }) +
      P({ x: O.docs.x, y: G.under(O.docs), text: '2 search tools: the docs', tone: tone('docs') }) +
      P({ x: O.tool.x - 24, y: G.under(O.tool), text: '3 bill-pay tools', tone: tone('tool') }) +
      P({ x: O.db.x + 40, y: G.under(O.db), text: 'billpay.db', tone: tone('db') });
    if (!pipe) over += P({ x: POST_NAME.x, y: POST_NAME.y, text: 'Router', tone: hi.post ? 'violet' : 'plain' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 250, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    var ASK = 'PAY-0043 failed. Will you try it again?';
    if (s === 0) {
      if (now(0)) over += say(USER_SAY, ASK, 'ask', 0);
      if (at(1)) over += note(R(0), 'the same steps, for every question', 'sand', 1) + note(R(1), 'search once, with the whole question', 'sand', 1);
      if (at(2)) over += note(R(2), 'found: the rule about retries', 'mint', 2);
      if (at(3)) { over += note(R(3), 'PAY-0043: never looked up', 'danger', 3); over += say(BOT_SAY, 'We do not retry a returned payment. [failed-payments.md#3]', 'good', 3); }
      if (now(0)) { go('ua', 'q', 'req'); }
      if (now(1)) { go('ad', 's', 'msg'); go('ad', 's2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('am', 'c', 'msg'); go('am', 'c2', 'back', { back: true, delay: 1000 }); }
      if (now(3)) go('ua', 'r', 'back', { back: true });
    }
    if (s === 1) {
      if (now(0)) over += say(USER_SAY, 'Thanks, that fixed it!', 'ask', 0);
      if (now(1)) over += say(USER_SAY, 'What is the fee for a returned payment?', 'ask', 1);
      if (now(2)) over += say(USER_SAY, ASK, 'ask', 2);
      over += note(R(0), 'direct: no search at all', route === 'direct' ? 'violet' : 'plain', 0);
      if (at(1)) over += note(R(1), 'docs: only the 2 search tools', route === 'docs' ? 'violet' : 'plain', 1);
      if (at(2)) over += note(R(2), 'account: + the 3 bill-pay tools', route === 'account' ? 'violet' : 'plain', 2);
      if (at(3)) over += note(LN0, 'unsure? the router picks docs', 'sand', 3);
      if (now(0)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); go('am', 'c', 'msg', { delay: 2000 }); }
      if (now(1)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); go('ad', 's', 'msg', { delay: 2000 }); }
      if (now(2)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); go('at', 't', 'msg', { delay: 2000 }); }
    }
    if (s === 2) {
      if (now(0)) over += say(USER_SAY, 'What does R01 mean, and what fee do I pay?', 'ask', 0);
      if (at(1)) over += note(R(0), 'model: 2 queries, one for each part', 'violet', 1) + note(R(1), '"R01 return code" · "returned payment fee"', 'violet', 1);
      if (at(2)) over += note(R(2), 'hybrid search × 2 → fused with RRF', 'mint', 2);
      if (at(3)) over += note(LN0, 'return-codes.md · failed-payments.md#1', 'mint', 3);
      if (now(0)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) go('am', 'c', 'msg', { back: true });
      if (now(2)) { go('ad', 's', 'msg'); go('ad', 's2', 'msg', { delay: 400 }); }
      if (now(3)) go('ad', 'r', 'back', { back: true });
    }
    if (s === 3) {
      if (now(0)) over += say(USER_SAY, 'Can I pay with a crypto wallet?', 'ask', 0);
      over += note(R(0), 'best score under 0.5: WEAK, no chunks', 'sand', 0);
      if (at(1)) over += note(R(1), 'one retry: "payment methods"', 'violet', 1);
      if (at(2)) over += note(R(2), 'WEAK again: stop searching', 'danger', 2);
      if (at(3)) { over += note(R(3), 'the exact refusal sentence', 'mint', 3); over += say(BOT_SAY, 'I don’t know based on the Acme BillPay docs.', 'good', 3); }
      if (now(0)) { go('ad', 's', 'msg'); go('ad', 'w', 'poison', { back: true, delay: 1000 }); }
      if (now(1)) { go('am', 'c', 'msg', { back: true }); go('ad', 's2', 'msg', { delay: 1000 }); }
      if (now(2)) go('ad', 'w2', 'poison', { back: true });
      if (now(3)) { go('pa', 'r', 'back', { back: true }); go('up', 'r2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      if (now(0)) over += say(USER_SAY, ASK, 'ask', 0);
      over += note(R(0), '① get_payment_status → FAILED', 'mint', 0);
      if (at(1)) over += note(R(1), '② search: rules for a returned payment', 'violet', 1);
      if (at(2)) over += note(R(2), '③ checker: is the evidence enough? YES', 'violet', 2);
      if (at(3)) { over += note(R(3), '④ gate 2: every cited id was seen', 'mint', 3) + note(R(4), 'caps: 6 calls · 4 searches · 30k tokens', 'sand', 3);
        over += say(BOT_SAY, 'We do not retry a returned payment. [failed-payments.md#3]', 'good', 3); }
      if (now(0)) { go('at', 't', 'msg'); go('tl', 't2', 'mine', { delay: 1000 }); go('tl', 't3', 'back', { back: true, delay: 2000 }); }
      if (now(1)) { go('ad', 's', 'msg'); go('ad', 's2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('am', 'c', 'msg'); go('am', 'c2', 'back', { back: true, delay: 1000 }); }
      if (now(3)) { go('pa', 'r', 'back', { back: true }); go('up', 'r2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 5) {
      over += note(R(0), 'the same cases → both bots', 'sand', 0);
      if (at(1)) over += note(R(1), 'pipeline: 1 model call, fast', 'mint', 1);
      if (at(2)) over += note(R(2), 'agent: 4 or 5 calls · wins on many parts', 'violet', 2);
      if (at(3)) over += note(LN0, 'each kind → the bot that wins', 'ink', 3);
      if (now(0)) { go('up', 'q', 'req'); go('pa', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) go('am', 'c', 'msg');
      if (now(2)) { go('am', 'c', 'msg'); go('ad', 's', 'msg', { delay: 600 }); go('at', 't', 'msg', { delay: 1200 }); go('am', 'c2', 'msg', { delay: 1800 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An agentic RAG bot on an isometric floor. The customer talks through a router to your agent loop. The loop talks to the model, to two search tools over the docs, and to three bill-pay tools over billpay.db. In the first step the RAG pipeline has no router and searches once.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['Your code, fixed', 'warn'], ['The docs, once', 'warn'], ['Never asked', 'warn']],
      [['The router', 'good'], b === 0 ? ['Nothing: direct', 'good'] : b === 2 ? ['Docs + bill-pay tools', 'good'] : ['The docs only', 'good'], ['Not yet', 'warn']],
      [['The model', 'good'], b < 2 ? ['The docs', 'good'] : ['2 queries, fused', 'good'], b < 3 ? ['Not yet', 'warn'] : ['2 docs found', 'good']],
      [['The model', 'good'], ['Weak: no chunks', 'warn'], b < 3 ? ['No: weak', 'warn'] : ['No: it refuses', 'good']],
      [['The model', 'good'], b < 1 ? ['The payment first', 'good'] : ['The payment, then the docs', 'good'], b < 2 ? ['Not yet', 'warn'] : ['Yes, and gate 2', 'good']],
      [['Your numbers', 'good'], ['The same cases', 'good'], b < 3 ? ['Count the passes', 'warn'] : ['Route to the winner', 'good']]
    ][s];
    return [['Who picks the path?', C[0][0], C[0][1]], ['What can it search?', C[1][0], C[1][1]], ['Is the evidence enough?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d8', title: 'Agentic RAG', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['tool call', '#efb041', 1], ['database row', '#b79ce6'], ['weak or refused', '#e5534b', 1]],
    viewBox: [-412, -188, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
