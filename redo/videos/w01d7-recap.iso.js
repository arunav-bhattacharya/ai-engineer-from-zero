/* House 3D frames for "The basics in eight pictures" (w01d7-recap).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Each scene redraws one lesson's picture in small; the moral lays the eight side by side (the one flat scene). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Eight pictures', job: 'Picture 1', tokens: 'Picture 2', local: 'Picture 3', rag: 'Picture 4', agents: 'Picture 5', evals: 'Picture 6', prod: 'Picture 7', inject: 'Picture 8', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }
  function from(n, title, lt) { return rail('Picture ' + n + ' · ' + title, 'ink', inA(lt, .2)); }

  // layouts (top-face centres on grid nodes)
  var AK = { you: G.person(-196, 14), pics: G.docs(-56, -56) };                                               // you -V(10)-> eight pictures
  var J = { llm: G.model(-224, -28), app: G.app(-112, 28), eng: G.person(-224, 84), cust: G.person(0, -28) }; // model -U(8)-> product <-V(8)- engineer; product -V(8)-> customers
  var TK = { llm: G.model(-266, -49), odds: G.odds(-84, 42, 3, 4, 'U') };                                          // model -U(13)-> the chances (a row along U)
  var LC = { app: G.app(-224, -14), ol: G.server(-84, 56, 40), m: G.model(56, -14) };                         // script -U(10)-> Ollama -V(10)-> a local model
  var RG = { docs: G.docs(-266, -35), vdb: G.vdb(-154, 21), app: G.app(-42, -35), llm: G.model(70, 21) };    // docs -U(8)-> index -V(8)-> your code -U(8)-> model
  var AG = { llm: G.model(-196, -28), app: G.app(-84, 28), tool: G.tool(28, -28), belt: G.conveyor(140, 70, 4, 'U') }; // model <-U(8)-> your code <-V(8)-> a tool
  var EV = { cases: G.form(-224, -28), bot: G.app(-112, 28), res: G.table(0, -28, 4, 3), lens: G.lens(112, 28) }; // cases -U-> bot -V-> results -U-> you read
  var PR = { user: G.person(-294, -35), gin: G.gate(-196, 14), llm: G.model(-98, -35), gout: G.gate(0, 14), reply: G.app(98, -35),
    coins: G.coins(182, 63, 2), watch: G.stopwatch(266, 21), log: G.ledger(266, -77) };                       // a zigzag: U, V, U, V (7 each)
  var A = { data: G.vault(-196, -56), docs: G.docs(-196, 84), app: G.app(-56, 14), out: G.globe(84, -56) };  // data -U(10)-> app <-V(10)- docs; app -V(10)-> the way out

  function three(o, hi, cut) {                          // the three legs around one system
    var a = D.Connect(o.data, o.app, {}), b = D.Connect(o.docs, o.app, {}), c = D.Connect(o.app, o.out, { variant: cut ? 'cut' : 'solid' });
    var ents = D.Vault({ x: o.data.x, y: o.data.y, highlight: hi === 1 }) + D.Docs({ x: o.docs.x, y: o.docs.y, count: 3, highlight: hi === 2 }) +
      D.App({ x: o.app.x, y: o.app.y, highlight: hi === 0 }) + D.Globe({ x: o.out.x, y: o.out.y, highlight: hi === 3 });
    return { links: a.svg + b.svg + c.svg, ents: ents, a: a, b: b, c: c };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(AK.you, AK.pics, {});
      var ents = D.Person({ x: AK.you.x, y: AK.you.y, role: 'engineer', face: 'right', highlight: on(1) }) + D.Docs({ x: AK.pics.x, y: AK.pics.y, count: 8, highlight: on(0) && !on(1) });
      var over = name(AK.you, 'You', 'user') + name(AK.pics, 'Eight ideas, eight pictures', 'file');
      over += rail('Before the quiz: can you draw each idea as one picture?', 'ink', inA(lt, L[0] + .3));
      over += pill(200, 40, 'after each picture: pause', 'violet', inA(lt, L[1] + 2), 'clock');
      over += pill(200, 72, 'then say it back in your own words', 'violet', inA(lt, L[1] + 3.4), 'user');
      var pk = ride(a.pts, lt, L[1] + .4, 1.2, 'msg');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    job: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(J.llm, J.app, {}), b = D.Connect(J.eng, J.app, {}), c = D.Connect(J.app, J.cust, {});
      var ents = D.Model({ x: J.llm.x, y: J.llm.y }) + D.App({ x: J.app.x, y: J.app.y, highlight: on(0) && !on(1) }) +
        D.Person({ x: J.eng.x, y: J.eng.y, role: 'engineer', face: 'right', highlight: on(0) && !on(1) }) + D.Person({ x: J.cust.x, y: J.cust.y, role: 'customer', face: 'left' });
      var over = from(1, 'What an AI engineer does', lt) + pill(J.llm.x - 14, J.llm.y - 50, 'A model someone else trained', 'plain', 1, 'zap') + name(J.app, 'The product', 'server') +
        name(J.eng, 'An AI engineer', 'user') + name(J.cust, 'Customers', 'user');
      over += pill(210, 70, 'AI engineer ads, January 2026', 'plain', inA(lt, L[1] + .4), 'file');
      over += pill(210, 102, 'about model training: under 2%', 'sand', inA(lt, L[1] + 2.4));
      var pk = ride(c.pts, lt, L[0] + 4, 1.2, 'back');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    tokens: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(TK.llm, TK.odds, {});
      var k = Math.floor(Math.max(0, lt - L[0] - 3) / 1.6), pick = on(0) && lt >= L[0] + 3 ? [0, 1, 0, 2, 0, 1][k % 6] : null;
      var bars = [{ label: 'fee', p: .6, t: '60%' }, { label: 'charge', p: .3, t: '30%' }, { label: 'cost', p: .1, t: '10%' }];
      var ents = D.Model({ x: TK.llm.x, y: TK.llm.y, highlight: on(0) && lt < L[0] + 3 }) + D.Odds({ x: TK.odds.x, y: TK.odds.y, gap: 4, axis: 'U', pct: true, bars: bars, pick: pick, highlight: on(1) });
      var over = from(2, 'How an LLM writes text', lt) + name(TK.llm, 'The model', 'zap') + name(TK.odds, 'The next token: chances (example)', 'eye');
      over += pill(210, -60, 'one token at a time', 'plain', inA(lt, L[0] + 2), 'clock');
      over += pill(210, -28, 'the pick is random', 'sand', inA(lt, L[0] + 4));
      over += pill(210, 40, 'temperature 0: still not fully repeatable', 'danger', inA(lt, L[1] + .4), 'x');
      over += pill(210, 72, 'on hosted models', 'plain', inA(lt, L[1] + 1.6), 'server');
      var pk = ride(a.pts, lt, L[0] + 1, 1, 'msg');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    local: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(LC.app, LC.ol, {}), b = D.Connect(LC.ol, LC.m, {});
      var ents = D.App({ x: LC.app.x, y: LC.app.y, highlight: on(1) && lt < L[1] + 3 }) + D.Server({ x: LC.ol.x, y: LC.ol.y, units: 3, mat: 'green', highlight: on(0) && !on(1) }) + D.Model({ x: LC.m.x, y: LC.m.y });
      var over = from(3, 'Calling a model from code', lt) + name(LC.app, 'Your script', 'file') + name(LC.ol, 'Ollama: an OpenAI-style API', 'server') + name(LC.m, 'A local model', 'zap');
      over += pill(210, -90, 'each call: stateless', 'sand', inA(lt, L[1] + .4), 'x');
      over += pill(210, -58, 'send the history again, every time', 'plain', inA(lt, L[1] + 1.6));
      over += pill(210, 110, 'default context: 4k tokens', 'danger', inA(lt, L[1] + 3.4), 'x');
      over += pill(210, 142, 'on a 32 GB Mac too', 'plain', inA(lt, L[1] + 5));
      var pk = ride(a.pts, lt, L[0] + 3, 1, 'req') + ride(b.pts, lt, L[0] + 4, 1, 'req') + ride(a.pts, lt, L[1] + .4, 1, 'req') + ride(a.pts, lt, L[1] + 1.8, 1, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    rag: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(RG.docs, RG.vdb, {}), b = D.Connect(RG.vdb, RG.app, {}), c = D.Connect(RG.app, RG.llm, {});
      var ents = D.Docs({ x: RG.docs.x, y: RG.docs.y, count: 3, highlight: on(0) && !on(1) }) + D.VectorDB({ x: RG.vdb.x, y: RG.vdb.y, highlight: on(0) && !on(1), hit: on(1) ? ['#9fd28f', '#f3b47f'] : null }) +
        D.App({ x: RG.app.x, y: RG.app.y, highlight: on(1) && lt < L[1] + 2.4 }) + D.Model({ x: RG.llm.x, y: RG.llm.y, highlight: on(1) && lt >= L[1] + 2.4 });
      var over = from(4, 'RAG in one picture', lt) + name(RG.docs, 'Your documents', 'file') + name(RG.vdb, 'The index', 'database') + name(RG.app, 'Your code', 'server') + name(RG.llm, 'The model', 'zap');
      over += pill(-210, -110, 'ahead of time: index', 'violet', inA(lt, L[0] + 1.6), 'clock');
      over += pill(210, 110, 'at question time: the closest chunks', 'violet', inA(lt, L[1] + .6), 'eye');
      over += pill(210, 142, 'answer only from them', 'mint', inA(lt, L[1] + 2.4), 'check');
      var pk = ride(a.pts, lt, L[0] + 2, 1.2, 'msg') + ride(b.pts, lt, L[1] + .6, 1.1, 'back') + ride(c.pts, lt, L[1] + 2, 1.1, 'msg');
      return { links: a.svg + (on(1) ? b.svg + c.svg : fade(b.svg + c.svg, .35)), ents: ents, packets: pk, over: over };
    },

    agents: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(AG.llm, AG.app, { heads: 'both' }), b = D.Connect(AG.app, AG.tool, { heads: 'both' });
      var ents = D.Model({ x: AG.llm.x, y: AG.llm.y }) + D.App({ x: AG.app.x, y: AG.app.y, highlight: on(0) && !on(1) }) + D.Tool({ x: AG.tool.x, y: AG.tool.y }) +
        fade(D.Conveyor({ x: AG.belt.x, y: AG.belt.y, cells: 4, axis: 'U', items: ['blue', 'green', 'orange'], highlight: on(1) }), inA(lt, L[1]));
      var over = from(5, 'Agents in one picture', lt) + name(AG.llm, 'The model asks', 'zap') + name(AG.app, 'Your code runs it', 'server') + name(AG.tool, 'A tool', 'database');
      over += pill(-210, 110, 'a capped loop', 'sand', inA(lt, L[0] + 4), 'clock');
      over += fade(name(AG.belt, 'A workflow: known steps', 'check', 'mint'), inA(lt, L[1] + .4));
      var pk = '';
      if (!on(1)) for (var r = 0; r < 2; r++) { var t0 = L[0] + 1 + r * 3.4; pk += ride(a.pts, lt, t0, .8, 'req') + ride(b.pts, lt, t0 + .8, .8, 'req') + ride(b.pts, lt, t0 + 1.6, .8, 'back', true) + ride(a.pts, lt, t0 + 2.4, .8, 'back', true); }
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    evals: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(EV.cases, EV.bot, {}), b = D.Connect(EV.bot, EV.res, {}), c = D.Connect(EV.res, EV.lens, {});
      var n = on(0) ? Math.min(4, Math.floor(Math.max(0, lt - L[0] - 2.4) / .7)) : 0, st = ['ok', 'ok', 'bad', 'ok'].slice(0, n);
      var ents = D.Form({ x: EV.cases.x, y: EV.cases.y, title: 'Cases', rows: [{ label: 'real' }, { label: 'real' }, {}], highlight: on(0) && lt < L[0] + 2.4 }) + D.App({ x: EV.bot.x, y: EV.bot.y }) +
        D.Table({ x: EV.res.x, y: EV.res.y, rows: 4, cols: 3, status: st, highlight: on(0) && lt >= L[0] + 2.4 && !on(1) }) + D.Lens({ x: EV.lens.x, y: EV.lens.y, highlight: on(1) });
      var over = from(6, 'Evals in one picture', lt) + name(EV.cases, 'Realistic cases', 'file') + name(EV.bot, 'Your assistant', 'server') + pill(EV.res.x - 20, EV.res.y - 66, 'Several trials each', 'plain', 1, 'check') +
        fade(name(EV.lens, 'Read the outputs first', 'eye', 'violet'), inA(lt, L[1] + .4));
      over += pill(210, -90, 'cheap graders first', 'mint', inA(lt, L[0] + 5), 'check');
      var pk = ride(a.pts, lt, L[0] + 1, 1, 'msg') + ride(b.pts, lt, L[0] + 2, 1, 'msg') + ride(c.pts, lt, L[1] + .4, 1, 'msg');
      return { links: a.svg + b.svg + (on(1) ? c.svg : ''), ents: ents, packets: pk, over: over };
    },

    prod: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(PR.user, PR.gin, {}), b = D.Connect(PR.gin, PR.llm, {}), c = D.Connect(PR.llm, PR.gout, {}), d = D.Connect(PR.gout, PR.reply, {});
      var g = on(1);
      var ents = D.Person({ x: PR.user.x, y: PR.user.y, role: 'customer', face: 'right' }) + D.Gate({ x: PR.gin.x, y: PR.gin.y, state: 'open', highlight: g }) + D.Model({ x: PR.llm.x, y: PR.llm.y }) +
        D.Gate({ x: PR.gout.x, y: PR.gout.y, state: 'open', highlight: g }) + D.App({ x: PR.reply.x, y: PR.reply.y }) +
        D.Coins({ x: PR.coins.x, y: PR.coins.y, stacks: [3, 5], highlight: on(0) && !g }) + D.Stopwatch({ x: PR.watch.x, y: PR.watch.y, value: .6, highlight: on(0) && !g }) +
        D.Ledger({ x: PR.log.x, y: PR.log.y, rows: Math.min(8, 2 + Math.floor(Math.max(0, lt - L[0]) / 1.2)), highlight: on(0) && lt >= L[0] + 3 && !g });
      var over = from(7, 'Production', lt) + name(PR.user, 'A user', 'user') + name(PR.llm, 'The model', 'zap') + name(PR.reply, 'The reply', 'server') +
        name(PR.coins, 'Cost: count tokens', 'database') + name(PR.watch, 'Latency', 'clock') + name(PR.log, 'A trace of every call', 'file');
      over += fade(name(PR.gin, 'Input checks', 'check', 'mint') + name(PR.gout, 'Output checks', 'check', 'mint'), inA(lt, L[1] + .4));
      over += pill(-210, 150, 'in your own code', 'mint', inA(lt, L[1] + 1.8), 'lock');
      var pk = '';
      for (var r = 0; r < 2; r++) { var t0 = (r ? L[1] + .6 : L[0] + 1); pk += ride(a.pts, lt, t0, .7, 'req') + ride(b.pts, lt, t0 + .7, .7, 'req') + ride(c.pts, lt, t0 + 1.4, .7, 'back') + ride(d.pts, lt, t0 + 2.1, .7, 'back'); }
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    inject: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var cut = on(1) && lt >= L[1] + 1.6;
      var t = three(A, cut ? 3 : -1, cut);
      var over = from(8, 'Prompt injection', lt) + name(A.data, '1 · private data', 'lock') + name(A.docs, '2 · untrusted content', 'file') + name(A.app, 'One system', 'server') +
        name(A.out, cut ? '3 · the way out: cut' : '3 · a way to send data out', 'globe', cut ? 'mint' : 'plain');
      over += pill(210, 110, 'prompt injection: no clean fix', 'danger', inA(lt, L[0] + 1.4), 'x');
      over += pill(210, 150, 'never all three in one system', 'mint', inA(lt, L[1] + 1), 'check');
      var pk = ride(t.b.pts, lt, L[0] + 1, 1, 'poison') + (cut ? '' : ride(t.c.pts, lt, L[0] + 2.2, 1, 'poison'));
      return { links: t.links, ents: t.ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var steps = [{ title: 'What an AI engineer does', text: 'ship on trained models' }, { title: 'How an LLM writes text', text: 'one token, a random pick' },
        { title: 'Calling a model from code', text: 'stateless; 4k default' }, { title: 'RAG in one picture', text: 'index, retrieve, answer' },
        { title: 'Agents in one picture', text: 'a capped tool loop' }, { title: 'Evals in one picture', text: 'real cases, trials, graders' },
        { title: 'Production', text: 'tokens, traces, checks' }, { title: 'Prompt injection', text: 'never all three legs' }];
      var act = on(0) ? Math.min(7, Math.floor((lt - L[0]) / .7)) : null;
      var ents = fade(D.Tiles({ x: 0, y: -134, w: 172, h: 96, gap: 22, gapY: 30, cols: 4, idp: 't', steps: steps, active: act, fade: false }), inA(lt, L[0]));
      var over = rail('Eight pictures, one per idea', 'ink', inA(lt, L[0] + .3) * (on(1) ? 0 : 1));
      over += pill(0, 150, 'one picture blurry? go back to its lesson', 'violet', inA(lt, L[0] + 3.4));
      over += rail('Now: the quiz in this lesson', 'mint', inA(lt, L[1] + .2));
      over += pill(0, 182, 'next: Tokens', 'sand', inA(lt, L[1] + 3.2));
      return { links: '', ents: ents, packets: '', over: over, grid: false };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; if (spec.grid === undefined) spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
