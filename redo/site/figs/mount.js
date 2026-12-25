/* Mount the flat figures of a lesson page. redo/site/figs/LID.js sets window.LESSON_FIGS = { id: function (phone) { return { svg, legend }; } }.
   Each sheet (.o-sheet[data-fig]) gets its drawing. Labels are measured in the page font, so a font change draws every figure again. */
(function () {
  var F = window.LESSON_FIGS || {}, S = window.OriginStyle;
  function go() {
    document.querySelectorAll('.o-sheet[data-fig]').forEach(function (h) { var f = F[h.getAttribute('data-fig')]; if (f) window.Origin.mount(h, f); });
  }
  (S && S.ready && S.ready.then ? S.ready : Promise.resolve()).then(go);
  if (S && S.on) S.on(function (what) { if (what === 'font' || what === 'reset') window.Origin.redraw(); });
})();
