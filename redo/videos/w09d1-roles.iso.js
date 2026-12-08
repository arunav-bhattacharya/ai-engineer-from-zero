/* House 3D frames for "Hosts, clients and servers: MCP as a standard plug" (w09d1-roles).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   One diamond for the whole video: three hosts around one centre (chat app -U-> centre, IDE -(-V)-> centre,
   teammate's agent -V-> centre), the bill-pay API down-right of the centre. The centre is "your 3 tools" before MCP
   and the MCP server (a power strip) after it. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', glue: 'Nine pieces of glue', copy: 'The obvious fix', strip: 'A power strip', call: 'Make a guess', name: 'Name it', guard: 'What MCP does not do', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function rail(text, tone, a, row) { return fade(P({ x: 100, y: row ? -156 : -188, text: text, tone: tone }), a); }  // clear of the model

  // the diamond (top-face centres on grid nodes)
  var A = { mid: G.tool(-28, 14), srv: G.socket(-28, 14, 4), chat: G.device(-224, -84), ide: G.app(168, -84), mate: G.person(-224, 112),
    api: G.server(168, 112, 40), llm: G.model(-112, -140), user: G.person(-364, -154) };
  var GL = { chat: G.docs(-126, -35), ide: G.docs(70, -35), mate: G.docs(-126, 63) };   // the glue, half-way along each link
  var X = 300, ROW = [12, 42, 72];                                                       // notes on the right, between the IDE and the API
  function note(text, tone, a, r) { return fade(P({ x: X, y: ROW[r], text: text, tone: tone }), a); }

  function hosts(lt, hi) {
    hi = hi || {};
    return D.Person({ x: A.mate.x, y: A.mate.y, role: 'bot', face: 'right', highlight: hi.mate }) +
      D.Device({ x: A.chat.x, y: A.chat.y, highlight: hi.chat }) + D.App({ x: A.ide.x, y: A.ide.y, highlight: hi.ide });
  }
  function hostNames(tone) {
    tone = tone || {};
    return name(A.chat, 'Chat app', 'zap', tone.chat) + name(A.ide, 'IDE assistant', 'server', tone.ide) + name(A.mate, "Teammate's agent", 'user', tone.mate);
  }
  function plugs(lt) {  // links from each host into the centre
    return { c: D.Connect(A.chat, A.srv, { heads: 'both' }), i: D.Connect(A.ide, A.srv, { heads: 'both' }), m: D.Connect(A.mate, A.srv, { heads: 'both' }) };
  }

  var S = {
    ask: function (lt, L) {
      var ents = D.Tool({ x: A.mid.x, y: A.mid.y, highlight: lt < L[1] }) +
        fade(D.Device({ x: A.chat.x, y: A.chat.y }), inA(lt, L[1])) + fade(D.App({ x: A.ide.x, y: A.ide.y }), inA(lt, L[2] + .9)) +
        fade(D.Person({ x: A.mate.x, y: A.mate.y, role: 'bot', face: 'right' }), inA(lt, L[2] + 1.8));
      var over = name(A.mid, 'Your 3 tools', 'file', 'mint') +
        fade(name(A.chat, 'Chat app', 'zap'), inA(lt, L[2])) + fade(name(A.ide, 'IDE assistant', 'server'), inA(lt, L[2] + .9)) + fade(name(A.mate, "Teammate's agent", 'user'), inA(lt, L[2] + 1.8));
      over += rail('one agent · three tools (Week 8)', 'sand', span(lt, L[0], L[1]));
      over += rail('three more apps want the same tools', 'sand', span(lt, L[1], L[3]));
      over += rail('How much glue code do you write?', 'ink', inA(lt, L[3]), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    glue: function (lt, L) {
      var on = lt >= L[2];
      var links = on ? D.Connect(A.chat, GL.chat, { variant: 'dashed' }).svg + D.Connect(GL.chat, A.mid, { variant: 'dashed' }).svg +
        D.Connect(A.ide, GL.ide, { variant: 'dashed' }).svg + D.Connect(GL.ide, A.mid, { variant: 'dashed' }).svg +
        D.Connect(A.mate, GL.mate, { variant: 'dashed' }).svg + D.Connect(GL.mate, A.mid, { variant: 'dashed' }).svg : '';
      var ents = D.Tool({ x: A.mid.x, y: A.mid.y }) + hosts(lt, { chat: lt >= L[1] && lt < L[2] });
      ents += fade(D.Docs({ x: GL.chat.x, y: GL.chat.y, count: 3 }), inA(lt, L[2])) + fade(D.Docs({ x: GL.ide.x, y: GL.ide.y, count: 3 }), inA(lt, L[2] + .5)) +
        fade(D.Docs({ x: GL.mate.x, y: GL.mate.y, count: 3 }), inA(lt, L[2] + 1));
      var over = hostNames() + name(A.mid, 'Your 3 tools', 'file', 'mint');
      over += rail('the schemas and the code live in one program', 'sand', span(lt, L[0], L[1]));
      over += fade(P({ x: A.chat.x + 40, y: A.chat.y - 92, text: 'its own way to call a tool', tone: 'violet' }), span(lt, L[1], L[2]));
      over += fade(name(GL.chat, 'glue × 3', null, 'danger'), inA(lt, L[2]));
      over += fade(name(GL.ide, 'glue × 3', null, 'danger'), inA(lt, L[2] + .5));
      over += fade(name(GL.mate, 'glue × 3', null, 'danger'), inA(lt, L[2] + 1));
      over += rail('3 apps × 3 tools = 9 pieces of glue', 'danger', inA(lt, L[3]));
      over += note('every new app: 3 more', 'sand', inA(lt, L[4]), 1);
      return { links: links, ents: ents, packets: '', over: over };
    },
    copy: function (lt, L) {
      var bug = lt >= L[2] && lt < L[4];
      var cp = function (o, d) { return fade(D.Tool({ x: o.x, y: o.y, mat: bug ? 'orange' : 'green', highlight: bug }), inA(lt, L[0] + d)); };
      var ents = hosts(lt) + cp(GL.chat, 0) + cp(GL.ide, .4) + cp(GL.mate, .8);
      var over = hostNames();
      over += fade(name(GL.chat, 'copy 1', null, bug ? 'danger' : 'plain'), inA(lt, L[0]));
      over += fade(name(GL.ide, 'copy 2', null, bug ? 'danger' : 'plain'), inA(lt, L[0] + .4));
      over += fade(name(GL.mate, 'copy 3', null, bug ? 'danger' : 'plain'), inA(lt, L[0] + .8));
      over += rail('copy the tool code into each app', 'sand', span(lt, L[0], L[2]));
      over += rail('1 bug fix = 3 releases by 3 teams', 'danger', inA(lt, L[2]));
      over += note('a 4th app: 3 more copies', 'danger', inA(lt, L[3]), 1);
      over += rail('Well. Not the fix we wanted.', 'ink', inA(lt, L[4]), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    strip: function (lt, L) {
      var p = plugs(lt), n = lt >= L[5] ? 3 : 0;
      var links = n ? p.c.svg + p.i.svg + p.m.svg : '';
      var ents = hosts(lt, { chat: lt >= L[5] && lt < L[6] }) + D.Socket({ x: A.srv.x, y: A.srv.y, ports: 4, plugged: lt >= L[1] ? (lt >= L[5] ? [0, 1, 2] : [0]) : [], highlight: lt >= L[3] && lt < L[5] });
      ents += fade(D.Model({ x: A.llm.x, y: A.llm.y, glow: lt >= L[6] }), inA(lt, L[6]));
      var over = hostNames() + name(A.srv, 'Power strip', 'zap', lt >= L[3] ? 'mint' : 'plain');
      over += rail('one socket shape: any plug fits', 'sand', span(lt, L[1], L[2]));
      over += note('strip = MCP server', 'violet', inA(lt, L[3]), 0);
      over += note('socket shape = protocol', 'violet', inA(lt, L[4]), 1);
      over += note('plug = client · device = host', 'violet', inA(lt, L[5]), 2);
      over += fade(P({ x: A.llm.x + 120, y: A.llm.y - 26, text: 'a model reads the text', tone: 'danger' }), inA(lt, L[6] + 2));
      var pk = n ? loop(p.c.pts, lt, L[6] + 1, 99, 1.4, 'msg', true, 'rect') : '';
      if (lt >= L[6]) { var cm = D.Connect(A.chat, A.llm, { heads: 'both' }); links += cm.svg; pk += loop(cm.pts, lt, L[6] + 2.4, 99, 1.2, 'msg', false, 'rect'); }
      return { links: links, ents: ents, packets: pk, over: over };
    },
    call: function (lt, L) { return sys(lt, L, 'call'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    guard: function (lt, L) { return sys(lt, L, 'guard'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the real setup, reused by the last four scenes: user -U-> chat app -V-> model, three hosts plugged into the server
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var p = plugs(lt), uc = D.Connect(A.user, A.chat, { heads: 'both' }), cm = D.Connect(A.chat, A.llm, { heads: 'both' });
    var api = k === 'guard' || k === 'moral', sa = D.Connect(A.srv, A.api, { heads: 'both' });
    var links = uc.svg + cm.svg + p.c.svg + p.i.svg + p.m.svg + (api ? sa.svg : '');
    var hiS = (k === 'call' && during(4, 5)) || (k === 'name' && during(3, 4)), hiC = (k === 'name' && during(1, 2)), hiM = (k === 'call' && (during(1, 2) || during(3, 4)));
    var ents = (api ? D.Server({ x: A.api.x, y: A.api.y, units: 2, mat: 'blue', highlight: k === 'guard' && during(1, 2) }) : '') +
      D.Person({ x: A.mate.x, y: A.mate.y, role: 'bot', face: 'right' }) +
      D.Socket({ x: A.srv.x, y: A.srv.y, ports: 4, plugged: [0, 1, 2], highlight: hiS }) +
      D.Device({ x: A.chat.x, y: A.chat.y, highlight: hiC }) + D.Model({ x: A.llm.x, y: A.llm.y, highlight: hiM, glow: hiM }) +
      D.App({ x: A.ide.x, y: A.ide.y }) + D.Person({ x: A.user.x, y: A.user.y, role: 'customer', face: 'right' });
    var over = hostNames({ chat: hiC ? 'mint' : 'plain' }) + name(A.srv, 'MCP server', 'zap', hiS ? 'mint' : 'plain') + P({ x: A.llm.x + 72, y: A.llm.y - 8, text: 'Model', icon: 'zap' }) + name(A.user, 'User', 'user') +
      (api ? name(A.api, 'Bill-pay API', 'database') : '');
    var pk = '', mid = G.pathMid(p.c.pts), LP = { x: mid[0] + 92, y: mid[1] - 26 };  // link labels, above the chat-to-server link
    if (k === 'call') {
      over += fade(Say({ x: 84, y: -186, text: 'What is the late fee if I pay 5 days late?', tone: 'ask', tail: 'bl', max: 220 }), inA(lt, L[0]));
      over += fade(P({ x: A.llm.x, y: A.llm.y - 44, text: '?', tone: 'ink' }), span(lt, L[1], L[2]));
      over += fade(P({ x: LP.x, y: LP.y, text: 'tools/list', tone: 'violet' }), span(lt, L[2], L[4]));
      over += fade(P({ x: A.llm.x + 150, y: A.llm.y + 30, text: 'late_fee(days_late = 5)', tone: 'violet' }), inA(lt, L[3]));
      over += fade(P({ x: LP.x, y: LP.y, text: 'tools/call · id 7', tone: 'violet' }), span(lt, L[4], L[5]));
      over += fade(P({ x: LP.x, y: LP.y, text: 'result · id 7 · 25.0', tone: 'mint' }), inA(lt, L[5]));
      over += fade(Say({ x: X, y: ROW[1], text: 'The fee is $25.', tone: 'good', tail: 'bl' }), inA(lt, L[5] + 1.6));
      pk = ride(uc.pts, lt, L[0] + .3, 1.2, 'req') + ride(p.c.pts, lt, L[2] + .2, 1.1, 'mine') + ride(p.c.pts, lt, L[2] + 1.3, 1.1, 'msg', true, 'rect') +
        ride(cm.pts, lt, L[2] + 2.4, 1.0, 'msg', false, 'rect') + ride(cm.pts, lt, L[3] + .2, 1.1, 'mine', true) + loop(p.c.pts, lt, L[4] + .2, L[5], 1.2, 'mine') +
        ride(p.c.pts, lt, L[5] + .1, 1.1, 'msg', true, 'rect') + ride(cm.pts, lt, L[5] + 1.2, 1.0, 'msg', false, 'rect') + ride(uc.pts, lt, L[5] + 2.2, 1.0, 'back', true);
    }
    if (k === 'name') {
      over += note('host: the model + the chat', 'violet', inA(lt, L[1]), 0);
      over += note('client: one per server', 'violet', inA(lt, L[2]), 1);
      over += note('server: tools, data, prompts', 'violet', inA(lt, L[3]), 2);
      pk = loop(p.c.pts, lt, L[2], L[3] + 1, 1.3, 'mine') + loop(p.i.pts, lt, L[4], 99, 1.3, 'mine') + loop(p.m.pts, lt, L[4] + .4, 99, 1.3, 'mine');
    }
    if (k === 'guard') {
      over += rail('What does MCP not do?', 'ink', span(lt, L[0], L[1]));
      over += note('your API stays where it is', 'mint', inA(lt, L[1]), 1);
      over += rail('MCP cannot enforce security by itself', 'danger', inA(lt, L[2]));
      over += note('vet it · keep your checks', 'violet', inA(lt, L[3]), 2);
      pk = loop(sa.pts, lt, L[1], 99, 1.3, 'mine') + (on(2) ? loop(p.c.pts, lt, L[2], 99, 1.3, 'poison', true, 'rect') : '');
    }
    if (k === 'moral') {
      over += rail('How much glue do you write?', 'ink', span(lt, L[0], L[1]));
      over += rail('One server. Every host plugs in the same way.', 'mint', inA(lt, L[1]));
      over += note('model → host · client → server', 'violet', inA(lt, L[2]), 1);
      over += note('next: what a server offers', 'sand', inA(lt, L[3]), 2);
      pk = loop(p.c.pts, lt, L[1], 99, 1.3, 'mine') + loop(p.i.pts, lt, L[1] + .4, 99, 1.3, 'mine') + loop(p.m.pts, lt, L[1] + .8, 99, 1.3, 'mine') + loop(sa.pts, lt, L[1] + 1.2, 99, 1.3, 'msg', false, 'rect');
    }
    return { links: links, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Host', 'Client', 'Server'].map(function (w, i) {
      var lit = lt >= L[i + 1]; return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
