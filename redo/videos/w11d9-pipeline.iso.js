/* House 3D frames for "The data pipeline, in a fixed order" (w11d9-pipeline).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'In what order?', steps: 'Seven steps', break: 'Compare every pair?', predict: 'Make a guess', name: 'MinHash and LSH', analogy: 'The final exam', leak: 'Contamination', rules: 'Two rules', format: 'The chat format', moral: 'The moral' };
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
  // P: raw tickets -U-> the pipeline belt -U-> clean training rows
  var PL = { raw: G.docs(-224, -56), belt: G.conveyor(-70, 21, 6, 'U'), rows: G.table(84, 98, 4, 3) };
  // T: the same chain, moved right, with the seven steps on the left
  var TL2 = { raw: G.docs(-42, -21), belt: G.conveyor(112, 56, 6, 'U'), rows: G.table(266, 133, 3, 3) };
  // B: a grid of every pair
  var BL = { grid: G.table(56, 28, 4, 4) };
  // R: 64 smallest hashes, then the match chart
  var RL = { grid: G.table(42, 42, 8, 8), chart: G.odds(56, 42, 2, 5) };
  // N: the 64 numbers -U-> buckets -V-> a full check
  var NL = { nums: G.table(-182, -7, 8, 8), trays: G.trays(-42, 63), lens: G.lens(98, -7) };
  // A: the final exam -(-U)-> the study deck (cut)
  var AL = { deck: G.docs(-168, -14), exam: G.form(-28, 56) };
  // K: train and test with one shared row
  var KL = { train: G.table(-196, -14, 4, 3), test: G.table(-56, 56, 4, 3) };
  // S: a customer -U-> the split -V-> train; the split -U-> test
  var SL = { cust: G.person(-266, -35), sign: G.signpost(-126, 35), train: G.table(14, -35, 4, 3), test: G.table(14, 105, 3, 3) };
  // F: messages with role tags -U-> the tokenizer -V-> the model
  var FL = { msgs: G.form(-182, -7), tok: G.app(-42, 63), model: G.model(98, -7) };

  function chain(Lo, lt, k, hot) {
    var Lk = { rb: D.Connect(Lo.raw, Lo.belt, { variant: 'solid' }), br: D.Connect(Lo.belt, Lo.rows, { variant: 'solid' }) };
    var items = Math.floor(lt * 1.2) % 2 ? ['purple'] : ['purple', 'purple'];
    var ents = D.Docs({ x: Lo.raw.x, y: Lo.raw.y, count: 12, highlight: hot === 0 }) + D.Conveyor({ x: Lo.belt.x, y: Lo.belt.y, cells: 6, axis: 'U', items: items, highlight: hot === 1 }) +
      D.Table({ x: Lo.rows.x, y: Lo.rows.y, rows: k, cols: 3, status: k === 4 ? ['ok', 'ok', 'ok', 'ok'] : ['ok', 'ok', 'ok'], highlight: hot === 2 });
    var pk = loop(Lk.rb.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.br.pts, lt, 1.2, 99, 1.4, 'write');
    return { links: links(Lk), ents: ents, packets: pk };
  }

  var S = {
    pickup: function (lt, L) {
      var c = chain(PL, lt, 4, lt < 2 ? 0 : (lt < 4 ? 1 : 2));
      var over = name(PL.raw, 'raw tickets') + pill(PL.belt.x + 70, PL.belt.y - 50, 'the pipeline', 'plain', 1) + name(PL.rows, 'clean training rows', null, 'mint');
      over += rail('In what order? Why does the order matter?', 'ink', inA(lt, 3.4));
      c.over = over; return c;
    },
    steps: function (lt, L) {
      var c = chain(TL2, lt, 3, 1);
      var T = [L[0] + 2.6, L[0] + 7.8, L[1] + .2, L[1] + 5.4, L[2] + .2, L[2] + 1.9, L[2] + 5.2];
      var items = [['1. inspect: labels, lengths, odd values', 'plain'], ['2. scrub personal data', 'danger'], ['3. drop exact duplicates', 'plain'], ['4. drop too short, too long, unknown tags', 'plain'],
        ['5. drop near duplicates', 'sand'], ['6. drop rows close to a frozen eval set', 'sand'], ['7. split by customer, check leaks, write chat rows', 'mint']];
      var over = '';
      items.forEach(function (it, i) { over += fade(P({ x: -236, y: -150 + 34 * i, text: it[0], tone: it[1] }), inA(lt, T[i])); });
      over += name(TL2.raw, 'raw tickets') + name(TL2.rows, 'training rows', null, 'mint');
      c.over = over; return c;
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var n = on(1) ? (lt > L[1] + 3 ? 8 : 6) : 4;
      var ents = fade(D.Table({ x: BL.grid.x, y: BL.grid.y, rows: n, cols: n, highlight: on(1) }), inA(lt, L[1]));
      var over = pill(-200, -130, 'I want to cancel my payment', 'plain', inA(lt, 1.2));
      over += pill(-200, -96, 'I want to cancel my payment thanks', 'sand', inA(lt, 2.4));
      over += pill(-200, -62, 'a near duplicate: only a little differs', 'violet', inA(lt, 4));
      over += rail('Compare every pair?', 'ink', inA(lt, L[1] + .2));
      over += col([['1,000 texts: about 500,000 pairs', 'plain'], ['1 million texts: about 500 billion pairs', 'danger']], 220, 120, lt, L[1] + 3, 2.4);
      return { links: '', ents: ents, packets: '', over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var runs = [['I want to', 'mint'], ['want to cancel', 'mint'], ['to cancel my', 'mint'], ['cancel my payment', 'mint'], ['my payment thanks', 'sand']];
      var over = col(runs.slice(0, 4), -280, -130, lt, 2.4, .7) + fade(P({ x: -280, y: -130 + 34 * 4, text: runs[4][0], tone: 'sand' }), inA(lt, 6));
      over += rail('Runs of three words', 'ink', span(lt, .3, L[1]));
      var ents = '';
      if (on(1) && !on(2)) {
        ents = fade(D.Table({ x: RL.grid.x, y: RL.grid.y, rows: 8, cols: 8, highlight: true }), inA(lt, L[1] + 3));
        over += pill(-260, 80, '4 of 5 runs shared: 80% overlap', 'mint', inA(lt, L[1] + .2));
        over += pill(220, -110, '64 ways: keep the smallest hash of each', 'plain', inA(lt, L[1] + 3.2));
      }
      if (on(2)) {
        ents = D.Odds({ x: RL.chart.x, y: RL.chart.y, gap: 5, max: 100, bars: [{ label: 'match', p: lt > L[2] + 5.85 ? .8 : .02, t: lt > L[2] + 5.85 ? '51' : '?' }, { label: 'differ', p: lt > L[2] + 5.85 ? .2 : .02, t: lt > L[2] + 5.85 ? '13' : '?' }], pick: lt > L[2] + 5.85 ? 0 : null, highlight: true });
        over += pill(-260, 80, '4 of 5 runs shared: 80% overlap', 'mint', 1);
        over += rail('Pause and guess: how many of 64 match?', 'violet', span(lt, L[2] + .2, L[2] + 5.85), 1);
        over += pill(220, 150, 'about 51 of 64: 80%', 'mint', inA(lt, L[2] + 6.25));
      }
      return { links: '', ents: ents, packets: '', over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { nt: on(1) ? D.Connect(NL.nums, NL.trays, { variant: 'solid' }) : null, tl: lt > L[1] + 3.4 ? D.Connect(NL.trays, NL.lens, { variant: 'solid' }) : null };
      var ents = D.Table({ x: NL.nums.x, y: NL.nums.y, rows: 8, cols: 8, highlight: lt < L[1] }) +
        fade(D.Trays({ x: NL.trays.x, y: NL.trays.y, bins: [{ n: 1 }, { n: 2, hit: true }, { n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }], highlight: on(1) }), inA(lt, L[1])) +
        fade(D.Lens({ x: NL.lens.x, y: NL.lens.y, highlight: true }), inA(lt, L[1] + 3.4));
      var over = rail('MinHash: the share of matches estimates the overlap', 'ink', inA(lt, .3));
      over += pill(NL.nums.x, NL.nums.y - 78, '64 numbers per text', 'plain', 1);
      over += fade(name(NL.trays, 'LSH: likely pairs share a bucket', null, 'sand'), inA(lt, L[1] + .3));
      over += pill(NL.lens.x + 124, NL.lens.y + 6, 'a full check: likely pairs only', 'mint', inA(lt, L[1] + 3.6));
      over += pill(200, 160, 'same meaning, new words: compare embeddings', 'violet', inA(lt, L[1] + 7));
      var pk = (Lk.nt ? loop(Lk.nt.pts, lt, L[1] + .4, 99, 1.4, 'req') : '') + (Lk.tl ? loop(Lk.tl.pts, lt, L[1] + 3.8, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ed: D.Connect(AL.exam, AL.deck, { variant: 'cut' }) };
      var ents = D.Docs({ x: AL.deck.x, y: AL.deck.y, count: 10, highlight: lt < 3 }) + D.Form({ x: AL.exam.x, y: AL.exam.y, title: 'exam', rows: [{ label: 'q1' }, { label: 'q2' }, { label: 'q3' }], highlight: lt > 3 });
      var over = pill(AL.deck.x, AL.deck.y - 58, 'the study deck', 'plain', 1) + name(AL.exam, 'the final exam', 'lock', 'sand');
      over += pill(-210, 70, 'never copy exam questions into the deck', 'danger', inA(lt, 2.6));
      over += col([['the final exam = your frozen eval set', 'mint'], ['an exam question in the deck = contamination', 'mint']], 200, -110, lt, L[1] + .3, 2.4);
      return { links: links(Lk), ents: ents, packets: '', over: over };
    },
    leak: function (lt, L) {
      var Lk = { tt: D.Connect(KL.test, KL.train, { variant: 'dashed' }) };
      var ents = D.Table({ x: KL.train.x, y: KL.train.y, rows: 4, cols: 3, status: ['', 'bad', '', ''], highlight: lt > 2 }) + D.Table({ x: KL.test.x, y: KL.test.y, rows: 4, cols: 3, status: ['', '', 'bad', ''], highlight: lt > 2 });
      var over = pill(KL.train.x, KL.train.y - 60, 'train', 'plain', 1) + name(KL.test, 'test', null, 'sand');
      over += rail('Lee and colleagues', 'ink', inA(lt, .3));
      over += pill(200, -100, 'over 4% of validation sets overlap with train', 'danger', inA(lt, 3.4));
      var pk = loop(Lk.tt.pts, lt, 1.6, 99, 1.4, 'poison');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    rules: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cs: D.Connect(SL.cust, SL.sign, { variant: 'solid' }), st: D.Connect(SL.sign, SL.train, { variant: 'solid' }), se: D.Connect(SL.sign, SL.test, { variant: 'dashed' }) };
      var ents = D.Person({ x: SL.cust.x, y: SL.cust.y, role: 'customer', face: 'right' }) +
        D.Signpost({ x: SL.sign.x, y: SL.sign.y, arms: [{ dir: 'V', label: 'train', on: true }, { dir: 'U', label: 'test' }], highlight: on(1) && lt < L[1] + 6 }) +
        D.Table({ x: SL.train.x, y: SL.train.y, rows: 4, cols: 3 }) + D.Table({ x: SL.test.x, y: SL.test.y, rows: 3, cols: 3 });
      var over = name(SL.cust, 'one customer', 'user') + pill(SL.train.x + 20, SL.train.y - 58, 'train', 'plain', 1) + name(SL.test, 'test');
      over += pill(-200, -140, '1. dedupe before you split', 'mint', inA(lt, 1.2));
      over += pill(-200, -106, 'split by customer or by time', 'mint', inA(lt, 3.4));
      over += pill(-196, 108, 'customer ID: a number from 0 to 99', 'sand', inA(lt, L[1] + .3));
      over += pill(220, 40, 'the same customer: always the same side', 'plain', inA(lt, L[1] + 3.6));
      over += pill(220, 150, '2. check every row against every frozen eval set', 'mint', inA(lt, L[1] + 7.6));
      var pk = loop(Lk.cs.pts, lt, .6, 99, 1.4, 'req') + loop(Lk.st.pts, lt, 1.4, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    format: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { mt: D.Connect(FL.msgs, FL.tok, { variant: 'solid' }), tm: D.Connect(FL.tok, FL.model, { variant: 'solid' }) };
      var ents = D.Form({ x: FL.msgs.x, y: FL.msgs.y, title: 'chat row', rows: [{ label: 'system', mark: 'ok' }, { label: 'user', mark: 'ok' }, { label: 'assistant', mark: 'ok' }], highlight: on(1) && lt < L[1] + 4 }) +
        D.App({ x: FL.tok.x, y: FL.tok.y, highlight: lt < L[1] }) + D.Model({ x: FL.model.x, y: FL.model.y });
      var over = pill(FL.msgs.x, FL.msgs.y - 70, 'messages with role tags', 'plain', 1) + name(FL.tok, 'the tokenizer applies the template') + pill(FL.model.x + 126, FL.model.y + 8, 'its own chat template', 'plain', 1);
      over += pill(220, -120, 'special tokens mark each turn', 'plain', inA(lt, 2.6));
      over += pill(220, -86, 'the wrong tokens: much worse results', 'danger', inA(lt, 5));
      over += pill(-200, 170, 'the same system line: training and real use', 'mint', inA(lt, L[1] + 4.6));
      var pk = loop(Lk.mt.pts, lt, .6, 99, 1.4, 'req') + loop(Lk.tm.pts, lt, 1.4, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = chain(TL2, lt, 3, 2);
      var over = col([['scrub first', 'mint'], ['dedupe before you split', 'mint'], ['split by customer', 'mint'], ['drop rows close to a frozen eval set', 'mint']], -236, -130, lt, .4, 1.5);
      over += name(TL2.raw, 'raw tickets') + name(TL2.rows, 'training rows', null, 'mint');
      over += rail('Next: Build: small fine-tune', 'violet', inA(lt, L[1] + .3), 1);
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
