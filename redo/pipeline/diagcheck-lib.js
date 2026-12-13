// The diagram check that runs inside a page (a lesson stage or a House 3D video frame). module.exports is source text:
// it defines window.diagCheck(svg, gap), which returns a list of problems in the diagram as drawn now:
//   HEAD (the tip itself may touch the outline it points at)  an arrowhead (a grid over its triangle) touches the fill or the outline of a 3D object
//   LINE  the middle of a link runs under or over a 3D object
//   LABEL a label card is closer than `gap` px (in the diagram's own units) to another card, covers an object or sits on a line
// Users: diagcheck.js (every beat of each lesson stage) and render_iso.js (moments of every video scene).
module.exports = String.raw`
window.diagCheck = function (svg, gap) {
  gap = gap == null ? 6 : gap;
  var ents = svg && svg.querySelector('.layer-ents'), out = [];
  if (!ents) return out;
  var vis = function (e) { for (var a = e; a && a !== svg; a = a.parentElement) if (+getComputedStyle(a).opacity < .5) return false; return true; };
  var isLink = function (e) { return e.hasAttribute('data-cn') || e.getAttribute('marker-end') || e.getAttribute('marker-start') || e.closest('.ido-link'); };
  var shapes = [].filter.call(ents.querySelectorAll('path,polygon,rect,ellipse,circle'), function (e) {
    var c = getComputedStyle(e); if (c.fill === 'none' && c.stroke === 'none') return false;
    if (isLink(e) || e.closest('.ido-seq') || e.closest('.ido-pill')) return false;
    if (e.getAttribute('stroke') === '#9fca7f' && e.getAttribute('fill-opacity') === '.85') return false;   // a highlight ring
    for (var a = e; a && a !== ents; a = a.parentElement) if (a.getAttribute('filter')) return false;       // a soft shadow
    return vis(e);
  });
  var name = function (s) { var g = s.closest('g[class*="ido-"]'); return g ? (g.getAttribute('class') || '').split(' ').filter(function (c) { return c.indexOf('ido-') === 0 && c !== 'ido-ent' && c !== 'ido-enter'; })[0] || 'object' : 'object'; };
  var hit = function (x, y, fillOnly) {
    for (var i = 0; i < shapes.length; i++) { var s = shapes[i], c = getComputedStyle(s), q;
      try { q = new DOMPoint(x, y).matrixTransform(s.getScreenCTM().inverse());
        if ((c.fill !== 'none' && +c.fillOpacity >= .3 && s.isPointInFill(q)) || (!fillOnly && c.stroke !== 'none' && s.isPointInStroke(q))) return s; } catch (e) {} }
    return null;
  };
  var links = [].filter.call(svg.querySelectorAll('path.ido-link, path[data-cn], path[marker-end], path[marker-start]'), function (p) {
    var c = getComputedStyle(p); if (p.closest('.ido-seq') && !p.getAttribute('marker-end') && !p.getAttribute('marker-start')) return false;   // a lifeline
    return c.stroke !== 'none' && vis(p) && p.getTotalLength && p.getTotalLength() > 2; });
  var lid = function (p) { var i = p.id || (p.closest('[id]') && p.closest('[id]') !== svg ? p.closest('[id]').id : ''); return i ? ' (link ' + i + ')' : ''; };
  var M0 = svg.getScreenCTM(), sc = M0 ? Math.hypot(M0.a, M0.b) : 1, seen = {};
  links.forEach(function (p) {
    var L = p.getTotalLength(), M = p.getScreenCTM(), pt = function (l) { var a = p.getPointAtLength(l); return new DOMPoint(a.x, a.y).matrixTransform(M); };
    var ends = []; if (p.getAttribute('marker-end')) ends.push([L, L - 1]); if (p.getAttribute('marker-start')) ends.push([0, 1]);
    ends.forEach(function (e) {
      var T = pt(e[0]), B = pt(e[1]), k = Math.hypot(T.x - B.x, T.y - B.y) || 1, ux = (T.x - B.x) / k, uy = (T.y - B.y) / k, s = null;
      var tg = hit(T.x + ux * 4 * sc, T.y + uy * 4 * sc), tgE = tg && tg.closest('.ido-ent');   // the object the arrow points at
      for (var d = 2.7; d <= 9 && !s; d += 2.1) for (var j = -1; j <= 1 && !s; j++) { var w = j * 4 * d / 9 * sc; s = hit(T.x - ux * d * sc - uy * w, T.y - uy * d * sc + ux * w); if (s && d < 5 && tgE && s.closest('.ido-ent') === tgE) s = null; }   // the front of the head may press on its own target
      if (s) { var key = 'HEAD ' + name(s); if (!seen[key + p.getAttribute('d')]) { seen[key + p.getAttribute('d')] = 1; out.push('HEAD under ' + name(s) + lid(p)); } }
    });
    // the middle of the line: 14 units clear of each end, a sample every 3 units, fills only (a line may graze an outline)
    // a hidden stretch counts only between two visible ones: a line that starts or ends under an object looks the same
    // as one that starts at its edge (the arrowhead itself is the HEAD check)
    var hid = []; for (var l = 0; l <= L; l += 3) { var q = pt(l), s2 = hit(q.x, q.y, true); hid.push(s2 && !s2.closest('.ido-signpost') ? s2 : null); }
    var first = hid.findIndex(function (h) { return !h; }), last = hid.length - 1 - hid.slice().reverse().findIndex(function (h) { return !h; });
    for (var m = first + 1; first >= 0 && m < last; m++) if (hid[m]) { out.push('LINE under ' + name(hid[m]) + lid(p)); break; }
  });
  var box = function (e) { var r = e.getBoundingClientRect(); return { x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }; };
  var near = function (a, b, d) { return a.x0 < b.x1 + d && b.x0 < a.x1 + d && a.y0 < b.y1 + d && b.y0 < a.y1 + d; };
  var pills = [].filter.call(svg.querySelectorAll('.ido-pill:not(.ido-cap)'), vis).map(function (e) { var b = box(e.querySelector('rect') || e); b.t = e.textContent.trim().slice(0, 24); b.e = e; return b; });
  var g = gap * sc;
  for (var a = 0; a < pills.length; a++) for (var b = a + 1; b < pills.length; b++) if (near(pills[a], pills[b], g - 1.5 * sc)) out.push('LABEL "' + pills[a].t + '" too close to "' + pills[b].t + '"');
  pills.forEach(function (P) {
    var inner = { x0: P.x0 + 2, y0: P.y0 + 2, x1: P.x1 - 2, y1: P.y1 - 2 }, s = null;
    for (var x = inner.x0; x <= inner.x1 && !s; x += 4) for (var y = inner.y0; y <= inner.y1 && !s; y += 4) s = hit(x, y, true);
    if (s) out.push('LABEL "' + P.t + '" covers ' + name(s));
    for (var i = 0; i < links.length; i++) { var p = links[i], L = p.getTotalLength(), M = p.getScreenCTM(), on = false;
      for (var l = 0; l <= L && !on; l += 3) { var a2 = p.getPointAtLength(l), q = new DOMPoint(a2.x, a2.y).matrixTransform(M); on = q.x > inner.x0 && q.x < inner.x1 && q.y > inner.y0 && q.y < inner.y1; }
      if (on) { out.push('LABEL "' + P.t + '" sits on a line'); break; } }
  });
  return out.filter(function (x, i, a) { return a.indexOf(x) === i; });
};
`;
