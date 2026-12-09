/* House 3D frames for "What the agent can touch" (w14d3-access).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question: the agent -V-> the payments API, the agent -U-> the database, every API key beside it. A payments API
   gateway: partner A -U-> the gateway <-V- partner B, the gateway -V-> payments and -U-> the database. The obvious plan:
   the agent -V-> an unrelated file with a token, the agent -U-> the production volume (PocketOS, The Register, 2026). The
   hotel: front desk -V-> the master key (a safe), front desk -U-> a key card -V-> your room, -U-> the gym, -(-V)-> other
   rooms. Least privilege: the credentials -U-> the tool gateway <-V- the agent, the gateway -V-> read tools and -U-> write
   tools. Rule of Two (Meta, 2025; Simon Willison): the web -U-> the agent <-V- private data, the agent -V-> payments, the
   agent -U-> a person who approves. Limits: the agent -V-> the gateway -U-> a load balancer -V-> and -U-> two MCP servers. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'One strong token?', analogy: 'The key card', name: 'Least privilege', predict: 'Make a guess', guard: 'Two more points', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, gap) {
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  var RED = ['#e06666', '#e06666', '#e06666'];

  // layouts (top-face centres on grid nodes)
  var A = { bot: G.person(-168, 28), api: G.app(-56, -28), db: G.server(-56, 84), key: G.key(-252, -14) };
  var F = { pa: G.person(-280, -28), pb: G.person(-280, 84), gw: G.gate(-168, 28), pay: G.app(-56, -28), db: G.server(-56, 84) };
  var B = { bot: G.person(-168, 28), file: G.docs(-56, -28), vol: G.server(-56, 84), key: G.key(-252, -14) };
  var H = { desk: G.person(-280, -28), safe: G.vault(-168, -84), card: G.key(-168, 28), room: G.gate(-56, -28), gym: G.gate(-56, 84), other: G.gate(-280, 84) };
  var N = { safe: G.vault(-280, -84), bot: G.person(-280, 28), gw: G.gate(-168, -28), read: G.tool(-56, -84), write: G.tool(-56, 28) };
  var T = { web: G.globe(-280, -28), safe: G.vault(-280, 84), bot: G.person(-168, 28), pay: G.app(-56, -28), who: G.person(-56, 84) };
  var Z = { bot: G.person(-280, 28), gw: G.gate(-168, -28), lb: G.signpost(-56, 28), s1: G.server(56, -28), s2: G.server(56, 84) };

  function least(lt, hi, o) {  // the tool gateway with least privilege (name and moral)
    o = o || {};
    var Lk = { sg: D.Connect(N.safe, N.gw, { variant: 'solid' }), bg: D.Connect(N.bot, N.gw, { variant: 'solid' }),
      gr: D.Connect(N.gw, N.read, { variant: 'solid' }), gw: D.Connect(N.gw, N.write, { variant: 'solid' }) };
    var ents = D.Vault({ x: N.safe.x, y: N.safe.y, highlight: hi.safe }) + D.Person({ x: N.bot.x, y: N.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      D.Gate({ x: N.gw.x, y: N.gw.y, state: 'open', highlight: hi.gw }) + D.Tool({ x: N.read.x, y: N.read.y, mat: 'blue', highlight: hi.read }) +
      D.Tool({ x: N.write.x, y: N.write.y, mat: 'orange', highlight: hi.write });
    var over = above(N.safe, 'credentials: tenant A', hi.safe ? 'mint' : 'plain', 40) + name(N.bot, 'agent') +
      P({ x: N.gw.x + 4, y: G.under(N.gw) + 4, text: 'tool gateway', tone: hi.gw ? 'mint' : 'plain' }) +
      above(N.read, 'read tools', hi.read ? 'mint' : 'plain', 34) + name(N.write, 'write tools', hi.write ? 'mint' : 'plain');
    return { L: Lk, links: links(Lk), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ba: D.Connect(A.bot, A.api, { variant: 'solid' }), bd: D.Connect(A.bot, A.db, { variant: 'solid' }) };
      var ents = D.Person({ x: A.bot.x, y: A.bot.y, role: 'bot', face: 'right', highlight: on(1) && !on(2) }) +
        D.App({ x: A.api.x, y: A.api.y }) + D.Server({ x: A.db.x, y: A.db.y }) +
        fade(D.Key({ x: A.key.x, y: A.key.y, highlight: on(2) }), inA(lt, L[1] + .4));
      var over = name(A.bot, 'agent') + above(A.api, 'payments API', 'plain', 44) + name(A.db, 'database') +
        fade(P({ x: A.key.x, y: A.key.y - 30, text: 'every API key', tone: on(2) ? 'danger' : 'sand' }), inA(lt, L[1] + .8));
      over += rail('What can the agent touch?', 'ink', inA(lt, .3));
      over += rail('Is that safe?', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(Lk.ba.pts, lt, .6, 99, 1.1, 'req', false, .7) + loop(Lk.bd.pts, lt, 1.2, 99, 1.1, 'req', false, .7);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ag: D.Connect(F.pa, F.gw, { variant: 'solid' }), bg: D.Connect(F.pb, F.gw, { variant: 'solid' }),
        gp: D.Connect(F.gw, F.pay, { variant: 'solid' }), gd: D.Connect(F.gw, F.db, { variant: on(2) ? 'dashed' : 'solid' }) };
      var ents = D.Person({ x: F.pa.x, y: F.pa.y, role: 'person', face: 'right', hold: 'laptop' }) + D.Person({ x: F.pb.x, y: F.pb.y, role: 'engineer', face: 'right', hold: 'laptop' }) +
        D.Gate({ x: F.gw.x, y: F.gw.y, state: 'open', highlight: on(1) && !on(2) || lt >= L[2] + 3 }) + D.App({ x: F.pay.x, y: F.pay.y }) +
        D.Server({ x: F.db.x, y: F.db.y, highlight: on(2) && lt < L[2] + 3 });
      var over = above(F.pa, 'partner A', 'plain', 52) + name(F.pb, 'partner B') + P({ x: F.gw.x + 4, y: G.under(F.gw) + 4, text: 'API gateway', tone: 'plain' }) +
        above(F.pay, 'payments', 'plain', 44) + name(F.db, on(2) ? 'database: master key inside' : 'database', on(2) ? 'sand' : 'plain');
      over += rail('What you know: an API gateway', 'ink', inA(lt, .3));
      over += col([['its own key', 'mint'], ['its own routes', 'mint'], ['its own rate limit', 'mint']], 250, -64, lt, L[1] + .3, 1);
      over += rail('The gateway checks every call', 'violet', inA(lt, L[2] + 3), 1);
      var pk = loop(Lk.ag.pts, lt, .6, 99, 1.1, 'req', false, .9) + loop(Lk.bg.pts, lt, 1.2, 99, 1.1, 'mine', false, .9) +
        loop(Lk.gp.pts, lt, 1.7, 99, 1.1, 'req', false, .9);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var gone = on(2);
      var Lk = { bf: on(1) ? D.Connect(B.bot, B.file, { variant: 'solid' }) : null, bv: D.Connect(B.bot, B.vol, { variant: gone ? 'cut' : 'solid' }) };
      var ents = D.Person({ x: B.bot.x, y: B.bot.y, role: 'bot', face: 'right', highlight: on(1) && !gone }) +
        fade(D.Key({ x: B.key.x, y: B.key.y }), span(lt, .4, L[1])) +
        fade(D.Docs({ x: B.file.x, y: B.file.y, highlight: on(1) && !gone }), inA(lt, L[1])) +
        D.Server({ x: B.vol.x, y: B.vol.y, leds: gone ? RED : null, dim: gone && lt >= L[2] + 1.2 });
      var over = name(B.bot, on(1) ? 'coding agent' : 'agent') + name(B.vol, 'production volume', gone ? 'danger' : 'plain') +
        fade(P({ x: B.key.x, y: B.key.y - 30, text: 'one strong token', tone: 'sand' }), span(lt, .6, L[1])) +
        fade(above(B.file, 'an unrelated file', 'plain', 34), inA(lt, L[1] + .3)) +
        fade(P({ x: B.file.x, y: B.file.y - 60, text: 'a token with too much access', tone: 'danger' }), inA(lt, L[1] + 3.6));
      over += rail(on(1) ? 'PocketOS' : 'The obvious plan: one token for every tool', on(1) ? 'ink' : 'sand', inA(lt, .3));
      over += col([['about nine seconds', 'danger'], ['backups: on the same volume', 'danger']], 250, -64, lt, L[2] + 1, 2.6);
      over += rail('The token allowed it, so the agent did it', 'violet', inA(lt, L[3] + .3), 1);
      over += fade(P({ x: 250, y: 18, text: 'a token scoped to the task', tone: 'mint' }), inA(lt, L[3] + 3));
      var pk = (Lk.bf ? loop(Lk.bf.pts, lt, L[1] + 1, L[2], 1.1, 'req', false, .6) : '') + loop(Lk.bv.pts, lt, .6, L[1], 1.1, 'req', false, .7) +
        loop(Lk.bv.pts, lt, L[1] + 4.5, L[2] + 1, .9, 'poison', false, .3);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ds: D.Connect(H.desk, H.safe, { variant: 'dashed' }), dc: D.Connect(H.desk, H.card, { variant: on(1) ? 'solid' : 'dashed' }),
        cr: D.Connect(H.card, H.room, { variant: on(1) ? 'solid' : 'dashed' }), cg: D.Connect(H.card, H.gym, { variant: on(1) ? 'solid' : 'dashed' }),
        co: D.Connect(H.card, H.other, { variant: 'cut' }) };
      var ents = D.Person({ x: H.desk.x, y: H.desk.y, role: 'person', face: 'right', highlight: on(3) && lt < L[3] + 2.6 }) +
        D.Vault({ x: H.safe.x, y: H.safe.y, highlight: on(2) && !on(3) }) +
        D.Key({ x: H.card.x, y: H.card.y, mat: 'blue', highlight: on(1) && !on(2) || on(3) && lt >= L[3] + 2.6 && lt < L[3] + 5.4 }) +
        D.Gate({ x: H.room.x, y: H.room.y, state: on(1) ? 'open' : 'closed', highlight: on(3) && lt >= L[3] + 5.4 }) +
        D.Gate({ x: H.gym.x, y: H.gym.y, state: on(1) ? 'open' : 'closed', highlight: on(3) && lt >= L[3] + 5.4 }) +
        D.Gate({ x: H.other.x, y: H.other.y, state: 'closed' });
      var over = above(H.desk, 'front desk', 'plain', 52) + above(H.safe, 'master key', on(2) ? 'sand' : 'plain', 40) +
        P({ x: H.card.x, y: G.under(H.card) + 2, text: 'key card', tone: on(1) ? 'mint' : 'plain' }) + above(H.room, 'your room', 'plain', 48) +
        name(H.gym, 'the gym') + name(H.other, 'other rooms');
      over += rail('A hotel', 'ink', span(lt, .3, L[4]));
      over += fade(P({ x: 250, y: -98, text: 'your nights only', tone: 'sand' }), span(lt, L[1] + 3, L[3]));
      over += col([['front desk = tool gateway', 'violet'], ['key card = a credential for one tenant', 'violet'], ['doors it opens = the allow list', 'violet']], 250, -64, lt, L[3] + .3, 2.6);
      over += rail('Where it breaks: text can steer an agent', 'danger', inA(lt, L[4] + .3));
      var pk = ride(Lk.dc.pts, lt, L[1] + .2, 1, 'mine') + loop(Lk.cr.pts, lt, L[1] + 1.4, L[2], 1, 'req', false, .6) + loop(Lk.cg.pts, lt, L[1] + 2, L[2], 1, 'req', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = on(2) ? Math.floor((lt - L[2]) / 2.3) : -1;
      var hi = on(2) ? { safe: k === 0, bot: k === 1, read: k === 2, write: k === 2 || k === 3, gw: k >= 4 } : on(1) ? { gw: true } : {};
      var c = least(lt, hi);
      var over = c.over + rail('Least privilege: only the access each part needs', 'violet', inA(lt, .3));
      over += col([['credentials: one tenant, never shared', 'mint'], ['an allow list for each agent', 'mint'], ['read and write tools apart', 'mint'], ['a rate limit for each tool', 'mint']], 250, -64, lt, L[2] + .3, 2.3);
      over += rail('One front door for all tool calls', 'ink', inA(lt, L[1] + .3), 1);
      var pk = loop(c.L.bg.pts, lt, L[1] + .2, 99, 1.1, 'req', false, .7) + loop(c.L.gr.pts, lt, L[1] + 1.2, 99, 1.1, 'req', false, .9) + loop(c.L.gw.pts, lt, L[1] + 1.8, 99, 1.1, 'mine', false, 1.3);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var two = on(4);
      var Lk = { wb: D.Connect(T.web, T.bot, { variant: two ? 'cut' : 'solid' }), sb: D.Connect(T.safe, T.bot, { variant: 'solid' }), bp: D.Connect(T.bot, T.pay, { variant: 'solid' }),
        bw: two ? D.Connect(T.bot, T.who, { variant: 'dashed' }) : null };
      var ents = D.Globe({ x: T.web.x, y: T.web.y, highlight: on(2) && lt < L[2] + 1.4, dim: two }) +
        D.Vault({ x: T.safe.x, y: T.safe.y, highlight: two || on(2) && lt >= L[2] + 1.4 && lt < L[2] + 3.2 }) +
        D.Person({ x: T.bot.x, y: T.bot.y, role: 'bot', face: 'right' }) +
        D.App({ x: T.pay.x, y: T.pay.y, highlight: two || on(2) && lt >= L[2] + 3.2 && !on(3) }) +
        fade(D.Person({ x: T.who.x, y: T.who.y, role: 'engineer', face: 'left' }), inA(lt, L[4] + 3.4));
      var over = above(T.web, '1: untrusted input', on(2) ? (two ? 'plain' : 'danger') : 'plain', 40) + name(T.safe, '2: sensitive data', two ? 'mint' : 'plain') +
        name(T.bot, 'bill pay agent') + above(T.pay, '3: change state', two ? 'mint' : 'plain', 44) +
        fade(name(T.who, 'a person approves each write', 'mint'), inA(lt, L[4] + 3.6));
      over += rail('Prompt injection: text that overrides your instructions', 'danger', span(lt, .3, L[1]));
      over += rail('Rule of Two: at most two of three', 'violet', inA(lt, L[1] + .3));
      over += rail('Make a guess: which two does it need?', 'sand', span(lt, L[3] + .3, L[4]), 1);
      over += rail('Trusted input only, or a person approves', 'mint', inA(lt, L[4] + 2), 1);
      over += fade(P({ x: 250, y: 52, text: 'Willison: the lethal trifecta', tone: 'violet' }), inA(lt, L[5] + .3));
      var pk = loop(Lk.wb.pts, lt, .5, L[1], 1.1, 'poison', false, .5) + (two ? '' : loop(Lk.wb.pts, lt, L[2] + .2, L[3], 1.1, 'poison', false, .8)) +
        loop(Lk.sb.pts, lt, L[2] + 1.6, 99, 1.1, 'mine', false, .9) + loop(Lk.bp.pts, lt, L[2] + 3.4, 99, 1.1, 'req', false, .9) +
        (Lk.bw ? loop(Lk.bw.pts, lt, L[4] + 3.8, 99, 1.1, 'msg', false, 1.2) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var mcp = on(2);
      var Lk = { bg: D.Connect(Z.bot, Z.gw, { variant: 'solid' }), gl: mcp ? D.Connect(Z.gw, Z.lb, { variant: 'solid' }) : null,
        l1: mcp ? D.Connect(Z.lb, Z.s1, { variant: 'solid' }) : null, l2: mcp ? D.Connect(Z.lb, Z.s2, { variant: 'solid' }) : null };
      var rr = on(3) ? Math.floor((lt - L[3]) / 1.6) % 2 : -1;
      var ents = D.Person({ x: Z.bot.x, y: Z.bot.y, role: 'bot', face: 'right' }) +
        D.Gate({ x: Z.gw.x, y: Z.gw.y, state: on(1) && !mcp ? 'closed' : 'open', highlight: on(1) && !mcp }) +
        fade(D.Signpost({ x: Z.lb.x, y: Z.lb.y, arms: [{ dir: 'V', label: 'one', on: rr === 0 }, { dir: 'U', label: 'two', on: rr === 1 }] }), inA(lt, L[2])) +
        fade(D.Server({ x: Z.s1.x, y: Z.s1.y, highlight: rr === 0 }), inA(lt, L[2] + .2)) + fade(D.Server({ x: Z.s2.x, y: Z.s2.y, highlight: rr === 1 }), inA(lt, L[2] + .4));
      var over = name(Z.bot, 'agent') + P({ x: Z.gw.x + 4, y: G.under(Z.gw) + 4, text: 'tool gateway', tone: 'plain' });
      over += rail('Two more points for the design round', 'ink', span(lt, .3, L[2]));
      over += fade(above(Z.gw, 'blocked', 'danger', 56), span(lt, L[1] + 1.6, L[2]));
      over += rail('The gateway limits the damage', 'violet', span(lt, L[1] + .3, L[2]), 1);
      over += rail('MCP: one standard way to give tools to agents', 'ink', inA(lt, L[2] + .3));
      over += fade(name(Z.lb, 'load balancer'), inA(lt, L[2] + .6)) + fade(above(Z.s1, 'MCP server', 'plain', 60), inA(lt, L[2] + .8)) + fade(name(Z.s2, 'MCP server'), inA(lt, L[2] + .8));
      over += col([['no handshake', 'mint'], ['no session ID', 'mint'], ['any request, any server', 'violet']], 270, 52, lt, L[3] + .3, 1.6);
      var pk = loop(Lk.bg.pts, lt, .6, L[1] + 3, 1.1, on(1) ? 'poison' : 'req', false, .6) +
        (Lk.gl ? loop(Lk.gl.pts, lt, L[2] + .6, 99, 1, 'req', false, .6) : '') +
        (rr === 0 ? loop(Lk.l1.pts, lt, L[3], 99, 1.1, 'req', false, 2.1) : '') + (rr === 1 ? loop(Lk.l2.pts, lt, L[3] + 1.6, 99, 1.1, 'req', false, 2.1) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = least(lt, on(1) ? { gw: true, safe: true } : {});
      var over = c.over + rail('Do you give the agent the key of every tool?', 'violet', span(lt, .3, L[2]));
      over += col([['no raw credentials in the agent', 'mint'], ['one front door checks every call', 'mint']], 250, -64, lt, L[1] + .3, 2.2);
      over += rail('Give each agent the smallest key that does the job', 'ink', inA(lt, L[2] + .3));
      over += fade(P({ x: 0, y: 182, text: 'next: Concept drill', tone: 'sand' }), inA(lt, L[3] + .3));
      var pk = loop(c.L.bg.pts, lt, .6, 99, 1.1, 'req', false, .7) + loop(c.L.gr.pts, lt, 1.4, 99, 1.1, 'req', false, .9);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
