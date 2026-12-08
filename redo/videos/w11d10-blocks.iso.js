/* House 3D frames for "KV blocks: where the memory went" (w11d10-blocks).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   GPU memory for the cache is a floor of bricks: one brick is one KV block, one colour is one request, and a pale brick
   is a slot that a request holds but does not use (rows 3 cells apart along U, blocks 5 cells apart along V).
   Numbers: Llama 3.1 70B, 42.5 GB for a Q4_K_M file, 320 KiB of KV cache per token in bf16, 5 GB for the runtime, so
   32.5 GB hold 99,182 tokens: 12 requests at 8,192 reserved, 65 at 94 blocks of 16 (the worked example of the lesson).
   20.4% to 38.2% is the measured use of KV memory in older servers (Kwon et al., the vLLM paper). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'Reserve the maximum?', analogy: 'A coat check', predict: 'Make a guess', name: 'Name it', guard: 'Three limits', moral: 'The moral' };
  var MAT = { A: 'green', B: 'orange', C: 'blue', D: 'purple', L: 'yellow' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape, gap) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 170 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  // the memory floor: block k sits in row k / cols, column k % cols
  function at(x0, y0, cols, k) { var r = Math.floor(k / cols), c = k % cols; return { x: x0 + 42 * r + 70 * c, y: y0 + 21 * r - 35 * c }; }
  function floor(x0, y0, cols, owner, o) {  // o: pale [k], hi [k], labels {k: text}, show (a fade per block, from 0 to 1)
    o = o || {}; var out = '', order = [];
    for (var k = 0; k < owner.length; k++) order.push(k);
    order.sort(function (a, b) { return (Math.floor(a / cols) - a % cols) - (Math.floor(b / cols) - b % cols); });
    order.forEach(function (k) {
      var w = owner[k]; if (!w) return;
      var p = at(x0, y0, cols, k), a = o.show ? o.show(k) : 1; if (a <= 0) return;
      var g = D.Brick({ x: p.x, y: p.y, n: 2, mat: MAT[w], label: o.labels && o.labels[k] != null ? o.labels[k] : '', highlight: o.hi && o.hi.indexOf(k) >= 0 });
      out += fade(o.pale && o.pale.indexOf(k) >= 0 ? '<g opacity=".32">' + g + '</g>' : g, a);
    });
    return out;
  }
  function mem(w, kv) { var m = [{ f: w, mat: 'purple' }]; if (kv) m.push({ f: 5 / 80, mat: 'slab' }, { f: kv, mat: 'yellow' }); return m; }
  var PAGED = 'ACBDBACDCBADDBCA'.split('');  // a full floor with blocks: four requests, mixed anywhere

  // layouts (top-face centres on grid nodes)
  // A: GPU memory -V-> the model -U-> the batch of users; one more user waits (ask and moral)
  var AL = { gpu: G.gpu(-280, 28), model: G.model(-168, -28), batch: G.table(-56, 28, 4, 3), wait: G.person(84, -14) };
  // F: GPU memory -V-> the model -U-> the cache of one request (a brick that grows)
  var FL = { gpu: G.gpu(-252, 28), model: G.model(-140, -28), kv: { x: -28, y: 28, a: 60, t: 15, hu: 11, hv: 82 } };
  // B: the reserved floor; one more user waits
  var BF = { x0: -280, y0: 35, cols: 4 }, BW = G.person(168, 56);
  // N: a guest -U-> the rack; the ticket -V-> the rack; a second rack along V; a guest waits at the door
  var NL = { guest: G.person(-280, -28), rack: G.trays(-168, 28), rack2: G.trays(-56, -28), ticket: G.form(-280, 84), door: G.person(-336, 140) };
  // P: a small floor of blocks, and a bar chart (reserve vs blocks)
  var PF = { x0: -294, y0: 35, cols: 4 }, PC = G.odds(154, 28, 2, 4);
  // M: the block table of request A, and the floor
  var MF = { x0: -252, y0: 35, cols: 4 }, TAB = G.form(-336, -70);
  // R: one long request on a small floor
  var RF = { x0: -280, y0: 21, cols: 4 };

  function bot(lt, o) {  // the GPU, the model and the batch (scenes ask and moral)
    o = o || {};
    var Lk = { gm: D.Connect(AL.gpu, AL.model, { variant: 'solid' }), mb: o.batch ? D.Connect(AL.model, AL.batch, { variant: 'solid' }) : null };
    var ents = D.Gpu({ x: AL.gpu.x, y: AL.gpu.y, memory: o.mem || mem(.53), highlight: o.hiG }) + D.Model({ x: AL.model.x, y: AL.model.y }) +
      (o.batch ? fade(D.Table({ x: AL.batch.x, y: AL.batch.y, rows: 4, cols: 3, header: false, hl: [0, 1, 2, 3], highlight: o.hiB }), o.batch) : '');
    var over = name(AL.gpu, 'one GPU: 80 GB') + P({ x: AL.model.x, y: AL.model.y - 44, text: 'a 70B model', tone: 'plain' });
    return { L: Lk, links: links(Lk), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = bot(lt, { batch: inA(lt, L[2]), hiG: on(1) && lt < L[2], hiB: on(2) && lt < L[3] });
      var ents = c.ents + fade(D.Person({ x: AL.wait.x, y: AL.wait.y, role: 'customer', face: 'left', hold: 'phone' }), inA(lt, L[2] + 1.2));
      var over = c.over + fade(P({ x: AL.gpu.x - 20, y: AL.gpu.y - 50, text: 'weights: 42.5 GB', tone: 'violet' }), inA(lt, L[1] + .3));
      over += fade(name(AL.batch, '12 users at a time', null, 'danger'), inA(lt, L[2] + .4));
      over += fade(name(AL.wait, 'user 13 waits', null, 'plain'), inA(lt, L[2] + 1.4));
      over += rail('Where did the other 37 GB go?', 'violet', inA(lt, L[3] + .3));
      var pk = loop(c.L.gm.pts, lt, .4, 99, 1.3, 'mine', false, null, .9) + (c.L.mb ? loop(c.L.mb.pts, lt, L[2] + .4, 99, 1.2, 'back', false, null, .7) : '');
      return { links: c.links, ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { gm: D.Connect(FL.gpu, FL.model, { variant: 'solid' }), mk: D.Connect(FL.model, FL.kv, { variant: 'solid' }) };
      var n = Math.min(6, 1 + Math.floor(Math.max(0, lt - .5) / 1.4));  // the cache grows one stud per step
      var ents = D.Gpu({ x: FL.gpu.x, y: FL.gpu.y, memory: on(2) ? mem(.53, .41) : mem(.53), highlight: on(2) && lt < L[3] }) +
        D.Model({ x: FL.model.x, y: FL.model.y }) +
        D.Brick({ x: FL.kv.x, y: FL.kv.y, n: n, mat: 'yellow', label: 'KV cache', highlight: on(1) && lt < L[2] });
      var over = rail('What you know: the KV cache', 'ink', inA(lt, .3)) + name(FL.gpu, 'GPU memory');
      over += fade(P({ x: FL.kv.x + 110, y: FL.kv.y + 36, text: 'one token: 320 KiB', tone: 'sand' }), inA(lt, L[1] + .4));
      over += fade(P({ x: FL.gpu.x - 28, y: FL.gpu.y - 68, text: '32.5 GB: about 99,000 tokens', tone: 'violet' }), inA(lt, L[2] + .3));
      over += col([['99,000 ÷ 12 users: over 8,000 each', 'sand'], ['a typical request: 1,500', 'plain']], 230, -40, lt, L[3] + .3, 2.6);
      var pk = loop(Lk.gm.pts, lt, .4, 99, 1.2, 'mine', false, null, .2) + loop(Lk.mk.pts, lt, .9, 99, 1.2, 'mine', false, null, .2);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var owner = 'AAAABBBBCCCCDDDD'.split(''), pale = [];
      for (var k = 0; k < 16; k++) if (!on(2) || k % 4 !== 0) pale.push(k);
      var ents = floor(BF.x0, BF.y0, BF.cols, owner, { pale: pale, hi: on(2) && lt < L[3] ? [0, 4, 8, 12] : null, labels: on(2) ? { 0: 'used', 4: 'used', 8: 'used', 12: 'used' } : null,
        show: function (k) { return inA(lt, .3 + .12 * k); } }) +
        fade(D.Person({ x: BW.x, y: BW.y, role: 'customer', face: 'left', hold: 'phone' }), inA(lt, L[2] + 1.6));
      var over = rail('The obvious fix: reserve the maximum', 'sand', span(lt, .3, L[4]));
      over += fade(P({ x: -196, y: -98, text: 'one row: 8,192 slots per request', tone: 'plain' }), inA(lt, L[1] + .3));
      over += fade(name(BW, 'blocked: waits', null, 'danger'), inA(lt, L[2] + 1.8));
      over += col([['1,500 used: less than a fifth', 'danger'], ['measured: 20% to 38% held tokens', 'danger']], 250, -64, lt, L[2] + .4, L[3] - L[2] + .2);
      over += rail('Full of promises', 'ink', inA(lt, L[4] + .2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var smart = on(2);
      var Lk = { gr: D.Connect(NL.guest, NL.rack, { variant: 'solid' }), tr: smart ? D.Connect(NL.ticket, NL.rack, { variant: 'solid' }) : null };
      // old way: each guest takes a row of three cubbies and fills one; new way: one cubby at a time, anywhere
      var b1 = smart ? [{ n: 1 }, { n: 2 }, { n: 1, hit: true }, { n: 1 }, { n: 2 }, { n: 1 }] : [{ n: 1 }, { n: 0 }, { n: 0 }, { n: 1 }, { n: 0 }, { n: 0 }];
      var b2 = smart ? [{ n: 2 }, { n: 1 }, { n: 1 }, { n: 1 }, { n: 0 }, { n: 2 }] : [{ n: 1 }, { n: 0 }, { n: 0 }, { n: 1 }, { n: 0 }, { n: 0 }];
      var ents = D.Person({ x: NL.guest.x, y: NL.guest.y, role: 'person', face: 'right', highlight: lt < L[1] }) +
        D.Trays({ x: NL.rack.x, y: NL.rack.y, bins: b1, highlight: (lt < L[1]) || (on(2) && lt < L[3]) }) +
        D.Trays({ x: NL.rack2.x, y: NL.rack2.y, bins: b2 }) +
        fade(D.Person({ x: NL.door.x, y: NL.door.y, role: 'customer', face: 'right', hold: 'phone' }), span(lt, L[1] + .2, L[2] + .2)) +
        fade(D.Form({ x: NL.ticket.x, y: NL.ticket.y, title: 'ticket', rows: [{ label: '3' }, { label: '8' }, { label: '11' }], highlight: on(2) && lt < L[3] }), inA(lt, L[2]));
      var over = rail('A coat check at a busy party', 'ink', inA(lt, .3)) + name(NL.guest, 'a guest') + name(NL.rack, 'the rack');
      over += fade(P({ x: NL.rack2.x + 20, y: NL.rack2.y - 52, text: smart ? 'one cubby at a time, anywhere' : 'a whole row per guest', tone: smart ? 'mint' : 'sand' }), inA(lt, .8));
      over += chat(-290, 88, 'Is the rack full?', 'person', span(lt, L[1] + .5, L[2] + .2));
      over += fade(name(NL.ticket, 'the ticket'), inA(lt, L[2] + .3));
      over += col([['coat = a token', 'plain'], ['cubby = a block of 16', 'violet'], ['rack = GPU memory', 'violet']], 250, -64, lt, L[3] + .2, 1.6);
      over += col([['guest = a request', 'plain'], ['ticket = the block table', 'violet']], 250, 38, lt, L[4] + .2, 1.6);
      over += rail('Where it breaks: two requests can share a block', 'danger', inA(lt, L[5] + .3), 1);
      var pk = loop(Lk.gr.pts, lt, .5, 99, 1.3, 'req', false, null, .9) + (Lk.tr ? loop(Lk.tr.pts, lt, L[2] + .6, 99, 1.3, 'mine', false, null, .9) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var owner = PAGED.slice(0, 12);
      var ents = floor(PF.x0, PF.y0, PF.cols, owner, { show: function (k) { return inA(lt, .3 + .15 * k); } }) +
        (on(2) ? D.Odds({ x: PC.x, y: PC.y, gap: 4, max: 100, bars: [{ label: 'reserve', p: 12 / 70, t: '12' }, { label: 'blocks', p: 65 / 70, t: '65' }], pct: true, pick: 1, highlight: lt < L[3] }) : '');
      var over = P({ x: -210, y: 130, text: '1,500 tokens: 94 blocks of 16', tone: 'plain' });
      over += rail('Pause and guess: how many requests fit?', 'violet', span(lt, L[1] + .2, L[2] + 1));
      over += fade(P({ x: PC.x + 8, y: PC.y + 62, text: '99,000 ÷ 1,504 = 65 requests', tone: 'mint' }), inA(lt, L[2] + .4));
      over += rail('More than 5 times as many, on the same GPU', 'ink', inA(lt, L[3] + .3), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var owner = new Array(16).fill(''); owner[5] = 'A'; owner[2] = 'A'; owner[11] = 'A';
      'B0 B1 C3 B4 C6 D7 D8 C9 B10 D12 C13 B15'.split(' ').forEach(function (s) { owner[+s.slice(1)] = s[0]; });
      var ents = floor(MF.x0, MF.y0, MF.cols, owner, { labels: { 5: '0', 2: '1', 11: '2' }, hi: on(1) && lt < L[2] ? [5, 2, 11] : null }) +
        fade(D.Form({ x: TAB.x, y: TAB.y, title: 'A', rows: [{ label: '5' }, { label: '2' }, { label: '11' }], highlight: on(1) && lt < L[2] }), inA(lt, L[1]));
      var over = rail('The name: PagedAttention', 'ink', inA(lt, .3));
      over += col([['like the memory pages of your laptop', 'plain']], 250, -64, lt, .8);
      over += fade(name(TAB, 'block table of A'), inA(lt, L[1] + .3));
      over += col([['logical 0, 1, 2 → physical 5, 2, 11', 'violet']], 250, -30, lt, L[1] + .4);
      over += col([['waste: under one block per request', 'mint']], 250, 4, lt, L[2] + .3);
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var owner = 'LLLLABCDBC D'.split('').map(function (c) { return c === ' ' ? '' : c; });
      var ents = floor(RF.x0, RF.y0, RF.cols, owner, { hi: on(1) && lt < L[2] ? [0, 1, 2, 3] : null });
      var over = rail('Do blocks solve memory for good?', 'sand', inA(lt, .3));
      over += fade(P({ x: -196, y: -122, text: 'one request, 32,768 tokens: a third', tone: 'danger' }), inA(lt, L[1] + .4));
      over += col([['1. a long request holds all its blocks', 'danger']], 250, -64, lt, L[1] + .3);
      over += col([['2. attention still reads every key', 'sand']], 250, -30, lt, L[2] + .3);
      over += col([['3. size for weights + the longest cache', 'mint']], 250, 4, lt, L[3] + .3);
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = bot(lt, { batch: 1, mem: mem(.53, .41), hiG: on(1) && lt < L[2] });
      var over = c.over + fade(name(AL.batch, '65 users at a time', null, 'mint'), inA(lt, L[2] + .3));
      over += fade(P({ x: AL.gpu.x - 20, y: AL.gpu.y - 50, text: 'promises for tokens that never came', tone: 'sand' }), span(lt, L[1] + .3, L[2] + .3));
      over += rail('Give memory to the tokens you have, one block at a time', 'violet', inA(lt, L[2] + .3));
      over += rail('Before you blame the weights, count the empty slots', 'ink', inA(lt, L[3] + .3), 1);
      var pk = loop(c.L.gm.pts, lt, .4, 99, 1.2, 'mine', false, null, .9) + loop(c.L.mb.pts, lt, 1.2, 99, 1.2, 'back', false, null, .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
