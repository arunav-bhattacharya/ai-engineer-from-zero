/* House 3D frames for "Trim in code, summarize with care" (w04d4-trim).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the minutes of a long meeting: the chatter goes, the decisions and numbers stay word for word. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Thirty-one turns', code: 'Your code decides', rules: 'Trim rules', minutes: 'The minutes of a meeting', compact: 'Compaction',
    recall: 'Where the minutes stop', long: 'Tasks that outgrow the window', jit: 'Just in time', tools: 'Tools need care too', moral: 'The moral' };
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
  function tray(x, y, cap, parts, hi) { return D.Budget({ x: x, y: y, cap: cap, parts: parts, highlight: hi }); }

  // the full history -(U)-> your code, with trim rules -(V)-> the context; unit tests hang off your code along U
  var C = { hist: G.docs(-252, -14), app: G.app(-112, 56), ctx: G.form(28, -14), tests: G.table(28, 126, 3, 2) };
  // the meeting -(U)-> the secretary -(V)-> the minutes
  var M = { meet: G.docs(-252, -14), sec: G.person(-112, 56), mins: G.form(28, -14) };
  // the older turns -(U)-> a summarizer -(V)-> four short lines
  var Cp = { old: G.docs(-252, -14), llm: G.model(-112, 56), sum: G.form(28, -14) };
  // the summary -(U)-> your code; the database -(V)-> your code, for the exact turn
  var Rc = { sum: G.form(-252, -14), app: G.app(-112, 56), db: { x: -252, y: 126, a: 34, t: 30 } };
  // the agent model in the middle, with a summary, a notes file and two sub-agents around it
  var Lg = { sum: G.form(-252, -14), notes: G.ledger(-252, 126), llm: G.model(-112, 56), sub1: G.model(28, -14), sub2: G.model(28, 126) };
  // pointers -(U)-> the model -(V)-> a tool; the data -(U)-> the tool
  var Jt = { ptr: G.form(-252, -14), llm: G.model(-112, 56), tool: G.app(28, -14), data: G.docs(-112, -84) };
  // the tools -(U)-> the model; a gauge for tool selection stands apart
  var Tl = { tools: G.docs(-252, -14), llm: G.model(-112, 56), gauge: G.gauge(56, -28) };

  // the trim, step by step, on one tray of 16 cells
  function trimmed(step) {
    return [{ n: 2, label: 'rules', mat: 'purple' },
      step >= 2 ? { n: 1, label: '', mat: 'orange' } : { n: 3, label: 'tool output', mat: 'orange' }, step >= 2 ? { n: 2, label: 'cut', mat: 'orange', dim: true } : null,
      step >= 3 ? { n: 2, label: 'top 2', mat: 'green' } : { n: 4, label: 'chunks', mat: 'green' }, step >= 3 ? { n: 2, label: 'cut', mat: 'green', dim: true } : null,
      { n: 4, label: step >= 1 ? 'old turns' : 'old turns', mat: 'blue', dim: step >= 1 }, { n: 2, label: 'recent', mat: 'blue' }, { n: 1, label: '', mat: 'orange' }]
      .filter(function (p) { return p; });
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = tray(-112, 56, 16, [{ n: 2, label: 'rules', mat: 'purple' }, { n: 12, label: '31 turns of chat', mat: 'blue' }, { n: 1, label: '', mat: 'orange' }], lt >= f(0, .5));
      var over = pill(COL(0).x, COL(0).y, '31 turns about a late fee', 'plain', inA(lt, .4));
      over += pill(COL(1).x, COL(1).y, 'most of it: small talk', 'sand', inA(lt, f(0, .45)));
      over += pill(COL(2).x, COL(2).y, 'read on every call', 'danger', inA(lt, f(0, .75)));
      over += pill(COL(4).x, COL(4).y, 'your code, or the model?', 'violet', inA(lt, L[1] + .5));
      over += rail('Who decides what to forget? Pause, and make a guess.', 'violet', inA(lt, f(1, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    code: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tst = inA(lt, L[1]);
      var a = D.Connect(C.hist, C.app, {}), b = D.Connect(C.app, C.ctx, {}), t = D.Connect(C.app, C.tests, { variant: 'dashed' });
      var ents = D.Docs({ x: C.hist.x, y: C.hist.y, count: 6 }) + D.App({ x: C.app.x, y: C.app.y, highlight: lt < L[1] }) +
        D.Form({ x: C.ctx.x, y: C.ctx.y, title: 'Context', rows: [{ label: 'rules' }, { label: 'recent' }, { label: 'question' }], mat: 'purple' }) +
        fade(D.Table({ x: C.tests.x, y: C.tests.y, rows: 3, cols: 2, status: ['ok', 'ok', lt >= f(1, .5) ? 'ok' : null], highlight: lt >= L[1] }), tst);
      var over = name(C.hist, 'Full history', 'file') + name(C.app, 'Your code: trim rules') + name(C.ctx, 'This call', 'file') + fade(name(C.tests, 'Unit tests', 'file'), tst);
      over += pill(COL(0).x, COL(0).y, 'your code decides', 'mint', inA(lt, .4), 'check');
      over += pill(COL(1).x, COL(1).y, 'drop what this call skips', 'sand', inA(lt, f(0, .35)));
      over += pill(COL(2).x, COL(2).y, 'clear rules, before the call', 'sand', inA(lt, f(0, .7)));
      over += pill(COL(4).x, COL(4).y, 'a rule you can unit test', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(5).x, COL(5).y, 'safer than a forgetful model', 'plain', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect') + (tst >= 1 ? loop(t.pts, lt, L[1] + .4, 99, 1.2, 'mine') : '');
      return { links: a.svg + b.svg + fade(t.svg, tst), ents: ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var step = lt < f(0, .4) ? 0 : lt < f(1, .3) ? 1 : lt < f(2, .25) ? 2 : 3;
      var ents = tray(-112, 56, 16, trimmed(step), lt >= L[3]);
      var over = pill(COL(0).x, COL(0).y, 'keep the last few turns', 'mint', inA(lt, f(0, .4)), 'check');
      over += pill(COL(1).x, COL(1).y, 'tool output: one line', 'mint', inA(lt, f(1, .3)), 'check');
      over += pill(COL(2).x, COL(2).y, 'status: SETTLED', 'plain', inA(lt, f(1, .45)));
      over += pill(COL(3).x, COL(3).y, 'the top few chunks', 'mint', inA(lt, f(2, .25)), 'check');
      over += pill(COL(4).x, COL(4).y, 'cut internal IDs, raw HTML', 'mint', inA(lt, f(2, .7)), 'check');
      over += pill(COL(6).x, COL(6).y, 'never trim the rules', 'danger', inA(lt, L[3] + .2));
      over += pill(COL(7).x, COL(7).y, 'or the current question', 'danger', inA(lt, f(3, .5)));
      over += pill(-238, 142, 'rules: kept', 'plain', inA(lt, L[3] + .2)) + pill(46, -26, 'question: kept', 'plain', inA(lt, f(3, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    minutes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, kept = lt >= L[1];
      var a = D.Connect(M.meet, M.sec, {}), b = D.Connect(M.sec, M.mins, {});
      var rows = kept ? [{ label: 'decision', mark: 'ok' }, { label: '$25', mark: 'ok' }, { label: 'ref no.', mark: 'ok' }] : [{ label: '' }];
      var ents = D.Docs({ x: M.meet.x, y: M.meet.y, count: 7, highlight: lt < L[1] }) + D.Person({ x: M.sec.x, y: M.sec.y, role: 'staff', face: 'right' }) +
        D.Form({ x: M.mins.x, y: M.mins.y, title: 'Minutes', rows: rows, mat: 'yellow', highlight: kept && lt < L[2] });
      var over = name(M.meet, 'A long meeting', 'file') + name(M.sec, 'The secretary', 'user') + name(M.mins, 'The minutes', 'file');
      over += pill(COL(0).x, COL(0).y, 'some older turns matter', 'plain', inA(lt, f(0, .3)));
      over += pill(COL(1).x, COL(1).y, 'the chatter: gone', 'danger', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y, 'decisions, amounts: kept', 'mint', inA(lt, f(1, .5)), 'check');
      over += rail('Map it, part by part', 'violet', inA(lt, L[2]));
      over += pill(COL(4).x, COL(4).y, 'the meeting = the older chat', 'violet', inA(lt, f(2, .2)));
      over += pill(COL(5).x, COL(5).y, 'the minutes = a summary', 'violet', inA(lt, f(2, .45)));
      over += pill(COL(6).x, COL(6).y, 'this step: compaction', 'violet', inA(lt, f(2, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (kept ? loop(b.pts, lt, L[1], 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    compact: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Cp.old, Cp.llm, {}), b = D.Connect(Cp.llm, Cp.sum, {});
      var all = [{ label: 'autopay failed' }, { label: '$25 late fee', mark: 'ok' }, { label: 'waiver: BP-48213', mark: 'ok' }, { label: 'billing decides' }];
      var n = lt < f(0, .5) ? 0 : lt < f(0, .8) ? 1 : lt < L[1] + .4 ? 2 : lt < f(1, .7) ? 3 : 4;
      var ents = D.Docs({ x: Cp.old.x, y: Cp.old.y, count: 8 }) + D.Model({ x: Cp.llm.x, y: Cp.llm.y, glow: true, highlight: lt >= L[2] }) +
        D.Form({ x: Cp.sum.x, y: Cp.sum.y, title: 'Summary', rows: n ? all.slice(0, n) : [{ label: '' }], mat: 'yellow', highlight: n > 0 && lt < L[2] });
      var over = name(Cp.old, '27 older turns', 'file') + name(Cp.llm, 'The summarizer') + name(Cp.sum, 'Four short lines', 'file');
      over += pill(COL(0).x, COL(0).y, 'autopay failed', 'plain', inA(lt, f(0, .5)));
      over += pill(COL(1).x, COL(1).y, 'a $25 late fee posted', 'plain', inA(lt, f(0, .8)));
      over += pill(COL(2).x, COL(2).y, 'waiver, ref BP-48213', 'plain', inA(lt, L[1] + .4));
      over += pill(COL(3).x, COL(3).y, 'billing decides', 'plain', inA(lt, f(1, .7)));
      over += pill(COL(5).x, COL(5).y, 'keep amounts word for word', 'mint', inA(lt, L[2] + .3), 'check');
      over += pill(COL(6).x, COL(6).y, 'and reference numbers', 'mint', inA(lt, f(2, .6)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    recall: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, db = inA(lt, L[1]);
      var a = D.Connect(Rc.sum, Rc.app, {}), b = D.Connect(Rc.db, Rc.app, {});
      var ents = D.Form({ x: Rc.sum.x, y: Rc.sum.y, title: 'Summary', rows: [{ label: 'four lines' }], mat: 'yellow', highlight: lt < L[1] }) + D.App({ x: Rc.app.x, y: Rc.app.y }) +
        fade(D.Cylinder({ x: Rc.db.x, y: Rc.db.y, rx: 34, h: 30, icon: 'database', highlight: lt >= f(1, .4) }), db);
      var over = name(Rc.sum, 'The summary', 'file') + name(Rc.app, 'Your code') + fade(name(Rc.db, 'Full history: database'), db);
      over += pill(COL(0).x, COL(0).y, 'Anthropic warns', 'plain', inA(lt, f(0, .25)), 'file');
      over += pill(COL(1).x, COL(1).y, 'precise early details?', 'danger', inA(lt, f(0, .55)));
      over += pill(COL(2).x, COL(2).y, 'compaction: a poor fit', 'danger', inA(lt, f(0, .8)));
      over += pill(COL(4).x, COL(4).y, 'keep the full history', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(COL(5).x, COL(5).y, 'fetch the exact turn', 'mint', inA(lt, f(1, .45)), 'check');
      over += pill(COL(6).x, COL(6).y, 'play back the recording', 'violet', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine') + (db >= 1 ? loop(b.pts, lt, f(1, .45), 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + fade(b.svg, db), ents: ents, packets: pk, over: over };
    },

    long: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var s1 = inA(lt, L[1]), s2 = inA(lt, L[2]), s3 = inA(lt, L[3]);
      var a = D.Connect(Lg.sum, Lg.llm, {}), n = D.Connect(Lg.llm, Lg.notes, { heads: 'both' }),
        b = D.Connect(Lg.llm, Lg.sub1, { heads: 'both' }), c = D.Connect(Lg.llm, Lg.sub2, { heads: 'both' });
      var ents = fade(D.Form({ x: Lg.sum.x, y: Lg.sum.y, title: 'Summary', rows: [{ label: 'so far' }], mat: 'yellow', highlight: lt >= L[1] && lt < L[2] }), s1) +
        fade(D.Ledger({ x: Lg.notes.x, y: Lg.notes.y, rows: 5, highlight: lt >= L[2] && lt < L[3] }), s2) +
        D.Model({ x: Lg.llm.x, y: Lg.llm.y, glow: true, highlight: lt < L[1] }) +
        fade(D.Model({ x: Lg.sub1.x, y: Lg.sub1.y, mat: 'green', highlight: lt >= L[3] }) + D.Model({ x: Lg.sub2.x, y: Lg.sub2.y, mat: 'green', highlight: lt >= L[3] }), s3);
      var over = name(Lg.llm, 'The agent') + fade(name(Lg.sum, 'Compaction', 'file'), s1) + fade(name(Lg.notes, 'Structured notes', 'file'), s2) +
        fade(name(Lg.sub1, 'Sub-agent') + name(Lg.sub2, 'Sub-agent'), s3);
      over += pill(COL(0).x, COL(0).y, 'an hour of failed payments', 'plain', inA(lt, f(0, .55)));
      over += pill(COL(2).x, COL(2).y, 'compaction: long chats', 'violet', inA(lt, f(1, .5)));
      over += pill(COL(3).x, COL(3).y, 'notes: clear milestones', 'violet', inA(lt, f(2, .5)));
      over += pill(COL(4).x, COL(4).y, 'sub-agents: parallel research', 'violet', inA(lt, f(3, .3)));
      over += pill(COL(5).x, COL(5).y, 'each returns 1,000 to 2,000', 'sand', inA(lt, f(3, .6)));
      var pk = (s1 >= 1 ? loop(a.pts, lt, L[1] + .3, 99, 1.3, 'mine') : '') + (s2 >= 1 ? loop(n.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect') : '') +
        (s3 >= 1 ? loop(b.pts, lt, L[3] + .3, 99, 1.3, 'req') + loop(c.pts, lt, L[3] + .6, 99, 1.3, 'req') : '');
      return { links: fade(a.svg, s1) + fade(n.svg, s2) + fade(b.svg + c.svg, s3), ents: ents, packets: pk, over: over };
    },

    jit: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, load = lt >= f(0, .65), cc = lt >= L[1] && lt < L[2];
      var a = D.Connect(Jt.ptr, Jt.llm, {}), b = D.Connect(Jt.llm, Jt.tool, { heads: 'both' }), c = D.Connect(Jt.data, Jt.tool, {});
      var ents = D.Form({ x: Jt.ptr.x, y: Jt.ptr.y, title: 'Context', rows: [{ label: 'a file path' }, { label: 'a link' }], mat: 'purple', highlight: lt < f(0, .65) }) +
        D.Model({ x: Jt.llm.x, y: Jt.llm.y, glow: true }) + fade(D.App({ x: Jt.tool.x, y: Jt.tool.y, highlight: load && lt < L[1] }), inA(lt, f(0, .55))) +
        fade(D.Docs({ x: Jt.data.x, y: Jt.data.y, count: cc ? 1 : 3, highlight: cc }), inA(lt, f(0, .65)));
      var over = name(Jt.ptr, 'Light pointers', 'file') + name(Jt.llm, cc ? 'Claude Code' : 'The model') + fade(name(Jt.tool, 'A tool: load'), inA(lt, f(0, .55))) +
        fade(name(Jt.data, cc ? 'Part of a file' : 'The data', 'file'), inA(lt, f(0, .65)));
      over += pill(COL(0).x, COL(0).y, 'just-in-time retrieval', 'violet', inA(lt, f(0, .2)));
      over += pill(COL(1).x, COL(1).y, 'load it only when needed', 'mint', inA(lt, f(0, .7)), 'check');
      over += pill(COL(3).x, COL(3).y, 'part of a file, not the whole', 'sand', inA(lt, L[1] + .4));
      over += pill(COL(5).x, COL(5).y, 'upfront context + exploration', 'plain', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, 'the simplest thing that works', 'mint', inA(lt, f(2, .7)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (load ? loop(b.pts, lt, f(0, .65), 99, 1.3, 'req') + loop(c.pts, lt, f(0, .75), 99, 1.3, 'mine') : '');
      return { links: a.svg + fade(b.svg, inA(lt, f(0, .55))) + fade(c.svg, inA(lt, f(0, .65))), ents: ents, packets: pk, over: over };
    },

    tools: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, few = lt >= f(0, .5);
      var a = D.Connect(Tl.tools, Tl.llm, {});
      var ents = D.Docs({ x: Tl.tools.x, y: Tl.tools.y, count: few ? 3 : 9, highlight: few }) + D.Model({ x: Tl.llm.x, y: Tl.llm.y, glow: true }) +
        D.Gauge({ x: Tl.gauge.x, y: Tl.gauge.y, value: few ? .3 + .6 * cl((lt - f(0, .55)) / 1.4) : .3, highlight: few });
      var over = name(Tl.tools, few ? 'Relevant tools only' : 'Every tool', 'file') + name(Tl.llm, 'The model') + name(Tl.gauge, 'Tool selection');
      over += pill(COL(0).x, COL(0).y, 'Drew Breunig reports', 'plain', inA(lt, .4), 'file');
      over += pill(COL(1).x, COL(1).y, 'fewer than 30 per task', 'sand', inA(lt, f(0, .45)));
      over += pill(COL(2).x, COL(2).y, 'up to 3x better selection', 'mint', inA(lt, f(0, .75)), 'check');
      over += pill(COL(4).x, COL(4).y, 'only the tools it needs', 'mint', inA(lt, L[1] + .3), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = tray(-112, 56, 16, trimmed(3), lt >= L[1] && lt < L[2]);
      var over = rail('Your code decides, with rules you can test', 'mint', inA(lt, f(0, .6)));
      over += pill(COL(2).x, COL(2).y, 'trim in code', 'violet', inA(lt, L[1] + .1));
      over += pill(COL(3).x, COL(3).y, 'compact with care', 'violet', inA(lt, f(1, .3)));
      over += pill(COL(4).x, COL(4).y, 'keep exact facts exact', 'violet', inA(lt, f(1, .5)), 'check');
      over += pill(COL(5).x, COL(5).y, 'fetch the rest just in time', 'violet', inA(lt, f(1, .75)));
      over += rail('Next: fix a bot that got worse', 'violet', inA(lt, L[2] + .2), 1);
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
