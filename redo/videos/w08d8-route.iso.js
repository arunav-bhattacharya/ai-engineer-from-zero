/* House 3D frames for "One fixed pass, or a loop that decides" (w08d8-route).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', slip: 'The request slip', route: 'The router', hops: 'Two hops',
    weak: 'Make a guess', guard: 'Enough evidence', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function chat(text, tone, a) { return fade(Say({ x: -200, y: -150, text: text, tone: tone, tail: 'bl', max: 240 }), a); }
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }

  // your loop where two axis lines cross: the customer 12 cells up -U with the router halfway (6), the model 10 along V,
  // the search tools 9 along -V, and down the U line the bill-pay tools (8) and billpay.db (14)
  var Sy = { app: G.app(-84, 0), user: G.person(-252, -84), post: G.signpost(-168, -42), llm: G.model(56, -70),
    docs: G.shelf(-210, 63), tool: G.tool(28, 56), db: G.ledger(112, 98) };
  // the analogy on the same nodes: the patron, the request slip, the clerk (later the reference librarian), the shelves
  var Ds = { pat: G.person(-252, -84), slip: G.receipt(-168, -42), desk: G.person(-84, 0), shelf: G.shelf(-210, 63) };
  var USER_NAME = { x: -316, y: -64 }, POST_NAME = { x: -248, y: -4 }, TOOL_NAME = { x: 4, y: G.under(Sy.tool) }, DB_NAME = { x: 152, y: G.under(Sy.db) };
  var TOP = { x: 60, y: -188 }, RX = 262, RY = -60, LOW = { x: 40, y: 206 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var ASK = 'PAY-0043 failed. Will you try it again?';

  // the system floor; o: router (bool), route ('direct' | 'docs' | 'account' | ''), hi {app, user, post, llm, docs, tool, db}
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, route = o.route || '';
    var noTool = !o.router || route === 'docs' || route === 'direct', noDocs = route === 'direct';
    var c1, c2, c;
    if (o.router) { c1 = D.Connect(Sy.user, Sy.post, { heads: 'end' }); c2 = D.Connect(Sy.post, Sy.app, { heads: 'both' }); }
    else { c = D.Connect(Sy.user, Sy.app, { heads: 'both' }); c1 = c; c2 = null; }
    var m = D.Connect(Sy.app, Sy.llm, { heads: 'both' }), d = D.Connect(Sy.app, Sy.docs, { heads: 'both', variant: noDocs ? 'off' : 'solid' }),
      a = D.Connect(Sy.app, Sy.tool, { heads: 'both', variant: noTool ? 'off' : 'solid' }), l = D.Connect(Sy.tool, Sy.db, { heads: 'both', variant: noTool ? 'off' : 'solid' });
    var links = c1.svg + (c2 ? c2.svg : '') + m.svg + d.svg + a.svg + l.svg;
    var arm = function (dir, label) { return { dir: dir, label: label, on: route === label }; };
    var ents = D.Ledger({ x: Sy.db.x, y: Sy.db.y, rows: 3, highlight: hi.db, dim: noTool }) +
      D.Tool({ x: Sy.tool.x, y: Sy.tool.y, mat: 'orange', highlight: hi.tool, dim: noTool }) +
      D.Shelf({ x: Sy.docs.x, y: Sy.docs.y, highlight: hi.docs, dim: noDocs }) +
      (o.router ? D.Signpost({ x: Sy.post.x, y: Sy.post.y, highlight: hi.post, arms: [arm('V', 'direct'), arm('-V', 'docs'), arm('U', 'account')] }) : '') +
      D.App({ x: Sy.app.x, y: Sy.app.y, highlight: hi.app }) + D.Model({ x: Sy.llm.x, y: Sy.llm.y, highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = name(Sy.app, o.router ? 'Your agent loop' : 'RAG pipeline', 'server', tone('app')) +
      P({ x: USER_NAME.x, y: USER_NAME.y, text: 'Customer', icon: 'user', tone: tone('user') }) +
      name(Sy.llm, 'The model', 'zap', tone('llm')) + name(Sy.docs, '2 search tools: the docs', null, tone('docs')) +
      P({ x: TOOL_NAME.x, y: TOOL_NAME.y, text: '3 bill-pay tools', tone: tone('tool') }) + P({ x: DB_NAME.x, y: DB_NAME.y, text: 'billpay.db', icon: 'database', tone: tone('db') });
    if (o.router) over += P({ x: POST_NAME.x, y: POST_NAME.y, text: 'Router', tone: hi.post ? 'violet' : 'plain' });
    return { links: links, ents: ents, over: over, c1: c1, c2: c2, m: m, d: d, a: a, l: l };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function inbound(F, lt, t0, kind) {  // the customer's message to your loop, through the router if there is one
    return F.c2 ? ride(F.c1.pts, lt, t0, .8, kind || 'req') + ride(F.c2.pts, lt, t0 + .8, .8, kind || 'req') : ride(F.c1.pts, lt, t0, 1.0, kind || 'req');
  }
  function outbound(F, lt, t0) { return F.c2 ? ride(F.c2.pts, lt, t0, .8, 'back', true) + ride(F.c1.pts, lt, t0 + .8, .8, 'back', true) : ride(F.c1.pts, lt, t0, 1.0, 'back', true); }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { hi: { user: lt < L[1], docs: lt >= L[1] && lt < L[2], app: lt >= L[2] } });
      var over = chat(ASK, 'ask', span(lt, L[0] + .4, L[1] + 4.0));
      over += pill(R(0), 'one search, with the whole question', 'sand', inA(lt, L[1] + .4));
      over += pill(R(1), 'found: the rule about retries', 'mint', inA(lt, L[1] + 2.4));
      over += chat('We do not retry a returned payment. [failed-payments.md#3]', 'good', inA(lt, L[1] + 4.0));
      over += pill(R(2), 'PAY-0043: never looked up', 'danger', inA(lt, L[2] + .4));
      over += pill(LOW, 'when is one search not enough?', 'ink', inA(lt, L[2] + 2.6));
      var pk = inbound(F, lt, L[0] + 2.0) + ride(F.d.pts, lt, L[1] + .6, .9, 'msg') + ride(F.d.pts, lt, L[1] + 1.5, .9, 'back', true) +
        ride(F.m.pts, lt, L[1] + 2.6, .8, 'msg') + ride(F.m.pts, lt, L[1] + 3.4, .8, 'back', true) + outbound(F, lt, L[1] + 4.0);
      return out(F, pk, over);
    },
    slip: function (lt, L) {
      var lib = lt >= L[2];   // the clerk becomes the reference librarian
      var c = D.Connect(Ds.pat, Ds.slip, { heads: 'end' }), s = D.Connect(Ds.slip, Ds.desk, { heads: 'end' }),
        p = D.Connect(Ds.pat, Ds.desk, { heads: 'both' }), k = D.Connect(Ds.desk, Ds.shelf, { heads: 'both' });
      var aS = 1 - inA(lt, L[2]);
      var links = (lib ? fade(p.svg, inA(lt, L[2])) : c.svg + s.svg) + k.svg;
      var ents = D.Shelf({ x: Ds.shelf.x, y: Ds.shelf.y, highlight: lt >= L[0] + 2.0 && lt < L[1] || lt >= L[2] + 2.0 && lt < L[3] }) +
        fade(D.Receipt({ x: Ds.slip.x, y: Ds.slip.y, lines: 2, total: 'top 4 matches', highlight: lt >= L[0] + .6 && lt < L[2] }), aS) +
        D.Person({ x: Ds.desk.x, y: Ds.desk.y, role: lib ? 'person' : 'agent', shirt: lib ? 'green' : undefined, face: 'left', highlight: lib && lt < L[3] }) +
        D.Person({ x: Ds.pat.x, y: Ds.pat.y, role: 'customer', face: 'right' });
      var over = P({ x: USER_NAME.x, y: USER_NAME.y, text: 'You', icon: 'user' }) + name(Ds.desk, lib ? 'Reference librarian' : 'Clerk', 'user', lib ? 'mint' : 'plain') +
        name(Ds.shelf, 'The library', null) + fade(P({ x: POST_NAME.x, y: POST_NAME.y, text: 'Request slip' }), aS);
      over += pill(TOP, 'a library help desk', 'sand', inA(lt, L[0]));
      over += pill(R(0), 'the clerk: the 4 best matches', 'sand', inA(lt, L[0] + 2.0));
      over += pill(R(1), 'the slip = your pipeline', 'violet', inA(lt, L[1]));
      over += fade(Say({ x: -60, y: -110, text: 'Your account, or the rules?', tone: 'good', tail: 'bl', max: 200 }), span(lt, L[2] + .6, L[3]));
      over += pill(R(2), 'asks, searches, goes back', 'mint', inA(lt, L[2] + 1.6));
      over += pill(R(3), 'the librarian = the agent', 'violet', inA(lt, L[3]));
      over += pill(LOW, 'search becomes a tool · the model decides how to use it', 'ink', inA(lt, L[3] + 2.6));
      var pk = ride(c.pts, lt, L[0] + .8, .8, 'req') + ride(s.pts, lt, L[0] + 1.6, .8, 'req') + ride(k.pts, lt, L[0] + 2.6, .9, 'msg') + ride(k.pts, lt, L[0] + 3.5, .9, 'back', true) +
        ride(p.pts, lt, L[2] + .2, .8, 'msg', true) + ride(k.pts, lt, L[2] + 2.2, .8, 'msg') + ride(k.pts, lt, L[2] + 3.0, .8, 'back', true) +
        ride(k.pts, lt, L[2] + 3.9, .8, 'msg') + ride(k.pts, lt, L[2] + 4.7, .8, 'back', true);
      return { links: links, ents: ents, packets: pk, over: over };
    },
    route: function (lt, L) {
      var route = lt < L[1] ? '' : lt < L[1] + 3.2 ? 'direct' : lt < L[2] ? 'docs' : lt < L[2] + 4.0 ? 'account' : 'docs';
      var F = floor(lt, { router: true, route: route, hi: { post: lt < L[1] + 6.0 || lt >= L[2] + 4.0, llm: lt >= L[0] + 1.6 && lt < L[1], docs: route === 'docs', tool: route === 'account' } });
      var over = pill(TOP, 'step 1: a router · one cheap model call', 'violet', inA(lt, L[0] + .4));
      over += pill(R(0), 'direct: a thank-you · no search', route === 'direct' ? 'violet' : 'plain', inA(lt, L[1]));
      over += pill(R(1), 'docs: the 2 search tools', route === 'docs' && lt < L[2] ? 'violet' : 'plain', inA(lt, L[1] + 3.2));
      over += pill(R(2), 'account: + the 3 bill-pay tools', route === 'account' ? 'violet' : 'plain', inA(lt, L[2]));
      over += pill(R(3), 'unsure? the router picks docs', 'sand', inA(lt, L[2] + 4.0));
      var pk = inbound(F, lt, L[0] + .6) + ride(F.m.pts, lt, L[0] + 2.2, .8, 'msg') + ride(F.m.pts, lt, L[0] + 3.0, .8, 'back', true) +
        ride(F.d.pts, lt, L[1] + 3.6, .9, 'msg') + ride(F.a.pts, lt, L[2] + .6, .9, 'msg');
      return out(F, pk, over);
    },
    hops: function (lt, L) {
      var F = floor(lt, { router: true, route: 'account', hi: { tool: lt >= L[0] + 2.0 && lt < L[1], db: lt >= L[0] + 3.0 && lt < L[1], docs: lt >= L[1] + 1.8 && lt < L[2], app: lt >= L[2] } });
      var over = chat(ASK, 'ask', span(lt, L[0] + .2, L[2]));
      over += pill(R(0), 'get_payment_status(PAY-0043)', 'violet', inA(lt, L[0] + 1.8));
      over += pill(R(1), 'status: FAILED', 'mint', inA(lt, L[1]));
      over += pill(R(2), 'now: search "returned payment"', 'violet', inA(lt, L[1] + 1.8));
      over += pill(R(3), 'one search: half the answer', 'sand', inA(lt, L[2] + 2.4));
      over += pill(LOW, 'multi-hop: one answer decides the next search', 'ink', inA(lt, L[2]));
      var pk = inbound(F, lt, L[0] + .2) + ride(F.m.pts, lt, L[0] + 1.8, .7, 'msg', true) + ride(F.a.pts, lt, L[0] + 2.4, .8, 'msg') +
        ride(F.l.pts, lt, L[0] + 3.2, .8, 'mine') + ride(F.l.pts, lt, L[1] - .4, .8, 'back', true) + ride(F.a.pts, lt, L[1] + .4, .8, 'back', true) +
        ride(F.d.pts, lt, L[1] + 2.0, .9, 'msg') + ride(F.d.pts, lt, L[1] + 2.9, .9, 'back', true);
      return out(F, pk, over);
    },
    weak: function (lt, L) {
      var F = floor(lt, { router: true, route: 'docs', hi: { docs: lt < L[1] || lt >= L[2] && lt < L[3] + 3.0, llm: lt >= L[3] && lt < L[3] + 1.6 } });
      var over = chat('query: who won the world cup', 'ask', span(lt, L[0] + .2, L[3] + 3.4));
      over += pill(R(0), 'best similarity 0.44: under 0.5', 'sand', inA(lt, L[0] + 2.4));
      over += pill(TOP, 'what does the tool hand back?', 'ink', span(lt, L[1], L[2]));
      over += pill(R(1), 'the 3 closest chunks?', 'sand', span(lt, L[1] + 2.0, L[2]));
      over += pill(R(1), 'nothing: a WEAK note, no chunks', 'danger', inA(lt, L[2]));
      over += pill(R(2), 'weak chunks only invite a guess', 'sand', inA(lt, L[2] + 2.4));
      over += pill(R(3), 'one retry · WEAK again: refuse', 'violet', inA(lt, L[3] + .6));
      over += chat('I don’t know based on the Acme BillPay docs.', 'good', inA(lt, L[3] + 3.4));
      var pk = inbound(F, lt, L[0] + .2) + ride(F.d.pts, lt, L[0] + 1.8, .9, 'msg') +
        ride(F.d.pts, lt, L[2] + .2, .9, 'poison', true) + ride(F.m.pts, lt, L[3] + .2, .7, 'msg') + ride(F.m.pts, lt, L[3] + .9, .7, 'back', true) +
        ride(F.d.pts, lt, L[3] + 1.6, .8, 'msg') + ride(F.d.pts, lt, L[3] + 2.4, .8, 'poison', true);
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var F = floor(lt, { router: true, route: 'account', hi: { llm: lt < L[1], app: lt >= L[1] && lt < L[2] } });
      var over = pill(TOP, 'before a reply leaves: is the evidence enough?', 'violet', inA(lt, L[0] + .4));
      over += pill(R(0), 'the checker: 1 extra model call', 'violet', inA(lt, L[0] + 1.8));
      over += pill(R(1), 'gate 2: every cited id was seen', 'mint', inA(lt, L[1]));
      over += pill(R(2), 'caps: 6 calls · 4 searches', 'sand', inA(lt, L[1] + 2.8));
      over += pill(R(3), 'cost: 2 to 4 × the input tokens', 'danger', inA(lt, L[2] + 1.0));
      over += pill(LOW, 'one study, with GPT-4o and Qwen3', 'sand', inA(lt, L[2] + 2.4));
      var pk = ride(F.m.pts, lt, L[0] + 1.8, .8, 'msg') + ride(F.m.pts, lt, L[0] + 2.6, .8, 'back', true) + outbound(F, lt, L[1] + .8);
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { router: true, route: lt < L[1] ? 'account' : 'docs', hi: { post: lt >= L[1] && lt < L[2], app: lt >= L[2] } });
      var over = pill(TOP, 'when is one search not enough?', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), 'the next step needs a result', 'mint', inA(lt, L[0] + 2.4));
      over += pill(R(1), 'questions about the account', 'mint', inA(lt, L[0] + 3.6));
      over += pill(R(2), 'send those to the agent', 'violet', inA(lt, L[1]));
      over += pill(R(3), 'doc questions: the fixed path', 'sand', inA(lt, L[1] + 2.4));
      over += pill(R(4), 'let your own numbers decide', 'mint', inA(lt, L[2]));
      over += pill(LOW, 'Next: the queries that the model writes', 'sand', inA(lt, L[2] + 2.0));
      var pk = ride(F.a.pts, lt, L[0] + 3.6, .9, 'msg') + inbound(F, lt, L[1] + .2, 'msg');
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
