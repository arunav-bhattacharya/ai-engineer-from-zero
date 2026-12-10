/* House 3D frames for "Tools for a new kind of client" (w08d2-shape).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', endpoints: 'One tool per endpoint', shape: 'Tools in the shape of the task', intern: 'The intern test',
    describe: 'The description', names: 'Names, and one trap', moral: 'The moral' };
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
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }  // left rail, beside the user
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function chat(text, tone, a, row) { return fade(Say({ x: 250, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function db(o) { return D.Cylinder({ x: o.x, y: o.y, mat: 'purple', icon: 'database' }); }
  function col(items, x, y0, lt) {  // a column of pills, each [text, tone, start]
    return items.map(function (it, i) { return fade(P({ x: x, y: y0 + i * 32, text: it[0], tone: it[1] }), inA(lt, it[2])); }).join('');
  }

  // layouts (top-face centres on grid nodes)
  var N = { mate: G.person(-168, -42), bot: G.model(-168, -42), page: G.form(-28, 28) };
  var I = { mate: G.person(-196, -14), card: G.form(-56, 56) };
  var Dz = { card: G.form(-112, 0), bot: G.model(56, 84) };
  var Nm = { bot: G.model(28, 28), t1: G.tool(-140, -56), t2: G.tool(-140, 112) };
  var Sy = { app: G.app(28, -14), user: G.person(154, -77), llm: G.model(154, 49), tool: G.tool(-196, 98), db: G.dot(-308, 42, 34) };
  var CALL = { x: 268, y: 170 }, RES = { x: -212, y: -30 };

  var S = {
    ask: function (lt, L) {
      var turned = lt >= L[3], from = turned ? N.bot : N.mate;
      var l = D.Connect(from, N.page, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = fade(D.Person({ x: N.mate.x, y: N.mate.y, role: 'staff', face: 'right', highlight: lt >= L[1] && lt < L[3] }), 1 - inA(lt, L[3])) +
        fade(D.Model({ x: N.bot.x, y: N.bot.y, highlight: true, glow: true }), inA(lt, L[3])) +
        D.Form({ x: N.page.x, y: N.page.y, title: 'Docs', highlight: lt >= L[3] });
      var over = name(N.page, turned ? 'Your tool' : 'Page of API docs', 'file', turned ? 'violet' : 'plain') +
        name(N.mate, turned ? 'The model' : 'New teammate', turned ? 'zap' : 'user', turned ? 'violet' : 'plain');
      over += rail('Why does a smart model pick the wrong tool?', 'ink', inA(lt, L[0]));
      over += col([['does what the page says', 'mint', L[2]], ['guesses when it is vague', 'sand', L[2] + 1.6], ['never asks', 'danger', L[2] + 3]], 220, -40, lt);
      over += rail('the teammate = the model · the page = your tool', 'violet', inA(lt, L[3]), 1);
      var pk = loop(l.pts, lt, L[1] + .6, L[3], 1.3, 'msg', true, 'rect') + loop(l.pts, lt, L[3] + .4, 99, 1.3, 'msg', true, 'rect');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    endpoints: function (lt, L) { return sys(lt, L, 'endpoints'); },
    shape: function (lt, L) { return sys(lt, L, 'shape'); },
    intern: function (lt, L) {
      var l = D.Connect(I.mate, I.card, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var bad = lt >= L[3] ? 'bad' : null;
      var ents = D.Person({ x: I.mate.x, y: I.mate.y, role: 'staff', face: 'right', highlight: lt >= L[2] && lt < L[4] }) +
        D.Form({ x: I.card.x, y: I.card.y, title: 'bills', rows: [{ label: 'Gets', mark: bad }, { label: 'user', mark: bad }, { label: 'q', mark: bad }], highlight: lt >= L[1] && lt < L[2] });
      var over = name(I.mate, 'New hire', 'user') + name(I.card, 'Tool definition', 'file');
      over += rail('the intern test', 'sand', inA(lt, L[0]));
      over += col([['"name": "bills"', 'violet', L[1]], ['"description": "Gets bills."', 'violet', L[1] + 1.6], ['"user", "q": string', 'violet', L[1] + 2.8]], 200, -60, lt);
      over += rail('Can a new hire use it from this alone?', 'ink', span(lt, L[2], L[4]), 1);
      over += fade(P({ x: I.mate.x, y: I.mate.y - 62, text: '?', tone: 'ink' }), span(lt, L[2], L[4]));
      over += col([['Which user?', 'danger', L[3] + .4], ['Which bills?', 'danger', L[3] + 1.2], ['When to use it?', 'danger', L[3] + 2], ['What comes back?', 'danger', L[3] + 3]], 200, 60, lt);
      over += rail('the answer goes into the tool', 'mint', inA(lt, L[4]), 1);
      var pk = loop(l.pts, lt, L[2] + .3, L[4], 1.3, 'msg', true, 'rect');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    describe: function (lt, L) {
      var l = D.Connect(Dz.card, Dz.bot, { variant: 'solid' });
      var mk = function (t) { return lt >= t ? 'ok' : null; };
      var ents = D.Form({ x: Dz.card.x, y: Dz.card.y, rows: [{ label: 'what', mark: mk(L[2] + .3) }, { label: 'when', mark: mk(L[2] + 1.6) },
        { label: 'not', mark: mk(L[2] + 2.8) }, { label: 'params', mark: mk(L[3]) }, { label: 'limits', mark: mk(L[3] + 2.2) }], highlight: lt < L[4] }) +
        D.Model({ x: Dz.bot.x, y: Dz.bot.y, mat: lt >= L[4] + 1 && lt < L[4] + 4 ? 'orange' : 'blue', glow: lt >= L[4] });
      var over = name(Dz.card, 'Description', 'file', 'violet') + name(Dz.bot, 'The model', 'zap');
      over += rail('the description: where you fix most tool problems', 'violet', inA(lt, L[0]));
      over += rail('"by far the most important factor in tool performance"', 'sand', inA(lt, L[1]), 1);
      over += col([['what it does', 'mint', L[2] + .3], ['when to use it', 'mint', L[2] + 1.6], ['when not, and what instead', 'mint', L[2] + 2.8],
        ['each parameter, with an example', 'mint', L[3]], ['limits: at most 10 bills', 'mint', L[3] + 2.2]], 236, -84, lt);
      over += fade(P({ x: Dz.bot.x, y: G.under(Dz.bot) + 30, text: 'search query + "2025"', tone: 'danger' }), span(lt, L[4] + 1, L[4] + 4));
      over += fade(P({ x: Dz.bot.x, y: G.under(Dz.bot) + 30, text: 'fixed by one sentence', tone: 'mint' }), inA(lt, L[4] + 4));
      var pk = loop(l.pts, lt, L[0] + .4, 99, 1.4, 'msg', false, 'rect');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    names: function (lt, L) {
      var a = D.Connect(Nm.bot, Nm.t1, { variant: 'solid' }), b = D.Connect(Nm.bot, Nm.t2, { variant: lt >= L[1] ? 'dashed' : 'solid' });
      var fixed = lt >= L[1];
      var ents = D.Tool({ x: Nm.t1.x, y: Nm.t1.y, highlight: lt < L[1] }) + D.Tool({ x: Nm.t2.x, y: Nm.t2.y, highlight: lt < L[1] }) +
        D.Model({ x: Nm.bot.x, y: Nm.bot.y, mat: lt < L[1] ? 'orange' : 'blue', glow: lt >= L[3] });
      var over = P({ x: Nm.t1.x - 30, y: G.under(Nm.t1), text: fixed ? 'slack_send_message' : 'send_message', tone: fixed ? 'mint' : 'danger' }) +
        name(Nm.t2, fixed ? 'billpay_send_message' : 'send_message', null, fixed ? 'mint' : 'danger') + name(Nm.bot, 'The model', 'zap');
      over += fade(P({ x: Nm.t1.x - 130, y: Nm.t1.y, text: 'Slack', tone: 'sand' }), inA(lt, L[0])) +
        fade(P({ x: Nm.t2.x - 130, y: Nm.t2.y, text: 'Bill pay', tone: 'sand' }), inA(lt, L[0]));
      over += fade(P({ x: Nm.bot.x, y: Nm.bot.y - 62, text: 'which one?', tone: 'ink' }), span(lt, L[0] + .6, L[1]));
      over += rail('put the service in the name', 'violet', inA(lt, L[1]));
      over += rail('user_id, never user', 'violet', inA(lt, L[2]), 1);
      over += fade(P({ x: 214, y: -4, text: lt >= L[4] ? 'reasoning: can cause a refusal' : 'reasoning: string', tone: 'danger' }), inA(lt, L[3]));
      over += fade(P({ x: 214, y: 28, text: 'explanation: string', tone: 'mint' }), inA(lt, L[4] + 1.2));
      var pk = lt < L[1] ? loop(a.pts, lt, L[0] + .4, L[1], 1.2, 'mine') + loop(b.pts, lt, L[0] + 1.2, L[1], 1.2, 'mine') : loop(a.pts, lt, L[1] + .4, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the bill helper, reused by three scenes: user -V-> app -U-> model, app -V-> tool -U-> bill data
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var c = D.Connect(Sy.user, Sy.app, { heads: 'both' }), m = D.Connect(Sy.app, Sy.llm, { heads: 'both' });
    var t1 = D.Connect(Sy.app, Sy.tool, { heads: 'both' }), d = D.Connect(Sy.tool, Sy.db, { heads: 'both' });
    var strain = k === 'endpoints' && on(3);
    var hiT = (k === 'endpoints' && during(1, 2)) || (k === 'shape' && during(1, 3)), hiL = (k === 'endpoints' && during(2)) || (k === 'moral' && during(0, 2));
    var ents = db(Sy.db) + D.Tool({ x: Sy.tool.x, y: Sy.tool.y, highlight: hiT }) +
      D.App({ x: Sy.app.x, y: Sy.app.y, highlight: k === 'moral' && on(2) }) +
      D.Model({ x: Sy.llm.x, y: Sy.llm.y, mat: strain ? 'orange' : 'blue', highlight: hiL, glow: hiL }) + D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'left' });
    var tname = k === 'endpoints' ? 'list_bills · get_bill' : 'billpay_find_bills';
    var over = name(Sy.db, 'Bills', 'database') + name(Sy.tool, tname, null, k === 'shape' && on(1) ? 'mint' : 'plain') + name(Sy.app, 'Your app', 'server') +
      name(Sy.llm, 'The model', 'zap') + name(Sy.user, 'User', 'user');
    var pk = '', links = c.svg + m.svg + t1.svg + d.svg;
    if (k === 'endpoints') {
      over += chat('What do I owe on my power bill?', 'ask', inA(lt, L[0]));
      over += railL('one tool per endpoint', 'violet', span(lt, L[1], L[4]));
      over += col([['list_bills()', 'violet', L[2]], ['get_bill(BILL-1001)', 'violet', L[2] + 1.6], ['get_bill(BILL-1002)', 'violet', L[2] + 2.4], ['get_bill(BILL-1003)', 'violet', L[2] + 3.2]], CALL.x, 92, lt);
      over += fade(P({ x: RES.x, y: RES.y, text: 'every row · long IDs · internal columns', tone: 'danger' }), inA(lt, L[3]));
      over += fade(P({ x: 280, y: 6, text: 'prompt: long', tone: 'danger' }), inA(lt, L[3] + 1));
      over += railL('wish: one call that does the whole job', 'mint', inA(lt, L[4]), 1);
      pk = ride(c.pts, lt, L[0], 1.0, 'req') + ride(m.pts, lt, L[1], 1.1, 'msg') + loop(m.pts, lt, L[2], L[4], 1.0, 'mine', true) +
        loop(t1.pts, lt, L[2] + .5, L[4], 1.0, 'mine') + loop(d.pts, lt, L[3], L[4], 0.9, 'msg', true, 'rect');
    }
    if (k === 'shape') {
      over += chat('What do I owe on my power bill?', 'ask', 1);
      over += railL('tools in the shape of the task', 'violet', span(lt, L[0], L[3]));
      over += fade(P({ x: CALL.x, y: CALL.y - 34, text: 'billpay_find_bills(payee, status)', tone: 'mint' }), inA(lt, L[1]));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'find_bills(power, UNPAID)', tone: 'violet' }), inA(lt, L[2]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'BILL-1001 · City Power · $84.20', tone: 'mint' }), inA(lt, L[2] + 2.2));
      over += chat('Your power bill is $84.20.', 'good', inA(lt, L[2] + 3.2), 1);
      over += railL('Anthropic: more tools, not always better results', 'sand', inA(lt, L[3]));
      over += railL('OpenAI: combine functions that run in sequence', 'sand', inA(lt, L[4]), 1);
      pk = ride(m.pts, lt, L[2], 1.0, 'mine', true) + ride(t1.pts, lt, L[2] + 1.0, 0.9, 'mine') + ride(d.pts, lt, L[2] + 1.9, 0.8, 'mine') +
        ride(d.pts, lt, L[2] + 2.7, 0.8, 'msg', true, 'rect') + ride(t1.pts, lt, L[2] + 3.5, 0.9, 'msg', true, 'rect') + ride(m.pts, lt, L[2] + 4.4, 1.0, 'msg', false, 'rect');
    }
    if (k === 'moral') {
      over += railL('Why does the model pick the wrong tool?', 'ink', span(lt, L[0], L[3]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'a vague page, so a guess', tone: 'sand' }), inA(lt, L[1]));
      over += col([['tools shaped like the task', 'mint', L[2]], ['clear names', 'mint', L[2] + 2.4], ['a description for a new hire', 'mint', L[2] + 3.4]], 290, 132, lt);
      over += railL('next: make wrong calls hard to write', 'sand', inA(lt, L[3]), 1);
      pk = loop(m.pts, lt, L[2], 99, 1.3, 'mine', true) + loop(t1.pts, lt, L[2] + .7, 99, 1.3, 'mine') + loop(m.pts, lt, L[2] + 1.4, 99, 1.3, 'msg', false, 'rect');
    }
    return { links: links, ents: ents, packets: pk, over: over };
  }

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
