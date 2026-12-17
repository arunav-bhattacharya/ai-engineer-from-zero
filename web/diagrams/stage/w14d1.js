/* w14d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d1 · How AI interviews run: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One loop as a zigzag path: the candidate -(V)-> the recruiter screen -(U)-> the take-home -(V)-> live coding -(U)->
   system design -(V)-> the deep dive -(U)-> the values round -(-V)-> the debrief. Names of the rounds in the top row
   sit above them; the rounds in the bottom row carry their names below. The chain is centred on the stage (live coding,
   x = -28, on the centre line); notes stand in two columns at x = -28 ± 220, and step 1's middle note on the centre line.
   Step 1 walks the loop; step 2 tags each round with its AI rule; step 3 shows where algorithms are still asked;
   step 4 lights what each round tests; step 5 sends the votes to the debrief; step 6 sends one email per loop.
   Numbers: 62% of 400 leaders (Karat, vendor data); LeetCode Discuss: Google 7 of 9, Stripe 10 of 10. All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    cand: G.person(-364, 28), screen: G.person(-252, -28), take: G.docs(-140, 28), code: G.app(-28, -28),
    design: G.server(84, 28), deep: G.lens(196, -28), values: G.person(308, 28), debrief: G.scales(196, 84)
  };
  var STEPS = [
    { t: 'The rounds of one loop', short: 'One AI rule per round', sec: 0 },
    { t: 'One AI rule per round', short: 'Algorithms, in some places', sec: 1 },
    { t: 'Algorithms, in some places', short: 'What each round tests', sec: 2 },
    { t: 'What each round tests', short: 'Votes, then the debrief', sec: 3 },
    { t: 'Votes, then the debrief', short: 'One email before the rounds', sec: 3 },
    { t: 'One email before the rounds', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script
  var UP = { screen: 1, code: 1, deep: 1 };  // rounds in the top row: their pills go above them

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  function left(items, on, from) { return list(-248, -160, items, on, from); }
  function right(items, on, from) { return list(192, -160, items, on, from); }
  function mid(items, on) { return list(-28, -130, items, on); }   // on the centre line, one row below the columns
  // the y of the k-th pill of a round: above a top-row round, below a bottom-row round
  function py(k, n) { var o = O[k]; return UP[k] ? o.y - 40 - 26 * n : G.under(o) + 26 * n; }
  function tag(k, text, tone, on) { return enterG(on, P({ x: O[k].x, y: py(k, 1), text: text, tone: tone })); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  var NAMES = { cand: 'candidate', screen: 'screen', take: 'take-home', code: 'live coding', design: 'system design', deep: 'deep dive', values: 'values', debrief: 'debrief' };
  var CHAIN = [['cand', 'screen'], ['screen', 'take'], ['take', 'code'], ['code', 'design'], ['design', 'deep'], ['deep', 'values'], ['values', 'debrief']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = {}, dim = {};
    var H = function (ks) { ks.forEach(function (k) { hi[k] = true; }); };
    var Dm = function (ks) { ks.forEach(function (k) { dim[k] = true; }); };
    if (s === 0) H([['screen', 'take', 'code'], ['design'], ['deep', 'values', 'debrief']][b]);
    if (s === 1) H([['take'], ['code'], ['code', 'design']][b]);
    if (s === 2) { Dm(['screen', 'deep', 'values', 'debrief']); H([['code'], ['take', 'code'], ['cand']][b]); }
    if (s === 3) { Dm(['debrief']); H([['screen', 'code'], ['design', 'deep'], ['design', 'deep']][b]); }
    if (s === 4) { Dm(['cand']); H([['code', 'design'], ['debrief'], ['debrief']][b]); }
    if (s === 5) { Dm(['debrief']); H([['cand', 'screen'], ['cand', 'screen'], ['screen', 'code']][b]); }
    var L = {};
    CHAIN.forEach(function (c) {
      var id = c[0] + c[1], solid = !dim[c[0]] && !dim[c[1]];
      L[id] = D.Connect(O[c[0]], O[c[1]], { id: id, variant: solid ? 'solid' : 'dashed' });
    });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var tilt = s === 4 && b === 2 ? -1 : 0;
    var ents =
      D.Person({ x: O.cand.x, y: O.cand.y, role: 'student', face: 'right', highlight: hi.cand, dim: dim.cand }) +
      D.Person({ x: O.screen.x, y: O.screen.y, role: 'person', face: 'left', hold: 'phone', highlight: hi.screen, dim: dim.screen }) +
      D.Docs({ x: O.take.x, y: O.take.y, highlight: hi.take, dim: dim.take }) +
      D.App({ x: O.code.x, y: O.code.y, highlight: hi.code, dim: dim.code }) +
      D.Server({ x: O.design.x, y: O.design.y, highlight: hi.design, dim: dim.design }) +
      D.Lens({ x: O.deep.x, y: O.deep.y, highlight: hi.deep, dim: dim.deep }) +
      D.Person({ x: O.values.x, y: O.values.y, role: 'teacher', face: 'left', highlight: hi.values, dim: dim.values }) +
      D.Scales({ x: O.debrief.x, y: O.debrief.y, tilt: tilt, left: s === 4 && at(1) ? 'green' : null, right: s === 4 && at(1) ? 'orange' : null, highlight: hi.debrief, dim: dim.debrief });
    var over = Object.keys(NAMES).map(function (k) {
      if (dim[k]) return '';
      // the debrief sits low on the floor, so its name sits on its right
      if (k === 'debrief') return P({ x: O.debrief.x + 74, y: O.debrief.y + 40, text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' });
      return P({ x: O[k].x, y: py(k, 0), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var m = mover();
    if (s === 0) {
      over += left([['1. screen · 2. take-home · 3. live coding', 'sand']], now(0));
      if (at(1)) over += mid([['4. system design: numbers, no code', 'violet']], now(1));
      if (at(2)) over += right([['5. deep dive · 6. values · then the debrief', 'sand']], now(2));
      if (now(0)) { m.go('candscreen', 'c', 'req'); m.go('screentake', 'c2', 'req', { delay: 1100 }); m.go('takecode', 'c3', 'req', { delay: 2200 }); }
      if (now(1)) m.go('codedesign', 'c', 'req');
      if (now(2)) { m.go('designdeep', 'c', 'req'); m.go('deepvalues', 'c2', 'req', { delay: 1100 }); m.go('valuesdebrief', 'v', 'mine', { delay: 2200 }); }
    }
    if (s === 1) {
      over += tag('take', 'AI: welcome', 'mint', now(0));
      over += tag('code', 'AI: ?', 'danger', now(0)) + tag('design', 'AI: ?', 'danger', now(0));
      if (at(1)) over += left([['Anthropic: no AI unless told', 'plain'], ['Meta: one round with AI, one without', 'plain']], now(1));
      if (at(2)) over += right([['Canva: AI tools required', 'plain'], ['62% of organizations ban AI', 'danger']], now(2));
      if (now(0)) m.go('screentake', 'e', 'back');
    }
    if (s === 2) {
      over += left([['big tech: algorithms', 'violet'], ['Google 7 of 9 · LinkedIn 8 of 8', 'plain']], now(0));
      if (at(1)) over += right([['Stripe: 10 of 10 practical', 'mint'], ['AI labs: practical + design', 'mint']], now(1));
      if (at(2)) over += left([['split your hours by target', 'sand']], now(2), 2);
      if (now(0)) m.go('takecode', 'c', 'req');
    }
    if (s === 3) {
      over += tag('screen', 'why this company?', 'sand', now(0)) + tag('code', 'tested, checked code', 'sand', now(0));
      if (at(1)) over += tag('design', 'numbers, failures, evals', 'sand', now(1)) + tag('deep', 'decisions, what broke', 'sand', now(1));
      if (at(2)) over += left([['bring up idempotency', 'mint']], now(2)) + right([['retries and durable runs', 'mint']], now(2));
    }
    if (s === 4) {
      over += left([['each vote is written alone, first', 'violet']], now(0));
      over += tag('code', 'vote: strong yes', 'mint', now(0)) + tag('design', 'vote: no', 'danger', now(0));
      if (at(1)) over += right([['the hiring manager weighs the votes', 'sand']], now(1));
      if (at(2)) over += left([['coding cannot rescue design', 'danger']], now(2), 1);
      if (now(1)) m.go('valuesdebrief', 'v', 'mine');
    }
    if (s === 5) {
      if (now(0)) over += enterG(true, S({ x: -330, y: -112, text: 'For each round: the AI rule? the language? the setup?', from: 'person', tail: 'bl', max: 230 }));
      if (now(1)) over += enterG(true, S({ x: -330, y: -112, text: 'How long does it run? Who runs it? What is strong?', from: 'person', tail: 'bl', max: 230 }));
      if (at(2)) over += enterG(now(2), S({ x: -230, y: -112, text: 'Live coding: no AI, Python only, an online editor.', from: 'person', tail: 'bl', max: 230 }));
      if (at(2)) over += tag('code', 'AI: no · Python', 'mint', now(2));
      over += left([['one email per loop', 'sand']], now(0)) + right([['answers kept in writing', 'sand']], now(0));
      if (now(0) || now(1)) m.go('candscreen', 'q', 'req');
      if (now(2)) m.go('candscreen', 'a', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'One interview loop on an isometric floor: the candidate goes from the recruiter screen to a take-home, live coding, system design, a deep dive and a values round. The votes then go to a debrief. Each round has its own AI rule, and one email asks for the rules.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var round = s === 0 ? [['Screen to live coding', 'good'], ['System design', 'good'], ['Deep dive to debrief', 'good']][b]
      : s === 1 ? [['The take-home', 'good'], ['The live rounds', 'warn'], ['The live rounds', 'warn']][b]
      : s === 2 ? [['Live coding', 'good'], ['Practical coding', 'good'], ['Your prep plan', 'good']][b]
      : s === 3 ? [['Screen and coding', 'good'], ['Design and deep dive', 'good'], ['Design and deep dive', 'good']][b]
      : s === 4 ? [['Every round', 'good'], ['The debrief', 'good'], ['The debrief', 'warn']][b]
      : [['All of them', 'good'], ['All of them', 'good'], ['Live coding', 'good']][b];
    var ai = s === 0 ? ['Not asked yet', 'warn']
      : s === 1 ? [['Welcome in the take-home', 'good'], ['Unknown in live coding', 'bad'], ['62% of firms ban it', 'warn']][b]
      : s === 2 ? ['Ask each round', 'warn'] : s === 3 ? ['Ask each round', 'warn'] : s === 4 ? ['Ask each round', 'warn']
      : [['Asked in the email', 'warn'], ['Asked in the email', 'warn'], ['No AI, in writing', 'good']][b];
    var test = s === 0 ? [['Fit, then code', 'good'], ['Numbers, no code', 'good'], ['Decisions and judgment', 'good']][b]
      : s === 1 ? ['How you follow the rule', 'warn']
      : s === 2 ? [['Algorithms, at big tech', 'warn'], ['Real tasks', 'good'], ['Your target', 'good']][b]
      : s === 3 ? [['Fit and checked code', 'good'], ['Numbers and decisions', 'good'], ['Your backend years', 'good']][b]
      : s === 4 ? [['One vote per round', 'good'], ['The votes, side by side', 'good'], ['Each round alone', 'warn']][b]
      : ['A loop with no gaps', 'good'];
    return [['Which round?', round[0], round[1]], ['Is AI allowed?', ai[0], ai[1]], ['What does it test?', test[0], test[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w14d1', title: 'How AI interviews run', level: 'Intermediate',
    legend: [['the candidate', '#f3b47f'], ['a vote', '#b79ce6'], ['a reply', '#9fd28f']],
    viewBox: [-468, -198, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.912, "beats": [{"t": 0.5, "d": 6.793, "text": "One job, one loop. A recruiter call comes first, then a take-home and a live coding round."}, {"t": 8.043, "d": 6.165, "text": "Next comes system design. You sketch a whole system out loud, with numbers, and you write no code."}, {"t": 14.957, "d": 5.655, "text": "Last, a deep dive into a past project and a values round. Then the team holds a debrief."}], "rule": ["insight", "Key idea", "Each round needs its own practice and has its own rules."]}, {"dur": 26.874, "beats": [{"t": 0.5, "d": 6.786, "text": "The email of the recruiter says: AI tools welcome in the take-home. It says nothing about the live rounds."}, {"t": 8.036, "d": 8.241, "text": "Anthropic bans AI in live rounds unless it says so. Meta has one coding round with AI and one without."}, {"t": 17.026, "d": 8.548, "text": "Canva requires AI tools. A Karat survey found that 62% of organizations ban AI in technical interviews."}], "rule": ["warn", "Watch out", "A rule for one round tells you nothing about the next round."]}, {"dur": 27.401, "beats": [{"t": 0.5, "d": 8.246, "text": "In 74 interviews that candidates reported, big tech still asked algorithms. Google asked them in 7 of 9."}, {"t": 9.496, "d": 8.783, "text": "Stripe was 10 of 10 practical: parse input, apply business rules. Anthropic and OpenAI leaned on practical coding and design."}, {"t": 19.029, "d": 7.073, "text": "So split your hours by target. Keep some algorithm practice for big tech, and spend the rest on practical coding and design."}], "rule": ["tip", "Tip", "Split your practice hours by the rounds that you will face."]}, {"dur": 26.05, "beats": [{"t": 0.5, "d": 7.439, "text": "The screen tests fit: why this company, and why this role. Coding tests working code that you checked yourself."}, {"t": 8.689, "d": 7.677, "text": "Design tests numbers first, then failure handling and evals. The deep dive tests your decisions, and how you measured them."}, {"t": 17.116, "d": 7.634, "text": "So bring up idempotency, retries and durable workflows before anyone asks. Your backend years count most in these rounds."}], "rule": ["insight", "Key idea", "Bring up idempotency and retries before anyone asks."]}, {"dur": 21.897, "beats": [{"t": 0.5, "d": 5.823, "text": "After each round, the interviewer writes feedback and a vote alone, before any talk with the others."}, {"t": 7.073, "d": 6.232, "text": "In the debrief, the team reads the votes. Then the hiring manager weighs them and decides."}, {"t": 14.055, "d": 6.542, "text": "So a great coding round cannot rescue a weak design round. Each round is its own piece of evidence."}], "rule": ["insight", "Key idea", "Each round is its own piece of evidence."]}, {"dur": 22.69, "beats": [{"t": 0.5, "d": 7.002, "text": "One email removes most surprises. For each round, ask about the AI rule, the language and the setup."}, {"t": 8.252, "d": 5.121, "text": "Also ask how long the round runs, who runs it, and what a strong performance looks like."}, {"t": 14.123, "d": 7.267, "text": "The reply comes back: no AI in live coding, Python only. Write it down, and practice in that setup."}], "rule": ["next", "Next", "Lesson 121: System design: RAG chatbot at scale runs a full system design round: a RAG chatbot at scale."]}]} };
  window.LESSON_STAGE = keep;
})();
