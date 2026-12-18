/* The concept video of w11d11 (Long context without quadratic cost): the flat Origin figures of its panels
   (conceptvideo.py, kind figure). Each function gets (phone, st) and returns { svg, legend }; st.beat moves the accent.
   The kind of each figure comes from the choose-a-figure questions of the origin-design-system skill. All numbers are
   from the lesson text (content/w11d11.json) and the output of w11/window_attention.py and w11/long_context_kv.py that
   the lesson prints. */
(function () {
  var O = window.Origin, K = window.OriginKinds;
  var at = function (st, list) { return list[Math.min(st.beat, list.length - 1)]; };

  /* less · chart (numbers to compare): how much less work a window of 4,096 does at three lengths. */
  function less(phone, st) {
    var a = at(st, [-1, 2, 2]);
    return K.rows(phone, 'Full attention against a window of 4,096', [
      ['8,192 tokens', '1.3x less work', 1.3 / 16.3, a === 0, 'lilac'], ['32,768 tokens', '4.3x less work', 4.3 / 16.3, a === 1, 'lilac'], ['131,072 tokens', '16.3x less work', 1, a === 2, 'lilac']],
      'A window of 4,096 against full attention: 1.3 times less work at 8,192 tokens, 4.3 times at 32,768, 16.3 times at 131,072.');
  }

  /* reach · flow (one thing moves through stages): what a token can reach, layer by layer, in Mistral 7B. */
  function reach(phone, st) {
    var a = at(st, [0, 1, 3, 3]);
    return K.flow(phone, [
      { t: 'Layer 1', s: 'reads back 4,096', m: a === 0 ? 'accent' : 'sky' },
      { t: 'Layer 2', s: 'reads layer 1 outputs', m: a === 1 ? 'accent' : 'sky' },
      { t: '...', s: 'k layers: k × W', m: a === 2 ? 'accent' : 'stone' },
      { t: 'Layer 32', s: 'about 131,000', m: a === 3 ? 'accent' : 'sky' }],
      ['a summary', 'a summary', 'detail fades'],
      'Reach through the layers of Mistral 7B: layer 1 reads back 4,096 tokens, layer 2 reads the outputs of layer 1, and after 32 layers information can move about 131,000 tokens, in theory; detail fades at each hop.');
  }

  /* buffer · compare (one thing in two versions): a rolling buffer cache before and after a new token. */
  function buffer(phone) {
    function one(cap, items, tag) {
      return { cap: cap, h: 80, draw: function (cx, top, w, kids) {
        var r = K.strip(cx, top + 6, items.map(function (t) { return { t: t, m: t === 'new token' ? 'accent' : t === 'oldest' ? 'peach' : 'lilac' }; }), { min: 64 });
        r.kids.forEach(function (k) { kids.push(k); });
        kids.push(O.tag(cx, top + 62, tag));
      } };
    }
    return K.panels(phone, [one('W slots, all full', ['oldest', 'older', 'old', 'newest'], 'the cache is full'),
      one('A new token arrives', ['new token', 'older', 'old', 'newest'], 'it replaces the oldest')],
      'A rolling buffer cache of W slots. When it is full, a new token takes the slot of the oldest token, so the cache never grows.');
  }

  /* kv · chart (numbers to compare): the KV cache of one request at 128k tokens. */
  function kv(phone, st) {
    var a = at(st, [-1, 0, 1, 2, 3]), M = 17408;
    return K.rows(phone, 'KV cache, one request, 128k tokens', [
      ['Llama 3.1 8B', '16,384 MiB', 16384 / M, a === 0, 'peach'], ['Gemma 3 4B', '2,676 MiB', 2676 / M, a === 1, 'mint'],
      ['Gemma 3 4B, all global', '17,408 MiB', 1, a === 2, 'peach'], ['Mistral 7B v0.1', '512 MiB', 512 / M, a === 3, 'mint']],
      'The KV cache of one request at 128k tokens: Llama 3.1 8B 16,384 MiB, Gemma 3 4B 2,676 MiB, Gemma 3 4B with all layers global 17,408 MiB, Mistral 7B v0.1 512 MiB.');
  }

  /* gemma · chart (a bar divided into parts): the worked example, Gemma 3 4B at 32k tokens. */
  function gemma(phone, st) {
    var a = at(st, [-1, 0, 1, 2]);
    return K.split(phone, 'Gemma 3 4B, 32k tokens', [
      { t: 'Hybrid: 5 global, 29 local', v: '756 MiB', len: 756 / 4352, parts: [[640, a === 0 ? 'accent' : 'sky', 'global: 640 MiB'], [116, a === 1 ? 'accent' : 'mint', 'local: 116 MiB']] },
      { t: 'All 34 layers global', v: '4,352 MiB', parts: [[4352, a === 2 ? 'accent' : 'peach']] }],
      'Gemma 3 4B at 32k tokens: 5 global layers need 640 MiB and 29 local layers 116 MiB, 756 MiB in all; with all 34 layers global it needs 4,352 MiB.');
  }

  window.CONCEPT_FIGS = { less: less, reach: reach, buffer: buffer, kv: kv, gemma: gemma };
})();
