/* The concept video of w10d1 (Tracing): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w10d1.js): the bill-pay bot in the middle, the customer up the
   -U line, the model along V, the docs shelf along -V and the trace ledger along U (the stamps of the parcel). A card
   with a card number stands on the left when the customer types one.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: mark, notes, bubble, move, and the step
   keys of the base: led (the name under the ledger), rows, fresh, card, docs (the name under the shelf), docsBad).
   A step key {by: [...]} has one value for each beat. */
(function () {
  'use strict';
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { user: G.person(-42, -35), app: G.app(70, 21), model: G.model(182, -35), docs: G.shelf(-42, 77), led: G.ledger(182, 77), card: G.card(-154, 35) };
  var SLOT = { l1: [-221, -138], l2: [-221, -104], l3: [-221, -70], r1: [359, -138], r2: [359, -104], r3: [359, -70] };
  var SAY = { user: [-40, -97], bot: [-40, -89] };
  window.CONCEPT_VIEWBOX = [-371, -156, 880, 365];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var vv = function (id) { return hot[id] ? 'solid' : 'dashed'; };
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: vv('ua') }),
      am: D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: vv('am') }),
      ad: D.Connect(O.app, O.docs, { id: 'ad', heads: 'both', variant: vv('ad') }),
      al: D.Connect(O.app, O.led, { id: 'al', heads: 'end', variant: vv('al') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var card = !!v('card'), bad = !!v('docsBad'), ledBad = !!v('ledBad');
    var ents = D.Ledger({ x: O.led.x, y: O.led.y, rows: v('rows') == null ? 1 : v('rows'), fresh: !!v('fresh'), highlight: hi.led }) +
      D.Shelf({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user }) +
      (card ? D.Card({ x: O.card.x, y: O.card.y, mask: false, highlight: hi.card }) : '');
    var over = P({ x: O.user.x - 64, y: O.user.y + 20, text: 'Customer', tone: tone('user') }) +
      P({ x: O.app.x, y: G.under(O.app), text: 'Bill-pay bot', tone: tone('app') }) +
      P({ x: O.model.x + 76, y: O.model.y - 4, text: 'The model', tone: tone('model') }) +
      P({ x: O.docs.x, y: G.under(O.docs), text: v('docs') || 'The docs', tone: bad ? 'danger' : tone('docs') }) +
      P({ x: O.led.x, y: G.under(O.led), text: v('led') || 'HTTP log', tone: ledBad ? 'danger' : tone('led') });
    if (card) over += P({ x: O.card.x, y: O.card.y + 34, text: 'a card number', tone: hi.card ? 'danger' : 'plain' });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY[bb[0]] || SAY.user;
      over += S({ x: at2[0], y: at2[1], text: bb[2], tone: bb[3] || 'ask', tail: 'bl', max: 250, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1000, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay bot on an isometric floor. The customer asks the bot, the bot searches the docs shelf and calls the model, and it writes a record of each step into a ledger at the right.' };
  };
})();
