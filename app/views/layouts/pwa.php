<link rel="manifest" href="<?= BASE_URL ?>public/manifest.json">
<link rel="apple-touch-icon" href="<?= BASE_URL ?>public/assets/icons/apple-touch-icon.png">
<meta name="theme-color" content="#2c4d79">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="APROSAM">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/dark-mode.css' ?>">
<script src="<?= BASE_URL . 'public/assets/js/main.js' ?>" defer></script>

<script>
  (function () {
    try {
      var temaGuardado = localStorage.getItem("aprosam-tema");
      if (temaGuardado === "oscuro") {
        document.documentElement.setAttribute("data-tema", "oscuro");
        var metaTema = document.querySelector('meta[name="theme-color"]');
        if (metaTema) metaTema.setAttribute("content", "#0f172a");
      }
    } catch (e) {
      /* Continúa en modo claro si localStorage no está disponible. */
    }
  })();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker
        .register("<?= BASE_URL ?>sw.js")
        .catch(function () {
          /* La app sigue funcionando sin service worker. */
        });
    });
  }
</script>
