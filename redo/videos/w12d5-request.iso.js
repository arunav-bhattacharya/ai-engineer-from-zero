/* House 3D frames for "The model only asks: three tools and limits in code" (w12d5-request).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The question (ask): the customer (U) asks the agent; the agent (V) reaches for a payment tool.
   - A tool that pays (pays): the agent (U) fills the tool; the tool (V) moves money out of the bank.
   - A tool that asks (asks): the customer (U) to the agent; the agent (V) to the read tools and (U) to a PENDING request.
   - The bank branch (bank): the account desk (U) and your signature (V) meet at the form; the form (V) goes to the
     back office.
   - A maximum in the schema? (schema): the agent (U) fills the schema; the schema (V) lets $12,500 through.
   - Rules in code (code): the agent (U) fills the schema; the schema (V) reaches propose(), which sends the refusal back.
   - Who is the user? (guard): the login key (V) and the agent (U) meet at the tool; the tool (V) reads one user's bills.
   - The moral (moral): the agent (U) to propose(); propose() (V) to the PENDING request; the request (U) to the person.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var FLAT = {};
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function rail(text, tone, a, row) { return fade(P({ x: 10, y: row ? -166 : -196, text: text, tone: tone }), a); }
  var X = 290, ROW = [-130, -100, -70, -40, -10];                                        // notes on the right
  function note(text, tone, a, r, x) { return fade(P({ x: x || X, y: ROW[r], text: text, tone: tone }), a); }
  var bot = function (o, h, dim) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: h, dim: dim }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  var srvAt = function (x, y) { return { x: x, y: y, a: 40, t: 30 }; };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }
  var BEAT = { ask: 'The question', pays: 'A tool that pays', asks: 'A tool that asks', bank: 'The bank branch, again',
    schema: 'A maximum in the schema?', code: 'Rules in code', guard: 'Who is the user?', moral: 'The moral' };
  var cust = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'customer', face: face || 'right', highlight: h }); };
  function req(o, status, h, mk) {
    return D.Form({ x: o.x, y: o.y, title: status, rows: [{ label: 'bill', mark: mk || null }, { label: 'amount', mark: mk || null }, { label: 'date', mark: mk || null }], highlight: h });
  }
  function schemaForm(o, ok, h) {
    return D.Form({ x: o.x, y: o.y, title: 'schema', rows: [{ label: 'bill_id', mark: ok ? 'ok' : null }, { label: 'amount_usd', mark: ok ? 'ok' : null }, { label: 'pay_date', mark: ok ? 'ok' : null }], highlight: h });
  }

  var S = {
    ask: function (lt, L) {
      var A = { user: G.person(-280, -56), bot: G.person(-140, 14), tool: G.tool(0, -56) };
      var Lk = { ub: D.Connect(A.user, A.bot, {}), bt: D.Connect(A.bot, A.tool, {}) };
      var ents = cust(A.user, lt < L[1]) + bot(A.bot, lt >= L[1]) + D.Tool({ x: A.tool.x, y: A.tool.y, mat: 'orange', highlight: lt >= L[1] });
      var over = name(A.user, 'Customer') + name(A.bot, 'Agent') + name(A.tool, 'Payment tool', null, lt >= L[1] ? 'sand' : 'plain');
      over += fade(Say({ x: -250, y: -168, text: 'Pay my power bill.', from: 'person', tail: 'bl', max: 200 }), inA(lt, L[0] + .3));
      over += note('What stops $12,500?', 'ink', inA(lt, L[1] + 1.2), 0);
      over += note('Make a guess', 'sand', inA(lt, L[2] + .2), 1);
      var pk = ride(Lk.ub.pts, lt, L[0] + .6, 1.1, 'req') + ride(Lk.bt.pts, lt, L[1] + .3, 1.1, 'write');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    pays: function (lt, L) {
      var B = { bot: G.person(-280, -56), tool: G.tool(-140, 14), bank: dbAt(0, -56) };
      var gone = lt >= L[2];
      var Lk = { bt: D.Connect(B.bot, B.tool, {}), tb: D.Connect(B.tool, B.bank, { busy: lt >= L[1] }) };
      var ents = bot(B.bot, lt >= L[1] && lt < L[2]) + D.Tool({ x: B.tool.x, y: B.tool.y, mat: 'orange', highlight: lt < L[1] }) + db(B.bank, gone);
      var over = name(B.bot, 'Agent') + name(B.tool, 'Pays at once', null, 'sand') + name(B.bank, gone ? 'Money: gone' : 'Bank', null, gone ? 'danger' : 'plain');
      over += note('Bill, amount, date: the model', 'sand', inA(lt, L[1] + .3), 0);
      over += note('One wrong number', 'danger', inA(lt, L[2] + .2), 1);
      over += rail('Prompt: please be careful', 'sand', inA(lt, L[3] + .2), 0);
      over += note('A wish, not a check', 'danger', inA(lt, L[3] + 1.6), 2);
      var pk = ride(Lk.bt.pts, lt, L[1] + .3, 1, 'write') + ride(Lk.tb.pts, lt, L[1] + 1.3, 1, 'write') +
        ride(Lk.bt.pts, lt, L[2] + .2, .9, 'poison') + ride(Lk.tb.pts, lt, L[2] + 1.1, .9, 'poison');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    asks: function (lt, L) {
      var A = { user: G.person(-280, -56), bot: G.person(-140, 14), tools: G.tool(0, -56), req: G.form(0, 84) };
      var Lk = { ub: D.Connect(A.user, A.bot, {}), bt: D.Connect(A.bot, A.tools, { heads: 'both' }), br: D.Connect(A.bot, A.req, {}) };
      var ents = cust(A.user, lt >= L[3]) + bot(A.bot, lt < L[1]) + fade(D.Tool({ x: A.tools.x, y: A.tools.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(req(A.req, 'PENDING', lt >= L[2] && lt < L[3]), inA(lt, L[2]));
      var over = name(A.user, 'Customer') + name(A.bot, 'Agent') + fade(name(A.tools, 'Read: bills, status', null, 'mint'), inA(lt, L[1] + .3)) +
        fade(name(A.req, 'Request: no money moves', null, 'sand'), inA(lt, L[2] + .3));
      over += rail('It does not pay. It asks.', 'ink', span(lt, L[0] + .3, L[3]), 0);
      over += note('Reads change nothing', 'mint', inA(lt, L[1] + 1.4), 0);
      over += note('The third tool only asks', 'violet', inA(lt, L[2] + 1), 1);
      over += fade(Say({ x: -40, y: -184, text: 'Approve $235.07 to City Power, card ending 4242?', from: 'bot', tail: 'bl', max: 240 }), inA(lt, L[3] + .3));
      var pk = ride(Lk.bt.pts, lt, L[1] + .3, 1, 'req') + ride(Lk.bt.pts, lt, L[1] + 1.4, 1, 'back', true) + ride(Lk.br.pts, lt, L[2] + .3, 1.1, 'write');
      return { links: joined(Lk, { ub: 1, bt: inA(lt, L[1]), br: inA(lt, L[2]) }), ents: ents, packets: pk, over: over };
    },
    bank: function (lt, L) {
      var B = { desk: G.person(-280, -56), form: G.form(-140, 14), you: G.person(-280, 84), back: G.vault(0, -56) };
      var Lk = { df: D.Connect(B.desk, B.form, {}), yf: D.Connect(B.you, B.form, {}), fb: D.Connect(B.form, B.back, {}) };
      var signed = lt >= L[2];
      var ents = fade(bot(B.desk, lt >= L[1] && lt < L[2]), inA(lt, L[1])) + fade(req(B.form, 'PAY', lt >= L[2] && lt < L[3], signed ? 'ok' : null), inA(lt, L[1])) +
        fade(cust(B.you, lt >= L[2] && lt < L[3]), inA(lt, L[2])) + fade(D.Vault({ x: B.back.x, y: B.back.y, highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = fade(name(B.desk, 'Account desk: the agent', null, 'plain'), inA(lt, L[1] + .3)) + fade(name(B.form, 'Form: the request', null, 'sand'), inA(lt, L[2] + .3)) +
        fade(name(B.you, 'Signature: the approval', null, 'mint'), inA(lt, L[2] + 1.2)) + fade(name(B.back, 'Back office: the executor', null, 'violet'), inA(lt, L[3] + .3));
      over += rail('The bank branch, again', 'ink', inA(lt, L[0] + .2), 0);
      var pk = ride(Lk.df.pts, lt, L[1] + .5, 1.1, 'write') + ride(Lk.yf.pts, lt, L[2] + .4, 1.1, 'msg') + ride(Lk.fb.pts, lt, L[3] + .4, 1.1, 'write');
      return { links: joined(Lk, { df: inA(lt, L[1]), yf: inA(lt, L[2]), fb: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    schema: function (lt, L) {
      var B = { bot: G.person(-280, -56), form: G.form(-140, 14), req: G.form(0, -56) };
      var ok = lt >= L[2], thru = lt >= L[3];
      var Lk = { bf: D.Connect(B.bot, B.form, {}), fr: D.Connect(B.form, B.req, {}) };
      var ents = bot(B.bot, false) + schemaForm(B.form, ok, lt < L[3]) + fade(req(B.req, 'PENDING', thru), inA(lt, L[3]));
      var over = name(B.bot, 'Agent') + name(B.form, ok ? 'Shape: ok' : 'Strict schema', null, ok ? 'sand' : 'plain') + fade(name(B.req, 'Stored: $12,500', null, 'danger'), inA(lt, L[3] + .3));
      over += rail('The obvious fix: a maximum in the schema', 'ink', inA(lt, L[0] + .3), 0);
      over += fade(Say({ x: -290, y: -156, text: 'amount_usd: 12500', from: 'bot', tail: 'bl', max: 200 }), inA(lt, L[0] + 1));
      over += note('minimum: unsupported', 'sand', inA(lt, L[1] + .6), 0);
      over += note('maximum: unsupported', 'sand', inA(lt, L[1] + 1.4), 1);
      over += note('A number: ok', 'sand', inA(lt, L[2] + .4), 2);
      over += note('12500 is a fine number', 'danger', inA(lt, L[3] + .4), 3);
      var pk = ride(Lk.bf.pts, lt, L[0] + 1.2, 1, 'write') + ride(Lk.fr.pts, lt, L[3] + .2, 1.1, 'poison');
      return { links: joined(Lk, { bf: 1, fr: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    code: function (lt, L) {
      var C = { bot: G.person(-280, -56), form: G.form(-140, 14), gate: G.gate(0, -56) };
      var no = lt >= L[2];
      var Lk = { bf: D.Connect(C.bot, C.form, {}), fg: D.Connect(C.form, C.gate, {}) };
      var ents = bot(C.bot, lt >= L[3]) + schemaForm(C.form, true, false) + D.Gate({ x: C.gate.x, y: C.gate.y, state: 'closed', highlight: lt < L[3] });
      var over = name(C.bot, 'Agent') + name(C.form, 'Shape: ok', null, 'sand') + P({ x: C.gate.x, y: C.gate.y - 74, text: 'propose(): rules in code', tone: no ? 'danger' : 'mint' });
      over += note('Owner: this user', 'mint', inA(lt, L[1] + .8), 0);
      over += note('Amount: 1.00 to 235.07', 'mint', inA(lt, L[1] + 2.2), 1);
      over += note('Date: today to 60 days', 'mint', inA(lt, L[1] + 3.4), 2);
      over += note('$12,500: refused', 'danger', inA(lt, L[2] + .6), 3);
      over += rail('Error: amount_usd must be from 1.00 to 235.07', 'danger', inA(lt, L[3] + .3), 0);
      var pk = ride(Lk.bf.pts, lt, L[0] + .4, 1, 'write') + ride(Lk.fg.pts, lt, L[0] + 1.4, 1, 'write') +
        ride(Lk.fg.pts, lt, L[2] + .2, 1, 'poison', true) + ride(Lk.bf.pts, lt, L[3] + .2, 1, 'poison', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var R = { bot: G.person(-280, -56), key: G.key(-280, 84), tool: G.tool(-140, 14), db: dbAt(0, -56), other: G.person(140, 14) };
      var bad = lt >= L[2];
      var Lk = { bt: D.Connect(R.bot, R.tool, {}), kt: D.Connect(R.key, R.tool, {}), td: D.Connect(R.tool, R.db, {}), dx: D.Connect(R.db, R.other, { variant: 'cut' }) };
      var ents = bot(R.bot, lt < L[1]) + fade(D.Key({ x: R.key.x, y: R.key.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) + D.Tool({ x: R.tool.x, y: R.tool.y }) + db(R.db, false) +
        fade(D.Person({ x: R.other.x, y: R.other.y, role: 'person', face: 'left', dim: true }), inA(lt, L[2]));
      var over = name(R.bot, 'Agent: bill, amount, date') + fade(name(R.key, 'Login: the user id', null, 'mint'), inA(lt, L[1] + .3)) + name(R.tool, 'Tool') + name(R.db, 'Bills of this user') +
        fade(name(R.other, 'Another account', null, 'danger'), inA(lt, L[2] + .4));
      over += rail('Where does the user id come from?', 'ink', inA(lt, L[0] + .5), 0);
      over += note('From the login', 'mint', inA(lt, L[1] + .3), 0);
      over += note('Never from the model', 'mint', inA(lt, L[1] + 1.2), 1);
      over += note('Else: one prompt, any account', 'danger', inA(lt, L[2] + .6), 2);
      var pk = ride(Lk.kt.pts, lt, L[1] + .3, 1.1, 'msg') + ride(Lk.td.pts, lt, L[1] + 1.4, 1, 'req');
      return { links: joined(Lk, { bt: 1, kt: inA(lt, L[1]), td: 1, dx: inA(lt, L[2]) }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var M = { bot: G.person(-280, -56), gate: G.gate(-140, 14), req: G.form(0, -56), user: G.person(140, 14) };
      var Lk = { bg: D.Connect(M.bot, M.gate, {}), gr: D.Connect(M.gate, M.req, {}), ru: D.Connect(M.req, M.user, { heads: 'both' }) };
      var ents = bot(M.bot, lt >= L[3]) + D.Gate({ x: M.gate.x, y: M.gate.y, state: 'closed', highlight: lt >= L[2] && lt < L[3] }) + req(M.req, 'PENDING', false) +
        cust(M.user, lt >= L[2] && lt < L[3], 'left');
      var over = name(M.bot, 'Model: asks') + name(M.gate, 'propose(): the rules', null, lt >= L[2] ? 'mint' : 'plain') + name(M.req, 'Request: pending') +
        name(M.user, 'Person: says yes', null, lt >= L[2] ? 'mint' : 'plain');
      over += note('Prompt: a wish', 'danger', inA(lt, L[1] + .2), 0);
      over += note('Schema: the shape', 'sand', inA(lt, L[1] + 1.1), 1);
      over += note('Code: the rules', 'mint', inA(lt, L[2] + .3), 2);
      over += note('A person: the yes', 'mint', inA(lt, L[2] + 2), 3);
      over += rail('The model can only ask. Code decides, and code pays.', 'mint', inA(lt, L[3] + .3), 0);
      over += rail('Next: a payment, a crash and a retry', 'sand', inA(lt, L[4]), 1);
      var pk = ride(Lk.bg.pts, lt, L[2] + .2, 1, 'write') + ride(Lk.gr.pts, lt, L[2] + 1.2, 1, 'write') + ride(Lk.ru.pts, lt, L[2] + 2.2, 1, 'msg');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    }
  };
  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = !FLAT[s.id]; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
