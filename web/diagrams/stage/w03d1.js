/* w03d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d1 · Setup and first API call: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w03d1.tour.json). Max -(-V)-> his script (the app), and the helper llm.py (a Socket) is the hub of the three models:
   app -(-U)-> helper -(-U)-> local model, helper -(V)-> OpenAI, helper -(-V)-> Claude. In step 6 the SDK check (a Gate) has the
   place of the helper. One place at the script holds a paper (script, request, reply), and in step 7 the key. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // paper: the notes of the paper stand in rows beside it, [x, y of the first row, side]: 'r' ends at x, 'l' starts at x
  var FORM = {
    wide: { viewBox: [-270, -188, 492, 352],
      O: { app: G.app(34, 0), cust: G.person(146, -56), side: [146, 56], mid: [-64, -49], local: G.model(-176, -105), claude: G.model(-176, 7), openai: G.model(48, -105) },
      paper: [98, 92, 'r'], ask: [80, -150, 170, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400],
      O: { app: G.app(126, -35), cust: G.person(14, 21), side: [-98, 77], mid: [0, -98], local: G.model(-112, -154), claude: G.model(-126, -35), openai: G.model(112, -154) },
      paper: [-56, 122, 'l'], ask: [100, 74, 130, 'tl'] }
  };
  var STEPS = ['An empty reply', 'One request, one reply', 'One helper for all', 'Read the whole reply', 'Why the answer was empty', 'An old setting fails', 'A key is your choice', 'When to use which way']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 2, 3, 3, 4, 3, 3, 3];
  var HOT = [[['cs', 'al'], ['al'], ['sa']], [['sa', 'al'], ['al', 'sa']], [[], ['am'], ['am', 'ml']], [['sa'], [], []], [['am', 'ml'], [], ['am', 'ml', 'sa'], ['am', 'ml', 'sa']], [['sa'], ['am'], ['am', 'mc']], [['am', 'ml'], ['am', 'mc'], ['sa', 'am', 'mc']], [['cs'], ['am', 'ml'], ['al', 'sa']]];
  var HI = [[['local'], ['local'], ['side']], [['side'], ['side']], [['claude', 'openai', 'local'], ['mid'], ['local']], [['side'], ['side'], ['side']], [['local'], ['side'], ['side'], ['side']], [['side'], ['mid'], ['claude']], [['local'], ['claude'], ['side']], [['app'], ['mid'], ['side']]];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  // the paper in each beat: [name, rows]
  function paper(s, b) {
    if (s === -1) return b ? ['Reply', [r('text', b > 1 ? 'bad' : null), r('stop'), r('count')]] : ['Function', [r('model'), r('ask'), r('cap')]];
    if (s === 6) return b < 2 ? ['Script', [r('model'), r('ask')]] : ['Reply', [r('text', 'ok'), r('stop', 'ok'), r('count', 'ok')]];
    if (s === 0) return [['Request', [r('model'), r('ask')]], ['Reply', [r('text', 'ok'), r('stop', 'ok'), r('count', 'ok')]]][b];
    if (s === 1) return ['Reply', [r('text', 'ok')]];
    if (s === 2) return ['Reply', [r('text', 'ok'), r('stop', b > 0 ? 'ok' : null), r('count', b > 1 ? 'ok' : null)]];
    if (s === 3) return ['Reply', b < 2 ? [r('think'), r('text')] : b === 2 ? [r('think', 'ok'), r('text', 'bad')] : [r('text', 'ok')]];
    return b < 2 ? ['Old script', [r('model', 'ok'), r('ask', 'ok'), r('temp', 'bad')]] : ['Script', [r('model', 'ok'), r('ask', 'ok')]];
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var step = s; s = s - 1;   // the first and the last step came later: -1 and 6
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[step][b].forEach(function (k) { hi[k] = true; });
    var gate = s === 4, key = s === 5, last = s === 6, hub = s >= 2 && !last || s === 1 && at(1) || last && now(1), all = s > 0 && !gate && !last || last && now(1), pp = key ? null : paper(s, b);
    O.side = key ? G.key(F.O.side[0], F.O.side[1]) : G.form(F.O.side[0], F.O.side[1]);
    O.mid = gate ? G.gate(F.O.mid[0], F.O.mid[1]) : G.socket(F.O.mid[0], F.O.mid[1], 3);
    if (!hub) delete O.mid; if (!all) { delete O.openai; if (!gate) delete O.claude; } if (gate) delete O.local;
    var N = { app: 'Code of Max', cust: 'Max', local: 'Local model', claude: 'Claude', openai: 'OpenAI', mid: gate ? 'Claude SDK' : 'llm.py', side: key ? 'Your key' : pp[0] };
    var v = function (id) { return HOT[step][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: v(id) }).svg : ''; };
    var reply = s === -1 && at(1) || s === 0 && b === 1 || s >= 1 && s <= 3 || last && at(2), stop = gate && !at(2);
    // wide: the paper lies at the script. Phone: it lies at Max, on the free side
    var links = link('cs', 'cust', 'app') + (phone ? link('sa', 'side', 'cust', 'end') : reply ? link('sa', 'app', 'side', 'end') : link('sa', 'side', 'app', 'end')) +
      (hub ? link('am', 'app', 'mid', stop ? 'end' : 'both') + link('ml', 'mid', 'local') + link('mo', 'mid', 'openai') + link('mc', 'mid', 'claude', stop ? 'end' : 'both') : s === 0 || s === -1 || last ? link('al', 'app', 'local') : '');
    var ents = (O.local ? D.Model({ x: O.local.x, y: O.local.y, mat: s === 3 && b === 2 ? 'orange' : 'green', highlight: hi.local, glow: hi.local }) : '') +
      (O.openai ? D.Model({ x: O.openai.x, y: O.openai.y, highlight: hi.openai, enter: s === 1 && now(0) }) : '') +
      (O.mid ? gate ? D.Gate({ x: O.mid.x, y: O.mid.y, state: stop ? 'closed' : 'open', highlight: hi.mid }) : D.Socket({ x: O.mid.x, y: O.mid.y, ports: 3, highlight: hi.mid, enter: s === 1 && now(1) }) : '') +
      (O.claude ? D.Model({ x: O.claude.x, y: O.claude.y, highlight: hi.claude, glow: hi.claude, enter: s === 1 && now(0) }) : '') +
      D.App({ x: O.app.x, y: O.app.y }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', beard: true, hair: '#241D1B', shirt: '#6484B4', skin: 'mid', hold: 'laptop', face: phone ? 'right' : 'left' }) +
      (key ? D.Key({ x: O.side.x, y: O.side.y, highlight: hi.side }) : D.Form({ x: O.side.x, y: O.side.y, title: reply ? 'Reply' : s === 0 ? 'Request' : 'Script', rows: pp[1], highlight: hi.side }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var card = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var half = function (text) { return (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2; };
    var row = function (i, text, tone, k) { return card(F.paper[0] + (F.paper[2] === 'r' ? -1 : 1) * half(text), F.paper[1] + 23 * i, text, tone, k); };   // beside the paper
    var top = function (o, text, tone, k) { return card(O[o].x, O[o].y - 38, text, tone, k); }, low = function (o, text, tone, k) { return card(O[o].x, G.under(O[o]) + 23, text, tone, k); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === -1) {
      if (b === 0) over += row(1, 'one bill, one short text', 'violet', 0);
      if (at(1)) over += top('local', 'no error', 'mint', 1);
      if (at(2)) over += row(1, 'the text is empty', 'danger', 2);
      if (now(0)) { go('cs', 'p', 'msg'); go('al', 'q', 'req', { delay: 1000 }); }
      if (now(1)) go('al', 'a', 'back', { back: true, duration: 1600 });
    }
    if (last) {
      if (now(0)) over += row(1, 'a fixed text: no model', 'mint', 0);
      if (now(1)) { over += low('mid', 'only the text', 'mint', 1); go('am', 'c', 'req'); go('ml', 'c2', 'req', { delay: 1000 }); go('ml', 'a', 'back', { back: true, delay: 2000 }); }
      if (now(2)) { over += row(1, 'all parts of the reply', 'violet', 2); go('al', 'q', 'req'); go('al', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 0) {
      over += [row(1, 'model name + message', 'violet', 0), row(1, 'text, stop, counts', 'mint', 1)][b];
      if (now(0)) { go('sa', 'p', 'msg'); go('al', 'q', 'req', { delay: 1000 }); }
      if (now(1)) go('al', 'a', 'back', { back: true, duration: 1600 });
    }
    if (s === 1) {
      over += low('claude', 'Messages API', 'sand', 0) + top('openai', 'Chat Completions', 'violet', 0) + (b < 2 ? top('local', 'Chat Completions', 'violet', 0) : top('local', 'the default: no key', 'mint', 2));
      if (at(1)) over += low('mid', 'one call: chat()', 'mint', 1);
      if (now(1)) go('am', 'c', 'req');
      if (now(2)) { go('am', 'c', 'req'); go('ml', 'c2', 'req', { delay: 1000 }); go('ml', 'a', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 2) {
      over += row(0, 'block type: text', 'violet', 0) + (at(1) ? row(1, 'stop: end_turn', 'mint', 1) : '') + (at(2) ? row(2, '25 tokens in, 37 out', 'sand', 2) : '');
      if (now(0)) go('sa', 'a', 'back');
    }
    if (s === 3) {
      over += b < 2 ? top('local', 'thinks first', 'sand', 0) : b === 2 ? top('local', 'thinking: 60 of 60', 'danger', 2) : top('local', 'thinking is off', 'mint', 3);
      if (at(1)) over += row(0, 'one cap: 60 tokens', 'violet', 1);
      if (at(2)) over += b === 2 ? row(1, 'the answer is empty', 'danger', 2) : row(1, 'the answer: 36 tokens', 'mint', 3);
      if (now(0)) { go('am', 'q', 'req'); go('ml', 'q2', 'req', { delay: 1000 }); }
      if (at(2)) { go('ml', 'a', b === 2 ? 'poison' : 'back', { back: true }); go('am', 'a2', b === 2 ? 'poison' : 'back', { back: true, delay: 1000 }); }
    }
    if (gate) {
      over += b < 2 ? row(1, 'temperature=0.7', 'danger', 0) : row(1, 'tone in the prompt', 'mint', 2);
      if (b === 1) over += low('mid', 'TypeError: stop', 'danger', 1);
      if (at(2)) over += low('mid', 'no old setting', 'mint', 2);
      if (now(0)) go('sa', 'p', 'msg');
      if (now(1)) go('am', 'x', 'poison');
      if (now(2)) { go('am', 'q', 'req'); go('mc', 'q2', 'req', { delay: 1000 }); go('mc', 'a', 'back', { back: true, delay: 2000 }); }
    }
    if (key) {
      over += top('local', 'no key, no cost', 'mint', 0);
      if (at(1)) over += low('claude', 'spend limit first', 'sand', 1);
      over += b < 2 ? row(1, 'only for a paid API', 'sand', 0) : row(1, 'typed, never in a file', 'mint', 2);
      if (now(0)) { go('am', 'q', 'req'); go('ml', 'q2', 'req', { delay: 1000 }); }
      if (now(2)) { go('sa', 'k', 'mine'); go('am', 'k2', 'mine', { delay: 1000 }); go('mc', 'k3', 'mine', { delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[step].t + '. ' +
      ['A function of Max sends a bill to the local model. The reply has no text.', 'The code of Max sends one request to the local model, and one reply comes back.', 'Three models can answer: the local model, OpenAI and Claude. The script calls one helper, and the helper calls the model.', 'The reply has a block of text, a stop reason and token counts.', 'The thinking of the local model uses the whole cap of 60 tokens, and the answer is empty. With no thinking, the answer comes.', 'The old script sets a temperature. The Claude SDK is a closed gate before Claude. Without that line, the gate opens.', 'The local model needs no key. For Claude, Max sets a spend limit and types a key.', 'A fixed text needs no model. For text only, the script calls the helper. For the whole reply, it calls the model with the SDK.'][step] };
  }
  window.LESSON_STAGE = { id: 'w03d1', title: 'Setup and first API call', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['your key', '#b79ce6'], ['script', '#efb041', 1], ['blocked', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.666, "beats": [{"t": 0.5, "d": 2.71, "text": "The function sends one bill to the local model."}, {"t": 3.96, "d": 3.397, "text": "A reply comes back, and the call counts as a success."}, {"t": 8.107, "d": 3.259, "text": "But the row for the text is empty, so the app has nothing to show."}], "rule": ["warn", "The trap", "A call with no error can still have no answer."]}, {"dur": 11.864, "beats": [{"t": 0.5, "d": 3.185, "text": "One request goes out: a model name and a message."}, {"t": 4.435, "d": 6.13, "text": "One reply comes back on the same line: the text, the stop reason and the token counts."}], "rule": ["insight", "Key idea", "A model call is one web request and one reply, counted in tokens."]}, {"dur": 14.301, "beats": [{"t": 0.5, "d": 3.357, "text": "Three providers can answer, and they use two request formats."}, {"t": 4.607, "d": 3.83, "text": "One small helper file hides the difference, and each script calls it."}, {"t": 9.186, "d": 3.814, "text": "With no setting, the helper calls the local model, with no key."}], "rule": ["tip", "Key idea", "The scripts know one function. Only the helper knows the providers."]}, {"dur": 16.539, "beats": [{"t": 0.5, "d": 5.331, "text": "Now Max reads the whole reply. It is a list of blocks, each with a type."}, {"t": 6.581, "d": 5.072, "text": "The stop reason says why the model stopped. Here, the answer came to its end."}, {"t": 12.403, "d": 2.836, "text": "The counts say how many tokens went in and came out."}], "rule": ["next", "Rule", "Get the text from the blocks of type text. Do not use the position of a block."]}, {"dur": 17.874, "beats": [{"t": 0.5, "d": 2.557, "text": "Some models think first, in hidden text."}, {"t": 3.807, "d": 4.315, "text": "Thinking and the answer share one cap, here 60 tokens."}, {"t": 8.871, "d": 3.309, "text": "The thinking uses all 60, so Max gets an empty answer."}, {"t": 12.93, "d": 3.644, "text": "With no thinking, the answer comes, in 36 tokens."}], "rule": ["warn", "The trap", "An empty answer with the stop reason max_tokens: the thinking used the cap."]}, {"dur": 16.843, "beats": [{"t": 0.5, "d": 3.829, "text": "Back to the old script: one of its lines sets a temperature."}, {"t": 5.079, "d": 5.001, "text": "The current Claude SDK does not know that setting, and it stops the call."}, {"t": 10.83, "d": 4.713, "text": "Max deletes the line, writes the tone in the prompt, and the call goes through."}], "rule": ["warn", "The trap", "Sampling settings fail on Claude, also at their default values."]}, {"dur": 14.66, "beats": [{"t": 0.5, "d": 3.599, "text": "Each lab runs on the local model, so Max needs no key."}, {"t": 4.849, "d": 4.045, "text": "For a larger model, Max sets a spend limit before the first call."}, {"t": 9.645, "d": 3.716, "text": "Then Max types the key with hidden input, and no file holds it."}], "rule": ["next", "Rule", "No file holds a key. Set a spend limit before the first paid call."]}, {"dur": 15.038, "beats": [{"t": 0.5, "d": 3.811, "text": "For a text with fixed words, the script does the job alone."}, {"t": 5.061, "d": 3.973, "text": "For only the text of an answer, the script goes through the helper."}, {"t": 9.784, "d": 3.954, "text": "For all parts of the reply, the script makes the call with the SDK."}], "rule": ["next", "Rule", "Take the simplest way that gives you the fields that you need."]}]} };
  window.LESSON_STAGE = keep;
})();
