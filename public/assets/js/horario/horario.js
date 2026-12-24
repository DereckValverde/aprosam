/* =========================================================
   Configuración
   ========================================================= */
const MAX_POR_TURNO = 2;
const STORAGE_HORARIO_KEY = "aprosam_horario_actual_v1";
const DIAS_SEMANA = ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"];
const COLORES_COLABORADORAS = [
  { fondo: "#fcf4d8", texto: "#8e571f", fondoOscuro: "rgba(217, 119, 6, 0.22)", textoOscuro: "#fcd34d" },
  { fondo: "#ddf9f3", texto: "#1f6f66", fondoOscuro: "rgba(20, 184, 166, 0.22)", textoOscuro: "#5eead4" },
  { fondo: "#f1edfc", texto: "#633eaa", fondoOscuro: "rgba(139, 92, 246, 0.24)", textoOscuro: "#c4b5fd" },
  { fondo: "#fde9eb", texto: "#9d374f", fondoOscuro: "rgba(244, 63, 94, 0.22)", textoOscuro: "#fda4af" },
  { fondo: "#e5faeb", texto: "#286e43", fondoOscuro: "rgba(34, 197, 94, 0.22)", textoOscuro: "#86efac" },
  { fondo: "#f0fada", texto: "#4d6b26", fondoOscuro: "rgba(132, 204, 22, 0.22)", textoOscuro: "#bef264" },
  { fondo: "#e6f2fe", texto: "#1d5b96", fondoOscuro: "rgba(59, 130, 246, 0.22)", textoOscuro: "#93c5fd" },
  { fondo: "#e0f7fa", texto: "#0e6b7c", fondoOscuro: "rgba(6, 182, 212, 0.22)", textoOscuro: "#67e8f9" },
  { fondo: "#ffedd5", texto: "#a64b17", fondoOscuro: "rgba(249, 115, 22, 0.22)", textoOscuro: "#fdba74" },
  { fondo: "#fee2e2", texto: "#b4232c", fondoOscuro: "rgba(239, 68, 68, 0.22)", textoOscuro: "#fca5a5" },
  { fondo: "#fef9c3", texto: "#856404", fondoOscuro: "rgba(234, 179, 8, 0.22)", textoOscuro: "#fde047" },
  { fondo: "#e0e7ff", texto: "#3730a3", fondoOscuro: "rgba(99, 102, 241, 0.24)", textoOscuro: "#a5b4fc" },
  { fondo: "#fae8ff", texto: "#86198f", fondoOscuro: "rgba(217, 70, 239, 0.22)", textoOscuro: "#f0abfc" },
  { fondo: "#e2e8f0", texto: "#334155", fondoOscuro: "rgba(148, 163, 184, 0.24)", textoOscuro: "#cbd5e1" },
  { fondo: "#fce7f3", texto: "#9d174d", fondoOscuro: "rgba(236, 72, 153, 0.22)", textoOscuro: "#f9a8d4" },
  { fondo: "#ccfbf1", texto: "#115e59", fondoOscuro: "rgba(13, 148, 136, 0.24)", textoOscuro: "#2dd4bf" },
  { fondo: "#fef3c7", texto: "#92400e", fondoOscuro: "rgba(245, 158, 11, 0.22)", textoOscuro: "#fbbf24" },
  { fondo: "#ede9fe", texto: "#5b21b6", fondoOscuro: "rgba(124, 58, 237, 0.24)", textoOscuro: "#ddd6fe" },
  { fondo: "#dcfce7", texto: "#166534", fondoOscuro: "rgba(22, 163, 74, 0.24)", textoOscuro: "#4ade80" },
  { fondo: "#dbeafe", texto: "#1e40af", fondoOscuro: "rgba(37, 99, 235, 0.24)", textoOscuro: "#60a5fa" },
];

/* =========================================================
   Estado
   ========================================================= */
var bordeSeleccionado = null;
var listaEtiquetasCache = [];
var colorSeleccionado = null;
var itemColaboradoraParaSustituir = null;
var listaColaboradorasCache = [];
var mesHorarioActivo = "";
var anioHorarioActivo = "";
var restaurandoHorario = false;

/* =========================================================
   Referencias al DOM
   ========================================================= */
const selectMes = document.getElementById("mes");
const selectAnio = document.getElementById("anio");
const btnGuardarHorario = document.getElementById("btnGuardarHorario");

/* =========================================================
   Punto de entrada
   ========================================================= */
async function init() {
  registrarEventos();
  await Promise.all([cargarListaColaboradoras(), cargarListaEtiquetas()]);
  restaurarHorarioGuardado();
  actualizarEstadoBtnImprimir();
}

/* =========================================================
   Registro de eventos
   ========================================================= */
function registrarEventos() {
  selectMes.addEventListener("change", verificarSeleccionHorario);
  selectAnio.addEventListener("change", verificarSeleccionHorario);
  btnGuardarHorario.addEventListener("click", imprimirHorario);

  iniciarDragAndDrop();
  detectarDrop();
  iniciarFiltros();

  detectarBordeSeleccionado();
  detectarDiaSeleccionado();
  eliminarBorde();

  detectarCheckBoxColores();
  detectarColorSeleccionado();

  dobleClicIzquierdoColaboradora();
  iniciarEventosModalSustituirColaboradora();

  document.addEventListener("contextmenu", alClicDerecho);
}

function iniciarDragAndDrop() {
  const listaColaboradoras = document.getElementById("listaColaboradoras");

  listaColaboradoras.addEventListener("dragstart", (event) => {
    const caja = event.target.closest(".cajaContenido");

    if (!caja) return;

    const id = caja.dataset.nombre;

    event.dataTransfer.setData("text/plain", id);

    const fantasma = caja.cloneNode(true);

    fantasma.classList.add("achicar");

    document.body.appendChild(fantasma);

    event.dataTransfer.setDragImage(
      fantasma,
      fantasma.offsetWidth / 2,
      fantasma.offsetHeight / 2,
    );

    requestAnimationFrame(() => fantasma.remove());

    limpiarIndicadorActivoBordes();
  });
}

function detectarDrop() {
  const horarioVista = document.getElementById("horarioVista");

  horarioVista.addEventListener("dragover", (event) => {
    const caja = event.target.closest(".dropCaja");
    if (!caja) return;

    event.preventDefault();
  });

  horarioVista.addEventListener("dragenter", (event) => {
    const caja = event.target.closest(".dropCaja");
    if (!caja) return;

    caja.classList.add("cajaActiva");
  });

  horarioVista.addEventListener("dragleave", (event) => {
    const caja = event.target.closest(".dropCaja");
    if (!caja) return;

    if (event.relatedTarget && caja.contains(event.relatedTarget)) {
      return;
    }

    caja.classList.remove("cajaActiva");
  });

  horarioVista.addEventListener("drop", (event) => {
    const caja = event.target.closest(".dropCaja");
    if (!caja) return;

    event.preventDefault();
    caja.classList.remove("cajaActiva");

    const nombreColaboradora = event.dataTransfer.getData("text/plain");

    agregarColaboradora(caja, nombreColaboradora);
  });
}

function iniciarFiltros() {
  const listaColaboradoras = document.getElementById("listaColaboradoras");

  listaColaboradoras.addEventListener("click", (event) => {
    const cajaFiltro = event.target.closest(".cajaFiltro");

    if (!cajaFiltro) return;

    const estabaFiltroActivo = cajaFiltro.classList.contains("filtro-activo");

    const cajaContenido =
      cajaFiltro.parentElement.querySelector(".cajaContenido");

    const nombre = cajaContenido.dataset.nombre;

    // Limpiar otros filtros por si están activos
    limpiarFiltros();

    if (estabaFiltroActivo) return;

    cajaFiltro.classList.add("filtro-activo");

    aplicarFiltro(nombre);
  });
}

function abrirModalParaSustituirColaboradora(itemColaboradora, x, y) {
  itemColaboradoraParaSustituir = itemColaboradora;

  const elementoTitular = itemColaboradora.querySelector(".nombreColaboradora");
  if (!elementoTitular) return;

  const nombreTitular =
    elementoTitular.dataset.nombre || elementoTitular.textContent.trim();
  const elementoSustituta = itemColaboradora.querySelector(".nombreSustituta");
  const sustitutaActual = elementoSustituta
    ? (
        elementoSustituta.dataset.nombre || elementoSustituta.textContent
      ).replace(/[()]/g, "").trim()
    : "";

  const modal = document.querySelector(".modalSustituirColaboradora");
  modal.querySelector(".tituloModal").textContent = nombreTitular;

  poblarSelectSustitutas(itemColaboradora, nombreTitular, sustitutaActual);

  const btnEliminarSustituta = modal.querySelector(".btnEliminarSustituta");
  if (btnEliminarSustituta) {
    btnEliminarSustituta.style.display = sustitutaActual ? "inline-block" : "none";
  }

  // Posicionar modal
  modal.style.display = "flex";
  const modalAncho = 300;
  const modalAlto = 170;
  let posX = x + 30;
  let posY = y - 20;

  if (posX + modalAncho > window.innerWidth) {
    posX = Math.max(10, x - modalAncho - 10);
  }
  if (posY + modalAlto > window.innerHeight) {
    posY = Math.max(10, window.innerHeight - modalAlto - 10);
  }

  modal.style.left = `${posX}px`;
  modal.style.top = `${posY}px`;
}

function poblarSelectSustitutas(itemColaboradora, nombreTitular, sustitutaActual) {
  const select = document.getElementById("modalListaColaboradoras");
  select.replaceChildren();

  if (!listaColaboradorasCache || listaColaboradorasCache.length === 0) {
    const cajas = document.querySelectorAll(
      "#listaColaboradoras .cajaContenido",
    );
    listaColaboradorasCache = Array.from(cajas).map((caja) => ({
      nombre: caja.dataset.nombre,
    }));
  }

  const turno = itemColaboradora.closest(".nombresTurno");
  const otrosNombresEnTurno = turno
    ? [
        ...turno.querySelectorAll(".nombreColaboradora, .nombreSustituta"),
      ]
        .filter((el) => !itemColaboradora.contains(el))
        .map((el) =>
          (el.dataset.nombre || el.textContent).replace(/[()]/g, "").trim(),
        )
    : [];

  const fragmento = document.createDocumentFragment();

  listaColaboradorasCache.forEach((colaboradora) => {
    if (colaboradora.nombre === nombreTitular) return;
    if (otrosNombresEnTurno.includes(colaboradora.nombre)) return;

    const option = document.createElement("option");
    option.value = colaboradora.nombre;
    option.textContent = colaboradora.nombre;

    if (colaboradora.nombre === sustitutaActual) {
      option.selected = true;
    }

    fragmento.appendChild(option);
  });

  select.appendChild(fragmento);
}

function iniciarEventosModalSustituirColaboradora() {
  const modal = document.querySelector(".modalSustituirColaboradora");
  if (!modal) return;

  modal.addEventListener("click", (event) => {
    // Botón Aceptar
    if (event.target.closest(".btnAceptar")) {
      const select = document.getElementById("modalListaColaboradoras");
      const nombreSeleccionado = select.value;

      if (!nombreSeleccionado || !itemColaboradoraParaSustituir) {
        cerrarModalSustitucion();
        return;
      }

      asignarSustituta(itemColaboradoraParaSustituir, nombreSeleccionado);
      cerrarModalSustitucion();
    }

    // Botón Cancelar
    if (event.target.closest(".btnCancelar")) {
      cerrarModalSustitucion();
    }

    // Botón Quitar sustituta
    if (event.target.closest(".btnEliminarSustituta")) {
      if (itemColaboradoraParaSustituir) {
        const sustituta =
          itemColaboradoraParaSustituir.querySelector(".nombreSustituta");
        if (sustituta) {
          quitarSustituta(sustituta);
        }
      }
      cerrarModalSustitucion();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.style.display === "flex") {
      cerrarModalSustitucion();
    }
  });

  document.addEventListener("mousedown", (event) => {
    if (
      modal.style.display === "flex" &&
      !modal.contains(event.target) &&
      !event.target.closest(".nombreColaboradora") &&
      !event.target.closest(".nombreSustituta")
    ) {
      cerrarModalSustitucion();
    }
  });
}

function cerrarModalSustitucion() {
  const modal = document.querySelector(".modalSustituirColaboradora");
  if (modal) {
    modal.style.display = "none";
  }
  itemColaboradoraParaSustituir = null;
}

function asignarSustituta(itemColaboradora, nombreSustituta) {
  const titular = itemColaboradora.querySelector(".nombreColaboradora");
  const nombreTitular = titular
    ? titular.dataset.nombre || titular.textContent.trim()
    : "";

  let spanSustituta = itemColaboradora.querySelector(".nombreSustituta");
  const sustitutaPrevia = spanSustituta
    ? (spanSustituta.dataset.nombre || spanSustituta.textContent)
        .replace(/[()]/g, "")
        .trim()
    : "";

  if (!spanSustituta) {
    spanSustituta = document.createElement("span");
    spanSustituta.classList.add("nombreSustituta");
    itemColaboradora.appendChild(spanSustituta);
  }

  if (sustitutaPrevia !== nombreSustituta) {
    if (sustitutaPrevia) {
      actualizarContadorTurnos(sustitutaPrevia, -1);
    } else if (nombreTitular) {
      actualizarContadorTurnos(nombreTitular, -1);
    }
    actualizarContadorTurnos(nombreSustituta, 1);
  }

  spanSustituta.dataset.nombre = nombreSustituta;
  spanSustituta.textContent = `(${nombreSustituta})`;
  spanSustituta.title =
    "Clic derecho para eliminar sustitución | Doble clic para cambiar";

  refrescarFiltroActivo();
  guardarHorarioActualEnStorage();
}

/* =========================================================
   Persistencia automática del horario único en la sesión (sessionStorage)
   ========================================================= */
function leerEstadoHorarioStorage() {
  try {
    const raw = sessionStorage.getItem(STORAGE_HORARIO_KEY);
    if (!raw) return { mes: "", anio: "", dias: {} };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return { mes: "", anio: "", dias: {} };
    }
    return {
      mes: parsed.mes ? String(parsed.mes) : "",
      anio: parsed.anio ? String(parsed.anio) : "",
      dias: parsed.dias && typeof parsed.dias === "object" ? parsed.dias : {},
    };
  } catch (e) {
    return { mes: "", anio: "", dias: {} };
  }
}

function escribirEstadoHorarioStorage(estado) {
  try {
    sessionStorage.setItem(STORAGE_HORARIO_KEY, JSON.stringify(estado));
  } catch (e) {
    console.warn("No se pudo guardar el horario en sessionStorage:", e);
  }
}

function extraerTurnosContenedor(contenedor) {
  if (!contenedor) return [];
  const lista = [];
  contenedor.querySelectorAll(".itemColaboradora").forEach((item) => {
    const elTitular = item.querySelector(".nombreColaboradora");
    if (!elTitular) return;
    const titular = (elTitular.dataset.nombre || elTitular.textContent || "").trim();
    if (!titular) return;
    const elSustituta = item.querySelector(".nombreSustituta");
    const sustituta = elSustituta
      ? (elSustituta.dataset.nombre || elSustituta.textContent || "").replace(/[()]/g, "").trim()
      : "";
    lista.push(sustituta ? { titular, sustituta } : { titular });
  });
  return lista;
}

function serializarHorarioActual() {
  const dias = {};
  document.querySelectorAll("#cajaDias .dia:not(.espacioDia)").forEach((dia) => {
    const header = dia.querySelector(".diaHeader");
    const numDia = header ? header.textContent.trim() : "";
    if (!numDia) return;

    const manana = extraerTurnosContenedor(dia.querySelector(".turnoManana .nombresTurno"));
    const tarde = extraerTurnosContenedor(dia.querySelector(".turnoTarde .nombresTurno"));
    const color = dia.dataset.colorDia || "";
    const etiquetaNombre = dia.dataset.etiquetaDia || "";
    const etiquetaColor = dia.dataset.etiquetaColor || "";

    if (manana.length === 0 && tarde.length === 0 && !color && !etiquetaNombre) {
      return;
    }

    const registro = {};
    if (manana.length > 0) registro.manana = manana;
    if (tarde.length > 0) registro.tarde = tarde;
    if (color) registro.color = color;
    if (etiquetaNombre) {
      registro.etiqueta = {
        nombre: etiquetaNombre,
        color: etiquetaColor || "#2a7336",
      };
    }
    dias[numDia] = registro;
  });
  return dias;
}

function guardarHorarioActualEnStorage() {
  if (restaurandoHorario || !mesHorarioActivo || !anioHorarioActivo) return;

  escribirEstadoHorarioStorage({
    mes: String(mesHorarioActivo),
    anio: String(anioHorarioActivo),
    dias: serializarHorarioActual(),
  });
}

function recalcularContadoresTurnos() {
  reiniciarContadoresTurnos();
  const horarioVista = document.getElementById("horarioVista");
  if (!horarioVista) return;

  horarioVista.querySelectorAll(".itemColaboradora").forEach((item) => {
    const sustituta = item.querySelector(".nombreSustituta");
    const titular = item.querySelector(".nombreColaboradora");
    const nombreActivo = sustituta
      ? (sustituta.dataset.nombre || sustituta.textContent || "").replace(/[()]/g, "").trim()
      : titular
        ? (titular.dataset.nombre || titular.textContent || "").trim()
        : "";
    if (nombreActivo) {
      actualizarContadorTurnos(nombreActivo, 1);
    }
  });
}

function restaurarTurnoEnContenedor(contenedor, listaTurnos) {
  if (!contenedor || !Array.isArray(listaTurnos)) return;
  listaTurnos.slice(0, MAX_POR_TURNO).forEach((entry, idx) => {
    const nombreTitular = typeof entry === "string" ? entry : entry?.titular;
    if (!nombreTitular) return;

    if (idx > 0) {
      contenedor.appendChild(crearSeparadorY());
    }
    const item = crearNombreColaboradora(nombreTitular);
    contenedor.appendChild(item);

    const nombreSustituta = typeof entry === "object" ? entry?.sustituta : "";
    if (nombreSustituta) {
      const spanSustituta = document.createElement("span");
      spanSustituta.classList.add("nombreSustituta");
      spanSustituta.dataset.nombre = nombreSustituta;
      spanSustituta.textContent = `(${nombreSustituta})`;
      spanSustituta.title = "Clic derecho para eliminar sustitución | Doble clic para cambiar";
      item.appendChild(spanSustituta);
    }
  });
}

function restaurarDiasEnCalendario(diasGuardados) {
  if (!diasGuardados || typeof diasGuardados !== "object") {
    recalcularContadoresTurnos();
    return;
  }

  restaurandoHorario = true;
  try {
    const mapaDias = new Map();
    document.querySelectorAll("#cajaDias .dia:not(.espacioDia)").forEach((dia) => {
      const num = dia.querySelector(".diaHeader")?.textContent.trim();
      if (num) mapaDias.set(num, dia);
    });

    Object.entries(diasGuardados).forEach(([numDia, datos]) => {
      const dia = mapaDias.get(String(numDia));
      if (!dia || !datos || typeof datos !== "object") return;

      const tieneTurnos =
        (Array.isArray(datos.manana) && datos.manana.length > 0) ||
        (Array.isArray(datos.tarde) && datos.tarde.length > 0);

      if (tieneTurnos) {
        const divisor = dia.querySelector(".divisorTurnos");
        if (divisor) divisor.classList.add("divisorVisible");

        restaurarTurnoEnContenedor(
          dia.querySelector(".turnoManana .nombresTurno"),
          datos.manana,
        );
        restaurarTurnoEnContenedor(
          dia.querySelector(".turnoTarde .nombresTurno"),
          datos.tarde,
        );
      }

      if (datos.color) {
        aplicarColorFondoDia(dia, datos.color);
      }

      if (datos.etiqueta && datos.etiqueta.nombre) {
        const nombreEtiqueta = String(datos.etiqueta.nombre).trim();
        const encontrada = listaEtiquetasCache.find(
          (e) => String(e.nombre || "").trim().toLowerCase() === nombreEtiqueta.toLowerCase(),
        );
        const colorFinal = encontrada?.color || datos.etiqueta.color || "#2a7336";
        aplicarEtiquetaDia(dia, nombreEtiqueta, colorFinal);
      }
    });
  } finally {
    restaurandoHorario = false;
  }

  recalcularContadoresTurnos();
}

function restaurarHorarioGuardado() {
  const guardado = leerEstadoHorarioStorage();
  if (!guardado.mes || !guardado.anio) {
    verificarSeleccionHorario();
    return;
  }

  const tieneMes = Array.from(selectMes.options).some((o) => o.value === guardado.mes);
  const tieneAnio = Array.from(selectAnio.options).some((o) => o.value === guardado.anio);

  if (tieneMes && tieneAnio) {
    selectMes.value = guardado.mes;
    selectAnio.value = guardado.anio;
    mesHorarioActivo = guardado.mes;
    anioHorarioActivo = guardado.anio;

    const mesNum = Number(guardado.mes);
    const anioNum = Number(guardado.anio);

    colocarTituloHorario(mesNum, anioNum);
    actualizarHorario(mesNum, anioNum);
    restaurarDiasEnCalendario(guardado.dias);
    actualizarEstadoBtnImprimir();
    return;
  }

  verificarSeleccionHorario();
}

/* =========================================================
   Handlers
   ========================================================= */
function horarioTieneContenido() {
  const horarioVista = document.getElementById("horarioVista");
  if (!horarioVista || horarioVista.classList.contains("horarioVacio")) {
    return false;
  }

  return Boolean(
    horarioVista.querySelector(
      ".nombreColaboradora, .dia[data-color-dia], .dia[data-etiqueta-dia]",
    ),
  );
}

async function confirmarCambioHorario() {
  if (typeof Swal === "undefined") {
    return window.confirm(
      "Se perderán los turnos y marcas del horario actual. ¿Deseas continuar?",
    );
  }

  const resultado = await Swal.fire({
    title: "¿Cambiar de mes o año?",
    text: "Se perderán los turnos y marcas actuales del horario.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#0284c7",
    cancelButtonColor: "#64748b",
    confirmButtonText: "Sí, cambiar",
    cancelButtonText: "Cancelar",
    reverseButtons: true,
  });

  return resultado.isConfirmed;
}

function actualizarEstadoBtnImprimir() {
  if (!btnGuardarHorario) return;
  const horarioVista = document.getElementById("horarioVista");
  const estaVacio = !horarioVista || horarioVista.classList.contains("horarioVacio");
  btnGuardarHorario.disabled = estaVacio;
  btnGuardarHorario.title = estaVacio
    ? "Selecciona un mes y un año para imprimir"
    : "Imprimir o guardar horario en PDF";
}

async function verificarSeleccionHorario() {
  if (selectMes.value === "" || selectAnio.value === "") {
    actualizarEstadoBtnImprimir();
    return;
  }

  const cambioFecha =
    mesHorarioActivo !== "" &&
    anioHorarioActivo !== "" &&
    (selectMes.value !== mesHorarioActivo ||
      selectAnio.value !== anioHorarioActivo);

  if (cambioFecha && horarioTieneContenido()) {
    const confirmado = await confirmarCambioHorario();
    if (!confirmado) {
      selectMes.value = mesHorarioActivo;
      selectAnio.value = anioHorarioActivo;
      return;
    }
  }

  mesHorarioActivo = selectMes.value;
  anioHorarioActivo = selectAnio.value;

  const mesSeleccionado = Number(selectMes.value);
  const anioSeleccionado = Number(selectAnio.value);

  colocarTituloHorario(mesSeleccionado, anioSeleccionado);
  actualizarHorario(mesSeleccionado, anioSeleccionado);
  guardarHorarioActualEnStorage();
  actualizarEstadoBtnImprimir();
}

function esDispositivoMovil() {
  const uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const iPadDesktop = navigator.maxTouchPoints > 1 && /Macintosh/i.test(navigator.userAgent);
  return uaMobile || iPadDesktop;
}

async function imprimirHorario() {
  const horarioVista = document.getElementById("horarioVista");
  if (!horarioVista || horarioVista.classList.contains("horarioVacio")) return;

  try {
    const nombreArchivo = nombreArchivoHorario();
    const blob = construirPdfHorario();

    let guardado = false;
    if (esDispositivoMovil()) {
      guardado = await compartirPdf(blob, nombreArchivo, "Horario APROSAM");
    } else {
      guardado = await descargarPdf(blob, nombreArchivo);
    }

    if (guardado && typeof Swal !== "undefined") {
      Swal.fire({
        icon: "success",
        title: "Horario guardado exitosamente",
        text: `Se generó "${nombreArchivo}".`,
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#238653",
        returnFocus: false,
      });
    }
  } catch (error) {
    console.error("No se pudo generar el PDF del horario:", error);
    mostrarAlertaPdfFallido();
  }
}

function alClicDerecho(event) {
  const elementoSustituta = event.target.closest(".nombreSustituta");
  if (elementoSustituta) {
    event.preventDefault();
    event.stopPropagation();
    quitarSustituta(elementoSustituta);
    return;
  }

  const elementoNombre = event.target.closest(".nombreColaboradora");
  if (elementoNombre) {
    event.preventDefault();
    event.stopPropagation();
    quitarColaboradora(elementoNombre);
    return;
  }
}

function dobleClicIzquierdoColaboradora() {
  const horarioVista = document.getElementById("horarioVista");

  horarioVista.addEventListener("dblclick", (event) => {
    const item =
      event.target.closest(".itemColaboradora") ||
      event.target.closest(".nombreColaboradora")?.parentElement;

    if (!item) return;

    const x = event.clientX;
    const y = event.clientY;

    abrirModalParaSustituirColaboradora(item, x, y);
  });
}

function detectarColorSeleccionado() {
  const listaColores = document.getElementById("listaColores");

  listaColores.addEventListener("click", (event) => {
    const cajaColor = event.target.closest(".cajaColor");

    if (!cajaColor) return;

    // Quitar la selección visual de los demás colores
    document.querySelectorAll(".cajaColor").forEach((caja) => {
      caja.classList.remove("color-seleccionado");
    });

    // Marcar visualmente el color seleccionado
    cajaColor.classList.add("color-seleccionado");

    // Obtener el nombre del color
    const nombreColor = cajaColor.querySelector("p").textContent.trim();

    colorSeleccionado = nombreColor;

    // Desactivar cualquier borde seleccionado
    limpiarIndicadorActivoBordes();
    bordeSeleccionado = null;
  });
}

function detectarBordeSeleccionado() {
  const listaBordes = document.getElementById("listaBordes");

  listaBordes.addEventListener("click", (event) => {
    const cajaBorde = event.target.closest(".cajaBorde");

    if (!cajaBorde) return;

    // Eliminar otros indicadores de bordes
    limpiarIndicadorActivoBordes();

    // Quitar la selección visual de los colores
    document.querySelectorAll(".cajaColor").forEach((caja) => {
      caja.classList.remove("color-seleccionado");
    });

    // Desactivar el color seleccionado
    colorSeleccionado = null;

    // Colocar indicador de que el borde está activo
    cajaBorde.appendChild(crearCajaActivo());

    // Guardar la etiqueta seleccionada (nombre y color)
    bordeSeleccionado = {
      nombre: cajaBorde.dataset.nombre || "",
      color: cajaBorde.dataset.color || "#2a7336",
    };
  });
}

function detectarDiaSeleccionado() {
  const horarioVista = document.getElementById("horarioVista");

  //Evento para pintar el borde
  horarioVista.addEventListener("click", (event) => {
    if (bordeSeleccionado != null && colorSeleccionado == null) {
      const dia = event.target.closest(".dia");

      pintarBordeDia(dia);
    }
  });

  horarioVista.addEventListener("click", (event) => {
    if (bordeSeleccionado == null && colorSeleccionado != null) {
      const dia = event.target.closest(".dia");

      pintarFondoDia(dia);
    }
  });
}

function eliminarBorde() {
  const horarioVista = document.getElementById("horarioVista");

  horarioVista.addEventListener("contextmenu", (event) => {
    const dia = event.target.closest(".dia");

    if (!dia || dia.classList.contains("espacioDia")) return;

    event.preventDefault();

    quitarEtiquetaDia(dia);
  });
}
function detectarCheckBoxColores() {
  const checkBoxColores = document.getElementById("checkBoxColores");

  checkBoxColores.addEventListener("click", () => {
    if (checkBoxColores) {
      activarColoresSeccion();
    }
  });
}

const COLORES_DIA = {
  Rojo: "--color-dia-rojo",
  Morado: "--color-dia-morado",
  Amarillo: "--color-dia-amarillo",
  Azul: "--color-dia-azul",
  Verde: "--color-dia-verde",
  Blanco: "--color-dia-blanco",
};

function aplicarColorFondoDia(dia, nombreColor) {
  if (!dia || dia.classList.contains("espacioDia")) return;

  const claveNormalizada = String(nombreColor || "").trim().toLowerCase();
  if (!claveNormalizada || claveNormalizada === "blanco") {
    dia.style.backgroundColor = "";
    delete dia.dataset.colorDia;
    return;
  }

  const claveCapitalizada =
    claveNormalizada.charAt(0).toUpperCase() + claveNormalizada.slice(1);
  const variable = COLORES_DIA[claveCapitalizada];
  if (!variable) return;

  dia.dataset.colorDia = claveNormalizada;
  dia.style.backgroundColor = getComputedStyle(document.documentElement)
    .getPropertyValue(variable)
    .trim();
}

function pintarFondoDia(dia) {
  if (!dia || dia.classList.contains("espacioDia")) return;
  aplicarColorFondoDia(dia, colorSeleccionado);
  guardarHorarioActualEnStorage();
}

/* =========================================================
   Impresión vectorial directa con jsPDF (fiel a la vista original e independiente de escala/resolución)
   ========================================================= */
const COLORES_DIA_PDF = {
  rojo: [245, 198, 203],     // #f5c6cb (--color-dia-rojo)
  morado: [217, 201, 240],   // #d9c9f0 (--color-dia-morado)
  amarillo: [249, 226, 169], // #f9e2a9 (--color-dia-amarillo)
  azul: [195, 217, 242],     // #c3d9f2 (--color-dia-azul)
  verde: [191, 229, 207],    // #bfe5cf (--color-dia-verde)
  blanco: [255, 255, 255],   // #ffffff (--color-dia-blanco)
};

function hexARgbPdf(hex) {
  const limpio = String(hex ?? "").trim().replace("#", "");
  if (/^[0-9a-f]{6}$/i.test(limpio)) {
    return [
      parseInt(limpio.slice(0, 2), 16),
      parseInt(limpio.slice(2, 4), 16),
      parseInt(limpio.slice(4, 6), 16),
    ];
  }
  return [42, 115, 54];
}

function dibujarIconoSolPdf(doc, cx, cy) {
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.17);
  doc.circle(cx, cy, 0.58, "S");

  const rIn = 0.86;
  const rOut = 1.22;
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    doc.line(
      cx + Math.cos(ang) * rIn,
      cy + Math.sin(ang) * rIn,
      cx + Math.cos(ang) * rOut,
      cy + Math.sin(ang) * rOut,
    );
  }
}

function dibujarIconoLunaPdf(doc, cx, cy) {
  // Media luna de contorno fino cerrada con intersección exacta de dos círculos (estilo bi-moon)
  doc.setDrawColor(79, 70, 229);
  doc.setLineWidth(0.17);

  const R = 1.05;
  const r = 0.86;
  const D = 0.62;
  const phi = -0.48; // Dirección del recorte (arriba-derecha)

  const icx = cx + D * Math.cos(phi);
  const icy = cy + D * Math.sin(phi);

  const alpha = Math.acos((R * R + D * D - r * r) / (2 * R * D));
  const angBotOuter = phi + alpha;
  const angTopOuter = phi - alpha + 2 * Math.PI;

  const puntos = [];
  const pasosOuter = 20;
  for (let i = 0; i <= pasosOuter; i++) {
    const ang = angBotOuter + ((angTopOuter - angBotOuter) * i) / pasosOuter;
    puntos.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
  }

  const pTop = puntos[puntos.length - 1];
  const pBot = puntos[0];
  let angTopInner = Math.atan2(pTop[1] - icy, pTop[0] - icx);
  let angBotInner = Math.atan2(pBot[1] - icy, pBot[0] - icx);

  // Recorrer el arco cóncavo que queda del lado izquierdo (pasando por phi + PI)
  let delta = angBotInner - angTopInner;
  while (delta > Math.PI) delta -= 2 * Math.PI;
  while (delta < -Math.PI) delta += 2 * Math.PI;
  const midInner = angTopInner + delta / 2;
  const midX = icx + r * Math.cos(midInner);
  const midY = icy + r * Math.sin(midInner);
  if (Math.hypot(midX - cx, midY - cy) > R) {
    delta = delta > 0 ? delta - 2 * Math.PI : delta + 2 * Math.PI;
  }

  const pasosInner = 16;
  for (let i = 1; i < pasosInner; i++) {
    const ang = angTopInner + (delta * i) / pasosInner;
    puntos.push([icx + r * Math.cos(ang), icy + r * Math.sin(ang)]);
  }

  const deltas = [];
  for (let i = 1; i < puntos.length; i++) {
    deltas.push([puntos[i][0] - puntos[i - 1][0], puntos[i][1] - puntos[i - 1][1]]);
  }

  if (typeof doc.setLineJoin === "function") doc.setLineJoin("round");
  if (typeof doc.setLineCap === "function") doc.setLineCap("round");
  doc.lines(deltas, puntos[0][0], puntos[0][1], [1, 1], "S", true);
  if (typeof doc.setLineJoin === "function") doc.setLineJoin("miter");
  if (typeof doc.setLineCap === "function") doc.setLineCap("butt");
}

function formatearPersonaTurnoPdf(entry) {
  if (!entry) return "";
  if (typeof entry === "string") return entry.trim();
  const titular = String(entry.titular || "").trim();
  const sustituta = String(entry.sustituta || "").trim();
  return sustituta ? `${titular} (${sustituta})` : titular;
}

function ajustarTextoUnaLineaPdf(doc, texto, maxAncho, tamBase, tamMin) {
  let tam = tamBase;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(tam);
  while (tam > tamMin && doc.getTextWidth(texto) > maxAncho) {
    tam = Number((tam - 0.3).toFixed(2));
    doc.setFontSize(tam);
  }
  return tam;
}

function dibujarBloqueTurnoPdf(doc, listaTurnos, xCentro, yInicio, altoZona, maxAnchoCentrado) {
  if (!Array.isArray(listaTurnos) || listaTurnos.length === 0) return;

  const personas = listaTurnos
    .slice(0, MAX_POR_TURNO)
    .map(formatearPersonaTurnoPdf)
    .filter(Boolean);

  if (personas.length === 0) return;

  doc.setTextColor(31, 41, 55);

  if (personas.length === 1) {
    const tamBase = altoZona < 12 ? 7.3 : 7.9;
    const texto = personas[0];
    const tamFinal = ajustarTextoUnaLineaPdf(doc, texto, maxAnchoCentrado, tamBase, 5.9);

    if (doc.getTextWidth(texto) <= maxAnchoCentrado) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(tamFinal);
      const yBase = yInicio + altoZona / 2 + tamFinal * 0.12;
      doc.text(texto, xCentro, yBase, { align: "center" });
    } else {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.2);
      const lineas = doc.splitTextToSize(texto, maxAnchoCentrado).slice(0, 2);
      const paso = 2.6;
      const yPrimera = yInicio + altoZona / 2 - ((lineas.length - 1) * paso) / 2 + 0.75;
      lineas.forEach((l, idx) => {
        doc.text(l, xCentro, yPrimera + idx * paso, { align: "center" });
      });
    }
    return;
  }

  // Dos colaboradoras en el mismo turno: Nombre 1 / "y" / Nombre 2 (centradas en toda la celda)
  const tamBase = altoZona < 12 ? 6.6 : 7.4;
  const pasoLinea = altoZona < 12 ? 2.75 : 3.3;
  const yCentro = yInicio + altoZona / 2;

  const t1 = ajustarTextoUnaLineaPdf(doc, personas[0], maxAnchoCentrado, tamBase, 5.5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(t1);
  doc.text(personas[0], xCentro, yCentro - pasoLinea + 0.75, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(Math.max(5.5, tamBase - 0.9));
  doc.setTextColor(75, 85, 99);
  doc.text("y", xCentro, yCentro + 0.75, { align: "center" });

  doc.setTextColor(31, 41, 55);
  const t2 = ajustarTextoUnaLineaPdf(doc, personas[1], maxAnchoCentrado, tamBase, 5.5);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(t2);
  doc.text(personas[1], xCentro, yCentro + pasoLinea + 0.8, { align: "center" });
}

function construirPdfHorario() {
  const jsPDF = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
  if (!jsPDF) {
    throw new Error("jsPDF no está disponible.");
  }

  const mes = Number(mesHorarioActivo || selectMes.value);
  const anio = Number(anioHorarioActivo || selectAnio.value);
  if (!mes || !anio) {
    throw new Error("Selecciona un mes y un año antes de generar el PDF.");
  }

  const titulo =
    document.querySelector(".nombreHorario")?.textContent.trim() ||
    `${mes} ${anio}`;
  const datosDias = serializarHorarioActual();

  const espaciosInicio = (determinarPrimerDia(mes, anio) + 6) % 7;
  const totalDias = determinarCantidadDiasMes(mes, anio);
  const totalCeldas = espaciosInicio + totalDias;
  const espaciosFinales = totalCeldas % 7 === 0 ? 0 : 7 - (totalCeldas % 7);
  const numFilas = Math.ceil((totalCeldas + espaciosFinales) / 7);

  // Hoja A4 horizontal (297 x 210 mm), independiente por completo de escala o pantalla
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const anchoPagina = 297;
  const altoPagina = 210;
  const margenX = 12;
  const margenSuperior = 12;
  const margenInferior = 11;

  const anchoTabla = anchoPagina - margenX * 2;
  const anchoCol = anchoTabla / 7;
  const altoHeaderSemana = 9.2;
  const yTitulo = margenSuperior + 4.5;
  const yHeaderSemana = yTitulo + 6.5;
  const yGridInicio = yHeaderSemana + altoHeaderSemana;
  const altoGridTotal = altoPagina - yGridInicio - margenInferior;
  const altoFila = altoGridTotal / numFilas;
  const radioMarco = 2.6;

  // Fondo blanco puro de la hoja
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, anchoPagina, altoPagina, "F");

  // Título centrado (estilo fiel a #horarioTitulo)
  doc.setFont("helvetica", "normal");
  doc.setFontSize(16.5);
  doc.setTextColor(17, 24, 39);
  doc.text(titulo, anchoPagina / 2, yTitulo, { align: "center" });

  // Fondo general del calendario (#eaeaec con esquinas redondeadas, igual a #horarioVista)
  doc.setFillColor(234, 234, 236);
  doc.roundedRect(
    margenX,
    yHeaderSemana,
    anchoTabla,
    altoHeaderSemana + altoGridTotal,
    radioMarco,
    radioMarco,
    "F",
  );

  // Encabezado azul exacto (#0284c7) con separadores blancos finos (igual a #nombreSemana)
  doc.setFillColor(2, 132, 199);
  doc.roundedRect(margenX, yHeaderSemana, anchoTabla, altoHeaderSemana, radioMarco, radioMarco, "F");
  // Esquinas inferiores rectas en la barra de días de la semana
  doc.rect(margenX, yHeaderSemana + altoHeaderSemana - radioMarco, anchoTabla, radioMarco, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.8);
  doc.setTextColor(255, 255, 255);
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.3);

  DIAS_SEMANA.forEach((diaNombre, idx) => {
    const xCol = margenX + idx * anchoCol;
    if (idx > 0) {
      doc.line(xCol, yHeaderSemana, xCol, yHeaderSemana + altoHeaderSemana);
    }
    doc.text(diaNombre, xCol + anchoCol / 2, yHeaderSemana + 5.9, { align: "center" });
  });

  // Celdas del mes (gap sutil de #eaeaec igual a .dia { margin: 1px })
  const gapCelda = 0.22;
  const totalSlots = numFilas * 7;

  for (let slot = 0; slot < totalSlots; slot++) {
    const fila = Math.floor(slot / 7);
    const col = slot % 7;
    const xCell = margenX + col * anchoCol;
    const yCell = yGridInicio + fila * altoFila;
    const numDia = slot - espaciosInicio + 1;
    const esDiaValido = numDia >= 1 && numDia <= totalDias;

    if (!esDiaValido) {
      // Igual a .espacioDia { background-color: #e7ebf0; border: 1px solid #ffffff; }
      doc.setFillColor(231, 235, 240);
      doc.setDrawColor(255, 255, 255);
      doc.setLineWidth(0.24);
      doc.rect(xCell, yCell, anchoCol, altoFila, "FD");
      continue;
    }

    const x = xCell + gapCelda;
    const y = yCell + gapCelda;
    const w = anchoCol - gapCelda * 2;
    const h = altoFila - gapCelda * 2;

    const infoDia = datosDias[String(numDia)] || {};
    const claveColor = String(infoDia.color || "").toLowerCase();
    const fondoRgb = COLORES_DIA_PDF[claveColor] || COLORES_DIA_PDF.blanco;

    // Fondo exacto de la celda (sin borde gris oscuro; la separación la da #eaeaec)
    doc.setFillColor(fondoRgb[0], fondoRgb[1], fondoRgb[2]);
    doc.rect(x, y, w, h, "F");

    // Borde punteado fino e insignia compacta si el día tiene etiqueta (igual a 1.5px dashed y .badge-etiqueta-dia)
    if (infoDia.etiqueta && infoDia.etiqueta.nombre) {
      const rgbEtiq = hexARgbPdf(infoDia.etiqueta.color);
      const inset = 0.18;
      doc.setDrawColor(rgbEtiq[0], rgbEtiq[1], rgbEtiq[2]);
      doc.setLineWidth(0.24);
      if (typeof doc.setLineDashPattern === "function") {
        doc.setLineDashPattern([0.95, 0.85], 0);
      }
      doc.rect(x + inset, y + inset, w - inset * 2, h - inset * 2, "S");
      if (typeof doc.setLineDashPattern === "function") {
        doc.setLineDashPattern([], 0);
      }

      const textoEtiq = String(infoDia.etiqueta.nombre).trim().toUpperCase();
      doc.setFont("helvetica", "bold");
      doc.setFontSize(4.7);
      const maxAnchoBadge = w - 8.0;
      let textoMostrado = textoEtiq;
      while (textoMostrado.length > 3 && doc.getTextWidth(textoMostrado) + 2.4 > maxAnchoBadge) {
        textoMostrado = textoMostrado.slice(0, -1);
      }
      if (textoMostrado !== textoEtiq) {
        textoMostrado = `${textoMostrado.slice(0, -1)}…`;
      }

      const badgeW = Math.min(maxAnchoBadge, doc.getTextWidth(textoMostrado) + 2.4);
      const badgeH = 3.0;
      const badgeX = x + w - badgeW - 0.9;
      const badgeY = y + 0.85;

      doc.setFillColor(rgbEtiq[0], rgbEtiq[1], rgbEtiq[2]);
      doc.roundedRect(badgeX, badgeY, badgeW, badgeH, 1.35, 1.35, "F");
      doc.setTextColor(255, 255, 255);
      doc.text(textoMostrado, badgeX + badgeW / 2, badgeY + 2.1, { align: "center" });
    }

    // Número de día en esquina superior izquierda (igual a .diaHeader)
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    doc.setTextColor(31, 41, 55);
    doc.text(String(numDia), x + 1.35, y + 3.4);

    // Turnos de mañana y tarde
    const manana = Array.isArray(infoDia.manana) ? infoDia.manana : [];
    const tarde = Array.isArray(infoDia.tarde) ? infoDia.tarde : [];

    if (manana.length > 0 || tarde.length > 0) {
      const yTurnosInicio = y + 4.3;
      const altoTurnosTotal = h - 4.9;
      const altoMitad = altoTurnosTotal / 2;
      const yDivisor = yTurnosInicio + altoMitad;

      // Línea divisora horizontal entre mañana y tarde (igual a .divisorTurnos)
      doc.setDrawColor(142, 142, 143);
      doc.setLineWidth(0.2);
      doc.line(x + 2.1, yDivisor, x + w - 2.1, yDivisor);

      // Ícono sutil a la izquierda; texto EXACTAMENTE centrado en el centro real de la celda
      const xIcono = x + 2.25;
      const xCentroCelda = x + w / 2;
      const maxAnchoCentrado = w - 9.0; // Mantiene espacio limpio sin tocar el ícono izquierdo ni el borde derecho

      if (manana.length > 0) {
        dibujarIconoSolPdf(doc, xIcono, yTurnosInicio + altoMitad / 2);
        dibujarBloqueTurnoPdf(
          doc,
          manana,
          xCentroCelda,
          yTurnosInicio,
          altoMitad,
          maxAnchoCentrado,
        );
      }

      if (tarde.length > 0) {
        dibujarIconoLunaPdf(doc, xIcono, yDivisor + altoMitad / 2);
        dibujarBloqueTurnoPdf(
          doc,
          tarde,
          xCentroCelda,
          yDivisor,
          altoMitad,
          maxAnchoCentrado,
        );
      }
    }
  }

  return doc.output("blob");
}

async function descargarPdf(blob, nombreArchivo) {
  if (typeof window.showSaveFilePicker === "function") {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: nombreArchivo,
        types: [
          {
            description: "Documento PDF",
            accept: { "application/pdf": [".pdf"] },
          },
        ],
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return true;
    } catch (error) {
      if (error && error.name === "AbortError") {
        return false;
      }
    }
  }

  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombreArchivo;
    document.body.appendChild(enlace);

    let dialogoAbierto = false;
    let resuelto = false;

    function finalizar() {
      if (resuelto) return;
      resuelto = true;
      window.removeEventListener("blur", alPerderFoco);
      window.removeEventListener("focus", alRecuperarFoco);
      clearTimeout(temporizadorSinDialogo);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      resolve(true);
    }

    function alPerderFoco() {
      dialogoAbierto = true;
      clearTimeout(temporizadorSinDialogo);
    }

    function alRecuperarFoco() {
      if (dialogoAbierto) {
        setTimeout(finalizar, 150);
      }
    }

    window.addEventListener("blur", alPerderFoco);
    window.addEventListener("focus", alRecuperarFoco);

    const temporizadorSinDialogo = setTimeout(finalizar, 900);

    enlace.click();
    enlace.remove();
  });
}

async function compartirPdf(blob, nombreArchivo, titulo) {
  const archivo = new File([blob], nombreArchivo, { type: "application/pdf" });

  if (navigator.canShare && navigator.canShare({ files: [archivo] })) {
    try {
      await navigator.share({
        files: [archivo],
        title: titulo,
        text: titulo,
      });
      return true;
    } catch (error) {
      if (error && error.name === "AbortError") {
        return false;
      }
      console.warn("No se pudo compartir el PDF, se usará la descarga.", error);
    }
  }

  return descargarPdf(blob, nombreArchivo);
}

function nombreArchivoHorario() {
  const titulo = document.querySelector(".nombreHorario").textContent.trim();
  return `Horario ${titulo}.pdf`.replace(/\s+/g, " ");
}

function mostrarAlertaPdfFallido() {
  Swal.fire({
    toast: true,
    position: "bottom",
    icon: "error",
    title: "No se pudo generar el PDF",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      popup: "alerta-error",
    },
  });
}



/* =========================================================
   Acciones
   ========================================================= */
function agregarColaboradora(caja, nombreColaboradora) {
  const dia = caja.closest(".dia");
  const divisor = dia.querySelector(".divisorTurnos");
  const contenedorNombres = caja.querySelector(".nombresTurno");

  const items = contenedorNombres.querySelectorAll(".itemColaboradora");

  // Validar si ese nombre ya está en ese turno (como titular o como sustituta)
  const nombresEnTurno = [
    ...contenedorNombres.querySelectorAll(
      ".nombreColaboradora, .nombreSustituta",
    ),
  ].map((el) =>
    (el.dataset.nombre || el.textContent).replace(/[()]/g, "").trim(),
  );

  // Si ya está, enviar alerta y no permitir añadir
  if (nombresEnTurno.includes(nombreColaboradora)) {
    mostrarAlertaColaboradoraRepetida();
    return;
  }

  if (items.length >= MAX_POR_TURNO) {
    return;
  }

  divisor.classList.add("divisorVisible");

  if (items.length === 1) {
    contenedorNombres.appendChild(crearSeparadorY());
  }

  contenedorNombres.appendChild(crearNombreColaboradora(nombreColaboradora));

  actualizarContadorTurnos(nombreColaboradora, 1);

  refrescarFiltroActivo();
  guardarHorarioActualEnStorage();
}

function quitarSustituta(elementoSustituta) {
  const item = elementoSustituta.closest(".itemColaboradora");
  const nombreSustituta = (
    elementoSustituta.dataset.nombre || elementoSustituta.textContent
  )
    .replace(/[()]/g, "")
    .trim();
  const titular = item ? item.querySelector(".nombreColaboradora") : null;
  const nombreTitular = titular
    ? titular.dataset.nombre || titular.textContent.trim()
    : "";

  elementoSustituta.remove();

  if (nombreSustituta) {
    actualizarContadorTurnos(nombreSustituta, -1);
  }
  if (nombreTitular) {
    actualizarContadorTurnos(nombreTitular, 1);
  }

  cerrarModalSustitucion();
  refrescarFiltroActivo();
  guardarHorarioActualEnStorage();
}

function quitarColaboradora(elementoNombre) {
  const item = elementoNombre.closest(".itemColaboradora") || elementoNombre;
  const titular = item.querySelector(".nombreColaboradora") || elementoNombre;
  const sustituta = item.querySelector(".nombreSustituta");
  const nombreActivo = sustituta
    ? (sustituta.dataset.nombre || sustituta.textContent)
        .replace(/[()]/g, "")
        .trim()
    : titular.dataset.nombre || titular.textContent.trim();
  const contenedor = item.closest(".nombresTurno");
  const dia = item.closest(".dia");
  const divisor = dia ? dia.querySelector(".divisorTurnos") : null;

  item.remove();
  cerrarModalSustitucion();
  actualizarContadorTurnos(nombreActivo, -1);

  if (contenedor) {
    const itemsRestantes = contenedor.querySelectorAll(".itemColaboradora");
    if (itemsRestantes.length <= 1) {
      contenedor.querySelectorAll(".separadorY").forEach((sep) => sep.remove());
    }
  }

  if (dia && divisor) {
    const totalEnDia = dia.querySelectorAll(".nombreColaboradora").length;
    if (totalEnDia === 0) {
      divisor.classList.remove("divisorVisible");
    }
  }

  refrescarFiltroActivo();
  guardarHorarioActualEnStorage();
}

function quitarEtiquetaDia(dia, omitirGuardado = false) {
  if (!dia) return;
  const teniaEtiqueta = Boolean(dia.dataset.etiquetaDia);
  dia.classList.remove("con-etiqueta-dia");
  dia.style.border = "";
  delete dia.dataset.etiquetaDia;
  delete dia.dataset.etiquetaColor;
  dia.querySelectorAll(".badge-etiqueta-dia").forEach((el) => el.remove());

  if (teniaEtiqueta && !omitirGuardado) {
    guardarHorarioActualEnStorage();
  }
}

function aplicarEtiquetaDia(dia, nombre, color) {
  if (!dia || dia.classList.contains("espacioDia")) return;
  const nombreLimpio = String(nombre || "").trim();
  if (!nombreLimpio) return;

  const colorFinal = color || "#2a7336";
  quitarEtiquetaDia(dia, true);

  dia.classList.add("con-etiqueta-dia");
  dia.dataset.etiquetaDia = nombreLimpio;
  dia.dataset.etiquetaColor = colorFinal;
  dia.style.border = `1.5px dashed ${colorFinal}`;

  const badge = document.createElement("span");
  badge.className = "badge-etiqueta-dia";
  badge.textContent = nombreLimpio.toUpperCase();
  badge.style.backgroundColor = colorFinal;
  dia.appendChild(badge);
}

function pintarBordeDia(dia) {
  if (!dia || dia.classList.contains("espacioDia") || !bordeSeleccionado) return;

  aplicarEtiquetaDia(dia, bordeSeleccionado.nombre, bordeSeleccionado.color || "#2a7336");
  guardarHorarioActualEnStorage();
}

function reiniciarColoresYBordes() {
  colorSeleccionado = null;
  bordeSeleccionado = null;

  // Quitar indicadores de selección de colores
  document.querySelectorAll(".cajaColor").forEach((caja) => {
    caja.classList.remove("color-seleccionado");
  });

  // Quitar indicadores de selección de bordes
  limpiarIndicadorActivoBordes();
}
/* =========================================================
   Render
   ========================================================= */
function actualizarHorario(mes, anio) {
  const horarioVista = document.getElementById("horarioVista");
  horarioVista.classList.remove("horarioVacio");

  const espacios = (determinarPrimerDia(mes, anio) + 6) % 7;
  const totalDias = determinarCantidadDiasMes(mes, anio);

  const cajaDias = document.createElement("div");
  cajaDias.id = "cajaDias";

  // Crear espacios vacíos iniciales
  for (let i = 0; i < espacios; i++) {
    cajaDias.appendChild(crearEspacioDia());
  }

  // Crear los días del mes
  for (let j = 1; j <= totalDias; j++) {
    cajaDias.appendChild(crearDia(j));
  }

  // Crear espacios vacíos finales para rellenar
  const totalCeldas = espacios + totalDias;
  const espaciosFinales = totalCeldas % 7 === 0 ? 0 : 7 - (totalCeldas % 7);

  for (let k = 0; k < espaciosFinales; k++) {
    cajaDias.appendChild(crearEspacioDia());
  }

  horarioVista.replaceChildren(crearEncabezadoHorario(), cajaDias);

  reiniciarContadoresTurnos();
  limpiarFiltros();
}

function reiniciarContadoresTurnos() {
  document
    .querySelectorAll("#listaColaboradoras .cajaTurnos span")
    .forEach((spanTurnos) => {
      spanTurnos.textContent = "0 Turnos";
    });
}

function crearEncabezadoHorario() {
  const encabezado = document.createElement("div");

  encabezado.id = "nombreSemana";
  encabezado.className = "inter-bold";

  DIAS_SEMANA.forEach((nombre, indice) => {
    const dia = document.createElement("div");
    dia.className = "nombreDia";

    if (indice === 0) dia.classList.add("lunes");
    if (indice === DIAS_SEMANA.length - 1) dia.classList.add("domingo");

    dia.textContent = nombre;
    encabezado.appendChild(dia);
  });

  return encabezado;
}

function crearEspacioDia() {
  const divEspacio = document.createElement("div");

  divEspacio.classList.add("dia", "espacioDia");

  divEspacio.innerHTML = `
      <div class="diaHeader"></div>
    `;

  return divEspacio;
}

function crearDia(numero) {
  const divDia = document.createElement("div");

  divDia.classList.add("dia");

  divDia.innerHTML = `
      <div class="diaHeader">${numero}</div>

      <div class="turnoManana dropCaja">
        <div class="turno-contenedor">
          <i class="bi bi-sun"></i>
          <div class="nombresTurno"></div>
        </div>
      </div>

      <hr class="divisorTurnos">

      <div class="turnoTarde dropCaja">
        <div class="turno-contenedor">
          <i class="bi bi-moon"></i>
          <div class="nombresTurno"></div>
        </div>
      </div>
    `;

  return divDia;
}

function obtenerColorColaboradora(nombre) {
  const clave = String(nombre ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  let hash = 0;
  for (const caracter of clave) {
    hash = (hash * 31 + caracter.charCodeAt(0)) % 100000;
  }

  return COLORES_COLABORADORAS[hash % COLORES_COLABORADORAS.length];
}

function crearColaboradora(colaboradora) {
  const contenedor = document.createElement("div");

  contenedor.className = "colaboradorasFondo";

  const inicial = String(colaboradora.nombre ?? "")
    .trim()
    .charAt(0)
    .toUpperCase();
  const color = obtenerColorColaboradora(colaboradora.nombre);

  contenedor.innerHTML = `
    <div class="cajaColaboradora">
      <div draggable="true" class="cajaContenido">
        <div class="cajaNombre">
          <div
            class="avatar-colaboradora-horario"
            style="--avatar-bg: ${color.fondo}; --avatar-color: ${color.texto}; --avatar-bg-dark: ${color.fondoOscuro}; --avatar-color-dark: ${color.textoOscuro};"
          ></div>
          <span></span>
        </div>

        <div class="cajaTurnos">
          <span>0 Turnos</span>
        </div>
      </div>

      <div class="cajaFiltro">
        <i class="bi bi-funnel"></i>
      </div>
    </div>
  `;

  const cajaContenido = contenedor.querySelector(".cajaContenido");

  cajaContenido.dataset.nombre = colaboradora.nombre;

  contenedor.querySelector(".avatar-colaboradora-horario").textContent = inicial;
  contenedor.querySelector(".cajaNombre span").textContent =
    colaboradora.nombre;

  return contenedor;
}

function crearSeparadorY() {
  const elementoY = document.createElement("span");
  elementoY.classList.add("separadorY");
  elementoY.textContent = " y ";

  return elementoY;
}

function crearCajaActivo() {
  const cajaActivo = document.createElement("span");

  cajaActivo.textContent = "activo";
  cajaActivo.classList.add("activo");

  return cajaActivo;
}

function crearNombreColaboradora(nombre) {
  const item = document.createElement("div");
  item.classList.add("itemColaboradora");

  const elemento = document.createElement("span");
  elemento.classList.add("nombreColaboradora");
  elemento.dataset.nombre = nombre;
  elemento.textContent = nombre;
  elemento.title = "Clic derecho para eliminar | Doble clic para sustituir";

  item.appendChild(elemento);
  return item;
}

function actualizarContadorTurnos(nombre, cambio) {
  const cajas = document.querySelectorAll(
    `#listaColaboradoras .cajaContenido[data-nombre="${nombre}"]`,
  );

  cajas.forEach((caja) => {
    const spanTurnos = caja.querySelector(".cajaTurnos span");
    if (!spanTurnos) return;

    const actual = parseInt(spanTurnos.textContent, 10) || 0;
    const nuevoTotal = Math.max(0, actual + cambio);

    spanTurnos.textContent = `${nuevoTotal} ${nuevoTotal === 1 ? "Turno" : "Turnos"}`;
  });
}

function aplicarFiltro(nombre) {
  const horarioVista = document.getElementById("horarioVista");

  horarioVista.classList.add("filtroActivo");

  document.querySelectorAll(".dia.prueba").forEach((dia) => {
    dia.classList.remove("prueba");
  });

  document
    .querySelectorAll(".nombreColaboradora, .nombreSustituta")
    .forEach((elemento) => {
      const nombreElemento = (
        elemento.dataset.nombre || elemento.textContent
      )
        .replace(/[()]/g, "")
        .trim();

      if (nombreElemento !== nombre) return;

      elemento.closest(".dia")?.classList.add("prueba");
    });
}

function limpiarFiltros() {
  //quitar filtroActivo
  const horarioVista = document.getElementById("horarioVista");

  horarioVista.classList.remove("filtroActivo");

  // Apagar todos los iconos
  document.querySelectorAll(".cajaFiltro.filtro-activo").forEach((filtro) => {
    filtro.classList.remove("filtro-activo");
  });

  // Quitar resaltado de todos los días
  document.querySelectorAll(".dia.prueba").forEach((dia) => {
    dia.classList.remove("prueba");
  });
}

function limpiarIndicadorActivoBordes() {
  document.querySelectorAll(".activo").forEach((caja) => {
    caja.remove();
    bordeSeleccionado = null;
  });
}

function refrescarFiltroActivo() {
  const filtroActivo = document.querySelector(".cajaFiltro.filtro-activo");

  if (!filtroActivo) return;

  const caja = filtroActivo.closest(".cajaColaboradora");
  const nombre = caja.querySelector(".cajaContenido").dataset.nombre;

  aplicarFiltro(nombre);
}

function mostrarAlertaColaboradoraRepetida() {
  Swal.fire({
    toast: true,
    position: "bottom",
    icon: "error",
    title: "Esa colaboradora ya está en ese turno",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,

    customClass: {
      popup: "alerta-error",
    },
  });
}

function colocarTituloHorario(indexMes, anioSeleccionado) {
  const mes = document.getElementById("mes")[indexMes].textContent;

  document.querySelector(".nombreHorario").textContent =
    `${mes} ${anioSeleccionado}`;
}

function activarColoresSeccion() {
  const coloresSeccion = document.getElementById("coloresSeccion");

  const estabaDeshabilidato =
    coloresSeccion.classList.contains("divDeshabilitado");

  if (estabaDeshabilidato) {
    coloresSeccion.classList.remove("divDeshabilitado");
    reiniciarColoresYBordes();
    limpiarIndicadorActivoBordes();
  } else {
    coloresSeccion.classList.add("divDeshabilitado");
    reiniciarColoresYBordes();
  }
}

/* =========================================================
   Cálculos puros
   ========================================================= */
function determinarPrimerDia(mes, anio) {
  const fecha = new Date(anio, mes - 1, 1);

  return fecha.getDay();
}

function determinarCantidadDiasMes(mes, anio) {
  return new Date(anio, mes, 0).getDate();
}

/* =========================================================
   Datos / API
   ========================================================= */
async function cargarListaColaboradoras() {
  const listaColaboradoras = document.getElementById("listaColaboradoras");

  try {
    const response = await fetch(BASE_URL + "colaboradoras");

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const datos = await response.json();

    if (!datos.success) {
      listaColaboradoras.replaceChildren();
      listaColaboradorasCache = [];
      return;
    }

    listaColaboradorasCache = datos.data;

    const fragmento = document.createDocumentFragment();

    datos.data.forEach((colaboradora) => {
      fragmento.appendChild(crearColaboradora(colaboradora));
    });

    listaColaboradoras.replaceChildren(fragmento);
  } catch (error) {
    console.error("Error al cargar las colaboradoras:", error);
  }
}

function hexARgbaSuaveHorario(hex, alpha = 0.12) {
  const limpio = String(hex ?? "#2a7336").replace("#", "");
  if (limpio.length !== 6) return `rgba(42, 115, 54, ${alpha})`;
  const r = parseInt(limpio.slice(0, 2), 16);
  const g = parseInt(limpio.slice(2, 4), 16);
  const b = parseInt(limpio.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

async function cargarListaEtiquetas() {
  const listaBordes = document.getElementById("listaBordes");
  if (!listaBordes) return;

  try {
    const response = await fetch(BASE_URL + "etiquetas-horario", {
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
    const resultado = await response.json();
    if (!resultado.success || !Array.isArray(resultado.data)) {
      throw new Error("Respuesta inválida de etiquetas");
    }

    listaEtiquetasCache = resultado.data;
    listaBordes.replaceChildren();

    if (listaEtiquetasCache.length === 0) {
      const p = document.createElement("p");
      p.className = "mensaje-sin-etiquetas-horario";
      p.textContent = "Sin etiquetas. Añádelas en Configuraciones.";
      listaBordes.appendChild(p);
      return;
    }

    const fragmento = document.createDocumentFragment();
    listaEtiquetasCache.forEach((etiqueta) => {
      const div = document.createElement("div");
      div.className = "cajaBorde";
      div.dataset.nombre = etiqueta.nombre;
      div.dataset.color = etiqueta.color || "#2a7336";
      div.style.setProperty("--etiqueta-color", etiqueta.color || "#2a7336");
      div.style.setProperty(
        "--etiqueta-bg",
        hexARgbaSuaveHorario(etiqueta.color || "#2a7336", 0.12),
      );

      const span = document.createElement("span");
      span.className = "textoBorde";
      span.textContent = etiqueta.nombre;

      div.appendChild(span);
      fragmento.appendChild(div);
    });

    listaBordes.appendChild(fragmento);
  } catch (error) {
    console.error("Error al cargar las etiquetas del horario:", error);
  }
}

/* =========================================================
   Arranque
   ========================================================= */
init();
