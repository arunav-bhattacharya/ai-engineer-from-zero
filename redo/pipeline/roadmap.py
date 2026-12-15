"""The roadmap: one drawing of a course, used for the full course (landing.py, /) and the short course (sitepages.py, /route/).

One centre line goes from Start to End. Each section (or block) is a node on the line, in course order. The lessons of a
section branch to the left and to the right of its node: the first half on the left, the second half on the right, each
with its number. A lesson is a link. The marks come from the progress of this browser (track.js): done, and the next
lesson (the one accent of the drawing). An optional section has a dashed node and comes after End.

The same code draws the two courses, so the two roadmaps look the same. Only the items differ:
  items = [("pill", "Start"), {"k": "Section 3", "t": "How LLMs work", "col": "#cde0f5", "sub": "9 lessons · about 6 hours",
           "href": "#sec-3", "opt": False, "lessons": [{"lid": "w02d1", "no": "12", "t": "Tokens", "href": "/lessons/w02d1/"}]}, ...]
A lesson with no page has "href": None.

The page puts the roadmap and its list in one switch (view()): two icon buttons, Roadmap and List. The choice stays in this
browser. A link to a part of the list (#sec-3, #block-2) shows the list.
"""
import html

e = html.escape

ICON_ROAD = ('<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">'
             '<path d="M8 1.5v13"/><rect x="5.6" y="3" width="4.8" height="3" rx="1" fill="currentColor" stroke="none"/>'
             '<rect x="5.6" y="10" width="4.8" height="3" rx="1" fill="currentColor" stroke="none"/><path d="M1.5 4.5h2.6M11.9 4.5h2.6M1.5 11.5h2.6M11.9 11.5h2.6"/></svg>')
ICON_LIST = ('<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">'
             '<path d="M2.5 4h11M2.5 8h11M2.5 12h11"/></svg>')


def _lesson(l):
    link = f'href="{e(l["href"])}"' if l["href"] else 'aria-disabled="true"'
    return (f'<li><a class="rm-les" {link} data-lid="{e(l["lid"])}"><span class="rm-no">{e(l["no"])}</span>'
            f'<span class="rm-t">{e(l["t"])}<span class="vh rm-sr"></span></span></a></li>')


def roadmap(items, aria):
    """The drawing. items: a pill ("pill", text) or a section (see the head of this file)."""
    out = []
    for it in items:
        if isinstance(it, tuple):
            out.append(f'<span class="rm-pill">{e(it[1])}</span>')
            continue
        ls = it["lessons"]; half = (len(ls) + 1) // 2
        side = lambda part, c: f'<ol class="rm-side rm-{c}">{"".join(_lesson(l) for l in part)}</ol>'
        out.append(f'<section class="rm-row{" rm-row--opt" if it.get("opt") else ""}" style="--stg:{it["col"]}">{side(ls[:half], "l")}'
                   f'<a class="rm-node" href="{e(it["href"])}"><span class="rm-k">{e(it["k"])}</span><b>{e(it["t"])}</b>'
                   f'<small>{e(it["sub"])}</small><span class="rm-prog"></span></a>{side(ls[half:], "r")}</section>')
    return f'<div class="rm" role="group" aria-label="{e(aria)}">{"".join(out)}</div>'


LEGEND = ('<p class="rm-legend" aria-label="Marks of the roadmap"><span class="rm-key rm-key--done">Done</span>'
          '<span class="rm-key rm-key--next">Next lesson</span><span class="rm-key rm-key--opt">Optional</span></p>')


def view(road, listing, other=""):
    """The roadmap and the list in one switch. `other` is a link to the roadmap of the other course."""
    return (f'<div class="mv" id="mv" data-view="road"><div class="mv-bar"><div class="seg" role="group" aria-label="View of the map">'
            f'<button type="button" data-view="road" aria-pressed="true" aria-label="Roadmap" title="Roadmap">{ICON_ROAD}</button>'
            f'<button type="button" data-view="list" aria-pressed="false" aria-label="List" title="List">{ICON_LIST}</button></div>{other}</div>'
            f'<div class="mv-road">{LEGEND}{road}</div><div class="mv-list">{listing}</div></div>')


# Ink on a stage colour is always the dark ink: the stage colours are the same in the two themes.
CSS = r"""
.mv-bar { display: flex; align-items: center; gap: 14px; margin: 0 0 14px; }
.mv-bar .seg { display: inline-flex; }
.mv-bar .seg button { display: grid; place-items: center; width: 36px; padding: 0; cursor: pointer; color: var(--muted); }
.mv-other { font-size: 14px; }
.mv[data-view="road"] .mv-list, .mv[data-view="list"] .mv-road { display: none; }
.rm-legend { display: flex; flex-wrap: wrap; gap: 8px 18px; margin: 0 0 6px; font-size: 13px; color: var(--muted); }
.rm-key { display: inline-flex; align-items: center; gap: 7px; }
.rm-key::before { content: ""; width: 14px; height: 14px; border-radius: 4px; border: 1.5px solid var(--ink); }
.rm-key--done::before { background: var(--m-mint-2, #BFE2B6); }
.rm-key--next::before { background: var(--accent); }
.rm-key--opt::before { border-style: dashed; }
.rm { --rm-gap: 34px; position: relative; display: grid; justify-items: center; gap: 26px; max-width: 880px; margin: 14px auto 10px; }
.rm::before { content: ""; position: absolute; left: 50%; top: 12px; bottom: 12px; width: 2px; margin-left: -1px; background: var(--ink); }
.rm-pill { position: relative; z-index: 1; padding: 7px 16px; border-radius: 999px; background: var(--ink); color: var(--paper); font: 600 12px/1.2 var(--font-text); letter-spacing: .08em; text-transform: uppercase; }
.rm-row { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(150px, 220px) minmax(0, 1fr); column-gap: var(--rm-gap); align-items: center; width: 100%; }
.rm a.rm-node, .rm a.rm-les { text-decoration: none; box-shadow: none; }
.rm-node { display: grid; gap: 3px; padding: 12px 12px; border: 1.5px solid #17233F; border-radius: 12px; background: var(--stg); color: #17233F; text-align: center; }
.rm-node:hover { outline: 2px solid var(--ink); outline-offset: 2px; }
.rm-node b { font: 600 15px/1.25 var(--font-text); color: #17233F; }
.rm-k { font: 600 12px/1.2 var(--font-text); letter-spacing: .08em; text-transform: uppercase; opacity: .72; }
.rm-node small { font-size: 12px; line-height: 1.3; opacity: .85; }
.rm-prog { font: 600 12px/1.3 var(--font-text); }
.rm-prog:empty { display: none; }
.rm-row--opt .rm-node { border-style: dashed; }
.rm-side { position: relative; list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.rm-side:not(:empty)::after { content: ""; position: absolute; top: 50%; width: var(--rm-gap); border-top: 2px dotted color-mix(in srgb, var(--ink) 55%, transparent); }
.rm-l::after { right: calc(-1 * var(--rm-gap)); }
.rm-r::after { left: calc(-1 * var(--rm-gap)); }
.rm ol.rm-side li { margin: 0; padding: 0; }
.rm-les { display: flex; align-items: flex-start; gap: 9px; padding: 7px 10px; border: 1.25px solid color-mix(in srgb, var(--ink) 45%, transparent); border-radius: 8px; background: color-mix(in srgb, var(--stg) 34%, var(--paper)); color: var(--ink); font: 500 13.5px/1.3 var(--font-text); }
.rm-les:hover { border-color: var(--ink); }
.rm-les[aria-disabled] { opacity: .55; }
.rm-no { flex: none; display: inline-grid; place-items: center; min-width: 24px; height: 18px; padding: 0 5px; border-radius: 999px; font: 600 12px/1 var(--font-text); font-variant-numeric: tabular-nums; color: var(--muted); }
.rm-les.is-done { background: color-mix(in srgb, var(--m-mint-2, #BFE2B6) 62%, var(--paper)); }
.rm-les.is-done .rm-no { font-size: 0; }
.rm-les.is-done .rm-no::after { content: ""; width: 5px; height: 9px; margin-top: -2px; border: solid var(--ink); border-width: 0 1.8px 1.8px 0; transform: rotate(45deg); }
.rm-les.is-next { border: 1.5px solid var(--ink); font-weight: 600; }
.rm-les.is-next .rm-no { background: var(--accent); color: var(--on-accent, #17233F); }
.rm-row.is-done .rm-prog::before { content: "\2713\00a0"; }
@media (max-width: 720px) {
  .rm { justify-items: stretch; gap: 20px; padding-left: 30px; }
  .rm::before { left: 11px; }
  .rm-pill { justify-self: start; margin-left: -30px; }
  .rm-row { grid-template-columns: minmax(0, 1fr); row-gap: 6px; }
  .rm-node { order: -1; text-align: left; }
  .rm-node::before { content: ""; position: absolute; left: -19px; top: 22px; width: 19px; border-top: 2px solid var(--ink); }
  .rm-side::after { display: none; }
}
"""

# After track.js. Paints the marks, runs the switch, and shows the list when a link names a part of it.
JS = r"""
(function () {
  var T = window.afzTrack, V = document.getElementById('mv'); if (!V) return;
  var R = V.querySelector('.rm'), L = V.querySelector('.mv-list');
  function paint() {
    var next = null;
    [].forEach.call(R.querySelectorAll('.rm-row'), function (row) {
      var n = 0, d = 0;
      [].forEach.call(row.querySelectorAll('.rm-les'), function (a) {
        var done = T.lessonDone(a.dataset.lid); n++; if (done) d++;
        a.classList.toggle('is-done', done); a.classList.remove('is-next');
        a.querySelector('.rm-sr').textContent = done ? ' (done)' : '';
        if (!done && !next && a.hasAttribute('href') && !row.classList.contains('rm-row--opt')) next = a;
      });
      row.querySelector('.rm-prog').textContent = d ? d + ' of ' + n + ' done' : '';
      row.classList.toggle('is-done', n > 0 && d === n);
    });
    if (next) { next.classList.add('is-next'); next.querySelector('.rm-sr').textContent = ' (next lesson)'; }
  }
  if (T && R) { paint(); T.on(paint); T.ready.then(paint); }

  function show(v, keep) {
    V.setAttribute('data-view', v);
    [].forEach.call(V.querySelectorAll('.seg button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.view === v)); });
    if (keep) try { localStorage.setItem('afz-mapview', v); } catch (e) {}
  }
  window.afzMapView = show;   // other code of the page can show a view (the progress panel of the home page shows the list)
  var saved = null; try { saved = localStorage.getItem('afz-mapview'); } catch (e) {}
  if (saved === 'list') show('list');
  V.querySelector('.seg').addEventListener('click', function (e) { var b = e.target.closest('button[data-view]'); if (b) show(b.dataset.view, true); });
  // a link to a part of the list (a node of the roadmap, or a link from another page) shows the list and opens that part
  function toHash() {
    var id = location.hash.slice(1), t = id && document.getElementById(id);
    if (!t || !L.contains(t)) return;
    show('list'); if (t.tagName === 'DETAILS') t.open = true;
    t.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', toHash); toHash();
  // the same node a second time: the address does not change, so no hashchange comes
  if (R) R.addEventListener('click', function (e) { var a = e.target.closest('.rm-node'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); toHash(); } });
})();
"""
