/* w02d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d8 · How models are trained: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One V line for pre-training: a library of text -(V, 11)-> the data mix (a Budget tray, 10 cells, Llama 3 shares
   50/25/17/8%) -(V, 9)-> the model. Each step adds its own parts around the model:
   step 1 the next-token odds 8 cells along V; step 2 a grid of 8 experts, the router link 6 cells along U;
   step 3 a chart of training tokens (Chinchilla amount 200B against 15T for Llama 3 8B);
   step 4 three post-training stations that feed the model: examples (U), raters (V) and a checker (-U);
   step 5 a customer 7 cells along U who pushes back.
   Each step is a run of beats (content/w02d8.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var SH = { x: -350, y: 63 }, MIX = { x: -196, y: -14 }, M = { x: -70, y: -77 };
  var O = { shelf: G.shelf(SH.x, SH.y), mix: G.budget(MIX.x, MIX.y, 10), llm: G.model(M.x, M.y), odds: G.odds(42, -133, 1, 3),
    docs: G.docs(14, -35), rater: G.person(28, -126), check: G.gate(-182, -133), cust: G.person(28, -28) };
  // the experts: two rows of four along V, the first one 6 cells along U from the model
  var EX = [[14, -35], [56, -56], [98, -77], [140, -98], [56, -14], [98, -35], [140, -56], [182, -77]];  // one-stud bricks, 3 cells apart
  var PICK = [1, 5];  // the two experts the router picks (illustrative)
  var SIZE = { x: 84, y: 56 };
  var RIGHT = [{ x: 290, y: -150 }, { x: 290, y: -114 }, { x: 290, y: -78 }, { x: 290, y: -42 }, { x: 290, y: -6 }];
  var LOW = [{ x: 290, y: 6 }, { x: 290, y: 42 }, { x: 290, y: 78 }, { x: 290, y: 114 }];
  var STEPS = [
    { t: 'Pre-training reads the data mix', short: 'Experts', sec: 0 },
    { t: 'Total versus active parameters', short: 'Size', sec: 1 },
    { t: 'Parameters, tokens and compute', short: 'Post-training', sec: 2 },
    { t: 'Post-training makes an assistant', short: 'Habits', sec: 3 },
    { t: 'Training leaves marks', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var MIXP = [{ n: 5, label: 'general', mat: 'purple' }, { n: 2.5, label: 'math', mat: 'blue' }, { n: 1.7, label: 'code', mat: 'green' }, { n: 0.8, mat: 'yellow' }];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var pk = '', anims = [], links = '', ents = '', over = '';
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var say = function (x, y, text, from, tail, k, o) { return S(Object.assign({ x: x, y: y, text: text, from: from, tail: tail, max: 200, enter: now(k) }, o || {})); };

    // the pre-training line, in every step
    var live = s === 0 && b === 0;
    var l1 = D.Connect(O.shelf, O.mix, { id: 'sm', variant: s === 0 ? 'solid' : 'dashed' }), l2 = D.Connect(O.mix, O.llm, { id: 'mm', variant: s === 0 ? 'solid' : 'dashed' });
    links += l1.svg + l2.svg;
    if (live) { go('sm', 'd0', 'write', { duration: 1200, delay: 300 }); go('mm', 'd1', 'write', { duration: 1100, delay: 1500 }); }
    var assistant = s === 4 || (s === 3 && b === 3);
    ents += D.Shelf({ x: SH.x, y: SH.y, highlight: s === 0 && b === 0 }) +
      D.Budget({ x: MIX.x, y: MIX.y, cap: 10, parts: s === 0 && b < 2 ? [] : MIXP, highlight: s === 0 && b === 2 });
    var modelEnt = D.Model({ x: M.x, y: M.y, label: assistant ? 'chat' : 'base', mat: assistant ? 'blue' : 'orange',
      highlight: (s === 0 && b === 1) || (s === 3 && b === 3) || (s === 1 && b === 0), glow: s === 3 && b === 3 });
    over += P({ x: SH.x + 88, y: SH.y + 28, text: 'Trillions of tokens', tone: s === 0 && b === 0 ? 'mint' : 'plain' });
    over += P({ x: -250, y: -50, text: s === 0 && b >= 2 ? 'Data mix (Llama 3)' : 'Data mix', tone: s === 0 && b === 2 ? 'mint' : 'plain' });
    over += P({ x: -6, y: -66, text: assistant ? 'Assistant' : 'Base model', tone: assistant ? 'mint' : 'plain' });

    if (s === 0) {
      var lo = D.Connect(O.llm, O.odds, { id: 'mo', variant: at(1) ? 'solid' : 'dashed' });
      if (at(1)) {
        links += lo.svg;
        ents += D.Odds({ x: O.odds.x, y: O.odds.y, gap: 3, max: 60, pct: true, bars: [{ label: ' due', p: 0.1, t: '10%' }], enter: now(1) });
        over += pill({ x: 92, y: -176 }, '"Your payment is" → " due"', 'violet', 1);
      }
      if (now(1)) go('mo', 'q', 'req', { duration: 1000, delay: 300 });
      over += pill(RIGHT[0], 'pre-training: long and costly', 'plain', 0);
      if (at(1)) over += pill(RIGHT[1], 'no labels: the answer is in the text', 'mint', 1);
      if (at(2)) over += pill(RIGHT[2], '50% general, 25% math', 'sand', 2) + pill(RIGHT[3], '17% code, 8% other languages', 'sand', 2);
      if (at(3)) over += pill(RIGHT[4], 'after the cutoff: RAG', 'danger', 3);
    }
    if (s === 1) {
      var lr = D.Connect(O.llm, G.brick(EX[0][0], EX[0][1], 1), { id: 'rt', variant: 'solid' });
      links += lr.svg;
      var order = EX.map(function (e, i) { return i; }).sort(function (p, q) { return EX[p][1] - EX[q][1]; });
      order.forEach(function (i) {
        var on = b === 0 || PICK.indexOf(i) >= 0;
        ents += D.Brick({ x: EX[i][0], y: EX[i][1], n: 1, mat: 'green', dim: !on, highlight: b >= 1 && on });
      });
      if (at(1)) over += pill({ x: -2, y: -8 }, 'router', 'violet', 1);
      over += P({ x: 112, y: -140, text: b === 0 ? 'one dense block' : 'experts: 2 of 8 on', tone: 'plain' });
      if (now(0) || now(1)) go('rt', 'tk', 'req', { duration: 1100, delay: 300 });
      over += pill(LOW[0], 'dense: every token, every parameter', 'plain', 0);
      if (at(1)) over += pill(LOW[1], 'MoE: a few experts per token', 'violet', 1);
      if (at(2)) over += pill(LOW[2], 'gpt-oss-120b: 117B total, 5.1B active', 'sand', 2);
      if (at(3)) over += pill(LOW[3], 'memory: about 80 GB', 'danger', 3);
    }
    if (s === 2) {
      over += pill(RIGHT[0], 'N parameters, D tokens, C compute', 'plain', 0);
      if (at(1)) over += pill(RIGHT[1], 'C ≈ 6 × N × D', 'violet', 1) + pill(RIGHT[2], 'Llama 3 405B: ≈ 3.8 × 10^25 FLOPs', 'sand', 1);
      if (at(2)) over += pill(RIGHT[3], 'Chinchilla: ≈ 20 tokens per parameter', 'mint', 2);
      if (at(3)) {
        ents += D.Odds({ x: SIZE.x, y: SIZE.y, gap: 4, max: 60, pct: true, enter: now(3),
          bars: [{ label: 'Chinchilla', p: 0.0133, t: '200B' }, { label: 'Llama 3 8B', p: 1, t: '15T' }] });
        over += pill({ x: SIZE.x + 30, y: SIZE.y + 52 }, 'tokens for an 8B model: about 75×', 'danger', 3);
      }
    }
    if (s === 3) {
      if (now(0)) over += say(-250, -150, 'What is a late fee?', 'person', 'br', 0) + say(120, -120, 'What is a grace period? How do I pay online?', 'bot', 'bl', 0);
      if (at(1)) {
        var ld = D.Connect(O.docs, O.llm, { id: 'sft', variant: 'solid' });
        links += ld.svg; ents += D.Docs({ x: O.docs.x, y: O.docs.y, count: 12, enter: now(1), highlight: now(1) });
        over += P({ x: O.docs.x + 12, y: G.under(O.docs), text: '1  SFT: example answers', tone: 'sand' });
        if (now(1)) go('sft', 'e', 'write', { duration: 1100, delay: 300 });
      }
      if (at(2)) {
        var lp = D.Connect(O.rater, O.llm, { id: 'pref', variant: 'solid' });
        links += lp.svg; ents = D.Person({ x: O.rater.x, y: O.rater.y, role: 'person', face: 'left', enter: now(2), highlight: now(2) }) + ents;
        over += P({ x: O.rater.x + 82, y: O.rater.y + 14, text: '2  preference: A or B?', tone: 'violet' });
        if (now(2)) go('pref', 'p', 'msg', { duration: 1100, delay: 300 });
      }
      if (at(3)) {
        var lc = D.Connect(O.check, O.llm, { id: 'rl', variant: 'solid' });
        links += lc.svg; ents = D.Gate({ x: O.check.x, y: O.check.y, state: 'open', enter: true, highlight: true }) + ents;
        over += P({ x: O.check.x - 6, y: O.check.y - 40, text: '3  checker: tests pass?', tone: 'mint' });
        go('rl', 'r', 'back', { duration: 1100, delay: 300 });
      }
      if (at(2)) over += pill(LOW[1], 'RLHF: a reward model; DPO: the pairs', 'plain', 2);
      if (at(3)) over += pill(LOW[2], 'InstructGPT: 1.3B beat 175B GPT-3', 'sand', 3);
    }
    if (s === 4) {
      var lu = D.Connect(O.cust, O.llm, { id: 'cu', variant: 'solid' });
      links += lu.svg; ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left' });
      over += say(150, -36, 'I am sure the fee was waived.', 'person', 'bl', 0, { max: 220 });
      over += say(-200, -150, 'You are right, it was waived.', 'bot', 'br', 0, { verdict: 'wrong', max: 220 });
      over += pill(LOW[0], 'sycophancy: agree, to please', 'danger', 0);
      if (at(1)) over += pill(LOW[1], 'April 2025: GPT-4o update rolled back', 'sand', 1);
      if (at(2)) over += pill(LOW[2], 'too cautious: safe requests refused', 'violet', 2);
      if (at(3)) over += pill(LOW[3], 'hallucination: a guess scores better', 'danger', 3);
      if (now(0)) go('cu', 'c', 'req', { duration: 1000, delay: 300 });
    }
    ents += modelEnt;
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric training line: a library of text feeds a data-mix tray, which feeds a model chip. Later steps add a grid of experts with a router, a chart of training tokens, three post-training stations (example answers, human raters and a checker), and a customer who pushes back.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var learn = s === 0 ? ['From trillions of tokens', 'good'] : s === 1 ? ['Experts inside one model', 'good'] : s === 2 ? ['One long training run', 'warn']
      : s === 3 ? [['Nothing new yet', 'warn'], ['Example answers', 'good'], ['Human picks', 'good'], ['Checkers', 'good']][b] : ['From what got rewarded', 'warn'];
    var cost = s === 0 ? ['The long, costly phase', 'bad'] : s === 1 ? (b < 2 ? ['Every parameter, every token', 'warn'] : ['Memory 117B, compute 5.1B', 'good'])
      : s === 2 ? ['C ≈ 6 × N × D', 'warn'] : s === 3 ? ['Small next to pre-training', 'good'] : ['Trust, if you never test', 'bad'];
    var app = assistantAt(s, b) ? (s === 4 ? ['Yes, but test its habits', 'warn'] : ['Yes: an assistant', 'good']) : ['Not yet: a base model', 'warn'];
    return [['Where does it learn?', learn[0], learn[1]], ['What does it cost?', cost[0], cost[1]], ['Can an app use it?', app[0], app[1]]];
  }
  function assistantAt(s, b) { return s === 4 || (s === 3 && b === 3); }
  window.LESSON_STAGE = {
    id: 'w02d8', title: 'How models are trained', level: 'Beginner',
    legend: [['training text', '#5d5466', 1], ['token', '#f3b47f'], ['human pick', '#efb041', 1], ['reward', '#9fd28f']],
    viewBox: [-400, -200, 830, 345],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 39.413, "beats": [{"t": 0.5, "d": 7.685, "text": "Pre-training: the model reads trillions of tokens, and learns to predict the next one. This is the long, costly phase."}, {"t": 8.935, "d": 7.94, "text": "Show it \"Your payment is\". It gives \" due\" only 10%, and training nudges every weight to raise that number."}, {"t": 17.626, "d": 10.206, "text": "The data mix decides what the model is good at. Llama 3 used about 50% general text, 25% math, 17% code and 8% multilingual."}, {"t": 28.581, "d": 9.532, "text": "After its data cutoff, the model knows nothing. Your private documents are a gap too. RAG fills that gap, and you build it in the lesson Why RAG."}], "rule": ["insight", "Key idea", "Pre-training learns only what is in the data."]}, {"dur": 35.706, "beats": [{"t": 0.5, "d": 7.587, "text": "In a plain model, every token runs through every parameter. So a bigger model is slower and costlier per token."}, {"t": 8.837, "d": 6.311, "text": "A mixture of experts adds a router. For each token, it picks a few experts, and the rest sit idle."}, {"t": 15.898, "d": 11.554, "text": "gpt-oss-120b stores 117 billion parameters. Each token uses 4 of its 128 experts, about 5.1 billion parameters."}, {"t": 28.202, "d": 6.204, "text": "So memory follows the total: about 80 GB here. Speed follows the active count."}], "rule": ["next", "Rule", "Memory follows the total parameters. Speed follows the active parameters."]}, {"dur": 37.49, "beats": [{"t": 0.5, "d": 7.223, "text": "Three numbers size a training run: N parameters, D tokens, and C, the compute in FLOPs."}, {"t": 8.473, "d": 10.858, "text": "C is about 6 times N times D. For Llama 3 405B, that gives about 3.8 times 10 to the 25 FLOPs."}, {"t": 20.081, "d": 5.821, "text": "Chinchilla found that, for a fixed budget, about 20 tokens per parameter works best."}, {"t": 26.652, "d": 9.538, "text": "Llama 3 8B read 15 trillion tokens, about 75 times the Chinchilla amount. A small model trained long is cheaper on every call."}], "rule": ["next", "Rule", "Rank models with your own test, never by parameter count alone (Lesson 17: Picking a model)."]}, {"dur": 35.205, "beats": [{"t": 0.5, "d": 7.337, "text": "Fresh from pre-training, a base model just continues text. Ask what a late fee is, and it writes more questions."}, {"t": 8.587, "d": 6.151, "text": "Step 1, supervised fine-tuning: people write example prompts with good answers, and the model trains on them."}, {"t": 15.488, "d": 9.4, "text": "Step 2, preference tuning: people pick the better of two answers. RLHF trains a reward model on those picks, and DPO skips it."}, {"t": 25.638, "d": 8.267, "text": "Step 3: a checker gives the reward. Did the math match? Did the code pass? Out comes an assistant."}], "rule": ["tip", "Tip", "Apps call an instruct or reasoning version, never a base model."]}, {"dur": 28.913, "beats": [{"t": 0.5, "d": 4.936, "text": "Sycophancy: push back on a correct answer, and the model can give in, to please you."}, {"t": 6.186, "d": 6.197, "text": "In April 2025, OpenAI rolled back a GPT-4o update that flattered users too much."}, {"t": 13.133, "d": 6.674, "text": "Refusals come from safety training. If it goes too far, a model refuses safe requests that only sound risky."}, {"t": 20.558, "d": 7.055, "text": "Hallucination starts in pre-training. Rare facts are hard to learn, and scores that count only right answers reward a guess."}], "rule": ["warn", "Watch out", "Push back on a correct answer, and see if the model gives in."]}]} };
  window.LESSON_STAGE = keep;
})();
