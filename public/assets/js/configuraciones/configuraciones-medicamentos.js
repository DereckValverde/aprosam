/* =========================================================
   Estado
   ========================================================= */
let usuarios = [];
let medicamentosUsuario = [];
let usuarioSeleccionadoId = null;
let medicamentoEditandoId = null;
let resolverConfirmacionEliminar = null;

/* =========================================================
   Referencias al DOM
   ========================================================= */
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
}

function registrarValidacionCamposRequired() {
  const campos = document.querySelectorAll(
    ".modal-overlay-edit input[required], .modal-overlay-create input[required]",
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
   Handlers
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
   Acciones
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
    mostrarToast(`Se eliminó "${medicamento.nombre}".`);
  } catch (error) {
    mostrarMensaje(
      error.message || "Error al eliminar el medicamento.",
      "error",
    );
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

    selectUsuarioMedicamentos.innerHTML =
      '<option value="" selected disabled>Seleccione un usuario</option>';

    usuarios.forEach((usuario) => {
      const option = document.createElement("option");
      option.value = usuario.idUsuario;
      option.textContent = construirNombreUsuario(usuario);
      selectUsuarioMedicamentos.appendChild(option);
    });
  } catch (error) {
    console.error("Error al cargar usuarios:", error);
  }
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
        <button class="btn-editar" title="Editar medicamento" aria-label="Editar medicamento">
          <i class="bi bi-pencil"></i>
        </button>
        <button class="btn-eliminar" title="Eliminar medicamento" aria-label="Eliminar medicamento">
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
