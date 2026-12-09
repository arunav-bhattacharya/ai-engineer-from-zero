/* House 3D frames for "Scoring a fine-tune honestly, then serving it" (w11d5-score).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Which number is honest?', two: 'Two ways to score', protect: 'Three protections', break: 'A plain template call?', analogy: 'Envelopes the clerk never saw', name: 'A template mismatch', compare: 'Three numbers, same rows', fuse: 'Fuse it, serve it', guard: 'The same score?', moral: 'The moral' };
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
  // P: the sealed test pile -V-> base + adapter -U-> the score -V-> the served copy
  var PL = { vault: G.vault(-238, 21), model: G.model(-98, -49), gauge: G.gauge(42, 21), srv: G.server(182, -49) };
  // W: the model -V-> loss and perplexity; the model -U-> accuracy
  var WL = { model: G.model(-168, -14), loss: G.gauge(-28, -84), acc: G.gauge(-28, 56) };
  // R: the eval script
  var RL = { form: G.form(-140, 14) };
  // B: the prompt -U-> the model
  var BL = { form: G.form(-182, -7), model: G.model(-42, 63) };
  // A: practice letters -U-> the clerk -V-> six trays; the test pile -V-> the clerk
  var AL = { prac: G.docs(-224, -28), clerk: G.person(-84, 42), trays: G.trays(56, -28), test: G.docs(-224, 112) };
  // N: the model and what it writes
  var NL = { model: G.model(-196, 42) };
  // C: three numbers on the same rows
  var CL = { chart: G.odds(14, 42, 3, 4) };
  // F: base -U-> fused <-V- adapter; fused -V-> MLX server; fused -U-> Ollama
  var FL = { base: G.model(-224, -14), ad: G.brick(-224, 126, 4), fused: G.model(-84, 56), mlx: G.server(56, -14), oll: G.server(56, 126) };
  // G: MLX server -U-> the scales <-V- Ollama
  var GL = { mlx: G.server(-196, -56), oll: G.server(-196, 84), sc: G.scales(-56, 14) };

  function chainP(lt, hot, srvOn) {
    var Lk = { vm: D.Connect(PL.vault, PL.model, { variant: 'solid' }), mg: D.Connect(PL.model, PL.gauge, { variant: 'solid' }), gs: srvOn ? D.Connect(PL.gauge, PL.srv, { variant: 'dashed' }) : null };
    var ents = D.Vault({ x: PL.vault.x, y: PL.vault.y, highlight: hot === 0 }) + D.Model({ x: PL.model.x, y: PL.model.y, mat: 'green', highlight: hot === 1 }) +
      D.Gauge({ x: PL.gauge.x, y: PL.gauge.y, value: .8, highlight: hot === 2 }) + fade(D.Server({ x: PL.srv.x, y: PL.srv.y, units: 2, highlight: hot === 3 }), srvOn ? 1 : 0);
    var pk = loop(Lk.vm.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.mg.pts, lt, 1.2, 99, 1.4, 'back');
    return { links: links(Lk), ents: ents, packets: pk };
  }

  var S = {
    pickup: function (lt, L) {
      var c = chainP(lt, lt < 3 ? 2 : 3, lt > 2.6);
      var over = name(PL.vault, 'test rows: the sealed pile', 'lock') + pill(PL.model.x, PL.model.y - 62, 'base + adapter', 'plain', 1) + name(PL.gauge, 'the honest score?', null, 'violet');
      over += pill(PL.srv.x, PL.srv.y - 66, 'the served copy: the same?', 'sand', inA(lt, 2.8));
      over += rail('Which number is honest? Does the served copy match?', 'ink', inA(lt, 4));
      c.over = over; return c;
    },
    two: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ml: D.Connect(WL.model, WL.loss, { variant: 'solid' }), ma: on(2) ? D.Connect(WL.model, WL.acc, { variant: 'solid' }) : null };
      var ents = D.Model({ x: WL.model.x, y: WL.model.y, mat: 'green' }) + D.Gauge({ x: WL.loss.x, y: WL.loss.y, value: .3, highlight: lt < L[2] }) +
        fade(D.Gauge({ x: WL.acc.x, y: WL.acc.y, value: .8, highlight: on(2) }), inA(lt, L[2]));
      var over = pill(WL.model.x, WL.model.y + 50, 'base + adapter', 'plain', 1) + pill(140, -84, 'test loss and perplexity: a smooth signal', 'plain', inA(lt, 2.4));
      over += col([['perplexity 1: sure of every token', 'mint'], ['perplexity 4: as torn as a pick among 4', 'sand']], 160, -10, lt, L[1] + 2, 2.6);
      over += fade(pill(150, 100, 'accuracy on the test rows: you report this', 'violet', 1), inA(lt, L[2] + .3));
      var pk = loop(Lk.ml.pts, lt, .6, 99, 1.4, 'back') + (Lk.ma ? loop(Lk.ma.pts, lt, L[2] + .4, 99, 1.4, 'back') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    protect: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = [lt > 3.2 ? 'ok' : null, lt > L[1] + .3 ? 'ok' : null, lt > L[1] + 5.6 ? 'ok' : null];
      var ents = D.Form({ x: RL.form.x, y: RL.form.y, title: 'eval', rows: [{ label: 'template', mark: m[0] }, { label: 'greedy', mark: m[1] }, { label: 'test only', mark: m[2] }], highlight: true });
      var over = name(RL.form, 'the eval script');
      over += pill(170, -90, '1. the same chat template and system line', 'mint', inA(lt, 3.2));
      over += pill(170, -56, '2. greedy: the most likely token, so runs repeat', 'mint', inA(lt, L[1] + .3));
      over += pill(170, -22, '3. test rows only, never training rows', 'mint', inA(lt, L[1] + 5.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { fm: D.Connect(BL.form, BL.model, { variant: 'solid' }) };
      var ents = D.Form({ x: BL.form.x, y: BL.form.y, title: 'prompt', rows: [{ label: 'system', mark: 'ok' }, { label: 'user', mark: 'ok' }, { label: 'think', mark: on(1) && lt > L[1] + 4 ? 'bad' : null }], highlight: on(1) }) +
        D.Model({ x: BL.model.x, y: BL.model.y, mat: on(1) ? 'orange' : null, highlight: lt > 4 });
      var over = pill(BL.form.x, BL.form.y - 72, 'a plain apply_chat_template call', 'plain', 1) + name(BL.model, 'Qwen3.5: it can think', null, 'sand');
      over += pill(180, -100, 'hidden reasoning inside think tags', 'plain', inA(lt, L[1] + .3));
      over += pill(180, -66, 'MLX: thinking on by default', 'sand', inA(lt, L[1] + 3.4));
      over += pill(-160, 160, 'the prompt ends with an open think tag', 'danger', inA(lt, L[1] + 5.4));
      var pk = loop(Lk.fm.pts, lt, .6, 99, 1.4, on(1) ? 'poison' : 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { pc: D.Connect(AL.prac, AL.clerk, { variant: 'solid' }), ct: D.Connect(AL.clerk, AL.trays, { variant: 'solid' }), tc: lt > 4.4 ? D.Connect(AL.test, AL.clerk, { variant: 'solid' }) : null };
      var ents = D.Docs({ x: AL.prac.x, y: AL.prac.y, count: 10, highlight: lt < 4.4 }) + D.Person({ x: AL.clerk.x, y: AL.clerk.y, role: 'person', face: 'right' }) +
        D.Trays({ x: AL.trays.x, y: AL.trays.y, bins: [{ n: 2 }, { n: 1 }, { n: 2, hit: lt < 4.4 }, { n: 1 }, { n: 2 }, { n: 1 }] }) +
        fade(D.Docs({ x: AL.test.x, y: AL.test.y, count: 6, highlight: lt > 4.4 }), inA(lt, 4.4));
      var over = pill(AL.prac.x, AL.prac.y - 56, 'practice letters: envelope shut', 'mint', 1) + name(AL.clerk, 'the clerk') + name(AL.trays, 'six trays');
      over += fade(name(AL.test, 'the test pile: envelope open', null, 'danger'), inA(lt, 4.6));
      over += col([['the envelope = the chat template', 'mint'], ['envelope shut = the empty think block', 'mint']], 220, 60, lt, L[1] + .3, 2.4);
      over += rail('Pause and guess: what does the clerk do?', 'violet', inA(lt, L[1] + 6.4), 1);
      var pk = loop(Lk.pc.pts, lt, .6, 4.2, 1.4, 'req') + loop(Lk.ct.pts, lt, 1.4, 4.2, 1.4, 'req') + (Lk.tc ? loop(Lk.tc.pts, lt, 4.8, 99, 1.4, 'poison') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var fixed = lt > L[1] + 6.4;
      var ents = D.Model({ x: NL.model.x, y: NL.model.y, mat: fixed ? 'green' : 'orange', highlight: true });
      var over = name(NL.model, fixed ? 'thinking off: the prompt matches training' : 'the model', null, fixed ? 'mint' : 'plain');
      over += fixed ? bub(-60, -40, 'autopay', 'bot', 'right', 1, 200, 'bl') : bub(-20, -40, 'Let me think. The user mentions a payment, so maybe...', 'bot', 'wrong', inA(lt, .8), 240, 'bl');
      over += pill(200, 80, 'Becker and Husain: it rambles, or goes off topic', 'sand', inA(lt, L[1] + .3));
      over += pill(200, 114, 'enable_thinking=False', 'mint', inA(lt, L[1] + 6.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    compare: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'base alone', p: lt > 3 ? .55 : .02 }, { label: 'prompted', p: lt > 4.6 ? .79 : .02 }, { label: 'base + adapter', p: lt > 6.2 ? .83 : .02 }];
      var ents = D.Odds({ x: CL.chart.x, y: CL.chart.y, gap: 5, max: 100, bars: bars, pick: on(1) ? 2 : null, highlight: true });
      var over = fade(P({ x: CL.chart.x + 20, y: G.under(CL.chart) + 10, text: 'the same 48 rows (a sketch)', tone: 'plain' }), inA(lt, .4));
      over += pill(-220, -100, 'one row = about 2 points', 'sand', inA(lt, L[1] + 3.4));
      over += pill(-220, -66, 'a gap of 1 or 2 rows: noise', 'violet', inA(lt, L[1] + 5.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    fuse: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { bf: lt > 4 ? D.Connect(FL.base, FL.fused, { variant: 'solid' }) : null, af: lt > 4 ? D.Connect(FL.ad, FL.fused, { variant: 'solid' }) : null,
        fm: lt > L[1] + 4 ? D.Connect(FL.fused, FL.mlx, { variant: 'solid' }) : null, fo: lt > L[1] + 5.4 ? D.Connect(FL.fused, FL.oll, { variant: 'solid' }) : null };
      var ents = D.Model({ x: FL.base.x, y: FL.base.y, highlight: lt < 3 }) + D.Brick({ x: FL.ad.x, y: FL.ad.y, n: 4, mat: 'yellow' }) +
        fade(D.Model({ x: FL.fused.x, y: FL.fused.y, mat: 'green', highlight: lt > 5 }), inA(lt, 4)) +
        fade(D.Server({ x: FL.mlx.x, y: FL.mlx.y, units: 2 }), inA(lt, L[1] + 4)) + fade(D.Server({ x: FL.oll.x, y: FL.oll.y, units: 2 }), inA(lt, L[1] + 5.4));
      var over = pill(FL.base.x, FL.base.y - 62, 'the base model', 'plain', 1) + name(FL.ad, 'the adapter', null, 'sand');
      over += fade(pill(FL.fused.x + 180, FL.fused.y, 'fused: B × A added into the weights', 'mint', 1), inA(lt, 6));
      over += pill(220, -130, 'dequantize: 16-bit, about 4 GB', 'plain', inA(lt, L[1] + .3));
      over += fade(pill(FL.mlx.x + 100, FL.mlx.y + 10, 'the MLX server', 'plain', 1), inA(lt, L[1] + 4.2));
      over += fade(pill(FL.oll.x + 90, FL.oll.y + 10, 'Ollama', 'plain', 1), inA(lt, L[1] + 5.6));
      var pk = (Lk.bf ? loop(Lk.bf.pts, lt, 4.2, 99, 1.4, 'write') + loop(Lk.af.pts, lt, 4.6, 99, 1.4, 'write') : '') + (Lk.fm ? loop(Lk.fm.pts, lt, L[1] + 4.4, 99, 1.4, 'req') : '') + (Lk.fo ? loop(Lk.fo.pts, lt, L[1] + 5.8, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ms: D.Connect(GL.mlx, GL.sc, { variant: 'solid' }), os: D.Connect(GL.oll, GL.sc, { variant: 'solid' }) };
      var ents = D.Server({ x: GL.mlx.x, y: GL.mlx.y, units: 2, highlight: on(1) }) + D.Server({ x: GL.oll.x, y: GL.oll.y, units: 2, highlight: lt > 5 && lt < L[1] }) +
        D.Scales({ x: GL.sc.x, y: GL.sc.y, tilt: lt > 5.4 ? -1 : 0, left: 'green', right: 'orange', highlight: lt > 3 });
      var over = pill(GL.mlx.x, GL.mlx.y - 64, 'the MLX server', 'plain', 1) + name(GL.oll, 'Ollama') + name(GL.sc, 'the eval script on each');
      over += pill(200, -110, 'Ollama lower: its prompt format differs', 'danger', inA(lt, 5.6));
      over += pill(200, -10, 'serve with MLX; write down the gap', 'mint', inA(lt, L[1] + .3));
      over += pill(200, 24, 'your own machine only, not production', 'sand', inA(lt, L[1] + 3.8));
      var pk = loop(Lk.ms.pts, lt, 2.6, 99, 1.4, 'back') + loop(Lk.os.pts, lt, 3, 99, 1.4, 'back');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = chainP(lt, lt < 4 ? 2 : 3, true);
      var over = name(PL.vault, 'held-out rows only', 'lock', 'mint') + pill(PL.model.x, PL.model.y - 62, 'the same system line and template', 'mint', 1) + name(PL.gauge, 'the honest score', null, 'mint');
      over += pill(PL.srv.x, PL.srv.y - 66, 'fused, served: the same score', 'mint', inA(lt, 4.4));
      over += rail('Next: Images and audio as input', 'violet', inA(lt, L[1] + .3), 1);
      c.over = over; return c;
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
