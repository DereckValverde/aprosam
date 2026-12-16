/* =========================================================
   Bloqueo global de zoom (escritorio, trackpad y táctil)
   ========================================================= */
(function () {
  if (window.__aprosamZoomBloqueado) return;
  window.__aprosamZoomBloqueado = true;

  // 1. Bloquear Ctrl/Cmd + rueda del ratón y pellizco en trackpad
  window.addEventListener(
    "wheel",
    function (e) {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
      }
    },
    { passive: false },
  );

  // 2. Bloquear atajos de teclado para zoom (Ctrl/Cmd + +, -, =, _, 0 y Numpad)
  window.addEventListener("keydown", function (e) {
    if (!(e.ctrlKey || e.metaKey)) return;

    const teclasZoom = ["+", "-", "=", "_", "0"];
    const codigosZoom = [
      "Equal",
      "Minus",
      "Digit0",
      "NumpadAdd",
      "NumpadSubtract",
      "Numpad0",
    ];

    if (teclasZoom.includes(e.key) || codigosZoom.includes(e.code)) {
      e.preventDefault();
    }
  });

  // 3. Bloquear gestos de pellizco en navegadores táctiles / iOS / iPadOS
  ["gesturestart", "gesturechange", "gestureend"].forEach(function (evento) {
    document.addEventListener(
      evento,
      function (e) {
        e.preventDefault();
      },
      { passive: false },
    );
  });

  document.addEventListener(
    "touchmove",
    function (e) {
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    },
    { passive: false },
  );
})();
