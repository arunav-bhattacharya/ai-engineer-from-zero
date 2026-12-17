/* House 3D frames for "Fix a bot that got worse" (w04d4-fix).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The context is a Budget tray: too much input spills over its side in red; the fixed context fits with room to spare. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A bot that got worse', read: 'Read the exact context', find: 'Top to bottom', local: 'The local trap', select: 'Select',
    trim: 'Trim and compact', order: 'Order and measure', measure: 'A budget per part', check: 'Check it again', moral: 'The moral' };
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
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function tray(x, y, cap, parts, hi) { return D.Budget({ x: x, y: y, cap: cap, parts: parts, highlight: hi }); }

  // too much: the manual and the full history run past a 14-cell tray and spill over its side
  var BIG = [{ n: 1, label: '', mat: 'purple' }, { n: 12, label: 'whole manual', mat: 'green' }, { n: 4, label: '31 turns', mat: 'blue' }, { n: 1, label: '', mat: 'orange' }];
  // the fixed context: 875 tokens, with room to spare
  var FIXED = [{ n: 3, label: 'rules', mat: 'purple' }, { n: 6, label: 'documents', mat: 'green' }, { n: 2, label: '', mat: 'yellow' }, { n: 3, label: 'recent', mat: 'blue' }, { n: 1, label: '', mat: 'orange' }];
  // the exact context -(U)-> you, who read it; the context -(V)-> a token count
  var Rd = { ctx: G.ledger(-112, 56), you: G.person(-252, -14), count: G.table(28, -14, 4, 2) };
  // the current rule and the old table both reach the model; the model -(V)-> a wrong reply
  var Fd = { rule: G.form(-252, -14), old: G.form(-252, 126), llm: G.model(-112, 56), reply: G.form(28, -14) };
  // the manual -(U)-> retrieval -(V)-> three sections; the old table, cut off at the source
  var Sl = { manual: G.docs(-252, -14), app: G.app(-112, 56), secs: G.docs(28, -14), old: G.form(-252, 126) };
  // the older turns -(U)-> a summarizer -(V)-> four bullets; the recent turns -(V)-> the context, kept word for word
  var Tr = { old: G.docs(-252, -14), llm: G.model(-112, 56), sum: G.form(28, -14), recent: G.docs(-252, 126) };
  // ten saved questions -(U)-> the bot -(V)-> a table of results
  var Ck = { qs: G.docs(-252, -14), llm: G.model(-112, 56), res: G.table(28, -14, 5, 2) };
  var gauge = G.gauge(112, 84);

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = tray(-98, 49, 14, lt < f(0, .45) ? [{ n: 1, label: '', mat: 'purple' }, { n: 3, label: 'sections', mat: 'green' }, { n: 2, label: 'turns', mat: 'blue' }, { n: 1, label: '', mat: 'orange' }] : BIG, lt >= L[1]);
      var over = pill(COL(0).x, COL(0).y, 'late fee answers: wrong', 'danger', inA(lt, f(0, .25)));
      over += pill(COL(1).x, COL(1).y, 'the whole 60-page manual', 'sand', inA(lt, f(0, .5)));
      over += pill(COL(2).x, COL(2).y, 'the full chat history', 'sand', inA(lt, f(0, .7)));
      over += pill(COL(3).x, COL(3).y, 'on every call', 'sand', inA(lt, f(0, .85)));
      over += rail('Where do you start? Pause, and make a guess.', 'violet', inA(lt, L[1] + .2));
      return { links: '', ents: ents, packets: '', over: over };
    },

    read: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cnt = inA(lt, L[1]);
      var a = D.Connect(Rd.ctx, Rd.you, {}), b = D.Connect(Rd.ctx, Rd.count, {});
      var st = [lt >= f(1, .35) ? 'ok' : null, lt >= f(1, .6) ? 'bad' : null, lt >= f(1, .85) ? 'bad' : null, lt >= L[2] + .2 ? 'ok' : null];
      var ents = D.Ledger({ x: Rd.ctx.x, y: Rd.ctx.y, rows: 12, highlight: lt < L[1] }) + D.Person({ x: Rd.you.x, y: Rd.you.y, role: 'engineer', face: 'right' }) +
        fade(D.Table({ x: Rd.count.x, y: Rd.count.y, rows: 4, cols: 2, status: st, hl: lt >= L[2] ? 3 : -1, highlight: lt >= L[1] }), cnt);
      var over = name(Rd.ctx, 'The exact context', 'file') + name(Rd.you, 'You', 'user') + fade(name(Rd.count, 'Tokens per part', 'file'), cnt);
      over += pill(COL(0).x, COL(0).y, 'read what the model got', 'mint', inA(lt, f(0, .5)), 'check');
      over += pill(COL(2).x, COL(2).y, 'rules: 180', 'plain', inA(lt, f(1, .35)));
      over += pill(COL(3).x, COL(3).y, 'manual: 41,000', 'danger', inA(lt, f(1, .6)));
      over += pill(COL(4).x, COL(4).y, 'history: 6,200', 'danger', inA(lt, f(1, .85)));
      over += pill(COL(5).x, COL(5).y, 'question: 25 of 47,000+', 'sand', inA(lt, L[2] + .2));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (cnt >= 1 ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, cnt), ents: ents, packets: pk, over: over };
    },

    find: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, clash = lt >= L[1];
      var a = D.Connect(Fd.rule, Fd.llm, {}), b = D.Connect(Fd.old, Fd.llm, {}), c = D.Connect(Fd.llm, Fd.reply, {});
      var ents = D.Form({ x: Fd.rule.x, y: Fd.rule.y, title: 'Manual', rows: [{ label: '...' }, { label: 'fee rule', mark: 'ok' }, { label: '...' }], mat: 'green', highlight: lt >= f(0, .5) && lt < L[1] }) +
        fade(D.Form({ x: Fd.old.x, y: Fd.old.y, title: 'Manual', rows: [{ label: 'old fee table', mark: 'bad' }], mat: 'green', highlight: clash && lt < L[2] }), inA(lt, L[1])) +
        D.Model({ x: Fd.llm.x, y: Fd.llm.y, glow: true }) + D.Form({ x: Fd.reply.x, y: Fd.reply.y, title: 'Reply', rows: [{ label: 'late fee', mark: clash ? 'bad' : undefined }], mat: 'purple', highlight: clash });
      var over = name(Fd.rule, 'Current rule: mid-manual', 'file') + fade(name(Fd.old, 'Fee table of last year', 'file'), inA(lt, L[1])) + name(Fd.llm, 'The model') + name(Fd.reply, 'A wrong fee', 'file');
      over += pill(COL(0).x, COL(0).y, 'read top to bottom', 'plain', inA(lt, .3));
      over += pill(COL(1).x, COL(1).y, 'the rule: deep in the middle', 'sand', inA(lt, f(0, .55)));
      over += pill(COL(3).x, COL(3).y, 'two fee rules clash', 'danger', inA(lt, f(1, .6)));
      over += pill(COL(5).x, COL(5).y, 'the judge got the box', 'violet', inA(lt, L[2] + .3), 'user');
      over += pill(COL(6).x, COL(6).y, '400 pages, key page buried', 'violet', inA(lt, f(2, .55)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (clash ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'poison') : '') + loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + fade(b.svg, inA(lt, L[1])) + c.svg, ents: ents, packets: pk, over: over };
    },

    local: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[2];
      var ents = tray(-98, 49, fix ? 14 : 6, fix ? [{ n: 12, label: 'the whole input', mat: 'green' }] : [{ n: 12, label: 'input', mat: 'green' }], fix);
      var over = pill(COL(0).x, COL(0).y, 'a local trap', 'danger', inA(lt, f(0, .3)));
      over += pill(COL(1).x, COL(1).y, 'llamacpp: cut, no error', 'danger', inA(lt, f(0, .7)));
      over += pill(COL(3).x, COL(3).y, 'under 24 GiB of GPU memory', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'default: about 4,000 tokens', 'sand', inA(lt, f(1, .4)));
      over += pill(COL(5).x, COL(5).y, '32 GB test Mac: 32,768', 'mint', inA(lt, f(1, .75)));
      over += pill(COL(6).x, COL(6).y, 'raise it: settings or num_ctx', 'mint', inA(lt, L[2] + .3), 'check');
      over += pill(COL(7).x, COL(7).y, 'check it: ollama ps', 'mint', inA(lt, f(2, .7)), 'check');
      over += pill(-98, 142, fix ? 'a bigger context' : 'the default window', fix ? 'mint' : 'plain', inA(lt, .4));
      return { links: '', ents: ents, packets: '', over: over };
    },

    select: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, gone = lt >= f(1, .3);
      var a = D.Connect(Sl.manual, Sl.app, {}), b = D.Connect(Sl.app, Sl.secs, {}), c = D.Connect(Sl.old, Sl.app, { variant: 'cut' });
      var ents = D.Docs({ x: Sl.manual.x, y: Sl.manual.y, count: 9 }) + D.App({ x: Sl.app.x, y: Sl.app.y, highlight: lt < L[1] }) +
        D.Docs({ x: Sl.secs.x, y: Sl.secs.y, count: 3, highlight: lt >= f(0, .5) && lt < L[1] }) +
        fade(D.Form({ x: Sl.old.x, y: Sl.old.y, title: 'Old table', rows: [{ label: 'last year', mark: 'bad' }], mat: 'green', highlight: lt >= L[1] }), 1 - inA(lt, f(1, .3)) * .85);
      var over = name(Sl.manual, 'The manual', 'file') + name(Sl.app, 'Retrieval') + name(Sl.secs, 'Three sections', 'file', null, 36) +
        fade(name(Sl.old, gone ? 'Deleted at the source' : 'Fee table of last year', 'file', gone ? 'danger' : 'plain'), inA(lt, L[1]));
      over += pill(COL(0).x, COL(0).y, '1. select', 'violet', inA(lt, f(0, .2)));
      over += pill(COL(1).x, COL(1).y, 'the 3 sections that match', 'mint', inA(lt, f(0, .55)), 'check');
      over += pill(COL(3).x, COL(3).y, 'delete the old fee table', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(4).x, COL(4).y, 'a documents bug: fix it there', 'sand', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, f(0, .5), 99, 1.3, 'mine');
      return { links: a.svg + b.svg + fade(c.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },

    trim: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Tr.old, Tr.llm, {}), b = D.Connect(Tr.llm, Tr.sum, {});
      var n = lt < f(0, .55) ? 0 : Math.min(4, 1 + Math.floor((lt - f(0, .55)) / .5));
      var ents = D.Docs({ x: Tr.old.x, y: Tr.old.y, count: 8 }) + D.Model({ x: Tr.llm.x, y: Tr.llm.y, glow: true, highlight: lt >= L[1] }) +
        D.Form({ x: Tr.sum.x, y: Tr.sum.y, title: 'Summary', rows: n ? [{ label: 'bullet' }, { label: '$ amount', mark: 'ok' }, { label: 'ref number', mark: 'ok' }, { label: 'bullet' }].slice(0, n) : [{ label: '' }], mat: 'yellow' }) +
        D.Docs({ x: Tr.recent.x, y: Tr.recent.y, count: 4, highlight: lt >= f(0, .2) && lt < f(0, .55) });
      var over = name(Tr.old, '27 older turns', 'file') + name(Tr.llm, 'The summarizer') + name(Tr.sum, 'Four bullets', 'file') + name(Tr.recent, 'Last 4 turns: kept', 'file');
      over += pill(COL(0).x, COL(0).y, '2. trim and compact', 'violet', inA(lt, .3));
      over += pill(COL(1).x, COL(1).y, 'last 4 turns, word for word', 'mint', inA(lt, f(0, .3)), 'check');
      over += pill(COL(2).x, COL(2).y, '27 turns into 4 bullets', 'mint', inA(lt, f(0, .65)), 'check');
      over += pill(COL(4).x, COL(4).y, 'amounts: exact', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y, 'the reference number: exact', 'sand', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, f(0, .55), 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var at = [f(1, .05), f(1, .25), f(1, .45), f(1, .65), f(1, .85)];
      var shown = FIXED.map(function (p, i) { return lt >= at[i] ? p : { n: p.n, empty: true }; });
      var ents = tray(-98, 49, 18, shown, lt >= L[2]);
      var over = pill(COL(0).x, COL(0).y, '3. order and measure', 'violet', inA(lt, .3));
      var nums = ['rules: 180', 'documents: 420', 'summary: 90', 'recent turns: 160', 'question: 25'];
      nums.forEach(function (t, i) { over += pill(COL(i + 1).x, COL(i + 1).y, t, 'plain', inA(lt, at[i])); });
      over += pill(COL(7).x, COL(7).y, '875 in total: about 50x less', 'mint', inA(lt, L[2] + .3), 'check');
      over += pill(-224, 140, 'rules on top', 'plain', inA(lt, f(0, .5))) + pill(104, -20, 'question last', 'mint', inA(lt, f(0, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    measure: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, budg = lt >= L[1], alert = lt >= L[2];
      var parts = budg ? [{ n: 3, label: 'rules', mat: 'purple' }, { n: 6, label: 'documents', mat: 'green' }, { n: 1, empty: true }, { n: 2, label: '', mat: 'yellow' }, { n: 3, label: 'recent', mat: 'blue' }, { n: 1, label: '', mat: 'orange' }] : FIXED;
      var ents = tray(-98, 49, 18, parts, budg && !alert) +
        fade(D.Gauge({ x: gauge.x, y: gauge.y, value: alert ? .55 + .35 * cl((lt - L[2] - .4) / 1.6) : .55, highlight: alert }), inA(lt, L[2]));
      var over = fade(name(gauge, 'Near the model limit?'), inA(lt, L[2]));
      over += pill(COL(0).x, COL(0).y, 'measure the budget', 'plain', inA(lt, .3));
      over += pill(COL(1).x, COL(1).y, '1 token: about 4 characters', 'sand', inA(lt, f(0, .5)));
      over += pill(COL(2).x, COL(2).y, 'the provider counter: exact', 'sand', inA(lt, f(0, .8)));
      over += pill(COL(4).x, COL(4).y, 'a budget for each part', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(5).x, COL(5).y, 'a long chat cannot push out', 'plain', inA(lt, f(1, .55)));
      over += pill(COL(6).x, COL(6).y, 'an alert, like disk usage', 'mint', inA(lt, f(2, .6)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    check: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ck.qs, Ck.llm, {}), b = D.Connect(Ck.llm, Ck.res, {});
      var k = Math.min(5, Math.floor(cl((lt - f(0, .3)) / Math.max(1, E[0] - L[0])) * 6)), st = [0, 1, 2, 3, 4].map(function (i) { return i < k ? 'ok' : null; });
      var ents = D.Docs({ x: Ck.qs.x, y: Ck.qs.y, count: 5 }) + D.Model({ x: Ck.llm.x, y: Ck.llm.y, glow: true }) +
        D.Table({ x: Ck.res.x, y: Ck.res.y, rows: 5, cols: 2, status: st, highlight: lt < L[1] });
      var over = name(Ck.qs, 'Ten fee questions', 'file', null, -30) + name(Ck.llm, 'The bot') + name(Ck.res, 'Answer and section', 'file', null, 36);
      over += pill(COL(0).x, COL(0).y, 'run them again', 'plain', inA(lt, f(0, .3)));
      over += pill(COL(1).x, COL(1).y, 'which section each one used', 'mint', inA(lt, f(0, .7)), 'check');
      over += pill(COL(3).x, COL(3).y, 'a token alert per part', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(4).x, COL(4).y, 'the next change: in your logs', 'sand', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = tray(-98, 49, 18, FIXED, lt < L[1]);
      var over = rail('Start with the exact context that the model got', 'mint', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'read it', 'violet', inA(lt, L[1] + .1));
      over += pill(COL(3).x, COL(3).y, 'select', 'violet', inA(lt, f(1, .35)));
      over += pill(COL(4).x, COL(4).y, 'trim', 'violet', inA(lt, f(1, .5)));
      over += pill(COL(5).x, COL(5).y, 'order', 'violet', inA(lt, f(1, .65)));
      over += pill(COL(6).x, COL(6).y, 'measure', 'violet', inA(lt, f(1, .8)), 'check');
      over += rail('Next: prompts as code, with versions', 'violet', inA(lt, L[2] + .2), 1);
      return { links: '', ents: ents, packets: '', over: over };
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
