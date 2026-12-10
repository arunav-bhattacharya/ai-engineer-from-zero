/* House 3D frames for "Shared span names, and whether to record the text" (w10d1-names).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', label: 'The parcel label', names: 'The shared names', catch: 'The catch',
    predict: 'Make a guess', guard: 'The guardrail', moral: 'The moral' };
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

  // the bot where two axis lines cross: the customer 10 cells up -U, the model 8 along V, the span ledger 8 along U.
  // From the ledger: Phoenix and the shared Langfuse backend 10 cells along V and U. The card lies left of the customer.
  var Sy = { user: G.person(-280, -70), app: G.app(-140, 0), model: G.model(-28, -56), led: G.ledger(-28, 56),
    phx: G.server(112, -14), lfu: G.server(112, 126), card: G.card(-350, 21) };
  // the analogy: a belt of parcels along U, the label on its clipboard, and two depots off the belt's axis lines
  var Pd = { belt: G.conveyor(-140, 0, 6, 'U'), label: G.form(-238, -63), dA: G.person(0, -70), dB: G.person(14, 77) };
  var BUBBLE = { x: -262, y: -150 }, MODEL_NAME = { x: 50, y: -60 };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -60, LOW = { x: 20, y: 214 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var CARD_Q = 'Was card 4111 1111 1111 1111 charged twice?';

  // the floor; o: team (show Langfuse: 0 to 1), card, rows (ledger lines), led (ledger name), ledTone, hi {...}
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, team = o.team == null ? 1 : o.team;
    var ua = D.Connect(Sy.user, Sy.app, { heads: 'both', variant: hi.user ? 'solid' : 'dashed' }),
      am = D.Connect(Sy.app, Sy.model, { heads: 'both', variant: hi.model ? 'solid' : 'dashed' }),
      al = D.Connect(Sy.app, Sy.led, { heads: 'end' }),
      lp = D.Connect(Sy.led, Sy.phx, { heads: 'end', variant: hi.phx ? 'solid' : 'dashed' }),
      lf = D.Connect(Sy.led, Sy.lfu, { heads: 'end', variant: hi.lfu ? 'solid' : 'dashed' });
    var links = ua.svg + am.svg + al.svg + lp.svg + fade(lf.svg, team);
    var ents = D.Ledger({ x: Sy.led.x, y: Sy.led.y, rows: o.rows == null ? 6 : o.rows, fresh: !!o.fresh, highlight: hi.led }) +
      fade(D.Server({ x: Sy.lfu.x, y: Sy.lfu.y, units: 2, mat: 'purple', highlight: hi.lfu }), team) +
      D.Server({ x: Sy.phx.x, y: Sy.phx.y, units: 2, mat: 'green', highlight: hi.phx }) +
      D.App({ x: Sy.app.x, y: Sy.app.y, highlight: hi.app }) +
      D.Model({ x: Sy.model.x, y: Sy.model.y, highlight: hi.model, glow: hi.model }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'right', highlight: hi.user }) +
      (o.card ? fade(D.Card({ x: Sy.card.x, y: Sy.card.y, mask: false, highlight: hi.card }), o.card) : '');
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = name(Sy.user, 'Customer', 'user', tone('user')) + name(Sy.app, 'Bill-pay bot', null, tone('app')) +
      P({ x: MODEL_NAME.x, y: MODEL_NAME.y, text: 'The model', tone: tone('model') }) +
      P({ x: Sy.led.x - ((o.led || 'spans').length > 8 ? 40 : 0), y: G.under(Sy.led), text: o.led || 'spans', tone: o.ledTone || tone('led') }) +  // long names sit left, clear of the Langfuse link name(Sy.phx, 'Phoenix', null, tone('phx'), 6) +
      fade(name(Sy.lfu, 'Langfuse', null, o.lfuTone || tone('lfu'), 6), team) +
      (o.card ? fade(P({ x: Sy.card.x + 20, y: G.under(Sy.card) - 6, text: 'a card number', tone: 'danger' }), o.card) : '');
    return { links: links, ents: ents, over: over, ua: ua, am: am, al: al, lp: lp, lf: lf };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function call(F, lt, t0) {  // one model call, written down as a span
    return ride(F.am.pts, lt, t0, .8, 'msg') + ride(F.am.pts, lt, t0 + .8, .8, 'back', true) + ride(F.al.pts, lt, t0 + 1.6, .8, 'mine');
  }

  var S = {
    ask: function (lt, L) {
      var team = inA(lt, L[1]);
      var F = floor(lt, { team: team, rows: lt < L[0] + 2.4 ? 4 : 5, fresh: lt >= L[0] + 2.4 && lt < L[1],
        hi: { model: lt >= L[0] + .4 && lt < L[0] + 2.4, led: lt >= L[0] + 2.4 && lt < L[0] + 3.4, phx: lt >= L[0] + 3.4 && lt < L[1], lfu: lt >= L[1] && lt < L[2] } });
      var over = pill(R(0), 'one span per step', 'violet', inA(lt, L[0] + 2.4));
      over += pill(R(1), 'your laptop: Phoenix', 'mint', inA(lt, L[0] + 3.6));
      over += pill(R(2), 'the team: Langfuse', 'sand', inA(lt, L[1] + .3));
      over += pill(R(3), 'can Langfuse read your spans?', 'ink', inA(lt, L[2] + 1.2));
      over += pill(R(4), 'what text do your spans keep?', 'ink', inA(lt, L[2] + 3.4));
      var pk = call(F, lt, L[0] + .4) + ride(F.lp.pts, lt, L[0] + 3.4, .9, 'mine') + ride(F.lf.pts, lt, L[1] + 1.0, .9, 'mine');
      return out(F, pk, over);
    },
    label: function (lt, L) {
      var bA = D.Connect(Pd.belt, Pd.dA, { heads: 'end' }), bB = D.Connect(Pd.belt, Pd.dB, { heads: 'end' });
      var any = lt >= L[1], map = lt >= L[2];
      var links = fade(bA.svg, .35 + .65 * inA(lt, L[0] + 1.0)) + fade(bB.svg, .35 + .65 * inA(lt, L[1]));
      var ents = D.Person({ x: Pd.dB.x, y: Pd.dB.y, role: 'person', face: 'left', highlight: any && lt < L[2] }) +
        D.Conveyor({ x: Pd.belt.x, y: Pd.belt.y, cells: 6, axis: 'U', items: ['orange', 'blue', 'orange'], highlight: lt < L[1] }) +
        D.Form({ x: Pd.label.x, y: Pd.label.y, title: 'LABEL', rows: [{ label: 'from', mark: 'ok' }, { label: 'to', mark: 'ok' }, { label: 'weight', mark: 'ok' }],
          highlight: lt >= L[0] + 1.6 && lt < L[1] || lt >= L[2] && lt < L[2] + 2.6 }) +
        D.Person({ x: Pd.dA.x, y: Pd.dA.y, role: 'person', face: 'left', highlight: lt >= L[0] + 1.0 && lt < L[1] || any && lt < L[2] });
      var over = P({ x: Pd.belt.x - 26, y: G.under(Pd.belt), text: 'parcels from any sender', tone: 'plain' }) + name(Pd.label, 'one label layout', null, lt >= L[0] + 1.6 && lt < L[1] ? 'mint' : 'plain', -8) +
        name(Pd.dA, 'Depot A', 'user', lt >= L[0] + 1.0 && lt < L[2] ? 'mint' : 'plain') + name(Pd.dB, 'Depot B', 'user', any && lt < L[2] ? 'mint' : 'plain');
      over += pill(TOP, 'a parcel depot: the same fields, in the same places', 'sand', inA(lt, L[0]));
      over += pill(R(0), 'label fields = span names', 'violet', inA(lt, L[2] + 1.2));
      over += pill(R(1), 'shared layout = the conventions', 'violet', inA(lt, L[2] + 3.2));
      over += pill(R(2), 'each depot = a backend', 'violet', inA(lt, L[2] + 5.4));
      over += pill(R(3), 'a label layout stays for years', 'mint', inA(lt, L[3] + 1.6));
      over += pill(R(4), 'these names can still change', 'danger', inA(lt, L[3] + 3.6));
      var pk = ride(bA.pts, lt, L[0] + 1.2, 1.0, 'mine') + ride(bB.pts, lt, L[1] + .3, 1.0, 'mine') + ride(bA.pts, lt, L[1] + 1.0, 1.0, 'mine');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    names: function (lt, L) {
      var F = floor(lt, { rows: 6, led: lt >= L[2] ? 'span: chat qwen3.5:4b' : 'spans',
        hi: { model: lt >= L[1] && lt < L[2], led: lt >= L[2] } });
      var over = pill(TOP, 'OpenTelemetry: the GenAI semantic conventions', 'ink', inA(lt, L[0] + .4));
      over += pill(R(0), 'chat qwen3.5:4b', 'violet', inA(lt, L[1] + .4));
      over += pill(R(1), 'execute_tool get_payment_status', 'violet', inA(lt, L[1] + 2.8));
      over += pill(R(2), 'must: gen_ai.operation.name', 'mint', inA(lt, L[2] + 1.6));
      over += pill(R(3), 'must: gen_ai.provider.name', 'mint', inA(lt, L[2] + 3.2));
      over += pill(R(4), 'also: model · tokens in and out', 'sand', inA(lt, L[3] + .6));
      over += pill(LOW, 'the operation, then the model or the tool', 'violet', inA(lt, L[1] + 4.6));
      var pk = call(F, lt, L[1] + .2) + ride(F.lp.pts, lt, L[3] + 1.0, .9, 'mine') + ride(F.lf.pts, lt, L[3] + 1.4, .9, 'mine');
      return out(F, pk, over);
    },
    catch: function (lt, L) {
      var F = floor(lt, { rows: 6, led: 'gen_ai.* names', ledTone: lt < L[1] ? 'danger' : 'plain', hi: { phx: lt >= L[3], lfu: lt >= L[3] } });
      var over = pill(R(0), 'gen_ai.*: Development status', 'danger', inA(lt, L[0] + 1.0));
      over += pill(R(1), 'a name can change between releases', 'sand', inA(lt, L[0] + 4.0));
      over += pill(R(2), 'June 2026: their own repo', 'sand', inA(lt, L[1] + .4));
      over += pill(R(3), 'no tagged release yet', 'danger', inA(lt, L[1] + 3.6));
      over += pill(R(4), 'link the repo · do not pin a version', 'mint', inA(lt, L[2] + .3));
      over += pill(LOW, 'tools lag behind the spec: check what your backend reads', 'violet', inA(lt, L[3] + .3));
      var pk = ride(F.lp.pts, lt, L[3] + .6, .9, 'mine') + ride(F.lf.pts, lt, L[3] + 1.2, .9, 'mine');
      return out(F, pk, over);
    },
    predict: function (lt, L) {
      var reveal = lt >= L[2];
      var F = floor(lt, { rows: 6, led: reveal ? 'spans: prompt text inside' : 'spans', ledTone: reveal && lt < L[3] ? 'danger' : null,
        lfuTone: reveal ? 'danger' : null, hi: { led: reveal && lt < L[3], lfu: reveal && lt < L[3] } });
      var over = pill(TOP, 'the conventions: prompt capture off until you opt in', 'ink', inA(lt, L[0] + .8));
      over += pill(R(0), 'Spring AI?', 'sand', span(lt, L[1] + 3.0, L[3]));
      over += pill(R(1), 'the Quarkus Langfuse extension?', 'sand', span(lt, L[1] + 4.2, L[2]));
      over += pill(R(1), 'Quarkus Langfuse: capture on', 'danger', inA(lt, L[2]));
      over += pill(R(2), 'the prompt · the reply · tool arguments', 'danger', inA(lt, L[2] + 2.6));
      over += pill(R(0), 'Spring AI: prompt logging off', 'mint', inA(lt, L[3]));
      over += pill(R(3), 'its docs warn: sensitive data', 'sand', inA(lt, L[3] + 2.6));
      over += pill(LOW, 'which one records the prompt for you?', 'ink', span(lt, L[1] + 5.4, L[2]));
      var pk = reveal ? call(F, lt, L[2] + .3) + ride(F.lf.pts, lt, L[2] + 2.1, .9, 'poison') : '';
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var hot = lt >= L[0] + 2.4 && lt < L[1];
      var F = floor(lt, { rows: 6, card: inA(lt, L[0]), led: lt < L[0] + 2.4 ? 'spans' : 'spans: card number inside', ledTone: hot ? 'danger' : lt >= L[2] ? 'mint' : null,
        hi: { user: lt < L[0] + 2.4, card: lt < L[0] + 2.4, led: hot || lt >= L[2] } });
      var over = fade(Say({ x: BUBBLE.x, y: BUBBLE.y, text: CARD_Q, tone: 'ask', tail: 'bl', max: 230 }), span(lt, L[0] + .3, L[1]));
      over += pill(R(0), 'capture on: the number in 2 spans', 'danger', inA(lt, L[0] + 3.6));
      over += pill(R(1), 'always: token counts · ids', 'mint', inA(lt, L[1] + 1.4));
      over += pill(R(2), 'the text: only after masking', 'mint', inA(lt, L[2] + .3));
      over += pill(LOW, 'PII and privacy builds the masking', 'sand', inA(lt, L[2] + 2.6));
      var pk = ride(F.ua.pts, lt, L[0] + .8, .9, 'poison') + ride(F.am.pts, lt, L[0] + 1.7, .8, 'poison') + ride(F.al.pts, lt, L[0] + 2.0, .8, 'poison');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { rows: 6, hi: { phx: lt < L[1], lfu: lt < L[1], led: lt >= L[1] && lt < L[2] } });
      var over = pill(TOP, 'can Langfuse read your spans? · what text do they keep?', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), 'yes: through the shared names', 'mint', inA(lt, L[0] + 3.6));
      over += pill(R(1), 'expect the names to change', 'sand', inA(lt, L[0] + 5.8));
      over += pill(R(2), 'the text: only after masking', 'mint', inA(lt, L[1] + 1.8));
      over += pill(LOW, 'Next: where the spans go', 'sand', inA(lt, L[2]));
      var pk = ride(F.lp.pts, lt, L[0] + 3.6, .9, 'mine') + ride(F.lf.pts, lt, L[0] + 4.0, .9, 'mine');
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
