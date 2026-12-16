/* =========================================================
   Estado
   ========================================================= */
let estadoRespaldos = null;
let enviandoRespaldo = false;
let guardandoConfig = false;
let probandoConexion = false;
let configAbierta = false;

/* =========================================================
   Referencias al DOM
   ========================================================= */
const badgeEstadoTelegram = document.getElementById("badgeEstadoTelegram");
const metaEstadoRespaldos = document.getElementById("metaEstadoRespaldos");
const btnToggleConfigTelegram = document.getElementById("btnToggleConfigTelegram");
const btnRespaldarAhora = document.getElementById("btnRespaldarAhora");
const iconoRespaldarAhora = document.getElementById("iconoRespaldarAhora");
const textoBtnRespaldarAhora = document.getElementById("textoBtnRespaldarAhora");
const panelAvisoRespaldo = document.getElementById("panelAvisoRespaldo");

const formConfigTelegram = document.getElementById("formConfigTelegram");
const inputBotToken = document.getElementById("inputBotToken");
const ayudaBotToken = document.getElementById("ayudaBotToken");
const inputChatId = document.getElementById("inputChatId");
const selectFrecuencia = document.getElementById("selectFrecuencia");
const btnProbarTelegram = document.getElementById("btnProbarTelegram");
const btnGuardarTelegram = document.getElementById("btnGuardarTelegram");

const listaHistorialRespaldos = document.getElementById("listaHistorialRespaldos");
const badgeTotalHistorialRespaldos = document.getElementById("badgeTotalHistorialRespaldos");
const footerTotalRespaldos = document.getElementById("footerTotalRespaldos");
const footerTamanoDb = document.getElementById("footerTamanoDb");

/* =========================================================
   Punto de entrada
   ========================================================= */
function init() {
  registrarEventos();
  cargarEstadoRespaldos();
}

/* =========================================================
   Eventos
   ========================================================= */
function registrarEventos() {
  btnToggleConfigTelegram.addEventListener("click", () => {
    alternarPanelConfig(!configAbierta);
  });

  btnRespaldarAhora.addEventListener("click", confirmarYRespaldarAhora);
  btnProbarTelegram.addEventListener("click", probarConexionTelegram);
  formConfigTelegram.addEventListener("submit", guardarConfiguracionTelegram);
}

/* =========================================================
   API
   ========================================================= */
async function cargarEstadoRespaldos() {
  try {
    const response = await fetch(BASE_URL + "respaldos/estado", {
      cache: "no-store",
    });
    const resultado = await leerRespuestaJson(response);

    if (!response.ok || !resultado.success || !resultado.data) {
      throw new Error(resultado.message || "No se pudo consultar el estado.");
    }

    estadoRespaldos = resultado.data;
    poblarFormulario();
    renderizarEstado();
    renderizarHistorial();

    // Si todavía no está configurado, abrir el formulario para configurarlo;
    // si ya está conectado, mantenerlo plegado para que la vista sea discreta.
    alternarPanelConfig(!estadoRespaldos.configurado);
  } catch (error) {
    console.error("Error al cargar estado de respaldos:", error);
    metaEstadoRespaldos.textContent = "No se pudo cargar el estado de los respaldos.";
    renderizarEstadoVacio("No se pudo cargar el historial.");
  }
}

async function guardarConfiguracionTelegram(event) {
  event.preventDefault();
  if (guardandoConfig) return;

  const payload = {
    botToken: inputBotToken.value.trim(),
    chatId: inputChatId.value.trim(),
    frecuenciaDias: Number(selectFrecuencia.value) || 7,
    habilitado: true,
  };

  guardandoConfig = true;
  btnGuardarTelegram.disabled = true;

  try {
    const response = await fetch(BASE_URL + "respaldos/configuracion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const resultado = await leerRespuestaJson(response);

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "No se pudo guardar la configuración.");
    }

    estadoRespaldos = resultado.data;
    inputBotToken.value = "";
    poblarFormulario();
    renderizarEstado();
    alternarPanelConfig(false);
    ocultarAviso();

    mostrarToast("Configuración guardada correctamente", "success");
  } catch (error) {
    mostrarAlerta(error.message || "No se pudo guardar la configuración.", "warning");
  } finally {
    guardandoConfig = false;
    btnGuardarTelegram.disabled = false;
  }
}

async function probarConexionTelegram() {
  if (probandoConexion) return;

  const payload = {
    botToken: inputBotToken.value.trim(),
    chatId: inputChatId.value.trim(),
  };

  probandoConexion = true;
  btnProbarTelegram.disabled = true;
  btnProbarTelegram.innerHTML = `
    <i class="bi bi-arrow-repeat girando" aria-hidden="true"></i>
    <span>Probando...</span>
  `;

  try {
    const response = await fetch(BASE_URL + "respaldos/probar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const resultado = await leerRespuestaJson(response);

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "No se pudo conectar con Telegram.");
    }

    mostrarAlerta(resultado.message, "success");
  } catch (error) {
    mostrarAlerta(error.message || "Error al probar la conexión con Telegram.", "error");
  } finally {
    probandoConexion = false;
    btnProbarTelegram.disabled = false;
    btnProbarTelegram.innerHTML = `
      <i class="bi bi-send" aria-hidden="true"></i>
      <span>Probar conexión</span>
    `;
  }
}

async function confirmarYRespaldarAhora() {
  if (enviandoRespaldo || !estadoRespaldos?.configurado) return;

  let confirmado = true;
  if (typeof Swal !== "undefined") {
    const res = await Swal.fire({
      title: "¿Enviar copia de seguridad ahora?",
      text: "Se creará una copia de la base de datos actual y se enviará al chat de Telegram configurado.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#2c4d79",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Sí, respaldar ahora",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });
    confirmado = res.isConfirmed;
  } else {
    confirmado = window.confirm("¿Deseas enviar una copia de seguridad a Telegram ahora?");
  }

  if (!confirmado) return;

  enviandoRespaldo = true;
  actualizarBotonRespaldar(true);

  try {
    const response = await fetch(BASE_URL + "respaldos/ejecutar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const resultado = await leerRespuestaJson(response);

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "No se pudo enviar el respaldo.");
    }

    if (resultado.data) {
      estadoRespaldos = resultado.data;
      renderizarEstado();
      renderizarHistorial();
    }

    mostrarAviso("Respaldo enviado correctamente al chat de Telegram.", "ok");
    mostrarToast("Copia de seguridad enviada a Telegram", "success");
  } catch (error) {
    console.error("Error al crear respaldo:", error);
    mostrarAviso(error.message || "No se pudo enviar el respaldo a Telegram.", "error");
    mostrarAlerta(error.message || "No se pudo enviar el respaldo a Telegram.", "error");
  } finally {
    enviandoRespaldo = false;
    actualizarBotonRespaldar(false);
  }
}

/* =========================================================
   Renderizado
   ========================================================= */
function poblarFormulario() {
  if (!estadoRespaldos) return;

  inputChatId.value = estadoRespaldos.chatId || "";
  selectFrecuencia.value = String(estadoRespaldos.frecuenciaDias || 7);

  if (estadoRespaldos.tieneToken) {
    inputBotToken.placeholder = `Token guardado (${estadoRespaldos.tokenEnmascarado}) — dejar vacío para mantener`;
    ayudaBotToken.textContent = "Ya hay un token guardado. Solo escribe uno nuevo si deseas reemplazarlo.";
  } else {
    inputBotToken.placeholder = "Ej: 123456789:AAH...";
    ayudaBotToken.textContent = "Obtenido en Telegram desde @BotFather.";
  }
}

function renderizarEstado() {
  if (!estadoRespaldos) return;

  const configurado = Boolean(estadoRespaldos.configurado);
  const dias = estadoRespaldos.frecuenciaDias || 7;

  btnRespaldarAhora.disabled = !configurado || enviandoRespaldo;

  if (!configurado) {
    badgeEstadoTelegram.className = "badge-estado-telegram sin-configurar";
    badgeEstadoTelegram.textContent = "Sin configurar";
    metaEstadoRespaldos.textContent = "Conecta tu bot de Telegram para activar las copias de seguridad automáticas.";
  } else {
    badgeEstadoTelegram.className = "badge-estado-telegram conectado";
    badgeEstadoTelegram.textContent = "Conectado";
    const ultimo = estadoRespaldos.ultimoRespaldo
      ? `Último respaldo: ${formatearFechaLocal(estadoRespaldos.ultimoRespaldo)}`
      : "Sin respaldos previos";
    const estadoCambios = estadoRespaldos.hayCambiosPendientes
      ? "Cambios pendientes para el próximo ciclo"
      : "Sin cambios nuevos desde el último respaldo";
    metaEstadoRespaldos.textContent = `${ultimo} · Automático cada ${dias} días · ${estadoCambios}`;
  }

  if (estadoRespaldos.tamanoDbBytes > 0) {
    footerTamanoDb.textContent = `Base de datos actual: ${formatearTamano(estadoRespaldos.tamanoDbBytes)}`;
  } else {
    footerTamanoDb.textContent = "";
  }

  if (estadoRespaldos.ultimoError) {
    mostrarAviso(`Último intento automático: ${estadoRespaldos.ultimoError}`, "error");
  }
}

function renderizarHistorial() {
  const historial = Array.isArray(estadoRespaldos?.historial)
    ? estadoRespaldos.historial
    : [];

  badgeTotalHistorialRespaldos.textContent = String(historial.length);
  footerTotalRespaldos.textContent =
    historial.length === 1
      ? "1 respaldo enviado"
      : `${historial.length} respaldos enviados`;

  if (historial.length === 0) {
    renderizarEstadoVacio("Todavía no se han enviado copias de seguridad a Telegram.");
    return;
  }

  listaHistorialRespaldos.innerHTML = "";

  historial.forEach((item) => {
    const fila = document.createElement("article");
    fila.className = "historial-fila";

    const esManual = item.tipo === "manual";
    const claseTipo = esManual ? "manual" : "automatico";
    const textoTipo = esManual ? "Manual" : "Automático";
    const tamano = item.tamanoBytes ? ` · ${formatearTamano(item.tamanoBytes)}` : "";

    fila.innerHTML = `
      <div class="historial-fila-izq">
        <div class="historial-titulo-item">
          <span class="historial-mensaje">${escapeHtml(item.archivo || "Copia de seguridad")}</span>
          <span class="pill-tipo-respaldo ${claseTipo}">${textoTipo}</span>
        </div>
        <span class="historial-fecha">${escapeHtml(formatearFechaLocal(item.fecha))}${escapeHtml(tamano)}</span>
      </div>
      <span class="historial-estado">
        <i class="bi bi-check2" aria-hidden="true"></i>
        Enviado
      </span>
    `;

    listaHistorialRespaldos.appendChild(fila);
  });
}

function renderizarEstadoVacio(texto) {
  listaHistorialRespaldos.innerHTML = `
    <div class="estado-vacio-historial">
      <i class="bi bi-cloud-check" aria-hidden="true"></i>
      <p>${escapeHtml(texto)}</p>
    </div>
  `;
}

function alternarPanelConfig(abrir) {
  configAbierta = Boolean(abrir);
  formConfigTelegram.classList.toggle("oculto", !configAbierta);
  btnToggleConfigTelegram.setAttribute("aria-expanded", String(configAbierta));
}

function actualizarBotonRespaldar(cargando) {
  btnRespaldarAhora.disabled = cargando || !estadoRespaldos?.configurado;
  iconoRespaldarAhora.className = cargando
    ? "bi bi-arrow-repeat girando"
    : "bi bi-cloud-arrow-up";
  textoBtnRespaldarAhora.textContent = cargando
    ? "Enviando..."
    : "Respaldar ahora";
}

function mostrarAviso(texto, tipo) {
  const icono = tipo === "ok" ? "bi-check-circle-fill" : "bi-exclamation-circle-fill";
  panelAvisoRespaldo.className = `aviso-respaldo ${tipo === "ok" ? "estado-ok" : "estado-error"}`;
  panelAvisoRespaldo.innerHTML = `
    <i class="bi ${icono}" aria-hidden="true"></i>
    <span>${escapeHtml(texto)}</span>
  `;
}

function ocultarAviso() {
  panelAvisoRespaldo.className = "aviso-respaldo oculto";
  panelAvisoRespaldo.innerHTML = "";
}

/* =========================================================
   Utilidades
   ========================================================= */
async function leerRespuestaJson(response) {
  const texto = await response.text();
  try {
    return JSON.parse(texto);
  } catch (error) {
    const limpio = texto.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    throw new Error(
      limpio
        ? `Respuesta inesperada del servidor: ${limpio.slice(0, 220)}`
        : `El servidor no respondió correctamente (HTTP ${response.status}).`,
    );
  }
}

function formatearFechaLocal(fechaTexto) {
  if (!fechaTexto) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(String(fechaTexto).trim());
  if (!match) return String(fechaTexto);

  const [, anio, mes, dia, hora24Str, minuto] = match;
  let hora = Number(hora24Str);
  const sufijo = hora >= 12 ? "p. m." : "a. m.";
  hora = hora % 12 || 12;
  return `${dia}/${mes}/${anio} ${String(hora).padStart(2, "0")}:${minuto} ${sufijo}`;
}

function formatearTamano(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(2)} MB`;
}

function mostrarAlerta(texto, tipo = "info") {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      text: texto,
      icon: tipo,
      confirmButtonText: "Aceptar",
      confirmButtonColor: "#2c4d79",
    });
  }
}

function mostrarToast(titulo, tipo = "success") {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      toast: true,
      position: "bottom-end",
      icon: tipo,
      title: titulo,
      showConfirmButton: false,
      timer: 3200,
      timerProgressBar: true,
    });
  }
}

function escapeHtml(texto) {
  const div = document.createElement("div");
  div.textContent = String(texto ?? "");
  return div.innerHTML;
}

init();
