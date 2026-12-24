/* =========================================================
   Estado
   ========================================================= */
let estadoLocal = null;
let ultimaVerificacion = null;
let buscandoActualizaciones = false;
let aplicandoActualizacion = false;
let revirtiendoActualizacion = false;

/* =========================================================
   Referencias al DOM
   ========================================================= */
const btnBuscarActualizaciones = document.getElementById(
  "btnBuscarActualizaciones",
);
const btnRevertirActualizacion = document.getElementById(
  "btnRevertirActualizacion",
);
const textoBtnRevertirActualizacion = document.getElementById(
  "textoBtnRevertirActualizacion",
);
const iconoBuscarActualizaciones = document.getElementById(
  "iconoBuscarActualizaciones",
);
const textoBtnBuscarActualizaciones = document.getElementById(
  "textoBtnBuscarActualizaciones",
);
const metaEstadoActualizaciones = document.getElementById(
  "metaEstadoActualizaciones",
);
const panelResultadoActualizacion = document.getElementById(
  "panelResultadoActualizacion",
);

const listaHistorialActualizaciones = document.getElementById(
  "listaHistorialActualizaciones",
);
const badgeTotalHistorial = document.getElementById("badgeTotalHistorial");
const footerTotalHistorial = document.getElementById("footerTotalHistorial");

/* =========================================================
   Punto de entrada
   ========================================================= */
function init() {
  registrarEventos();
  cargarEstadoLocal();
}

/* =========================================================
   Registro de eventos
   ========================================================= */
function registrarEventos() {
  btnBuscarActualizaciones.addEventListener("click", verificarActualizaciones);
  if (btnRevertirActualizacion) {
    btnRevertirActualizacion.addEventListener(
      "click",
      confirmarYRevertirActualizacion,
    );
  }

  panelResultadoActualizacion.addEventListener("click", (event) => {
    const btnAplicar = event.target.closest("#btnAplicarActualizacion");
    if (btnAplicar) {
      confirmarYAplicarActualizacion();
    }
  });
}

/* =========================================================
   Datos / API
   ========================================================= */
async function cargarEstadoLocal() {
  try {
    const response = await fetch(BASE_URL + "actualizaciones/estado", {
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const resultado = await leerRespuestaJson(response);
    if (!resultado.success || !resultado.data) {
      throw new Error(resultado.message || "No se pudo leer el estado.");
    }

    estadoLocal = resultado.data;
    renderizarEstadoLocal();
    renderizarHistorial();
  } catch (error) {
    console.error("Error al cargar estado de actualizaciones:", error);
    metaEstadoActualizaciones.textContent = "No se pudo cargar el estado.";
    renderizarEstadoVacio("No se pudo cargar el historial.");
  }
}

async function verificarActualizaciones() {
  if (buscandoActualizaciones || aplicandoActualizacion || revirtiendoActualizacion) return;

  buscandoActualizaciones = true;
  actualizarEstadoBotonBuscar(true);

  try {
    const response = await fetch(BASE_URL + "actualizaciones/verificar", {
      cache: "no-store",
    });
    const resultado = await leerRespuestaJson(response);

    if (resultado.estadoLocal) {
      estadoLocal = resultado.estadoLocal;
      renderizarEstadoLocal();
    }

    if (!response.ok || !resultado.success) {
      ultimaVerificacion = null;
      mostrarResultadoError(
        resultado.sinConexion
          ? "No hay conexión a internet. Puedes seguir usando el sistema con normalidad."
          : resultado.message ||
              "No fue posible revisar si hay mejoras en este momento.",
        Boolean(resultado.sinConexion),
      );
      return;
    }

    ultimaVerificacion = resultado;

    if (resultado.hayActualizacion) {
      mostrarResultadoDisponible(resultado);
    } else {
      mostrarResultadoAlDia(resultado);
    }
  } catch (error) {
    console.error("Error al buscar actualizaciones:", error);
    mostrarResultadoError(
      "No hay conexión a internet. Puedes seguir usando el sistema con normalidad.",
      true,
    );
  } finally {
    buscandoActualizaciones = false;
    actualizarEstadoBotonBuscar(false);
  }
}

async function confirmarYAplicarActualizacion() {
  if (aplicandoActualizacion || revirtiendoActualizacion || !ultimaVerificacion) return;

  let confirmado = true;
  if (typeof Swal !== "undefined") {
    const res = await Swal.fire({
      title: "¿Actualizar el sistema ahora?",
      text: "Se instalarán las mejoras más recientes. Tus datos no se verán afectados.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#238653",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Sí, actualizar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });
    confirmado = res.isConfirmed;
  } else {
    confirmado = window.confirm(
      "¿Deseas instalar las mejoras más recientes?",
    );
  }

  if (!confirmado) return;

  aplicandoActualizacion = true;
  btnBuscarActualizaciones.disabled = true;
  if (btnRevertirActualizacion) btnRevertirActualizacion.disabled = true;

  const btnAplicar = document.getElementById("btnAplicarActualizacion");
  if (btnAplicar) {
    btnAplicar.disabled = true;
    btnAplicar.innerHTML = `
      <i class="bi bi-arrow-repeat girando" aria-hidden="true"></i>
      <span>Actualizando...</span>
    `;
  }

  try {
    const response = await fetch(BASE_URL + "actualizaciones/aplicar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    const resultado = await leerRespuestaJson(response);

    if (!response.ok || !resultado.success) {
      throw new Error(
        resultado.message || "No se pudo completar la actualización.",
      );
    }

    if (resultado.estadoLocal) {
      estadoLocal = resultado.estadoLocal;
      renderizarEstadoLocal();
      renderizarHistorial();
    }

    await limpiarCachesNavegador();

    if (typeof Swal !== "undefined") {
      await Swal.fire({
        title: "Sistema actualizado",
        text: "Las mejoras se instalaron correctamente. La pantalla se recargará ahora.",
        icon: "success",
        confirmButtonText: "Continuar",
        confirmButtonColor: "#238653",
        allowOutsideClick: false,
      });
    }

    window.location.reload();
  } catch (error) {
    console.error("Error al aplicar actualización:", error);
    mostrarMensaje(
      error.message || "No se pudo completar la actualización. Intenta más tarde.",
      "error",
    );

    if (ultimaVerificacion && ultimaVerificacion.hayActualizacion) {
      mostrarResultadoDisponible(ultimaVerificacion);
    }
  } finally {
    aplicandoActualizacion = false;
    btnBuscarActualizaciones.disabled = false;
    if (btnRevertirActualizacion) btnRevertirActualizacion.disabled = false;
  }
}

async function confirmarYRevertirActualizacion() {
  const prev = estadoLocal?.versionAnterior;
  if (
    revirtiendoActualizacion ||
    aplicandoActualizacion ||
    buscandoActualizaciones ||
    !prev?.disponible
  ) {
    return;
  }

  const fechaTexto = prev.fechaRespaldo
    ? ` (guardada el ${formatearFechaLocal(prev.fechaRespaldo)})`
    : "";

  let confirmado = true;
  if (typeof Swal !== "undefined") {
    const res = await Swal.fire({
      title: "¿Volver a la versión anterior?",
      text: `Se restaurarán los archivos del sistema a la versión anterior${fechaTexto}. Tu base de datos y registros no se verán afectados.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d97706",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Sí, volver a la anterior",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });
    confirmado = res.isConfirmed;
  } else {
    confirmado = window.confirm(
      "¿Deseas volver a la versión anterior del sistema? Tus datos no se verán afectados.",
    );
  }

  if (!confirmado) return;

  revirtiendoActualizacion = true;
  btnBuscarActualizaciones.disabled = true;
  if (btnRevertirActualizacion) {
    btnRevertirActualizacion.disabled = true;
    if (textoBtnRevertirActualizacion) {
      textoBtnRevertirActualizacion.textContent = "Restaurando...";
    }
  }

  try {
    const response = await fetch(BASE_URL + "actualizaciones/revertir", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    const resultado = await leerRespuestaJson(response);
    if (!response.ok || !resultado.success) {
      throw new Error(
        resultado.message || "No se pudo volver a la versión anterior.",
      );
    }

    if (resultado.estadoLocal) {
      estadoLocal = resultado.estadoLocal;
      renderizarEstadoLocal();
      renderizarHistorial();
    }

    await limpiarCachesNavegador();

    if (typeof Swal !== "undefined") {
      await Swal.fire({
        title: "Versión anterior restaurada",
        text: "El sistema volvió correctamente a la versión anterior. La pantalla se recargará ahora.",
        icon: "success",
        confirmButtonText: "Continuar",
        confirmButtonColor: "#238653",
        allowOutsideClick: false,
      });
    }

    window.location.reload();
  } catch (error) {
    console.error("Error al revertir versión:", error);
    mostrarMensaje(
      error.message || "No se pudo volver a la versión anterior.",
      "error",
    );
  } finally {
    revirtiendoActualizacion = false;
    btnBuscarActualizaciones.disabled = false;
    if (btnRevertirActualizacion) {
      btnRevertirActualizacion.disabled = false;
      if (textoBtnRevertirActualizacion) {
        textoBtnRevertirActualizacion.textContent = "Volver a la versión anterior";
      }
    }
  }
}

/* =========================================================
   Render
   ========================================================= */
function renderizarEstadoLocal() {
  if (!estadoLocal) return;

  const ultimaAct = estadoLocal.ultimaActualizacion
    ? `Última actualización: ${formatearFechaLocal(estadoLocal.ultimaActualizacion)}`
    : "Versión inicial";

  const ultimaRev = estadoLocal.ultimaComprobacion
    ? `Última revisión: ${formatearFechaLocal(estadoLocal.ultimaComprobacion)}`
    : "Sin revisar todavía";

  metaEstadoActualizaciones.textContent = `${ultimaAct} · ${ultimaRev}`;

  if (btnRevertirActualizacion) {
    const prev = estadoLocal.versionAnterior;
    const disponible = Boolean(prev && prev.disponible);
    btnRevertirActualizacion.classList.toggle("oculto", !disponible);
    if (disponible) {
      const detalleFecha = prev.fechaRespaldo
        ? `guardada el ${formatearFechaLocal(prev.fechaRespaldo)}`
        : "guardada antes de la última actualización";
      btnRevertirActualizacion.title = `Restaurar versión anterior (${detalleFecha})`;
    }
  }
}

function mostrarResultadoAlDia(resultado) {
  const remoto = resultado.remoto || {};
  const detalle = remoto.fecha
    ? `Tienes la versión más reciente (publicada el ${remoto.fecha}).`
    : "Tienes la versión más reciente del sistema.";

  panelResultadoActualizacion.className = "aviso-actualizacion estado-al-dia";
  panelResultadoActualizacion.innerHTML = `
    <div class="aviso-cabecera">
      <div class="aviso-info">
        <i class="bi bi-check-circle-fill aviso-icono" aria-hidden="true"></i>
        <div class="aviso-texto">
          <h3>El sistema está al día</h3>
          <p>${escapeHtml(detalle)}</p>
        </div>
      </div>
    </div>
  `;
}

function mostrarResultadoDisponible(resultado) {
  const commits = Array.isArray(resultado.commitsPendientes)
    ? resultado.commitsPendientes
    : [];
  const total = commits.length;

  const subtitulo =
    total > 1
      ? `Incluye ${total} mejoras nuevas listas para instalar.`
      : "Hay una mejora nueva lista para instalar.";

  const itemsHtml = commits
    .map((c) => {
      const descripcion = humanizarMensajeCambio(c.mensaje);
      return `
        <li class="novedad-pendiente-item">
          <div class="novedad-pendiente-izq">
            <span class="novedad-punto" aria-hidden="true">·</span>
            <span class="novedad-pendiente-msg" title="${escapeAttr(descripcion)}">${escapeHtml(descripcion)}</span>
          </div>
          <span class="novedad-pendiente-fecha">${escapeHtml(c.fecha || "")}</span>
        </li>
      `;
    })
    .join("");

  panelResultadoActualizacion.className =
    "aviso-actualizacion estado-disponible";
  panelResultadoActualizacion.innerHTML = `
    <div class="aviso-cabecera">
      <div class="aviso-info">
        <i class="bi bi-cloud-arrow-down-fill aviso-icono" aria-hidden="true"></i>
        <div class="aviso-texto">
          <h3>Hay una actualización disponible</h3>
          <p>${escapeHtml(subtitulo)}</p>
        </div>
      </div>
      <button type="button" class="btn-aplicar-actualizacion" id="btnAplicarActualizacion">
        <i class="bi bi-download" aria-hidden="true"></i>
        <span>Actualizar ahora</span>
      </button>
    </div>
    ${commits.length > 0 ? `<ul class="lista-novedades-pendientes">${itemsHtml}</ul>` : ""}
  `;
}

function mostrarResultadoError(mensaje, sinConexion) {
  const clase = sinConexion ? "estado-sin-conexion" : "estado-error";
  const icono = sinConexion ? "bi-wifi-off" : "bi-exclamation-circle-fill";
  const titulo = sinConexion
    ? "Sin conexión a internet"
    : "No se pudo revisar ahora";

  panelResultadoActualizacion.className = `aviso-actualizacion ${clase}`;
  panelResultadoActualizacion.innerHTML = `
    <div class="aviso-cabecera">
      <div class="aviso-info">
        <i class="bi ${icono} aviso-icono" aria-hidden="true"></i>
        <div class="aviso-texto">
          <h3>${escapeHtml(titulo)}</h3>
          <p>${escapeHtml(mensaje)}</p>
        </div>
      </div>
    </div>
  `;
}

function renderizarEstadoVacio(texto) {
  listaHistorialActualizaciones.innerHTML = `
    <div class="estado-vacio-historial">
      <i class="bi bi-clock-history" aria-hidden="true"></i>
      <p>${escapeHtml(texto)}</p>
    </div>
  `;
}

function renderizarHistorial() {
  const historial = Array.isArray(estadoLocal?.historial)
    ? estadoLocal.historial
    : [];

  badgeTotalHistorial.textContent = String(historial.length);
  footerTotalHistorial.textContent =
    historial.length === 1
      ? "1 actualización instalada"
      : `${historial.length} actualizaciones instaladas`;

  if (historial.length === 0) {
    renderizarEstadoVacio("Todavía no hay actualizaciones registradas.");
    return;
  }

  listaHistorialActualizaciones.innerHTML = "";

  historial.forEach((entrada) => {
    const fila = document.createElement("article");
    fila.className = "historial-fila";

    const tituloAmigable = humanizarMensajeCambio(entrada.mensaje);
    const commitsExtra = Array.isArray(entrada.commitsIncluidos)
      ? entrada.commitsIncluidos
      : [];
    const subnovedadesHtml =
      commitsExtra.length > 1
        ? `<div class="historial-subnovedades">
            ${commitsExtra
              .map(
                (c) =>
                  `<span class="historial-subnovedad-linea">· ${escapeHtml(humanizarMensajeCambio(c.mensaje))}</span>`,
              )
              .join("")}
           </div>`
        : "";

    const esReversion = entrada.tipo === "reversion";
    const badgeEstado = esReversion
      ? `<span class="historial-estado estado-reversion">
          <i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i>
          Restaurada
        </span>`
      : `<span class="historial-estado">
          <i class="bi bi-check2" aria-hidden="true"></i>
          Instalada
        </span>`;

    fila.innerHTML = `
      <div class="historial-fila-izq">
        <span class="historial-mensaje">${escapeHtml(tituloAmigable)}</span>
        <span class="historial-fecha">${escapeHtml(formatearFechaLocal(entrada.fecha))}</span>
        ${subnovedadesHtml}
      </div>
      ${badgeEstado}
    `;

    listaHistorialActualizaciones.appendChild(fila);
  });
}

function actualizarEstadoBotonBuscar(cargando) {
  btnBuscarActualizaciones.disabled = cargando;
  iconoBuscarActualizaciones.classList.toggle("girando", cargando);
  textoBtnBuscarActualizaciones.textContent = cargando
    ? "Revisando..."
    : "Buscar actualizaciones";
}

/* =========================================================
   Utilidades
   ========================================================= */
async function leerRespuestaJson(response) {
  const texto = await response.text();
  try {
    return JSON.parse(texto);
  } catch (error) {
    const limpio = texto
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    throw new Error(
      limpio
        ? `Respuesta inesperada del servidor: ${limpio.slice(0, 220)}`
        : `El servidor no respondió correctamente (HTTP ${response.status}).`,
    );
  }
}

function humanizarMensajeCambio(mensaje) {
  const limpio = String(mensaje ?? "")
    .trim()
    .replace(/^(feat|fix|refactor|docs|style|chore|perf)(\([^)]+\))?:\s*/i, "");

  if (!limpio) {
    return "Mejoras generales del sistema";
  }

  return limpio.charAt(0).toUpperCase() + limpio.slice(1);
}

async function limpiarCachesNavegador() {
  try {
    if ("caches" in window) {
      const nombres = await caches.keys();
      await Promise.all(nombres.map((nombre) => caches.delete(nombre)));
    }
    if ("serviceWorker" in navigator) {
      const registros = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registros.map((reg) => reg.update()));
    }
  } catch (error) {
    console.warn("No se pudo limpiar la caché del navegador:", error);
  }
}

function formatearFechaLocal(fechaTexto) {
  if (!fechaTexto) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(
    String(fechaTexto).trim(),
  );
  if (!match) return String(fechaTexto);

  const [, anio, mes, dia, hora24Str, minuto] = match;
  let hora = Number(hora24Str);
  const sufijo = hora >= 12 ? "p. m." : "a. m.";
  hora = hora % 12 || 12;
  return `${dia}/${mes}/${anio} ${String(hora).padStart(2, "0")}:${minuto} ${sufijo}`;
}

function mostrarMensaje(texto, tipo = "warning") {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      text: texto,
      icon: tipo,
      confirmButtonText: "Aceptar",
      confirmButtonColor: "#3769ce",
    });
    return;
  }

  console.log(texto);
}

function escapeHtml(texto) {
  const div = document.createElement("div");
  div.textContent = String(texto ?? "");
  return div.innerHTML;
}

function escapeAttr(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

init();
