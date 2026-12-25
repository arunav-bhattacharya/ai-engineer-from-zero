/* w04d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d6 · Cutting hallucination in one picture: the stage is the map of the page. Eight steps, with the names and the order of the eight
   parts (content/w04d6.tour.json). The code is the hub with four arms: the customer (-U), the model (U), and two places whose object changes.
   src (V): the costs, the sources, the tool or the test set. chk (-V): the tribunal, a person, the quote check, the schema or the score. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: a free place for a bubble, [x, y, wrap width, tail]. edge: a note ends before it
  var FORM = {
    wide: { viewBox: [-266, -198, 492, 362], edge: [-256, 216], app: [-22, -42], cust: [-190, -126], chk: [146, -126], llm: [146, 42], src: [-190, 42], ask: [-88, -160, 150, 'bl'], bot: [130, -18, 150, 'br'] },
    phone: { viewBox: [-180, -206, 360, 400], edge: [-174, 174], app: [-3, -14], cust: [-129, -77], chk: [123, -77], llm: [123, 49], src: [-129, 49], ask: [-92, -150, 140, 'bl'], bot: [108, -34, 118, 'br'] }
  };
  var STEPS = ['An answer with no source', 'The company pays for it', 'Why a model guesses', 'Sources, and a way out', 'Check each quote in code', 'Exact values from your systems', 'Count the wrong answers', 'When to check, and dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 4, 3];
  // the state of the drawing for each step: 0 to 5 are the older ones, 6 is "Why a model guesses", 7 is "When to check". The lists under this line have the order of the states
  var MAP = [0, 1, 6, 2, 3, 4, 5, 7];
  // ca: the customer and the code, al: the code and the model, sa: the source and the code, ck: the code and the check
  var HOT = [[['ca'], ['al'], ['al', 'ca']], [['al'], ['ck', 'sa'], ['ca']], [['sa', 'al'], ['al', 'ca'], ['ck']], [['al'], ['sa', 'ck'], ['ck']], [['al'], ['sa', 'al'], ['ck']], [['sa', 'al'], ['ck'], ['al'], ['ca']], [['ca', 'al'], ['al'], ['al', 'ca']], [['ca'], ['sa', 'ck'], ['al']]];
  var HI = [[['cust'], ['llm'], ['llm']], [['llm'], ['src'], ['app']], [['src'], ['llm'], ['chk']], [['llm'], ['chk', 'src'], ['chk']], [['llm'], ['src'], ['chk']], [['src'], ['chk'], ['llm'], ['chk']], [['src'], ['llm'], ['cust']], [['cust'], ['src', 'chk'], ['app']]];
  // the kind, the name and the first beat of the two places
  var SRC = [['docs', 'Fee policy', 1], ['coins', 'The cost', 1], ['docs', 'Sources', 0], ['docs', 'Sources', 0], ['tool', 'Fee lookup', 1], ['docs', 'Test set', 0], ['docs', 'Fee policy', 0], ['docs', 'Sources', 1]];
  var CHK = [null, ['scales', 'Tribunal', 1], ['person', 'A person', 2], ['gate', 'Quote check', 0], ['gate', 'Schema', 2], ['form', 'Score', 1], null, ['gate', 'Quote check', 1]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1; var real = s; s = MAP[s];
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, src = SRC[s] && at(SRC[s][2]) ? SRC[s] : null, chk = CHK[s] && at(CHK[s][2]) ? CHK[s] : null;
    var O = { cust: g('person', 'cust'), app: g('app', 'app'), llm: g('model', 'llm') };
    if (src) O.src = g(src[0], 'src'); if (chk) O.chk = g(chk[0], 'chk');
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + (s && s !== 6 ? link('sa', s === 1 ? 'app' : 'src', s === 1 ? 'src' : 'app', s === 4 ? 'both' : 'end') : '') + link('ck', 'app', 'chk', 'end');
    var bad = s === 0 && at(1) || s === 1 && b === 0 || s === 3 && at(2) || s === 4 && (b === 0 || b === 2) || s === 5 && b === 2 || s === 6 && at(1);
    var x = O.src, y = O.chk, ents = (!y ? '' : y && chk[0] === 'scales' ? D.Scales({ x: y.x, y: y.y, tilt: 1, enter: now(1) }) :
        chk[0] === 'person' ? D.Person({ x: y.x, y: y.y, role: 'agent', face: 'left', highlight: hi.chk, enter: now(2) }) :
        chk[0] === 'gate' ? D.Gate({ x: y.x, y: y.y, state: s === 3 && b < 2 || s === 7 ? 'open' : 'closed', highlight: hi.chk, enter: s === 4 || s === 7 && now(1) }) :
        D.Form({ x: y.x, y: y.y, title: 'Score', rows: [{ label: 'correct', mark: 'ok' }, { label: 'abstain' }, { label: 'wrong', mark: 'bad' }], highlight: hi.chk, enter: now(1) })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (!x ? '' : src[0] === 'tool' ? D.Tool({ x: x.x, y: x.y, highlight: hi.src, enter: now(1) }) : src[0] === 'coins' ? D.Coins({ x: x.x, y: x.y, highlight: hi.src, enter: now(1) }) : D.Docs({ x: x.x, y: x.y, dim: s === 0 || s === 6, highlight: hi.src, enter: s === 0 || s === 7 ? now(1) : s !== 3 && now(0) })) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'bob', glasses: true, hair: '#C3C6CB', shirt: '#7C93A3', wears: 'cardigan', skin: 'light', face: 'right', highlight: hi.cust });
    var nm = function (k, text) { return O[k] ? P({ x: O[k].x, y: G.under(O[k]), text: text, tone: hi[k] ? 'mint' : 'plain' }) : ''; };
    var over = nm('cust', 'Customer') + nm('app', 'Your code') + nm('llm', s === 1 ? 'A chatbot' : 'The model') + nm('src', src && src[1]) + nm('chk', chk && chk[1]);
    var pk = '', anims = [];
    var say = function (k, text, tone, from) { var w = F[k]; return S({ x: w[0], y: w[1], text: text, tone: tone, tail: w[3], max: w[2], hold: phone, enter: now(from) }); };
    // a note stands under the name of its object; on the phone, the two upper objects have it over them
    var note = function (k, text, tone, from) {
      var up = phone && (k === 'cust' || k === 'chk'), w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, tall = k === 'cust' || chk && chk[0] === 'person' ? 48 : 34;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.edge[0] + w, Math.min(F.edge[1] - w, O[k].x)), y: up ? O[k].y - tall : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var ASK = 'What is your late fee?';
    if (s === 0) {
      over += say('ask', ASK, 'ask', 0);
      if (at(1)) over += note('src', 'not in the prompt', 'danger', 1) + note('llm', 'the likely words', 'sand', 1);
      if (at(2)) over += say('bot', 'The late fee is $29.', 'bad', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('al', 'q2', 'req');
      if (now(2)) { go('al', 'a', 'poison', { back: true }); go('ca', 'a2', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += note('llm', 'false promise', 'danger', 0);
      if (at(1)) over += note('src', 'about 650 dollars', 'danger', 1) + note('chk', 'the airline pays', 'sand', 1);
      if (at(2)) over += note('app', 'the same risk', 'sand', 2);
      if (now(0)) go('al', 'a', 'poison', { back: true });
      if (now(1)) { go('ck', 'c', 'msg'); go('sa', 'd', 'heavy', { delay: 1000 }); }
      if (now(2)) go('ca', 'a2', 'back', { back: true });
    }
    if (s === 2) {
      over += note('src', 'the fee policy', 'violet', 0);
      if (b < 2) over += say('ask', ASK, 'ask', -1); else over += say('ask', 'Can I pay in euros?', 'ask', 2);
      if (b === 1) over += say('bot', 'The late fee is $30.', 'good', 1);
      if (at(2)) over += note('app', 'not in the sources', 'sand', 2) + note('chk', 'takes over', 'mint', 2);
      if (now(0)) { go('sa', 'd', 'msg'); go('al', 'd2', 'msg', { delay: 1000 }); }
      if (now(1)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('ck', 'h', 'req');
    }
    if (s === 3) {
      over += note('llm', 'quotes first', 'violet', 0);
      if (b === 1) over += note('chk', 'quote found', 'mint', 1);
      if (at(2)) over += note('chk', 'no such quote', 'danger', 2) + note('app', 'blocked', 'danger', 2);
      if (now(0)) go('al', 'a', 'back', { back: true });
      if (now(1)) { go('sa', 'd', 'msg'); go('ck', 'c', 'back', { delay: 1000 }); }
      if (now(2)) go('ck', 'c', 'poison');
    }
    if (s === 4) {
      if (b === 0) over += note('llm', '$29 each time', 'danger', 0);
      if (at(1)) over += note('src', 'the real fee: $30', 'mint', 1) + (b === 1 ? note('llm', 'only the sentence', 'sand', 1) : note('llm', 'an invented label', 'danger', 2) + note('chk', 'blocked', 'mint', 2));
      if (now(0)) go('al', 'a', 'poison', { back: true });
      if (now(1)) { go('sa', 'd', 'back'); go('al', 'd2', 'back', { delay: 1000 }); }
      if (now(2)) go('ck', 'c', 'poison');
    }
    if (s === 5) {
      over += note('src', 'known answers', 'violet', 0);
      if (at(1)) over += b < 3 ? note('chk', 'three counts', 'sand', 1) : note('chk', 'fewer wrong ones', 'mint', 3);
      if (at(2)) over += note('llm', '75% wrong', 'danger', 2);
      if (at(3)) over += note('cust', 'needs an answer', 'sand', 3);
      if (now(0)) { go('sa', 'd', 'req'); go('al', 'd2', 'req', { delay: 1000 }); }
      if (now(1)) go('ck', 'c', 'back');
      if (now(2)) go('al', 'a', 'poison', { back: true });
      if (now(3)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 6) {
      over += note('src', 'missing', 'danger', 0);
      if (at(1)) over += note('llm', 'a price is likely', 'sand', 1);
      if (at(2)) over += say('bot', '$29', 'bad', 2) + note('app', 'no error', 'danger', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('al', 'q2', 'req', { delay: 1000 }); }
      if (now(2)) { go('al', 'a', 'poison', { back: true }); go('ca', 'a2', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 7) {
      if (b === 0) over += note('cust', 'you read it', 'mint', 0);
      if (at(1)) over += note('src', 'a rule, a fee', 'violet', 1) + note('chk', 'each quote', 'mint', 1);
      if (at(2)) over += note('app', 'the amount: your system', 'sand', 2);
      if (now(0)) go('ca', 'a', 'back', { back: true });
      if (now(1)) { go('sa', 'd', 'msg'); go('ck', 'c', 'back', { delay: 1000 }); }
      if (now(2)) go('al', 'd2', 'back');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[real].t + '. A customer asks about a late fee, your code calls the model, and the answer comes back through your code. ' +
        ['The prompt has no fee policy, and the model makes up a fee of $29.', 'A chatbot made a false promise, and a tribunal made the company pay.', 'With sources, the answer is $30. For a question about euros, a person takes over.', 'The code looks for each quote in the sources, and blocks an answer with a quote that is not there.', 'A tool gives the real fee, and a schema blocks an invented label.', 'A test set gives three counts: correct, abstained and wrong.', 'The place for the fee policy is empty, the model takes a likely word, a price, and nothing marks it as a guess.', 'A person reads a draft, sources and a quote check protect a rule, and an amount comes from your system.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d6', title: 'Cutting hallucination', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['checked answer', '#9fd28f'], ['sources', '#efb041', 1], ['made up', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.649, "beats": [{"t": 0.5, "d": 3.68, "text": "A customer asks the bot of Victor how much the late fee is."}, {"t": 4.93, "d": 4.033, "text": "His code sends the question to the model, but the prompt has no fee policy."}, {"t": 9.713, "d": 3.637, "text": "The bot says $29, and Victor's log shows no error."}], "rule": ["warn", "The trap", "A fluent answer is not a checked answer."]}, {"dur": 16.229, "beats": [{"t": 0.5, "d": 4.931, "text": "The chatbot of Air Canada promised a discount that the real policy did not allow."}, {"t": 6.181, "d": 5.607, "text": "A tribunal made the airline pay about 650 Canadian dollars, plus interest and fees."}, {"t": 12.538, "d": 2.391, "text": "The same can happen to the company of Victor."}], "rule": ["insight", "Key idea", "A check is cheap next to a promise that you must keep."]}, {"dur": 15.013, "beats": [{"t": 0.5, "d": 3.525, "text": "The question arrives, and the place for the policy is empty."}, {"t": 4.775, "d": 4.272, "text": "The model picks a likely next word, and here that is a price."}, {"t": 9.798, "d": 3.915, "text": "So a price goes back to the customer, and nothing marks it as a guess."}], "rule": ["insight", "Key idea", "Some next word is always likely, with a fact or without one."]}, {"dur": 16.445, "beats": [{"t": 0.5, "d": 4.617, "text": "Now the fee policy goes from the sources through the code to the model."}, {"t": 5.867, "d": 3.219, "text": "The answer that comes back is $30."}, {"t": 9.836, "d": 5.309, "text": "No source covers euros, so the exact words come back, and the code calls a person."}], "rule": ["tip", "Tip", "Log every way out. The questions show which page to write next."]}, {"dur": 13.187, "beats": [{"t": 0.5, "d": 3.055, "text": "The model sends its quotes first, and then the answer."}, {"t": 4.305, "d": 3.5, "text": "The code compares each quote with the sources, and the gate opens."}, {"t": 8.556, "d": 3.332, "text": "One quote is not there, so the gate stays closed."}], "rule": ["next", "Rule", "Check every quote in code before anyone sees the answer."]}, {"dur": 14.637, "beats": [{"t": 0.5, "d": 3.769, "text": "From memory, the model gives the same wrong amount each time."}, {"t": 5.019, "d": 4.358, "text": "Now a function reads the real amount, and the model only writes the sentence."}, {"t": 10.127, "d": 3.21, "text": "An invented label stops at the schema, which has a fixed list."}], "rule": ["next", "Rule", "Exact values come from your systems, never from the model."]}, {"dur": 23.999, "beats": [{"t": 0.5, "d": 3.652, "text": "A test set sends its questions through the same code."}, {"t": 4.902, "d": 4.83, "text": "Each reply goes into one of three counts: correct, abstained or wrong."}, {"t": 10.481, "d": 6.978, "text": "One model of a public test was wrong 75% of the time, because it almost never abstained."}, {"t": 18.209, "d": 4.49, "text": "So Victor pushes the wrong count down, and he still gives an answer to the customer."}], "rule": ["insight", "Key idea", "A bot that refuses everything is safe, but nobody can use it."]}, {"dur": 15.147, "beats": [{"t": 0.5, "d": 4.489, "text": "For an idea or a draft, a person reads the text, and that is enough."}, {"t": 5.739, "d": 4.462, "text": "For a rule that a customer acts on, add the sources and the quote check."}, {"t": 10.951, "d": 2.895, "text": "For an amount, the code takes the value from your system."}], "rule": ["next", "Rule", "The cost of a wrong answer decides how much you check."]}]} };
  window.LESSON_STAGE = keep;
})();
