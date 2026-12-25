/* w08d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d8 · Agentic RAG: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w08d8.tour.json). The bot is the hub: Olivia -(-V)-> bot; the place `in` (the model, the gates, the evals) -(-U)-> bot
   -(-U)-> router -(-U)-> the docs, and router -(-V)-> the payments. In step 1 the pipeline has no router and searches the docs
   itself. In step 5 the two places behind the router are the two bots: the pipeline (a belt) and the agent (a model). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note stands under the name of its object, the note of `in` at its left side,
  // and on the phone the note of the router above it.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], app: [34, 0], olivia: [146, -56], in: [146, 56], near: [-64, -49], far: [-176, -105], low: [-176, 7],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -200, 360, 400], app: [0, 29], olivia: [-126, 92], in: [126, 92], near: [0, -83], far: [-112, -139], low: [112, -139],
      ask: [-104, 6, 112, 'bl'], bot: [-6, 172, 120, 'tl'] }
  };
  var STEPS = ['One search, no account', 'A router picks the path', 'The model writes the search', 'Gates before the reply', 'Count both bots']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 3, 4];
  // name and kind of the object at each place, in each step
  var DOCS = ['Help docs', 'docs'], PAY = ['Her payments', 'ledger'], ROUTER = ['Router', 'signpost'], MODEL = ['The model', 'model'];
  var OBJ = [
    { far: DOCS, low: PAY, in: MODEL },
    { near: ROUTER, far: DOCS, low: PAY, in: MODEL },
    { near: ROUTER, far: DOCS, low: PAY, in: MODEL },
    { near: ROUTER, far: DOCS, low: PAY, in: ['Three gates', 'form'] },
    { near: ROUTER, far: ['Pipeline', 'conveyor'], low: ['Agent', 'model'], in: ['21 evals', 'form'] }
  ];
  var BOT = ['RAG pipeline', 'Agent loop', 'Agent loop', 'Agent loop', 'Your bot'];
  var HOT = [[['ma'], ['af', 'ai'], ['ma']], [['ma', 'an'], ['nf'], ['nl']], [['ai'], ['nf'], ['nf'], ['nl']], [['nl', 'an'], ['ai'], ['ai', 'ma']],
    [['ai', 'an'], ['nf'], ['nl'], ['ma', 'an', 'nl']]];
  var HI = [[['olivia'], ['far'], ['low']], [['near'], ['far'], ['low']], [['in'], ['far'], ['far'], ['low']], [['low'], ['far'], ['in']], [['in'], ['far'], ['low'], ['near']]];
  var r = function (label, mark) { return { label: label, mark: mark }; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], N = OBJ[s], O = {}, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var pos = function (k) { return s === 0 && k === 'far' && phone ? [112, -27] : F[k]; };
    O.app = G.app(F.app[0], F.app[1]); O.olivia = G.person(F.olivia[0], F.olivia[1]);
    Object.keys(N).forEach(function (k) { var p = pos(k); O[k] = G[N[k][1]](p[0], p[1]); });
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed', prefer: phone ? 'V' : 'U' }).svg : ''; };
    var links = link('ma', 'olivia', 'app') + link('ai', 'app', 'in') + (s === 0 ? link('af', 'app', 'far') : link('an', 'app', 'near') + link('nf', 'near', 'far') + link('nl', 'near', 'low'));
    var rows = s === 3 ? [r('ids', at(2) ? 'ok' : null), r('lookup', at(2) ? 'ok' : null), r('checker')] : [r('pipeline', at(1) ? 'ok' : null), r('agent', at(2) ? 'ok' : null)];
    var route = s === 1 ? ['', '-U', '-V'][b] : s === 2 ? '-V' : s === 3 ? '-V' : b === 3 ? '-V' : '';
    var draw = function (k) {
      var o = { x: O[k].x, y: O[k].y, highlight: hi[k] };
      switch (N[k][1]) {
        case 'model': o.glow = hi[k]; o.mat = s === 4 ? 'green' : 'blue'; return D.Model(o);
        case 'form': o.rows = rows; return D.Form(o);
        case 'signpost': o.arms = [{ dir: '-U', label: 'docs', on: route === '-U' }, { dir: phone ? 'V' : '-V', label: 'account', on: route === '-V' }]; return D.Signpost(o);
        case 'ledger': o.rows = 3; o.dim = s === 0 && b < 2; return D.Ledger(o);
        case 'conveyor': return D.Conveyor(o);
        default: return D.Docs(o);
      }
    };
    var ents = ['far', 'low', 'near'].filter(function (k) { return N[k]; }).map(draw).join('') + D.App({ x: O.app.x, y: O.app.y }) +
      D.Person({ x: O.olivia.x, y: O.olivia.y, role: 'customer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', face: phone ? 'right' : 'left', highlight: hi.olivia }) + draw('in');
    var name = function (k) { return k === 'app' ? BOT[s] : k === 'olivia' ? 'Olivia' : N[k][0]; };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: name(k), tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], x = o.x, y = G.under(o) + 23;
      if (k === 'in') { x = o.x - 38 - wide(text) / 2; y = o.y + 44; }
      if (phone && k === 'near') y = o.y - 26;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var ASK = 'My payment PAY-0043 failed. Will you try it again?';
    if (s === 0) {
      over += say(F.ask, ASK, 'ask', 0);
      if (at(1)) over += note('far', 'found: the retry rule', 'violet', 1) + say(F.bot, 'We do not retry a payment.', 'good', 1);
      if (at(2)) over += note('low', 'never looked at', 'danger', 2);
      if (now(0)) go('ma', 'q', 'req');
      if (now(1)) { go('af', 's', 'msg'); go('af', 's2', 'back', { back: true, delay: 1000 }); go('ma', 'a', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 1) {
      over += say(F.ask, ASK, 'ask', -1);
      if (at(1)) over += note('far', 'for fees and rules', 'violet', 1);
      if (at(2)) over += note('low', 'for account', 'mint', 2);
      if (now(0)) { go('ma', 'q', 'req'); go('an', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) go('nf', 's', 'msg');
      if (now(2)) go('nl', 't', 'msg');
    }
    if (s === 2) {
      over += note('in', '1 to 3 searches', 'violet', 0);
      if (b === 1) over += note('far', 'under 0.5: no text', 'sand', 1);
      if (at(2)) over += note('far', 'weather passes: 0.56', 'danger', 2);
      if (at(3)) over += note('low', 'read this first', 'mint', 3);
      if (now(0)) go('ai', 'c', 'msg', { back: true });
      if (now(1)) { go('nf', 's', 'msg'); go('nf', 'w', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) { go('nf', 's', 'msg'); go('nf', 'w', 'back', { back: true, delay: 1000 }); }
      if (now(3)) { go('nl', 't', 'msg'); go('nl', 't2', 'mine', { back: true, delay: 1000 }); }
    }
    if (s === 3) {
      over += say(F.ask, ASK, 'ask', -1) + note('low', 'PAY-0043: failed', 'mint', 0);
      if (at(1)) over += note('far', 'the rule stays unread', 'danger', 1);
      if (at(2)) over += note('in', 'a lookup is enough', 'sand', 2) + say(F.bot, 'The docs have no rule for that.', 'bad', 2);
      if (now(0)) { go('nl', 't', 'msg'); go('nl', 't2', 'mine', { back: true, delay: 1000 }); }
      if (now(2)) { go('ai', 'r', 'back'); go('ma', 'a', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      if (at(1)) over += note('far', '18 of 21, 1 call', 'mint', 1);
      if (at(2)) over += note('low', '13 to 16, 4 calls', 'sand', 2);
      if (at(3)) over += say(F.ask, 'My payment PAY-0043 failed.', 'ask', 3);
      if (now(0)) { go('ai', 'e', 'req', { back: true }); go('an', 'e2', 'req', { delay: 1000 }); }
      if (now(1)) go('nf', 'p', 'msg');
      if (now(2)) [0, 1, 2, 3].forEach(function (i) { go('nl', 'c' + i, 'msg', { duration: 900, delay: 300 * i }); });
      if (now(3)) { go('ma', 'q', 'req'); go('an', 'q2', 'req', { delay: 1000 }); go('nl', 'q3', 'req', { delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Olivia asks a RAG pipeline about her failed payment. It searches the help docs once and finds the retry rule, but it never looks at her payments.',
        'A router stands between the agent loop and its tools. One arm points to the help docs, the other to the payments of Olivia.',
        'The model writes the searches. A search with a low score gives back no text. For Olivia, the payment comes first.',
        'The agent reads that the payment failed and skips the retry rule. The three gates let the reply go out, because it had an account lookup.',
        'Both bots answer 21 evals. The pipeline passes 18 with 1 call, the agent 13 to 16 with about 4. The router sends the question of Olivia to the agent.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d8', title: 'Agentic RAG', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['search or call', '#efb041', 1], ['payment row', '#b79ce6'], ['weak or wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.748, "beats": [{"t": 0.5, "d": 3.353, "text": "Olivia asks if the bot will try her failed payment again."}, {"t": 4.603, "d": 3.795, "text": "The bot searches the help docs once, and it finds the retry rule."}, {"t": 9.149, "d": 3.3, "text": "But it never looks at her payment, so she gets half of an answer."}], "rule": ["insight", "Key idea", "A pipeline fixes the path. An agent picks it."]}, {"dur": 14.056, "beats": [{"t": 0.5, "d": 3.239, "text": "Now a small first call, the router, reads her message."}, {"t": 4.489, "d": 3.77, "text": "A question about the rules gets only the search of the docs."}, {"t": 9.009, "d": 3.747, "text": "Her message names her payment, so the agent can read her payments too."}], "rule": ["tip", "Rule", "When the router is unsure, it picks the docs."]}, {"dur": 21.011, "beats": [{"t": 0.5, "d": 2.884, "text": "The model now writes the search words itself."}, {"t": 4.134, "d": 4.919, "text": "If the best score is under 0.5, the search gives back only a warning."}, {"t": 9.803, "d": 5.132, "text": "That stops very little: a question about the weather scores 0.56."}, {"t": 15.684, "d": 4.027, "text": "For Olivia, the agent needs the state of her payment before the rule."}], "rule": ["warn", "Rule", "Weak text invites a guess. Give back none."]}, {"dur": 13.157, "beats": [{"t": 0.5, "d": 2.503, "text": "The agent reads her payment, and it failed."}, {"t": 3.753, "d": 3.74, "text": "Then the agent stops, and it never searches for the retry rule."}, {"t": 8.244, "d": 3.613, "text": "Three gates check the reply, but one lookup is enough to pass."}], "rule": ["warn", "Rule", "A gate stops only what it checks."]}, {"dur": 20.354, "beats": [{"t": 0.5, "d": 3.38, "text": "Both bots now answer the same 21 test questions."}, {"t": 4.63, "d": 4.042, "text": "The pipeline passes 18, with one model call for each."}, {"t": 9.422, "d": 3.642, "text": "The agent passes 13 to 16, with about 4 calls."}, {"t": 13.814, "d": 5.24, "text": "So the pipeline gets the questions about rules, and the agent gets Olivia after a repair."}], "rule": ["next", "Rule", "Use an agent where the steps depend on the answers."]}]} };
  window.LESSON_STAGE = keep;
})();
