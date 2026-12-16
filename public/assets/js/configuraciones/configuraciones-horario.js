/* =========================================================
   Configuración
   ========================================================= */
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
let arrayListaColaboradoras = [];
let idColaboradoraEditar = null;
let resolverConfirmacionEliminar = null;

/* =========================================================
   Utilidades
   ========================================================= */
function formatearNombre(texto) {
  const valor = String(texto ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

  if (!valor) {
    return "";
  }

  return valor.charAt(0).toUpperCase() + valor.slice(1);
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

/* =========================================================
   Punto de entrada
   ========================================================= */
function init() {
  registrarEventos();
  registrarEventosModal();
  registrarEventosModalCrearColaboradora();
  registrarEventosModalEliminarColaboradora();
  registrarValidacionCamposRequired();
  mostrarColaboradoras();
  initEtiquetasHorario();
}

/* =========================================================
   Registro de eventos
   ========================================================= */
function registrarEventos() {
  //Identificar si se hizo clic en btn añadir colaboradora
  const btnAnadirColaboradora = document.querySelector(
    ".btn-anadir-nueva-colaboradora",
  );

  if (btnAnadirColaboradora) {
    btnAnadirColaboradora.addEventListener(
      "click",
      abrirModalCrearColaboradora,
    );
  }
  //Identificar si se hizo clic en btn de editar o eliminar
  const contenedorListaColaboradoras = document.querySelector(
    ".lista-colaboradoras",
  );

  if (contenedorListaColaboradoras) {
    contenedorListaColaboradoras.addEventListener(
      "click",
      manejarClicListaColaboradora,
    );
  }
}

function registrarEventosModal() {
  const modal = document.querySelector(".modal-overlay-edit");
  const formularioEditar = document.getElementById(
    "formActualizarColaboradora",
  );

  if (modal) {
    modal.addEventListener("click", manejarClicModal);
  }

  if (formularioEditar) {
    formularioEditar.addEventListener("submit", manejarSubmitModal);
  }
}

function registrarEventosModalCrearColaboradora() {
  const modal = document.querySelector(".modal-overlay-create");
  const formularioCrear = document.getElementById("formCrearColaboradora");

  if (modal) {
    modal.addEventListener("click", manejarClicModalCrearColaboradora);
  }

  if (formularioCrear) {
    formularioCrear.addEventListener("submit", manejarSubmitModalCrear);
  }
}

function registrarEventosModalEliminarColaboradora() {
  const modal = document.querySelector(".modal-overlay-eliminar");

  if (modal) {
    modal.addEventListener("click", manejarClicModalEliminarColaboradora);
  }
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

  const formularios = document.querySelectorAll(
    "#formActualizarColaboradora, #formCrearColaboradora",
  );

  formularios.forEach((formulario) => {
    formulario.addEventListener("reset", () => {
      formulario.querySelectorAll("input").forEach((campo) => {
        campo.setCustomValidity("");
      });
    });
  });
}

/* =========================================================
   Handlers
   ========================================================= */
function manejarClicListaColaboradora(event) {
  const boton = event.target.closest(".btn-editar, .btn-eliminar");

  if (!boton) return;

  const elemento = boton.closest(".colaboradora");

  if (!elemento) return;

  const id = elemento.dataset.id;

  if (boton.classList.contains("btn-editar")) {
    abrirModalEditar(id);
  } else if (boton.classList.contains("btn-eliminar")) {
    eliminarColaboladora(id);
  }
}

function manejarClicModalCrearColaboradora(event) {
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");

  if (!btnCerrar) return;

  cerrarModal("modal-overlay-create");
}

function manejarClicModal(event) {
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");

  if (!btnCerrar) return;

  cerrarModal("modal-overlay-edit");
}

function manejarClicModalEliminarColaboradora(event) {
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");
  const btnConfirmar = event.target.closest(".btn-confirmar-eliminar");

  if (!btnCerrar && !btnConfirmar) return;

  const modal = document.querySelector(".modal-overlay-eliminar");
  modal.style.display = "none";

  if (resolverConfirmacionEliminar) {
    resolverConfirmacionEliminar(!!btnConfirmar);
    resolverConfirmacionEliminar = null;
  }
}

async function manejarSubmitModal(event) {
  event.preventDefault();

  const formulario = event.target;
  const datosFormulario = new FormData(formulario);

  const nombre = formatearNombre(datosFormulario.get("nombre"));
  const apellido1 = formatearNombre(datosFormulario.get("apellido"));

  await actualizarDatosColaboradora(idColaboradoraEditar, nombre, apellido1);
}

async function manejarSubmitModalCrear(event) {
  event.preventDefault();

  const formulario = event.target;
  const datosFormulario = new FormData(formulario);

  const nombre = formatearNombre(datosFormulario.get("nombre"));
  const apellido1 = formatearNombre(datosFormulario.get("apellido"));

  await crearColaboradora(nombre, apellido1);
}

/* =========================================================
   Acciones y modales
   ========================================================= */
function abrirModalCrearColaboradora() {
  const abrirModalCrearColaboradora = document.querySelector(
    ".modal-overlay-create",
  );

  if (abrirModalCrearColaboradora) {
    abrirModalCrearColaboradora.style.display = "flex";
  }
}

function abrirModalEditar(idColaboradora) {
  //Buscar colaboradora por ID
  const colaboradora = arrayListaColaboradoras.find(
    (c) => c.idColaboradora == idColaboradora,
  );

  if (!colaboradora) return;

  //guardar ID de la colaboradora que se está editando
  idColaboradoraEditar = idColaboradora;

  const modal = document.querySelector(".modal-overlay-edit");
  const areaNombre = document.getElementById("nombre");
  const areaApellido = document.getElementById("apellido");

  //colocar datos en los inputs
  areaNombre.value = formatearNombre(colaboradora.nombre ?? "");
  areaApellido.value = formatearNombre(colaboradora.apellido1 ?? "");

  //mostrar modal
  modal.style.display = "flex";
}

function cerrarModal(nombreModal) {
  const modal = document.querySelector(`.${nombreModal}`);

  //cierra modal
  modal.style.display = "none";

  //limpia inputs
  modal.querySelector("form").reset();

  idColaboradoraEditar = null;
}

async function eliminarColaboladora(idColaboradora) {
  const colaboradora = arrayListaColaboradoras.find(
    (c) => c.idColaboradora == idColaboradora,
  );

  const nombre = formatearNombre(colaboradora?.nombre ?? "la colaboradora");

  // Esperar la confirmación del usuario
  const confirmado = await confirmarEliminado(nombre);

  if (!confirmado) {
    return;
  }

  try {
    const response = await fetch(
      BASE_URL + `colaboradoras/eliminar/${idColaboradora}`,
      {
        method: "POST",
      },
    );

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(resultado.message);
    }

    await mostrarColaboradoras();

    // Mostrar mensaje de colaboradora eliminada
    alertaColaboradoraEliminada(nombre);
  } catch (error) {
    console.error("Error al eliminar la colaboradora:", error);

    alertaErrorEliminarColaboradora(nombre);
  }
}

function confirmarEliminado(nombreColaboradora) {
  const modal = document.querySelector(".modal-overlay-eliminar");
  const mensaje = document.getElementById("mensajeEliminarColaboradora");

  mensaje.textContent = `¿Quiere eliminar a ${nombreColaboradora}? Esta acción no se puede revertir.`;
  modal.style.display = "flex";

  return new Promise((resolver) => {
    resolverConfirmacionEliminar = resolver;
  });
}

/* =========================================================
   Datos / API
   ========================================================= */
async function cargarListaColaboradoras() {
  //Consultar API
  const response = await fetch(BASE_URL + "colaboradoras");

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const resultado = await response.json();

  if (!resultado.success) {
    throw new Error("No se pudieron obtener las colaboradoras");
  }
  return resultado.data;
}

async function actualizarDatosColaboradora(id, nombre, apellido) {
  const datos = {
    nombre: nombre,
    apellido1: apellido,
  };

  try {
    const response = await fetch(BASE_URL + `colaboradoras/actualizar/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(datos),
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(resultado.message);
    }

    //Actualizar la lista de colaboradoras
    await mostrarColaboradoras();

    //cerrar Modal
    cerrarModal("modal-overlay-edit");

    //Cambiar este console.log por un alert con SweetAlert2
    alertaColaboradoraActualizada(nombre);
  } catch (error) {
    console.error("Error al actualizar colaboradora:", error);

    //cambiar por sweetAlert
    alertaErrorActualizarColaboradora(nombre);
  }
}

async function crearColaboradora(nombre, apellido1) {
  const datos = {
    nombre: nombre,
    apellido1: apellido1,
  };

  try {
    const response = await fetch(BASE_URL + "colaboradora/crear", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(datos),
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(resultado.message);
    }

    //actualizar lista colaboradoras
    await mostrarColaboradoras();

    //cerrar modal de crear
    cerrarModal("modal-overlay-create");

    alertaColaboradoraCreada(nombre);
  } catch (error) {
    console.error("Error al crear colaboradora:", error);

    alertaErrorCrearColaboradora(nombre);
  }
}

/* =========================================================
   Render
   ========================================================= */
async function mostrarColaboradoras() {
  const listaColaboradoras = document.querySelector(".lista-colaboradoras");

  try {
    //array de colaboradoras
    arrayListaColaboradoras = await cargarListaColaboradoras();

    listaColaboradoras.innerHTML = "";

    arrayListaColaboradoras.forEach((colaboradora) => {
      const nombre = formatearNombre(colaboradora.nombre);
      const apellido1 = formatearNombre(colaboradora.apellido1);
      const apellido2 = formatearNombre(colaboradora.apellido2);

      const divColaboradora = document.createElement("div");

      divColaboradora.className = "colaboradora";
      divColaboradora.dataset.id = colaboradora.idColaboradora;

      const color = obtenerColorColaboradora(colaboradora.nombre);

      divColaboradora.innerHTML = `
    <div class="colaboradora-info">
        <div
            class="avatar-colaboradora"
            style="--avatar-bg: ${color.fondo}; --avatar-color: ${color.texto}; --avatar-bg-dark: ${color.fondoOscuro}; --avatar-color-dark: ${color.textoOscuro};"
        >
            ${nombre.charAt(0)}
        </div>

        <div class="datos-colaboradora">
            <span class="nombre-colaboradora">
                ${nombre}
            </span>

            <span class="apellido-colaboradora">
                ${apellido1}
                ${apellido2}
            </span>
        </div>
    </div>

    <div class="acciones-colaboradora">
        <button class="btn-editar" title="Editar colaboradora">
            <i class="bi bi-pencil lapiz-editar-colaboradora"></i>
        </button>

        <button class="btn-eliminar" title="Eliminar colaboradora">
            <i class="bi bi-trash3 basurero-eliminar-colaboradora"></i>
        </button>
    </div>
    `;

      listaColaboradoras.appendChild(divColaboradora);
    });

    //Actualizar contador del footer
    actualizarContadorColaboradoras(arrayListaColaboradoras.length);
  } catch (error) {
    console.error(`Error al mostrar las colaboradoras: `, error);
  }
}

function actualizarContadorColaboradoras(cantidad) {
  const footer = document.querySelector(".footer-total-colaboradoras");

  if (!footer) return;

  cantidad = cantidad ?? 0;

  const texto =
    cantidad === 1 ? "colaboradora registrada" : "colaboradoras registradas";

  footer.textContent = `${cantidad} ${texto}`;
}

/* =========================================================
   Alertas
   ========================================================= */
function alertaColaboradoraEliminada(nombreColaboradora) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se eliminó a "${nombreColaboradora}".`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorEliminarColaboradora(nombreColaboradora) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `No se pudo eliminar a "${nombreColaboradora}".`,
  });
}

function alertaColaboradoraActualizada(nombreColaboradora) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se actualizó a "${nombreColaboradora}" correctamente.`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorActualizarColaboradora(nombreColaboradora) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `No se pudo actualizar a "${nombreColaboradora}".`,
  });
}

function alertaColaboradoraCreada(nombreColaboradora) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se creó correctamente a "${nombreColaboradora}".`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorCrearColaboradora(nombreColaboradora) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `Hubo un error al añadir a "${nombreColaboradora}".`,
  });
}

/* =========================================================
   CRUD de Etiquetas del horario
   ========================================================= */
const PALETA_ETIQUETAS = [
  { hex: "#2a7336", nombre: "Verde" },
  { hex: "#890f94", nombre: "Morado" },
  { hex: "#b86a00", nombre: "Ámbar" },
  { hex: "#1d4ed8", nombre: "Azul" },
  { hex: "#b91c1c", nombre: "Rojo" },
  { hex: "#0f766e", nombre: "Turquesa" },
  { hex: "#be185d", nombre: "Rosa" },
  { hex: "#4338ca", nombre: "Índigo" },
  { hex: "#7c2d12", nombre: "Terracota" },
  { hex: "#334155", nombre: "Pizarra" },
];

let arrayListaEtiquetas = [];
let idEtiquetaEditar = null;
let colorEtiquetaSeleccionado = PALETA_ETIQUETAS[0].hex;
let resolverConfirmacionEliminarEtiqueta = null;

function initEtiquetasHorario() {
  renderizarSelectorColoresEtiqueta();
  registrarEventosEtiquetas();
  mostrarEtiquetasHorario();
}

function hexARgbaSuave(hex, alpha = 0.12) {
  const limpio = String(hex ?? "#2a7336").replace("#", "");
  if (limpio.length !== 6) return `rgba(42, 115, 54, ${alpha})`;
  const r = parseInt(limpio.slice(0, 2), 16);
  const g = parseInt(limpio.slice(2, 4), 16);
  const b = parseInt(limpio.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function escapeHtmlEtiqueta(texto) {
  const div = document.createElement("div");
  div.textContent = String(texto ?? "");
  return div.innerHTML;
}

function renderizarSelectorColoresEtiqueta() {
  const contenedor = document.getElementById("selectorColoresEtiqueta");
  if (!contenedor) return;

  contenedor.innerHTML = PALETA_ETIQUETAS.map(
    (c) => `
      <button
        type="button"
        class="swatch-color-etiqueta${c.hex === colorEtiquetaSeleccionado ? " seleccionado" : ""}"
        data-color="${c.hex}"
        style="background-color: ${c.hex};"
        title="${c.nombre}"
        aria-label="${c.nombre}"
      >
        ${c.hex === colorEtiquetaSeleccionado ? '<i class="bi bi-check2"></i>' : ""}
      </button>
    `,
  ).join("");

  actualizarVistaPreviaEtiqueta();
}

function actualizarVistaPreviaEtiqueta() {
  const badge = document.getElementById("vistaPreviaEtiqueta");
  const input = document.getElementById("inputNombreEtiqueta");
  if (!badge) return;

  const texto = (input?.value || "").trim() || "ETIQUETA";
  badge.textContent = texto.toUpperCase();
  badge.style.backgroundColor = colorEtiquetaSeleccionado;
}

function registrarEventosEtiquetas() {
  const btnAnadir = document.querySelector(".btn-anadir-nueva-etiqueta");
  if (btnAnadir) {
    btnAnadir.addEventListener("click", () => abrirModalEtiqueta(null));
  }

  const lista = document.querySelector(".lista-etiquetas-config");
  if (lista) {
    lista.addEventListener("click", (event) => {
      const btn = event.target.closest(".btn-editar-etiqueta, .btn-eliminar-etiqueta");
      if (!btn) return;
      const item = btn.closest(".etiqueta-item");
      if (!item) return;

      const id = Number(item.dataset.id);
      if (btn.classList.contains("btn-editar-etiqueta")) {
        abrirModalEtiqueta(id);
      } else {
        eliminarEtiquetaHorario(id);
      }
    });
  }

  const selectorColores = document.getElementById("selectorColoresEtiqueta");
  if (selectorColores) {
    selectorColores.addEventListener("click", (event) => {
      const swatch = event.target.closest(".swatch-color-etiqueta");
      if (!swatch) return;
      colorEtiquetaSeleccionado = swatch.dataset.color || PALETA_ETIQUETAS[0].hex;
      renderizarSelectorColoresEtiqueta();
    });
  }

  const inputNombre = document.getElementById("inputNombreEtiqueta");
  if (inputNombre) {
    inputNombre.addEventListener("input", actualizarVistaPreviaEtiqueta);
  }

  const modalEtiqueta = document.querySelector(".modal-overlay-etiqueta");
  if (modalEtiqueta) {
    modalEtiqueta.addEventListener("click", (event) => {
      if (event.target.closest(".closeModal, .btn-cancelar")) {
        cerrarModalEtiqueta();
      }
    });
  }

  const formEtiqueta = document.getElementById("formEtiquetaHorario");
  if (formEtiqueta) {
    formEtiqueta.addEventListener("submit", manejarSubmitEtiqueta);
  }

  const modalEliminar = document.querySelector(".modal-overlay-eliminar-etiqueta");
  if (modalEliminar) {
    modalEliminar.addEventListener("click", (event) => {
      const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");
      const btnConfirmar = event.target.closest(".btn-confirmar-eliminar-etiqueta");
      if (!btnCerrar && !btnConfirmar) return;

      modalEliminar.style.display = "none";
      if (resolverConfirmacionEliminarEtiqueta) {
        resolverConfirmacionEliminarEtiqueta(Boolean(btnConfirmar));
        resolverConfirmacionEliminarEtiqueta = null;
      }
    });
  }
}

function abrirModalEtiqueta(id) {
  const modal = document.querySelector(".modal-overlay-etiqueta");
  const titulo = document.getElementById("tituloModalEtiqueta");
  const input = document.getElementById("inputNombreEtiqueta");
  const btnSubmit = document.getElementById("btnSubmitEtiqueta");
  if (!modal || !input) return;

  if (id !== null) {
    const etiqueta = arrayListaEtiquetas.find((e) => Number(e.idEtiqueta) === Number(id));
    if (!etiqueta) return;

    idEtiquetaEditar = Number(etiqueta.idEtiqueta);
    titulo.textContent = "Editar etiqueta";
    btnSubmit.textContent = "Guardar cambios";
    input.value = etiqueta.nombre || "";
    colorEtiquetaSeleccionado = etiqueta.color || PALETA_ETIQUETAS[0].hex;
  } else {
    idEtiquetaEditar = null;
    titulo.textContent = "Añadir etiqueta";
    btnSubmit.textContent = "Añadir etiqueta";
    input.value = "";
    colorEtiquetaSeleccionado = PALETA_ETIQUETAS[arrayListaEtiquetas.length % PALETA_ETIQUETAS.length].hex;
  }

  renderizarSelectorColoresEtiqueta();
  modal.style.display = "flex";
  input.focus();
}

function cerrarModalEtiqueta() {
  const modal = document.querySelector(".modal-overlay-etiqueta");
  if (!modal) return;
  modal.style.display = "none";
  const form = document.getElementById("formEtiquetaHorario");
  if (form) form.reset();
  idEtiquetaEditar = null;
}

async function manejarSubmitEtiqueta(event) {
  event.preventDefault();
  const input = document.getElementById("inputNombreEtiqueta");
  const nombre = (input?.value || "").trim().replace(/\s+/g, " ");
  if (!nombre) return;

  const esEdicion = idEtiquetaEditar !== null;
  const url = esEdicion
    ? `${BASE_URL}etiquetas-horario/actualizar/${idEtiquetaEditar}`
    : `${BASE_URL}etiqueta-horario/crear`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre,
        color: colorEtiquetaSeleccionado,
      }),
    });

    const resultado = await response.json();
    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "No se pudo guardar la etiqueta.");
    }

    await mostrarEtiquetasHorario();
    cerrarModalEtiqueta();

    Swal.fire({
      toast: true,
      position: "bottom-right",
      icon: "success",
      title: esEdicion
        ? `Etiqueta "${nombre}" actualizada.`
        : `Etiqueta "${nombre}" creada.`,
      showConfirmButton: false,
      timer: 3200,
      timerProgressBar: true,
    });
  } catch (error) {
    Swal.fire({
      icon: "warning",
      title: "No se pudo guardar",
      text: error.message || "Intenta de nuevo.",
      confirmButtonColor: "#2c4d79",
    });
  }
}

async function eliminarEtiquetaHorario(id) {
  const etiqueta = arrayListaEtiquetas.find((e) => Number(e.idEtiqueta) === Number(id));
  const nombre = etiqueta?.nombre || "esta etiqueta";

  const modal = document.querySelector(".modal-overlay-eliminar-etiqueta");
  const mensaje = document.getElementById("mensajeEliminarEtiqueta");
  mensaje.textContent = `¿Quiere eliminar la etiqueta "${nombre}"? Ya no aparecerá disponible en el módulo de Horario.`;
  modal.style.display = "flex";

  const confirmado = await new Promise((resolve) => {
    resolverConfirmacionEliminarEtiqueta = resolve;
  });

  if (!confirmado) return;

  try {
    const response = await fetch(`${BASE_URL}etiquetas-horario/eliminar/${id}`, {
      method: "POST",
    });
    const resultado = await response.json();
    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || "No se pudo eliminar la etiqueta.");
    }

    await mostrarEtiquetasHorario();

    Swal.fire({
      toast: true,
      position: "bottom-right",
      icon: "success",
      title: `Se eliminó la etiqueta "${nombre}".`,
      showConfirmButton: false,
      timer: 3200,
      timerProgressBar: true,
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: error.message || "No se pudo eliminar la etiqueta.",
    });
  }
}

async function mostrarEtiquetasHorario() {
  const contenedor = document.querySelector(".lista-etiquetas-config");
  if (!contenedor) return;

  try {
    const response = await fetch(`${BASE_URL}etiquetas-horario`, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const resultado = await response.json();
    if (!resultado.success || !Array.isArray(resultado.data)) {
      throw new Error("Respuesta inválida");
    }

    arrayListaEtiquetas = resultado.data;
    contenedor.innerHTML = "";

    if (arrayListaEtiquetas.length === 0) {
      contenedor.innerHTML = `<p class="mensaje-etiquetas-vacio">No hay etiquetas registradas. Añade una nueva para usarla en el calendario.</p>`;
    } else {
      arrayListaEtiquetas.forEach((etiqueta) => {
        const div = document.createElement("div");
        div.className = "etiqueta-item";
        div.dataset.id = etiqueta.idEtiqueta;
        const color = etiqueta.color || "#2a7336";
        const bg = hexARgbaSuave(color, 0.13);

        div.innerHTML = `
          <div class="etiqueta-info">
            <span
              class="etiqueta-muestra-borde"
              style="--etiqueta-color: ${escapeHtmlEtiqueta(color)}; --etiqueta-bg: ${bg};"
            >
              ${escapeHtmlEtiqueta(etiqueta.nombre)}
            </span>
            <span class="nombre-etiqueta-config">${escapeHtmlEtiqueta(etiqueta.nombre)}</span>
          </div>
          <div class="acciones-etiqueta">
            <button type="button" class="btn-editar btn-editar-etiqueta" title="Editar etiqueta">
              <i class="bi bi-pencil"></i>
            </button>
            <button type="button" class="btn-eliminar btn-eliminar-etiqueta" title="Eliminar etiqueta">
              <i class="bi bi-trash3"></i>
            </button>
          </div>
        `;
        contenedor.appendChild(div);
      });
    }

    const footer = document.querySelector(".footer-total-etiquetas");
    if (footer) {
      const n = arrayListaEtiquetas.length;
      footer.textContent = n === 1 ? "1 etiqueta registrada" : `${n} etiquetas registradas`;
    }
  } catch (error) {
    console.error("Error al cargar etiquetas del horario:", error);
  }
}

/* =========================================================
   Arranque
   ========================================================= */
init();
