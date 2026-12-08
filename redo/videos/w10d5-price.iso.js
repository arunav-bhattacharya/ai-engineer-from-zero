/* House 3D frames for "Price it first, then pick the model" (w10d5-price).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', predict: 'Make a guess', parcel: 'The parcel', price: 'Price one question',
    trace: 'A trap in the trace', reveal: 'Back to your guess', guard: 'Quality and tiers', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function stream(pts, lt, t0, t1, every, dur, kind) { var s = ''; for (var k = 0; t0 + k * every < t1; k++) s += ride(pts, lt, t0 + k * every, dur, kind); return s; }
  function name(o, text, tone, dx, dy) { return P({ x: o.x + (dx || 0), y: G.under(o) + (dy || 0), text: text, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }
  function bubble(at, text, tone, a, max, tail) { return fade(Say({ x: at.x, y: at.y, text: text, tone: tone, tail: tail || 'bl', max: max || 170 }), a); }

  // the bill-pay floor: the customer, 6 cells along U the bot, 6 along V the model, 6 along U from the bot its trace log.
  // A tool box stands 6 cells along V from the model; the eval table (or the price coins) 8 cells along U from the model.
  var Fl = { user: G.person(-252, 0), app: G.app(-168, 42), model: G.model(-84, 0), log: G.ledger(-84, 84),
    tool: G.tool(0, -42), side: G.table(28, 56, 4, 3), coins: G.coins(28, 56, 3) };
  // the analogy: the sender, 8 cells along U the parcel, 8 along V the courier, 8 along U the coins it charges
  var Pc = { sender: G.person(-308, 14), parcel: G.container(-196, 70), courier: G.person(-84, 14), coins: G.coins(28, 70, 2) };
  var USER_SAY = { x: -244, y: -84 }, BOT_SAY = { x: -20, y: -60 };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -60, LOW = { x: 20, y: 214 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var EASY = 'When does AutoPay run?';

  // the floor; o: tool and side (0 to 1, faded in), table (true: the eval table, else coins), stacks, status, hi {...}, hot [...], pn {k: [text, tone]}
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, hot = o.hot || [], pn = o.pn || {};
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var ta = o.tool || 0, sa = o.side || 0;
    var F = { ua: D.Connect(Fl.user, Fl.app, { heads: 'both', variant: v('ua') }), am: D.Connect(Fl.app, Fl.model, { heads: 'both', variant: v('am') }),
      al: D.Connect(Fl.app, Fl.log, { heads: 'end', variant: v('al') }) };
    if (ta) F.mt = D.Connect(Fl.model, Fl.tool, { heads: 'both', variant: v('mt') });
    if (sa && o.table) F.ms = D.Connect(Fl.model, Fl.side, { heads: 'end', variant: v('ms') });
    var alpha = { mt: ta, ms: sa };
    var links = Object.keys(F).map(function (k) { return alpha[k] != null ? fade(F[k].svg, alpha[k]) : F[k].svg; }).join('');
    var side = !sa ? '' : o.table ? D.Table({ x: Fl.side.x, y: Fl.side.y, rows: 4, cols: 3, status: o.status || ['', '', '', ''], highlight: hi.side })
      : D.Coins({ x: Fl.coins.x, y: Fl.coins.y, stacks: o.stacks || [1], highlight: hi.side });
    var ents = D.Ledger({ x: Fl.log.x, y: Fl.log.y, rows: o.rows || 3, highlight: hi.log }) + fade(side, sa) +
      (ta ? fade(D.Tool({ x: Fl.tool.x, y: Fl.tool.y, highlight: hi.tool }), ta) : '') +
      D.Model({ x: Fl.model.x, y: Fl.model.y, highlight: hi.model, glow: hi.model }) +
      D.App({ x: Fl.app.x, y: Fl.app.y, highlight: hi.app }) +
      D.Person({ x: Fl.user.x, y: Fl.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var nm = function (k, text, dx) { var p = pn[k] || [text, tone(k)]; return name(Fl[k], p[0], p[1], dx); };
    var over = P({ x: Fl.user.x - 56, y: Fl.user.y + 20, text: 'Customer', tone: tone('user') }) + nm('app', 'Bill-pay bot') + nm('log', 'trace', 30) +
      P({ x: Fl.model.x, y: Fl.model.y - 52, text: pn.model ? pn.model[0] : 'the model', tone: pn.model ? pn.model[1] : tone('model') });
    if (ta) over += fade(nm('tool', 'four tools'), ta);
    if (sa) over += fade(P({ x: Fl.side.x + 30, y: Fl.side.y + 72, text: pn.side ? pn.side[0] : (o.table ? 'eval suite' : 'price'), tone: pn.side ? pn.side[1] : tone('side') }), sa);
    F.links = links; F.ents = ents; F.over = over;
    return F;
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function call(F, lt, t0, kind) { return ride(F.am.pts, lt, t0, .9, kind || 'req') + ride(F.am.pts, lt, t0 + 1.0, .9, 'back', true); }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { hot: ['ua', 'am'], hi: { app: lt < L[1], user: lt >= L[1] } });
      var over = pill(R(0), '10,000 questions a day', 'sand', inA(lt, L[0] + 1.0));
      over += pill(R(1), 'the manager: what does a month cost?', 'ink', inA(lt, L[0] + 3.6));
      over += pill(R(2), 'you know: a price per transaction', 'mint', inA(lt, L[1] + .6));
      over += pill(LOW, 'what does one question cost?', 'ink', inA(lt, L[1] + 3.4));
      var pk = stream(F.ua.pts, lt, .2, L[1] + 3.0, .7, 1.1, 'req') + stream(F.am.pts, lt, 1.3, L[1] + 3.0, .7, .9, 'req');
      return out(F, pk, over);
    },
    predict: function (lt, L) {
      var a = lt >= L[0] + 1.6 && lt < L[0] + 4.0, b = lt >= L[0] + 4.0 && lt < L[1];
      var F = floor(lt, { hot: b ? ['am'] : [], hi: { app: a, model: b }, pn: b ? { model: ['a cheaper model?', 'sand'] } : {} });
      var over = pill(LOW, 'which change cuts the bill more?', 'ink', span(lt, L[0] + 5.6, L[1]));
      over += pill(R(0), 'A: trim the system prompt by 10%', 'sand', inA(lt, L[0] + 1.6));
      over += pill(R(1), 'B: switch to a cheaper model', 'sand', inA(lt, L[0] + 4.0));
      over += pill(R(2), 'first: price one question', 'mint', inA(lt, L[1] + 1.0));
      return out(F, '', over);
    },
    parcel: function (lt, L) {
      var ca = inA(lt, L[0] + 1.4), map = lt >= L[1], two = lt >= L[2] + 3.0;
      var sp = D.Connect(Pc.sender, Pc.parcel, { heads: 'end' }), pc = D.Connect(Pc.parcel, Pc.courier, { heads: 'end', variant: 'solid' }),
        cc = D.Connect(Pc.courier, Pc.coins, { heads: 'end', variant: 'dashed' });
      var links = sp.svg + fade(pc.svg, ca) + fade(cc.svg, inA(lt, L[0] + 2.6));
      var ents = D.Container({ x: Pc.parcel.x, y: Pc.parcel.y, label: 'parcel', highlight: lt >= L[1] + .8 && lt < L[1] + 3.0 }) +
        D.Person({ x: Pc.sender.x, y: Pc.sender.y, role: 'person', face: 'right', highlight: lt < L[0] + 1.4 }) +
        fade(D.Coins({ x: Pc.coins.x, y: Pc.coins.y, stacks: two ? [1, 5] : [2], highlight: lt >= L[1] + 3.0 && lt < L[1] + 5.4 || two }), inA(lt, L[0] + 2.6)) +
        fade(D.Person({ x: Pc.courier.x, y: Pc.courier.y, role: 'agent', face: 'left', highlight: lt >= L[1] + 5.4 && lt < L[2] }), ca);
      var over = name(Pc.sender, 'you', 'plain') +
        name(Pc.parcel, map ? 'the weight = the token count' : 'the weight', map ? 'violet' : 'plain', -30) +
        fade(name(Pc.courier, map ? 'the courier = the model' : 'the courier', map ? 'violet' : 'plain', 20), ca) +
        fade(name(Pc.coins, two ? 'in: 1 ×   out: 5 ×' : map ? 'the rate = the price per token' : 'weight × rate per kilo', two ? 'danger' : map ? 'violet' : 'sand', 10, 8), inA(lt, L[0] + 2.6));
      over += pill(R(0), 'a courier: one rate per kilo', 'sand', inA(lt, L[2] + 1.4));
      over += pill(R(1), 'a model: 5 × the rate for output', 'danger', inA(lt, L[2] + 3.4));
      var pk = ride(sp.pts, lt, L[0] + .4, 1.0, 'mine') + (ca >= 1 ? ride(pc.pts, lt, L[0] + 1.8, 1.0, 'mine') : '');
      return out({ links: links, ents: ents, over: over }, pk, '');
    },
    price: function (lt, L) {
      var son = lt >= L[1], coin = lt >= L[1] + 5.0, rule = lt >= L[2];
      var F = floor(lt, { side: coin ? inA(lt, L[1] + 5.0) : 0, stacks: [1], hot: lt < L[1] ? ['ua', 'am'] : rule ? ['al'] : ['am'],
        hi: { model: lt >= L[0] + 1.4 && lt < L[2], side: coin && !rule, log: lt >= L[2] + 4.4 },
        pn: { model: son ? ['Sonnet 5.5', 'mint'] : ['the model', 'plain'], side: ['half a cent', 'violet'], log: lt >= L[2] + 4.4 ? ['trace: 1,500 in, 200 out', 'mint'] : null } });
      var over = pill(R(0), 'in: 1,500 tokens', 'sand', inA(lt, L[0] + 2.6));
      over += pill(R(1), 'out: 200 tokens', 'sand', inA(lt, L[0] + 4.2));
      over += pill(R(2), 'in: 1,500 × $2 per million = $0.003', 'sand', inA(lt, L[1] + 1.2));
      over += pill(R(3), 'out: 200 × $10 per million = $0.002', 'sand', inA(lt, L[1] + 3.4));
      over += pill(TOP, 'cost = tokens in × input price + tokens out × output price', 'violet', inA(lt, L[2] + .3));
      var pk = ride(F.ua.pts, lt, L[0] + .3, 1.0, 'req') + ride(F.am.pts, lt, L[0] + 1.4, .9, 'req') + ride(F.am.pts, lt, L[0] + 3.6, .9, 'back', true) +
        ride(F.al.pts, lt, L[2] + 3.6, .9, 'mine');
      return out(F, pk, over);
    },
    trace: function (lt, L) {
      var ta = inA(lt, L[1] + .2), n = 0;
      for (var k = 0; k < 5; k++) if (lt >= L[1] + .8 + k * 1.3) n = k + 1;
      var F = floor(lt, { tool: ta, side: 1, stacks: lt >= L[1] ? [1, 1, 1, 1, 1].slice(0, Math.max(1, n)) : [1],
        rows: lt >= L[1] + 7.0 ? 5 : 3, hot: lt < L[1] ? ['am'] : lt < L[2] ? ['am', 'mt'] : ['al'],
        hi: { model: lt >= L[1] + .8 && lt < L[2], tool: lt >= L[1] + .8 && lt < L[2], log: lt >= L[2] + 4.0, side: lt >= L[0] + 4.0 && lt < L[1] },
        pn: { model: lt >= L[1] + .8 && lt < L[2] + .2 ? ['model call ' + n + ' of 5', 'sand'] : ['Sonnet 5.5', 'plain'],
          side: lt < L[1] ? ['priced: one call', 'sand'] : ['priced: every call', 'mint'], log: lt >= L[1] + 7.0 ? ['trace: 5 calls', 'mint'] : null } });
      var over = pill(R(0), 'priced: one call per request', 'sand', inA(lt, L[0] + 1.6));
      over += pill(R(1), 'the real bill: higher', 'danger', inA(lt, L[0] + 4.0));
      over += pill(R(2), 'four tools: five model calls', 'sand', inA(lt, L[1] + 1.4));
      over += pill(R(3), 'a stream: usage is a running total', 'sand', inA(lt, L[2] + .6));
      over += pill(R(4), 'take the last value; do not add them', 'danger', inA(lt, L[2] + 3.0));
      over += pill(LOW, 'price every call in the trace', 'mint', inA(lt, L[2] + 4.6));
      var pk = ride(F.am.pts, lt, L[0] + .6, .9, 'req') + ride(F.am.pts, lt, L[0] + 1.6, .9, 'back', true);
      for (var j = 0; j < 5; j++) {
        pk += ride(F.am.pts, lt, L[1] + .3 + j * 1.3, .5, 'req');
        if (j < 4 && ta >= 1) pk += ride(F.mt.pts, lt, L[1] + .8 + j * 1.3, .5, 'mine');
      }
      pk += ride(F.am.pts, lt, L[1] + 6.8, .6, 'back', true) + ride(F.al.pts, lt, L[2] + 3.8, .9, 'mine');
      return out(F, pk, over);
    },
    reveal: function (lt, L) {
      var opus = lt >= L[0] + 2.4 && lt < L[1], h = lt >= L[1] + 3.0, s2 = lt >= L[1] + 4.8, o3 = lt >= L[1] + 6.4;
      var who = o3 ? 'Opus 5.5' : s2 ? 'Sonnet 5.5' : h ? 'Haiku 5.5' : opus ? 'Opus 5.5' : 'Haiku 5.5';
      var F = floor(lt, { side: inA(lt, L[1] + 3.0), stacks: o3 ? [1, 5, 10] : s2 ? [1, 5] : [1], hot: ['am'],
        hi: { model: lt < L[1] + 7.4, side: lt >= L[1] + 3.0 },
        pn: { model: [who, opus || o3 ? 'danger' : 'mint'], side: [o3 ? 'a month: $75, $1,500, $3,000' : s2 ? 'a month: $75, $1,500' : 'a month: $75', 'sand'] } });
      var over = pill(R(0), 'Haiku 5.5: $0.10 in, $0.50 out', 'mint', inA(lt, L[0] + 1.4));
      over += pill(R(1), 'Opus 5.5: $4 in, $20 out', 'sand', inA(lt, L[0] + 2.4));
      over += pill(R(2), 'Opus per token: 40 × Haiku', 'danger', inA(lt, L[0] + 3.4));
      over += pill(R(3), 'a month on Haiku: $75', 'mint', inA(lt, L[1] + 3.0));
      over += pill(R(4), 'on Sonnet: $1,500', 'sand', inA(lt, L[1] + 4.8));
      over += pill(R(5), 'on Opus: $3,000', 'danger', inA(lt, L[1] + 6.4));
      over += pill(LOW, 'a 10% trim: at most 10% off', 'sand', span(lt, L[2] + .3, L[2] + 3.2));
      over += pill(LOW, 'the choice of model: 40 ×', 'mint', inA(lt, L[2] + 3.2));
      var pk = call(F, lt, L[0] + .4) + call(F, lt, L[0] + 2.4, 'poison');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var ta = inA(lt, L[1] + .4), ok = lt >= L[1] + 2.6;
      var F = floor(lt, { side: ta, table: true, status: ok ? ['ok', 'bad', 'ok', 'ok'] : ['', '', '', ''], hot: lt < L[1] ? ['ua', 'am'] : lt < L[2] ? ['ms'] : ['am'],
        hi: { model: lt < L[1] || lt >= L[2], side: lt >= L[1] + .4 && lt < L[2] },
        pn: { model: lt >= L[2] + 2.0 ? ['Haiku 5.5, over 100K', 'danger'] : ['Haiku 5.5', lt < L[1] ? 'sand' : 'plain'], side: ok ? ['pass rate per model', 'violet'] : ['eval suite', 'mint'] } });
      var over = bubble(USER_SAY, EASY, 'ask', span(lt, L[0] + .3, L[0] + 4.6));
      over += bubble(BOT_SAY, 'AutoPay runs every Friday.', 'bad', span(lt, L[0] + 2.6, L[1] + .4));
      over += pill(R(0), 'a worse answer raises no error', 'danger', inA(lt, L[0] + 4.0));
      over += pill(R(1), 'the eval suite on each model', 'mint', inA(lt, L[1] + .8));
      over += pill(R(2), 'compare the pass rates', 'violet', inA(lt, L[1] + 2.8));
      over += pill(R(3), 'Haiku over 100K tokens: 5 × the base', 'sand', inA(lt, L[2] + 2.0));
      var pk = ride(F.ua.pts, lt, L[0] + .4, 1.0, 'req') + ride(F.am.pts, lt, L[0] + 1.4, .8, 'req') + ride(F.am.pts, lt, L[0] + 2.3, .8, 'poison', true) +
        (ta >= 1 ? ride(F.ms.pts, lt, L[1] + 1.2, .9, 'mine') : '') + ride(F.am.pts, lt, L[2] + 1.6, .9, 'req');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var pick = lt >= L[1];
      var F = floor(lt, { side: inA(lt, L[1] + .2), stacks: [1, 5, 10], hot: pick ? ['am'] : ['am', 'al'],
        hi: { log: !pick && lt >= L[0] + 3.4, model: pick, side: pick && lt < L[1] + 3.0 }, pn: { side: ['Haiku, Sonnet, Opus', 'sand'], log: !pick && lt >= L[0] + 3.4 ? ['every call in the trace', 'mint'] : null } });
      var over = pill(TOP, 'what does one question cost?', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), 'tokens × price, for every call', 'mint', inA(lt, L[0] + 3.4));
      over += pill(R(1), 'the model moves the bill the most', 'violet', inA(lt, L[1] + .4));
      over += pill(R(2), '1. price first', 'mint', inA(lt, L[1] + 3.0));
      over += pill(R(3), '2. then pick the model', 'mint', inA(lt, L[1] + 4.0));
      over += pill(R(4), '3. then check the quality', 'mint', inA(lt, L[1] + 5.0));
      over += pill(LOW, 'Next: routing, which sends each question to the right model', 'sand', inA(lt, L[2]));
      var pk = call(F, lt, L[0] + 3.6) + ride(F.al.pts, lt, L[0] + 4.2, .9, 'mine');
      return out(F, pk, over);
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
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 6.2); };
})();
