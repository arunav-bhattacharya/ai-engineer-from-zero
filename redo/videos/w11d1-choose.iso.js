/* House 3D frames for "Data, cost, and who can take it away" (w11d1-choose).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Three more questions', data: 'Where the data goes', analogy: 'Managed or your own', shape: 'How cost grows', predict: 'Make a guess', break: 'Host it yourself?', control: 'Who can take it away', both: 'Both kinds', evidence: 'Decide with evidence', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a == null ? 1 : a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function spot(x, y, n, hot, a) { return fade(D.Spot({ x: x, y: y, n: n, hot: hot }), a); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }


  // layouts (top-face centres on grid nodes)
  // Q: your laptop (a local model) and the vendor's server (a closed API), for the four questions
  var QL = { dev: G.device(-196, 0), srv: G.server(28, 42) };
  // A: your app -U-> your laptop (local); your app -V-> the vendor's server -U-> its logs
  var AL = { app: G.app(-238, -7), dev: G.device(-70, 77), srv: G.server(-98, -77), log: G.ledger(42, -7) };
  // M: the managed service (a server and coins) and your own Postgres (a cylinder and an engineer); no links
  var ML = { srv: G.server(-182, -35), coins: G.coins(-84, 14, 1), you: G.person(84, -14) };
  // C: the API meter (coins that grow) and a rented GPU (coins that stay)
  var CL = { api: G.server(-196, -42), apiC: G.coins(-98, 35, 1), gpu: G.gpu(84, -28), gpuC: G.coins(196, 42, 1) };
  // B: the GPU server at night, the engineer on call, a stopwatch
  var BL = { gpu: G.gpu(-56, -28), you: G.person(-196, 42), clock: G.stopwatch(84, 42) };
  // X: your app -V-> the vendor's fine-tuned model (cut); your laptop holds its own weights
  var XL = { app: G.app(-210, 7), srv: G.server(-70, -63), dev: G.device(-70, 77) };
  // R: your app -U-> llm.py (a signpost) -V-> the closed model; -U-> the open model
  var RL = { app: G.app(-224, -42), sign: G.signpost(-112, 14), closed: G.model(28, -56), open: G.model(28, 84) };
  // E: the test cases -U-> two candidates; three readouts on the right
  var EL = { cases: G.table(-238, -21, 4, 3), closed: G.model(-126, 35), open: G.model(-98, -91), gauge: G.gauge(70, -63), clock: G.stopwatch(126, 7), coins: G.coins(196, 70, 2) };

  function four(lt, t0, done) {  // the four questions as a column of pills
    var q = [['quality: your own eval', 'mint'], ['where does the data go?', 'violet'], ['how does the cost grow?', 'sand'], ['who can take it away?', 'danger']];
    if (done) q = [['quality: your own eval', 'mint'], ['data: where it goes', 'mint'], ['cost: per token or per hour', 'mint'], ['control: who can take it away', 'mint']];
    return col(q, 230, -110, lt, t0, done ? .9 : 1.4);
  }

  var S = {
    pickup: function (lt, L) {
      var ents = D.Device({ x: QL.dev.x, y: QL.dev.y, screen: 'green' }) + D.Server({ x: QL.srv.x, y: QL.srv.y, units: 2, mat: 'blue' });
      var over = name(QL.dev, 'an open model, local', 'user', 'mint') + name(QL.srv, 'a closed API', 'lock');
      over += rail('Quality is one question. Three more decide most choices.', 'ink', inA(lt, .3));
      over += four(lt, 2.6);
      return { links: '', ents: ents, packets: '', over: over };
    },
    data: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ad: D.Connect(AL.app, AL.dev, { variant: 'solid' }), as: on(1) ? D.Connect(AL.app, AL.srv, { variant: 'solid' }) : null, sl: on(2) ? D.Connect(AL.srv, AL.log, { variant: 'solid' }) : null };
      var ents = D.App({ x: AL.app.x, y: AL.app.y }) + D.Device({ x: AL.dev.x, y: AL.dev.y, screen: 'green', highlight: lt < L[1] }) +
        fade(D.Server({ x: AL.srv.x, y: AL.srv.y, units: 2, mat: 'blue', highlight: on(1) && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Ledger({ x: AL.log.x, y: AL.log.y, rows: 6, highlight: on(2) && lt < L[2] + 3 }), inA(lt, L[2]));
      var over = name(AL.app, 'your app', 'file') + name(AL.dev, 'local model', 'user', 'mint');
      over += pill(-70, G.under(AL.dev) + 32, 'nothing leaves your machine (Ollama FAQ)', 'mint', inA(lt, 1.6));
      over += fade(P({ x: AL.srv.x, y: AL.srv.y - 52, text: 'vendor API: its terms', icon: 'lock' }), inA(lt, L[1] + .2));
      over += pill(200, -150, 'OpenAI: no training on API data, unless you opt in', 'violet', inA(lt, L[1] + 3));
      over += pill(AL.log.x + 136, AL.log.y + 4, 'abuse-monitoring logs: up to 30 days', 'sand', inA(lt, L[2] + .4));
      over += pill(220, 96, 'zero data retention: needs approval', 'sand', inA(lt, L[2] + 3.6));
      var pk = loop(Lk.ad.pts, lt, .4, 99, 1.2, 'req') + (Lk.as ? loop(Lk.as.pts, lt, L[1] + .4, 99, 1.4, 'req') : '') + (Lk.sl ? loop(Lk.sl.pts, lt, L[2] + .6, 99, 1.2, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Server({ x: ML.srv.x, y: ML.srv.y, units: 3, mat: 'blue', highlight: lt < L[1] }) + D.Coins({ x: ML.coins.x, y: ML.coins.y, stacks: [5] }) +
        fade(D.Cylinder({ x: 196, y: -56, rx: 34, h: 40, mat: 'purple', icon: 'file' }) + D.Person({ x: ML.you.x, y: ML.you.y, role: 'engineer', face: 'right', highlight: on(1) }), inA(lt, L[1]));
      var over = name(ML.srv, 'managed database service') + name(ML.coins, 'pay for each use');
      over += pill(-150, -150, 'the managed service = the closed API', 'violet', inA(lt, 2.6));
      over += fade(P({ x: 196, y: 16, text: 'your own Postgres' }) + name(ML.you, 'more work: you run it'), inA(lt, L[1] + .2));
      over += pill(150, -150, 'your own Postgres = an open model on your server', 'mint', inA(lt, L[1] + 1.6));
      over += pill(0, 170, 'one difference: an open model is a different model, and it can be weaker', 'sand', inA(lt, L[1] + 5.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    shape: function (lt, L) {
      var grow = Math.min(10, 1 + Math.floor(cl((lt - 1) / 7) * 9));
      var ents = D.Server({ x: CL.api.x, y: CL.api.y, units: 2, mat: 'blue', highlight: lt < 3.6 }) + D.Coins({ x: CL.apiC.x, y: CL.apiC.y, stacks: [grow] }) +
        fade(D.Gpu({ x: CL.gpu.x, y: CL.gpu.y, memory: [{ f: .5, mat: 'green' }], highlight: lt > 4 }) + D.Coins({ x: CL.gpuC.x, y: CL.gpuC.y, stacks: [8] }), inA(lt, 3.6));
      var over = name(CL.api, 'a hosted API', 'lock') + name(CL.apiC, 'grows with every token', null, 'sand');
      over += fade(name(CL.gpu, 'your own GPU') + name(CL.gpuC, 'hardware first, then cheap tokens', null, 'mint'), inA(lt, 4));
      over += rail('Self-hosting has the opposite shape', 'ink', inA(lt, 3.2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var api = on(3) ? 10 : on(1) ? 3 : 1;
      var ents = D.Server({ x: CL.api.x, y: CL.api.y, units: 2, mat: 'blue' }) + fade(D.Coins({ x: CL.apiC.x, y: CL.apiC.y, stacks: [api], highlight: on(1) && lt < L[2] }), inA(lt, L[1])) +
        D.Gpu({ x: CL.gpu.x, y: CL.gpu.y, memory: [{ f: .5, mat: 'green' }] }) + fade(D.Coins({ x: CL.gpuC.x, y: CL.gpuC.y, stacks: [10], highlight: on(2) && lt < L[3] }), inA(lt, L[2]));
      var over = name(CL.api, 'API: $1 per million input tokens', 'lock') + name(CL.gpu, 'rented GPU: $2 an hour');
      over += rail('A quick sketch, with example prices', 'ink', span(lt, .3, L[2] + 4));
      over += fade(name(CL.apiC, '1M messages × 500 tokens: about $500', null, 'sand'), span(lt, L[1] + .4, L[3]));
      over += fade(name(CL.gpuC, 'about $1,460 a month, at any volume', null, 'sand'), inA(lt, L[2] + .3));
      over += rail('Pause and guess: where do the two costs meet?', 'violet', span(lt, L[2] + 4.4, L[3]));
      over += fade(name(CL.apiC, '3M messages: about $1,460', null, 'mint'), inA(lt, L[3]));
      over += rail('They meet at about 3 million messages a month', 'mint', inA(lt, L[3] + .3));
      over += col([['traffic is steady', 'plain'], ['one GPU keeps up', 'plain'], ['the open model is good enough', 'plain']], 0, 120, lt, L[3] + 4, 1.1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var yg = D.Connect(BL.you, BL.gpu, { variant: on(1) ? 'beat' : 'solid' });
      var ents = D.Gpu({ x: BL.gpu.x, y: BL.gpu.y, memory: [{ f: .5, mat: 'green' }], highlight: lt < L[1] }) + D.Person({ x: BL.you.x, y: BL.you.y, role: 'engineer', face: 'right', highlight: on(1) }) +
        fade(D.Stopwatch({ x: BL.clock.x, y: BL.clock.y, value: .12, highlight: on(1) }), inA(lt, L[1]));
      var over = pill(BL.gpu.x + 40, G.under(BL.gpu), 'your own GPU server', 'plain', 1) + name(BL.you, 'you, on call', 'user');
      over += rail('The obvious move: past 3 million messages, host it yourself', 'ink', span(lt, .3, L[1]));
      over += pill(130, -120, 'Thoughtworks: the work can outweigh the savings', 'sand', inA(lt, 4.2));
      over += fade(name(BL.clock, '3 a.m.', null, 'danger'), inA(lt, L[1] + .3));
      over += rail('Someone keeps it healthy, and often that someone is you', 'violet', inA(lt, L[1] + 2.4));
      var pk = loop(yg.pts, lt, .6, 99, 1.2, 'req');
      return { links: yg.svg, ents: ents, packets: pk, over: over };
    },
    control: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var gone = on(1);
      var as = D.Connect(XL.app, XL.srv, { variant: gone ? 'cut' : 'solid' }), ad = D.Connect(XL.app, XL.dev, { variant: 'solid' });
      var ents = D.App({ x: XL.app.x, y: XL.app.y }) + D.Server({ x: XL.srv.x, y: XL.srv.y, units: 2, mat: 'blue', dim: gone, highlight: lt < L[1] }) +
        fade(D.Device({ x: XL.dev.x, y: XL.dev.y, screen: 'green', highlight: on(1) && lt > L[1] + 4 }), inA(lt, L[1] + 4));
      var over = name(XL.app, 'your app', 'file') + fade(P({ x: XL.srv.x, y: XL.srv.y - 52, text: 'a fine-tuned GPT-4.x', icon: 'lock' }), 1);
      over += pill(200, -130, 'OpenAI winds down self-serve fine-tuning', 'sand', inA(lt, L[0] + 4));
      over += pill(200, -96, 'shut down: January 2027', 'danger', inA(lt, L[1] + .3));
      over += pill(200, -62, 'teams that built on them must move', 'danger', inA(lt, L[1] + 2.6));
      over += fade(name(XL.dev, 'weights that you hold', 'user', 'mint'), inA(lt, L[1] + 4.2));
      over += pill(160, 120, 'nobody can withdraw them', 'mint', inA(lt, L[1] + 5));
      var pk = (gone ? '' : loop(as.pts, lt, .5, 99, 1.4, 'req')) + loop(ad.pts, lt, L[1] + 4.4, 99, 1.4, 'req');
      return { links: as.svg + (on(1) && lt > L[1] + 4 ? ad.svg : ''), ents: ents, packets: pk, over: over };
    },
    both: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { as: D.Connect(RL.app, RL.sign, { variant: 'solid' }), sc: D.Connect(RL.sign, RL.closed, { variant: 'solid' }), so: on(1) ? D.Connect(RL.sign, RL.open, { variant: 'solid' }) : null };
      var ents = D.App({ x: RL.app.x, y: RL.app.y }) + D.Signpost({ x: RL.sign.x, y: RL.sign.y, arms: [{ dir: 'V', label: 'closed', on: !on(1) }, { dir: 'U', label: 'open', on: on(1) }], highlight: on(1) && lt > L[1] + 4 }) +
        D.Model({ x: RL.closed.x, y: RL.closed.y, label: 'AI', mat: 'blue', highlight: lt < L[1] }) + fade(D.Model({ x: RL.open.x, y: RL.open.y, label: 'AI', mat: 'green', highlight: on(1) && lt < L[1] + 4 }), inA(lt, L[1]));
      var over = name(RL.app, 'your app', 'file') + pill(RL.closed.x + 140, RL.closed.y + 8, 'closed frontier model', 'plain', 1, 'lock');
      over += rail('Most teams end up with both kinds', 'ink', inA(lt, .3));
      over += pill(220, -110, 'quality matters most: an agent that plans', 'plain', inA(lt, 3.2));
      over += fade(name(RL.open, 'open model', 'zap', 'mint'), inA(lt, L[1]));
      over += col([['data must stay inside', 'mint'], ['narrow jobs, high volume', 'mint']], 220, 40, lt, L[1] + .4, 1.4);
      over += pill(-160, 130, 'llm.py: no single vendor', 'violet', inA(lt, L[1] + 4.2));
      var pk = loop(Lk.as.pts, lt, .4, 99, 1.2, 'req') + loop(Lk.sc.pts, lt, 1.0, on(1) ? L[1] : 99, 1.2, 'req') + (Lk.so ? loop(Lk.so.pts, lt, L[1] + .6, 99, 1.2, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    evidence: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { co: D.Connect(EL.cases, EL.open, { variant: 'solid' }), cc: D.Connect(EL.cases, EL.closed, { variant: 'solid' }) };
      var ents = D.Table({ x: EL.cases.x, y: EL.cases.y, rows: 4, cols: 3, highlight: lt < L[1] }) + D.Model({ x: EL.closed.x, y: EL.closed.y, label: 'AI', mat: 'blue' }) + D.Model({ x: EL.open.x, y: EL.open.y, label: 'AI', mat: 'green' }) +
        fade(D.Gauge({ x: EL.gauge.x, y: EL.gauge.y, value: .3 }), inA(lt, L[1] + .2)) + fade(D.Stopwatch({ x: EL.clock.x, y: EL.clock.y, value: .4 }), inA(lt, L[1] + 1.4)) +
        fade(D.Coins({ x: EL.coins.x, y: EL.coins.y, stacks: [3, 5] }), inA(lt, L[1] + 2.6));
      var over = name(EL.cases, '20 to 50 real cases') + name(EL.closed, 'closed') + name(EL.open, 'open', null, 'mint');
      over += rail('Decide with evidence: the same cases through each candidate', 'ink', inA(lt, .3));
      over += fade(name(EL.gauge, 'accuracy'), inA(lt, L[1] + .4)) + fade(name(EL.clock, 'seconds per request'), inA(lt, L[1] + 1.6)) + fade(name(EL.coins, 'cost per 1,000 requests'), inA(lt, L[1] + 2.8));
      over += rail('Plus what a benchmark cannot see: hosting, on-call time, license review', 'violet', inA(lt, L[1] + 5), 1);
      var pk = loop(Lk.co.pts, lt, .6, 99, 1.2, 'req') + loop(Lk.cc.pts, lt, 1.0, 99, 1.2, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Device({ x: QL.dev.x, y: QL.dev.y, screen: 'green', highlight: on(1) }) + D.Server({ x: QL.srv.x, y: QL.srv.y, units: 2, mat: 'blue' });
      var over = name(QL.dev, 'an open model, local', 'user', 'mint') + name(QL.srv, 'a closed API', 'lock');
      over += four(lt, .4, true);
      over += rail('Let your own cases decide, and keep your code free of any one vendor', 'ink', inA(lt, 4.4));
      over += rail('Next: Running models locally', 'violet', inA(lt, L[1] + .6), 1);
      return { links: '', ents: ents, packets: '', over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
