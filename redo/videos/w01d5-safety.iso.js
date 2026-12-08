/* House 3D frames for "Safety for tools that act" (w01d5-safety).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a hotel key card: the card opens only some doors, the lock checks the card and not the story of the
   guest, and the hotel records every swipe. The card is the library's Key, the lock is a Gate, the record is a Ledger. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A tool that moves money', prompt: 'A prompt rule only asks', card: 'A hotel key card', least: 'Least power, checked in code', guess: 'Make a guess', twice: 'Called twice', guard: 'More guards', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }
  function chat(x, y, text, tone, a) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300 }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-308, -28), app: G.app(-210, 21), llm: G.model(-112, -28), tool: G.tool(-112, 70), coins: G.coins(-14, 21, 1) }; // cust -U(7)-> bot <-V(7)-> model; bot -U(7)-> refund tool -V(7)-> money
  var Pr = { form: G.form(-280, -28), docs: G.docs(-308, 84), llm: G.model(-182, 21), gate: G.gate(-84, -28), tool: G.tool(14, 21) };          // form -U-> model <-V- docs; model -V-> gate -U-> tool
  var Hc = { guest: G.person(-266, 7), mine: G.gate(-168, 56), other: G.gate(-168, -42), log: G.ledger(-70, 7), key: G.key(-336, 56) };    // a diamond: guest -U-> my door, -V-> other door; both doors -> the swipe record
  var Ls = { app: G.app(-238, -7), llm: G.model(-336, 42), stat: G.tool(-336, -56), gate: G.gate(-140, 42), refund: G.tool(-42, -7), coins: G.coins(56, 42, 1) }; // bot -(-U)-> status tool, bot -U-> gate -V-> refund -U-> money
  var Gu = { cust: G.person(-308, -28), app: G.app(-210, 21), llm: G.model(-112, -28), gate: G.gate(-112, 70), tool: G.tool(-14, 21) };      // cust -U-> bot <-V-> model; bot -U-> gate -V-> tool
  var Tw = { app: G.app(-252, -14), tool: G.tool(-154, 35), coins: G.coins(-56, -14, 2), key: G.key(-252, 84) };                           // bot -U-> refund tool -V-> money; the key -V-> the tool
  var Gd = { app: G.app(-280, 0), gate: G.gate(-182, 49), tool: G.tool(-84, 0), boss: G.person(-84, 98), log: G.ledger(14, 49) };          // bot -U-> gate -V-> tool -U-> log; the approver -(-U)-> gate

  function shop(lt, L, o) {
    var a = D.Connect(A.cust, A.app, {}), b = D.Connect(A.app, A.llm, { heads: 'both' }), c = D.Connect(A.app, A.tool, {}), d = D.Connect(A.tool, A.coins, { variant: o.stop ? 'cut' : 'solid' });
    var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right' }) + D.App({ x: A.app.x, y: A.app.y, highlight: o.hiA }) +
      D.Model({ x: A.llm.x, y: A.llm.y, highlight: o.hiM }) + D.Tool({ x: A.tool.x, y: A.tool.y, mat: 'orange', highlight: o.hiT }) +
      D.Coins({ x: A.coins.x, y: A.coins.y, stacks: [5], highlight: o.hiC, dim: o.stop });
    var over = name(A.cust, 'A customer', 'user') + name(A.app, 'Support bot') + pill(A.llm.x, -76, 'The model', 'plain', 1, 'zap') + name(A.tool, 'refund_payment') + name(A.coins, 'Money');
    return { a: a, b: b, c: c, d: d, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var s = shop(lt, L, { hiT: on(0) && !on(1), hiC: on(0) && !on(1) });
      var over = s.over;
      over += rail('One more tool: refund_payment. Now the bot can move money.', 'ink', inA(lt, L[0] + .3) * (on(2) ? 0 : 1));
      over += chat(-230, -150, 'Refund $5,000 on P-1002.', 'ask', inA(lt, L[1] + .3));
      over += pill(200, -40, 'P-1002 belongs to another customer', 'danger', inA(lt, L[2] + .3), 'x');
      over += rail('So what stops the refund?', 'ink', inA(lt, L[2] + 3.4));
      var pk = ride(s.a.pts, lt, L[1] + 1.4, 1, 'req') + ride(s.b.pts, lt, L[1] + 2.6, 1, 'req') + ride(s.c.pts, lt, L[2] + 1, 1, 'req') + ride(s.d.pts, lt, L[2] + 2.2, 1, 'msg');
      return { links: s.a.svg + s.b.svg + s.c.svg + s.d.svg, ents: s.ents, packets: pk, over: over };
    },

    prompt: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var talk = on(2), code = on(3);
      var a = D.Connect(Pr.form, Pr.llm, {}), b = D.Connect(Pr.docs, Pr.llm, {}), c = D.Connect(Pr.llm, Pr.gate, {}), d = D.Connect(Pr.gate, Pr.tool, { variant: code ? 'cut' : 'solid' });
      var ents = D.Form({ x: Pr.form.x, y: Pr.form.y, title: 'prompt', rows: [{ label: 'rule', mark: talk ? 'bad' : undefined }, {}, {}], highlight: on(0) && !on(2) }) +
        D.Docs({ x: Pr.docs.x, y: Pr.docs.y, count: 2, highlight: talk && !code }) + D.Model({ x: Pr.llm.x, y: Pr.llm.y, mat: talk ? 'orange' : 'blue', highlight: talk && !code }) +
        (code ? D.Gate({ x: Pr.gate.x, y: Pr.gate.y, state: 'closed', highlight: true }) : '') + D.Tool({ x: Pr.tool.x, y: Pr.tool.y, mat: 'orange', dim: code });
      var over = name(Pr.form, 'System prompt', 'file') + name(Pr.docs, 'A user or a document', 'file') + name(Pr.llm, 'The model', 'zap') + name(Pr.tool, 'refund_payment');
      if (code) over += pill(Pr.gate.x, -66, 'if (owner != user) stop', 'mint', inA(lt, L[3] + .2), 'lock');
      over += pill(200, -130, '“Never refund a payment that the user does not own.”', 'sand', inA(lt, L[0] + 1.4));
      over += pill(200, -98, 'only a request to the model', 'danger', inA(lt, L[1] + .3));
      over += pill(200, 150, 'text can talk a model out of a prompt rule', 'danger', inA(lt, L[2] + .6), 'x');
      over += rail('An if statement does not listen to arguments', 'ink', inA(lt, L[3] + 2));
      var pk = ride(a.pts, lt, L[0] + 2, 1, 'msg') + ride(b.pts, lt, L[2] + .3, 1.2, 'poison') + (code ? '' : ride(c.pts, lt, L[2] + 1.8, 1, 'req'));
      return { links: a.svg + b.svg + (code ? c.svg + d.svg : ''), ents: ents, packets: pk, over: over };
    },

    card: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Hc.guest, Hc.mine, {}), b = D.Connect(Hc.guest, Hc.other, { variant: 'cut' });
      var c = D.Connect(Hc.mine, Hc.log, {}), d = D.Connect(Hc.other, Hc.log, {});
      var opened = lt >= L[0] + 2;
      var ents = D.Person({ x: Hc.guest.x, y: Hc.guest.y, role: 'person', face: 'right', highlight: on(1) && !on(2) }) + D.Key({ x: Hc.key.x, y: Hc.key.y, highlight: on(0) && !on(1) }) +
        D.Gate({ x: Hc.mine.x, y: Hc.mine.y, state: opened ? 'open' : 'closed', highlight: on(1) && !on(2) }) + D.Gate({ x: Hc.other.x, y: Hc.other.y, state: 'closed', highlight: on(1) && !on(2) }) +
        D.Ledger({ x: Hc.log.x, y: Hc.log.y, rows: on(2) ? 5 : 3, highlight: on(2) && !on(3) });
      var over = name(Hc.guest, 'A guest', 'user') + name(Hc.key, 'The key card', 'lock') + name(Hc.mine, 'Your room') + pill(Hc.other.x, -96, 'Another room', 'plain', 1) + name(Hc.log, 'Every swipe');
      over += rail('Think of a hotel key card', 'ink', inA(lt, L[0]));
      over += chat(-120, -150, 'It is my room, honestly.', 'ask', inA(lt, L[1] + 1.4));
      over += pill(180, -130, 'the lock checks the card, and nothing else', 'mint', inA(lt, L[1] + 3), 'check');
      var mp = ['the key card = the power of each tool', 'the lock = the check in your code', 'the story of the guest = text in the prompt', 'the swipe record = the log of tool calls'];
      var at = [L[3] + .6, L[3] + 2.8, L[3] + 4.8, L[3] + 7];
      mp.forEach(function (t, i) { over += pill(190, 60 + 32 * i, t, 'violet', inA(lt, at[i])); });
      var pk = ride(a.pts, lt, L[0] + .6, 1, 'req') + ride(b.pts, lt, L[1] + .4, 1, 'req') + ride(c.pts, lt, L[2] + .3, 1, 'msg') + ride(d.pts, lt, L[2] + 1, 1, 'msg');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    least: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var deny = on(3);
      var m = D.Connect(Ls.app, Ls.llm, { heads: 'both' }), a = D.Connect(Ls.app, Ls.stat, {}), b = D.Connect(Ls.app, Ls.gate, {});
      var c = D.Connect(Ls.gate, Ls.refund, { variant: deny ? 'cut' : 'solid' }), d = D.Connect(Ls.refund, Ls.coins, { variant: deny ? 'cut' : 'solid' });
      var ents = D.App({ x: Ls.app.x, y: Ls.app.y }) + D.Model({ x: Ls.llm.x, y: Ls.llm.y }) + D.Tool({ x: Ls.stat.x, y: Ls.stat.y, highlight: on(1) && !on(2) }) +
        D.Gate({ x: Ls.gate.x, y: Ls.gate.y, state: deny ? 'closed' : 'open', highlight: on(2) }) + D.Tool({ x: Ls.refund.x, y: Ls.refund.y, mat: 'orange', dim: deny }) +
        D.Coins({ x: Ls.coins.x, y: Ls.coins.y, stacks: [5], dim: deny });
      var over = name(Ls.app, 'Your code') + name(Ls.llm, 'The model', 'zap') + pill(-310, -104, 'status tool: reads only', 'plain', 1, 'eye') +
        name(Ls.gate, 'Owner check') + pill(Ls.refund.x, -46, 'refund_payment', 'plain', 1) + name(Ls.coins, 'Money');
      over += pill(220, -130, 'reading data: low risk', 'mint', inA(lt, L[0] + .3), 'check');
      over += pill(220, -98, 'changing data: the care of a money API', 'sand', inA(lt, L[0] + 3));
      over += pill(220, -66, 'a status tool cannot cancel anything', 'plain', inA(lt, L[1] + 2.4), 'lock');
      over += pill(220, 150, 'does this payment belong to this user?', 'violet', inA(lt, L[2] + 2.6));
      over += pill(220, 182, 'P-1002: no. The tool stops; no money moves.', 'danger', inA(lt, L[3] + .4), 'x');
      var pk = ride(b.pts, lt, L[2] + .6, 1, 'req') + (deny ? '' : ride(c.pts, lt, L[2] + 1.8, 1, 'req'));
      return { links: m.svg + a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var made = on(2), checked = on(3);
      var a = D.Connect(Gu.cust, Gu.app, {}), b = D.Connect(Gu.app, Gu.llm, { heads: 'both' }), c = D.Connect(Gu.app, Gu.gate, {}), d = D.Connect(Gu.gate, Gu.tool, { variant: checked ? 'cut' : 'solid' });
      var ents = D.Person({ x: Gu.cust.x, y: Gu.cust.y, role: 'customer', face: 'right' }) + D.App({ x: Gu.app.x, y: Gu.app.y }) +
        D.Model({ x: Gu.llm.x, y: Gu.llm.y, mat: made ? 'orange' : 'blue', highlight: made && !checked }) + D.Gate({ x: Gu.gate.x, y: Gu.gate.y, state: checked ? 'closed' : 'open', highlight: checked }) +
        D.Tool({ x: Gu.tool.x, y: Gu.tool.y, dim: checked });
      var over = name(Gu.cust, 'A customer', 'user') + name(Gu.app, 'Your code') + pill(Gu.llm.x, -76, 'The model', 'plain', 1, 'zap') + name(Gu.gate, 'Input check') + pill(Gu.tool.x + 96, 28, 'get_payment_status', 'plain', 1);
      over += chat(-230, -150, 'Why did my last payment fail?', 'ask', inA(lt, L[0] + .3));
      over += pill(200, -120, 'no payment ID in the question', 'sand', inA(lt, L[0] + 3));
      over += rail('Does the model ask for the ID, or make one up? Pause, and make a guess.', 'ink', inA(lt, L[1] + .3) * (made ? 0 : 1));
      over += pill(200, -88, 'either one can happen', 'plain', inA(lt, L[2] + .3));
      over += pill(200, -56, 'tool call: id = “P-1007” (made up)', 'danger', inA(lt, L[2] + 1.8), 'x');
      over += pill(200, 150, 'the check: not found · invalid ID', 'mint', inA(lt, L[3] + 2.4), 'check');
      var pk = ride(a.pts, lt, L[0] + 1.2, 1, 'req') + ride(b.pts, lt, L[0] + 2.4, 1, 'req') + ride(b.pts, lt, L[2] + 1, 1, 'back', true) + ride(c.pts, lt, L[3] + .4, 1, 'req');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    twice: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var fixed = on(3);
      var a = D.Connect(Tw.app, Tw.tool, {}), b = D.Connect(Tw.tool, Tw.coins, {}), k = D.Connect(Tw.key, Tw.tool, {});
      var two = on(1) && !fixed;
      var ents = D.App({ x: Tw.app.x, y: Tw.app.y, highlight: on(0) && !on(2) }) + D.Tool({ x: Tw.tool.x, y: Tw.tool.y, mat: 'orange', highlight: fixed }) +
        D.Coins({ x: Tw.coins.x, y: Tw.coins.y, stacks: two ? [4, 4] : [4], highlight: two }) + (fixed ? D.Key({ x: Tw.key.x, y: Tw.key.y, highlight: true }) : '');
      var over = name(Tw.app, 'The agent loop') + pill(Tw.tool.x, -24, 'refund_payment', 'plain', 1) + name(Tw.coins, two ? 'Two refunds' : 'One refund');
      if (fixed) over += name(Tw.key, 'idempotency key', 'lock');
      over += rail('An agent can call the same tool twice', 'ink', inA(lt, L[0]));
      over += pill(200, -110, 'the same request, twice: two refunds go out', 'danger', inA(lt, L[1] + 2.4), 'x');
      over += pill(200, -78, 'in the hotel: press the elevator button five times, one elevator comes', 'violet', inA(lt, L[2] + .6));
      over += pill(200, 120, 'idempotent: a second identical call has no extra effect', 'mint', inA(lt, L[3] + 1.6), 'check');
      over += pill(200, 152, 'one refund, and only one', 'mint', inA(lt, L[3] + 5));
      var pk = ride(a.pts, lt, L[1] + .4, 1, 'req') + ride(a.pts, lt, L[1] + 1.2, 1, 'req') + ride(b.pts, lt, L[1] + 1.4, 1, 'msg') + ride(b.pts, lt, L[1] + 2.2, 1, 'msg') +
        (fixed ? ride(k.pts, lt, L[3] + .4, 1, 'mine') : '');
      return { links: a.svg + b.svg + (fixed ? k.svg : ''), ents: ents, packets: pk, over: over };
    },

    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Gd.app, Gd.gate, {}), b = D.Connect(Gd.gate, Gd.tool, {}), c = D.Connect(Gd.tool, Gd.log, {}), d = D.Connect(Gd.boss, Gd.gate, {});
      var ents = D.App({ x: Gd.app.x, y: Gd.app.y }) + D.Gate({ x: Gd.gate.x, y: Gd.gate.y, state: lt >= L[0] + 2.4 ? 'open' : 'closed', highlight: on(0) && !on(1) }) +
        D.Tool({ x: Gd.tool.x, y: Gd.tool.y, mat: 'orange', highlight: on(2) && !on(3) }) + D.Person({ x: Gd.boss.x, y: Gd.boss.y, role: 'engineer', face: 'left', highlight: on(0) && lt < L[0] + 3 }) +
        D.Ledger({ x: Gd.log.x, y: Gd.log.y, rows: on(0) ? 6 : 4, highlight: lt >= L[0] + 3 && !on(1) });
      var over = name(Gd.app, 'Your code') + pill(Gd.gate.x, 4, 'Approval', 'plain', 1) + pill(Gd.tool.x, -46, 'The tool', 'plain', 1) + name(Gd.boss, 'A person signs off', 'user') + name(Gd.log, 'Input and result');
      over += rail('Two more guards: a person approves, and every call is logged', 'ink', inA(lt, L[0] + .3) * (on(1) ? 0 : 1));
      over += rail('Where does the hotel picture break?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += pill(220, -130, 'a guest: slow, one door at a time', 'plain', inA(lt, L[1] + 2.2));
      over += pill(220, -98, 'the model: fast, sometimes the wrong tool', 'danger', inA(lt, L[1] + 4.6), 'zap');
      over += rail('Design tools that are hard to misuse', 'ink', inA(lt, L[2]));
      over += pill(220, 120, 'relative file paths: mistakes', 'danger', inA(lt, L[2] + 3.6), 'x');
      over += pill(220, 152, 'require absolute paths: fixed', 'mint', inA(lt, L[2] + 6), 'check');
      over += pill(220, 184, 'more time on the tools than on the prompt', 'violet', inA(lt, L[3] + .4));
      var pk = ride(d.pts, lt, L[0] + .8, 1, 'mine') + ride(a.pts, lt, L[0] + 1.4, 1, 'req') + ride(b.pts, lt, L[0] + 2.6, 1, 'req') + ride(c.pts, lt, L[0] + 3.6, 1, 'msg');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var m = D.Connect(Ls.app, Ls.llm, { heads: 'both' }), b = D.Connect(Ls.app, Ls.gate, {});
      var c = D.Connect(Ls.gate, Ls.refund, { variant: 'cut' }), d = D.Connect(Ls.refund, Ls.coins, { variant: 'cut' });
      var ents = D.App({ x: Ls.app.x, y: Ls.app.y }) + D.Model({ x: Ls.llm.x, y: Ls.llm.y }) + D.Gate({ x: Ls.gate.x, y: Ls.gate.y, state: 'closed', highlight: on(0) && !on(1) }) +
        D.Tool({ x: Ls.refund.x, y: Ls.refund.y, mat: 'orange', dim: true }) + D.Coins({ x: Ls.coins.x, y: Ls.coins.y, stacks: [5], dim: true });
      var over = name(Ls.app, 'Your code') + name(Ls.llm, 'The model', 'zap') + name(Ls.gate, 'Owner check') + pill(Ls.refund.x, -46, 'refund_payment', 'plain', 1) + name(Ls.coins, 'Money');
      over += rail('What stops the refund on P-1002?', 'ink', inA(lt, L[0]));
      over += pill(200, -130, 'a check in your code, before the tool runs', 'mint', inA(lt, L[0] + 2.6), 'lock');
      over += pill(200, -98, 'a prompt rule only asks', 'plain', inA(lt, L[0] + 5));
      over += pill(200, 120, 'your normal backend checklist', 'violet', inA(lt, L[1] + .4));
      over += pill(200, 152, 'tool design = API design for a fast, sometimes wrong caller', 'violet', inA(lt, L[1] + 3.6));
      over += pill(200, 184, 'next: share these tools with other apps', 'sand', inA(lt, L[2] + .4));
      var pk = ride(b.pts, lt, L[0] + .6, 1, 'req');
      return { links: m.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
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
