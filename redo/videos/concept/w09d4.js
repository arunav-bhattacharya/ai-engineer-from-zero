/* The concept video of w09d4 (Human approval steps): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w09d4.js): the agent loop (a bot) in the middle; along U the
   approval gate and the payment tool, which writes billpay.db; the model on -U and the user on V; a bill memo that
   feeds the model; and a spare spot in front that holds the approvals table, the saved state or audit.jsonl. A
   clipboard with the four checks of decide() feeds the gate, and an hourglass stands for the deadline.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, bubble, move, and
   the step keys of the base: gate, botName, lowName, form, table, rows, llmMat, toolName). A step key {by: [...]} has one
   value for each beat. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { bot: G.person(0, -28), gate: G.gate(112, 28), tool: G.tool(224, 84), db: { x: 336, y: 28, a: 34, t: 30 },
    llm: G.model(-112, -84), user: G.person(112, -84), memo: G.docs(-224, -28), low: { x: -112, y: 28 } };
  O.state = G.docs(O.low.x, O.low.y); O.log = G.ledger(O.low.x, O.low.y);
  O.table = G.table(-140, 42, 3, 3); O.form = G.form(28, 70); O.hg = G.hourglass(-252, -14);
  var SLOT = { tl1: [-300, -200], tl2: [-300, -166], tl3: [-300, -132], tr1: [300, -200], tr2: [300, -166], tr3: [300, -132],
    bl1: [-300, 112], bl2: [-300, 144] };
  var SAY_AT = { user: [40, -186], memo: [-300, -80], bot: [40, -186] };
  var NAME = { gate: 'Approval gate', tool: 'schedule_payment', db: 'billpay.db', llm: 'Model', user: 'Emma (u-100)', memo: 'Bill memo',
    state: 'Saved proposal', log: 'audit.jsonl', table: 'approvals table', form: 'decide(): four checks', hg: '15 minutes' };
  window.CONCEPT_VIEWBOX = [-440, -232, 880, 412];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var on = {}, hi = {}, was = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return !!prev && !was[k]; };
    var gate = v('gate') || 'none';
    var low = on.state ? 'state' : on.log ? 'log' : on.table ? 'table' : null;
    var vv = function (id) { return hot[id] ? 'solid' : 'dashed'; };
    var L = { lb: D.Connect(O.llm, O.bot, { id: 'lb', heads: 'both', variant: vv('lb') }), bu: D.Connect(O.bot, O.user, { id: 'bu', heads: 'both', variant: vv('bu') }),
      td: D.Connect(O.tool, O.db, { id: 'td', variant: vv('td') }) };
    if (gate === 'none') L.bt = D.Connect(O.bot, O.tool, { id: 'bt', variant: vv('bt') });
    else {
      L.bg = D.Connect(O.bot, O.gate, { id: 'bg', variant: vv('bg') });
      L.bt = D.Connect(O.gate, O.tool, { id: 'bt', variant: gate === 'open' ? vv('bt') : 'off' });
    }
    if (on.memo) L.ml = D.Connect(O.memo, O.llm, { id: 'ml', variant: vv('ml') });
    if (low) L.bk = D.Connect(O.bot, O[low], { id: 'bk', heads: 'both', variant: vv('bk') });
    if (on.form && gate !== 'none') L.fg = D.Connect(O.form, O.gate, { id: 'fg', variant: vv('fg') });
    if (on.hg && low === 'table') L.kh = D.Connect(O.table, O.hg, { id: 'kh', heads: 'none', variant: 'solid' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var marks = v('form') || ['ok', 'ok', 'ok', 'ok'];
    var ents = (on.memo ? D.Docs({ x: O.memo.x, y: O.memo.y, highlight: hi.memo, enter: enter('memo') }) : '') +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: v('llmMat') || 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user }) +
      (low === 'state' ? D.Docs({ x: O.state.x, y: O.state.y, highlight: hi.state, enter: enter('state') }) : '') +
      (low === 'log' ? D.Ledger({ x: O.log.x, y: O.log.y, rows: v('rows') || 0, highlight: hi.log, enter: enter('log') }) : '') +
      (on.hg ? D.Hourglass({ x: O.hg.x, y: O.hg.y, fill: v('sand') == null ? 0.6 : v('sand'), highlight: hi.hg, enter: enter('hg') }) : '') +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      (low === 'table' ? D.Table({ x: O.table.x, y: O.table.y, rows: 3, cols: 3, hl: 0, status: [v('table') || '', '', ''], highlight: hi.table, enter: enter('table') }) : '') +
      (gate !== 'none' ? D.Gate({ x: O.gate.x, y: O.gate.y, state: gate === 'open' ? 'open' : 'closed', highlight: hi.gate }) : '') +
      (on.form ? D.Form({ x: O.form.x, y: O.form.y, rows: [{ label: 'id', mark: marks[0] }, { label: 'who', mark: marks[1] }, { label: 'digest', mark: marks[2] }, { label: 'time', mark: marks[3] }], highlight: hi.form, enter: enter('form') }) : '') +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) +
      D.Cylinder({ x: O.db.x, y: O.db.y, rx: 34, h: 30, icon: 'database', highlight: hi.db });
    var over = '';
    var names = Object.assign({}, NAME, { bot: v('botName') || 'Agent loop', tool: v('toolName') || NAME.tool });
    ['bot', 'gate', 'tool', 'db', 'llm', 'user', 'memo', 'state', 'log', 'table', 'form', 'hg'].forEach(function (k) {
      var shown = { bot: 1, tool: 1, db: 1, llm: 1, user: 1, gate: gate !== 'none', state: low === 'state', log: low === 'log', table: low === 'table', memo: on.memo, form: on.form, hg: on.hg }[k];
      if (!shown) return;
      var tone = k === 'hg' ? 'danger' : hi[k] ? 'mint' : 'plain';
      over += P({ x: O[k].x, y: G.under(O[k]), text: names[k], tone: tone });
    });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]];
      over += D.Say({ x: at2[0], y: at2[1], text: bb[2], tone: bb[3] || (bb[0] === 'user' ? 'ask' : bb[0] === 'memo' ? 'note' : 'bot'), tail: bb[0] === 'memo' ? 'br' : 'br', max: 170, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1000, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A human approval step on an isometric floor: the agent loop reaches the payment tool through an approval gate; the model, the user and a bill memo stand around it; a saved table, state or audit log waits in front.' };
  };
})();
