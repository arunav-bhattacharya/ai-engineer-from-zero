/* House 3D frames for "From a sticky note to a briefing" (w04d1-parts).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'A one-line prompt', persona: 'The obvious fix', brief: 'A manager and a new hire', build: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // Chat: one column at the top right, the person's message over the bot's reply
  function chat(text, tone, a, row) { return fade(Say({ x: 210, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }  // the rail, left of the chat column
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { mgr: G.person(-140, -28), hire: G.person(84, 84) };
  var B = { cust: G.person(-224, -42), bot: G.model(0, 70) };
  var Br = { mgr: G.person(-224, -28), brief: G.docs(-56, 56), hire: G.person(112, -28) };
  var E = { prompt: G.docs(-112, 70), app: G.app(0, 14), llm: G.model(140, 84) };
  var Lm = { hire: G.person(-196, 0), llm: G.model(112, 84) };
  var ROWS = [['Role: drafts replies for support', -120], ['Task: confirm it, then the next step', -90], ['Rule: refunds go to billing, because…', -60],
    ['Format: 2 short paragraphs', -30], ['Input: <ticket> … </ticket>, last', 0]];

  var S = {
    ask: function (lt, L) {
      var l = D.Connect(A.mgr, A.hire, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = D.Person({ x: A.mgr.x, y: A.mgr.y, role: 'teacher', face: 'right', highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Person({ x: A.hire.x, y: A.hire.y, role: 'agent', face: 'left', highlight: lt >= L[2] }), inA(lt, L[0]));
      var over = name(A.mgr, 'You', 'user') + fade(name(A.hire, 'New teammate', 'user'), inA(lt, L[0]));
      var mid = G.pathMid(l.pts);
      over += note(mid[0] + 30, mid[1] - 90, 'Write a reply to this customer.', 'sand', inA(lt, L[1] + .4));
      over += note(A.hire.x + 44, A.hire.y - 40, '?', 'ink', inA(lt, L[2]));
      over += rail('What comes back?', 'ink', inA(lt, L[2]), 1);
      var pk = ride(l.pts, lt, L[1], 1.4, 'msg', false, 'rect');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    why: function (lt, L) {
      var l = D.Connect(B.cust, B.bot, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var guess = lt >= L[2] && lt < L[5];
      var ents = D.Person({ x: B.cust.x, y: B.cust.y, role: 'customer', face: 'right', highlight: lt >= L[1] && lt < L[2] }) +
        D.Model({ x: B.bot.x, y: B.bot.y, mat: guess ? 'orange' : 'blue', glow: guess, highlight: guess });
      var over = name(B.cust, 'Customer', 'user') + name(B.bot, 'Support bot', 'zap');
      over += fade(P({ x: B.bot.x, y: G.under(B.bot) + 30, text: 'prompt: Write a reply to this customer.', tone: 'sand', icon: 'file' }), inA(lt, L[0]));
      over += chat('Autopay did not run. Late fee now.', 'ask', inA(lt, L[1]));
      over += chat(lt >= L[3] ? 'Run 2: You will get a refund today.' : 'Run 1: We are so very sorry for…', lt >= L[3] ? 'bad' : 'bot', inA(lt, L[2]), 1);
      over += note(210, -92, 'support cannot approve refunds', 'danger', inA(lt, L[3] + .6));
      over += railL('different guesses on different runs', 'danger', inA(lt, L[4]) * (lt < L[5] ? 1 : 0));
      over += railL('the wish: the same good reply, on every run', 'violet', inA(lt, L[5]));
      var pk = ride(l.pts, lt, L[1], 1.3, 'req') + ride(l.pts, lt, L[2], 1.2, 'back', true) + ride(l.pts, lt, L[3], 1.2, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    persona: function (lt, L) {
      var l = D.Connect(B.cust, B.bot, { heads: 'both' });
      var ents = D.Person({ x: B.cust.x, y: B.cust.y, role: 'customer', face: 'right' }) +
        D.Model({ x: B.bot.x, y: B.bot.y, mat: lt >= L[2] ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[2], highlight: lt >= L[0] && lt < L[2] });
      var over = name(B.cust, 'Customer', 'user') + name(B.bot, 'Support bot', 'zap');
      over += fade(P({ x: B.bot.x, y: G.under(B.bot) + 30, text: 'You are a world-class support expert.', tone: 'sand', icon: 'file' }), inA(lt, L[0]));
      over += chat('Autopay did not run. Late fee now.', 'ask', 1);
      over += chat('You will get a refund today.', 'bad', inA(lt, L[1] + .8), 1);
      over += note(210, -92, 'gap: who reads the reply?', 'danger', inA(lt, L[2]));
      over += note(210, -62, 'gap: refunds need billing', 'danger', inA(lt, L[2] + .9));
      over += railL('Wharton: 6 models, no reliable gain', 'sand', inA(lt, L[3]));
      over += note(-150, -110, 'A fancy sticky note is still a sticky note.', 'ink', inA(lt, L[4]));
      var pk = ride(l.pts, lt, L[1], 1.2, 'req') + ride(l.pts, lt, L[1] + 1.3, 1.2, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    brief: function (lt, L) {
      var a = D.Connect(Br.mgr, Br.brief, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(Br.brief, Br.hire, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var ents = D.Person({ x: Br.mgr.x, y: Br.mgr.y, role: 'teacher', face: 'right', highlight: during(0, 1) }) +
        fade(D.Docs({ x: Br.brief.x, y: Br.brief.y, count: 4, highlight: during(1, 3) }), inA(lt, L[1])) +
        D.Person({ x: Br.hire.x, y: Br.hire.y, role: 'agent', face: 'left', highlight: during(3, 4) });
      var over = name(Br.mgr, 'Manager', 'user') + fade(name(Br.brief, 'The briefing', 'file'), inA(lt, L[1])) + name(Br.hire, 'New hire', 'user');
      var items = [['who you are here', ' = role', 4], ['the one job', ' = task', 5], ['what done looks like', ' = output format', 5], ['the rules, and why', ' = rules', 6]];
      items.forEach(function (it, i) {
        var mapped = lt >= L[it[2]];
        over += note(262, -78 + i * 32, it[0] + (mapped ? it[1] : ''), mapped ? 'violet' : 'sand', cl((lt - L[1] - i * .5) / .4));
      });
      over += fade(P({ x: Br.hire.x, y: G.under(Br.hire) + 30, text: 'new hire = the model', tone: 'violet' }), inA(lt, L[3]));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]));
      var pk = loop(a.pts, lt, L[1], L[2], 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .6, L[2], 1.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    build: function (lt, L) { return sys(lt, L, 'build'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) {
      var during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var ents = D.Person({ x: Lm.hire.x, y: Lm.hire.y, role: during(2) ? 'engineer' : 'agent', face: 'right', highlight: during(1, 2) || during(2, 4) }) +
        D.Model({ x: Lm.llm.x, y: Lm.llm.y, mat: during(1, 2) ? 'orange' : 'blue', glow: during(1, 2), highlight: during(1, 2) });
      var over = name(Lm.hire, during(2) ? 'A colleague' : 'New hire', 'user') + name(Lm.llm, 'The model', 'zap');
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]));
      over += fade(Say({ x: Lm.hire.x + 40, y: Lm.hire.y - 70, text: during(2) ? 'Who reads this? How long?' : 'Who is this reply for?', from: 'person', tail: 'bl' }), inA(lt, L[1]));
      over += fade(Say({ x: Lm.llm.x + 40, y: Lm.llm.y - 66, text: 'Sure! Here is a reply…', from: 'bot', tail: 'bl' }), inA(lt, L[1] + 1.2) * (lt < L[2] ? 1 : 0));
      over += note(Lm.llm.x, G.under(Lm.llm) + 30, 'it guesses, and keeps going', 'sand', inA(lt, L[1] + 2) * (lt < L[2] ? 1 : 0));
      over += note(Lm.hire.x, G.under(Lm.hire) + 30, 'the colleague test', 'violet', inA(lt, L[2]));
      over += note(Lm.llm.x, G.under(Lm.llm) + 30, 'confused colleague = confused model', 'violet', inA(lt, L[3]));
      over += rail('leave a part out on purpose, never by accident', 'ink', inA(lt, L[4]), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var l = D.Connect(B.cust, B.bot, { heads: 'both' });
      var bad = lt >= L[1] && lt < L[3];
      var ents = D.Person({ x: B.cust.x, y: B.cust.y, role: 'customer', face: 'right' }) + D.Model({ x: B.bot.x, y: B.bot.y, mat: bad ? 'orange' : 'blue', highlight: lt >= L[3] });
      var over = name(B.cust, 'Customer', 'user') + name(B.bot, 'Support bot', 'zap');
      over += fade(P({ x: B.bot.x, y: G.under(B.bot) + 30, text: lt >= L[3] ? 'a full briefing' : 'a sticky note', tone: lt >= L[3] ? 'violet' : 'sand', icon: 'file' }), 1);
      over += railL('What comes back?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += chat(lt >= L[3] ? 'The same good reply, on every run.' : 'A guess, and a new guess each run.', lt >= L[3] ? 'good' : 'bot', inA(lt, L[1]), 1);
      over += railL('Every gap in a prompt is a guess that the model makes for you.', 'violet', inA(lt, L[2]));
      over += note(210, -92, 'next: where each part goes', 'sand', inA(lt, L[4]));
      var pk = loop(l.pts, lt, L[1], 99, 1.4, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    }
  };
  // the briefing, built and named: prompt -V-> app -U-> model, the parts of the prompt in a column on the left
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var pa = D.Connect(E.prompt, E.app, { variant: k === 'build' && !on(1) ? 'dashed' : 'solid' }), al = D.Connect(E.app, E.llm, { heads: 'both', busy: k === 'build' && during(5, 6) });
    var ents = D.Docs({ x: E.prompt.x, y: E.prompt.y, count: k === 'build' ? Math.max(1, ROWS.filter(function (r, i) { return on(Math.min(4, i + 1)); }).length) : 5, highlight: k === 'build' && during(1, 5) }) +
      D.App({ x: E.app.x, y: E.app.y, highlight: k === 'build' && during(5, 6) }) + D.Model({ x: E.llm.x, y: E.llm.y, highlight: k === 'build' && on(6), glow: k === 'build' && during(5, 6) });
    var over = name(E.prompt, 'The briefing', 'file') + name(E.app, 'Your code', 'server') + name(E.llm, 'The model', 'zap');
    ROWS.forEach(function (r, i) {
      var t0 = k === 'build' ? L[Math.min(4, i + 1)] : 0, lit = k === 'build' && lt >= t0 && lt < t0 + 2.2;
      over += note(-268, r[1], r[0], lit ? 'mint' : 'violet', k === 'build' ? inA(lt, t0) : 1);
    });
    var pk = '';
    if (k === 'build') {
      over += rail('build the briefing for our reply', 'ink', inA(lt, L[0]) * (lt < L[5] ? 1 : 0));
      over += note(E.llm.x, E.llm.y - 56, '?', 'ink', inA(lt, L[5]) * (lt < L[6] ? 1 : 0));
      over += chat('Run 1: Your request goes to billing.', 'good', inA(lt, L[6]));
      over += chat('Run 2: same shape, no refund promise.', 'good', inA(lt, L[6] + 1.2), 1);
      pk = loop(pa.pts, lt, L[1], L[5], 1.2, 'msg', false, 'rect') + loop(al.pts, lt, L[5] + .6, L[6], 1.3, 'req') + ride(al.pts, lt, L[6], 1.1, 'back', true) + ride(al.pts, lt, L[6] + 1.2, 1.1, 'back', true);
    }
    if (k === 'name') {
      over += rail('OpenAI: identity · instructions · examples · context', 'sand', inA(lt, L[2]), 1);
      pk = loop(pa.pts, lt, L[1], 99, 1.3, 'msg', false, 'rect');
    }
    return { links: pa.svg + al.svg, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    var W = ['Role', 'Task', 'Rules', 'Format', 'Examples', 'Context', 'Input'];
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:26px">' + W.map(function (w, i) {
      var lit = lt >= L[1] + i * 0.55; return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
