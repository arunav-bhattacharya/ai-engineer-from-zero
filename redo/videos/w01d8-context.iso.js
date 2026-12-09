/* House 3D frames for "What the model sees" (w01d8-context).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The call line runs Your code -V(13)-> the context window (a Budget tray, 16 cells) -V(16)-> the model, and the customer,
   the policy docs, the schema form or the manual sit 7 cells up the U line from your code (one at a time).
   The analogy scene has its own floor: You -U(12)-> the new hire -V(10)-> the folder. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'A call you know', again: 'Send more?', brief: 'A new hire', predict: 'Make a guess', name: 'Name it', limits: 'The limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function chat(x, y, text, tone, a, max, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail || 'bl', max: max || 170 }), a); }
  function bot(text, tone, a) { return chat(BOT_SAY.x, BOT_SAY.y, text, tone, a, 120, 'tl'); }
  var RX = 262, RY = [-60, -28, 4, 36], LOW = [{ x: 60, y: 122 }, { x: 60, y: 154 }, { x: 60, y: 186 }];
  function right(i, text, tone, a) { return pill(RX, RY[i], text, tone, a); }
  function low(i, text, tone, a) { return pill(LOW[i].x, LOW[i].y, text, tone, a); }

  // the call line (top-face centres on grid nodes)
  var M = { side: G.person(-308, 14), docs: G.docs(-308, 14), form: G.form(-308, 14), shelf: G.shelf(-308, 14),
    app: G.app(-210, 63), win: G.budget(-28, -28, 16), llm: G.model(196, -140) };
  var CUST_SAY = { x: -280, y: -62 }, BOT_SAY = { x: 322, y: -98 };
  // the analogy floor
  var B = { you: G.person(-224, 0), hire: G.person(-56, 84), folder: G.docs(84, 14) };

  var part = function (n, label, mat, o) { return Object.assign({ n: n, label: label, mat: mat }, o || {}); };
  var Q1 = part(1, '', 'yellow');
  // grow: show the first k parts, where k counts the times in `at` that lt has passed
  function grow(parts, at, lt) { var k = at.filter(function (t) { return lt >= t; }).length; return parts.slice(0, k); }

  // o: side ('side' | 'docs' | 'form' | 'shelf' | null), parts, hiWin, hiApp, hiSide, guess, busy, rows, formTitle, count, sideName
  function callLine(lt, o) {
    var a = D.Connect(M.app, M.win, { variant: o.hotA ? 'solid' : 'dashed' }), b = D.Connect(M.win, M.llm, { variant: o.hotB ? 'solid' : 'dashed', heads: o.both ? 'both' : 'end' });
    var c = o.side ? D.Connect(M[o.side], M.app, { variant: o.hotC ? 'solid' : 'dashed', heads: o.side === 'form' ? 'both' : 'end' }) : null;
    var ents = '';
    if (o.side === 'side') ents += D.Person({ x: M.side.x, y: M.side.y, role: 'customer', face: 'right', highlight: o.hiSide });
    if (o.side === 'docs') ents += D.Docs({ x: M.docs.x, y: M.docs.y, count: o.count || 3, highlight: o.hiSide });
    if (o.side === 'shelf') ents += D.Shelf({ x: M.shelf.x, y: M.shelf.y, highlight: o.hiSide });
    if (o.side === 'form') ents += D.Form({ x: M.form.x, y: M.form.y, title: o.formTitle || 'Triage', rows: o.rows, highlight: o.hiSide });
    ents += D.App({ x: M.app.x, y: M.app.y, highlight: o.hiApp }) +
      D.Budget({ x: M.win.x, y: M.win.y, cap: 16, parts: o.parts || [], highlight: o.hiWin }) +
      D.Model({ x: M.llm.x, y: M.llm.y, mat: o.guess ? 'orange' : 'blue', highlight: o.hiLlm, glow: o.hiLlm });
    var sideName = { side: 'Customer', docs: 'Fee policy', form: 'Schema: Triage', shelf: 'Policy: 4,000 pages' };
    var over = name(M.app, 'Your code', null, o.hiApp ? 'mint' : 'plain') + name(M.llm, 'The model', null, o.hiLlm ? 'mint' : 'plain') +
      pill(-170, -98, 'Context window', o.hiWin ? 'mint' : 'plain', 1) +
      (o.side ? name(M[o.side], o.sideName || sideName[o.side], o.side === 'side' ? 'user' : o.side === 'docs' ? 'file' : null, o.hiSide ? 'mint' : 'plain') : '');
    return { a: a, b: b, c: c, links: a.svg + b.svg + (c ? c.svg : ''), ents: ents, over: over };
  }
  var FULL = [part(3, 'system', 'blue'), part(6, 'policy', 'purple'), part(3, 'history', 'purple'), Q1];
  var MORE = [part(2, 'system', 'blue'), part(10, 'all 40 sections', 'purple'), part(3, 'full chat', 'purple'), Q1];
  var CLASH = [part(2, 'system', 'blue'), part(9, 'all 40 sections', 'purple'), part(1, '', 'orange'), part(3, 'full chat', 'purple'), Q1];
  var SHARES = [part(3.4, 'system', 'blue'), part(8.6, '3 policy sections', 'purple'), part(3.4, 'chat', 'purple'), part(0.4, '', 'yellow')];
  var LEAN = [part(3, 'briefing', 'blue'), part(3, 'Sec 40', 'purple'), part(2, 'turns', 'purple'), Q1, { n: 7, empty: true }];
  var SCHEMA = [part(2, 'system', 'blue'), part(3, 'schema', 'green'), part(2, 'ticket', 'purple'), { n: 7, empty: true }, part(2, 'reply', 'green', { empty: true })];
  var ok = function (bill) { return [{ label: 'label', mark: 'ok' }, { label: 'bill', mark: bill || 'ok' }, { label: 'amount', mark: 'ok' }, { label: 'human', mark: 'ok' }]; };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var e = callLine(lt, { side: 'side', hiSide: on(1) && !on(2), hotC: on(1), hotA: on(2), parts: on(2) ? grow(FULL, [L[2], L[2] + .5, L[2] + 1, L[2] + 1.5], lt) : [], hiWin: on(2) });
      var over = e.over;
      over += chat(CUST_SAY.x, CUST_SAY.y, 'Why was I charged a late fee?', 'ask', inA(lt, L[1]), 220);
      over += rail('How much of what it reads is the question?', 'ink', inA(lt, L[2] + 1.6), 0);
      over += rail('Make a guess: half? a tenth?', 'violet', inA(lt, L[3]), 1);
      var pk = ride(e.c.pts, lt, L[1] + .4, 1.0, 'msg') + ride(e.a.pts, lt, L[2], 1.2, 'req');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    why: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var thin = [part(1, '', 'blue'), Q1];
      var e = callLine(lt, { side: 'side', hotA: on(2), hotB: on(2), hiWin: during(2, 3), hiLlm: on(4), guess: on(4), parts: on(3) ? thin : [], hiSide: during(4) });
      var over = e.over;
      over += rail('A function call', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += right(0, 'late_fee(amount, days)', 'ink', inA(lt, L[0] + .8) * (on(3) ? 0 : 1));
      over += right(1, 'it sees its arguments, nothing else', 'mint', inA(lt, L[1]) * (on(3) ? 0 : 1));
      over += rail('A model call: only what it carries', 'violet', inA(lt, L[2]), 0);
      over += low(0, 'system prompt: "Answer customer questions."', 'sand', inA(lt, L[3]));
      over += bot('Sorry! We will refund the fee.', 'bad', inA(lt, L[4] + 1));
      over += low(1, 'no such rule: the model guessed', 'danger', inA(lt, L[4] + 3.5));
      var pk = loop(e.a.pts, lt, L[2], L[3], 1.0, 'req') + ride(e.b.pts, lt, L[2] + 1.1, 1.0, 'req') + ride(e.b.pts, lt, L[4], 1.0, 'back', true);
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    again: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var parts = on(3) ? CLASH : on(1) ? grow(MORE, [L[1] + .4, L[1] + 1, L[1] + 1.8, L[1] + 2.4], lt) : [];
      var e = callLine(lt, { side: on(1) ? 'docs' : 'side', count: 40, hotC: during(1, 2), hotA: during(1, 3), hotB: on(2),
        hiSide: during(1, 2), hiWin: during(1, 2) || during(3, 4), guess: on(3), hiLlm: during(3, 4), parts: parts });
      var over = e.over;
      over += rail('The obvious fix: send more', 'ink', inA(lt, L[0]), 0);
      over += right(0, 'slower: more tokens to read', 'sand', inA(lt, L[2]));
      over += right(1, 'costlier: you pay per token', 'sand', inA(lt, L[2] + 1.2));
      over += right(2, 'Section 40: $25', 'mint', inA(lt, L[3]));
      over += right(3, 'an old copy: $35', 'danger', inA(lt, L[3] + .8));
      over += bot('The late fee is $25, or $35.', 'bad', inA(lt, L[3] + 3));
      over += rail('Well. More did not help.', 'ink', inA(lt, L[4]), 1);
      var pk = ride(e.c.pts, lt, L[1] + .2, 1.0, 'write') + loop(e.a.pts, lt, L[1] + 1, L[3], 1.1, 'req') + loop(e.b.pts, lt, L[2], L[3], 1.6, 'req');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    brief: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(B.you, B.hire, { variant: on(1) ? 'solid' : 'dashed' }), b = on(1) ? D.Connect(B.folder, B.hire, {}) : null;
      var ents = D.Person({ x: B.you.x, y: B.you.y, role: 'engineer', face: 'right', highlight: during(0, 1) }) +
        (on(1) ? D.Docs({ x: B.folder.x, y: B.folder.y, count: on(4) ? 40 : 3, highlight: during(3, 5) }) : '') +
        D.Person({ x: B.hire.x, y: B.hire.y, role: 'customer', face: 'left', highlight: during(2, 3) || during(5, 6) });
      var over = name(B.you, 'You', 'user') + name(B.hire, 'A new hire', 'user', during(2, 3) ? 'mint' : 'plain') + (on(1) ? name(B.folder, 'Folder', 'file') : '');
      over += rail('A smart new hire, one task', 'ink', inA(lt, L[0]), 0);
      over += chat(-170, -78, 'Role, task, rules with reasons.', 'note', inA(lt, L[1]), 200);
      over += right(0, 'new hire = the model', 'violet', inA(lt, L[2]));
      over += right(1, 'briefing = the system prompt', 'violet', inA(lt, L[2] + 2));
      over += right(2, 'folder = the rest of the window', 'violet', inA(lt, L[3]));
      over += right(3, 'an old fee sheet can mislead', 'danger', inA(lt, L[4] + 1));
      over += rail('A colleague remembers. The model forgets.', 'danger', inA(lt, L[5] + 2.5) * (on(6) ? 0 : 1), 1);
      over += rail('So: the full briefing, every call', 'mint', inA(lt, L[6]), 1);
      var pk = ride(a.pts, lt, L[1] + .3, 1.1, 'msg') + (b ? ride(b.pts, lt, L[1] + 1.2, 1.1, 'write') : '') + (on(6) ? loop(a.pts, lt, L[6] + .3, 99, 1.1, 'msg') : '');
      return { links: a.svg + (b ? b.svg : ''), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var parts = grow(SHARES, [L[1], L[1] + 2.6, L[2], L[3]], lt);
      var e = callLine(lt, { side: 'docs', hotC: during(1, 2), hotA: on(1), hiWin: on(1), parts: parts });
      var over = e.over;
      over += rail('Count one call in tokens', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1), 0);
      over += right(0, 'system rules: 600', 'sand', inA(lt, L[1]));
      over += right(1, '3 policy sections: 1,500', 'sand', inA(lt, L[1] + 2.6));
      over += right(2, 'chat: 200 + 400', 'sand', inA(lt, L[2]));
      over += rail('And the question?', 'violet', inA(lt, L[2] + 1.4) * (on(3) ? 0 : 1), 0);
      over += right(3, 'question: about 10, under 1%', 'mint', inA(lt, L[3]));
      over += rail('Your code chose the other 99%', 'mint', inA(lt, L[4]), 0);
      var pk = ride(e.c.pts, lt, L[1] + 2.4, 1.0, 'write') + ride(e.a.pts, lt, L[3], 1.0, 'req');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var form = on(3);
      var e = callLine(lt, { side: form ? 'form' : 'docs', rows: ok(), hiSide: during(3, 5), hotC: on(4), hotA: during(1, 3), hotB: on(4), both: form,
        hiWin: during(1, 3), parts: form ? SCHEMA : FULL });
      var over = e.over;
      over += rail('Context engineering', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1), 0);
      over += right(0, 'what goes in, and in what order', 'violet', inA(lt, L[1]) * (on(3) ? 0 : 1));
      over += low(0, 'stable parts first', 'mint', inA(lt, L[2]) * (on(3) ? 0 : 1));
      over += low(1, 'the question last', 'mint', inA(lt, L[2] + 1.2) * (on(3) ? 0 : 1));
      over += rail('Structured output', 'ink', inA(lt, L[3]), 0);
      over += right(0, 'only the tokens that fit the schema', 'mint', inA(lt, L[4]));
      over += rail('The schema: a contract with your code', 'violet', inA(lt, L[5]), 1);
      var pk = loop(e.a.pts, lt, L[1], L[3], 1.1, 'req') + ride(e.b.pts, lt, L[4] + .3, 1.2, 'back', true) + (form && e.c ? ride(e.c.pts, lt, L[4] + 1.6, 1.0, 'msg', true) : '');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var big = on(3), spill = [part(2, 'system', 'blue'), part(17, 'policy', 'purple'), Q1];
      var e = callLine(lt, { side: on(4) ? 'shelf' : big ? 'docs' : 'form', count: 40, rows: ok(on(1) ? 'bad' : 'ok'), formTitle: on(1) ? 'values' : 'Triage',
        hiSide: during(1, 3) || on(4), hiApp: during(2, 3), hotC: during(1, 3) || during(3, 4), hotA: on(3), hiWin: during(3, 4), parts: big ? spill : SCHEMA, both: !big });
      var over = e.over;
      over += rail('Now the limits', 'ink', inA(lt, L[0]), 0);
      over += right(0, 'bill B-9999: no such bill', 'danger', inA(lt, L[1] + 2.5) * (on(3) ? 0 : 1));
      over += right(1, 'check each value that you act on', 'mint', inA(lt, L[2]) * (on(3) ? 0 : 1));
      over += right(2, '3 tries at most, then a person', 'sand', inA(lt, L[2] + 3) * (on(3) ? 0 : 1));
      over += right(0, 'Mac default: about 4,000 tokens', 'danger', inA(lt, L[3]));
      over += right(1, 'pick the few passages that matter', 'mint', inA(lt, L[4] + 1));
      over += rail('That search has a name: RAG', 'violet', inA(lt, L[4] + 3.5), 1);
      var pk = (big ? '' : ride(e.c.pts, lt, L[1] + .5, 1.0, 'msg', true)) + ride(e.c.pts, lt, L[3] + .2, 1.0, 'write') + ride(e.a.pts, lt, L[3] + 1.2, 1.0, 'req');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var e = callLine(lt, { side: on(3) ? 'form' : 'docs', rows: ok(), hiSide: on(3), hotA: on(2), hotB: on(2), hotC: on(3), both: on(3), hiWin: on(2) && !on(3), parts: on(2) ? LEAN : [] });
      var over = e.over;
      over += rail('The moral', 'ink', inA(lt, L[0]), 0);
      over += right(0, 'the model knows only this call', 'ink', inA(lt, L[1]));
      over += right(1, 'brief it · what bears on it · question last', 'violet', inA(lt, L[2] + .5));
      over += right(2, 'shape: the schema · values: your code', 'mint', inA(lt, L[3]));
      over += rail('A small question. The context decides.', 'violet', inA(lt, L[4]), 1);
      over += right(3, 'next: RAG in one picture', 'sand', inA(lt, L[4] + 4.4));
      var pk = loop(e.a.pts, lt, L[2], 99, 1.2, 'req') + loop(e.b.pts, lt, L[2] + .6, 99, 1.2, 'req');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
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
