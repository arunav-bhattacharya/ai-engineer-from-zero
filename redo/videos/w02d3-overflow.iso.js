/* House 3D frames for "What happens when the window overflows" (w02d3-overflow).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The window is a Budget tray of 16 cells; one cell stands for about 256 tokens (4,096 in all, illustrative).
   Turn sizes come from the lesson's history_growth.py: turn n sends 560 + 310 (n - 1) tokens. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', resend: 'A chat resends it all', square: 'It adds up', loud: 'Loud and quiet', bag: 'A suitcase at the gate',
    'default': 'How big is the window?', check: 'The cheap check', moral: 'The moral' };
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
  function rail(text, tone, a, row) { return fade(P({ x: -120, y: row ? -136 : -170, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function say(x, y, text, from, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: 'bl', max: max || 200 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };

  // layout (top-face centres): side -(U, 7)-> your app -(V, 13)-> the window -(V, 16)-> the model; the hosted model sits U 8 from the app
  var A = { side: G.person(-336, 56), docs: G.docs(-336, 56), app: G.app(-238, 105), win: G.budget(-56, 14, 16), llm: G.model(168, -98), hosted: G.model(-126, 161) };
  var COL = function (k) { return { x: 282, y: -6 + 34 * k }; };
  var WIN_AT = { x: -24, y: 90 }, BOT_AT = { x: 290, y: -165 }, CUST_AT = { x: -280, y: -26 };
  // the parts in the tray
  var sys = { n: 2, label: 'system', mat: 'blue' }, q = { n: 1, mat: 'yellow' };
  var hist = function (n, label) { return { n: n, label: label || '', mat: 'purple' }; };
  var notes = hist(21, '12 case notes'), CUT = [sys, hist(3, 'start'), { n: 7, label: 'cut', mat: 'purple', dim: true }, hist(3, 'end'), q];

  // the chain: o = {side: 'person'|'docs', parts, req, back, glow, winName, llmName, hiWin}
  function base(lt, o) {
    var l0 = o.side ? D.Connect(o.side === 'person' ? A.side : A.docs, A.app, { heads: 'end', variant: o.in ? 'solid' : 'dashed' }) : null;
    var l1 = D.Connect(A.app, A.win, { heads: 'end', variant: o.req ? 'solid' : 'dashed' });
    var l2 = D.Connect(A.win, A.llm, { heads: 'end', variant: o.send ? 'solid' : 'dashed' });
    var ents = (o.side === 'person' ? D.Person({ x: A.side.x, y: A.side.y, role: 'customer', face: 'right' }) : '') +
      (o.side === 'docs' ? D.Docs({ x: A.docs.x, y: A.docs.y, count: 12 }) : '') +
      D.App({ x: A.app.x, y: A.app.y }) +
      D.Budget({ x: A.win.x, y: A.win.y, cap: 16, parts: o.parts || [], highlight: o.hiWin }) +
      D.Model({ x: A.llm.x, y: A.llm.y, glow: o.glow, highlight: o.glow });
    var over = name(A.app, 'Your app', 'server') + P({ x: A.llm.x + 60, y: G.under(A.llm), text: o.llmName || 'Local model (Ollama)', icon: 'zap', tone: 'plain' }) +
      P({ x: WIN_AT.x, y: WIN_AT.y, text: o.winName || 'Context window: 4,096 tokens', tone: o.hiWin ? 'mint' : 'plain' });
    if (o.side === 'person') over += name(A.side, 'Customer');
    if (o.side === 'docs') over += name(A.docs, '12 case notes');
    return { l0: l0, l1: l1, l2: l2, links: (l0 ? l0.svg : '') + l1.svg + l2.svg, ents: ents, over: over };
  }

  // a staircase of 20 columns along V: the input tokens that each turn sends
  var SENT = []; for (var n = 1; n <= 20; n++) SENT.push(560 + 310 * (n - 1));
  var HS = 112 / 6450, LIMIT = 4096 * HS;
  function stairs(lt, t0, step) {
    var s = '';
    for (var k = 20; k >= 1; k--) {
      var a = inA(lt, t0 + (k - 1) * step); if (a <= 0) continue;
      var d = (k - 10.5) * 11, bx = A.win.x + d, by = A.win.y - d / 2 + 8, h = SENT[k - 1] * HS * ease(a);
      var over = SENT[k - 1] > 4096;
      s += D.prism(bx, by - h, 5, 4, h, over ? { top: '#f8d5cf', side: '#e9a59b' } : 'purple', { sw: 1.1 });
    }
    return s;
  }
  function limitLine(a) {
    var d0 = -10.5 * 11, d1 = 10.5 * 11, y0 = A.win.y + 8 - LIMIT;
    return fade('<path d="M' + (A.win.x + d0) + ' ' + (y0 - d0 / 2) + ' L' + (A.win.x + d1) + ' ' + (y0 - d1 / 2) + '" stroke="#c0392b" stroke-width="2" stroke-dasharray="6 4" fill="none"/>', a);
  }

  var S = {
    ask: function (lt, L) {
      var b = base(lt, { side: 'docs', in: lt >= L[0], req: lt >= L[0], send: lt >= L[0], parts: lt >= L[0] + 1.6 ? CUT : [], glow: lt >= L[0] + 2.6 && lt < L[2] });
      var over = b.over + say(BOT_AT.x, BOT_AT.y, 'Summary: the customer disputes a charge and asks for a review.', 'bot', inA(lt, L[1]), 180);
      over += pill(COL(0).x, COL(0).y, 'note 3: the refund', 'danger', inA(lt, L[1] + .8));
      over += pill(COL(1).x, COL(1).y, 'logs: no error', 'plain', inA(lt, L[2]));
      over += rail('Where did note 3 go?', 'ink', inA(lt, L[3]));
      var pk = ride(b.l0.pts, lt, L[0] + .2, 1.0, 'write') + ride(b.l1.pts, lt, L[0] + 1.1, 1.0, 'req') + ride(b.l2.pts, lt, L[0] + 2.0, 1.1, 'req') +
        ride(b.l2.pts, lt, L[1] - .3, 1.1, 'back', true);
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    resend: function (lt, L) {
      var parts = lt >= L[3] ? [sys, hist(14, '12 turns'), q] : lt >= L[2] ? [sys, hist(10, '9 turns'), q] : lt >= L[1] ? [sys, q] : [];
      var b = base(lt, { side: 'person', in: lt >= L[1], req: lt >= L[1], send: lt >= L[1], parts: parts, hiWin: lt >= L[3] });
      var over = b.over + rail('The model is stateless: the app resends it all', 'ink', inA(lt, L[0]));
      over += say(CUST_AT.x, CUST_AT.y, lt >= L[3] ? 'Can you check that again?' : lt >= L[2] ? 'And the fee from last week?' : 'Why was I charged twice?', 'person', inA(lt, L[1]), 170);
      over += pill(COL(0).x, COL(0).y, 'turn 1: 560 tokens', 'sand', inA(lt, L[1] + .4));
      over += pill(COL(1).x, COL(1).y, 'turn 10: 3,350 tokens', 'sand', inA(lt, L[2] + .4));
      over += pill(COL(2).x, COL(2).y, 'turn 13: 4,280 tokens', 'danger', inA(lt, L[3] + .4));
      var pk = '';
      [L[1], L[2], L[3]].forEach(function (t) { pk += ride(b.l0.pts, lt, t + .1, .9, 'msg') + ride(b.l1.pts, lt, t + 1.0, 1.0, 'req') + ride(b.l2.pts, lt, t + 1.9, 1.0, 'req'); });
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    square: function (lt, L) {
      var ents = stairs(lt, L[0] + .2, (L[2] - L[0]) / 22) + limitLine(inA(lt, L[4]));
      var over = rail('Input tokens per turn', 'ink', inA(lt, L[0]));
      var d1 = -9.5 * 11, d20 = 9.5 * 11;
      over += pill(A.win.x + d1, A.win.y - d1 / 2 + 34, 'turn 1', 'plain', inA(lt, L[0] + .3)) + pill(A.win.x + d20 + 44, A.win.y - d20 / 2 - 104, 'turn 20', 'plain', inA(lt, L[2]));
      over += pill(COL(0).x, COL(0).y, 'cost and wait time grow too', 'sand', inA(lt, L[0] + 1));
      over += pill(COL(1).x, COL(1).y, 'total: about turns squared', 'violet', inA(lt, L[1]));
      over += pill(COL(2).x, COL(2).y, '20 turns: 70,100 input tokens', 'danger', inA(lt, L[2]));
      over += pill(COL(3).x, COL(3).y, 'one message per turn: 11,200', 'plain', inA(lt, L[3]));
      over += pill(COL(4).x, COL(4).y, '4,096 window: passed at turn 13', 'danger', inA(lt, L[4]));
      over += rail('Something must go', 'violet', inA(lt, L[4] + .6), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    loud: function (lt, L) {
      var cut = lt >= L[3];
      var b = base(lt, { req: lt >= L[2], send: lt >= L[2], parts: cut ? CUT : lt >= L[2] ? [sys, notes, q] : [], hiWin: lt >= L[2] && !cut });
      var lh = D.Connect(A.app, A.hosted, { heads: 'end', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = b.ents + D.Model({ x: A.hosted.x, y: A.hosted.y, highlight: lt >= L[1] && lt < L[2] });
      var over = b.over + name(A.hosted, 'Claude API (hosted)', 'zap');
      over += rail('The server tells me when it is too big?', 'ink', inA(lt, L[0]));
      over += pill(56, 186, '400 error: prompt is too long', 'danger', inA(lt, L[1] + 1.4));
      over += pill(COL(0).x, COL(0).y, 'Ollama on llamacpp: cuts to fit', 'danger', inA(lt, L[2] + 1));
      over += pill(COL(1).x, COL(1).y, 'no error at all', 'danger', inA(lt, L[2] + 1.8));
      over += pill(COL(2).x, COL(2).y, 'keeps the start and the end', 'violet', inA(lt, L[3]));
      over += rail('So much for the server telling us', 'violet', inA(lt, L[4]), 1);
      var pk = ride(lh.pts, lt, L[1] + .1, 1.0, 'req') + ride(lh.pts, lt, L[1] + 1.1, 1.0, 'poison', true) +
        ride(b.l1.pts, lt, L[2] + .1, 1.0, 'req') + ride(b.l2.pts, lt, L[3] + .2, 1.1, 'req');
      return { links: lh.svg + b.links, ents: ents, packets: pk, over: over };
    },
    bag: function (lt, L) {
      var b = base(lt, { side: 'docs', parts: lt >= L[1] ? CUT : [sys, notes, q], hiWin: lt >= L[3] && lt < L[4], glow: lt >= L[4] });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, 'the suitcase: the window', 'mint', inA(lt, L[3] + .3));
      over += pill(COL(1).x, COL(1).y, 'the size limit: the context length', 'mint', inA(lt, L[3] + 1.6));
      over += pill(COL(2).x, COL(2).y, 'the gate agent: Ollama', 'violet', inA(lt, L[4]));
      over += pill(COL(3).x, COL(3).y, 'the hotel: the summary', 'sand', inA(lt, L[4] + 1.2));
      over += pill(COL(1).x, COL(1).y - 102, 'you find out later', 'danger', inA(lt, L[2]) * (lt < L[3] ? 1 : 0));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },
    'default': function (lt, L) {
      var full = lt >= L[4];
      var b = base(lt, { side: 'docs', in: lt >= L[3], req: full, send: full, parts: full ? [sys, notes, q] : lt >= L[3] ? [sys, q] : [], hiWin: lt >= L[2] && lt < L[3] });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, 'under 24 GiB: about 4,000', 'plain', inA(lt, L[1]));
      over += pill(COL(1).x, COL(1).y, '24 to 48 GiB: about 32,000', 'plain', inA(lt, L[1] + 1.4));
      over += pill(COL(2).x, COL(2).y, '48 GiB or more: about 256,000', 'plain', inA(lt, L[1] + 2.8));
      over += pill(COL(3).x, COL(3).y, '32 GB test Mac: 32,768', 'mint', inA(lt, L[2]));
      over += rail('Window 4,096. 12 notes x 450 = 5,400 tokens. Do they fit?', 'ink', inA(lt, L[3]));
      over += pill(COL(4).x, COL(4).y, 'no: text gets cut', 'danger', inA(lt, L[4]));
      var pk = ride(b.l0.pts, lt, L[3] + .2, 1.0, 'write') + ride(b.l1.pts, lt, L[4], 1.0, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    check: function (lt, L) {
      var big = lt >= L[2];
      var parts = big ? [{ n: 1, label: '', mat: 'blue' }, hist(5.3, ''), { n: 0.6, mat: 'yellow' }] : CUT;
      var b = base(lt, { side: 'docs', req: true, send: true, parts: parts, winName: big ? 'Context window: 16,384 tokens' : null, hiWin: big && lt < L[4], glow: lt < L[1] });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, 'prompt_tokens: reported', 'violet', inA(lt, L[0] + .8));
      over += pill(COL(1).x, COL(1).y, 'far below the estimate: text was cut', 'danger', inA(lt, L[1]));
      over += pill(COL(2).x, COL(2).y, 'set OLLAMA_CONTEXT_LENGTH', 'mint', inA(lt, L[2]));
      over += pill(COL(3).x, COL(3).y, 'or num_ctx for one request', 'mint', inA(lt, L[2] + 1.4));
      over += pill(COL(4).x, COL(4).y, 'ollama ps: read CONTEXT', 'plain', inA(lt, L[3]));
      over += pill(COL(5).x, COL(5).y, 'a bigger window: more memory', 'sand', inA(lt, L[4]));
      var pk = ride(b.l2.pts, lt, L[0] + .1, 1.1, 'back', true) + ride(b.l1.pts, lt, L[0] + 1.1, 1.0, 'back', true) +
        ride(b.l1.pts, lt, L[2] + .6, 1.0, 'req') + ride(b.l2.pts, lt, L[2] + 1.6, 1.0, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var b = base(lt, { side: 'docs', parts: CUT, hiWin: lt < L[1] });
      var over = b.over + rail('Where did note 3 go? Cut, with no word', 'ink', inA(lt, L[0]));
      over += pill(COL(0).x, COL(0).y, 'loud failures: easy to spot', 'plain', inA(lt, L[1]));
      over += pill(COL(1).x, COL(1).y, 'quiet ones: check prompt_tokens', 'mint', inA(lt, L[1] + 1.4));
      over += rail('next: does a bigger window fix the answer?', 'violet', inA(lt, L[2]), 1);
      return { links: b.links, ents: b.ents, packets: '', over: over };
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
    document.getElementById('big').innerHTML = s.id === 'bag' ? '<div class="big" style="top:22px;font-size:30px">A suitcase at the gate</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
