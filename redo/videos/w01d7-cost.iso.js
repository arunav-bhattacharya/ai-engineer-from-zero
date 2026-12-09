/* House 3D frames for "Cost and latency, counted in tokens" (w01d7-cost).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The main line runs Customer -U(10)-> FAQ bot -U(10)-> Hosted model. Prices are the Claude Sonnet 5.5 example prices of the lesson.
   Bars (token counts, then dollars) and the timeline (seconds) are plain SVG, drawn in the over layer. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450], INK = '#211e1b';
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', bill: 'A bill per token', guess: 'Make a guess', shop: 'A print shop', wait: 'The second bill', stream: 'Two customers', limits: 'Cut both bills', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function chat(x, y, text, tone, a, who) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300, who: who }), a); }
  function bar(x, y, w, fill, a) { return fade('<rect x="' + x.toFixed(1) + '" y="' + (y - 8) + '" width="' + Math.max(2, w).toFixed(1) + '" height="16" rx="4" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.4"/>', a); }

  // layouts (top-face centres on grid nodes)
  var M = { cust: G.person(-224, -56), bot: G.app(-84, 14), llm: G.model(56, 84) };            // cust -U(10)-> bot -U(10)-> model
  var E = { you: G.person(-196, -14), shop: { x: -56, y: 56, a: 40, t: 30 }, out: G.docs(84, -14) }; // you -U(10)-> shop -V(10)-> printed pages
  var T = { c1: G.person(-224, -56), c2: G.person(-224, 84), bot: G.app(-84, 14), llm: G.model(56, 84) }; // c1 -U(10)-> bot <-V(10)- c2

  function mainLine(lt, o) {  // the customer, the bot and the hosted model, shared by five scenes
    var a = D.Connect(M.cust, M.bot, { heads: 'both', variant: 'dashed' }), b = D.Connect(M.bot, M.llm, { heads: 'both', busy: o.busy });
    var ents = D.App({ x: M.bot.x, y: M.bot.y, highlight: o.hiBot }) + D.Model({ x: M.llm.x, y: M.llm.y, mat: 'purple', highlight: o.hiLlm, glow: o.hiLlm }) +
      D.Person({ x: M.cust.x, y: M.cust.y, role: 'customer', face: 'right', highlight: o.hiCust });
    var over = name(M.cust, 'Customer', 'user', o.hiCust ? 'mint' : 'plain') + name(M.bot, 'Support assistant', null, o.hiBot ? 'mint' : 'plain') +
      name(M.llm, o.llmName || 'Hosted model', null, o.hiLlm ? 'mint' : 'plain');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = mainLine(lt, { hiLlm: on(1) && !on(2) });
      var over = m.over;
      over += rail('One call costs less than a cent', 'ink', inA(lt, L[1]), 0);
      over += pill(250, -28, 'one call: less than a cent', 'mint', inA(lt, L[1] + 1.2));
      over += chat(250, -110, 'Why is the bill so big?', 'ask', inA(lt, L[2]), 'Finance');
      over += pill(250, 150, 'So why does finance call?', 'violet', inA(lt, L[2] + 1.4));
      var pk = ride(m.a.pts, lt, L[1] + .1, .9, 'req') + ride(m.b.pts, lt, L[1] + 1, 1.0, 'req') + ride(m.b.pts, lt, L[1] + 2.1, 1.0, 'back', true) + ride(m.a.pts, lt, L[1] + 3.1, .9, 'back', true) +
        loop(m.b.pts, lt, L[2] + .4, 99, .7, 'req');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    bill: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var m = mainLine(lt, { busy: on(3), hiLlm: during(1, 2), hiBot: during(2, 3) });
      var over = m.over;
      over += rail('A bill per request: tokens times price', 'ink', inA(lt, L[0]), 0);
      over += pill(250, -92, 'Claude Sonnet 5.5, example prices', 'plain', inA(lt, L[1]));
      over += pill(250, -60, 'in: $2 per million tokens', 'violet', inA(lt, L[1] + .8));
      over += pill(250, -28, 'out: $10 per million tokens', 'violet', inA(lt, L[1] + 1.6));
      over += pill(-14, -40, '2,000 tokens in', 'sand', inA(lt, L[2] + .2) * (on(3) ? 0 : 1));
      over += pill(150, 30, '300 tokens out', 'mint', inA(lt, L[2] + 1.6) * (on(3) ? 0 : 1));
      over += pill(250, 36, 'one call: $0.007', 'mint', inA(lt, L[2] + 2.6));
      over += pill(250, 68, '× 100,000 calls a day', 'sand', inA(lt, L[3]));
      over += pill(250, 100, '= $700 a day', 'danger', inA(lt, L[3] + 1.6));
      over += pill(-200, 150, 'the wish: a bill you can predict, and cut', 'mint', inA(lt, L[4] + .6));
      var pk = ride(m.b.pts, lt, L[2] + .2, 1.2, 'req') + ride(m.b.pts, lt, L[2] + 1.5, 1.2, 'back', true) +
        loop(m.b.pts, lt, L[3] + .2, 99, .7, 'req') + loop(m.a.pts, lt, L[3] + .5, 99, .7, 'req');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = mainLine(lt, { hiLlm: on(4) });
      var over = m.over;
      // bars: token counts first, then dollars (2,000 tokens = 200 px; $0.004 = 200 px)
      var f = ease((lt - L[2] - .3) / 1.2), x0 = 110;
      var wIn = 200, wOut = 30 + (150 - 30) * f, unit = f > .5 ? 'dollars' : 'tokens';
      over += pill(x0 + 100, -100, unit === 'tokens' ? 'in tokens' : 'in dollars', 'plain', inA(lt, L[0]));
      over += bar(x0, -64, wIn, '#f3b47f', inA(lt, L[0] + .2)) + pill(x0 - 46, -64, 'prompt', 'sand', inA(lt, L[0] + .2));
      over += bar(x0, -30, wOut, '#9fd28f', inA(lt, L[0] + 1.6)) + pill(x0 - 40, -30, 'reply', 'mint', inA(lt, L[0] + 1.6));
      over += pill(x0 + wIn + 26, -64, f > .5 ? '$0.004' : '2,000', 'plain', inA(lt, L[0] + .4));
      over += pill(x0 + wOut + 26, -30, f > .5 ? '$0.003' : '300', 'plain', inA(lt, L[0] + 1.8));
      over += rail('Which part costs more? Make a guess.', 'violet', inA(lt, L[1]) * (on(2) ? 0 : 1), 0);
      over += rail('Almost even', 'ink', inA(lt, L[2] + 1.4) * (on(3) ? 0 : 1), 0);
      over += rail('A token is not just a token', 'ink', inA(lt, L[3]), 0);
      over += pill(250, 60, 'output: about 5× the price per token', 'danger', inA(lt, L[4]));
      over += pill(250, 92, 'a long reply hurts more than a long prompt', 'sand', inA(lt, L[4] + 2.2));
      var pk = ride(m.b.pts, lt, L[0] + .2, 1.2, 'req') + ride(m.b.pts, lt, L[0] + 1.5, 1.2, 'back', true);
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    shop: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(E.you, E.shop, { busy: on(5) }), b = on(1) ? D.Connect(E.shop, E.out, {}) : null;
      var ents = D.Person({ x: E.you.x, y: E.you.y, role: 'customer', face: 'right', highlight: during(3, 4) || during(5, 6) }) +
        D.Block({ x: E.shop.x, y: E.shop.y, a: 40, t: 30, mat: 'blue', highlight: during(0, 1) }) +
        (on(1) ? D.Docs({ x: E.out.x, y: E.out.y, count: 3, highlight: during(4, 5) }) : '');
      var over = name(E.you, 'You', 'user', during(3, 4) ? 'mint' : 'plain') + name(E.shop, 'Print shop') + (on(1) ? name(E.out, 'Printed pages', 'file', during(4, 5) ? 'mint' : 'plain') : '');
      over += rail('A print shop that charges by the page', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += pill(-220, 110, 'reading a page: 1 price', 'sand', inA(lt, L[1] + .4));
      over += pill(-220, 142, 'printing a page: 5 times more', 'danger', inA(lt, L[1] + 2));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (on(5) ? 0 : 1), 0);
      over += pill(250, 60, 'pages handed over = input tokens', 'violet', inA(lt, L[3]));
      over += pill(250, 92, 'printed pages = output tokens', 'violet', inA(lt, L[4]));
      over += rail('Where the picture breaks', 'ink', inA(lt, L[5]) * (on(6) ? 0 : 1), 0);
      over += pill(250, -96, 'a print shop keeps your order', 'sand', inA(lt, L[5] + 1.4));
      over += pill(250, -64, 'a model forgets: the history again, paid again', 'danger', inA(lt, L[5] + 3));
      over += rail('Prompt caching: the same start costs less', 'mint', inA(lt, L[6]), 0);
      var pk = ride(a.pts, lt, L[1] + .2, 1.2, 'write') + (b ? ride(b.pts, lt, L[1] + 1.6, 1.2, 'back') : '') +
        loop(a.pts, lt, L[5] + 2.6, L[6], .8, 'write') + loop(a.pts, lt, L[6] + .6, 99, 1.2, 'write');
      return { links: a.svg + (b ? b.svg : ''), ents: ents, packets: pk, over: over };
    },
    wait: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = mainLine(lt, { busy: on(1) && !on(4), hiLlm: on(1) && !on(2) });
      var over = m.over;
      over += rail('The second bill, in seconds', 'ink', inA(lt, L[0]) * (on(4) ? 0 : 1), 0);
      // timeline: 70 px per second from x = -260; first token at 0.5 s, then 6 s of output (3 s after the cut)
      var X = function (s) { return -260 + 70 * s; }, y = 190, cut = ease((lt - L[5]) / 1.2), outS = 6 - 3 * cut;
      var aT = inA(lt, L[2]);
      over += fade('<line x1="' + X(0) + '" y1="' + y + '" x2="' + X(7) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="1.2" stroke-dasharray="2 4"/>', aT);
      over += bar(X(0), y, 70 * 0.5, '#cbbae6', aT) + bar(X(0.5), y, 70 * outS, '#9fd28f', inA(lt, L[3]));
      over += pill(X(0.25), y - 26, 'first token: 0.5 s', 'violet', aT);
      over += pill(X(0.5 + outS / 2), y + 26, cut > .5 ? '150 tokens: 3 s' : '300 tokens at 50 a second: 6 s', 'mint', inA(lt, L[3]));
      over += pill(X(0.5 + outS) + 50, y - 26, cut > .5 ? 'about 3.5 s' : 'about 6.5 s', cut > .5 ? 'mint' : 'danger', inA(lt, L[3] + 1.6));
      over += pill(250, -60, '1 · read the whole prompt', 'violet', inA(lt, L[1]));
      over += pill(250, -28, '2 · write one token per pass', 'mint', inA(lt, L[1] + 1.8));
      over += rail('Cut the reply in half. How long now? Make a guess.', 'violet', inA(lt, L[4]) * (on(5) ? 0 : 1), 0);
      over += rail('Example numbers, made up. The output length drives the wait.', 'ink', inA(lt, L[5] + 1.6), 0);
      var pk = ride(m.b.pts, lt, L[1] + .2, 1.1, 'req') + loop(m.b.pts, lt, L[1] + 2, L[4], .7, 'back', true);
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    stream: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(T.c1, T.bot, { heads: 'both', variant: 'dashed' }), c = D.Connect(T.c2, T.bot, { heads: 'both', variant: 'dashed', busy: on(2) && !on(3) }),
        b = D.Connect(T.bot, T.llm, { heads: 'both', busy: on(1) && !on(3) });
      var ents = D.App({ x: T.bot.x, y: T.bot.y }) + D.Model({ x: T.llm.x, y: T.llm.y, mat: 'purple' }) +
        D.Person({ x: T.c1.x, y: T.c1.y, role: 'customer', face: 'right', highlight: on(1) && !on(2) }) + D.Person({ x: T.c2.x, y: T.c2.y, role: 'person', face: 'right', highlight: on(2) && !on(3) });
      var over = name(T.c1, 'Customer 1', 'user') + name(T.c2, 'Customer 2', 'user') + name(T.bot, 'Support assistant') + name(T.llm, 'Hosted model');
      // a clock from 0 to 6.5 s between the second line and the fourth
      var sim = cl((lt - L[1]) / Math.max(1, L[3] - L[1])) * 6.5;
      var reply = 'Your bill is due on the 15th of the month.', words = reply.split(' ');
      var shown = sim < 0.5 ? 0 : Math.ceil(words.length * cl((sim - 0.5) / 6));
      over += rail('Two customers, the same question', 'ink', inA(lt, L[0]) * (on(4) ? 0 : 1), 0);
      over += pill(-14, -150, 'clock: ' + sim.toFixed(1) + ' s', 'plain', inA(lt, L[1]) * (on(4) ? 0 : 1));
      over += sim >= 6.5 ? chat(150, -110, reply, 'bot', 1, 'customer 1') : pill(150, -110, 'customer 1 sees nothing yet', 'sand', inA(lt, L[1]) * (on(1) ? 1 : 0));
      if (on(2) && shown > 0) over += chat(150, -40, words.slice(0, shown).join(' '), 'bot', 1, 'customer 2');
      over += pill(250, 110, 'both done at 6.5 s', 'mint', inA(lt, L[3]));
      over += pill(250, 142, 'only one felt slow', 'sand', inA(lt, L[3] + 1.4));
      over += pill(-200, -150, 'time to first token (TTFT)', 'violet', inA(lt, L[4] + .6));
      over += pill(-200, -118, 'streaming: each token as it is written', 'violet', inA(lt, L[4] + 3));
      over += rail('TTFT ≈ time to first byte · streaming ≈ a chunked response', 'mint', inA(lt, L[5]), 0);
      var pk = ride(a.pts, lt, L[0] + .3, .9, 'req') + ride(c.pts, lt, L[0] + .6, .9, 'req') + loop(b.pts, lt, L[1] + .2, L[3], .7, 'back', true) +
        (on(2) ? loop(c.pts, lt, L[2], L[3], .6, 'back', true) : '');
      return { links: a.svg + c.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var m = mainLine(lt, { hiLlm: during(1, 2), llmName: on(1) ? 'Cheap tier model' : 'Hosted model' });
      var over = m.over;
      over += rail('How do you cut both bills?', 'ink', inA(lt, L[0]) * (on(4) ? 0 : 1), 0);
      over += pill(250, -60, 'cheap tier: $0.10 in, $0.50 out per million', 'violet', inA(lt, L[1] + .4));
      over += pill(250, -28, 'about 20 times less, and faster', 'mint', inA(lt, L[1] + 2));
      over += pill(250, 36, 'fewer output tokens', 'mint', inA(lt, L[2]));
      over += pill(250, 68, 'fewer calls', 'mint', inA(lt, L[2] + 1.2));
      var stack = [['1 · instructions', 'mint'], ['2 · tool descriptions', 'mint'], ['3 · the question', 'plain']];
      var broke = lt >= L[3] + 3;
      stack.forEach(function (r, i) { over += pill(-270, 130 + 30 * i, r[0], broke && i < 2 ? 'danger' : r[1], inA(lt, L[3] + .3 * i)); });
      over += pill(-270, 100, broke ? 'a changed start: no cache hit' : 'stable parts first: cached', broke ? 'danger' : 'mint', inA(lt, L[3] + 1));
      over += rail('Streaming: the same finish, a shorter feel', 'violet', inA(lt, L[4]), 0);
      var pk = loop(m.b.pts, lt, L[1] + .4, L[3], .6, 'back', true) + loop(m.b.pts, lt, L[4] + .2, 99, .6, 'back', true);
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = mainLine(lt, { busy: on(1) });
      var over = m.over;
      over += rail('Why does finance call?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      over += pill(250, -60, '$0.007 × 100,000 = $700 a day', 'danger', inA(lt, L[1] + .4));
      over += pill(250, 36, 'cost = tokens × price, output costs more', 'violet', inA(lt, L[2]));
      over += pill(250, 68, 'latency = the first token, then the rest', 'violet', inA(lt, L[2] + 2.4));
      over += rail('Count the tokens: predict both bills', 'mint', inA(lt, L[3]), 0);
      over += pill(-200, 150, 'next: orders hidden in a document', 'sand', inA(lt, L[4]));
      var pk = loop(m.a.pts, lt, L[1], 99, .8, 'req') + loop(m.b.pts, lt, L[1] + .4, 99, .8, 'req');
      return { links: m.links, ents: m.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
