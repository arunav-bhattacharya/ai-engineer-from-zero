/* House 3D frames for "What the model sees, and why more can hurt" (w04d4-hurt).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'One good call', more: 'The obvious fix', judge: 'A judge and a packet', bury: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }  // the rail, left of the chat column
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // Chat: one column at the top right, run 1 over run 2
  function chat(text, tone, a, row) { return fade(Say({ x: 210, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function col(i, text, tone, a) { return note(-268, -150 + i * 28, text, tone, a); }  // a column on the left

  // layouts (top-face centres on grid nodes)
  var Q = { shelf: G.shelf(-140, -14), llm: G.model(140, 56) };
  var J = { judge: G.person(0, 28), thin: G.docs(-140, 98), box: G.shelf(140, 98) };
  var E = { cust: G.person(-140, -56), docs: G.docs(-112, 70), shelf: G.shelf(-112, 70), app: G.app(0, 14), llm: G.model(140, 84), tool: G.tool(140, -56), glass: G.hourglass(280, 56) };
  var ASK = { x: -40, y: -150 };

  var S = {
    ask: function (lt, L) {
      var ents = D.Model({ x: Q.llm.x, y: Q.llm.y, highlight: lt < L[1] }) + fade(D.Shelf({ x: Q.shelf.x, y: Q.shelf.y, highlight: lt >= L[1] }), inA(lt, L[1]));
      var over = name(Q.llm, 'The model', 'zap') + fade(name(Q.shelf, 'Everything you have', 'file'), inA(lt, L[1]));
      over += note(Q.llm.x, G.under(Q.llm) + 30, 'window: 1,000,000 tokens', 'mint', inA(lt, L[0] + .4));
      over += rail('So why not send it everything?', 'ink', inA(lt, L[1] + .8));
      return { links: '', ents: ents, packets: '', over: over };
    },
    why: function (lt, L) { return sys(lt, L, 'why'); },
    more: function (lt, L) { return sys(lt, L, 'more'); },
    judge: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var lt1 = D.Connect(J.thin, J.judge, { variant: on(1) && !on(2) ? 'solid' : 'dashed' }), lb = D.Connect(J.box, J.judge, { variant: on(2) && !on(3) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: J.judge.x, y: J.judge.y, role: 'person', face: 'left', highlight: !on(1) || on(3) }) +
        fade(D.Docs({ x: J.thin.x, y: J.thin.y, count: 3, highlight: on(1) && !on(2) }), inA(lt, L[1])) +
        fade(D.Shelf({ x: J.box.x, y: J.box.y, highlight: on(2) && !on(3) }), inA(lt, L[2]));
      var over = name(J.judge, 'Judge', 'user') + fade(name(J.thin, 'Thin packet', 'file'), inA(lt, L[1])) + fade(name(J.box, '400 pages', 'file'), inA(lt, L[2]));
      over += note(J.thin.x, G.under(J.thin) + 30, 'a fair ruling', 'mint', inA(lt, L[1] + 1.2));
      over += note(J.box.x, G.under(J.box) + 30, 'a tired judge', 'danger', inA(lt, L[2] + 2));
      var maps = [['the judge = the model', 3], ['the packet = the context', 3.6], ['the attention of the judge = the attention budget', 4], ['the key page = the line with the fee rule', 5]];
      maps.forEach(function (m, i) { var t = L[Math.floor(m[1])] + (m[1] % 1) * 3; over += note(0, -150 + i * 28, m[0], 'violet', inA(lt, t)); });
      var links = (on(1) ? lt1.svg : '') + (on(2) ? lb.svg : '');
      var pk = ride(lt1.pts, lt, L[1] + .4, 1.1, 'msg', false, 'rect') + loop(lb.pts, lt, L[2] + .3, L[3], 1.4, 'heavy');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    bury: function (lt, L) { return sys(lt, L, 'bury'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the system: policy docs -V-> your code -U-> the model; the customer -U-> your code in the first scenes; a fetch tool -V- in the guardrail
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var cust = k === 'why' || k === 'more', big = k === 'more', tool = k === 'limits' && on(1);
    var src = big ? E.shelf : E.docs;
    var ca = cust ? D.Connect(E.cust, E.app, { heads: 'both' }) : null;
    var da = D.Connect(src, E.app, {}), al = D.Connect(E.app, E.llm, { heads: 'both', busy: big && during(2, 3) });
    var at = tool ? D.Connect(E.app, E.tool, { heads: 'both' }) : null;
    var guess = (big && on(2)) || (k === 'bury' && on(3));
    var ents = (cust ? D.Person({ x: E.cust.x, y: E.cust.y, role: 'customer', face: 'right', highlight: during(0, 1) }) : '') +
      (big ? D.Shelf({ x: E.shelf.x, y: E.shelf.y, highlight: during(0, 2) }) : D.Docs({ x: E.docs.x, y: E.docs.y, count: k === 'bury' && on(1) ? 41 : (k === 'why' ? 3 : null), highlight: (k === 'why' && during(1, 2)) || (k === 'bury' && during(1, 2)) })) +
      (tool ? fade(D.Tool({ x: E.tool.x, y: E.tool.y, highlight: during(1, 2) }), inA(lt, L[1])) : '') +
      D.App({ x: E.app.x, y: E.app.y }) +
      D.Model({ x: E.llm.x, y: E.llm.y, mat: guess ? 'orange' : 'blue', highlight: guess, glow: guess }) +
      (big && on(1) ? fade(D.Hourglass({ x: E.glass.x, y: E.glass.y, fill: 0.3 }), inA(lt, L[1])) : '');
    var over = (cust ? name(E.cust, 'Customer', 'user') : '') + name(src, big ? 'Whole manual' : 'Policy docs', 'file') + name(E.app, 'Your code', 'server') + name(E.llm, 'The model', 'zap') +
      (tool ? fade(name(E.tool, 'Fetch tool', 'server'), inA(lt, L[1])) : '');
    if (cust) over += fade(Say({ x: ASK.x, y: ASK.y, text: 'Why was I charged a late fee?', tone: 'ask', tail: 'bl', max: 260 }), k === 'why' ? inA(lt, L[0] + .3) : 1);
    var pk = '';
    if (k === 'why') {
      over += col(0, 'rules: 600', 'violet', inA(lt, L[1] + .3)) + col(1, '3 policy sections: 1,500', 'violet', inA(lt, L[1] + 1)) +
        col(2, 'summary of old chat: 200', 'sand', inA(lt, L[1] + 1.8)) + col(3, 'last 4 turns: 400', 'sand', inA(lt, L[1] + 2.6));
      over += col(4, 'question: about 10', 'mint', inA(lt, L[2]));
      over += note(210, -150, 'about 2,700 tokens: the question is under 1%', 'sand', inA(lt, L[2] + 1.6) * (lt < L[3] ? 1 : 0));
      over += note(210, -150, 'the window: 1,000,000 tokens', 'mint', inA(lt, L[3])) + note(210, -122, 'your manual: 60 pages', 'sand', inA(lt, L[3] + 1.2));
      over += note(210, -84, 'the wish: send it all, never miss a fact', 'violet', inA(lt, L[4]));
      pk = ride(ca.pts, lt, L[0] + .3, 1.1, 'req') + ride(da.pts, lt, L[1] + .3, 1.1, 'msg', false, 'rect') + ride(al.pts, lt, L[2] + .3, 1.1, 'req') + ride(al.pts, lt, L[2] + 1.5, 1.0, 'back', true);
    }
    if (k === 'more') {
      over += col(0, 'whole manual: 41,000', 'danger', inA(lt, L[0] + .6)) + col(1, 'full history: 6,200', 'sand', inA(lt, L[0] + 1.4)) + col(2, 'question: 25', 'mint', inA(lt, L[0] + 2));
      over += chat('Your late fee is $35.', 'bad', inA(lt, L[2] + 1.6));
      over += note(210, -122, 'from the fee table of last year', 'danger', inA(lt, L[2] + 2.6));
      over += note(210, -84, 'more facts: a worse answer, a bigger bill', 'ink', inA(lt, L[3]));
      pk = loop(da.pts, lt, L[0] + .4, L[2], 1.4, 'heavy') + ride(al.pts, lt, L[2] + .4, 1.1, 'back', true);
    }
    if (k === 'bury') {
      over += col(0, 'focused: 1 doc, about 24 tokens', 'mint', inA(lt, L[0] + .3));
      over += chat('Focused: $30', 'good', inA(lt, L[0] + 2));
      over += col(1, 'padded: the doc among 40 similar ones', 'sand', inA(lt, L[1]));
      over += note(E.llm.x, E.llm.y - 56, '?', 'ink', inA(lt, L[1] + 2) * (lt < L[2] ? 1 : 0));
      over += col(2, 'padded: about 865 tokens', 'danger', inA(lt, L[2])) + col(3, '35 times more tokens', 'danger', inA(lt, L[2] + 2));
      over += chat('Padded: $35 or $39', 'bad', inA(lt, L[3]), 1);
      over += note(210, -84, 'a near miss, and every call costs more', 'sand', inA(lt, L[3] + 2));
      pk = ride(da.pts, lt, L[0] + .3, 1.1, 'msg', false, 'rect') + ride(al.pts, lt, L[0] + 1, 1.0, 'back', true) +
        loop(da.pts, lt, L[1] + .3, L[3], 1.4, 'heavy') + ride(al.pts, lt, L[3], 1.0, 'back', true);
    }
    if (k === 'name') {
      over += rail('context rot: answers get worse as the context grows', 'ink', inA(lt, L[0]));
      over += col(2, 'Chroma: focused, about 300 tokens', 'mint', inA(lt, L[1])) + col(3, 'beat full, about 113,000 tokens', 'mint', inA(lt, L[1] + 2)) +
        col(4, 'on every model tested', 'mint', inA(lt, L[1] + 4));
      over += note(210, -100, 'context engineering', 'violet', inA(lt, L[2])) + note(210, -72, 'the smallest set of high-signal tokens', 'violet', inA(lt, L[2] + 2));
      pk = loop(da.pts, lt, L[1], 99, 1.3, 'msg', false, 'rect');
    }
    if (k === 'limits') {
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += note(220, -150, 'a model fetches a page only with a tool', 'mint', inA(lt, L[1] + 1.4));
      over += col(0, 'UiPath cut the input', 'sand', inA(lt, L[2])) + col(1, 'to subject + description', 'sand', inA(lt, L[2] + 1.5)) + col(2, 'accuracy fell', 'danger', inA(lt, L[2] + 3));
      over += note(220, -118, 'context is not free: money, time, accuracy', 'ink', inA(lt, L[3]));
      pk = tool ? ride(at.pts, lt, L[1] + .4, 1.0, 'req') + ride(at.pts, lt, L[1] + 1.5, 1.0, 'msg', true, 'rect') : '';
    }
    if (k === 'moral') {
      over += railL('Why not send the model everything?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += col(1, 'every token spends attention', 'sand', inA(lt, L[1])) + col(2, 'the fact that matters: a thinner slice', 'sand', inA(lt, L[1] + 2));
      over += railL('Send the smallest set of relevant tokens.', 'violet', inA(lt, L[2] + .2));
      over += chat('Your late fee is $30.', 'good', inA(lt, L[2] + .8));
      over += note(210, -92, 'next: the right order', 'sand', inA(lt, L[3]));
      pk = ride(da.pts, lt, L[2], 1.1, 'msg', false, 'rect') + ride(al.pts, lt, L[2] + .3, 1.0, 'back', true);
    }
    var links = (ca ? ca.svg : '') + da.svg + al.svg + (at ? at.svg : '');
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
