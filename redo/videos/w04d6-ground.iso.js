/* House 3D frames for "Sources in, a safe way out, and checked quotes" (w04d6-ground).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a witness in a billing dispute: answer only from the documents, point to the line, and the investigator checks it. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Eleven at night', witness: 'A witness and an investigator', ground: 'Grounding', out: 'A safe way out', quotes: 'Quotes first',
    check: 'Check every quote', cite: 'Citations', holiday: 'A question with no source', moral: 'The moral' };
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
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // a customer -(U)-> the bot -(V)-> its reply
  var Q = { cust: G.person(-252, -14), bot: G.model(-112, 56), reply: G.form(28, -14) };
  // the documents -(U)-> the witness -(V)-> the line; the line -(-U)-> the investigator
  var Wt = { docs: G.docs(-252, -14), wit: G.person(-112, 56), line: G.form(28, -14), inv: G.person(-112, -84) };
  // the sources -(U)-> the model -(V)-> the reply
  var Gr = { src: G.form(-252, -14), llm: G.model(-112, 56), reply: G.form(28, -14) };
  function grounded(lt, o) {
    var a = D.Connect(Gr.src, Gr.llm, {}), b = D.Connect(Gr.llm, Gr.reply, {});
    var ents = D.Form({ x: Gr.src.x, y: Gr.src.y, title: 'Sources', rows: o.src || [{ label: 'id="cutoff"', mark: 'ok' }, { label: 'id="fees-2"' }], mat: 'green', highlight: o.hiSrc }) +
      D.Model({ x: Gr.llm.x, y: Gr.llm.y, glow: true, highlight: o.hiLlm }) + D.Form({ x: Gr.reply.x, y: Gr.reply.y, title: 'Reply', rows: o.reply, mat: 'purple', highlight: o.hiReply });
    var over = name(Gr.src, 'Sources, tagged with ids', 'file') + name(Gr.llm, 'The bot') + name(Gr.reply, o.replyName || 'The reply', 'file');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, o.bad ? 'poison' : 'mine');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  // the model -(U)-> your code -(V)-> a human agent; your code -(U)-> the fallback log
  var Ot = { llm: G.model(-252, -14), app: G.app(-112, 56), human: G.person(28, -14), log: G.ledger(28, 126) };
  // the quotes JSON -(U)-> the quote check -(V)-> the customer; the sources -(V)-> the check
  var Ck = { json: G.form(-252, -14), app: G.app(-112, 56), out: G.form(28, -14), src: G.docs(-252, 126) };
  // a document -(U)-> Claude -(V)-> a reply with citations; structured output, cut
  var Ct = { doc: G.docs(-252, -14), llm: G.model(-112, 56), reply: G.form(28, -14), so: G.form(-252, 126) };
  // a customer -(U)-> the bot -(V)-> your code -(-U)-> a human agent
  var Hd = { cust: G.person(-252, -14), bot: G.model(-112, 56), app: G.app(28, -14), human: G.person(-112, -84) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, said = lt >= f(1, .15);
      var a = D.Connect(Q.cust, Q.bot, {}), b = D.Connect(Q.bot, Q.reply, {});
      var ents = D.Person({ x: Q.cust.x, y: Q.cust.y, role: 'customer', face: 'right', highlight: lt < L[1] }) + D.Model({ x: Q.bot.x, y: Q.bot.y, glow: true }) +
        fade(D.Form({ x: Q.reply.x, y: Q.reply.y, title: 'Reply', rows: [{ label: 'yes: before midnight' }], mat: 'purple', highlight: said }), inA(lt, f(1, .1)));
      var over = name(Q.cust, 'A customer', 'user') + name(Q.bot, 'The bot, no sources') + fade(name(Q.reply, 'Sounds right', 'file'), inA(lt, f(1, .1)));
      over += pill(COL(0).x, COL(0).y, 'pay at 11 p.m.: on time?', 'plain', inA(lt, f(0, .5)));
      over += pill(COL(2).x, COL(2).y, 'no sources in the prompt', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'yes, before midnight', 'plain', inA(lt, f(1, .3)));
      over += rail('Is it true? Pause, and make a guess.', 'violet', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (said ? loop(b.pts, lt, f(1, .15), 99, 1.3, 'poison') : '');
      return { links: a.svg + fade(b.svg, inA(lt, f(1, .1))), ents: ents, packets: pk, over: over };
    },

    witness: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, w = inA(lt, L[1]), chk = inA(lt, f(1, .5));
      var a = D.Connect(Wt.docs, Wt.wit, {}), b = D.Connect(Wt.wit, Wt.line, {}), c = D.Connect(Wt.line, Wt.inv, {});
      var ents = lt < L[1] ? D.Person({ x: Q.cust.x, y: Q.cust.y, role: 'customer', face: 'right' }) + D.Model({ x: Q.bot.x, y: Q.bot.y, glow: true }) +
          D.Form({ x: Q.reply.x, y: Q.reply.y, title: 'Reply', rows: [{ label: 'before midnight', mark: 'bad' }], mat: 'purple', highlight: true })
        : D.Docs({ x: Wt.docs.x, y: Wt.docs.y, count: 3 }) + D.Person({ x: Wt.wit.x, y: Wt.wit.y, role: 'person', face: 'right', highlight: lt < f(1, .5) }) +
          D.Form({ x: Wt.line.x, y: Wt.line.y, title: 'Testimony', rows: [{ label: 'see line 4', mark: 'ok' }], mat: 'yellow' }) +
          fade(D.Person({ x: Wt.inv.x, y: Wt.inv.y, role: 'staff', face: 'right', highlight: chk >= 1 && lt < L[2] }), chk);
      var over = lt < L[1] ? name(Q.cust, 'A customer', 'user') + name(Q.bot, 'The bot') + name(Q.reply, 'Invented', 'file', 'danger') + pill(COL(1).x, COL(1).y, 'a gap, filled with a guess', 'danger', inA(lt, f(0, .5)))
        : fade(name(Wt.docs, 'The documents', 'file') + name(Wt.wit, 'The witness', 'user') + name(Wt.line, 'Points to the line', 'file'), w) + fade(name(Wt.inv, 'Investigator', 'user'), chk);
      if (lt >= L[1]) {
        over += pill(COL(0).x, COL(0).y, 'answer only from these', 'sand', inA(lt, f(1, .3)));
        over += pill(COL(1).x, COL(1).y, 'point to the line', 'sand', inA(lt, f(1, .5)));
        over += pill(COL(2).x, COL(2).y, 'I do not know: fine', 'mint', inA(lt, f(1, .8)), 'check');
        over += rail('Map it, part by part', 'violet', inA(lt, L[2]));
        over += pill(COL(4).x, COL(4).y, 'the witness = the model', 'violet', inA(lt, f(2, .15)));
        over += pill(COL(5).x, COL(5).y, 'the documents = the sources', 'violet', inA(lt, f(2, .35)));
        over += pill(COL(6).x, COL(6).y, 'the line = a quote', 'violet', inA(lt, f(2, .6)));
        over += pill(COL(7).x, COL(7).y, 'the investigator = your code', 'violet', inA(lt, f(2, .82)));
      }
      var links = lt < L[1] ? D.Connect(Q.cust, Q.bot, {}).svg + D.Connect(Q.bot, Q.reply, {}).svg : a.svg + b.svg + fade(c.svg, chk);
      var pk = lt < L[1] ? '' : loop(a.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .8, 99, 1.3, 'mine') + (chk >= 1 ? loop(c.pts, lt, f(1, .55), 99, 1.3, 'req') : '');
      return { links: links, ents: ents, packets: pk, over: over };
    },

    ground: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, right = lt >= L[3];
      var g = grounded(lt, { reply: right ? [{ label: 'next business day', mark: 'ok' }, { label: 'cite: cutoff', mark: 'ok' }] : [{ label: '...' }], hiSrc: lt >= L[1] && lt < L[3], hiReply: right, replyName: right ? 'Follows the real rule' : 'The reply' });
      var over = g.over + rail('Grounding: answer only from the facts you give', 'ink', inA(lt, f(0, .4)) * (lt < L[1] ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'the core idea behind RAG', 'violet', inA(lt, f(0, .7)));
      over += pill(COL(2).x, COL(2).y, 'a tagged block with an id', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'answer only from the sources', 'sand', inA(lt, f(1, .6)));
      over += pill(COL(4).x, COL(4).y, 'cite the id for each claim', 'sand', inA(lt, L[2] + .3));
      over += pill(COL(5).x, COL(5).y, 'a clash? prefer the newest', 'sand', inA(lt, f(2, .65)));
      over += pill(COL(7).x, COL(7).y, 'after 8 pm: next business day', 'mint', inA(lt, L[3] + .4), 'check');
      return { links: g.links, ents: g.ents, packets: g.packets, over: over };
    },

    out: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, spot = inA(lt, L[2]);
      var a = D.Connect(Ot.llm, Ot.app, {}), b = D.Connect(Ot.app, Ot.human, {}), c = D.Connect(Ot.app, Ot.log, {});
      var ents = D.Model({ x: Ot.llm.x, y: Ot.llm.y, glow: true, highlight: lt < L[2] }) + D.App({ x: Ot.app.x, y: Ot.app.y, highlight: spot >= 1 && lt < f(2, .5) }) +
        fade(D.Person({ x: Ot.human.x, y: Ot.human.y, role: 'agent', face: 'left' }), spot) + fade(D.Ledger({ x: Ot.log.x, y: Ot.log.y, rows: 5, highlight: lt >= f(2, .5) }), inA(lt, f(2, .5)));
      var over = name(Ot.llm, 'The model') + name(Ot.app, 'Your code') + fade(name(Ot.human, 'A human agent', 'user'), spot) + fade(name(Ot.log, 'Fallback log', 'file'), inA(lt, f(2, .5)));
      over += pill(COL(0).x, COL(0).y, 'a safe way out', 'mint', inA(lt, f(0, .25)), 'check');
      over += pill(COL(1).x, COL(1).y, 'Anthropic: far less false info', 'plain', inA(lt, f(0, .7)), 'file');
      over += pill(COL(3).x, COL(3).y, 'I do not have that information', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'when to use it: it is allowed', 'sand', inA(lt, f(1, .6)));
      over += pill(COL(6).x, COL(6).y, 'spot it: send to a human', 'mint', inA(lt, L[2] + .3), 'check');
      over += pill(COL(7).x, COL(7).y, 'log it: the docs to write next', 'mint', inA(lt, f(2, .6)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (spot >= 1 ? loop(b.pts, lt, L[2] + .4, 99, 1.3, 'req') : '') + (lt >= f(2, .5) ? loop(c.pts, lt, f(2, .55), 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, spot) + fade(c.svg, inA(lt, f(2, .5))), ents: ents, packets: pk, over: over };
    },

    quotes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= L[1];
      var g = grounded(lt, { src: [{ label: 'long document' }, { label: 'long document' }], reply: two ? [{ label: '"quotes": [...]', mark: lt >= f(1, .5) ? 'ok' : undefined }, { label: '"answer": ...' }] : [{ label: '...' }], hiReply: two });
      var over = g.over + pill(COL(0).x, COL(0).y, 'a witness knows a guess', 'plain', inA(lt, f(0, .3)), 'user');
      over += pill(COL(1).x, COL(1).y, 'a model often does not', 'danger', inA(lt, f(0, .55)));
      over += pill(COL(2).x, COL(2).y, 'so the check lives in code', 'mint', inA(lt, f(0, .8)), 'check');
      over += pill(COL(4).x, COL(4).y, '1. copy word-for-word quotes', 'violet', inA(lt, f(1, .3)));
      over += pill(COL(5).x, COL(5).y, '2. answer only from them', 'violet', inA(lt, f(1, .75)));
      over += pill(COL(7).x, COL(7).y, 'exact words, right before', 'sand', inA(lt, L[2] + .3));
      return { links: g.links, ents: g.ents, packets: g.packets, over: over };
    },

    check: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bad = lt >= L[1] && lt < L[2], ok = lt >= L[2];
      var a = D.Connect(Ck.json, Ck.app, {}), s = D.Connect(Ck.src, Ck.app, {}), b = D.Connect(Ck.app, Ck.out, { variant: bad ? 'cut' : 'solid' });
      var ents = D.Form({ x: Ck.json.x, y: Ck.json.y, title: 'JSON', rows: [{ label: '"quotes"', mark: bad ? 'bad' : (ok ? 'ok' : undefined) }, { label: '"answer"' }], mat: 'purple' }) +
        D.Docs({ x: Ck.src.x, y: Ck.src.y, count: 2 }) + D.App({ x: Ck.app.x, y: Ck.app.y, highlight: true }) +
        D.Form({ x: Ck.out.x, y: Ck.out.y, title: 'Customer', rows: bad ? [{ label: 'fallback', mark: 'bad' }] : [{ label: ok ? 'next business day' : '...', mark: ok ? 'ok' : undefined }], mat: 'yellow', highlight: ok });
      var over = name(Ck.json, 'Quotes, then the answer', 'file') + name(Ck.src, 'The sources', 'file') + name(Ck.app, 'Quote check') + name(Ck.out, bad ? 'Blocked' : (ok ? 'Verified' : 'The customer'), 'file', bad ? 'danger' : (ok ? 'mint' : 'plain'));
      over += pill(COL(0).x, COL(0).y, 'quotes in a JSON field, first', 'sand', inA(lt, f(0, .3)));
      over += pill(COL(1).x, COL(1).y, 'is each quote in the sources?', 'mint', inA(lt, f(0, .7)), 'check');
      over += pill(COL(3).x, COL(3).y, 'not found: block, fall back', 'danger', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'short quotes: no rewording', 'sand', inA(lt, f(1, .65)));
      over += pill(COL(6).x, COL(6).y, '"Later payments post the next', 'plain', inA(lt, f(2, .3)));
      over += pill(COL(7).x, COL(7).y, 'business day." Found.', 'mint', inA(lt, f(2, .45)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(s.pts, lt, .6, 99, 1.3, 'msg', false, 'rect') + (bad ? '' : loop(b.pts, lt, 1.2, 99, 1.3, 'mine'));
      return { links: a.svg + s.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    cite: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, so = inA(lt, L[1]);
      var a = D.Connect(Ct.doc, Ct.llm, {}), b = D.Connect(Ct.llm, Ct.reply, {}), c = D.Connect(Ct.so, Ct.llm, { variant: 'cut' });
      var ents = D.Docs({ x: Ct.doc.x, y: Ct.doc.y, count: 2 }) + D.Model({ x: Ct.llm.x, y: Ct.llm.y, glow: true }) +
        D.Form({ x: Ct.reply.x, y: Ct.reply.y, title: 'Reply', rows: [{ label: 'cited text', mark: 'ok' }, { label: 'its location', mark: 'ok' }], mat: 'purple', highlight: lt < L[1] }) +
        fade(D.Form({ x: Ct.so.x, y: Ct.so.y, title: 'Schema', rows: [{ label: 'structured' }], mat: 'orange', highlight: so >= 1 }), so);
      var over = name(Ct.doc, 'Citations: enabled', 'file') + name(Ct.llm, 'Claude') + name(Ct.reply, 'Text and location', 'file') + fade(name(Ct.so, 'Structured outputs', 'file'), so);
      over += pill(COL(0).x, COL(0).y, 'built-in Citations', 'violet', inA(lt, f(0, .25)));
      over += pill(COL(1).x, COL(1).y, 'cited text, and where it is', 'plain', inA(lt, f(0, .55)));
      over += pill(COL(2).x, COL(2).y, 'cited text: no output tokens', 'mint', inA(lt, f(0, .85)), 'check');
      over += pill(COL(4).x, COL(4).y, 'with structured outputs?', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y, 'a 400 error', 'danger', inA(lt, f(1, .65)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg + fade(c.svg, so), ents: ents, packets: pk, over: over };
    },

    holiday: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fb = lt >= L[1];
      var a = D.Connect(Hd.cust, Hd.bot, {}), b = D.Connect(Hd.bot, Hd.app, {}), c = D.Connect(Hd.app, Hd.human, {});
      var ents = D.Person({ x: Hd.cust.x, y: Hd.cust.y, role: 'customer', face: 'right', highlight: !fb }) + D.Model({ x: Hd.bot.x, y: Hd.bot.y, glow: true }) +
        fade(D.App({ x: Hd.app.x, y: Hd.app.y, highlight: fb && lt < f(1, .55) }), inA(lt, L[1])) + fade(D.Person({ x: Hd.human.x, y: Hd.human.y, role: 'agent', face: 'right', highlight: lt >= f(1, .55) }), inA(lt, f(1, .5)));
      var over = name(Hd.cust, 'A customer', 'user') + name(Hd.bot, 'The grounded bot') + fade(name(Hd.app, 'Spots the phrase'), inA(lt, L[1])) + fade(name(Hd.human, 'Human agent', 'user'), inA(lt, f(1, .5)));
      over += pill(COL(0).x, COL(0).y, 'a public holiday: on time?', 'plain', inA(lt, f(0, .4)));
      over += pill(COL(1).x, COL(1).y, 'no source covers it', 'sand', inA(lt, f(0, .8)));
      over += pill(COL(3).x, COL(3).y, 'the fallback phrase', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(4).x, COL(4).y, 'a human, instead of a guess', 'mint', inA(lt, f(1, .6)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (fb ? loop(b.pts, lt, L[1], 99, 1.3, 'mine') + loop(c.pts, lt, f(1, .5), 99, 1.3, 'req') : '');
      return { links: a.svg + fade(b.svg, inA(lt, L[1])) + fade(c.svg, inA(lt, f(1, .5))), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var g = grounded(lt, { reply: [{ label: '"quotes": checked', mark: 'ok' }, { label: 'next business day', mark: 'ok' }], hiReply: lt >= L[1] && lt < L[2], replyName: 'Checked in code' });
      var over = g.over + rail('No sources, no way out: a guess', 'ink', inA(lt, f(0, .5)) * (lt < L[1] ? 1 : 0));
      over += pill(COL(2).x, COL(2).y, 'sources in, with ids', 'violet', inA(lt, L[1] + .1));
      over += pill(COL(3).x, COL(3).y, 'a safe way out', 'violet', inA(lt, f(1, .35)));
      over += pill(COL(4).x, COL(4).y, 'every quote checked in code', 'violet', inA(lt, f(1, .65)), 'check');
      over += rail('Next: exact values, and a count of wrong answers', 'violet', inA(lt, L[2] + .2), 1);
      return { links: g.links, ents: g.ents, packets: g.packets, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
