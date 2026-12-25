/* The concept video of w10d3 (Prompt injection): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w10d3.js): the bill-pay bot (an app) at the centre; the biller
   email up -U (with a filter on its line), the model along V, the payment tool along U behind a tool gate (with an
   approver), the statements vault or the customer down -V (with an output check), the attacker's server, and the eval
   test set in place of the email at the end.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, bubble, move, and
   the step keys of the base: gates (filt, toolG, outG: open or closed), pills ({key: [text, tone]}), mailBad (rows of
   the email that look bad)). A step key {by: [...]} has one value for each beat. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { mail: G.form(-112, -84), filt: G.gate(-56, -56), app: G.app(56, 0), model: G.model(168, -56), vault: G.vault(-56, 56),
    toolG: G.gate(168, 56), tool: G.tool(252, 98), boss: G.person(336, 56), user: G.person(-112, 84), outG: G.gate(-42, 49),
    evil: G.server(-196, 42), set: G.form(-112, -84) };
  var SAY_AT = { mail: [-112, -150], bot: [30, -118], model: [258, -128], user: [-160, 20] };
  var SLOT = { l1: [-260, -150], l2: [-260, -116], l3: [-260, -82], r1: [340, -150], r2: [340, -116], r3: [340, -82] };
  var NAME = { app: 'Bill-pay bot', mail: 'biller email', set: 'eval test set', vault: 'statements', tool: 'payment tool', toolG: 'tool gate',
    boss: 'approver', outG: 'output check', evil: 'evil.example', user: 'Customer', filt: 'filter: known attacks' };
  var LINKS = { ma: ['mail', 'app', 'end'], mf: ['mail', 'filt', 'end'], fa: ['filt', 'app', 'end'], am: ['app', 'model', 'both'], va: ['vault', 'app', 'both'],
    at: ['app', 'tool', 'end'], ag: ['app', 'toolG', 'end'], gt: ['toolG', 'tool', 'end'], tb: ['tool', 'boss', 'both'], ao: ['app', 'outG', 'end'],
    ou: ['outG', 'user', 'end'], ue: ['user', 'evil', 'end'], sa: ['set', 'app', 'end'], ua: ['user', 'app', 'end'] };
  window.CONCEPT_VIEWBOX = [-400, -184, 880, 365];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };
    var on = { app: true, model: true }, hi = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var gates = v('gates') || {}, pills = v('pills') || {};
    var use = {
      ma: on.mail && !on.filt, mf: on.mail && on.filt, fa: on.mail && on.filt, am: true, va: on.vault,
      at: on.tool && !on.toolG, ag: on.toolG, gt: on.toolG && on.tool, tb: on.boss, ao: on.outG, ou: on.outG && on.user,
      ue: on.user && on.evil, sa: on.set, ua: on.user && !on.outG };
    var L = {};
    Object.keys(LINKS).forEach(function (id) {
      if (!use[id]) return;
      L[id] = D.Connect(O[LINKS[id][0]], O[LINKS[id][1]], { id: id, heads: LINKS[id][2], variant: hot[id] ? 'solid' : 'dashed' });
    });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var G8 = function (k) { return D.Gate({ x: O[k].x, y: O[k].y, state: gates[k] || 'open', highlight: hi[k] }); };
    var bad = v('mailBad') == null ? 2 : v('mailBad');
    var ents = (on.mail ? D.Form({ x: O.mail.x, y: O.mail.y, title: 'EMAIL', rows: [0, 1, 2].map(function (i) { return { mark: i === bad ? 'bad' : 'ok' }; }), highlight: hi.mail }) : '') +
      (on.set ? D.Form({ x: O.set.x, y: O.set.y, title: 'TEST SET', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }], highlight: hi.set }) : '') +
      (on.filt ? G8('filt') : '') + (on.vault ? D.Vault({ x: O.vault.x, y: O.vault.y, highlight: hi.vault }) : '') +
      D.Model({ x: O.model.x, y: O.model.y, mat: v('llmMat') || 'blue', highlight: hi.model, glow: hi.model }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (on.tool ? D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) : '') + (on.toolG ? G8('toolG') : '') +
      (on.boss ? D.Person({ x: O.boss.x, y: O.boss.y, role: 'engineer', face: 'left', highlight: hi.boss }) : '') +
      (on.outG ? G8('outG') : '') + (on.evil ? D.Server({ x: O.evil.x, y: O.evil.y, units: 1, mat: { top: '#f6b3ab', side: '#e5534b', round: '#ee8a80' }, highlight: hi.evil }) : '') +
      (on.user ? D.Person({ x: O.user.x, y: O.user.y, role: st.tester ? 'engineer' : 'customer', face: 'right', highlight: hi.user }) : '');
    var tone = function (k) { return hi[k] ? 'mint' : (k === 'evil' ? 'danger' : 'plain'); };
    var name = function (k, dx, dy) { var p = pills[k] || [k === 'user' && st.tester ? 'Tester' : NAME[k], tone(k)]; return P({ x: O[k].x + (dx || 0), y: G.under(O[k]) + (dy || 0), text: p[0], tone: p[1] }); };
    var over = name('app') + P({ x: O.model.x + 76, y: O.model.y + 6, text: 'The model', tone: tone('model') });
    ['mail', 'set', 'vault', 'tool', 'boss', 'evil', 'user'].forEach(function (k) { if (on[k]) over += name(k); });
    if (on.toolG) over += name('toolG', pills.toolG ? -60 : 0);
    if (on.outG) over += name('outG', 54, 8);
    if (on.filt) over += P({ x: O.filt.x + 68, y: O.filt.y - 56, text: (pills.filt || [NAME.filt])[0], tone: (pills.filt || [0, tone('filt')])[1] });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]];
      over += D.Say({ x: at2[0], y: at2[1], text: bb[2], tone: bb[3] || 'bot', tail: 'bl', max: 150, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1000, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Prompt injection on an isometric floor: a biller email feeds the bill-pay bot, which talks to the model; a payment tool waits behind a tool gate and an approver; an output check stands between the bot and the customer, and an attacker server waits for data.' };
  };
})();
