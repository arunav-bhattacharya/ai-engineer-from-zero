/* House 3D frames for "From text predictor to assistant" (w02d8-post).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a new support agent on four stops along V: a library (pre-training), a senior colleague (SFT),
   a manager who compares replies (preference tuning) and a practice exam (RL with verifiable rewards).
   Bars are to scale from the lesson: 1.3B against 175B parameters. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Questions for an answer', base: 'A base model', agent: 'A new support agent', sft: 'Step one: SFT', pref: 'Step two: preferences',
    rlvr: 'Step three: RLVR', small: 'Small, but it changes a lot', breaks: 'Where the picture breaks', marks: 'Marks in production', tests: 'Tests for your app', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // a pill in the right column: left edge at x 170, or moved left so that its right edge stays at 388
  function cp(k, text, tone, a, icon, dy) {
    var w = (D.measure ? D.measure(text) : text.length * 6.3) + 18 + (icon ? 16 : 0), x = Math.min(170 + w / 2, 388 - w / 2);
    return pill(x, -100 + 34 * k + (dy || 0), text, tone, a, icon);
  }

  // the four stops of the new agent, one after the other along V (8 cells apart)
  var STOP = [G.docs(-322, 105), G.person(-210, 49), G.scales(-98, -7), G.form(14, -63)];
  var STOPNAME = ['Library', 'Senior colleague', 'Manager', 'Practice exam'];
  function stops(lt, show, hot) {
    var ents = '', over = '', links = '', ls = [];
    for (var i = 0; i < 3; i++) { var c = D.Connect(STOP[i], STOP[i + 1], {}); ls.push(c); links += fade(c.svg, show[i + 1]); }
    ents += fade(D.Docs({ x: STOP[0].x, y: STOP[0].y, count: 9, highlight: hot === 0 }), show[0]);
    ents += fade(D.Person({ x: STOP[1].x, y: STOP[1].y, role: 'engineer', face: 'left', highlight: hot === 1 }), show[1]);
    ents += fade(D.Scales({ x: STOP[2].x, y: STOP[2].y, tilt: -1, left: 'green', right: 'orange', highlight: hot === 2 }), show[2]);
    ents += fade(D.Form({ x: STOP[3].x, y: STOP[3].y, title: 'exam', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }], highlight: hot === 3 }), show[3]);
    for (var k = 0; k < 4; k++) over += fade(name(STOP[k], STOPNAME[k], null, hot === k ? 'mint' : 'plain'), show[k]);
    return { links: links, ents: ents, over: over, ls: ls };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var PS = G.person(-294, 49), MD = G.model(-126, -35);
      var a = D.Connect(PS, MD, { heads: 'both' });
      var ents = D.Person({ x: PS.x, y: PS.y, role: 'customer', face: 'right' }) + D.Model({ x: MD.x, y: MD.y, highlight: lt >= f(0, .4) && lt < L[1] });
      var over = name(PS, 'You', 'user') + P({ x: MD.x, y: MD.y - 44, text: 'Fresh from pre-training', icon: 'zap', tone: 'plain' });
      over += fade(Say({ x: -300, y: -40, text: 'What is a late fee?', from: 'person', tail: 'bl', max: 200 }), inA(lt, L[0] + .4));
      over += fade(Say({ x: 52, y: -6, text: 'What is a grace period? How do I pay online?', from: 'bot', tail: 'bl', max: 190 }), inA(lt, f(0, .55)));
      over += rail('A model fresh from pre-training', 'ink', inA(lt, L[0] + .3));
      over += cp(4, 'a question, answered with questions', 'danger', inA(lt, f(0, .8)));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      var pk = ride(a.pts, lt, L[0] + .8, 1.1, 'req') + ride(a.pts, lt, f(0, .45), 1.1, 'back', true);
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    base: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var DC = G.docs(-294, 49), MD = G.model(-126, -35), OUT = G.docs(-42, 7);
      var a = D.Connect(DC, MD, {}), b = D.Connect(MD, OUT, {});
      var ents = D.Docs({ x: DC.x, y: DC.y, count: 5, highlight: lt >= L[1] && lt < f(1, .5) }) + D.Model({ x: MD.x, y: MD.y, highlight: lt < L[1] }) +
        fade(D.Docs({ x: OUT.x, y: OUT.y, count: 3, highlight: lt >= f(1, .5) && lt < L[2] }), inA(lt, f(1, .5)));
      var over = name(DC, 'A web page of questions', 'globe') + P({ x: MD.x, y: MD.y - 44, text: 'A base model', icon: 'zap', tone: 'plain' }) +
        fade(name(OUT, 'More questions', 'file', 'danger'), inA(lt, f(1, .5)));
      over += rail('A base model learned to continue text', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'continue the text', 'violet', inA(lt, f(0, .5)));
      over += cp(1, 'and nothing else', 'sand', inA(lt, f(0, .8)));
      over += cp(3, 'questions continue with questions', 'danger', inA(lt, f(1, .6)));
      over += cp(5, 'Post-training: up to 3 steps', 'mint', inA(lt, L[2] + .3), 'check');
      var pk = ride(a.pts, lt, L[1] + .4, 1.2, 'msg') + ride(b.pts, lt, f(1, .45), 1.2, 'msg');
      return { links: a.svg + fade(b.svg, inA(lt, f(1, .5))), ents: ents, packets: pk, over: over };
    },

    agent: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var show = [inA(lt, L[0] + .6), inA(lt, L[1]), inA(lt, L[2]), inA(lt, L[3])];
      var hot = lt < L[1] ? 0 : lt < L[2] ? 1 : lt < L[3] ? 2 : 3;
      var st = stops(lt, show, hot);
      var over = st.over + rail('A new support agent learns the job', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'library = pre-training', 'violet', inA(lt, f(0, .3)));
      over += cp(1, 'broad knowledge, no job skills yet', 'sand', inA(lt, f(0, .75)));
      over += cp(3, 'senior colleague = SFT', 'violet', inA(lt, L[1] + .4));
      over += cp(4, 'manager = preference tuning', 'violet', inA(lt, L[2] + .4));
      over += cp(5, 'practice exams = RL with verifiable rewards', 'violet', inA(lt, L[3] + .4));
      var pk = ride(st.ls[0].pts, lt, L[1] + .2, 1.2, 'mine') + ride(st.ls[1].pts, lt, L[2] + .2, 1.2, 'mine') + ride(st.ls[2].pts, lt, L[3] + .2, 1.2, 'mine');
      return { links: st.links, ents: st.ents, packets: pk, over: over };
    },

    sft: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var WR = G.person(-322, 21), EX = G.form(-238, 63), MD = G.model(-112, 0), OUT = G.docs(-28, 42);
      var a = D.Connect(WR, EX, {}), b = D.Connect(EX, MD, {}), c = D.Connect(MD, OUT, {});
      var ents = D.Person({ x: WR.x, y: WR.y, role: 'engineer', face: 'right', highlight: lt < f(0, .5) }) +
        D.Form({ x: EX.x, y: EX.y, title: 'ticket', rows: [{ label: 'prompt' }, { label: 'answer', mark: 'ok' }, {}], highlight: lt >= f(0, .5) && lt < L[1] }) +
        D.Model({ x: MD.x, y: MD.y }) + fade(D.Docs({ x: OUT.x, y: OUT.y, count: 2, highlight: lt >= L[1] }), inA(lt, L[1]));
      var over = name(WR, 'People', 'user') + name(EX, 'Example tickets', 'file') + P({ x: MD.x, y: MD.y - 44, text: 'The model', icon: 'zap', tone: 'plain' }) +
        fade(name(OUT, 'A helpful reply', 'check', 'mint'), inA(lt, L[1]));
      over += rail('Step one: supervised fine-tuning (SFT)', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'example prompts', 'plain', inA(lt, f(0, .35)));
      over += cp(1, 'with good answers', 'mint', inA(lt, f(0, .55)), 'check');
      over += cp(3, 'the shape of a helpful reply', 'violet', inA(lt, L[1] + .4));
      var pk = ride(a.pts, lt, f(0, .4), 1, 'msg') + ride(b.pts, lt, f(0, .7), 1.1, 'msg') + ride(c.pts, lt, L[1] + .1, 1, 'msg');
      return { links: a.svg + b.svg + fade(c.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },

    pref: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      // a diamond: the pairs feed a reward model (RLHF, along the bottom), or the chat model directly (DPO, dashed, over the top)
      var SCL = G.scales(-280, 28), GA = G.gauge(-168, 84), MD = G.model(-56, 28);
      var a = D.Connect(SCL, GA, {}), b = D.Connect(GA, MD, {}), d = D.Connect(SCL, MD, { prefer: 'V', variant: 'dashed' });
      var rl = lt >= L[1] && lt < L[2], dpo = lt >= L[2];
      var ents = D.Scales({ x: SCL.x, y: SCL.y, tilt: lt >= f(0, .6) ? -1 : 0, left: 'green', right: 'orange', highlight: lt < L[1] }) +
        fade(D.Gauge({ x: GA.x, y: GA.y, value: lt >= f(1, .7) ? .2 : .55, highlight: rl }), inA(lt, L[1])) + D.Model({ x: MD.x, y: MD.y, highlight: lt >= f(1, .6) });
      var over = name(SCL, 'Two answers, one pick') + fade(name(GA, 'Reward model', null, rl ? 'mint' : 'plain'), inA(lt, L[1])) +
        P({ x: MD.x + 92, y: MD.y + 22, text: 'Chat model', icon: 'zap', tone: 'plain' });
      over += pill(-168, -58, 'DPO: no reward model', 'violet', inA(lt, L[2] + .4));
      over += rail('Step two: preference tuning', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'RLHF: reinforcement learning from human feedback', 'plain', inA(lt, L[1] + .3));
      over += cp(1, 'a reward model scores like the raters', 'sand', inA(lt, f(1, .45)));
      over += cp(2, 'the chat model trains for high scores', 'mint', inA(lt, f(1, .75)), 'check');
      over += cp(4, 'DPO: direct preference optimization', 'violet', inA(lt, f(2, .3)));
      over += cp(5, 'learns from the pairs directly', 'mint', inA(lt, f(2, .7)), 'check');
      var pk = ride(a.pts, lt, L[1] + .4, 1.1, 'msg') + ride(b.pts, lt, f(1, .65), 1.1, 'back') + ride(d.pts, lt, f(2, .45), 1.6, 'msg');
      return { links: fade(a.svg + b.svg, inA(lt, L[1]) * (dpo ? .45 : 1)) + fade(d.svg, inA(lt, L[2] + .2)), ents: ents, packets: pk, over: over };
    },

    rlvr: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var MD = G.model(-238, 7), MA = G.form(-154, -35), CO = G.form(-154, 49), PR = G.person(-294, 91);
      var a = D.Connect(MD, MA, { heads: 'both' }), b = D.Connect(MD, CO, { heads: 'both' });
      var m1 = lt >= f(1, .35), m2 = lt >= f(1, .9);
      var ents = D.Model({ x: MD.x, y: MD.y, highlight: lt < L[1] }) +
        D.Form({ x: MA.x, y: MA.y, title: 'math', rows: [{ label: 'answer', mark: m1 ? 'ok' : undefined }, {}], highlight: lt >= L[1] && !m2 }) +
        D.Form({ x: CO.x, y: CO.y, title: 'code', rows: [{ label: 'tests', mark: m2 ? 'ok' : undefined }, {}], highlight: m2 }) +
        fade(D.Person({ x: PR.x, y: PR.y, role: 'person', face: 'right', dim: true }), inA(lt, f(0, .6)));
      var over = P({ x: MD.x, y: MD.y - 44, text: 'The model', icon: 'zap', tone: 'plain' }) +
        P({ x: MA.x + 112, y: MA.y + 23, text: 'Did the answer match?', icon: 'check', tone: m1 ? 'mint' : 'plain' }) +
        P({ x: CO.x + 106, y: CO.y + 23, text: 'Did the tests pass?', icon: 'check', tone: m2 ? 'mint' : 'plain' }) +
        fade(name(PR, 'No person in the loop', 'x', 'danger'), inA(lt, f(0, .6)));
      over += rail('Step three: RL with verifiable rewards (RLVR)', 'ink', inA(lt, L[0] + .3));
      over += cp(1, 'a checker gives the reward', 'violet', inA(lt, f(0, .35)));
      var pk = ride(a.pts, lt, L[1] + .2, 1, 'req') + ride(a.pts, lt, f(1, .35) - .6, .9, 'back', true) +
        ride(b.pts, lt, f(1, .5), 1, 'req') + ride(b.pts, lt, f(1, .9) - .6, .9, 'back', true);
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    small: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var bars = fade(D.Odds({ x: -98, y: 77, bars: [{ label: 'post-trained', p: 1.3 / 175, t: '1.3B' }, { label: 'GPT-3 base', p: 1, t: '175B' }], gap: 4, max: 150, pct: true, pick: 0, mat: 'blue' }), inA(lt, L[1]));
      var over = fade(P({ x: -98, y: 150, text: 'parameters', tone: 'plain' }), inA(lt, L[1]));
      over += rail('Small next to pre-training, but it changes a lot', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'InstructGPT, from OpenAI', 'plain', inA(lt, L[1] + .3));
      over += cp(1, 'people preferred the 1.3B model', 'mint', inA(lt, f(1, .55)), 'check');
      over += cp(3, 'Llama 3: SFT and DPO', 'plain', inA(lt, L[2] + .3));
      over += cp(4, 'Tulu 3: named step three RLVR', 'plain', inA(lt, f(2, .55)));
      over += cp(6, 'DeepSeek R1: checks its own steps', 'violet', inA(lt, L[3] + .3));
      over += rail('The lesson Reasoning and chain of thought', 'violet', inA(lt, f(3, .7)), 1);
      return { links: '', ents: bars, packets: '', over: over };
    },

    breaks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var PA = G.person(-308, 35), MD = G.model(-168, 14), GA = G.gauge(-84, 56);
      var a = D.Connect(MD, GA, { heads: 'both' });
      var sh = cl((lt - L[1]) / Math.max(1, f(1, .5) - L[1])), pl = .5 + .32 * ease(sh);
      var ents = D.Person({ x: PA.x, y: PA.y, role: 'agent', face: 'right', highlight: lt < L[1] }) + D.Model({ x: MD.x, y: MD.y, highlight: lt >= L[1] }) +
        D.Gauge({ x: GA.x, y: GA.y, value: .25 }) +
        fade(D.Odds({ x: 42, y: 21, bars: [{ label: 'pleaser', p: pl, t: '' }, { label: 'right', p: 1 - pl, t: '' }], gap: 3, max: 90, pick: 1, mat: 'orange' }), inA(lt, L[1]));
      var over = name(PA, 'A person: learns why', 'check', 'mint') + P({ x: MD.x, y: MD.y - 44, text: 'The model', icon: 'zap', tone: 'plain' }) + name(GA, 'The grader') +
        fade(P({ x: 42, y: 92, text: 'its odds shift toward the reward', tone: 'sand' }), inA(lt, L[1] + .4));
      over += rail('Here the support agent picture breaks', 'ink', inA(lt, L[0] + .3));
      over += cp(4, 'it can please the grader', 'danger', inA(lt, f(1, .6)));
      over += cp(5, 'and miss the right answer', 'danger', inA(lt, f(1, .85)), 'x');
      var pk = ride(a.pts, lt, L[1] + .3, 1, 'req') + ride(a.pts, lt, L[1] + 1.4, 1, 'back', true);
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    marks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var hot = lt < L[3] ? 0 : lt < L[4] ? 1 : 2;
      var layers = [{ name: 'preference tuning: sycophancy', mat: 'green' }, { name: 'safety training: refusals', mat: 'blue' }, { name: 'pre-training: hallucination', mat: 'purple' }];
      var ents = D.Stack({ x: -252, y: -77, hu: 36, hv: 36, t: 10, gap: 24, layers: layers, hot: hot, side: 'right' });
      var over = rail('Each stage leaves marks that you can see', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'sycophancy: agree, to please', 'violet', inA(lt, f(0, .6)));
      over += cp(1, 'agreeable can beat correct (Anthropic)', 'sand', inA(lt, L[1] + .4));
      over += cp(2, 'GPT-4o update rolled back', 'danger', inA(lt, L[2] + .4));
      over += cp(3, 'too much weight on thumbs-up', 'plain', inA(lt, f(2, .7)));
      over += cp(4, 'safe requests refused (XSTest)', 'sand', inA(lt, f(3, .5)));
      over += cp(5, 'rare facts: no pattern to learn', 'plain', inA(lt, f(4, .35)));
      over += cp(6, 'a guess scores over: I do not know', 'danger', inA(lt, f(4, .75)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    tests: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var MD = G.model(-126, 35), F1 = G.form(-294, -49), F2 = G.form(-294, 119), F3 = G.form(-14, -21);
      var a = D.Connect(F1, MD, {}), b = D.Connect(F2, MD, {}), c = D.Connect(F3, MD, {});
      var d1 = lt >= f(0, .9), d2 = lt >= f(1, .9), d3 = lt >= f(2, .9);
      var ents = D.Model({ x: MD.x, y: MD.y }) +
        D.Form({ x: F1.x, y: F1.y, title: 'push', rows: [{ label: 'holds', mark: d1 ? 'ok' : undefined }, {}], highlight: lt < L[1] }) +
        fade(D.Form({ x: F2.x, y: F2.y, title: 'risky?', rows: [{ label: 'answers', mark: d2 ? 'ok' : undefined }, {}], highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Form({ x: F3.x, y: F3.y, title: 'unknown', rows: [{ label: 'says so', mark: d3 ? 'ok' : undefined }, {}], highlight: lt >= L[2] }), inA(lt, L[2]));
      var over = P({ x: MD.x, y: MD.y - 44, text: 'Your app', icon: 'zap', tone: 'plain' }) + name(F1, 'Push back on a right answer', 'file') +
        fade(name(F2, 'Harmless, but sounds risky', 'file'), inA(lt, L[1])) +
        fade(P({ x: F3.x + 104, y: F3.y + 23, text: 'Ask what it cannot know', icon: 'file', tone: 'plain' }), inA(lt, L[2]));
      over += rail('Each mark suggests a test', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'does it give in?', 'violet', inA(lt, f(0, .6)));
      over += cp(1, 'does it refuse?', 'sand', inA(lt, f(1, .6)));
      over += cp(2, 'does it say so?', 'mint', inA(lt, f(2, .6)));
      var pk = ride(a.pts, lt, f(0, .4), 1.1, 'msg') + ride(b.pts, lt, L[1] + .3, 1.1, 'msg') + ride(c.pts, lt, L[2] + .3, 1.1, 'msg');
      return { links: a.svg + fade(b.svg, inA(lt, L[1])) + fade(c.svg, inA(lt, L[2])), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var hot = lt < L[1] ? 0 : lt < f(1, .2) ? 1 : lt < f(1, .35) ? 2 : lt < f(1, .55) ? 3 : null;
      var st = stops(lt, [1, 1, 1, 1], hot);
      var over = st.over + rail('Questions for an answer? It only learned to continue text.', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'a base model continues text', 'plain', inA(lt, f(0, .6)));
      over += cp(2, 'SFT', 'violet', inA(lt, L[1] + .2));
      over += cp(3, 'then preference tuning', 'violet', inA(lt, f(1, .2)));
      over += cp(4, 'then RL with verifiable rewards', 'violet', inA(lt, f(1, .35)));
      over += cp(6, 'training explains behavior', 'mint', inA(lt, f(1, .7)), 'check');
      return { links: st.links, ents: st.ents, packets: '', over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
