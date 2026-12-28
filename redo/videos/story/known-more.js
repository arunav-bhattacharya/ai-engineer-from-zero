/* Fifteen known things of an AI engineer that the set of the engine (known.js, 87 kinds) does not have. One sign and one colour for each kind, in all films. cv.json loads this file for each film ("shared").
   A sign stands on a grid of 24 with its middle at 0, 0, in white, as in known.js. Shapes: Lucide (ISC) for judge, reranker, adapter, question, answer, message, request, worker, approval, ticket and clock; router, chunk, tokenizer and summary are drawn here.
   k.llm(x, y, z, id, o, tag)      the model as its tile, in the place and size of k.work.net. z is the same number as for net
   k.signed(name, text, size)      a tile and a word for a solid block: k.studio.solid(id, k.signed('question', 'Question'), ...) */
(function () {
  var k = KIT; if (k.llm) return;
  var line = function (d, w) { return '<g transform="scale(.64) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="' + (w || 2.1) + '" stroke-linecap="round" stroke-linejoin="round">' + d + '</g>'; }, p = function () { return [].map.call(arguments, function (d) { return '<path d="' + d + '"/>'; }).join(''); };
  [
    ['router', 'Router', '#2F7F8A', '<circle cx="4.5" cy="12" r="2.600"/>' + p('M7.2 12h11.600', 'M7.200 11.200C11.500 10 10.500 5 15.500 5H18.800', 'M7.200 12.800C11.500 14 10.500 19 15.500 19H18.800', 'M17 2.600 19.500 5 17 7.400', 'M17 9.600 19.500 12 17 14.400', 'M17 16.600 19.500 19 17 21.400')],
    ['judge', 'Judge', '#8A5A3C', p('m14.500 12.500-8 8a2.119 2.119 0 1 1-3-3l8-8', 'm16 16 6-6', 'm8 8 6-6', 'm9 7 8 8', 'm21 11-8-8')],
    ['reranker', 'Reranker', '#4B63A8', p('m3 16 4 4 4-4', 'M7 20V4', 'M11 4h10', 'M11 9.300h7', 'M11 14.600h4')],
    ['chunk', 'Chunk', '#6B7F9E', '<rect x="4.500" y="1.800" width="15" height="5" rx="1.500"/><rect x="4.500" y="9.500" width="15" height="5" rx="1.500" fill="#fff"/><rect x="4.500" y="17.200" width="15" height="5" rx="1.500"/>'],
    ['adapter', 'Adapter', '#5E7C46', p('M12 22v-5', 'M9 8V2', 'M15 8V2', 'M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z')],
    ['question', 'Question', '#3D6FC4', p('M7.900 20A9 9 0 1 0 4 16.100L2 22Z', 'M9.090 9a3 3 0 0 1 5.830 1c0 2-3 3-3 3', 'M12 17h.010')],
    ['answer', 'Answer', '#4A7F92', p('M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', 'M13.500 8H7', 'M17 12H7')],
    ['message', 'Message', '#5676AE', p('M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z', 'M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1')],
    ['request', 'Request', '#3F6FA8', p('M14.536 21.686a.5.5 0 0 0 .937-.024l6.500-19a.496.496 0 0 0-.635-.635l-19 6.500a.5.5 0 0 0-.024.937l7.930 3.180a2 2 0 0 1 1.112 1.110z', 'm21.854 2.147-10.940 10.939')],
    ['worker', 'Worker', '#A66E35', p('M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5', 'M14 6a6 6 0 0 1 6 6v3', 'M4 15v-3a6 6 0 0 1 6-6') + '<rect x="2" y="15" width="20" height="4" rx="1"/>'],
    ['approval', 'Approval', '#4F7F5A', p('m16 11 2 2 4-4', 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2') + '<circle cx="9" cy="7" r="4"/>'],
    ['tokenizer', 'Tokenizer', '#6E5BA6', '<rect x="1.200" y="4.500" width="6" height="7.500" rx="1.500"/><rect x="9" y="4.500" width="6" height="7.500" rx="1.500" fill="#fff"/><rect x="16.800" y="4.500" width="6" height="7.500" rx="1.500"/>' + p('M1.700 16v1.500a2 2 0 0 0 2 2h16.600a2 2 0 0 0 2-2V16')],
    ['clock', 'Wait', '#C06A3C', '<circle cx="12" cy="12" r="10"/>' + p('M12 6v6l4 2')],
    ['summary', 'Summary', '#5B7F78', p('M3 4h18', 'M3 9h18', 'M12 12.500v4.500', 'm9.500 14.800 2.500 2.500 2.500-2.500', 'M7 21h10')],
    ['ticket', 'Ticket', '#A3597A', p('M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z', 'M13 5v2', 'M13 17v2', 'M13 11v2')]
  ].forEach(function (q) { k.known.add(q[0], q[1], q[2], line(q[3])); });
  k.llm = function (x, y, z, id, o, tag) {
    var s = 104 * z, r = s / 2 + 8; return k.part('<rect class="hl" x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" rx="' + r * .44 + '"/><g' + (id ? ' id="' + id + '"' : '') + '>' + k.known('llm', x, y, s) + '</g>' + (tag === 0 ? '' : k.label(x, y + s / 2 + 34, tag || 'Model')), k.work.KP(o));
  };
  k.signed = function (name, text, size) { var z = size || 26; return '<span style="vertical-align:top;display:inline-flex;align-items:center;gap:8px"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + k.known(name, 0, 0, 24) + '</svg>' + text + '</span>'; };
})();
