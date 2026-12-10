/* House 3D frames for "LoRA settings that matter" (w11d4-settings).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Which knobs matter?', study: 'LoRA Without Regret', layers: 'Layers and learning rate', break: 'More rank, more quality?', analogy: 'The size of the note', counter: 'When data outgrows it', defaults: 'Defaults differ', start: 'A fair start', mlx: 'One trap in MLX', moral: 'The moral' };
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
  // K: the settings form -V-> the eval score (a gauge)
  var KL = { form: G.form(-70, 21), gauge: G.gauge(70, -49) };
  // T: bar charts; a stack of one block (MLP over attention); a gauge for the learning rate
  var TL2 = { chart: G.odds(0, 28, 3, 4, 'U'), gauge: G.gauge(140, 70), pair: G.odds(0, 28, 2, 5) };
  var BS = { x: -168, y: -42 };
  // A: the card <-V- the note; a pile of new recipes
  var AL = { card: G.form(-140, 14), note: G.form(0, -56), pile: G.docs(154, 49) };
  // C: code and math data, and a bar chart
  var CL = { docs: G.docs(-182, 35), chart: G.odds(56, -14, 2, 5, 'U') };
  // D: a table of three sources
  var DL = { table: G.table(-126, 35, 3, 3) };
  // F: the fair-start form; a bar chart of validation loss per pass
  var FL = { form: G.form(-224, 42), chart: G.odds(84, 0, 3, 4) };
  // M: two forms: the MLX defaults, and the settings of Build: small fine-tune
  var MLX = { a: G.form(-140, 14), b: G.form(84, 14) };

  function setForm(at, marks, o) {
    var L = ['rank', 'alpha', 'rate', 'layers'];
    return D.Form({ x: at.x, y: at.y, title: (o && o.title) || 'settings', rows: L.map(function (l, i) { return { label: l, mark: marks ? marks[i] : null }; }), highlight: o && o.hi, mat: o && o.mat });
  }

  var S = {
    pickup: function (lt, L) {
      var fg = D.Connect(KL.form, KL.gauge, { variant: 'solid' });
      var ents = setForm(KL.form, null, { hi: lt < 4 }) + D.Gauge({ x: KL.gauge.x, y: KL.gauge.y, value: .5, highlight: lt > 4 });
      var over = name(KL.form, 'the knobs of a LoRA run') + pill(KL.gauge.x + 90, KL.gauge.y + 8, 'your eval', 'mint', 1);
      over += rail('Which settings matter? Which defaults can you trust?', 'ink', inA(lt, 4));
      return { links: fg.svg, ents: ents, packets: loop(fg.pts, lt, .6, 99, 1.4, 'req'), over: over };
    },
    study: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'small', p: .9, t: '= full' }, { label: 'medium', p: .9, t: '= full' }, { label: 'large',  p: on(1) && lt > L[1] + 3 ? .66 : .9, t: on(1) && lt > L[1] + 3 ? 'behind' : '' }];
      var ents = fade(D.Odds({ x: TL2.chart.x, y: TL2.chart.y, axis: 'U', gap: 4, max: 110, mat: 'green', bars: bars.slice(0, on(1) ? 3 : 2), pct: true, highlight: on(1) }), inA(lt, 3));
      var over = rail('Thinking Machines, with John Schulman: LoRA Without Regret', 'ink', inA(lt, .3));
      over += pill(-262, -110, 'LoRA against full fine-tuning, by data size', 'plain', inA(lt, 3.2));
      over += pill(200, 140, 'behind only when the data outgrew the adapter', 'sand', inA(lt, L[1] + 3.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    layers: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var layers = [{ name: 'MLP: the feed-forward part', mat: 'green', tone: 'mint' }, { name: 'attention', mat: 'blue' }];
      var ents = D.Stack({ x: BS.x, y: BS.y, hu: 36, hv: 36, t: 12, gap: 22, layers: layers, hot: lt < L[1] ? 0 : null, side: 'right' }) +
        fade(D.Gauge({ x: TL2.gauge.x, y: TL2.gauge.y, value: .7, highlight: on(1) }), inA(lt, L[1]));
      var over = rail('LoRA on all layers, especially the MLP', 'ink', inA(lt, .3));
      over += pill(-170, 120, 'attention only: worse, at the same size', 'danger', inA(lt, 4.4));
      over += fade(name(TL2.gauge, 'learning rate: about 10 × full fine-tuning', null, 'violet'), inA(lt, L[1] + .3));
      over += pill(200, -110, 'the best rate: about the same at any rank', 'plain', inA(lt, L[1] + 3.6));
      over += pill(200, -76, 'very large batches: less well', 'sand', inA(lt, L[1] + 6.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Odds({ x: TL2.pair.x, y: TL2.pair.y, gap: 5, max: 110, bars: [{ label: 'rank 16', p: .8, t: '' }, { label: 'rank 64', p: on(1) ? .82 : .02, t: on(1) ? '' : '?' }], pct: true, highlight: on(1) });
      var over = rail('The obvious move: more rank, more quality', 'ink', span(lt, .3, L[1]));
      over += pill(-200, -110, 'a small label set', 'plain', inA(lt, 2.4));
      over += rail('Pause and guess: does rank 64 win?', 'violet', span(lt, 3.6, L[1]), 1);
      over += rail('Rank is a capacity limit', 'ink', inA(lt, L[1]));
      over += pill(200, 140, 'past what your data needs, more rank buys little', 'mint', inA(lt, L[1] + 2.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var nc = D.Connect(AL.note, AL.card, { variant: 'dashed' });
      var ents = D.Form({ x: AL.card.x, y: AL.card.y, title: 'recipe', mat: 'slab' }) +
        D.Form({ x: AL.note.x, y: AL.note.y, title: 'note', mat: 'yellow', rows: [{ label: '+', mark: 'ok' }, { label: '-', mark: 'ok' }, { label: '+', mark: 'ok' }], highlight: lt > 2 && lt < 5 }) +
        fade(D.Docs({ x: AL.pile.x, y: AL.pile.y, count: 14, highlight: lt > 6 && lt < L[1] }), inA(lt, 5.4));
      var over = name(AL.card, 'the recipe card', 'lock') + name(AL.note, 'a short list of changes: fits', null, 'mint');
      over += fade(name(AL.pile, 'a whole new cuisine: does not fit', null, 'danger'), inA(lt, 5.6));
      over += col([['the size of the note = the rank', 'mint'], ['a small label set = the short list', 'mint']], -200, -130, lt, L[1] + .4, 2);
      return { links: nc.svg, ents: ents, packets: '', over: over };
    },
    counter: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Docs({ x: CL.docs.x, y: CL.docs.y, count: 16, highlight: lt < L[1] }) +
        fade(D.Odds({ x: CL.chart.x, y: CL.chart.y, axis: 'U', gap: 5, max: 110, bars: [{ label: 'full fine-tune', p: .9, t: '' }, { label: 'LoRA', p: .62, t: '' }], pick: 0, highlight: on(1) && lt < L[1] + 4 }), inA(lt, L[1]));
      var over = name(CL.docs, 'code and math: 100,000 pairs or billions of tokens', null, 'sand');
      over += rail('Biderman and colleagues', 'ink', inA(lt, .3));
      over += fade(P({ x: CL.chart.x + 120, y: G.under(CL.chart) - 20, text: 'quality on the new task', tone: 'plain' }), inA(lt, L[1] + .2));
      over += pill(-190, -110, 'LoRA forgot less of what it knew', 'mint', inA(lt, L[1] + 4));
      over += pill(-190, -76, 'LoRA works well until the data outgrows it', 'violet', inA(lt, L[1] + 7));
      return { links: '', ents: ents, packets: '', over: over };
    },
    defaults: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var row = lt < L[1] ? 0 : (lt < L[1] + 3 ? 1 : 2);
      var ents = D.Table({ x: DL.table.x, y: DL.table.y, rows: 3, cols: 3, hl: row, highlight: true });
      var over = rail('Defaults differ across docs, and that is normal', 'ink', inA(lt, .3));
      over += pill(150, -60, 'TRL docs: rank 8 to 64, alpha about 2 × rank', 'plain', inA(lt, 3));
      over += pill(150, -26, 'Thinking Machines: alpha fixed at 32', 'plain', inA(lt, L[1] + .2));
      over += pill(150, 8, 'Hugging Face course: rank 4 to 32, dropout, all linear layers', 'plain', inA(lt, L[1] + 3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    start: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = setForm(FL.form, ['ok', 'ok', 'ok', 'ok'], { title: 'a fair start', hi: lt < L[1] }) +
        fade(D.Odds({ x: FL.chart.x, y: FL.chart.y, gap: 4, max: 100, mat: 'orange', bars: [{ label: 'pass 1', p: .7 }, { label: 'pass 2', p: .45 }, { label: 'pass 3', p: .56 }], pick: 1, highlight: on(1) && lt < L[2] }), inA(lt, L[1]));
      var over = col([['rank 16, alpha 32', 'mint'], ['all linear layers', 'mint'], ['learning rate near 2e-4', 'mint']], -200, -150, lt, .6, 2);
      over += fade(P({ x: FL.chart.x - 20, y: G.under(FL.chart) + 10, text: 'validation loss per pass (a sketch)', tone: 'plain' }), inA(lt, L[1] + .2));
      over += pill(220, -110, 'stop when it starts to rise', 'sand', inA(lt, L[1] + 3));
      over += pill(0, 170, 'effective batch 4 to 8: small batches, added up', 'violet', inA(lt, L[2] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    mlx: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = setForm(MLX.a, null, { title: 'MLX defaults', hi: lt < L[1] }) + fade(setForm(MLX.b, ['ok', 'ok', 'ok', 'ok'], { title: 'the build lesson', hi: on(1) }), inA(lt, L[1]));
      var over = rail('MLX calls alpha / rank the scale', 'ink', inA(lt, .3));
      over += name(MLX.a, 'rank 8, scale 20, 1e-5, last 16 layers', null, 'sand');
      over += fade(name(MLX.b, 'rank 16, scale 2.0, 2e-4, every layer', null, 'mint'), inA(lt, L[1] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var fg = D.Connect(KL.form, KL.gauge, { variant: 'solid' });
      var ents = setForm(KL.form, ['ok', 'ok', 'ok', 'ok'], { title: 'a fair start' }) + D.Gauge({ x: KL.gauge.x, y: KL.gauge.y, value: .35, highlight: lt > 4 });
      var over = name(KL.form, 'rank 16, alpha 32, all layers, 2e-4', null, 'mint') + pill(KL.gauge.x + 124, KL.gauge.y + 8, 'then your eval decides', 'violet', 1);
      over += rail('Next: Dataset engineering for fine-tuning', 'violet', inA(lt, L[1] + .3));
      return { links: fg.svg, ents: ents, packets: loop(fg.pts, lt, .6, 99, 1.4, 'req'), over: over };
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
