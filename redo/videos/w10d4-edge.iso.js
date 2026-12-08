/* House 3D frames for "Mask at the edge, before the first copy" (w10d4-edge).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', copies: 'Make a guess', receipt: 'The shop receipt', late: 'A late mask',
    edge: 'Mask at the edge', guard: 'Two more places', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }
  function bubble(at, text, tone, a, max, tail) { return fade(Say({ x: at.x, y: at.y, text: text, tone: tone, tail: tail || 'bl', max: max || 170 }), a); }

  // the bill-pay floor (4 rows below the centre line): the customer and the bot 12 cells apart, with the input mask at the bend below (6 along U, then 6
  // along V) and the reply mask at the bend above. The model is 8 cells along V from the bot, a late mask can stand halfway,
  // and the log is 6 cells along U. A detokenize tool stands 6 cells along U from the model, its card vault 4 more.
  var Ed = { user: G.person(-308, 28), inM: G.gate(-224, 70), outM: G.gate(-224, -14), app: G.app(-140, 28), lateM: G.gate(-84, 0),
    model: G.model(-28, -28), log: G.ledger(-56, 70), tool: G.tool(56, 14), vault: G.vault(112, 42) };
  // the analogy: the shopper, 8 cells along U the till with its receipt, 8 more the thief by the bin; your app and its log above
  var Rc = { shop: G.person(-280, -14), till: G.receipt(-168, 42), thief: G.person(-56, 98), app: G.app(-56, -70), log: G.ledger(28, -28) };
  var USER_SAY = { x: -300, y: -56 }, BOT_SAY = { x: -150, y: -112 };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -60, LOW = { x: 20, y: 214 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var ASK = 'Was card 4111 1111 1111 1111 charged twice?', FULL = '4111 1111 1111 1111', TAG = '[CARD ending 1111]';

  // the floor; o: edge, out, late, tool (0 to 1 each, how far each has faded in), st {k: gate state}, pn {k: [text, tone]}, hi {...}, hot [...]
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, st = o.st || {}, pn = o.pn || {}, hot = o.hot || [];
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var ea = o.edge || 0, oa = o.out || 0, la = o.late || 0, ta = o.tool || 0;
    var F = { ag: D.Connect(Ed.app, Ed.log, { heads: 'end', variant: v('ag') }) };
    if (ea) { F.ui = D.Connect(Ed.user, Ed.inM, { heads: 'end', variant: v('ua') }); F.ia = D.Connect(Ed.inM, Ed.app, { heads: 'end', variant: v('ua') }); }
    else F.ua = D.Connect(Ed.user, Ed.app, { heads: 'end', variant: v('ua') });
    if (oa) { F.ao = D.Connect(Ed.app, Ed.outM, { heads: 'end', variant: v('au') }); F.ou = D.Connect(Ed.outM, Ed.user, { heads: 'end', variant: v('au') }); }
    else F.au = D.Connect(Ed.app, Ed.user, { heads: 'end', variant: v('au') });
    if (la) { F.al = D.Connect(Ed.app, Ed.lateM, { heads: 'end', variant: v('am') }); F.lm = D.Connect(Ed.lateM, Ed.model, { heads: 'both', variant: v('am') }); }
    else F.am = D.Connect(Ed.app, Ed.model, { heads: 'both', variant: v('am') });
    if (ta) { F.mt = D.Connect(Ed.model, Ed.tool, { heads: 'end', variant: v('mt') }); F.tv = D.Connect(Ed.tool, Ed.vault, { heads: 'both', variant: v('tv') }); }
    var alpha = { ui: ea, ia: ea, ao: oa, ou: oa, al: la, lm: la, mt: ta, tv: ta };
    var links = Object.keys(F).map(function (k) { return alpha[k] != null ? fade(F[k].svg, alpha[k]) : F[k].svg; }).join('');
    var gate = function (k, a) { return fade(D.Gate({ x: Ed[k].x, y: Ed[k].y, state: st[k] || 'open', highlight: hi[k] }), a); };
    var ents = D.Ledger({ x: Ed.log.x, y: Ed.log.y, rows: 4, highlight: hi.log }) + (oa ? gate('outM', oa) : '') +
      (ta ? fade(D.Vault({ x: Ed.vault.x, y: Ed.vault.y, highlight: hi.vault }) + D.Tool({ x: Ed.tool.x, y: Ed.tool.y, highlight: hi.tool }), ta) : '') +
      D.Model({ x: Ed.model.x, y: Ed.model.y, highlight: hi.model, glow: hi.model }) + (la ? gate('lateM', la) : '') +
      D.App({ x: Ed.app.x, y: Ed.app.y, highlight: hi.app }) + (ea ? gate('inM', ea) : '') +
      D.Person({ x: Ed.user.x, y: Ed.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var nm = function (k, text, dx) { var p = pn[k] || [text, tone(k)]; return name(Ed[k], p[0], null, p[1], dx); };
    var over = nm('user', 'Customer') + nm('app', 'Bill-pay bot') + nm('log', 'log + trace', 56) +
      (pn.model ? P({ x: Ed.model.x, y: Ed.model.y - 52, text: pn.model[0], tone: pn.model[1] }) : P({ x: Ed.model.x + 84, y: Ed.model.y - 4, text: 'The model', tone: tone('model') }));
    if (ea) over += fade(nm('inM', 'input mask', 34), ea);
    if (oa) over += fade(P({ x: Ed.outM.x, y: Ed.outM.y - 72, text: pn.outM ? pn.outM[0] : 'reply mask', tone: pn.outM ? pn.outM[1] : tone('outM') }), oa);
    if (la) over += fade(P({ x: Ed.lateM.x + 62, y: Ed.lateM.y + 28, text: pn.lateM ? pn.lateM[0] : 'late mask', tone: pn.lateM ? pn.lateM[1] : tone('lateM') }), la);
    if (ta) over += fade(nm('tool', 'detokenize') + nm('vault', 'card vault'), ta);
    F.links = links; F.ents = ents; F.over = over;
    return F;
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function inbound(F, lt, t0, kind, kind2) { return F.ua ? ride(F.ua.pts, lt, t0, 1.4, kind) : ride(F.ui.pts, lt, t0, .8, kind) + ride(F.ia.pts, lt, t0 + .8, .8, kind2 || kind); }
  function reply(F, lt, t0, kind, kind2) { return F.au ? ride(F.au.pts, lt, t0, 1.4, kind) : ride(F.ao.pts, lt, t0, .8, kind) + ride(F.ou.pts, lt, t0 + .8, .8, kind2 || kind); }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { hot: ['ua'], hi: { user: lt < L[0] + 2.6, app: lt >= L[0] + 3.4 } });
      var over = bubble(USER_SAY, ASK, 'ask', span(lt, L[0] + .6, L[1] + 2.0));
      over += pill(R(0), 'a full card number in the chat', 'danger', inA(lt, L[0] + 3.0));
      over += pill(R(1), 'you know: vaults and tokens', 'mint', inA(lt, L[1] + .6));
      over += pill(LOW, 'where does this number end up?', 'ink', inA(lt, L[1] + 3.6));
      var pk = inbound(F, lt, L[0] + 2.0, 'poison');
      return out(F, pk, over);
    },
    copies: function (lt, L) {
      var c2 = lt >= L[1] + 3.6;
      var F = floor(lt, { hot: lt < L[1] ? [] : lt < L[2] ? ['am', 'ag'] : ['am', 'ag', 'au'],
        hi: { model: lt >= L[1] + 1.4 && lt < L[1] + 3.4, log: lt >= L[1] + 3.4 && lt < L[2], user: lt >= L[2] + 1.6 },
        pn: c2 ? { log: ['log + trace: ' + FULL, 'danger'] } : {} });
      var over = pill(LOW, 'how many copies does one message make?', 'ink', span(lt, L[0] + 1.0, L[1]));
      over += pill(R(0), 'copy 1: the provider', 'sand', inA(lt, L[1] + 1.8));
      over += pill(R(1), 'copy 2: the log', 'sand', inA(lt, L[1] + 3.6));
      over += pill(R(2), 'copy 3: the trace', 'sand', inA(lt, L[1] + 5.4));
      over += bubble(BOT_SAY, 'Card ' + FULL + ' has one charge.', 'bad', span(lt, L[2] + 1.8));
      over += pill(R(3), 'copy 4: the reply', 'danger', inA(lt, L[2] + 2.0));
      over += pill(LOW, 'four copies: each one can leak', 'danger', inA(lt, L[2] + 3.8));
      var pk = ride(F.am.pts, lt, L[1] + 1.0, 1.0, 'poison') + ride(F.ag.pts, lt, L[1] + 3.0, 1.0, 'poison') +
        ride(F.am.pts, lt, L[2] + .3, 1.0, 'poison', true) + reply(F, lt, L[2] + 1.3, 'poison');
      return out(F, pk, over);
    },
    receipt: function (lt, L) {
      var ta = inA(lt, L[1] + 2.2), aa = inA(lt, L[2] + 3.0);
      var st = D.Connect(Rc.shop, Rc.till, { heads: 'end' }), tt = D.Connect(Rc.till, Rc.thief, { heads: 'end', variant: 'dashed' }),
        ag = D.Connect(Rc.app, Rc.log, { heads: 'end', variant: 'solid' });
      var links = st.svg + fade(tt.svg, ta) + fade(ag.svg, aa);
      var ents = D.Receipt({ x: Rc.till.x, y: Rc.till.y, lines: 3, total: '•••• 1111', highlight: lt >= L[0] + 2.0 && lt < L[2] }) +
        D.Person({ x: Rc.shop.x, y: Rc.shop.y, role: 'customer', face: 'right', highlight: lt < L[0] + 2.0 }) +
        fade(D.Person({ x: Rc.thief.x, y: Rc.thief.y, role: 'person', face: 'left', highlight: lt >= L[1] + 2.2 && lt < L[2] }), ta) +
        fade(D.App({ x: Rc.app.x, y: Rc.app.y }) + D.Ledger({ x: Rc.log.x, y: Rc.log.y, rows: 4, highlight: true }), aa);
      var over = name(Rc.shop, 'shopper', 'user') + name(Rc.till, 'receipt: the last four', null, lt >= L[1] ? 'violet' : 'plain', -40) +
        fade(name(Rc.thief, 'the thief at the bin', 'user', 'danger'), ta) +
        fade(name(Rc.app, 'your app') + name(Rc.log, 'log line: ' + FULL, null, 'danger', 30), aa);
      over += pill(R(0), 'the receipt = the masked text', 'violet', inA(lt, L[1] + .8));
      over += pill(R(1), 'the thief = anyone who reads your logs', 'violet', inA(lt, L[1] + 3.0));
      over += pill(R(2), 'a shop prints one receipt', 'sand', inA(lt, L[2] + 1.8));
      over += pill(R(3), 'your app: copies nobody prints', 'danger', inA(lt, L[2] + 3.4));
      var pk = ride(st.pts, lt, L[0] + .6, 1.2, 'mine') + (ta ? ride(tt.pts, lt, L[1] + 3.0, 1.2, 'req') : '') + (aa ? ride(ag.pts, lt, L[2] + 3.4, 1.0, 'poison') : '');
      return out({ links: links, ents: ents, over: over }, pk, '');
    },
    late: function (lt, L) {
      var log = lt >= L[1] + 1.0;
      var F = floor(lt, { late: 1, hot: lt < L[1] ? ['ua', 'am'] : ['ua', 'ag'],
        hi: { lateM: lt >= L[0] + 1.6 && lt < L[1], model: lt >= L[0] + 3.0 && lt < L[1], log: log },
        pn: log ? { log: ['log + trace: ' + FULL, 'danger'] } : lt >= L[0] + 3.0 ? { model: ['provider: the last four', 'mint'] } : {} });
      var over = bubble(USER_SAY, ASK, 'ask', span(lt, 0, L[0] + 1.4));
      over += pill(R(0), 'a mask just before the model call', 'sand', inA(lt, L[0] + 1.6));
      over += pill(R(1), 'the provider: the last four', 'mint', inA(lt, L[0] + 3.2));
      over += pill(R(2), 'the log: written first', 'danger', inA(lt, L[1] + .8));
      over += pill(R(3), 'the trace: the raw text', 'danger', inA(lt, L[1] + 2.4));
      over += pill(R(4), 'two copies hold the full number', 'danger', inA(lt, L[1] + 4.0));
      over += pill(LOW, 'a late mask protects only the copies after it', 'ink', inA(lt, L[2] + .3));
      var pk = inbound(F, lt, L[0] + .2, 'poison') + ride(F.al.pts, lt, L[0] + 1.6, .8, 'poison') + ride(F.lm.pts, lt, L[0] + 2.4, .8, 'req') +
        ride(F.ag.pts, lt, L[1] + .2, 1.0, 'poison') + ride(F.ag.pts, lt, L[1] + 1.8, 1.0, 'poison');
      return out(F, pk, over);
    },
    edge: function (lt, L) {
      var ea = inA(lt, L[0] + .6), oa = inA(lt, L[2] + 3.0), tag = lt >= L[2] + .3;
      var F = floor(lt, { edge: ea, out: oa, hot: lt < L[2] ? ['ua'] : lt < L[2] + 3.0 ? ['am', 'ag'] : ['au'],
        hi: { inM: lt >= L[0] + .6 && lt < L[2], model: tag && lt < L[2] + 3.0, log: tag && lt < L[2] + 3.0, outM: lt >= L[2] + 3.0 },
        pn: tag ? { log: ['log + trace: ' + TAG, 'mint'], model: ['the model: the tag only', 'mint'] } : {} });
      var over = pill(R(0), 'mask where the text enters your code', 'mint', inA(lt, L[0] + 1.0));
      over += pill(R(1), FULL + ' → ' + TAG, 'violet', inA(lt, L[1] + .8));
      over += pill(R(2), 'model, log and trace: the tag only', 'mint', inA(lt, L[2] + 1.2));
      over += pill(R(3), 'reply mask: catches an echo', 'mint', inA(lt, L[2] + 3.4));
      var pk = (ea >= 1 ? inbound(F, lt, L[0] + 2.2, 'poison', 'req') + inbound(F, lt, L[1] + 1.4, 'poison', 'req') : '') +
        ride(F.am.pts, lt, L[2] + .3, 1.0, 'req') + ride(F.ag.pts, lt, L[2] + .9, 1.0, 'req') +
        (oa >= 1 ? reply(F, lt, L[2] + 3.6, 'poison', 'back') : '');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var ta = inA(lt, L[1] + .4), loc = lt >= L[2] + .4;
      var F = floor(lt, { edge: 1, out: 1, tool: ta, hot: lt < L[1] ? ['ag'] : lt < L[2] ? ['mt', 'tv'] : ['ua', 'am'],
        hi: { log: lt < L[1], tool: lt >= L[1] + 1.2 && lt < L[2], vault: lt >= L[1] + 2.0 && lt < L[2], model: loc },
        pn: lt < L[1] ? { log: ['trace capture: on?', 'sand'] } : loc ? { model: ['the local model', 'mint'] } : {} });
      var over = pill(R(0), 'check the capture default', 'sand', inA(lt, L[0] + 3.2));
      over += pill(R(1), 'detokenize: the real number', 'danger', inA(lt, L[1] + 2.4));
      over += pill(R(2), 'in PCI scope, as reported', 'sand', inA(lt, L[1] + 4.6));
      over += pill(R(3), 'a card turn stays local', 'mint', inA(lt, L[2] + 1.0));
      var pk = ride(F.ag.pts, lt, L[0] + .6, 1.0, 'poison') + ride(F.ag.pts, lt, L[0] + 3.0, 1.0, 'req') +
        (ta >= 1 ? ride(F.mt.pts, lt, L[1] + 1.2, .8, 'req') + ride(F.tv.pts, lt, L[1] + 2.0, .8, 'req') + ride(F.tv.pts, lt, L[1] + 2.8, .8, 'poison', true) : '') +
        inbound(F, lt, L[2] + .4, 'poison', 'req') + ride(F.am.pts, lt, L[2] + 2.0, 1.0, 'req');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var masks = lt >= L[1];
      var F = floor(lt, { edge: 1, out: 1, hot: masks ? ['ua', 'au'] : ['ag'], hi: { log: !masks, inM: masks, outM: masks },
        pn: masks ? { log: ['log + trace: ' + TAG, 'mint'] } : {} });
      var over = pill(TOP, 'where does one card number end up?', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), 'in every store before your mask', 'danger', inA(lt, L[0] + 3.6));
      over += pill(R(1), 'mask once, at the edge', 'mint', inA(lt, L[1] + .3));
      over += pill(R(2), 'mask the reply', 'mint', inA(lt, L[1] + 1.8));
      over += pill(R(3), 'every copy: the last four', 'mint', inA(lt, L[1] + 3.4));
      over += pill(LOW, 'Next: masking versus truncation, and the Luhn check', 'sand', inA(lt, L[2]));
      var pk = inbound(F, lt, L[1] + .4, 'poison', 'req') + reply(F, lt, L[1] + 2.0, 'poison', 'back');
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
