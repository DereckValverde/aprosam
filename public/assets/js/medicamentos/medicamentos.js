/* =========================================================
   Configuración
   ========================================================= */
const STORAGE_FICHAS_KEY = "aprosam_fichas_medicas_lista_v1";

const COLORES_USUARIOS = [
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
  { fondo: "#f3e8ff", texto: "#6b21a8", fondoOscuro: "rgba(168, 85, 247, 0.24)", textoOscuro: "#d8b4fe" },
  { fondo: "#ffe4e6", texto: "#be123c", fondoOscuro: "rgba(225, 29, 72, 0.22)", textoOscuro: "#fda4af" },
  { fondo: "#ecfccb", texto: "#3f6212", fondoOscuro: "rgba(101, 163, 13, 0.24)", textoOscuro: "#bef264" },
  { fondo: "#e0f2fe", texto: "#0369a1", fondoOscuro: "rgba(2, 132, 199, 0.24)", textoOscuro: "#7dd3fc" },
  { fondo: "#fef2f2", texto: "#991b1b", fondoOscuro: "rgba(185, 28, 28, 0.24)", textoOscuro: "#fca5a5" },
  { fondo: "#f5f3ff", texto: "#4c1d95", fondoOscuro: "rgba(109, 40, 217, 0.24)", textoOscuro: "#c4b5fd" },
  { fondo: "#ecfdf5", texto: "#065f46", fondoOscuro: "rgba(5, 150, 105, 0.24)", textoOscuro: "#6ee7b7" },
  { fondo: "#fff7ed", texto: "#9a3412", fondoOscuro: "rgba(234, 88, 12, 0.22)", textoOscuro: "#fdba74" },
  { fondo: "#f0f9ff", texto: "#075985", fondoOscuro: "rgba(3, 105, 161, 0.24)", textoOscuro: "#38bdf8" },
  { fondo: "#fdf4ff", texto: "#701a75", fondoOscuro: "rgba(192, 38, 211, 0.22)", textoOscuro: "#e879f9" },
];

/* =========================================================
   Estado
   ========================================================= */
var usuarioSeleccionado = null;
var usuarioSeleccionadoDatos = null;
var medicamentosUsuario = [];
var fichasEnLista = [];
var indiceSugerenciaActiva = -1;
var guardandoFicha = false;

/* =========================================================
   Referencias al DOM
   ========================================================= */
const dropdown = document.getElementById("dropdown");
const listaUsuarios = document.querySelector(".lista-usuarios");
const nombreUsuario = document.querySelector(".nombre-usuario");
const avatarUsuarioHeader = document.getElementById("avatarUsuarioHeader");
const pillEditandoFicha = document.getElementById("pillEditandoFicha");
const inputBuscarUsuario = document.getElementById("buscarUsuario");

const btnVerListaFichas = document.getElementById("btnVerListaFichas");
const contadorListaFichas = document.getElementById("contadorListaFichas");
const btnGuardarFichaMedica = document.getElementById("btnGuardarFichaMedica");
const textoBtnGuardarPdf = document.getElementById("textoBtnGuardarPdf");

const inputNombreMedicamento = document.getElementById("nombreMedicamento");
const inputCantidad = document.getElementById("cantidadMedicamento");
const inputFechaIngreso = document.getElementById("fechaIngresoMedicamento");
const inputFechaVencimiento = document.getElementById(
  "fechaVencimientoMedicamento",
);
const inputLote = document.getElementById("loteMedicamento");
const sugerenciasMedicamento = document.getElementById(
  "sugerenciasMedicamento",
);

const btnAgregarALista = document.getElementById("btnAgregarALista");
const listaMedicamentosMes = document.getElementById("listaMedicamentosMes");
const estadoTablaMedicamentos = document.getElementById(
  "estadoTablaMedicamentos",
);
const textoEstadoMedicamentos = document.getElementById(
  "textoEstadoMedicamentos",
);
const cajaTablaMedicamentos = document.getElementById("cajaTablaMedicamentos");
const fichaMedicaFooter = document.getElementById("fichaMedicaFooter");
const resumenFichaActual = document.getElementById("resumenFichaActual");
const btnAnadirFichaALista = document.getElementById("btnAnadirFichaALista");
const textoBtnAnadirFicha = document.getElementById("textoBtnAnadirFicha");

// Modal de fichas en lista
const modalListaFichas = document.getElementById("modalListaFichas");
const cuerpoListaFichas = document.getElementById("cuerpoListaFichas");
const btnCerrarModalFichas = document.getElementById("btnCerrarModalFichas");
const btnCerrarModalFichasSec = document.getElementById(
  "btnCerrarModalFichasSec",
);
const btnVaciarListaFichas = document.getElementById("btnVaciarListaFichas");
const btnGuardarPdfDesdeModal = document.getElementById(
  "btnGuardarPdfDesdeModal",
);

const CAMPOS_AGREGAR_MEDICAMENTO = [
  { input: inputNombreMedicamento, mensaje: "Nombre obligatorio" },
  { input: inputCantidad, mensaje: "Cantidad obligatoria" },
  { input: inputFechaIngreso, mensaje: "Fecha de ingreso obligatoria" },
  { input: inputFechaVencimiento, mensaje: "Fecha de vencimiento obligatoria" },
  { input: inputLote, mensaje: "Lote obligatorio" },
];

/* =========================================================
   Punto de entrada
   ========================================================= */
function init() {
  cargarFichasDesdeStorage();
  registrarEventos();
  inicializarCamposFecha();
  cargarDropdownColaboradoras();
  cargarListaUsuarios();
  actualizarVisibilidadTabla();
  actualizarControlesListaFichas();
}

/* =========================================================
   Registro de eventos
   ========================================================= */
function registrarEventos() {
  btnAgregarALista.addEventListener("click", manejarAgregarALista);
  btnAnadirFichaALista.addEventListener("click", manejarAnadirFichaALista);

  if (btnGuardarFichaMedica) {
    btnGuardarFichaMedica.addEventListener("click", manejarGuardarFichaMedica);
  }

  if (btnVerListaFichas) {
    btnVerListaFichas.addEventListener("click", abrirModalListaFichas);
  }

  if (btnCerrarModalFichas) {
    btnCerrarModalFichas.addEventListener("click", cerrarModalListaFichas);
  }

  if (btnCerrarModalFichasSec) {
    btnCerrarModalFichasSec.addEventListener("click", cerrarModalListaFichas);
  }

  if (modalListaFichas) {
    modalListaFichas.addEventListener("click", (event) => {
      if (event.target === modalListaFichas) {
        cerrarModalListaFichas();
      }
    });
  }

  if (cuerpoListaFichas) {
    cuerpoListaFichas.addEventListener("click", manejarClicListaFichasModal);
  }

  if (btnVaciarListaFichas) {
    btnVaciarListaFichas.addEventListener("click", manejarVaciarListaFichas);
  }

  if (btnGuardarPdfDesdeModal) {
    btnGuardarPdfDesdeModal.addEventListener("click", () => {
      cerrarModalListaFichas();
      manejarGuardarFichaMedica();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      modalListaFichas &&
      modalListaFichas.classList.contains("abierto")
    ) {
      cerrarModalListaFichas();
    }
  });

  if (inputBuscarUsuario) {
    inputBuscarUsuario.addEventListener("input", filtrarListaUsuarios);
  }

  inputNombreMedicamento.addEventListener(
    "input",
    manejarAutocompletadoMedicamento,
  );
  inputNombreMedicamento.addEventListener(
    "focus",
    manejarAutocompletadoMedicamento,
  );
  inputNombreMedicamento.addEventListener(
    "keydown",
    manejarTecladoAutocompletado,
  );

  inputCantidad.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      inputFechaIngreso.focus();
    }
  });

  inputLote.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      manejarAgregarALista();
    }
  });

  CAMPOS_AGREGAR_MEDICAMENTO.forEach(({ input }) => {
    input.addEventListener("input", () => {
      if (input.value.trim()) {
        limpiarErrorCampoMedicamento(input);
      }
    });

    input.addEventListener("change", () => {
      if (input.value.trim()) {
        limpiarErrorCampoMedicamento(input);
      }
    });
  });

  dropdown.addEventListener("change", actualizarVisibilidadTabla);

  listaMedicamentosMes.addEventListener("input", (event) => {
    if (event.target.closest(".fila-medicamento-lista")) {
      actualizarEstadoFooterFicha();
    }
  });

  listaMedicamentosMes.addEventListener("change", (event) => {
    if (event.target.closest(".fila-medicamento-lista")) {
      actualizarEstadoFooterFicha();
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".contenedor-autocompletado")) {
      ocultarSugerenciasMedicamento();
    }
  });

  detectarUsuarioSeleccionado();
}

/* =========================================================
   Persistencia de lista de fichas (localStorage)
   ========================================================= */
function cargarFichasDesdeStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_FICHAS_KEY);
    if (!raw) {
      fichasEnLista = [];
      return;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      fichasEnLista = [];
      return;
    }

    fichasEnLista = parsed.filter(
      (f) =>
        f &&
        f.idUsuario &&
        f.usuario &&
        f.responsable &&
        Array.isArray(f.medicamentos) &&
        f.medicamentos.length > 0,
    );
  } catch (error) {
    console.warn("No se pudo leer la lista de fichas guardadas:", error);
    fichasEnLista = [];
  }
}

function guardarFichasEnStorage() {
  try {
    localStorage.setItem(STORAGE_FICHAS_KEY, JSON.stringify(fichasEnLista));
  } catch (error) {
    console.warn("No se pudo guardar la lista de fichas en localStorage:", error);
  }
}

function buscarFichaEnLista(idUsuario) {
  return fichasEnLista.find((f) => String(f.idUsuario) === String(idUsuario));
}

/* =========================================================
   Handlers
   ========================================================= */
function normalizarBusqueda(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function filtrarListaUsuarios() {
  if (!inputBuscarUsuario || !listaUsuarios) return;

  const termino = normalizarBusqueda(inputBuscarUsuario.value);
  const tarjetas = listaUsuarios.querySelectorAll(".caja-usuario");
  let visibles = 0;

  tarjetas.forEach((tarjeta) => {
    const textoUsuario = normalizarBusqueda(tarjeta.textContent);
    const coincide = !termino || textoUsuario.includes(termino);
    tarjeta.classList.toggle("oculto", !coincide);
    if (coincide) visibles++;
  });

  let mensajeVacio = listaUsuarios.querySelector(".sin-usuarios-encontrados");
  if (visibles === 0 && tarjetas.length > 0) {
    if (!mensajeVacio) {
      mensajeVacio = document.createElement("p");
      mensajeVacio.className = "sin-usuarios-encontrados";
      mensajeVacio.textContent = "No se encontraron usuarios con ese nombre.";
      listaUsuarios.appendChild(mensajeVacio);
    }
  } else if (mensajeVacio) {
    mensajeVacio.remove();
  }
}

function obtenerMedicamentosActualesSinValidar() {
  const filas = Array.from(
    listaMedicamentosMes.querySelectorAll(".fila-medicamento-lista"),
  );

  return filas.map((fila) => ({
    nombre: fila.querySelector(".input-fila-nombre").value.trim(),
    cantidad: fila.querySelector(".input-fila-cantidad").value.trim(),
    fechaIngreso: fila.querySelector(".input-fila-ingreso").value.trim(),
    fechaVencimiento: fila
      .querySelector(".input-fila-vencimiento")
      .value.trim(),
    lote: fila.querySelector(".input-fila-lote").value.trim(),
  }));
}

function hayFilasEnTabla() {
  return (
    listaMedicamentosMes.querySelectorAll(".fila-medicamento-lista").length > 0
  );
}

function hayCambiosSinGuardarEnFicha() {
  if (!usuarioSeleccionado) return false;

  const actuales = obtenerMedicamentosActualesSinValidar();
  const fichaGuardada = buscarFichaEnLista(usuarioSeleccionado);

  if (!fichaGuardada) {
    return actuales.length > 0;
  }

  const responsableActual = dropdown.value.trim();
  if (responsableActual && responsableActual !== fichaGuardada.responsable) {
    return true;
  }

  return JSON.stringify(actuales) !== JSON.stringify(fichaGuardada.medicamentos);
}

async function confirmarCambioUsuario() {
  const estaEnLista = Boolean(
    usuarioSeleccionado && buscarFichaEnLista(usuarioSeleccionado),
  );
  const textoAlerta = estaEnLista
    ? "Tienes cambios sin actualizar en esta ficha. Si cambias de usuario se perderán los cambios no guardados en la lista."
    : "Tienes medicamentos sin añadir a la lista. Si cambias de usuario se limpiará la tabla.";

  if (typeof Swal === "undefined") {
    return window.confirm(`${textoAlerta} ¿Continuar?`);
  }

  const resultado = await Swal.fire({
    title: "¿Cambiar de usuario?",
    text: textoAlerta,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3769ce",
    cancelButtonColor: "#64748b",
    confirmButtonText: "Sí, cambiar",
    cancelButtonText: "Cancelar",
    reverseButtons: true,
  });

  return resultado.isConfirmed;
}

function detectarUsuarioSeleccionado() {
  listaUsuarios.addEventListener("click", async (event) => {
    const cajaUsuario = event.target.closest(".caja-usuario");
    if (!cajaUsuario) return;

    await seleccionarUsuarioTarjeta(cajaUsuario);
  });
}

async function seleccionarUsuarioTarjeta(cajaUsuario, omitirConfirmacion = false) {
  const nuevoUsuarioId = cajaUsuario.dataset.usuarioId;
  if (usuarioSeleccionado && nuevoUsuarioId === usuarioSeleccionado) {
    return;
  }

  if (!omitirConfirmacion && usuarioSeleccionado && hayCambiosSinGuardarEnFicha()) {
    const confirmado = await confirmarCambioUsuario();
    if (!confirmado) return;
  }

  const seleccionada = listaUsuarios.querySelector(
    ".caja-usuario.seleccionada",
  );
  if (seleccionada) {
    seleccionada.classList.remove("seleccionada");
  }

  cajaUsuario.classList.add("seleccionada");
  usuarioSeleccionado = nuevoUsuarioId;

  const nombre = cajaUsuario.querySelector(".nombre").textContent;
  const apellidos =
    cajaUsuario.querySelector(".apellidos")?.textContent || "";
  usuarioSeleccionadoDatos = { nombre, apellidos };
  nombreUsuario.textContent = `${nombre} ${apellidos}`.trim();
  actualizarAvatarHeader(nombre, apellidos);

  reiniciarFichaMedicamentos();
  await cargarMedicamentosUsuario();

  // Si el usuario ya tiene ficha en la lista, cargarla para ver/editar
  const fichaGuardada = buscarFichaEnLista(nuevoUsuarioId);
  if (fichaGuardada) {
    cargarFichaEnEditor(fichaGuardada);
  }

  actualizarVisibilidadTabla();
  actualizarEstadoFooterFicha();
}

function cargarFichaEnEditor(ficha) {
  if (ficha.responsable) {
    const existeOpcion = Array.from(dropdown.options).some(
      (opt) => opt.value === ficha.responsable,
    );
    if (existeOpcion) {
      dropdown.value = ficha.responsable;
    }
  }

  ficha.medicamentos.forEach((med) => {
    agregarFilaMedicamentoATabla({
      nombre: med.nombre || "",
      cantidad: med.cantidad || "",
      fechaIngreso: med.fechaIngreso || "",
      fechaVencimiento: med.fechaVencimiento || "",
      lote: med.lote || "",
    });
  });
}

function manejarTecladoAutocompletado(event) {
  const estaActiva = sugerenciasMedicamento.classList.contains("activa");
  const opciones = Array.from(
    sugerenciasMedicamento.querySelectorAll(".sugerencia-medicamento"),
  );

  if (event.key === "Escape") {
    if (estaActiva) {
      event.preventDefault();
      ocultarSugerenciasMedicamento();
    }
    return;
  }

  if (event.key === "ArrowDown" && estaActiva && opciones.length > 0) {
    event.preventDefault();
    indiceSugerenciaActiva = (indiceSugerenciaActiva + 1) % opciones.length;
    actualizarSugerenciaActiva(opciones);
    return;
  }

  if (event.key === "ArrowUp" && estaActiva && opciones.length > 0) {
    event.preventDefault();
    indiceSugerenciaActiva =
      indiceSugerenciaActiva <= 0
        ? opciones.length - 1
        : indiceSugerenciaActiva - 1;
    actualizarSugerenciaActiva(opciones);
    return;
  }

  if (event.key === "Enter") {
    if (estaActiva && opciones.length > 0 && indiceSugerenciaActiva >= 0) {
      event.preventDefault();
      const elegida = opciones[indiceSugerenciaActiva];
      inputNombreMedicamento.value = elegida.textContent;
      limpiarErrorCampoMedicamento(inputNombreMedicamento);
      ocultarSugerenciasMedicamento();
      inputCantidad.focus();
    } else if (inputNombreMedicamento.value.trim()) {
      event.preventDefault();
      ocultarSugerenciasMedicamento();
      inputCantidad.focus();
    }
  }
}

function actualizarSugerenciaActiva(opciones) {
  opciones.forEach((opcion, indice) => {
    const activa = indice === indiceSugerenciaActiva;
    opcion.classList.toggle("activa", activa);
    if (activa) {
      opcion.scrollIntoView({ block: "nearest" });
    }
  });
}

function agregarFilaMedicamentoATabla({
  nombre,
  cantidad,
  fechaIngreso,
  fechaVencimiento,
  lote,
}) {
  const fila = document.createElement("tr");
  fila.className = "fila-medicamento-lista";
  fila.innerHTML = `
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento input-fila-nombre" value="${escapeAttr(nombre)}" aria-label="Nombre del medicamento">
    </td>
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento input-fila-cantidad" value="${escapeAttr(cantidad)}" maxlength="40" aria-label="Cantidad">
    </td>
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento input-fecha-medicamento input-fila-ingreso" value="${escapeAttr(fechaIngreso)}" placeholder="dd/mm/aaaa" aria-label="Fecha de ingreso">
    </td>
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento input-fecha-medicamento input-fila-vencimiento" value="${escapeAttr(fechaVencimiento)}" placeholder="dd/mm/aaaa" aria-label="Fecha de vencimiento">
    </td>
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento input-fila-lote" value="${escapeAttr(lote)}" aria-label="Lote">
    </td>
    <td class="celda-acciones-medicamento">
      <button type="button" class="btn-accion-medicamento btn-eliminar-medicamento" aria-label="Quitar medicamento" title="Quitar medicamento">
        <i class="bi bi-trash" aria-hidden="true"></i>
      </button>
    </td>
  `;

  fila
    .querySelector(".btn-eliminar-medicamento")
    .addEventListener("click", () => {
      fila.remove();
      actualizarEstadoFooterFicha();
    });

  inicializarFlatpickrEnFila(fila);

  const filaAgregar = listaMedicamentosMes.querySelector(
    ".fila-agregar-medicamento",
  );
  listaMedicamentosMes.insertBefore(fila, filaAgregar);
}

function manejarAgregarALista() {
  const nombre = inputNombreMedicamento.value.trim();
  const cantidad = inputCantidad.value.trim();
  const fechaIngreso = inputFechaIngreso.value.trim();
  const fechaVencimiento = inputFechaVencimiento.value.trim();
  const lote = inputLote.value.trim();

  if (!usuarioSeleccionado) {
    mostrarMensaje(
      "Seleccione un usuario antes de agregar un medicamento.",
    );
    return;
  }

  if (!validarCamposAgregarMedicamento()) {
    return;
  }

  agregarFilaMedicamentoATabla({
    nombre,
    cantidad,
    fechaIngreso,
    fechaVencimiento,
    lote,
  });

  limpiarCamposMedicamento();
  actualizarEstadoFooterFicha();
}

function extraerYValidarMedicamentosTabla() {
  const filas = Array.from(
    listaMedicamentosMes.querySelectorAll(".fila-medicamento-lista"),
  );

  if (filas.length === 0) {
    mostrarMensaje(
      "Agrega al menos un medicamento antes de añadir la ficha a la lista.",
    );
    return null;
  }

  const medicamentos = [];

  for (let i = 0; i < filas.length; i++) {
    const fila = filas[i];
    const nombre = fila.querySelector(".input-fila-nombre").value.trim();
    const cantidad = fila.querySelector(".input-fila-cantidad").value.trim();
    const fechaIngresoTexto = fila
      .querySelector(".input-fila-ingreso")
      .value.trim();
    const fechaVencimientoTexto = fila
      .querySelector(".input-fila-vencimiento")
      .value.trim();
    const lote = fila.querySelector(".input-fila-lote").value.trim();

    if (
      !nombre ||
      !cantidad ||
      !fechaIngresoTexto ||
      !fechaVencimientoTexto ||
      !lote
    ) {
      mostrarMensaje(
        `Completa todos los campos de la fila ${i + 1} antes de añadir la ficha.`,
      );
      return null;
    }

    const fechaIngresoDate = parsearFechaDMY(fechaIngresoTexto);
    const fechaVencimientoDate = parsearFechaDMY(fechaVencimientoTexto);

    if (!fechaIngresoDate || !fechaVencimientoDate) {
      mostrarMensaje(
        `Las fechas de la fila ${i + 1} deben tener el formato dd/mm/aaaa válido.`,
      );
      return null;
    }

    if (fechaVencimientoDate < fechaIngresoDate) {
      mostrarMensaje(
        `En la fila ${i + 1} ("${nombre}"), el medicamento vence antes de su fecha de ingreso.`,
      );
      return null;
    }

    medicamentos.push({
      nombre,
      cantidad,
      fechaIngreso: fechaIngresoTexto,
      fechaVencimiento: fechaVencimientoTexto,
      lote,
    });
  }

  return medicamentos;
}

function manejarAnadirFichaALista() {
  const encargada = dropdown.value.trim();
  const nombreCompletoUsuario = (nombreUsuario?.textContent || "").trim();

  if (!usuarioSeleccionado || !encargada) {
    mostrarMensaje(
      "Seleccione un usuario y una encargada antes de añadir la ficha a la lista.",
    );
    return;
  }

  const medicamentos = extraerYValidarMedicamentosTabla();
  if (!medicamentos) return;

  const nuevaFicha = {
    idUsuario: String(usuarioSeleccionado),
    nombre: usuarioSeleccionadoDatos?.nombre || nombreCompletoUsuario,
    apellidos: usuarioSeleccionadoDatos?.apellidos || "",
    usuario: nombreCompletoUsuario || "Usuario",
    responsable: encargada,
    medicamentos,
  };

  const indiceExistente = fichasEnLista.findIndex(
    (f) => String(f.idUsuario) === String(usuarioSeleccionado),
  );

  const esActualizacion = indiceExistente >= 0;
  if (esActualizacion) {
    fichasEnLista[indiceExistente] = nuevaFicha;
  } else {
    fichasEnLista.push(nuevaFicha);
  }

  guardarFichasEnStorage();
  actualizarBadgesUsuariosEnLista();
  actualizarControlesListaFichas();
  actualizarEstadoFooterFicha();

  mostrarToast(
    esActualizacion
      ? `Ficha de "${nuevaFicha.usuario}" actualizada en la lista.`
      : `Ficha de "${nuevaFicha.usuario}" añadida a la lista.`,
  );
}

async function manejarGuardarFichaMedica() {
  if (guardandoFicha) return;

  if (fichasEnLista.length === 0) {
    mostrarMensaje(
      "Añade al menos una ficha a la lista antes de guardar el PDF.",
    );
    return;
  }

  if (hayCambiosSinGuardarEnFicha() && typeof Swal !== "undefined") {
    const res = await Swal.fire({
      title: "Hay cambios sin guardar en la lista",
      text: "La ficha que tienes abierta tiene cambios que aún no se han añadido o actualizado en la lista. ¿Deseas guardar el PDF solo con las fichas que ya están en la lista?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#047857",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Sí, generar PDF",
      cancelButtonText: "Volver a la ficha",
      reverseButtons: true,
    });
    if (!res.isConfirmed) return;
  }

  guardandoFicha = true;
  actualizarControlesListaFichas();

  try {
    const blob = construirPdfFichasMedicas(fichasEnLista);

    const fechaArchivo = formatearFechaActualDMY().replace(/\//g, "-");
    let nombreArchivo;
    if (fichasEnLista.length === 1) {
      const nombreLimpio = sanitizarNombreArchivo(
        fichasEnLista[0].usuario || "Usuario",
      );
      nombreArchivo = `${nombreLimpio} - ${fechaArchivo} - Ficha Médica.pdf`;
    } else {
      nombreArchivo = `Fichas Médicas APROSAM - ${fechaArchivo}.pdf`;
    }

    const guardado = await descargarPdfFichaMedica(blob, nombreArchivo);

    if (guardado && typeof Swal !== "undefined") {
      const totalFichas = fichasEnLista.length;
      const detalleArchivo =
        totalFichas === 1
          ? `Se generó "${nombreArchivo}" con 2 copias en la misma hoja.`
          : `Se generó "${nombreArchivo}" con ${totalFichas} fichas (2 copias por usuario en cada hoja).`;

      Swal.fire({
        icon: "success",
        title: "PDF guardado exitosamente",
        text: detalleArchivo,
        confirmButtonText: "Aceptar",
        confirmButtonColor: "#238653",
        returnFocus: false,
      });
    }
  } catch (error) {
    console.error("Error al generar el PDF de fichas médicas:", error);
    mostrarMensaje(
      error.message || "No se pudo generar el PDF de las fichas médicas.",
      "error",
    );
  } finally {
    guardandoFicha = false;
    actualizarControlesListaFichas();
  }
}

/* =========================================================
   Modal: Lista de fichas preparadas
   ========================================================= */
function abrirModalListaFichas() {
  if (!modalListaFichas) return;
  renderizarModalListaFichas();
  modalListaFichas.classList.add("abierto");
  modalListaFichas.setAttribute("aria-hidden", "false");
}

function cerrarModalListaFichas() {
  if (!modalListaFichas) return;
  modalListaFichas.classList.remove("abierto");
  modalListaFichas.setAttribute("aria-hidden", "true");
}

function renderizarModalListaFichas() {
  if (!cuerpoListaFichas) return;
  cuerpoListaFichas.innerHTML = "";

  const tieneFichas = fichasEnLista.length > 0;
  if (btnVaciarListaFichas) btnVaciarListaFichas.disabled = !tieneFichas;
  if (btnGuardarPdfDesdeModal) btnGuardarPdfDesdeModal.disabled = !tieneFichas;

  if (!tieneFichas) {
    cuerpoListaFichas.innerHTML = `
      <p class="modal-fichas-vacio">
        Aún no hay fichas en la lista.<br>
        Selecciona un usuario, agrega sus medicamentos y presiona <strong>Añadir ficha a la lista</strong>.
      </p>
    `;
    return;
  }

  fichasEnLista.forEach((ficha) => {
    const item = document.createElement("div");
    item.className = "ficha-en-lista-item";
    item.dataset.usuarioId = ficha.idUsuario;

    const color = obtenerColorUsuario(ficha.usuario);
    const iniciales = obtenerInicialesUsuario(ficha.nombre, ficha.apellidos);
    const totalMeds = ficha.medicamentos.length;
    const textoMeds = `${totalMeds} ${totalMeds === 1 ? "medicamento" : "medicamentos"}`;

    item.innerHTML = `
      <div class="ficha-en-lista-info">
        <div class="avatar-ficha-lista" style="--avatar-bg:${color.fondo}; --avatar-color:${color.texto}; --avatar-bg-dark:${color.fondoOscuro}; --avatar-color-dark:${color.textoOscuro};">
          ${escapeAttr(iniciales)}
        </div>
        <div class="datos-ficha-lista">
          <span class="nombre-ficha-lista">${escapeHtml(ficha.usuario)}</span>
          <span class="meta-ficha-lista">${escapeHtml(textoMeds)} · Encargada: ${escapeHtml(ficha.responsable)}</span>
        </div>
      </div>
      <div class="acciones-ficha-lista">
        <button type="button" class="btn-editar-ficha-lista" title="Editar esta ficha">
          <i class="bi bi-pencil" aria-hidden="true"></i>
          <span>Editar</span>
        </button>
        <button type="button" class="btn-quitar-ficha-lista" title="Quitar de la lista">
          <i class="bi bi-trash" aria-hidden="true"></i>
          <span>Quitar</span>
        </button>
      </div>
    `;

    cuerpoListaFichas.appendChild(item);
  });
}

async function manejarClicListaFichasModal(event) {
  const btnEditar = event.target.closest(".btn-editar-ficha-lista");
  const btnQuitar = event.target.closest(".btn-quitar-ficha-lista");
  if (!btnEditar && !btnQuitar) return;

  const item = event.target.closest(".ficha-en-lista-item");
  if (!item) return;

  const idUsuario = item.dataset.usuarioId;

  if (btnEditar) {
    await editarFichaDesdeModal(idUsuario);
    return;
  }

  if (btnQuitar) {
    await quitarFichaDeLista(idUsuario);
  }
}

async function editarFichaDesdeModal(idUsuario) {
  const ficha = buscarFichaEnLista(idUsuario);
  if (!ficha) return;

  cerrarModalListaFichas();

  if (String(usuarioSeleccionado) === String(idUsuario)) {
    reiniciarFichaMedicamentos();
    cargarFichaEnEditor(ficha);
    actualizarVisibilidadTabla();
    actualizarEstadoFooterFicha();
    return;
  }

  const tarjeta = listaUsuarios.querySelector(
    `.caja-usuario[data-usuario-id="${CSS.escape(String(idUsuario))}"]`,
  );

  if (tarjeta) {
    tarjeta.scrollIntoView({ block: "nearest", behavior: "smooth" });
    await seleccionarUsuarioTarjeta(tarjeta);
  }
}

async function quitarFichaDeLista(idUsuario) {
  const ficha = buscarFichaEnLista(idUsuario);
  if (!ficha) return;

  const totalMeds = ficha.medicamentos.length;
  const textoMeds = `${totalMeds} ${totalMeds === 1 ? "medicamento" : "medicamentos"}`;

  let confirmado = true;
  if (typeof Swal !== "undefined") {
    const res = await Swal.fire({
      title: "¿Quitar ficha de la lista?",
      text: `Se quitará la ficha de "${ficha.usuario}" (${textoMeds}). Esta acción no se puede deshacer.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Sí, quitar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });
    confirmado = res.isConfirmed;
  } else {
    confirmado = window.confirm(
      `¿Deseas quitar la ficha de "${ficha.usuario}" de la lista?`,
    );
  }

  if (!confirmado) return;

  fichasEnLista = fichasEnLista.filter(
    (f) => String(f.idUsuario) !== String(idUsuario),
  );
  guardarFichasEnStorage();
  actualizarBadgesUsuariosEnLista();
  actualizarControlesListaFichas();
  actualizarEstadoFooterFicha();
  renderizarModalListaFichas();

  mostrarToast(`Se quitó la ficha de "${ficha.usuario}" de la lista.`);
}

async function manejarVaciarListaFichas() {
  if (fichasEnLista.length === 0) return;

  let confirmado = true;
  if (typeof Swal !== "undefined") {
    const res = await Swal.fire({
      title: "¿Vaciar lista de fichas?",
      text: `Se quitarán las ${fichasEnLista.length} ${fichasEnLista.length === 1 ? "ficha preparada" : "fichas preparadas"} de la lista.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Sí, vaciar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });
    confirmado = res.isConfirmed;
  } else {
    confirmado = window.confirm("¿Deseas vaciar todas las fichas de la lista?");
  }

  if (!confirmado) return;

  fichasEnLista = [];
  guardarFichasEnStorage();
  actualizarBadgesUsuariosEnLista();
  actualizarControlesListaFichas();
  actualizarEstadoFooterFicha();
  renderizarModalListaFichas();
  mostrarToast("Se vació la lista de fichas.");
}

function manejarAutocompletadoMedicamento() {
  const textoOriginal = inputNombreMedicamento.value.trim();
  const textoNormalizado = normalizarBusqueda(textoOriginal);

  if (!usuarioSeleccionado) {
    ocultarSugerenciasMedicamento();
    return;
  }

  if (!textoNormalizado) {
    ocultarSugerenciasMedicamento();
    return;
  }

  const coincidencias = medicamentosUsuario.filter((medicamento) =>
    normalizarBusqueda(medicamento.nombre).includes(textoNormalizado),
  );

  const existeExacto = medicamentosUsuario.some(
    (medicamento) => normalizarBusqueda(medicamento.nombre) === textoNormalizado,
  );

  renderizarSugerencias(coincidencias, textoOriginal, !existeExacto);
}

/* =========================================================
   Render
   ========================================================= */
async function cargarDropdownColaboradoras() {
  const listaColaboradoras = await obtenerListaColaboradoras();
  if (!listaColaboradoras) return;

  listaColaboradoras.forEach((colaboradora) => {
    const option = document.createElement("option");
    option.value = colaboradora.nombre;
    option.textContent = colaboradora.nombre;
    dropdown.appendChild(option);
  });
}

function obtenerColorUsuario(textoCompleto) {
  const clave = normalizarBusqueda(textoCompleto).replace(/[^a-z0-9]/g, "");

  let hash = 0;
  for (const caracter of clave) {
    hash = (hash * 31 + caracter.charCodeAt(0)) % 100000;
  }

  return COLORES_USUARIOS[hash % COLORES_USUARIOS.length];
}

function obtenerInicialesUsuario(nombre, apellidos) {
  const primera = String(nombre ?? "").trim().charAt(0).toUpperCase();
  const segunda = String(apellidos ?? "").trim().charAt(0).toUpperCase();
  return `${primera}${segunda}` || "U";
}

function actualizarAvatarHeader(nombre, apellidos) {
  if (!avatarUsuarioHeader) return;

  const nombreCompleto = `${nombre} ${apellidos}`.trim();
  if (!nombreCompleto) {
    avatarUsuarioHeader.classList.add("sin-usuario");
    avatarUsuarioHeader.innerHTML = '<i class="bi bi-person"></i>';
    avatarUsuarioHeader.style.removeProperty("--avatar-bg");
    avatarUsuarioHeader.style.removeProperty("--avatar-color");
    avatarUsuarioHeader.style.removeProperty("--avatar-bg-dark");
    avatarUsuarioHeader.style.removeProperty("--avatar-color-dark");
    return;
  }

  const color = obtenerColorUsuario(nombreCompleto);
  avatarUsuarioHeader.classList.remove("sin-usuario");
  avatarUsuarioHeader.textContent = obtenerInicialesUsuario(nombre, apellidos);
  avatarUsuarioHeader.style.setProperty("--avatar-bg", color.fondo);
  avatarUsuarioHeader.style.setProperty("--avatar-color", color.texto);
  avatarUsuarioHeader.style.setProperty("--avatar-bg-dark", color.fondoOscuro);
  avatarUsuarioHeader.style.setProperty("--avatar-color-dark", color.textoOscuro);
}

async function cargarListaUsuarios() {
  const usuarios = await obtenerListaUsuarios();

  if (!usuarios) return;

  listaUsuarios.innerHTML = "";

  usuarios.forEach((usuario) => {
    const div = document.createElement("div");
    div.className = "caja-usuario";
    div.dataset.usuarioId = usuario.idUsuario;

    const apellidosTexto =
      [usuario.apellido1, usuario.apellido2].filter(Boolean).join(" ").trim() ||
      (usuario.apellidos || "").trim();

    const color = obtenerColorUsuario(`${usuario.nombre} ${apellidosTexto}`);
    const avatar = document.createElement("div");
    avatar.className = "avatar-usuario";
    avatar.textContent = obtenerInicialesUsuario(usuario.nombre, apellidosTexto);
    avatar.style.setProperty("--avatar-bg", color.fondo);
    avatar.style.setProperty("--avatar-color", color.texto);
    avatar.style.setProperty("--avatar-bg-dark", color.fondoOscuro);
    avatar.style.setProperty("--avatar-color-dark", color.textoOscuro);

    const nombreCompleto = document.createElement("div");
    nombreCompleto.className = "nombreCompleto";

    const nombre = document.createElement("span");
    nombre.className = "nombre";
    nombre.textContent = usuario.nombre;
    nombreCompleto.appendChild(nombre);

    if (apellidosTexto) {
      const apellidos = document.createElement("span");
      apellidos.className = "apellidos";
      apellidos.textContent = apellidosTexto;
      nombreCompleto.appendChild(apellidos);
    }

    const badgeLista = document.createElement("span");
    badgeLista.className = "badge-en-lista oculto";
    badgeLista.title = "Ficha añadida a la lista";
    badgeLista.innerHTML = '<i class="bi bi-check-lg" aria-hidden="true"></i>';

    div.appendChild(avatar);
    div.appendChild(nombreCompleto);
    div.appendChild(badgeLista);

    listaUsuarios.appendChild(div);
  });

  actualizarBadgesUsuariosEnLista();
  filtrarListaUsuarios();
}

function actualizarBadgesUsuariosEnLista() {
  const idsEnLista = new Set(fichasEnLista.map((f) => String(f.idUsuario)));
  listaUsuarios.querySelectorAll(".caja-usuario").forEach((tarjeta) => {
    const badge = tarjeta.querySelector(".badge-en-lista");
    if (!badge) return;
    const esta = idsEnLista.has(String(tarjeta.dataset.usuarioId));
    badge.classList.toggle("oculto", !esta);
  });
}

function renderizarSugerencias(
  coincidencias,
  textoOriginal = "",
  permitirGuardarNuevo = false,
) {
  sugerenciasMedicamento.innerHTML = "";
  indiceSugerenciaActiva = -1;

  if (coincidencias.length === 0) {
    const vacio = document.createElement("div");
    vacio.className = "sugerencia-vacia";
    vacio.textContent = "No está guardado para este usuario.";
    sugerenciasMedicamento.appendChild(vacio);
  } else {
    coincidencias.forEach((medicamento) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "sugerencia-medicamento";
      item.textContent = medicamento.nombre;
      item.addEventListener("mousedown", (event) => {
        event.preventDefault();
        inputNombreMedicamento.value = medicamento.nombre;
        limpiarErrorCampoMedicamento(inputNombreMedicamento);
        ocultarSugerenciasMedicamento();
        inputCantidad.focus();
      });
      sugerenciasMedicamento.appendChild(item);
    });
  }

  if (permitirGuardarNuevo && textoOriginal.length >= 2) {
    if (coincidencias.length > 0) {
      const separador = document.createElement("div");
      separador.className = "sugerencia-separador-guardar";
      separador.setAttribute("aria-hidden", "true");
      sugerenciasMedicamento.appendChild(separador);
    }

    const btnGuardarNuevo = document.createElement("button");
    btnGuardarNuevo.type = "button";
    btnGuardarNuevo.className = "sugerencia-guardar-bd";
    btnGuardarNuevo.title =
      "Guardar este medicamento en la base de datos para este usuario";
    btnGuardarNuevo.innerHTML = `
      <i class="bi bi-plus-circle" aria-hidden="true"></i>
      <span>Guardar "${escapeHtml(textoOriginal)}"</span>
    `;
    btnGuardarNuevo.addEventListener("mousedown", (event) => {
      event.preventDefault();
      guardarNuevoMedicamentoEnBD(textoOriginal, btnGuardarNuevo);
    });
    sugerenciasMedicamento.appendChild(btnGuardarNuevo);
  }

  sugerenciasMedicamento.classList.add("activa");
}

async function guardarNuevoMedicamentoEnBD(nombre, boton) {
  if (!usuarioSeleccionado || !nombre) return;

  if (boton) {
    boton.disabled = true;
    boton.innerHTML = `
      <i class="bi bi-hourglass-split" aria-hidden="true"></i>
      <span>Guardando...</span>
    `;
  }

  try {
    const response = await fetch(BASE_URL + "medicamentos/crear", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idUsuario: usuarioSeleccionado,
        nombre,
      }),
    });

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "Error al guardar el medicamento.");
    }

    const nuevoMed = resultado.data || { idMedicamento: Date.now(), nombre };
    medicamentosUsuario.push(nuevoMed);
    medicamentosUsuario.sort((a, b) =>
      a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" }),
    );

    inputNombreMedicamento.value = nuevoMed.nombre || nombre;
    limpiarErrorCampoMedicamento(inputNombreMedicamento);
    ocultarSugerenciasMedicamento();
    mostrarToast(`"${nuevoMed.nombre || nombre}" guardado en la base de datos.`);
    inputCantidad.focus();
  } catch (error) {
    console.error("Error al guardar nuevo medicamento:", error);
    mostrarMensaje(
      error.message || "No se pudo guardar el medicamento en la base de datos.",
      "error",
    );
    ocultarSugerenciasMedicamento();
  }
}

function ocultarSugerenciasMedicamento() {
  sugerenciasMedicamento.innerHTML = "";
  sugerenciasMedicamento.classList.remove("activa");
  indiceSugerenciaActiva = -1;
}

function limpiarCamposMedicamento() {
  inputNombreMedicamento.value = "";
  inputCantidad.value = "";
  inputFechaIngreso.value = "";
  inputFechaVencimiento.value = "";
  inputLote.value = "";

  if (inputFechaIngreso._flatpickr) inputFechaIngreso._flatpickr.clear();
  if (inputFechaVencimiento._flatpickr)
    inputFechaVencimiento._flatpickr.clear();

  limpiarErroresCamposMedicamento();
  ocultarSugerenciasMedicamento();
  inputNombreMedicamento.focus();
}

function reiniciarFichaMedicamentos() {
  limpiarCamposMedicamentoSinFoco();

  const filasAgregadas = listaMedicamentosMes.querySelectorAll(
    "tr:not(.fila-agregar-medicamento)",
  );
  filasAgregadas.forEach((fila) => fila.remove());
  actualizarEstadoFooterFicha();
}

function limpiarCamposMedicamentoSinFoco() {
  inputNombreMedicamento.value = "";
  inputCantidad.value = "";
  inputFechaIngreso.value = "";
  inputFechaVencimiento.value = "";
  inputLote.value = "";

  if (inputFechaIngreso._flatpickr) inputFechaIngreso._flatpickr.clear();
  if (inputFechaVencimiento._flatpickr)
    inputFechaVencimiento._flatpickr.clear();

  limpiarErroresCamposMedicamento();
  ocultarSugerenciasMedicamento();
}

/* =========================================================
   Validación
   ========================================================= */
function mostrarErrorCampoMedicamento(input, mensaje) {
  input.classList.add("campo-invalido");
  input.setAttribute("aria-invalid", "true");

  const etiquetaError = document.querySelector(
    `[data-error-para="${input.id}"]`,
  );
  if (etiquetaError) {
    etiquetaError.textContent = mensaje;
  }
}

function limpiarErrorCampoMedicamento(input) {
  input.classList.remove("campo-invalido");
  input.removeAttribute("aria-invalid");

  const etiquetaError = document.querySelector(
    `[data-error-para="${input.id}"]`,
  );
  if (etiquetaError) {
    etiquetaError.textContent = "";
  }
}

function limpiarErroresCamposMedicamento() {
  CAMPOS_AGREGAR_MEDICAMENTO.forEach(({ input }) => {
    limpiarErrorCampoMedicamento(input);
  });
}

function parsearFechaDMY(texto) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(texto ?? "").trim());
  if (!match) return null;

  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const anio = Number(match[3]);
  const fecha = new Date(anio, mes - 1, dia);

  if (
    fecha.getFullYear() !== anio ||
    fecha.getMonth() !== mes - 1 ||
    fecha.getDate() !== dia
  ) {
    return null;
  }

  return fecha;
}

function validarCamposAgregarMedicamento() {
  let primerCampoInvalido = null;

  CAMPOS_AGREGAR_MEDICAMENTO.forEach(({ input, mensaje }) => {
    if (!input.value.trim()) {
      mostrarErrorCampoMedicamento(input, mensaje);
      if (!primerCampoInvalido) {
        primerCampoInvalido = input;
      }
    } else {
      limpiarErrorCampoMedicamento(input);
    }
  });

  if (primerCampoInvalido) {
    primerCampoInvalido.focus();
    return false;
  }

  const fechaIngreso = parsearFechaDMY(inputFechaIngreso.value);
  const fechaVencimiento = parsearFechaDMY(inputFechaVencimiento.value);

  if (!fechaIngreso) {
    mostrarErrorCampoMedicamento(
      inputFechaIngreso,
      "Formato inválido (dd/mm/aaaa)",
    );
    inputFechaIngreso.focus();
    return false;
  }

  if (!fechaVencimiento) {
    mostrarErrorCampoMedicamento(
      inputFechaVencimiento,
      "Formato inválido (dd/mm/aaaa)",
    );
    inputFechaVencimiento.focus();
    return false;
  }

  if (fechaVencimiento < fechaIngreso) {
    mostrarErrorCampoMedicamento(
      inputFechaVencimiento,
      "Vence antes del ingreso",
    );
    cerrarCalendariosAbiertos();
    mostrarMensaje("El medicamento vence antes de su fecha de ingreso.");
    return false;
  }

  return true;
}

/* =========================================================
   Utilidades de estado e interfaz
   ========================================================= */
async function cargarMedicamentosUsuario() {
  if (!usuarioSeleccionado) {
    medicamentosUsuario = [];
    return;
  }

  try {
    const response = await fetch(
      BASE_URL + `medicamentos/usuario/${usuarioSeleccionado}`,
    );

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(
        resultado.message || "No se pudieron obtener los medicamentos.",
      );
    }

    medicamentosUsuario = resultado.data || [];
  } catch (error) {
    console.error("Error al cargar medicamentos del usuario:", error);
    medicamentosUsuario = [];
  }
}

function actualizarControlesListaFichas() {
  const total = fichasEnLista.length;

  if (contadorListaFichas) {
    contadorListaFichas.textContent = String(total);
  }

  if (btnVerListaFichas) {
    btnVerListaFichas.classList.toggle("con-fichas", total > 0);
  }

  if (btnGuardarFichaMedica) {
    btnGuardarFichaMedica.disabled = guardandoFicha || total === 0;
  }

  if (textoBtnGuardarPdf) {
    textoBtnGuardarPdf.textContent =
      total > 0 ? `Guardar PDF (${total})` : "Guardar PDF";
  }
}

function actualizarEstadoFooterFicha() {
  const totalFilas = listaMedicamentosMes.querySelectorAll(
    ".fila-medicamento-lista",
  ).length;
  const colaboradoraSeleccionada = Boolean(
    dropdown.value && dropdown.value !== "",
  );
  const estaEnLista = Boolean(
    usuarioSeleccionado && buscarFichaEnLista(usuarioSeleccionado),
  );

  if (resumenFichaActual) {
    resumenFichaActual.textContent = `${totalFilas} ${totalFilas === 1 ? "medicamento" : "medicamentos"} en esta ficha`;
  }

  if (pillEditandoFicha) {
    pillEditandoFicha.classList.toggle("oculto", !estaEnLista);
    if (estaEnLista) {
      const tieneCambiosPendientes = hayCambiosSinGuardarEnFicha();
      pillEditandoFicha.textContent = tieneCambiosPendientes
        ? "Editando"
        : "Guardado";
      pillEditandoFicha.classList.toggle(
        "estado-guardado",
        !tieneCambiosPendientes,
      );
    } else {
      pillEditandoFicha.classList.remove("estado-guardado");
    }
  }

  if (btnAnadirFichaALista) {
    btnAnadirFichaALista.disabled = !(
      usuarioSeleccionado &&
      colaboradoraSeleccionada &&
      totalFilas > 0
    );
    btnAnadirFichaALista.classList.toggle("modo-actualizar", estaEnLista);

    const icono = btnAnadirFichaALista.querySelector("i");
    if (icono) {
      icono.className = estaEnLista
        ? "bi bi-check-circle"
        : "bi bi-plus-circle";
    }
  }

  if (textoBtnAnadirFicha) {
    textoBtnAnadirFicha.textContent = estaEnLista
      ? "Actualizar ficha en la lista"
      : "Añadir ficha a la lista";
  }
}

function actualizarVisibilidadTabla() {
  const tieneUsuario = Boolean(usuarioSeleccionado);

  dropdown.disabled = !tieneUsuario;
  dropdown.title = tieneUsuario ? "" : "Seleccione un usuario primero";

  const colaboradoraSeleccionada = Boolean(
    dropdown.value && dropdown.value !== "",
  );
  const puedeMostrar = tieneUsuario && colaboradoraSeleccionada;

  if (textoEstadoMedicamentos) {
    textoEstadoMedicamentos.textContent = "Seleccione un usuario y encargada";
  }

  estadoTablaMedicamentos.classList.toggle("oculto", puedeMostrar);
  cajaTablaMedicamentos.classList.toggle("oculto", !puedeMostrar);
  if (fichaMedicaFooter) {
    fichaMedicaFooter.classList.toggle("oculto", !puedeMostrar);
  }

  if (!puedeMostrar) {
    ocultarSugerenciasMedicamento();
  }

  actualizarEstadoFooterFicha();
}

function inicializarFlatpickrEnFila(fila) {
  if (typeof flatpickr === "undefined") return;

  const opciones = {
    locale: "es",
    dateFormat: "d/m/Y",
    allowInput: true,
    onChange: function () {
      actualizarEstadoFooterFicha();
    },
    onReady: function (selectedDates, dateStr, instance) {
      const contenedor = document.createElement("div");
      contenedor.className = "flatpickr-acciones";

      const botonLimpiar = document.createElement("button");
      botonLimpiar.type = "button";
      botonLimpiar.className = "btn-flatpickr-accion";
      botonLimpiar.textContent = "Limpiar";
      botonLimpiar.addEventListener("click", function () {
        instance.clear();
        instance.close();
      });

      const botonHoy = document.createElement("button");
      botonHoy.type = "button";
      botonHoy.className = "btn-flatpickr-accion btn-flatpickr-hoy";
      botonHoy.textContent = "Hoy";
      botonHoy.addEventListener("click", function () {
        instance.setDate(new Date(), true);
        instance.close();
      });

      contenedor.appendChild(botonLimpiar);
      contenedor.appendChild(botonHoy);
      instance.calendarContainer.appendChild(contenedor);
    },
  };

  fila.querySelectorAll(".input-fecha-medicamento").forEach((input) => {
    if (!input._flatpickr) {
      flatpickr(input, opciones);
    }
  });
}

function cerrarCalendariosAbiertos() {
  document.querySelectorAll(".input-fecha-medicamento").forEach((input) => {
    if (input._flatpickr) {
      input._flatpickr.close();
    }
  });

  if (
    document.activeElement &&
    document.activeElement.classList.contains("input-fecha-medicamento")
  ) {
    document.activeElement.blur();
  }
}

function mostrarMensaje(texto, tipo = "warning") {
  cerrarCalendariosAbiertos();

  if (typeof Swal !== "undefined") {
    Swal.fire({
      text: texto,
      icon: tipo,
      confirmButtonText: "Aceptar",
      confirmButtonColor: "#3769ce",
      returnFocus: false,
    });
    return;
  }

  console.log(texto);
}

function mostrarToast(texto) {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      toast: true,
      position: "bottom-right",
      icon: "success",
      title: texto,
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    });
  }
}

function escapeAttr(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(texto) {
  const div = document.createElement("div");
  div.textContent = String(texto ?? "");
  return div.innerHTML;
}

/* =========================================================
   Interfaz (Flatpickr)
   ========================================================= */
function inicializarCamposFecha() {
  if (typeof flatpickr === "undefined") return;

  flatpickr(".input-fecha-medicamento", {
    locale: "es",
    dateFormat: "d/m/Y",
    allowInput: true,
    onChange: function (selectedDates, dateStr, instance) {
      if (dateStr.trim()) {
        limpiarErrorCampoMedicamento(instance.input);
      }
    },
    onReady: function (selectedDates, dateStr, instance) {
      const contenedor = document.createElement("div");
      contenedor.className = "flatpickr-acciones";

      const botonLimpiar = document.createElement("button");
      botonLimpiar.type = "button";
      botonLimpiar.className = "btn-flatpickr-accion";
      botonLimpiar.textContent = "Limpiar";
      botonLimpiar.addEventListener("click", function () {
        instance.clear();
        instance.close();
      });

      const botonHoy = document.createElement("button");
      botonHoy.type = "button";
      botonHoy.className = "btn-flatpickr-accion btn-flatpickr-hoy";
      botonHoy.textContent = "Hoy";
      botonHoy.addEventListener("click", function () {
        instance.setDate(new Date(), true);
        instance.close();
      });

      contenedor.appendChild(botonLimpiar);
      contenedor.appendChild(botonHoy);
      instance.calendarContainer.appendChild(contenedor);
    },
  });
}

/* =========================================================
   Datos / API
   ========================================================= */
async function obtenerListaColaboradoras() {
  try {
    const response = await fetch(BASE_URL + "colaboradoras");

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const datos = await response.json();

    if (datos.success) {
      return datos.data;
    }
  } catch (e) {
    console.error(`Error: ${e}`);
  }
}

async function obtenerListaUsuarios() {
  try {
    const response = await fetch(BASE_URL + "usuarios");

    if (!response.ok) {
      throw new Error("ERROR HTTP: " + response.status);
    }

    const data = await response.json();

    return data.data;
  } catch (e) {
    console.log(`Error al obtener los usuarios: ${e}`);
  }
}

/* =========================================================
   Exportación PDF (1 archivo multipágina, 1 usuario por hoja)
   ========================================================= */
function formatearFechaActualDMY() {
  const hoy = new Date();
  const dia = String(hoy.getDate()).padStart(2, "0");
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const anio = hoy.getFullYear();
  return `${dia}/${mes}/${anio}`;
}

function sanitizarNombreArchivo(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\\/:*?"<>|]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function construirPdfFichasMedicas(fichas) {
  const jsPDF = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
  if (!jsPDF) {
    throw new Error("jsPDF no está disponible.");
  }

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2; // 178 mm
  const mitadHojaY = pageHeight / 2; // 148.5 mm

  // Suma exacta = 56 + 24 + 32 + 36 + 30 = 178 mm
  const columnas = [
    { titulo: "Medicamento", ancho: 56, align: "left" },
    { titulo: "Cantidad", ancho: 24, align: "center" },
    { titulo: "Fecha de ingreso", ancho: 32, align: "center" },
    { titulo: "Fecha de vencimiento", ancho: 36, align: "center" },
    { titulo: "Lote", ancho: 30, align: "center" },
  ];

  const colX = [];
  let cursorX = marginX;
  columnas.forEach((col) => {
    colX.push(cursorX);
    cursorX += col.ancho;
  });

  const fechaEmision = formatearFechaActualDMY();

  // Medidas para modo 2 copias por hoja (frente y reverso en la misma hoja A4)
  const margenSupMitad = 10;
  const margenInfMitad = 7;
  const altoDisponibleMitad = mitadHojaY - margenSupMitad - margenInfMitad; // ~131.5 mm
  const altoHeaderTablaCompacto = 7.2;
  const altoFilaBaseCompacto = 7.2;
  const pasoLineaCompacto = 3.6;

  function calcularFilasMedicion(medicamentos, fontSize, altoBase, pasoLinea) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);

    return medicamentos.map((item) => {
      const lineasNombre = doc.splitTextToSize(
        String(item.nombre || ""),
        columnas[0].ancho - 5.5,
      );
      const lineasCantidad = doc.splitTextToSize(
        String(item.cantidad || ""),
        columnas[1].ancho - 3.5,
      );
      const lineasLote = doc.splitTextToSize(
        String(item.lote || ""),
        columnas[4].ancho - 4.5,
      );

      const maxLineas = Math.max(
        lineasNombre.length,
        lineasCantidad.length,
        lineasLote.length,
      );
      const altoFila = Math.max(altoBase, maxLineas * pasoLinea + 3.4);

      return {
        item,
        lineasNombre,
        lineasCantidad,
        lineasLote,
        altoFila,
      };
    });
  }

  function dibujarCopiaCompactaEnMitad(datos, filasMedidas, yInicio) {
    let y = yInicio;

    // Encabezado compacto
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12.5);
    doc.setTextColor(30, 41, 59);
    doc.text("APROSAM", marginX, y + 3.5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    doc.text("Ficha Médica de Medicamentos", pageWidth - marginX, y + 3.2, {
      align: "right",
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Fecha de emisión: ${fechaEmision}`,
      pageWidth - marginX,
      y + 7.2,
      { align: "right" },
    );

    y += 9;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 3.5;

    // Bloque de usuario y responsable
    const mitadAncho = contentWidth / 2;
    const altoBloque = 12.2;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.22);
    doc.roundedRect(marginX, y, contentWidth, altoBloque, 1.8, 1.8, "FD");
    doc.line(
      marginX + mitadAncho,
      y + 2,
      marginX + mitadAncho,
      y + altoBloque - 2,
    );

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.8);
    doc.setTextColor(100, 116, 139);
    doc.text("USUARIO", marginX + 3.5, y + 4.1);
    doc.text("RESPONSABLE", marginX + mitadAncho + 3.5, y + 4.1);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.8);
    doc.setTextColor(15, 23, 42);
    const textoUsuario = doc.splitTextToSize(
      String(datos.usuario || ""),
      mitadAncho - 7,
    );
    const textoResponsable = doc.splitTextToSize(
      String(datos.responsable || ""),
      mitadAncho - 7,
    );
    doc.text(textoUsuario[0] || "", marginX + 3.5, y + 9.2);
    doc.text(textoResponsable[0] || "", marginX + mitadAncho + 3.5, y + 9.2);

    y += altoBloque + 4;

    // Encabezado de tabla
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.22);
    doc.rect(marginX, y, contentWidth, altoHeaderTablaCompacto, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(30, 41, 59);

    columnas.forEach((col, idx) => {
      if (idx > 0) {
        doc.line(colX[idx], y, colX[idx], y + altoHeaderTablaCompacto);
      }

      if (col.align === "center") {
        doc.text(col.titulo, colX[idx] + col.ancho / 2, y + 4.8, {
          align: "center",
        });
      } else {
        doc.text(col.titulo, colX[idx] + 2.8, y + 4.8);
      }
    });

    y += altoHeaderTablaCompacto;

    // Filas de medicamentos
    filasMedidas.forEach((fila, indice) => {
      const { item, lineasNombre, lineasCantidad, lineasLote, altoFila } = fila;

      if (indice % 2 === 1) {
        doc.setFillColor(250, 251, 252);
        doc.rect(marginX, y, contentWidth, altoFila, "F");
      }

      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.2);
      doc.rect(marginX, y, contentWidth, altoFila, "S");

      for (let c = 1; c < columnas.length; c++) {
        doc.line(colX[c], y, colX[c], y + altoFila);
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(15, 23, 42);
      const offsetNombreY =
        y + (altoFila - lineasNombre.length * pasoLineaCompacto) / 2 + 2.8;
      doc.text(lineasNombre, colX[0] + 2.8, offsetNombreY);

      doc.setFontSize(8.3);
      doc.setTextColor(30, 41, 59);
      const offsetCantidadY =
        y + (altoFila - lineasCantidad.length * pasoLineaCompacto) / 2 + 2.8;
      doc.text(lineasCantidad, colX[1] + columnas[1].ancho / 2, offsetCantidadY, {
        align: "center",
      });

      const centroY = y + altoFila / 2 + 1;
      doc.text(
        String(item.fechaIngreso || ""),
        colX[2] + columnas[2].ancho / 2,
        centroY,
        { align: "center" },
      );
      doc.text(
        String(item.fechaVencimiento || ""),
        colX[3] + columnas[3].ancho / 2,
        centroY,
        { align: "center" },
      );

      const offsetLoteY =
        y + (altoFila - lineasLote.length * pasoLineaCompacto) / 2 + 2.8;
      doc.text(lineasLote, colX[4] + columnas[4].ancho / 2, offsetLoteY, {
        align: "center",
      });

      y += altoFila;
    });

    // Resumen discreto al pie de la copia
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Total de medicamentos: ${datos.medicamentos.length}`,
      marginX,
      y + 4.4,
    );
  }

  function dibujarLineaCorteMitad() {
    doc.setDrawColor(180, 190, 204);
    doc.setLineWidth(0.25);
    if (typeof doc.setLineDashPattern === "function") {
      doc.setLineDashPattern([2.5, 2], 0);
    }
    doc.line(marginX, mitadHojaY, pageWidth - marginX, mitadHojaY);
    if (typeof doc.setLineDashPattern === "function") {
      doc.setLineDashPattern([], 0);
    }
  }

  function dibujarCopiaCompletaEnPaginas(datos) {
    const marginTop = 18;
    const marginBottom = 20;
    const altoHeaderTabla = 9.5;
    const altoFilaBase = 10;
    const paginaInicioFicha = doc.getNumberOfPages();
    let y = marginTop;

    function dibujarEncabezadoDocumento() {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(15);
      doc.setTextColor(30, 41, 59);
      doc.text("APROSAM", marginX, y);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(13.5);
      doc.setTextColor(30, 41, 59);
      doc.text("Ficha Médica de Medicamentos", pageWidth - marginX, y, {
        align: "right",
      });

      y += 5.2;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(`Fecha de emisión: ${fechaEmision}`, pageWidth - marginX, y, {
        align: "right",
      });

      y += 3.8;
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.35);
      doc.line(marginX, y, pageWidth - marginX, y);
      y += 6;

      const mitadAncho = contentWidth / 2;
      const altoBloque = 16;

      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.25);
      doc.roundedRect(marginX, y, contentWidth, altoBloque, 2, 2, "FD");
      doc.line(
        marginX + mitadAncho,
        y + 2.5,
        marginX + mitadAncho,
        y + altoBloque - 2.5,
      );

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.8);
      doc.setTextColor(100, 116, 139);
      doc.text("USUARIO", marginX + 4, y + 5.2);
      doc.text("RESPONSABLE", marginX + mitadAncho + 4, y + 5.2);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      const textoUsuario = doc.splitTextToSize(
        String(datos.usuario || ""),
        mitadAncho - 8,
      );
      const textoResponsable = doc.splitTextToSize(
        String(datos.responsable || ""),
        mitadAncho - 8,
      );
      doc.text(textoUsuario[0] || "", marginX + 4, y + 11.4);
      doc.text(textoResponsable[0] || "", marginX + mitadAncho + 4, y + 11.4);

      y += altoBloque + 7;
    }

    function dibujarEncabezadoTabla() {
      doc.setFillColor(241, 245, 249);
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.25);
      doc.rect(marginX, y, contentWidth, altoHeaderTabla, "FD");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.2);
      doc.setTextColor(30, 41, 59);

      columnas.forEach((col, idx) => {
        if (idx > 0) {
          doc.line(colX[idx], y, colX[idx], y + altoHeaderTabla);
        }

        if (col.align === "center") {
          doc.text(col.titulo, colX[idx] + col.ancho / 2, y + 6.2, {
            align: "center",
          });
        } else {
          doc.text(col.titulo, colX[idx] + 3.2, y + 6.2);
        }
      });

      y += altoHeaderTabla;
    }

    function asegurarEspacio(altoNecesario) {
      if (y + altoNecesario > pageHeight - marginBottom) {
        doc.addPage();
        y = marginTop;
        dibujarEncabezadoTabla();
      }
    }

    dibujarEncabezadoDocumento();
    dibujarEncabezadoTabla();

    datos.medicamentos.forEach((item, indice) => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.8);

      const lineasNombre = doc.splitTextToSize(
        String(item.nombre || ""),
        columnas[0].ancho - 6,
      );
      const lineasCantidad = doc.splitTextToSize(
        String(item.cantidad || ""),
        columnas[1].ancho - 4,
      );
      const lineasLote = doc.splitTextToSize(
        String(item.lote || ""),
        columnas[4].ancho - 5,
      );

      const altoPorNombre = lineasNombre.length * 4.6 + 5;
      const altoPorCantidad = lineasCantidad.length * 4.6 + 5;
      const altoPorLote = lineasLote.length * 4.6 + 5;
      const altoFila = Math.max(
        altoFilaBase,
        altoPorNombre,
        altoPorCantidad,
        altoPorLote,
      );

      asegurarEspacio(altoFila);

      if (indice % 2 === 1) {
        doc.setFillColor(250, 251, 252);
        doc.rect(marginX, y, contentWidth, altoFila, "F");
      }

      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.22);
      doc.rect(marginX, y, contentWidth, altoFila, "S");

      for (let c = 1; c < columnas.length; c++) {
        doc.line(colX[c], y, colX[c], y + altoFila);
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.8);
      doc.setTextColor(15, 23, 42);
      const offsetNombreY =
        y + (altoFila - lineasNombre.length * 4.6) / 2 + 3.5;
      doc.text(lineasNombre, colX[0] + 3.2, offsetNombreY);

      doc.setFontSize(9.6);
      doc.setTextColor(30, 41, 59);
      const offsetCantidadY =
        y + (altoFila - lineasCantidad.length * 4.6) / 2 + 3.5;
      doc.text(lineasCantidad, colX[1] + columnas[1].ancho / 2, offsetCantidadY, {
        align: "center",
      });

      const centroY = y + altoFila / 2 + 1.2;
      doc.text(
        String(item.fechaIngreso || ""),
        colX[2] + columnas[2].ancho / 2,
        centroY,
        { align: "center" },
      );
      doc.text(
        String(item.fechaVencimiento || ""),
        colX[3] + columnas[3].ancho / 2,
        centroY,
        { align: "center" },
      );

      const offsetLoteY = y + (altoFila - lineasLote.length * 4.6) / 2 + 3.5;
      doc.text(lineasLote, colX[4] + columnas[4].ancho / 2, offsetLoteY, {
        align: "center",
      });

      y += altoFila;
    });

    const paginaFinFicha = doc.getNumberOfPages();
    const totalPaginasFicha = paginaFinFicha - paginaInicioFicha + 1;
    const textoTotal = `Total de medicamentos: ${datos.medicamentos.length}`;

    for (let p = paginaInicioFicha; p <= paginaFinFicha; p++) {
      doc.setPage(p);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.25);
      doc.line(marginX, pageHeight - 14, pageWidth - marginX, pageHeight - 14);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(textoTotal, marginX, pageHeight - 9.5);
      doc.text(
        `Página ${p - paginaInicioFicha + 1} de ${totalPaginasFicha}`,
        pageWidth - marginX,
        pageHeight - 9.5,
        { align: "right" },
      );
    }

    doc.setPage(paginaFinFicha);
  }

  // Cada ficha se imprime 2 veces en la misma hoja (arriba y abajo con línea de corte).
  // Si una ficha es muy extensa y no cabe en media hoja, automáticamente pasa a 2 hojas completas.
  fichas.forEach((datos, indiceFicha) => {
    if (indiceFicha > 0) {
      doc.addPage();
    }

    const filasCompactas = calcularFilasMedicion(
      datos.medicamentos,
      8.5,
      altoFilaBaseCompacto,
      pasoLineaCompacto,
    );
    const altoFilas = filasCompactas.reduce((acc, f) => acc + f.altoFila, 0);
    // Encabezado (12.5) + bloque usuario (16.2) + header tabla (7.2) + filas + pie (5.5)
    const altoTotalCopia = 12.5 + 16.2 + altoHeaderTablaCompacto + altoFilas + 5.5;

    if (altoTotalCopia <= altoDisponibleMitad) {
      dibujarCopiaCompactaEnMitad(datos, filasCompactas, margenSupMitad);
      dibujarLineaCorteMitad();
      dibujarCopiaCompactaEnMitad(
        datos,
        filasCompactas,
        mitadHojaY + margenSupMitad,
      );
    } else {
      dibujarCopiaCompletaEnPaginas(datos);
      doc.addPage();
      dibujarCopiaCompletaEnPaginas(datos);
    }
  });

  return doc.output("blob");
}

async function descargarPdfFichaMedica(blob, nombreArchivo) {
  // 1. Si el navegador/webview soporta File System Access API, esperar realmente
  //    hasta que el usuario guarde el archivo en disco (y detectar si cancela).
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
      // Si el picker falla por restricciones del entorno, usar descarga tradicional
    }
  }

  // 2. Respaldo para entornos sin showSaveFilePicker (ej. PHPDesktop CEF antiguo):
  //    esperar a que se cierre el diálogo nativo de Windows (blur -> focus).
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

    // Si el navegador descarga directo sin abrir ventana de "Guardar como"
    const temporizadorSinDialogo = setTimeout(finalizar, 900);

    enlace.click();
    enlace.remove();
  });
}

/* =========================================================
   Arranque
   ========================================================= */
init();
