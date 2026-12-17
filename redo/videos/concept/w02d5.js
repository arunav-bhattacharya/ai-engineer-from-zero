/* The concept video of w02d5 (Attention, intuition only): one beat of the story as an isometric scene.
   The floor of the lesson stage (redo/site/scenes/w02d5.js): the tokens of "The card was declined because it had expired"
   stand in a row of bricks along V; weight bars on the bricks show how much 'it' attends to each earlier token
   (toy_attention.py: card 47.6%, it 20.0%, declined 15.0%, because 8.8%, was 8.6%); a Budget tray U 8 cells from 'it'
   holds the blend of values; a PairGrid (the causal mask, and the square cost) and a KV cache cylinder on the right.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py: show, mark, parts, win, llm, notes, bubble,
   move). Here win holds the state of the row: it (the 'it' brick in orange), itq (the "it = ?" tag), hi (lit bricks),
   dim (later tokens faint), bars ('score', 'weight', 'one' or 'thin'), q (1: the query tag, 2: also key and value),
   tray, grid {n, c, row}, kv (the height of the cache). Marks: toks (the row), tray, grid, kv. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var TOK = [{ w: 'card', x: -308, y: 84 }, { w: 'was', x: -252, y: 56 }, { w: 'declined', x: -196, y: 28 }, { w: 'because', x: -140, y: 0 },
    { w: 'it', x: -84, y: -28 }, { w: 'had', x: -28, y: -56 }, { w: 'expired', x: 28, y: -84 }];
  var IT = 4, LATER = 5;
  var SCORE = ['1.73', '', '', '', ''], WT = [47.6, 8.6, 15.0, 8.8, 20.0], ONE = [44, 1, 2, 1, 2], THIN = [7, 7, 7, 7, 7, 7, 7];
  var TRAY = { x: 28, y: 28 }, TRAY_U = { x: 28, y: 28, a: 30, t: 8 }, GRID = { x: 112, y: -28 }, KV = { x: 252, y: 56 };
  var SLOT = { r1: [316, -150], r2: [316, -116], r3: [316, -82], r4: [316, -48] };
  var SAY_AT = { cust: [-250, -150], bot: [-250, -150] };
  var BLEND = [{ n: 4.76, label: 'card', mat: 'purple' }, { n: 0.86, label: '', mat: 'yellow' }, { n: 1.5, label: '', mat: 'blue' },
    { n: 0.88, label: '', mat: 'green' }, { n: 2.0, label: 'it', mat: 'orange' }];
  var Wt = []; for (var i = 0; i < 7; i++) { Wt.push([]); for (var j = 0; j < 7; j++) Wt[i].push(i === IT && j <= IT ? WT[j] / 47.6 : .45); }
  window.CONCEPT_VIEWBOX = [-392, -199, 830, 345];
  window.CONCEPT_SCENE = function (st, prev) {
    var on = {}, hi = {}, w = st.win || {}, hiTok = {}, pk = '', anims = [], links = '', over = '', ents = '';
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (w.hi || []).forEach(function (k) { hiTok[k] = true; });
    var pill = function (x, y, text, tone) { return P({ x: x, y: y, text: text, tone: tone }); };
    if (on.toks) {
      var H = w.bars === 'weight' ? WT : w.bars === 'one' ? ONE : w.bars === 'thin' ? THIN : null;
      for (var k = TOK.length - 1; k >= 0; k--) {
        var t = TOK[k], isIt = k === IT && w.it;
        ents += D.Brick({ x: t.x, y: t.y, n: 2, label: t.w, mat: isIt ? 'orange' : 'purple', highlight: hiTok[k] || (isIt && hi.toks), dim: w.dim && k >= LATER });
        if (H && H[k] != null && (w.bars === 'thin' || k <= IT)) {
          var h = H[k] * 2;
          ents += D.prism(t.x, t.y - 2 - h, 6, 6, h, k === 0 && w.bars !== 'thin' ? { top: '#b79ce6', side: '#9c7fd6' } : 'purple', { sw: 1.1 });
        }
      }
      for (var m = 0; m <= IT; m++) {
        var tk = TOK[m];
        if (w.bars === 'weight') over += pill(tk.x, tk.y - 22 - WT[m] * 2, WT[m].toFixed(1) + '%', m === 0 && hiTok[0] ? 'mint' : 'plain');
        if (w.bars === 'score' && SCORE[m]) over += pill(tk.x - 18, tk.y - 30, 'score ' + SCORE[m], 'mint');
      }
      if (w.itq) over += pill(TOK[IT].x, TOK[IT].y - 46, 'it = ?', 'danger');
      if (w.q >= 1) over += pill(TOK[IT].x + 6, TOK[IT].y - 62, 'query: a thing I can refer to', 'sand');
      if (w.q >= 2) over += pill(TOK[0].x, TOK[0].y - 50, 'key: I am a thing', 'violet') + pill(TOK[0].x + 6, TOK[0].y - 84, 'value: what it passes on', 'mint');
    }
    if (on.tray && w.tray) {
      var ln = D.Connect(TRAY_U, G.brick(TOK[IT].x, TOK[IT].y, 2), { id: 'mx', variant: 'solid' });
      links += ln.svg;
      ents = D.Budget({ x: TRAY.x, y: TRAY.y, cap: 10, parts: BLEND, highlight: hi.tray }) + ents;
      over += P({ x: TRAY.x + 52, y: TRAY.y + 46, text: 'the blend: update for it', tone: hi.tray ? 'mint' : 'plain' });
    }
    if (on.grid && w.grid) {
      var g = w.grid, gx = on.toks ? GRID.x : 40, gy = on.toks ? GRID.y : 0;
      ents += D.PairGrid({ x: gx, y: gy, n: g.n, c: g.c, mask: true, row: g.row, w: g.row != null ? Wt : undefined, highlight: hi.grid });
      var pairs = g.n * (g.n + 1) / 2;
      over += P({ x: gx + 20, y: gy + (g.c === 16 ? 62 : g.n === 8 ? 62 : 58), text: on.toks ? 'pairs: rows look, columns are looked at' : g.n + ' tokens: ' + pairs + ' pairs', tone: hi.grid ? 'mint' : 'plain' });
    }
    if (on.kv && w.kv) {
      ents += D.Cylinder({ x: KV.x, y: KV.y, rx: 28, h: w.kv, mat: 'store', icon: false, highlight: hi.kv });
      over += P({ x: KV.x, y: KV.y + 66, text: 'KV cache', tone: hi.kv ? 'mint' : 'plain' });
    }
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tone = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tone }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, who = bb[0], at2 = SAY_AT[who];
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: who === 'bot' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 230, enter: st.bubbleNew });
    }
    st.move.forEach(function (mv, i) {
      if (mv[0] !== 'mx' || !(on.tray && w.tray)) return; var id = 'pk' + i;
      pk += K({ id: id, kind: mv[1] }); anims.push([mv[0], id, { duration: 1300, delay: mv[2] || 0, back: mv[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric row of token bricks for "The card was declined because it had expired". Weight bars show how much "it" attends to each earlier token; a grid of token pairs shows the causal mask and the square growth of the work.' };
  };
})();
