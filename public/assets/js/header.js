(() => {
  /* =========================================================
     Configuración
     ========================================================= */
  const CLAVE_TEMA = "aprosam-tema";
  const COLOR_TEMA_CLARO = "#2c4d79";
  const COLOR_TEMA_OSCURO = "#0f172a";

  /* =========================================================
     Referencias al DOM
     ========================================================= */
  const enlace = document.querySelector(".config-link");
  const btnToggleTema = document.getElementById("btnToggleTema");
  const metaTema = document.querySelector('meta[name="theme-color"]');

  /* =========================================================
     Tema global
     ========================================================= */
  function aplicarTema(esOscuro) {
    if (esOscuro) {
      document.documentElement.setAttribute("data-tema", "oscuro");
    } else {
      document.documentElement.removeAttribute("data-tema");
    }

    if (metaTema) {
      metaTema.setAttribute(
        "content",
        esOscuro ? COLOR_TEMA_OSCURO : COLOR_TEMA_CLARO,
      );
    }

    if (!btnToggleTema) return;

    const icono = btnToggleTema.querySelector("i");
    if (icono) {
      icono.className = esOscuro ? "bi bi-sun" : "bi bi-moon";
    }

    const texto = esOscuro ? "Activar modo claro" : "Activar modo oscuro";
    btnToggleTema.setAttribute("aria-label", texto);
    btnToggleTema.setAttribute("title", texto);
    btnToggleTema.setAttribute("aria-pressed", String(esOscuro));
  }

  /* =========================================================
     Registro de eventos
     ========================================================= */
  if (enlace) {
    enlace.addEventListener("mouseenter", () => {
      enlace.classList.add("gear-hover");
    });

    enlace.addEventListener("mouseleave", () => {
      enlace.classList.remove("gear-hover");
    });
  }

  if (btnToggleTema) {
    btnToggleTema.addEventListener("click", () => {
      const nuevoOscuro =
        document.documentElement.getAttribute("data-tema") !== "oscuro";

      aplicarTema(nuevoOscuro);

      try {
        localStorage.setItem(CLAVE_TEMA, nuevoOscuro ? "oscuro" : "claro");
      } catch (error) {
        /* Si localStorage está bloqueado, el tema sigue activo en la sesión actual. */
      }
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== CLAVE_TEMA) return;
    aplicarTema(event.newValue === "oscuro");
  });

  /* =========================================================
     Arranque
     ========================================================= */
  const esOscuroInicial =
    document.documentElement.getAttribute("data-tema") === "oscuro";
  aplicarTema(esOscuroInicial);
})();
