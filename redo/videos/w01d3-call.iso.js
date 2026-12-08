/* House 3D frames for "Your first call, and why it forgets" (w01d3-call).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a help line where a new agent answers every call and nobody keeps notes: each agent is one call,
   the story told again is the history that your code sends. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Shorter than what?', post: 'A web request', lines: 'Line by line', reply: 'The response', agent: 'A help line', guess: 'Make a guess', cost: 'Two costs', moral: 'The moral' };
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
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }
  function chat(x, y, text, tone, a) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300 }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14) };                                  // you -U(10)-> script -V(10)-> Ollama
  var Ln = { key: G.key(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14), oai: G.server(28, 126), msgs: G.form(-224, 112) };
  //        api key -U(10)-> script -V(10)-> Ollama; script -U(10)-x OpenAI servers; messages -V(8)-> script
  var R = { app: G.app(-112, 56), llm: G.model(28, -14), slip: G.receipt(168, 56) };                                   // script <-V(10)- Ollama -U(10)-> the response
  var H = { you: G.person(-196, -28), a1: G.person(-56, 42), a2: G.person(-56, -98) };                                 // caller -U(10)-> agent 1; caller -V(10)-> agent 2
  var Hs = { you: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14), log: G.ledger(-224, 112) };         // the history -V(8)-> script
  var C = { app: G.app(-252, 84), win: G.budget(-56, -14, 12), llm: G.model(140, -112), coins: G.coins(-280, -56, 1) }; // script -V(14)-> context window -V(14)-> Ollama

  function base(lay, o) {
    o = o || {};
    var a = D.Connect(lay.you, lay.app, {}), b = D.Connect(lay.app, lay.llm, { heads: 'both' });
    var ents = D.Person({ x: lay.you.x, y: lay.you.y, role: 'engineer', face: 'right', highlight: !!o.youHi }) + D.App({ x: lay.app.x, y: lay.app.y, highlight: !!o.appHi }) +
      D.Model({ x: lay.llm.x, y: lay.llm.y, highlight: !!o.llmHi, glow: !!o.glow });
    var over = name(lay.you, 'You', 'user') + name(lay.app, 'Your script') + name(lay.llm, 'Ollama, on your Mac', 'zap');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = base(A, { youHi: on(0) && !on(1), llmHi: on(1) && !on(2) });
      var over = r.over;
      if (!on(1)) {
        over += chat(-290, -100, 'What is a late fee?', 'ask', inA(lt, L[0] + .4));
        over += chat(150, -110, 'A fee for a payment after its due date.', 'good', inA(lt, L[0] + 2.4));
      } else {
        over += chat(-290, -100, 'Make it shorter.', 'ask', inA(lt, L[1]));
        over += chat(150, -110, 'Shorter than what?', 'bad', inA(lt, L[1] + 2.4));
      }
      over += rail('Rude? Or does it forget you?', 'ink', inA(lt, L[2]));
      var pk = ride(r.a.pts, lt, L[0] + .4, 1, 'req') + ride(r.b.pts, lt, L[0] + 1.3, 1, 'req') + ride(r.b.pts, lt, L[0] + 2.3, 1, 'back', true) +
        ride(r.a.pts, lt, L[1], 1, 'req') + ride(r.b.pts, lt, L[1] + .9, 1, 'req') + ride(r.b.pts, lt, L[1] + 2, 1, 'back', true);
      return { links: r.links, ents: r.ents, packets: pk, over: over };
    },
    post: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = base(A, { appHi: on(1) && !on(2), glow: on(1) });
      var over = r.over + rail('A web request', 'ink', inA(lt, L[0]));
      over += pill(-70, -26, 'HTTP POST', 'violet', inA(lt, L[1] + .3));
      over += pill(-70, 6, 'a JSON body', 'violet', inA(lt, L[1] + 1.6));
      over += pill(-112, 160, 'nothing else is hidden', 'mint', inA(lt, L[1] + 3.4), 'check');
      over += pill(230, -150, 'prints: the reply', 'plain', inA(lt, L[2] + .6));
      over += pill(230, -118, 'prints: the token counts', 'plain', inA(lt, L[2] + 1.6));
      over += pill(230, -86, 'prints: the time', 'plain', inA(lt, L[2] + 2.6), 'clock');
      var pk = loop(r.b.pts, lt, L[1] + .3, 99, 1.2, 'req');
      return { links: r.links, ents: r.ents, packets: pk, over: over };
    },
    lines: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return on(i) && (j == null || !on(j)); };
      var k = D.Connect(Ln.key, Ln.app, {}), b = D.Connect(Ln.app, Ln.llm, {}), c = D.Connect(Ln.app, Ln.oai, { variant: 'cut' }), m = D.Connect(Ln.msgs, Ln.app, {});
      var ents = D.Key({ x: Ln.key.x, y: Ln.key.y, highlight: during(2, 3) }) + D.App({ x: Ln.app.x, y: Ln.app.y, highlight: during(0, 1) }) +
        D.Model({ x: Ln.llm.x, y: Ln.llm.y, highlight: during(1, 2) }) + fade(D.Server({ x: Ln.oai.x, y: Ln.oai.y, units: 2 }), on(1) ? .55 : .3) +
        D.Form({ x: Ln.msgs.x, y: Ln.msgs.y, title: 'messages', rows: [{ label: 'system' }, { label: 'user' }], highlight: on(3) });
      var over = name(Ln.key, 'API key: "ollama"') + name(Ln.app, 'Your script') + name(Ln.llm, 'Ollama', 'zap', during(1, 2) ? 'mint' : 'plain') +
        fade(P({ x: Ln.oai.x + 110, y: Ln.oai.y + 10, text: 'OpenAI servers', icon: 'server' }), on(1) ? .7 : .3) + name(Ln.msgs, 'messages', 'file');
      over += rail('Each line has one job', 'ink', inA(lt, L[0]));
      over += pill(230, -150, 'base_url → Ollama', 'mint', inA(lt, L[1] + .4));
      over += pill(230, -118, 'not the servers of OpenAI', 'danger', inA(lt, L[1] + 2.2), 'x');
      over += pill(-250, -110, 'a dummy: Ollama ignores it', 'sand', inA(lt, L[2] + 1.6));
      over += pill(-30, 170, 'system: the standing rules', 'violet', inA(lt, L[3] + 1.6));
      over += pill(-30, 202, 'user: the question', 'violet', inA(lt, L[3] + 3.4));
      var pk = loop(b.pts, lt, L[1] + .3, L[2], 1.2, 'req') + ride(k.pts, lt, L[2] + .3, 1, 'mine') + loop(m.pts, lt, L[3] + .3, 99, 1.2, 'msg');
      return { links: k.svg + b.svg + fade(c.svg, on(1) ? 1 : .3) + m.svg, ents: ents, packets: pk, over: over };
    },
    reply: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return on(i) && (j == null || !on(j)); };
      var b = D.Connect(R.llm, R.app, {}), s = D.Connect(R.llm, R.slip, {});
      var ents = D.App({ x: R.app.x, y: R.app.y }) + D.Model({ x: R.llm.x, y: R.llm.y, glow: during(0, 1) }) +
        D.Receipt({ x: R.slip.x, y: R.slip.y, lines: 3, total: 'usage', highlight: on(1) });
      var over = name(R.app, 'Your script') + name(R.llm, 'Ollama', 'zap') + name(R.slip, 'The response: JSON', 'file');
      over += pill(-150, -150, 'choices[0].message.content', 'mint', inA(lt, L[1] + .6));
      over += pill(-150, -118, 'a list: you get one reply by default', 'plain', inA(lt, L[1] + 4.6));
      over += pill(250, -60, 'usage.prompt_tokens: the input', 'sand', inA(lt, L[2] + 1.2));
      over += pill(250, -28, 'usage.completion_tokens: the output', 'sand', inA(lt, L[2] + 3.2));
      over += pill(-112, 160, 'watch these two numbers in every lesson', 'violet', inA(lt, L[3]), 'eye');
      var pk = ride(s.pts, lt, L[0] + .3, 1.1, 'back') + loop(b.pts, lt, L[1], 99, 1.3, 'back');
      return { links: b.svg + s.svg, ents: ents, packets: pk, over: over };
    },
    agent: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return on(i) && (j == null || !on(j)); };
      var c1 = D.Connect(H.you, H.a1, { heads: 'both' }), c2 = D.Connect(H.you, H.a2, { heads: 'both', variant: on(1) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: H.you.x, y: H.you.y, role: 'customer', face: 'right', highlight: during(1, 2) }) +
        D.Person({ x: H.a1.x, y: H.a1.y, role: 'agent', face: 'left', highlight: during(0, 1) }) +
        fade(D.Person({ x: H.a2.x, y: H.a2.y, role: 'agent', face: 'left', shirt: 'green', highlight: during(1, 2) }), on(1) ? 1 : .35);
      var over = name(H.you, 'You', 'user') + name(H.a1, 'Agent, call 1', 'user') + fade(name(H.a2, 'A new agent, call 2', 'user'), on(1) ? 1 : .35);
      over += pill(-200, 150, 'a new agent every call', 'plain', inA(lt, L[0] + 1.6));
      over += pill(-200, 182, 'nobody keeps notes', 'danger', inA(lt, L[0] + 3.2), 'x');
      over += chat(-250, -150, 'Make it shorter.', 'ask', inA(lt, L[1] + .3) * (on(3) ? 0 : 1));
      over += chat(60, -170, 'Shorter than what?', 'bad', inA(lt, L[1] + 2) * (on(3) ? 0 : 1));
      over += pill(250, 40, 'each agent = one call to the model', 'violet', inA(lt, L[2] + .8));
      over += pill(250, 72, 'the story, told again = the history', 'violet', inA(lt, L[2] + 3));
      over += pill(250, 120, 'each call starts fresh', 'mint', inA(lt, L[3] + 2));
      over += pill(250, 152, 'the server keeps nothing', 'mint', inA(lt, L[3] + 3.6));
      var pk = ride(c1.pts, lt, L[0] + .4, 1, 'req') + ride(c2.pts, lt, L[1] + .3, 1, 'req');
      return { links: c1.svg + fade(c2.svg, on(1) ? 1 : .35), ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = base(Hs, { glow: on(2) }), h = D.Connect(Hs.log, Hs.app, {});
      var n = on(1) ? Math.min(4, 1 + Math.floor((lt - L[1]) / 1.8)) : 0;
      var ents = r.ents + D.Ledger({ x: Hs.log.x, y: Hs.log.y, rows: n * 2, highlight: on(1) && !on(2) });
      var over = r.over + name(Hs.log, 'The history, in your code', 'database');
      over += rail('What must the second request carry? Pause, and make a guess.', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1));
      var M = ['1  system: "Answer in two sentences."', '2  user: "What is a late fee?"', '3  assistant: the first answer', '4  user: "Make it shorter."'];
      M.forEach(function (t, i) { over += pill(230, -160 + 32 * i, t, i === 3 ? 'sand' : 'plain', inA(lt, L[1] + .2 + 1.8 * i)); });
      over += pill(230, 40, 'with the history: it works', 'mint', inA(lt, L[2]), 'check');
      over += pill(230, 72, 'without it: three words, nothing else', 'danger', inA(lt, L[2] + 2.6), 'x');
      var pk = on(1) ? loop(h.pts, lt, L[1] + .2, 99, 1.2, 'msg') + loop(r.b.pts, lt, L[1] + 1.2, 99, 1.4, 'req') : '';
      return { links: r.links + h.svg, ents: ents, packets: pk, over: over };
    },
    cost: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(C.app, C.win, {}), b = D.Connect(C.win, C.llm, {});
      var turns = on(1) ? Math.min(4, 1 + Math.floor((lt - L[1]) / 1.4)) : 1, parts = [{ n: 2, label: 'system', mat: 'violet' }], T = [];
      var total = on(2) ? 4 + Math.min(3, Math.floor((lt - L[2]) / 1.2)) : turns, cut = on(2) && lt >= L[2] + 4.4;
      for (var i = 0; i < total; i++) T.push(i + 1);
      if (cut) T = T.slice(-5);   // Ollama keeps the system message and the newest turns that fit
      T.forEach(function (k, i) { parts.push({ n: 2, label: 'turn ' + k, mat: i === T.length - 1 ? 'green' : 'blue' }); });
      var ents = D.App({ x: C.app.x, y: C.app.y }) + D.Budget({ x: C.win.x, y: C.win.y, cap: 12, parts: parts, highlight: on(2) && !on(3) }) +
        D.Model({ x: C.llm.x, y: C.llm.y }) + D.Coins({ x: C.coins.x, y: C.coins.y, stacks: [Math.min(10, 1 + turns * 2 + (on(2) ? 3 : 0))], highlight: on(1) && !on(2) });
      var over = name(C.app, 'Your script') + P({ x: -56, y: 50, text: 'Context window', icon: 'file' }) + name(C.llm, 'Ollama', 'zap') + name(C.coins, 'Input cost');
      over += rail('Sending the history again has two costs', 'ink', inA(lt, L[0]));
      over += pill(250, -40, 'every turn: billed as input again', 'sand', inA(lt, L[1] + .4));
      over += pill(250, -8, 'long chats: slower, and cost more', 'sand', inA(lt, L[1] + 3));
      over += pill(220, 60, 'too long: the oldest turns drop', 'danger', inA(lt, L[2] + 4.4));
      over += pill(220, 92, 'no warning', 'danger', inA(lt, L[2] + 6.4), 'x');
      over += pill(60, 196, 'The model remembers nothing. Your code keeps the history.', 'ink', inA(lt, L[3] + .4));
      var pk = loop(a.pts, lt, L[1], 99, 1.2, 'msg') + loop(b.pts, lt, L[1] + 1, 99, 1.2, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = base(Hs, { glow: on(2) }), h = D.Connect(Hs.log, Hs.app, {});
      var ents = r.ents + D.Ledger({ x: Hs.log.x, y: Hs.log.y, rows: 8, highlight: on(2) && !on(3) });
      var over = r.over + name(Hs.log, 'The history, in your code', 'database');
      over += rail('Rude? No. Stateless.', 'ink', inA(lt, L[0] + 1));
      over += pill(230, -150, 'the reply: choices[0].message.content', 'mint', inA(lt, L[1] + .3));
      over += pill(230, -118, 'the token counts: usage', 'mint', inA(lt, L[1] + 3));
      over += pill(230, 60, 'chat memory: a list your code sends again', 'violet', inA(lt, L[2] + .3));
      over += pill(230, 150, 'next: the list meets a size limit', 'sand', inA(lt, L[3] + .3));
      var pk = loop(h.pts, lt, L[2], 99, 1.2, 'msg') + loop(r.b.pts, lt, L[2] + 1, 99, 1.4, 'req');
      return { links: r.links + h.svg, ents: ents, packets: pk, over: over };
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
    document.getElementById('big').innerHTML = s.id === 'agent' && lt >= L[3] ? '<div class="big" style="top:30px;font-size:34px;opacity:' + cl((lt - L[3]) / .4).toFixed(2) + '">Stateless</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
