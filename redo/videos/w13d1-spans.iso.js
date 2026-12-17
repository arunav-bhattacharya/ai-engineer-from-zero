/* House 3D frames for "A turn as a tree of spans" (w13d1-spans).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', statement: 'The itemized statement', tree: 'A tree of spans', predict: 'Make a guess',
    break: 'Trace only the model?', open: 'How a span works', guard: 'The limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone, dy) { return P({ x: o.x, y: G.under(o) + (dy || 0), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }

  // the helper where two axis lines cross: the customer 10 cells up -U, the local model 8 along V, the policy docs
  // 9 along -V and the trace file (a ledger) 8 along U.
  var Sy = { user: G.person(-280, -70), app: G.app(-140, 0), model: G.model(-28, -56), docs: G.shelf(-266, 63), led: G.ledger(-28, 56) };
  // the analogy: a reader, the statement on its clipboard, and the payments table
  var An = { reader: G.person(-294, -7), form: G.form(-182, -49), table: G.table(-42, 35, 4, 3) };
  var STK = { x: 168, y: -112, hu: 34, hv: 34, t: 10, gap: 24 };
  var USER_SAY = { x: -262, y: -150 }, MODEL_NAME = { x: 50, y: -96 };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -60, LOW = { x: 20, y: 214 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var N = function (i) { return { x: 190, y: 104 + i * 32 }; };   // the low notes of the span scene

  // the floor; o: rows (trace file lines), fresh, led (its name), ledTone, hi {...}
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {};
    var ua = D.Connect(Sy.user, Sy.app, { heads: 'both', variant: hi.user ? 'solid' : 'dashed' }),
      am = D.Connect(Sy.app, Sy.model, { heads: 'both', variant: hi.model ? 'solid' : 'dashed' }),
      ad = D.Connect(Sy.app, Sy.docs, { heads: 'both', variant: hi.docs ? 'solid' : 'dashed' }),
      al = D.Connect(Sy.app, Sy.led, { heads: 'end', variant: hi.led ? 'solid' : 'dashed' });
    var links = ua.svg + am.svg + ad.svg + al.svg;
    var ents = D.Ledger({ x: Sy.led.x, y: Sy.led.y, rows: o.rows == null ? 4 : o.rows, fresh: !!o.fresh, highlight: hi.led }) +
      D.Shelf({ x: Sy.docs.x, y: Sy.docs.y, highlight: hi.docs }) +
      D.App({ x: Sy.app.x, y: Sy.app.y, highlight: hi.app }) +
      D.Model({ x: Sy.model.x, y: Sy.model.y, highlight: hi.model, glow: hi.model }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var ln = o.led || 'traces.jsonl';
    var over = name(Sy.user, 'Customer', 'user', tone('user')) + name(Sy.app, 'The helper', null, tone('app')) +
      P({ x: MODEL_NAME.x, y: MODEL_NAME.y, text: 'qwen3.5:4b', tone: tone('model') }) +
      name(Sy.docs, 'policy docs', null, tone('docs')) +
      P({ x: Sy.led.x + (ln.length > 14 ? 24 : 0), y: G.under(Sy.led), text: ln, tone: o.ledTone || tone('led') });
    return { links: links, ents: ents, over: over, ua: ua, am: am, ad: ad, al: al };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function turn(F, lt, t0) {  // one policy turn: router call, retrieval, answer call
    return ride(F.am.pts, lt, t0, .7, 'msg') + ride(F.am.pts, lt, t0 + .7, .7, 'back', true) +
      ride(F.ad.pts, lt, t0 + 1.4, .7, 'msg') + ride(F.ad.pts, lt, t0 + 2.1, .7, 'back', true) +
      ride(F.am.pts, lt, t0 + 2.8, .7, 'msg') + ride(F.am.pts, lt, t0 + 3.5, .7, 'back', true);
  }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { rows: lt < L[1] + .6 ? 0 : 1, fresh: lt >= L[1] + .6, led: lt < L[1] ? 'traces.jsonl' : 'traces.jsonl: one line',
        ledTone: lt >= L[2] ? 'danger' : null,
        hi: { user: lt < L[0] + 1.0, model: lt >= L[0] + 1.0 && lt < L[0] + 4.6, docs: lt >= L[0] + 2.4 && lt < L[0] + 3.8, led: lt >= L[1] && lt < L[2] } });
      var over = fade(Say({ x: USER_SAY.x, y: USER_SAY.y, text: 'Can I schedule a payment for next year?', tone: 'ask', tail: 'bl', max: 230 }), span(lt, L[0] + .2, L[0] + 4.6));
      over += fade(Say({ x: USER_SAY.x, y: USER_SAY.y + 8, text: 'I don\'t know based on the Acme BillPay docs.', tone: 'bad', tail: 'bl', max: 230 }), span(lt, L[0] + 5.0, L[1] + 1.0));
      over += pill(R(0), 'one line: policy · 1291 ms · refused', 'sand', inA(lt, L[1] + 1.2));
      over += pill(R(1), 'the router?', 'ink', inA(lt, L[2] + 2.6));
      over += pill(R(2), 'retrieval?', 'ink', inA(lt, L[2] + 3.4));
      over += pill(R(3), 'the answer call?', 'ink', inA(lt, L[2] + 4.2));
      var pk = ride(F.ua.pts, lt, L[0] + .2, .8, 'req') + turn(F, lt, L[0] + 1.0) + ride(F.ua.pts, lt, L[0] + 5.2, .8, 'poison', true) +
        ride(F.al.pts, lt, L[1] + .2, .8, 'mine');
      return out(F, pk, over);
    },
    statement: function (lt, L) {
      var mapT = L[1], brk = L[2], money = L[3];
      var hiForm = lt < brk, hiTable = lt >= money;
      var rd = D.Connect(An.reader, An.form, { heads: 'end', variant: 'dashed' });
      var ents = D.Person({ x: An.reader.x, y: An.reader.y, role: 'customer', face: 'right', highlight: lt < mapT }) +
        D.Form({ x: An.form.x, y: An.form.y, title: 'STATEMENT', highlight: hiForm,
          rows: [{ label: 'router', mark: 'ok' }, { label: 'search', mark: 'ok' }, { label: 'answer', mark: lt >= L[0] + 3.0 ? 'bad' : 'ok' }] }) +
        fade(D.Table({ x: An.table.x, y: An.table.y, rows: 4, cols: 3, highlight: hiTable }), inA(lt, money));
      var over = name(An.reader, 'you, reading', 'user') + name(An.form, 'one statement', null, hiForm ? 'mint' : 'plain', -8) +
        fade(name(An.table, 'payments table', null, hiTable ? 'mint' : 'plain'), inA(lt, money));
      over += pill(TOP, 'an itemized statement: one line per step', 'sand', inA(lt, L[0]));
      over += pill(R(0), 'the statement = a trace', 'violet', inA(lt, mapT + .8));
      over += pill(R(1), 'each line = a span', 'violet', inA(lt, mapT + 2.0));
      over += pill(R(2), 'the total = the root span', 'violet', inA(lt, mapT + 3.4));
      over += pill(R(3), 'the cost on a line = its tokens', 'violet', inA(lt, mapT + 5.6));
      over += pill(R(4), 'a statement: the record of money', 'mint', inA(lt, brk + 2.6));
      over += pill(R(5), 'a trace: cut short or sampled', 'danger', inA(lt, money + 1.6));
      over += pill(LOW, 'the record of money stays the payments table', 'sand', inA(lt, money + 4.0));
      return { links: rd.svg, ents: ents, packets: '', over: over };
    },
    tree: function (lt, L) {
      var helper = lt >= L[2];
      var F = floor(lt, { rows: helper ? (lt >= L[3] ? 4 : 2) : 0, led: helper ? 'trace: a tree of spans' : 'traces.jsonl',
        hi: { model: lt >= L[2] + 2.4 && lt < L[3] || lt >= L[3] + 2.6, docs: lt >= L[3] && lt < L[3] + 2.6, led: helper } });
      var over = pill(TOP, 'the usual agent shape (OpenTelemetry blog)', 'ink', inA(lt, L[0] + 1.6));
      over += pill(R(0), 'invoke_agent: the agent, on top', 'violet', span(lt, L[1], L[2]));
      over += pill(R(1), 'chat: each model call', 'mint', span(lt, L[1] + 1.8, L[2]));
      over += pill(R(2), 'execute_tool: each tool call', 'mint', span(lt, L[1] + 3.4, L[2]));
      over += pill(R(0), 'invoke_agent bill-pay-helper', 'violet', inA(lt, L[2] + .4));
      over += pill(R(1), '  chat qwen3.5:4b · step=router', 'mint', inA(lt, L[2] + 2.6));
      over += pill(R(2), '  retrieval policy-docs', 'mint', inA(lt, L[3] + .4));
      over += pill(R(3), '  chat qwen3.5:4b · step=answer', 'mint', inA(lt, L[3] + 2.0));
      over += pill(R(4), 'account: chat + execute_tool, per step', 'sand', inA(lt, L[3] + 4.4));
      var pk = ride(F.am.pts, lt, L[2] + 2.6, .7, 'msg') + ride(F.am.pts, lt, L[2] + 3.3, .7, 'back', true) +
        ride(F.ad.pts, lt, L[3] + .4, .7, 'msg') + ride(F.ad.pts, lt, L[3] + 1.1, .7, 'back', true) +
        ride(F.am.pts, lt, L[3] + 2.0, .7, 'msg') + ride(F.am.pts, lt, L[3] + 2.7, .7, 'back', true);
      return out(F, pk, over);
    },
    predict: function (lt, L) {
      var reveal = lt >= L[1];
      var F = floor(lt, { rows: 4, led: 'trace: 953 ms', hi: { model: reveal && lt < L[2], led: lt >= L[2] } });
      var over = pill(R(0), 'root: 953 ms', 'violet', inA(lt, L[0] + .6));
      over += pill(R(1), reveal ? 'router: 74 ms' : 'router: ?', reveal ? 'mint' : 'ink', inA(lt, L[0] + 2.4));
      over += pill(R(2), reveal ? 'retrieval: 10 ms' : 'retrieval: ?', reveal ? 'mint' : 'ink', inA(lt, L[0] + 3.0));
      over += pill(R(3), reveal ? 'answer call: 866 ms' : 'answer call: ?', reveal ? 'danger' : 'ink', inA(lt, L[0] + 3.6));
      over += pill(LOW, 'which child takes most of the time?', 'ink', span(lt, L[0] + 4.4, L[1]));
      over += pill(LOW, 'one look: where the time went, or what failed', 'violet', inA(lt, L[2] + .4));
      var pk = turn(F, lt, L[0] + .4) + (reveal ? ride(F.am.pts, lt, L[1] + .4, 1.0, 'msg') + ride(F.am.pts, lt, L[1] + 1.4, 1.0, 'back', true) : '');
      return out(F, pk, over);
    },
    break: function (lt, L) {
      var one = lt >= L[1] && lt < L[2] + 3.0, fixed = lt >= L[2] + 3.0;
      var F = floor(lt, { rows: fixed ? 4 : 1, led: fixed ? 'trace: a span per step' : (one ? 'trace: one chat span' : 'traces.jsonl'),
        ledTone: one ? 'danger' : (fixed ? 'mint' : null), hi: { model: lt < L[1], docs: fixed, led: one || fixed } });
      var over = pill(R(0), 'trace only the chat span?', 'sand', inA(lt, L[0] + .6));
      over += pill(R(1), 'retrieval found nothing?', 'ink', inA(lt, L[1] + 2.4));
      over += pill(R(2), 'the model ignored good chunks?', 'ink', inA(lt, L[1] + 3.8));
      over += pill(R(3), 'one span cannot tell them apart', 'danger', inA(lt, L[2] + .6));
      over += pill(R(4), 'retrieval and each tool: a span', 'mint', inA(lt, L[2] + 3.2));
      var pk = ride(F.am.pts, lt, L[0] + .4, .8, 'msg') + ride(F.am.pts, lt, L[0] + 1.2, .8, 'back', true) +
        (fixed ? ride(F.ad.pts, lt, L[2] + 3.2, .8, 'msg') + ride(F.al.pts, lt, L[2] + 4.0, .8, 'mine') : '');
      return out(F, pk, over);
    },
    open: function (lt, L) {
      var t1 = L[1], close = L[1] + 5.4, ans = L[2] + 1.0;
      var layers = lt < t1 + .8 ? [['root span', 'violet']] : lt < close ? [['retrieval', 'mint'], ['root span', 'plain']] :
        lt < ans ? [['root span', 'violet']] : [['chat: answer', 'mint'], ['root span', 'plain']];
      var F = floor(lt, { rows: lt >= close ? 3 : 2, fresh: lt >= close && lt < close + 2, led: 'traces.jsonl',
        hi: { docs: lt >= t1 + .8 && lt < close, led: lt >= close && lt < L[2], model: lt >= ans } });
      var stack = D.Stack({ x: STK.x, y: STK.y, hu: STK.hu, hv: STK.hv, t: STK.t, gap: STK.gap, side: 'right', hot: 0,
        layers: layers.map(function (l) { return { name: l[0], mat: 'purple', tone: l[1] }; }) });
      var over = pill(TOP, 'a span: a Python with block, three moments', 'ink', inA(lt, L[0] + .8));
      over += pill({ x: STK.x + 150, y: -150 }, 'open spans', 'sand', inA(lt, L[0] + 1.6));
      over += pill(N(0), 'opens: a new id, and the parent', 'violet', inA(lt, t1 + .4));
      over += pill(N(1), 'closes: time · status · one JSON line', 'mint', inA(lt, close));
      over += pill(N(2), 'ContextVar: the span you are inside', 'violet', inA(lt, L[2] + .6));
      over += pill(N(3), 'like the MDC in JVM logs · async too', 'sand', inA(lt, L[3] + .4));
      var pk = ride(F.ad.pts, lt, t1 + 1.2, .9, 'msg') + ride(F.ad.pts, lt, t1 + 2.1, .9, 'back', true) +
        ride(F.al.pts, lt, close, .8, 'mine') + ride(F.am.pts, lt, ans + .2, .9, 'msg');
      return { links: F.links, ents: F.ents + fade(stack, inA(lt, L[0] + 1.4)), packets: pk, over: F.over + over };
    },
    guard: function (lt, L) {
      var err = lt >= L[2];
      var F = floor(lt, { rows: 4, led: err ? 'span: status error' : 'traces.jsonl', ledTone: err ? 'danger' : null,
        hi: { model: lt < L[1] || err, led: lt >= L[1] && lt < L[2] } });
      var over = pill(R(0), 'llm.chat(): text only', 'sand', inA(lt, L[0] + 1.0));
      over += pill(R(1), 'router, answer: a time, no tokens', 'sand', inA(lt, L[0] + 3.6));
      over += pill(R(2), 'agent spans: real token counts', 'mint', inA(lt, L[1] + .4));
      over += pill(R(3), 'local models: cost 0.0', 'mint', inA(lt, L[1] + 2.4));
      over += pill(R(4), 'a raise: status error + error.type', 'danger', inA(lt, L[2] + 1.0));
      over += pill(LOW, 'the exception still continues', 'sand', inA(lt, L[2] + 3.4));
      var pk = ride(F.am.pts, lt, L[0] + 1.0, .8, 'msg') + ride(F.am.pts, lt, L[0] + 1.8, .8, 'back', true) +
        ride(F.am.pts, lt, L[2] + .6, .9, 'poison') + ride(F.al.pts, lt, L[2] + 1.6, .8, 'poison');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { rows: 4, led: 'trace: a tree of spans', hi: { led: lt < L[2], model: lt >= L[0] + 3.0 && lt < L[1] } });
      var over = pill(TOP, 'which step made the turn refuse?', 'ink', inA(lt, L[0] + .4));
      over += pill(R(0), 'read from the root down', 'violet', inA(lt, L[0] + 3.0));
      over += pill(R(1), 'stop at the first wrong step', 'mint', inA(lt, L[0] + 4.6));
      over += pill(R(2), 'a trace: the full record of one turn', 'violet', inA(lt, L[1] + .4));
      over += pill(R(3), 'a step: a span, linked to its parent', 'violet', inA(lt, L[1] + 2.6));
      over += pill(LOW, 'Next: numbers by default, text by choice', 'sand', inA(lt, L[2]));
      var pk = turn(F, lt, L[0] + 3.0);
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
