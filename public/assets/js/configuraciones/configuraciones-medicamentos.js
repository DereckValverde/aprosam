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
let usuarios = [];
let medicamentosUsuario = [];
let usuarioSeleccionadoId = null;
let medicamentoEditandoId = null;
let usuarioEditandoId = null;
let resolverConfirmacionEliminar = null;
let resolverConfirmacionEliminarUsuario = null;

/* =========================================================
   Referencias al DOM
   ========================================================= */
const botonesTab = document.querySelectorAll(".tab-config-btn");
const panelesTab = document.querySelectorAll(".tab-panel-config");
const tabContadorUsuarios = document.getElementById("tabContadorUsuarios");

// Sección Medicamentos
const selectUsuarioMedicamentos = document.getElementById(
  "selectUsuarioMedicamentos",
);
const listaMedicamentosConfig = document.getElementById(
  "listaMedicamentosConfig",
);
const footerTotalMedicamentos = document.getElementById(
  "footerTotalMedicamentos",
);
const btnAbrirModalCrearMedicamento = document.getElementById(
  "btnAbrirModalCrearMedicamento",
);

const modalCrear = document.querySelector(".modal-overlay-create");
const modalEditar = document.querySelector(".modal-overlay-edit");
const modalEliminar = document.querySelector(".modal-overlay-eliminar");

const formCrearMedicamento = document.getElementById("formCrearMedicamento");
const formEditarMedicamento = document.getElementById("formEditarMedicamento");
const inputNombreMedicamentoCrear = document.getElementById(
  "nombreMedicamentoCrear",
);
const inputNombreMedicamentoEditar = document.getElementById(
  "nombreMedicamentoEditar",
);
const mensajeEliminarMedicamento = document.getElementById(
  "mensajeEliminarMedicamento",
);

// Sección Usuarios
const listaUsuariosConfig = document.getElementById("listaUsuariosConfig");
const footerTotalUsuarios = document.getElementById("footerTotalUsuarios");
const btnAbrirModalCrearUsuario = document.getElementById(
  "btnAbrirModalCrearUsuario",
);
const inputBuscarUsuarioConfig = document.getElementById("buscarUsuarioConfig");
const btnLimpiarBusquedaUsuario = document.getElementById(
  "btnLimpiarBusquedaUsuario",
);

const modalCrearUsuario = document.querySelector(
  ".modal-overlay-usuario-create",
);
const modalEditarUsuario = document.querySelector(
  ".modal-overlay-usuario-edit",
);
const modalEliminarUsuario = document.querySelector(
  ".modal-overlay-usuario-eliminar",
);

const formCrearUsuario = document.getElementById("formCrearUsuario");
const formEditarUsuario = document.getElementById("formEditarUsuario");
const inputNombreUsuarioCrear = document.getElementById("nombreUsuarioCrear");
const inputApellido1UsuarioCrear = document.getElementById(
  "apellido1UsuarioCrear",
);
const inputApellido2UsuarioCrear = document.getElementById(
  "apellido2UsuarioCrear",
);
const inputNombreUsuarioEditar = document.getElementById("nombreUsuarioEditar");
const inputApellido1UsuarioEditar = document.getElementById(
  "apellido1UsuarioEditar",
);
const inputApellido2UsuarioEditar = document.getElementById(
  "apellido2UsuarioEditar",
);
const mensajeEliminarUsuario = document.getElementById(
  "mensajeEliminarUsuario",
);

/* =========================================================
   Punto de entrada
   ========================================================= */
function init() {
  registrarEventos();
  registrarValidacionCamposRequired();
  cargarUsuarios();
}

/* =========================================================
   Registro de eventos
   ========================================================= */
function registrarEventos() {
  // Pestañas
  botonesTab.forEach((boton) => {
    boton.addEventListener("click", () => {
      activarTab(boton.dataset.tab);
    });
  });

  // Medicamentos
  btnAbrirModalCrearMedicamento.addEventListener(
    "click",
    abrirModalCrearMedicamento,
  );

  selectUsuarioMedicamentos.addEventListener("change", async (event) => {
    usuarioSeleccionadoId = event.target.value;
    await cargarMedicamentosUsuario();
  });

  listaMedicamentosConfig.addEventListener(
    "click",
    manejarClicListaMedicamentos,
  );

  modalCrear.addEventListener("click", (event) =>
    manejarClicCerrarModal(event, "modal-overlay-create", () => {
      formCrearMedicamento.reset();
    }),
  );

  modalEditar.addEventListener("click", (event) =>
    manejarClicCerrarModal(event, "modal-overlay-edit", () => {
      formEditarMedicamento.reset();
      medicamentoEditandoId = null;
    }),
  );

  modalEliminar.addEventListener("click", manejarClicModalEliminar);

  formCrearMedicamento.addEventListener("submit", manejarSubmitCrear);
  formEditarMedicamento.addEventListener("submit", manejarSubmitEditar);

  // Usuarios
  btnAbrirModalCrearUsuario.addEventListener("click", abrirModalCrearUsuario);

  inputBuscarUsuarioConfig.addEventListener("input", () => {
    const tieneTexto = inputBuscarUsuarioConfig.value.trim().length > 0;
    btnLimpiarBusquedaUsuario.classList.toggle("oculto", !tieneTexto);
    renderizarListaUsuarios();
  });

  btnLimpiarBusquedaUsuario.addEventListener("click", () => {
    inputBuscarUsuarioConfig.value = "";
    btnLimpiarBusquedaUsuario.classList.add("oculto");
    renderizarListaUsuarios();
    inputBuscarUsuarioConfig.focus();
  });

  listaUsuariosConfig.addEventListener("click", manejarClicListaUsuarios);

  modalCrearUsuario.addEventListener("click", (event) =>
    manejarClicCerrarModal(event, "modal-overlay-usuario-create", () => {
      formCrearUsuario.reset();
    }),
  );

  modalEditarUsuario.addEventListener("click", (event) =>
    manejarClicCerrarModal(event, "modal-overlay-usuario-edit", () => {
      formEditarUsuario.reset();
      usuarioEditandoId = null;
    }),
  );

  modalEliminarUsuario.addEventListener(
    "click",
    manejarClicModalEliminarUsuario,
  );

  formCrearUsuario.addEventListener("submit", manejarSubmitCrearUsuario);
  formEditarUsuario.addEventListener("submit", manejarSubmitEditarUsuario);
}

function registrarValidacionCamposRequired() {
  const campos = document.querySelectorAll(
    ".modal-overlay-edit input[required], .modal-overlay-create input[required], .modal-overlay-usuario-edit input[required], .modal-overlay-usuario-create input[required]",
  );

  campos.forEach((campo) => {
    campo.addEventListener("invalid", () => {
      campo.setCustomValidity("Este campo es obligatorio.");
    });

    campo.addEventListener("input", () => {
      campo.setCustomValidity(
        campo.value.trim() === "" ? "Este campo es obligatorio." : "",
      );
    });
  });
}

/* =========================================================
   Navegación por pestañas
   ========================================================= */
function activarTab(nombreTab) {
  botonesTab.forEach((boton) => {
    const activa = boton.dataset.tab === nombreTab;
    boton.classList.toggle("activa", activa);
    boton.setAttribute("aria-selected", activa ? "true" : "false");
  });

  panelesTab.forEach((panel) => {
    panel.classList.toggle("activa", panel.dataset.panel === nombreTab);
  });
}

/* =========================================================
   Handlers — Medicamentos
   ========================================================= */
function manejarClicListaMedicamentos(event) {
  const boton = event.target.closest(".btn-editar, .btn-eliminar");
  if (!boton) return;

  const item = boton.closest(".medicamento-item");
  if (!item) return;

  const idMedicamento = Number(item.dataset.id);

  if (boton.classList.contains("btn-editar")) {
    abrirModalEditarMedicamento(idMedicamento);
  } else {
    confirmarEliminarMedicamento(idMedicamento);
  }
}

function manejarClicCerrarModal(event, claseModal, alCerrar) {
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");
  if (!btnCerrar) return;
  cerrarModal(claseModal, alCerrar);
}

function manejarClicModalEliminar(event) {
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");
  const btnConfirmar = event.target.closest(".btn-confirmar-eliminar");

  if (!btnCerrar && !btnConfirmar) return;

  modalEliminar.style.display = "none";

  if (resolverConfirmacionEliminar) {
    resolverConfirmacionEliminar(!!btnConfirmar);
    resolverConfirmacionEliminar = null;
  }
}

async function manejarSubmitCrear(event) {
  event.preventDefault();

  if (!usuarioSeleccionadoId) {
    mostrarMensaje("Selecciona un usuario antes de añadir un medicamento.");
    return;
  }

  const nombre = inputNombreMedicamentoCrear.value.trim();
  if (!nombre) return;

  const yaExiste = medicamentosUsuario.some(
    (m) => m.nombre.toLowerCase() === nombre.toLowerCase(),
  );
  if (yaExiste) {
    mostrarMensaje("Este medicamento ya está asignado a este usuario.");
    return;
  }

  try {
    const response = await fetch(BASE_URL + "medicamentos/crear", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idUsuario: usuarioSeleccionadoId,
        nombre,
      }),
    });

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "Error al guardar el medicamento.");
    }

    cerrarModal("modal-overlay-create", () => formCrearMedicamento.reset());
    await cargarMedicamentosUsuario();
    await cargarUsuarios();
    mostrarToast(`Se guardó "${nombre}" correctamente.`);
  } catch (error) {
    mostrarMensaje(
      error.message || "Error al guardar el medicamento.",
      "error",
    );
  }
}

async function manejarSubmitEditar(event) {
  event.preventDefault();

  if (!usuarioSeleccionadoId || medicamentoEditandoId === null) return;

  const nombre = inputNombreMedicamentoEditar.value.trim();
  if (!nombre) return;

  const yaExiste = medicamentosUsuario.some(
    (m) =>
      Number(m.idMedicamento) !== Number(medicamentoEditandoId) &&
      m.nombre.toLowerCase() === nombre.toLowerCase(),
  );

  if (yaExiste) {
    mostrarMensaje("Este medicamento ya está asignado a este usuario.");
    return;
  }

  try {
    const response = await fetch(
      BASE_URL + `medicamentos/actualizar/${medicamentoEditandoId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idUsuario: usuarioSeleccionadoId,
          nombre,
        }),
      },
    );

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(
        resultado.message || "Error al actualizar el medicamento.",
      );
    }

    cerrarModal("modal-overlay-edit", () => {
      formEditarMedicamento.reset();
      medicamentoEditandoId = null;
    });

    await cargarMedicamentosUsuario();
    mostrarToast(`Se actualizó "${nombre}" correctamente.`);
  } catch (error) {
    mostrarMensaje(
      error.message || "Error al actualizar el medicamento.",
      "error",
    );
  }
}

/* =========================================================
   Handlers — Usuarios
   ========================================================= */
function manejarClicListaUsuarios(event) {
  const boton = event.target.closest(
    ".btn-ver-medicamentos, .btn-editar, .btn-eliminar",
  );
  if (!boton) return;

  const item = boton.closest(".usuario-item");
  if (!item) return;

  const idUsuario = Number(item.dataset.id);

  if (boton.classList.contains("btn-ver-medicamentos")) {
    abrirMedicamentosDeUsuario(idUsuario);
  } else if (boton.classList.contains("btn-editar")) {
    abrirModalEditarUsuario(idUsuario);
  } else {
    confirmarEliminarUsuario(idUsuario);
  }
}

function manejarClicModalEliminarUsuario(event) {
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");
  const btnConfirmar = event.target.closest(".btn-confirmar-eliminar");

  if (!btnCerrar && !btnConfirmar) return;

  modalEliminarUsuario.style.display = "none";

  if (resolverConfirmacionEliminarUsuario) {
    resolverConfirmacionEliminarUsuario(!!btnConfirmar);
    resolverConfirmacionEliminarUsuario = null;
  }
}

async function manejarSubmitCrearUsuario(event) {
  event.preventDefault();

  const nombre = inputNombreUsuarioCrear.value.trim();
  const apellido1 = inputApellido1UsuarioCrear.value.trim();
  const apellido2 = inputApellido2UsuarioCrear.value.trim();

  if (!nombre) return;

  try {
    const response = await fetch(BASE_URL + "usuario/crear", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, apellido1, apellido2 }),
    });

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "Error al crear el usuario.");
    }

    cerrarModal("modal-overlay-usuario-create", () => formCrearUsuario.reset());
    await cargarUsuarios();

    const nombreCompleto = construirNombreUsuario({
      nombre,
      apellido1,
      apellido2,
    });
    mostrarToast(`Se registró a "${nombreCompleto}" correctamente.`);
  } catch (error) {
    mostrarMensaje(error.message || "Error al crear el usuario.", "error");
  }
}

async function manejarSubmitEditarUsuario(event) {
  event.preventDefault();

  if (usuarioEditandoId === null) return;

  const nombre = inputNombreUsuarioEditar.value.trim();
  const apellido1 = inputApellido1UsuarioEditar.value.trim();
  const apellido2 = inputApellido2UsuarioEditar.value.trim();

  if (!nombre) return;

  try {
    const response = await fetch(
      BASE_URL + `usuarios/actualizar/${usuarioEditandoId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, apellido1, apellido2 }),
      },
    );

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "Error al actualizar el usuario.");
    }

    cerrarModal("modal-overlay-usuario-edit", () => {
      formEditarUsuario.reset();
      usuarioEditandoId = null;
    });

    await cargarUsuarios();

    const nombreCompleto = construirNombreUsuario({
      nombre,
      apellido1,
      apellido2,
    });
    mostrarToast(`Se actualizó a "${nombreCompleto}" correctamente.`);
  } catch (error) {
    mostrarMensaje(error.message || "Error al actualizar el usuario.", "error");
  }
}

/* =========================================================
   Acciones — Medicamentos
   ========================================================= */
function abrirModalCrearMedicamento() {
  if (!usuarioSeleccionadoId) {
    mostrarMensaje("Seleccione un usuario antes de añadir un medicamento.");
    return;
  }

  inputNombreMedicamentoCrear.value = "";
  inputNombreMedicamentoCrear.setCustomValidity("");
  modalCrear.style.display = "flex";
  inputNombreMedicamentoCrear.focus();
}

function abrirModalEditarMedicamento(idMedicamento) {
  const medicamento = medicamentosUsuario.find(
    (m) => Number(m.idMedicamento) === Number(idMedicamento),
  );
  if (!medicamento) return;

  medicamentoEditandoId = idMedicamento;
  inputNombreMedicamentoEditar.value = medicamento.nombre;
  inputNombreMedicamentoEditar.setCustomValidity("");
  modalEditar.style.display = "flex";
  inputNombreMedicamentoEditar.focus();
}

async function confirmarEliminarMedicamento(idMedicamento) {
  const medicamento = medicamentosUsuario.find(
    (m) => Number(m.idMedicamento) === Number(idMedicamento),
  );
  if (!medicamento) return;

  mensajeEliminarMedicamento.textContent = `¿Quiere eliminar "${medicamento.nombre}" de este usuario? Esta acción no se puede revertir.`;
  modalEliminar.style.display = "flex";

  const confirmado = await new Promise((resolver) => {
    resolverConfirmacionEliminar = resolver;
  });

  if (!confirmado) return;

  try {
    const response = await fetch(BASE_URL + "medicamentos/eliminar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idUsuario: usuarioSeleccionadoId,
        idMedicamento,
      }),
    });

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "Error al eliminar el medicamento.");
    }

    await cargarMedicamentosUsuario();
    await cargarUsuarios();
    mostrarToast(`Se eliminó "${medicamento.nombre}".`);
  } catch (error) {
    mostrarMensaje(
      error.message || "Error al eliminar el medicamento.",
      "error",
    );
  }
}

/* =========================================================
   Acciones — Usuarios
   ========================================================= */
function abrirModalCrearUsuario() {
  formCrearUsuario.reset();
  inputNombreUsuarioCrear.setCustomValidity("");
  modalCrearUsuario.style.display = "flex";
  inputNombreUsuarioCrear.focus();
}

function abrirModalEditarUsuario(idUsuario) {
  const usuario = usuarios.find((u) => Number(u.idUsuario) === Number(idUsuario));
  if (!usuario) return;

  usuarioEditandoId = idUsuario;
  inputNombreUsuarioEditar.value = usuario.nombre || "";
  inputApellido1UsuarioEditar.value = usuario.apellido1 || "";
  inputApellido2UsuarioEditar.value = usuario.apellido2 || "";
  inputNombreUsuarioEditar.setCustomValidity("");
  modalEditarUsuario.style.display = "flex";
  inputNombreUsuarioEditar.focus();
}

async function abrirMedicamentosDeUsuario(idUsuario) {
  usuarioSeleccionadoId = String(idUsuario);
  selectUsuarioMedicamentos.value = usuarioSeleccionadoId;
  activarTab("medicamentos");
  await cargarMedicamentosUsuario();
}

async function confirmarEliminarUsuario(idUsuario) {
  const usuario = usuarios.find((u) => Number(u.idUsuario) === Number(idUsuario));
  if (!usuario) return;

  const nombreCompleto = construirNombreUsuario(usuario);
  const totalMeds = Number(usuario.total_medicamentos || 0);

  mensajeEliminarUsuario.textContent =
    totalMeds > 0
      ? `¿Quiere eliminar a "${nombreCompleto}"? También se quitarán sus ${totalMeds} ${totalMeds === 1 ? "medicamento asignado" : "medicamentos asignados"}. Esta acción no se puede revertir.`
      : `¿Quiere eliminar a "${nombreCompleto}"? Esta acción no se puede revertir.`;

  modalEliminarUsuario.style.display = "flex";

  const confirmado = await new Promise((resolver) => {
    resolverConfirmacionEliminarUsuario = resolver;
  });

  if (!confirmado) return;

  try {
    const response = await fetch(BASE_URL + `usuarios/eliminar/${idUsuario}`, {
      method: "POST",
    });

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "Error al eliminar el usuario.");
    }

    if (String(usuarioSeleccionadoId) === String(idUsuario)) {
      usuarioSeleccionadoId = null;
      medicamentosUsuario = [];
    }

    await cargarUsuarios();
    await cargarMedicamentosUsuario();
    mostrarToast(`Se eliminó a "${nombreCompleto}".`);
  } catch (error) {
    mostrarMensaje(error.message || "Error al eliminar el usuario.", "error");
  }
}

function cerrarModal(claseModal, alCerrar) {
  const modal = document.querySelector(`.${claseModal}`);
  if (!modal) return;

  modal.style.display = "none";

  if (typeof alCerrar === "function") {
    alCerrar();
  }
}

/* =========================================================
   Render
   ========================================================= */
async function cargarUsuarios() {
  try {
    const response = await fetch(BASE_URL + "usuarios");
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();
    usuarios = resultado.data || [];

    actualizarSelectUsuarios();
    renderizarListaUsuarios();
    tabContadorUsuarios.textContent = String(usuarios.length);
  } catch (error) {
    console.error("Error al cargar usuarios:", error);
  }
}

function actualizarSelectUsuarios() {
  const seleccionPrevia = usuarioSeleccionadoId ? String(usuarioSeleccionadoId) : "";

  selectUsuarioMedicamentos.innerHTML =
    '<option value="" disabled>Seleccione un usuario</option>';

  let seleccionSigueExistiendo = false;

  usuarios.forEach((usuario) => {
    const option = document.createElement("option");
    option.value = String(usuario.idUsuario);
    option.textContent = construirNombreUsuario(usuario);
    if (option.value === seleccionPrevia) {
      seleccionSigueExistiendo = true;
    }
    selectUsuarioMedicamentos.appendChild(option);
  });

  if (seleccionSigueExistiendo) {
    selectUsuarioMedicamentos.value = seleccionPrevia;
  } else {
    usuarioSeleccionadoId = null;
    selectUsuarioMedicamentos.selectedIndex = 0;
  }
}

function renderizarListaUsuarios() {
  listaUsuariosConfig.innerHTML = "";

  const termino = normalizarTexto(inputBuscarUsuarioConfig.value);
  const usuariosFiltrados = usuarios.filter((usuario) => {
    if (!termino) return true;
    return normalizarTexto(construirNombreUsuario(usuario)).includes(termino);
  });

  if (usuarios.length === 0) {
    listaUsuariosConfig.innerHTML =
      '<p class="mensaje-lista-vacia">No hay usuarios registrados todavía.</p>';
    actualizarContadorUsuarios(0, 0);
    return;
  }

  if (usuariosFiltrados.length === 0) {
    listaUsuariosConfig.innerHTML =
      '<p class="mensaje-lista-vacia">No se encontraron usuarios con esa búsqueda.</p>';
    actualizarContadorUsuarios(0, usuarios.length);
    return;
  }

  usuariosFiltrados.forEach((usuario) => {
    const item = document.createElement("div");
    item.className = "usuario-item";
    item.dataset.id = usuario.idUsuario;

    const apellidosTexto = [usuario.apellido1, usuario.apellido2]
      .filter(Boolean)
      .join(" ")
      .trim();
    const nombreCompleto = construirNombreUsuario(usuario);
    const color = obtenerColorUsuario(`${usuario.nombre} ${apellidosTexto}`);
    const iniciales = obtenerInicialesUsuario(usuario.nombre, apellidosTexto);
    const totalMeds = Number(usuario.total_medicamentos || 0);
    const textoMeds =
      totalMeds === 0
        ? "Sin medicamentos asignados"
        : `${totalMeds} ${totalMeds === 1 ? "medicamento asignado" : "medicamentos asignados"}`;

    item.innerHTML = `
      <div class="usuario-info">
        <div class="avatar-usuario-config" style="--avatar-bg:${color.fondo}; --avatar-color:${color.texto}; --avatar-bg-dark:${color.fondoOscuro}; --avatar-color-dark:${color.textoOscuro};">
          ${escapeHtml(iniciales)}
        </div>
        <div class="datos-usuario-config">
          <span class="nombre-usuario-config">${escapeHtml(nombreCompleto)}</span>
          <span class="meta-usuario-config">${escapeHtml(textoMeds)}</span>
        </div>
      </div>
      <div class="acciones-usuario-config">
        <button type="button" class="btn-ver-medicamentos" title="Ver medicamentos del usuario" aria-label="Ver medicamentos del usuario">
          <i class="bi bi-capsule"></i>
        </button>
        <button type="button" class="btn-editar" title="Editar usuario" aria-label="Editar usuario">
          <i class="bi bi-pencil"></i>
        </button>
        <button type="button" class="btn-eliminar" title="Eliminar usuario" aria-label="Eliminar usuario">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
    `;

    listaUsuariosConfig.appendChild(item);
  });

  actualizarContadorUsuarios(usuariosFiltrados.length, usuarios.length);
}

function actualizarContadorUsuarios(visibles, total) {
  if (visibles !== total) {
    footerTotalUsuarios.textContent = `Mostrando ${visibles} de ${total} ${total === 1 ? "usuario" : "usuarios"}`;
    return;
  }

  const texto = total === 1 ? "usuario registrado" : "usuarios registrados";
  footerTotalUsuarios.textContent = `${total} ${texto}`;
}

async function cargarMedicamentosUsuario() {
  listaMedicamentosConfig.innerHTML = "";

  if (!usuarioSeleccionadoId) {
    listaMedicamentosConfig.innerHTML =
      '<p class="mensaje-sin-seleccion">Seleccione un usuario para ver sus medicamentos.</p>';
    actualizarContador(0);
    return;
  }

  try {
    const response = await fetch(
      BASE_URL + `medicamentos/usuario/${usuarioSeleccionadoId}`,
    );
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(
        resultado.message || "No se pudieron obtener los medicamentos.",
      );
    }

    medicamentosUsuario = resultado.data || [];
    renderizarMedicamentos();
  } catch (error) {
    console.error("Error al cargar medicamentos:", error);
    medicamentosUsuario = [];
    listaMedicamentosConfig.innerHTML =
      '<p class="mensaje-lista-vacia">No se pudieron cargar los medicamentos.</p>';
    actualizarContador(0);
  }
}

function renderizarMedicamentos() {
  listaMedicamentosConfig.innerHTML = "";

  if (medicamentosUsuario.length === 0) {
    listaMedicamentosConfig.innerHTML =
      '<p class="mensaje-lista-vacia">Este usuario no tiene medicamentos asignados.</p>';
    actualizarContador(0);
    return;
  }

  medicamentosUsuario.forEach((medicamento) => {
    const item = document.createElement("div");
    item.className = "medicamento-item";
    item.dataset.id = medicamento.idMedicamento;

    item.innerHTML = `
      <div class="medicamento-info">
        <div class="avatar-medicamento">
          <i class="bi bi-capsule"></i>
        </div>
        <div class="datos-medicamento">
          <span class="nombre-medicamento-config">${escapeHtml(medicamento.nombre)}</span>
          <span class="meta-medicamento">Asignado al usuario seleccionado</span>
        </div>
      </div>
      <div class="acciones-medicamento-config">
        <button type="button" class="btn-editar" title="Editar medicamento" aria-label="Editar medicamento">
          <i class="bi bi-pencil"></i>
        </button>
        <button type="button" class="btn-eliminar" title="Eliminar medicamento" aria-label="Eliminar medicamento">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
    `;

    listaMedicamentosConfig.appendChild(item);
  });

  actualizarContador(medicamentosUsuario.length);
}

function actualizarContador(cantidad) {
  const texto =
    cantidad === 1 ? "medicamento asignado" : "medicamentos asignados";
  footerTotalMedicamentos.textContent = `${cantidad} ${texto}`;
}

/* =========================================================
   Utilidades
   ========================================================= */
function construirNombreUsuario(usuario) {
  return [usuario.nombre, usuario.apellido1, usuario.apellido2]
    .filter(Boolean)
    .join(" ")
    .trim();
}

function normalizarTexto(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function obtenerColorUsuario(textoCompleto) {
  const clave = normalizarTexto(textoCompleto).replace(/[^a-z0-9]/g, "");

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

function mostrarToast(texto) {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      toast: true,
      position: "bottom-right",
      icon: "success",
      title: texto,
      showConfirmButton: false,
      timer: 3500,
      timerProgressBar: true,
    });
  }
}

function escapeHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

init();
