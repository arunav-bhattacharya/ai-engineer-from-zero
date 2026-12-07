/* House 3D frames for "From "JSON please" to constrained decoding" (w03d4-shape).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', hope: 'JSON please', scale: 'One in fifty', schema: 'Send a schema', form: 'A paper form', mask: 'Constrained decoding', limits: 'What it costs', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, dx, dy) { return P({ x: o.x + (dx || 0), y: G.under(o) + (dy || 0), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, y) { return fade(P({ x: 0, y: y == null ? -178 : y, text: text, tone: tone }), a); }  // statements at the top
  function say(x, y, text, tone, tail, a, max, vd) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail, max: max || 210, verdict: vd }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function during(lt, L, i, j) { return lt >= L[i] && (j == null || lt < L[j]); }
  var GOOD = '{"amount": 120.5, "due_date": "2026-11-20"}';
  var EMAIL = 'Please pay 120.50 on 20 November.';

  // layouts (top-face centres on grid nodes)
  var A = { sam: G.person(-280, -14), app: G.app(-112, 70), model: G.model(84, -28), gate: G.gate(-196, 112), pile: G.docs(-196, 112), glass: G.hourglass(-252, 112) };
  var F = { writer: G.person(0, -84), page: G.docs(-168, 0), form: G.form(168, 0) };
  var M = { model: G.model(-196, 14) };
  var SAM = [-226, -112], BOT = [214, -128];

  // the chat layout: Sam, your code, the model, and an optional check (gate) or pile of failed emails under your code
  function chat(lt, o) {
    var sa = D.Connect(A.sam, A.app, { variant: o.sa ? 'solid' : 'dashed' }), am = D.Connect(A.app, A.model, { heads: 'both', variant: o.am ? 'solid' : 'dashed' });
    var low = o.gate ? A.gate : o.pile != null ? A.pile : null, ag = low ? D.Connect(A.app, low, { variant: o.ag ? 'solid' : 'dashed' }) : null;
    var ents = D.Person({ x: A.sam.x, y: A.sam.y, role: 'customer', face: 'right', highlight: o.hiSam }) +
      (o.glass ? D.Hourglass({ x: A.glass.x, y: A.glass.y, highlight: o.hiGlass }) : '') +
      (o.gate ? D.Gate({ x: A.gate.x, y: A.gate.y, state: o.gate, highlight: o.hiGate }) : '') +
      (o.pile != null ? D.Docs({ x: A.pile.x, y: A.pile.y, count: o.pile || null, highlight: o.hiPile }) : '') +
      D.App({ x: A.app.x, y: A.app.y, highlight: o.hiApp }) + D.Model({ x: A.model.x, y: A.model.y, highlight: o.hiModel, glow: o.hiModel });
    var over = name(A.sam, 'Sam', 'user') + P({ x: -28, y: 112, text: 'Your code', icon: 'server', tone: 'plain' }) + name(A.model, 'Claude', 'zap') +
      (o.gate ? name(A.gate, o.gateName || 'json.loads', 'shield', o.gate === 'open' ? 'mint' : 'plain') : '') +
      (o.pile != null ? name(A.pile, 'emails that crashed', 'file') : '') + (o.glass ? name(A.glass, 'first call', 'clock') : '');
    return { sa: sa, am: am, ag: ag, links: sa.svg + am.svg + (ag ? ag.svg : ''), ents: ents, over: over };
  }

  // the score board for the mask scene: candidate next tokens with their scores, and the mask
  var CAND = [['42', .52], ['about', .31], ['"', .11], ['}', .06]];
  function board(lt, L) {
    var s = '', x0 = 60, top = -66, row = 40, wmax = 210;
    var blockAt = L[3] + .3, pickAt = L[4];
    CAND.forEach(function (c, i) {
      var y = top + i * row, shown = inA(lt, L[1] + .2 + i * .25), blocked = i > 0 && lt >= blockAt, pick = i === 0 && lt >= pickAt;
      if (shown <= 0) return;
      var drop = i > 0 ? cl((lt - blockAt) / .6) : 0, w = Math.max(0, wmax * c[1] * (1 - drop));
      var g = '<rect x="' + (x0 + 52) + '" y="' + (y - 8) + '" width="' + wmax + '" height="16" rx="5" fill="#fbf6ef" stroke="#d8cdbd" stroke-width="1"/>';
      if (w > .5) g += '<rect x="' + (x0 + 52) + '" y="' + (y - 8) + '" width="' + w.toFixed(1) + '" height="16" rx="5" fill="' + (pick ? '#9fd28f' : '#c9b8ea') + '" stroke="#211e1b" stroke-width="1.4"/>';
      g += '<text x="' + (x0 + 60 + wmax) + '" y="' + (y + 4) + '" font-family="Comfortaa" font-size="11" font-weight="700" fill="#211e1b">' + (blocked ? '0' : c[1].toFixed(2)) + '</text>';
      g = P({ x: x0, y: y, text: c[0], tone: pick ? 'mint' : blocked ? 'danger' : 'plain' }) + g;
      s += fade(g, shown);
    });
    return s;
  }

  var S = {
    ask: function (lt, L) {
      var bad = lt >= L[0] + 2.6;
      var c = chat(lt, { sa: true, am: true, gate: bad ? 'closed' : 'open', hiGate: bad, ag: bad, hiSam: lt < L[0] + .8, hiModel: during(lt, L, 0) && !bad });
      var over = c.over;
      over += say(SAM[0], SAM[1], EMAIL, 'ask', 'bl', inA(lt, L[0] + .1));
      over += say(BOT[0], BOT[1], 'Sure! Here it is: ' + GOOD, 'bot', 'bl', inA(lt, L[0] + 1.8), 230, bad ? 'wrong' : null);
      over += pill(-28, -64, 'batch job: crash on email 47', 'danger', inA(lt, L[0] + 2.6));
      over += rail('Why does the parser crash?', 'ink', inA(lt, L[1]));
      var pk = ride(c.sa.pts, lt, L[0] + .1, .8, 'msg', false, 'rect') + ride(c.am.pts, lt, L[0] + .7, .9, 'req') + ride(c.am.pts, lt, L[0] + 1.4, .9, 'back', true) +
        ride(c.ag.pts, lt, L[0] + 2.2, .7, 'poison', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    hope: function (lt, L) {
      var reply = lt < L[2] ? GOOD : lt < L[3] ? 'Sure! Here it is: ' + GOOD : lt < L[3] + 1.6 ? '```json ' + GOOD + ' ```' : '{"amount": 120.5, "pay_on": "2026-11-20"}';
      var ok = during(lt, L, 1, 2), seen = lt >= L[1];
      var c = chat(lt, { sa: false, am: true, gate: ok || !seen ? 'open' : 'closed', ag: seen, hiGate: seen, hiApp: lt < L[1] });
      var over = c.over;
      over += rail('prompt: "Read this email, and reply in JSON."', 'violet', inA(lt, L[0]));
      over += say(BOT[0], BOT[1], reply, 'bot', 'bl', inA(lt, L[1]), 230, seen && !ok ? 'wrong' : null);
      over += pill(270, 40, 'most replies: parsed', 'mint', inA(lt, L[1] + .4));
      over += pill(270, 72, 'a sentence first', 'danger', inA(lt, L[2] + .3));
      over += pill(270, 104, 'a code fence · a renamed field', 'danger', inA(lt, L[3] + .3));
      over += rail('A polite request is still only a request.', 'ink', inA(lt, L[4]), 196);
      var pk = '';
      [L[1], L[2], L[3], L[3] + 1.6].forEach(function (t, i) {
        pk += ride(c.am.pts, lt, t - .9, .9, 'back', true) + ride(c.ag.pts, lt, t + .1, .7, i === 0 ? 'back' : 'poison', false, i === 0 ? null : 'rect');
      });
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    scale: function (lt, L) {
      var t0 = L[1] - .4, t1 = L[1] + 2.4, n = Math.round(200 * cl((lt - t0) / (t1 - t0)));
      var c = chat(lt, { sa: true, am: true, pile: lt >= t0 ? Math.max(n, 1) : 0, ag: lt >= t0, hiPile: lt >= t0 });
      var over = c.over;
      over += rail('10,000 emails a day · 1 in 50 fails', 'ink', inA(lt, L[0]));
      over += pill(-28, -64, 'crashes today: ' + n, 'danger', inA(lt, t0));
      over += pill(270, 72, 'example numbers, real math', 'sand', inA(lt, L[1] + 1));
      over += rail('fails many times a day, at scale', 'sand', inA(lt, L[2]), 196);
      var pk = loop(c.sa.pts, lt, L[0], 99, .8, 'msg', false, 'rect') + loop(c.am.pts, lt, L[0] + .3, 99, .9, 'back', true) +
        (lt >= t0 ? loop(c.ag.pts, lt, t0, 99, .6, 'poison', false, 'rect') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    schema: function (lt, L) {
      var back = lt >= L[2], ok = lt >= L[2] + .9;
      var c = chat(lt, { sa: false, am: true, gate: 'open', gateName: 'json.loads', ag: ok, hiGate: ok, hiModel: during(lt, L, 1, 2) });
      var over = c.over;
      over += rail('stop asking: send a JSON schema', 'ink', inA(lt, L[0]));
      over += pill(-190, -120, 'schema: amount is a number', 'violet', inA(lt, L[1]));
      over += pill(-190, -88, 'due_date is a string · both required', 'violet', inA(lt, L[1] + .5));
      over += say(BOT[0], BOT[1], GOOD, 'bot', 'bl', inA(lt, L[2] + .2), 230, ok ? 'right' : null);
      over += pill(270, 72, 'structured output', 'mint', inA(lt, L[2] + 1));
      var pk = ride(c.am.pts, lt, L[1] + .2, .9, 'req') + ride(c.am.pts, lt, L[2] - .6, .9, 'back', true) + ride(c.ag.pts, lt, L[2] + .3, .7, 'back');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    form: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(F.writer, F.page, { variant: during(lt, L, 1, 2) ? 'solid' : 'dashed' }), b = D.Connect(F.writer, F.form, { variant: on(2) ? 'solid' : 'dashed' });
      var ents = fade(D.Docs({ x: F.page.x, y: F.page.y, highlight: during(lt, L, 1, 2) }), on(1) ? 1 : .3) +
        D.Person({ x: F.writer.x, y: F.writer.y, role: 'agent', face: 'left' }) + fade(D.Form({ x: F.form.x, y: F.form.y, title: 'schema', rows: [{ label: 'amount' }, { label: 'due_date' }, { label: 'intent' }], highlight: on(2) }), on(2) ? 1 : .3);
      var over = P({ x: F.writer.x, y: G.under(F.writer), text: 'the model', icon: 'zap', tone: 'plain' }) +
        fade(name(F.page, 'JSON please: a blank page', 'file', 'sand'), on(1) ? 1 : .3) + fade(name(F.form, 'a schema: a form with boxes', 'file', 'mint'), on(2) ? 1 : .3);
      over += rail('think of a paper form', 'sand', inA(lt, L[0]));
      over += pill(-168, -64, 'you hope for the layout', 'sand', inA(lt, L[1] + .5));
      over += pill(300, -76, 'box · amount: a number', 'violet', inA(lt, L[2] + .3));
      over += pill(300, -44, 'box · due_date: a string', 'violet', inA(lt, L[2] + .7));
      over += pill(300, -12, 'dropdown · intent: pay_bill', 'violet', inA(lt, L[2] + 1.1));
      over += say(200, -140, 'Roses are red, the invoice is due...', 'bot', 'bl', inA(lt, L[3]), 220, lt >= L[3] + 1.2 ? 'wrong' : null);
      over += rail('no poems in a dropdown', 'ink', inA(lt, L[3] + 1.2), 196);
      var pk = loop(a.pts, lt, L[1] + .2, L[2], 1.1, 'msg', false, 'rect') + loop(b.pts, lt, L[2] + .2, 99, 1.1, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    mask: function (lt, L) {
      var ents = D.Model({ x: M.model.x, y: M.model.y, glow: lt >= L[1] && lt < L[4] + 1.2, highlight: lt >= L[4] });
      var over = name(M.model, 'Claude', 'zap');
      var so = lt >= L[4] + .4 ? '{"amount": 42' : '{"amount": ';
      over += rail('one token at a time', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += rail('reply so far:  ' + so, 'ink', inA(lt, L[1]));
      over += pill(160, -112, 'next token: the scores of the model', 'sand', inA(lt, L[1] + .2));
      over += board(lt, L);
      over += pill(-196, -80, 'the schema: a number comes next', 'violet', inA(lt, L[3]));
      over += pill(160, 116, 'blocked: chance set to 0', 'danger', inA(lt, L[3] + .8));
      over += pill(160, 150, 'constrained decoding', 'mint', inA(lt, L[4] + .8));
      return { links: '', ents: ents, packets: '', over: over };
    },
    limits: function (lt, L) {
      var c = chat(lt, { sa: false, am: true, glass: true, hiGlass: during(lt, L, 0, 1), hiModel: during(lt, L, 0, 1) });
      var over = c.over;
      over += rail('what it costs', 'ink', inA(lt, L[0]));
      over += pill(270, 40, 'first call: build the grammar · slower', 'sand', inA(lt, L[0] + .3));
      over += pill(270, 72, 'then cached for 24 h', 'mint', inA(lt, L[0] + 2.2));
      over += pill(-190, -120, 'additionalProperties: false', 'violet', inA(lt, L[1] + .3));
      over += pill(-190, -88, 'minimum: a 400 · the SDK checks it later', 'violet', inA(lt, L[1] + 2.4));
      over += pill(-20, 176, 'JSON mode: it parses · structured outputs: your schema', 'sand', inA(lt, L[2] + .6));
      var pk = ride(c.am.pts, lt, L[0] + .3, .9, 'req') + ride(c.am.pts, lt, L[0] + 2.0, .9, 'back', true) + loop(c.am.pts, lt, L[1], 99, 1.6, 'back', true);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var c = chat(lt, { sa: true, am: true, gate: 'open', gateName: 'json.loads', ag: true, hiGate: true });
      var over = c.over;
      over += say(SAM[0], SAM[1], EMAIL, 'ask', 'bl', 1);
      over += say(BOT[0], BOT[1], GOOD, 'bot', 'bl', 1, 230, 'right');
      over += rail('Polite is not a format.', 'ink', inA(lt, L[0] + 1.2) * (lt < L[1] ? 1 : 0));
      over += rail('Never hope for JSON. Send a schema.', 'mint', inA(lt, L[1]));
      over += pill(270, 72, 'the mask: the form', 'violet', inA(lt, L[2]));
      over += pill(270, 104, 'the scores: the content', 'sand', inA(lt, L[2] + 1.4));
      var pk = loop(c.am.pts, lt, L[0], 99, 1.1, 'back', true) + loop(c.ag.pts, lt, L[0] + .6, 99, .8, 'back');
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
    var big = document.getElementById('big');
    big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
