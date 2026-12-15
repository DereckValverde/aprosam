/* =========================================================
   Configuración
   ========================================================= */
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
var medicamentosUsuario = [];
var indiceSugerenciaActiva = -1;
var guardandoFicha = false;

/* =========================================================
   Referencias al DOM
   ========================================================= */
const dropdown = document.getElementById("dropdown");
const listaUsuarios = document.querySelector(".lista-usuarios");
const nombreUsuario = document.querySelector(".nombre-usuario");
const avatarUsuarioHeader = document.getElementById("avatarUsuarioHeader");
const inputBuscarUsuario = document.getElementById("buscarUsuario");
const btnGuardarFichaMedica = document.getElementById("btnGuardarFichaMedica");

const inputNombreMedicamento = document.getElementById("nombreMedicamento");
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

const CAMPOS_AGREGAR_MEDICAMENTO = [
  { input: inputNombreMedicamento, mensaje: "Nombre obligatorio" },
  { input: inputFechaIngreso, mensaje: "Fecha de ingreso obligatoria" },
  { input: inputFechaVencimiento, mensaje: "Fecha de vencimiento obligatoria" },
  { input: inputLote, mensaje: "Lote obligatorio" },
];

/* =========================================================
   Punto de entrada
   ========================================================= */
function init() {
  registrarEventos();
  inicializarCamposFecha();
  cargarDropdownColaboradoras();
  cargarListaUsuarios();
  actualizarVisibilidadTabla();
}

/* =========================================================
   Registro de eventos
   ========================================================= */
function registrarEventos() {
  btnAgregarALista.addEventListener("click", manejarAgregarALista);

  if (btnGuardarFichaMedica) {
    btnGuardarFichaMedica.addEventListener("click", manejarGuardarFichaMedica);
  }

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

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".contenedor-autocompletado")) {
      ocultarSugerenciasMedicamento();
    }
  });

  detectarUsuarioSeleccionado();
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

function hayFilasSinGuardar() {
  return (
    listaMedicamentosMes.querySelectorAll(".fila-medicamento-lista").length > 0
  );
}

async function confirmarCambioUsuario() {
  if (typeof Swal === "undefined") {
    return window.confirm(
      "Tienes medicamentos en la ficha actual. Si cambias de usuario se perderán. ¿Continuar?",
    );
  }

  const resultado = await Swal.fire({
    title: "¿Cambiar de usuario?",
    text: "Tienes medicamentos en la ficha actual. Si cambias de usuario se limpiará la tabla.",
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

    const nuevoUsuarioId = cajaUsuario.dataset.usuarioId;
    if (usuarioSeleccionado && nuevoUsuarioId === usuarioSeleccionado) {
      return;
    }

    if (usuarioSeleccionado && hayFilasSinGuardar()) {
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
    nombreUsuario.textContent = `${nombre} ${apellidos}`.trim();
    actualizarAvatarHeader(nombre, apellidos);

    reiniciarFichaMedicamentos();
    await cargarMedicamentosUsuario();
    actualizarVisibilidadTabla();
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
      inputFechaIngreso.focus();
    } else if (inputNombreMedicamento.value.trim()) {
      event.preventDefault();
      ocultarSugerenciasMedicamento();
      inputFechaIngreso.focus();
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

function manejarAgregarALista() {
  const nombre = inputNombreMedicamento.value.trim();
  const fechaIngreso = inputFechaIngreso.value.trim();
  const fechaVencimiento = inputFechaVencimiento.value.trim();
  const lote = inputLote.value.trim();

  if (!usuarioSeleccionado) {
    mostrarMensaje(
      "Seleccione un usuario antes de agregar un medicamento a la lista.",
    );
    return;
  }

  if (!validarCamposAgregarMedicamento()) {
    return;
  }

  const fila = document.createElement("tr");
  fila.className = "fila-medicamento-lista";
  fila.innerHTML = `
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento input-fila-nombre" value="${escapeAttr(nombre)}" aria-label="Nombre del medicamento">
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
      <button type="button" class="btn-accion-medicamento btn-eliminar-medicamento" aria-label="Quitar de la lista" title="Quitar de la lista">
        <i class="bi bi-trash" aria-hidden="true"></i>
      </button>
    </td>
  `;

  fila
    .querySelector(".btn-eliminar-medicamento")
    .addEventListener("click", () => {
      fila.remove();
      actualizarEstadoBotonGuardar();
    });

  inicializarFlatpickrEnFila(fila);

  const filaAgregar = listaMedicamentosMes.querySelector(
    ".fila-agregar-medicamento",
  );
  listaMedicamentosMes.insertBefore(fila, filaAgregar);
  limpiarCamposMedicamento();
  actualizarEstadoBotonGuardar();
}

function manejarGuardarFichaMedica() {
  if (guardandoFicha) return;

  const encargada = dropdown.value.trim();
  const nombreCompletoUsuario = (nombreUsuario?.textContent || "").trim();

  if (!usuarioSeleccionado || !encargada) {
    mostrarMensaje(
      "Seleccione un usuario y una encargada antes de guardar la ficha médica en PDF.",
    );
    return;
  }

  const filas = Array.from(
    listaMedicamentosMes.querySelectorAll(".fila-medicamento-lista"),
  );

  if (filas.length === 0) {
    mostrarMensaje(
      "Agrega al menos un medicamento a la lista antes de generar el PDF.",
    );
    return;
  }

  const medicamentosParaPdf = [];

  for (let i = 0; i < filas.length; i++) {
    const fila = filas[i];
    const nombreInput = fila.querySelector(".input-fila-nombre");
    const ingresoInput = fila.querySelector(".input-fila-ingreso");
    const vencimientoInput = fila.querySelector(".input-fila-vencimiento");
    const loteInput = fila.querySelector(".input-fila-lote");

    const nombre = nombreInput.value.trim();
    const fechaIngresoTexto = ingresoInput.value.trim();
    const fechaVencimientoTexto = vencimientoInput.value.trim();
    const lote = loteInput.value.trim();

    if (!nombre || !fechaIngresoTexto || !fechaVencimientoTexto || !lote) {
      mostrarMensaje(
        `Completa todos los campos de la fila ${i + 1} antes de guardar.`,
      );
      return;
    }

    const fechaIngresoDate = parsearFechaDMY(fechaIngresoTexto);
    const fechaVencimientoDate = parsearFechaDMY(fechaVencimientoTexto);

    if (!fechaIngresoDate || !fechaVencimientoDate) {
      mostrarMensaje(
        `Las fechas de la fila ${i + 1} deben tener el formato dd/mm/aaaa válido.`,
      );
      return;
    }

    if (fechaVencimientoDate < fechaIngresoDate) {
      mostrarMensaje(
        `En la fila ${i + 1} ("${nombre}"), el medicamento vence antes de su fecha de ingreso.`,
      );
      return;
    }

    medicamentosParaPdf.push({
      nombre,
      fechaIngreso: fechaIngresoTexto,
      fechaVencimiento: fechaVencimientoTexto,
      lote,
    });
  }

  guardandoFicha = true;
  actualizarEstadoBotonGuardar();

  try {
    const blob = construirPdfFichaMedica({
      usuario: nombreCompletoUsuario || "Usuario",
      responsable: encargada,
      medicamentos: medicamentosParaPdf,
    });

    const nombreLimpio = sanitizarNombreArchivo(
      nombreCompletoUsuario || "Usuario",
    );
    const nombreArchivo = `Ficha Medica - ${nombreLimpio}.pdf`;

    descargarPdfFichaMedica(blob, nombreArchivo);
  } catch (error) {
    console.error("Error al generar el PDF de la ficha médica:", error);
    mostrarMensaje(
      error.message || "No se pudo generar el PDF de la ficha médica.",
      "error",
    );
  } finally {
    guardandoFicha = false;
    actualizarEstadoBotonGuardar();
  }
}

function manejarAutocompletadoMedicamento() {
  const texto = inputNombreMedicamento.value.trim().toLowerCase();

  if (!usuarioSeleccionado) {
    ocultarSugerenciasMedicamento();
    return;
  }

  if (!texto) {
    ocultarSugerenciasMedicamento();
    return;
  }

  const coincidencias = medicamentosUsuario.filter((medicamento) =>
    medicamento.nombre.toLowerCase().includes(texto),
  );

  renderizarSugerencias(coincidencias, texto);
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

    div.appendChild(avatar);
    div.appendChild(nombreCompleto);

    listaUsuarios.appendChild(div);
  });

  filtrarListaUsuarios();
}

function renderizarSugerencias(coincidencias, texto) {
  sugerenciasMedicamento.innerHTML = "";
  indiceSugerenciaActiva = -1;

  if (coincidencias.length === 0) {
    const vacio = document.createElement("div");
    vacio.className = "sugerencia-vacia";
    vacio.textContent = "No hay medicamentos guardados con ese nombre.";
    sugerenciasMedicamento.appendChild(vacio);
    sugerenciasMedicamento.classList.add("activa");
    return;
  }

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
      inputFechaIngreso.focus();
    });
    sugerenciasMedicamento.appendChild(item);
  });

  sugerenciasMedicamento.classList.add("activa");
}

function ocultarSugerenciasMedicamento() {
  sugerenciasMedicamento.innerHTML = "";
  sugerenciasMedicamento.classList.remove("activa");
  indiceSugerenciaActiva = -1;
}

function limpiarCamposMedicamento() {
  inputNombreMedicamento.value = "";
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
  actualizarEstadoBotonGuardar();
}

function limpiarCamposMedicamentoSinFoco() {
  inputNombreMedicamento.value = "";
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

  const fechaIngreso = parsearFechaDMY(inputFechaIngreso.value.trim());
  const fechaVencimiento = parsearFechaDMY(inputFechaVencimiento.value.trim());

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
    inputFechaVencimiento.focus();
    return false;
  }

  return true;
}

async function cargarMedicamentosUsuario() {
  medicamentosUsuario = [];
  ocultarSugerenciasMedicamento();

  if (!usuarioSeleccionado) return;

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

function actualizarEstadoBotonGuardar() {
  if (!btnGuardarFichaMedica) return;

  const colaboradoraSeleccionada = Boolean(
    dropdown.value && dropdown.value !== "",
  );
  const habilitar =
    !guardandoFicha &&
    Boolean(usuarioSeleccionado) &&
    colaboradoraSeleccionada &&
    hayFilasSinGuardar();

  btnGuardarFichaMedica.disabled = !habilitar;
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

  if (!puedeMostrar) {
    ocultarSugerenciasMedicamento();
  }

  actualizarEstadoBotonGuardar();
}

function inicializarFlatpickrEnFila(fila) {
  if (typeof flatpickr === "undefined") return;

  const opciones = {
    locale: "es",
    dateFormat: "d/m/Y",
    allowInput: true,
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

function escapeAttr(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* =========================================================
   Interfaz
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
  //consultar api para colaboradoras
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
   Exportación PDF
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

function construirPdfFichaMedica(datos) {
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
  const marginTop = 18;
  const marginBottom = 20;
  const contentWidth = pageWidth - marginX * 2;

  const columnas = [
    { titulo: "Medicamento", ancho: 74, align: "left" },
    { titulo: "Fecha de ingreso", ancho: 34, align: "center" },
    { titulo: "Fecha de vencimiento", ancho: 38, align: "center" },
    { titulo: "Lote", ancho: 32, align: "center" },
  ];

  const colX = [];
  let cursorX = marginX;
  columnas.forEach((col) => {
    colX.push(cursorX);
    cursorX += col.ancho;
  });

  const altoHeaderTabla = 9.5;
  const altoFilaBase = 10;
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
    doc.text(
      `Fecha de emisión: ${formatearFechaActualDMY()}`,
      pageWidth - marginX,
      y,
      { align: "right" },
    );

    y += 3.8;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 6;

    // Bloque de datos del usuario y responsable
    const mitadAncho = contentWidth / 2;
    const altoBloque = 16;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.25);
    doc.roundedRect(marginX, y, contentWidth, altoBloque, 2, 2, "FD");

    doc.setDrawColor(226, 232, 240);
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
    doc.setFontSize(9.5);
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
        doc.text(col.titulo, colX[idx] + 3.5, y + 6.2);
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
    doc.setFontSize(10);

    const lineasNombre = doc.splitTextToSize(
      String(item.nombre || ""),
      columnas[0].ancho - 7,
    );
    const lineasLote = doc.splitTextToSize(
      String(item.lote || ""),
      columnas[3].ancho - 6,
    );

    const altoPorNombre = lineasNombre.length * 4.8 + 5;
    const altoPorLote = lineasLote.length * 4.8 + 5;
    const altoFila = Math.max(altoFilaBase, altoPorNombre, altoPorLote);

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

    // Columna 1: Nombre del medicamento
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    const offsetNombreY =
      y + (altoFila - lineasNombre.length * 4.8) / 2 + 3.6;
    doc.text(lineasNombre, colX[0] + 3.5, offsetNombreY);

    // Columna 2: Fecha de ingreso
    const centroY = y + altoFila / 2 + 1.2;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    doc.text(item.fechaIngreso, colX[1] + columnas[1].ancho / 2, centroY, {
      align: "center",
    });

    // Columna 3: Fecha de vencimiento
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    doc.text(
      item.fechaVencimiento,
      colX[2] + columnas[2].ancho / 2,
      centroY,
      { align: "center" },
    );

    // Columna 4: Lote
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    const offsetLoteY = y + (altoFila - lineasLote.length * 4.8) / 2 + 3.6;
    doc.text(lineasLote, colX[3] + columnas[3].ancho / 2, offsetLoteY, {
      align: "center",
    });

    y += altoFila;
  });

  // Pie de página en todas las hojas
  const totalPaginas = doc.getNumberOfPages();
  const totalMeds = datos.medicamentos.length;
  const textoTotal = `Total de medicamentos: ${totalMeds}`;

  for (let p = 1; p <= totalPaginas; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.25);
    doc.line(marginX, pageHeight - 14, pageWidth - marginX, pageHeight - 14);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(textoTotal, marginX, pageHeight - 9.5);
    doc.text(`Página ${p} de ${totalPaginas}`, pageWidth - marginX, pageHeight - 9.5, {
      align: "right",
    });
  }

  return doc.output("blob");
}

function descargarPdfFichaMedica(blob, nombreArchivo) {
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = nombreArchivo;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* =========================================================
   Arranque
   ========================================================= */
init();
