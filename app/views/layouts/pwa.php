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

  /* Verificación silenciosa de respaldo automático (1 vez por sesión, sin bloquear la interfaz) */
  (function () {
    try {
      var clave = "aprosam-respaldo-auto-ok";
      if (sessionStorage.getItem(clave)) return;
      sessionStorage.setItem(clave, "1");
    } catch (e) {
      /* Continúa aunque sessionStorage no esté disponible. */
    }

    window.addEventListener("load", function () {
      setTimeout(function () {
        fetch("<?= BASE_URL ?>respaldos/auto", {
          method: "POST",
          cache: "no-store",
        }).catch(function () {
          /* Si no hay internet, reintentará en la próxima sesión sin mostrar avisos. */
        });
      }, 2500);
    });
  })();
</script>
