/* w14d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d6 · Talking about your project: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even). Links are 4 cells long.
   The story is a zigzag: the newest eval run -(V)-> the story card -(U)-> you -(V)-> the interviewer. The customer
   -(V)-> you brings the problem, which the story opens with.
   Step 4: you -(U)-> a STAR card (situation, task, action, result).
   Step 5: your job (a vault) -(-U)-> your check (a gate) -(-U)-> the interviewer. Names and volumes stay in the vault;
   only the pattern (an idempotency key) leaves.
   All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    run: G.ledger(-280, 28), card: G.form(-168, -28), you: G.person(-56, 28), boss: G.person(56, -28),
    cust: G.person(-168, 84), star: G.form(56, 84), check: G.gate(168, 28), job: G.vault(280, 84)
  };
  var STEPS = [
    { t: 'Problem first', short: 'Your own numbers', sec: 0 },
    { t: 'Your own numbers', short: 'The probes', sec: 1 },
    { t: 'The probes', short: 'STAR stories', sec: 2 },
    { t: 'STAR stories', short: 'Payments, safely', sec: 3 },
    { t: 'Payments, safely', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  function right(items, on, from) { return list(290, -160, items, on, from); }
  function low(items, on, from) { return list(310, 64, items, on, from); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  var NAMES = { run: 'newest eval run', card: 'story card', you: 'you', boss: 'interviewer', cust: 'customer' };
  var BASE = [['run', 'card'], ['card', 'you'], ['you', 'boss'], ['cust', 'you']];
  var UP = { card: 1 };  // names above the object
  function youSay(text, on) { return enterG(on, D.Say({ x: -200, y: -150, text: text, from: 'person', tail: 'br', max: 250 })); }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = {}, dim = {};
    var H = function (ks) { ks.forEach(function (k) { hi[k] = true; }); };
    if (s === 0) { dim.run = dim.card = true; H([['you'], ['cust'], ['you', 'boss']][b]); }
    if (s === 1) { dim.cust = true; H([['run'], ['card'], ['card']][b]); }
    if (s === 2) { dim.run = dim.card = dim.cust = true; H([['boss'], ['you'], ['you']][b]); }
    if (s === 3) { dim.run = dim.card = dim.cust = true; H([['star'], ['you'], ['star']][b]); }
    if (s === 4) { dim.run = dim.card = dim.cust = true; H([['job'], ['check'], ['check']][b]); }
    var L = {};
    BASE.forEach(function (c) {
      var id = c[0] + c[1];
      L[id] = D.Connect(O[c[0]], O[c[1]], { id: id, variant: dim[c[0]] || dim[c[1]] ? 'dashed' : 'solid' });
    });
    if (s === 3) L.ys = D.Connect(O.you, O.star, { id: 'ys' });
    if (s === 4) {
      L.jc = D.Connect(O.job, O.check, { id: 'jc' });
      L.cb = D.Connect(O.check, O.boss, { id: 'cb' });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var cardRows = [{}, {}, {}, { short: true }];
    if (s === 1 && at(1)) cardRows = [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }, { mark: at(2) ? 'ok' : null, short: true }];
    if (s > 1) cardRows = [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }];
    var starRows = [{ label: 'S' }, { label: 'T' }, { label: 'A' }, { label: 'R' }];
    if (s === 3) starRows.forEach(function (r, i) { if (i < [2, 3, 4][b]) r.mark = 'ok'; });
    var ents =
      D.Ledger({ x: O.run.x, y: O.run.y, rows: s === 1 && at(0) ? 8 : 6, highlight: hi.run, dim: dim.run }) +
      D.Form({ x: O.card.x, y: O.card.y, rows: cardRows, highlight: hi.card, dim: dim.card }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust, dim: dim.cust }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'right', highlight: hi.you, dim: dim.you }) +
      D.Person({ x: O.boss.x, y: O.boss.y, role: 'person', face: 'left', highlight: hi.boss, dim: dim.boss });
    if (s === 3) ents += D.Form({ x: O.star.x, y: O.star.y, rows: starRows, highlight: hi.star });
    if (s === 4) ents += D.Vault({ x: O.job.x, y: O.job.y, highlight: hi.job }) +
      D.Gate({ x: O.check.x, y: O.check.y, state: b === 0 ? 'closed' : 'open', highlight: hi.check });

    var over = Object.keys(NAMES).map(function (k) {
      if (dim[k]) return '';
      var tone = hi[k] ? 'mint' : 'plain', o = O[k];
      return P({ x: o.x, y: UP[k] ? o.y - 44 : G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var nm = function (k, text) { return P({ x: O[k].x, y: G.under(O[k]), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    if (s === 3) over += nm('star', 'STAR story');
    if (s === 4) over += nm('job', 'your job') + P({ x: O.check.x - 12, y: O.check.y + 58, text: 'confidential check', tone: hi.check ? 'mint' : 'plain' });

    var m = mover();
    if (s === 0) {
      over += b === 0 ? youSay('I built a RAG app with Claude and pgvector.', true) : youSay('Customers ask the same questions every day.', now(1));
      if (now(0)) m.go('youboss', 't', 'mine');
      over += P({ x: O.boss.x + 92, y: O.boss.y - 10, text: at(1) ? 'now: why it matters' : 'a tool, but no reason', tone: at(1) ? 'mint' : 'sand' });
      if (at(1)) over += right([['1. the problem', 'violet']], now(1));
      if (now(1)) m.go('custyou', 'p', 'req');
      if (at(2)) over += right([['2. the user · 3. what you built', 'violet'], ['4. decisions · 5. how you measured', 'violet'], ['6. what comes next', 'violet']], now(2), 1);
      if (now(2)) m.go('youboss', 'p2', 'req');
    }
    if (s === 1) {
      if (now(0)) m.go('runcard', 'n', 'mine');
      if (at(1)) over += right([['pass^3 91% on 23 tasks', 'violet'], ['p95 about 2.5 s per turn', 'violet']], now(1));
      if (now(1)) m.go('cardyou', 'n2', 'mine');
      if (at(2)) over += right([['1 task moves pass^3 by 4 points', 'violet'], ['never a number from memory', 'danger']], now(2), 2);
      if (now(2)) m.go('youboss', 'n3', 'mine');
    }
    if (s === 2) {
      over += enterG(now(0), D.Say({ x: 216, y: -150, text: 'Who made the call?', from: 'person', tail: 'bl', max: 200 }));
      if (now(0)) m.go('youboss', 'q', 'req', { back: true });
      if (at(1)) over += youSay('I did: the tool only requests a payment.', now(1));
      if (now(1)) m.go('youboss', 'a', 'mine');
      if (at(2)) over += low([['How do you know?', 'violet'], ['What if the answer is wrong?', 'violet'], ['Why this library version?', 'violet']], now(2));
    }
    if (s === 3) {
      over += right([['situation · task', 'violet']], now(0));
      if (now(0)) m.go('ys', 's', 'mine');
      if (at(1)) over += right([['action: say I for your part', 'violet']], now(1), 1) +
        youSay('My teammate built the dashboard. I designed the retry policy.', now(1));
      if (at(2)) over += right([['result: a number, and how you know', 'violet']], now(2), 2);
      if (now(2)) m.go('youboss', 'r', 'mine');
    }
    if (s === 4) {
      over += P({ x: O.job.x + 38, y: O.job.y - 64, text: 'names · volumes · incidents · code', tone: 'danger' });
      if (at(1)) over += right([['every retry carries a key', 'mint']], now(1));
      if (now(1)) { m.go('jc', 'k', 'back'); m.go('cb', 'k2', 'back', { delay: 1100 }); }
      if (at(2)) over += youSay('A bill-payment service at large scale.', now(2)) +
        right([['flagged: a name, an amount, a date', 'sand']], now(2), 1);
    }
    return { links: links, ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A project story on an isometric floor: your newest eval run fills a story card, the card goes to you, and you tell the story to an interviewer, with a customer who brings the problem. Later steps add a STAR card for stories from work, and a vault for your job whose names and volumes stay inside, while only a pattern passes a check gate to the interviewer.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var open = s === 0 ? [['A list of tools', 'bad'], ['The problem', 'good'], ['Problem, then the rest', 'good']][b] : ['The problem', 'good'];
    var nums = s === 0 ? ['Not checked yet', 'warn'] : s === 1 ? [['The newest eval run', 'good'], ['The story card', 'good'], ['Your files only', 'good']][b]
      : ['Your files only', 'good'];
    var priv = s < 4 ? ['Not checked yet', 'warn'] : [['Names and volumes', 'good'], ['Only the pattern leaves', 'good'], ['Checked by a script', 'good']][b];
    return [['What do you open with?', open[0], open[1]], ['Where do the numbers come from?', nums[0], nums[1]], ['What stays private?', priv[0], priv[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w14d6', title: 'Talking about your project', level: 'Intermediate',
    legend: [['the problem', '#f3b47f'], ['your story', '#b79ce6'], ['a pattern', '#9fd28f']],
    viewBox: [-394, -184, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.735, "beats": [{"t": 0.5, "d": 8.507, "text": "Most people open the deep dive with tools: I built a RAG app with Claude and pgvector. That gives the interviewer no reason."}, {"t": 9.757, "d": 5.757, "text": "Open with the problem instead. Customers ask the same questions every day, and they check their bills by hand."}, {"t": 16.263, "d": 5.172, "text": "Then follow the order: the user, what you built, the decisions, how you measured it, and what comes next."}], "rule": ["insight", "Key idea", "Lead with the problem, never with the tools."]}, {"dur": 26.869, "beats": [{"t": 0.5, "d": 6.023, "text": "Every number in the story comes from your newest eval run. The story card reads that run for you."}, {"t": 7.273, "d": 9.092, "text": "The sample card says pass^3 is 91% on 23 tasks. The p95 latency is about 2.5 seconds per turn."}, {"t": 17.115, "d": 8.454, "text": "One task moves pass^3 by about 4 points, so say the sample size too. Never say a number that your files do not show."}], "rule": ["warn", "Watch out", "Never say a number that is not in your files."]}, {"dur": 23.267, "beats": [{"t": 0.5, "d": 4.507, "text": "Then the probes start. The interviewer asks: who made the call?"}, {"t": 5.757, "d": 8.527, "text": "Answer with I and the reason. I did: the payment tool only requests a payment, because the model must never move money."}, {"t": 15.034, "d": 6.932, "text": "Prepare one honest line for each probe: how do you know, what happens when the answer is wrong, and why this library version."}], "rule": ["tip", "Tip", "Say each line out loud before the interview."]}, {"dur": 25.564, "beats": [{"t": 0.5, "d": 8.192, "text": "Behavioral rounds want stories from your job. STAR gives each story four parts: situation, task, action and result."}, {"t": 9.442, "d": 8.621, "text": "In the action part, say I for your part, and credit others precisely. My teammate built the dashboard. I designed the retry policy."}, {"t": 18.813, "d": 5.451, "text": "End with a result that has a number, and say how you know it. Prepare one story with a disagreement too."}], "rule": ["tip", "Tip", "Prepare one story with a disagreement."]}, {"dur": 23.438, "beats": [{"t": 0.5, "d": 6.882, "text": "Your payments work is your strongest material. But the names, volumes, incidents and code of your employer stay private."}, {"t": 8.132, "d": 7.788, "text": "Only the pattern leaves. Every payment retry carries a key, so it never charges twice, and your agent works the same way."}, {"t": 16.67, "d": 5.469, "text": "A small script flags names, amounts and dates in your story. When in doubt, leave it out."}], "rule": ["next", "Next", "Lesson 126: Final mock is the final mock interview."]}]} };
  window.LESSON_STAGE = keep;
})();
