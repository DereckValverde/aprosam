/* =========================================================
   Configuración
   ========================================================= */
const COLORES_CATEGORIAS = {
  abarrotes: {
    fondo: "#fcf4d8",
    texto: "#8e571f",
    fondoOscuro: "rgba(217, 119, 6, 0.22)",
    textoOscuro: "#fcd34d",
  },
  articuloslimpieza: {
    fondo: "#ddf9f3",
    texto: "#1f6f66",
    fondoOscuro: "rgba(20, 184, 166, 0.22)",
    textoOscuro: "#5eead4",
  },
  articulospersonales: {
    fondo: "#f1edfc",
    texto: "#633eaa",
    fondoOscuro: "rgba(139, 92, 246, 0.24)",
    textoOscuro: "#c4b5fd",
  },
  carnes: {
    fondo: "#fde9eb",
    texto: "#9d374f",
    fondoOscuro: "rgba(244, 63, 94, 0.22)",
    textoOscuro: "#fda4af",
  },
  jabones: {
    fondo: "#e5faeb",
    texto: "#286e43",
    fondoOscuro: "rgba(34, 197, 94, 0.22)",
    textoOscuro: "#86efac",
  },
  verduras: {
    fondo: "#f0fada",
    texto: "#4d6b26",
    fondoOscuro: "rgba(132, 204, 22, 0.22)",
    textoOscuro: "#bef264",
  },
  lacteos: {
    fondo: "#e6f2fe",
    texto: "#1d5b96",
    fondoOscuro: "rgba(59, 130, 246, 0.22)",
    textoOscuro: "#93c5fd",
  },
  bebidas: {
    fondo: "#e0f7fa",
    texto: "#0e6b7c",
    fondoOscuro: "rgba(6, 182, 212, 0.22)",
    textoOscuro: "#67e8f9",
  },
  panaderia: {
    fondo: "#ffedd5",
    texto: "#a64b17",
    fondoOscuro: "rgba(249, 115, 22, 0.22)",
    textoOscuro: "#fdba74",
  },
  frutas: {
    fondo: "#fee2e2",
    texto: "#b4232c",
    fondoOscuro: "rgba(239, 68, 68, 0.22)",
    textoOscuro: "#fca5a5",
  },
  granos: {
    fondo: "#fef9c3",
    texto: "#856404",
    fondoOscuro: "rgba(234, 179, 8, 0.22)",
    textoOscuro: "#fde047",
  },
  congelados: {
    fondo: "#e0e7ff",
    texto: "#3730a3",
    fondoOscuro: "rgba(99, 102, 241, 0.24)",
    textoOscuro: "#a5b4fc",
  },
  condimentos: {
    fondo: "#fae8ff",
    texto: "#86198f",
    fondoOscuro: "rgba(217, 70, 239, 0.22)",
    textoOscuro: "#f0abfc",
  },
  papeleria: {
    fondo: "#e2e8f0",
    texto: "#334155",
    fondoOscuro: "rgba(148, 163, 184, 0.24)",
    textoOscuro: "#cbd5e1",
  },
  otros: {
    fondo: "#fce7f3",
    texto: "#9d174d",
    fondoOscuro: "rgba(236, 72, 153, 0.22)",
    textoOscuro: "#f9a8d4",
  },
};

/* =========================================================
   Estado
   ========================================================= */
let arrayListaCategorias = [];
let arrayListaDistribuidoras = [];
let arrayListaProductos = [];
let idCategoriaEditar = null;
let idProveedorEditar = null;
let idProductoEditar = null;
let resolverConfirmacionEliminar = null;
let resolverConfirmacionEliminarProveedor = null;
let resolverConfirmacionEliminarProducto = null;

let ordenProductos = {
  campo: "nombre_producto",
  direccion: "asc",
};

/* =========================================================
   Utilidades
   ========================================================= */
function formatearNombreCategoria(nombre) {
  const texto = String(nombre ?? "").trim();

  if (!texto) {
    return "";
  }

  let separado = texto.replace(/[_-]+/g, " ");
  let anterior;

  do {
    anterior = separado;

    separado = separado.replace(
      /([a-z0-9áéíóúñü]{2}|[A-ZÁÉÍÓÚÑÜ][a-záéíóúñü]|[A-ZÁÉÍÓÚÑÜ]{2})([A-ZÁÉÍÓÚÑÜ][a-záéíóúñü])/g,
      "$1 $2",
    );
  } while (separado !== anterior);

  separado = separado.toLowerCase().replace(/\s+/g, " ").trim();

  return separado.charAt(0).toUpperCase() + separado.slice(1);
}

function normalizarTextoBusqueda(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escapeHtml(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function obtenerColorCategoria(nombre) {
  const clave = normalizarTextoBusqueda(nombre).replace(/[^a-z0-9]/g, "");

  if (COLORES_CATEGORIAS[clave]) {
    return COLORES_CATEGORIAS[clave];
  }

  let hash = 0;
  for (const caracter of clave) {
    hash = (hash * 31 + caracter.charCodeAt(0)) % 100000;
  }

  const paleta = Object.values(COLORES_CATEGORIAS);
  return paleta[hash % paleta.length];
}

/* =========================================================
   Punto de entrada
   ========================================================= */
async function init() {
  registrarEventosTabs();
  registrarEventos();
  registrarEventosModal();
  registrarEventosModalCrearCategoria();
  registrarEventosModalEliminarCategoria();
  registrarEventosProveedores();
  registrarEventosModalesProveedor();
  registrarEventosProductos();
  registrarEventosModalesProducto();
  registrarCierreModalesConTeclado();
  registrarValidacionCamposRequired();

  await Promise.all([
    mostrarCategorias(),
    cargarYMostrarDistribuidoras(),
    mostrarProductos(),
  ]);
}

/* =========================================================
   Registro de eventos
   ========================================================= */
function registrarEventosTabs() {
  const botones = document.querySelectorAll(".tab-config-btn");
  const paneles = document.querySelectorAll(".tab-panel-config");

  if (!botones.length) return;

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const destino = boton.dataset.tab;
      if (!destino) return;

      botones.forEach((b) => {
        const activo = b === boton;
        b.classList.toggle("activa", activo);
        b.setAttribute("aria-selected", activo ? "true" : "false");
      });

      paneles.forEach((panel) => {
        panel.classList.toggle("activa", panel.dataset.panel === destino);
      });
    });
  });
}

function registrarEventos() {
  const btnAnadirCategoria = document.querySelector(
    ".btn-anadir-nueva-categoria",
  );

  if (btnAnadirCategoria) {
    btnAnadirCategoria.addEventListener("click", abrirModalCrearCategoria);
  }

  const contenedorListaCategorias = document.querySelector(".lista-categorias");

  if (contenedorListaCategorias) {
    contenedorListaCategorias.addEventListener(
      "click",
      manejarClicListaCategoria,
    );
  }
}

function registrarEventosModal() {
  const modal = document.querySelector(".modal-overlay-edit");
  const formularioEditar = document.getElementById("formActualizarCategoria");

  if (modal) {
    modal.addEventListener("click", manejarClicModal);
  }

  if (formularioEditar) {
    formularioEditar.addEventListener("submit", manejarSubmitModal);
  }
}

function registrarEventosModalCrearCategoria() {
  const modal = document.querySelector(".modal-overlay-create");
  const formularioCrear = document.getElementById("formCrearCategoria");

  if (modal) {
    modal.addEventListener("click", manejarClicModalCrearCategoria);
  }

  if (formularioCrear) {
    formularioCrear.addEventListener("submit", manejarSubmitModalCrear);
  }
}

function registrarEventosModalEliminarCategoria() {
  const modal = document.querySelector(".modal-overlay-eliminar");

  if (modal) {
    modal.addEventListener("click", manejarClicModalEliminarCategoria);
  }
}

function registrarEventosProveedores() {
  const btnAnadirProveedor = document.querySelector(
    ".btn-anadir-nuevo-proveedor",
  );

  if (btnAnadirProveedor) {
    btnAnadirProveedor.addEventListener("click", abrirModalCrearProveedor);
  }

  const listaProveedores = document.querySelector(".lista-proveedores");

  if (listaProveedores) {
    listaProveedores.addEventListener("click", manejarClicListaProveedor);
  }
}

function registrarEventosModalesProveedor() {
  const modalCrear = document.querySelector(".modal-overlay-proveedor-create");
  const formCrear = document.getElementById("formCrearProveedor");

  if (modalCrear) {
    modalCrear.addEventListener("click", (event) => {
      if (
        event.target === modalCrear ||
        event.target.closest(".closeModal, .btn-cancelar")
      ) {
        cerrarModalProveedor("modal-overlay-proveedor-create");
      }
    });
  }

  if (formCrear) {
    formCrear.addEventListener("submit", manejarSubmitCrearProveedor);
  }

  const modalEditar = document.querySelector(".modal-overlay-proveedor-edit");
  const formEditar = document.getElementById("formActualizarProveedor");

  if (modalEditar) {
    modalEditar.addEventListener("click", (event) => {
      if (
        event.target === modalEditar ||
        event.target.closest(".closeModal, .btn-cancelar")
      ) {
        cerrarModalProveedor("modal-overlay-proveedor-edit");
      }
    });
  }

  if (formEditar) {
    formEditar.addEventListener("submit", manejarSubmitEditarProveedor);
  }

  const modalEliminar = document.querySelector(
    ".modal-overlay-proveedor-eliminar",
  );

  if (modalEliminar) {
    modalEliminar.addEventListener("click", manejarClicModalEliminarProveedor);
  }
}

function registrarEventosProductos() {
  const btnAnadirProducto = document.querySelector(
    ".btn-anadir-nuevo-producto",
  );

  if (btnAnadirProducto) {
    btnAnadirProducto.addEventListener("click", abrirModalCrearProducto);
  }

  const cuerpoTabla = document.getElementById("cuerpoTablaProductosConfig");

  if (cuerpoTabla) {
    cuerpoTabla.addEventListener("click", manejarClicTablaProductos);
  }

  const inputBuscar = document.getElementById("buscarProductoConfig");
  const btnLimpiarBusqueda = document.getElementById(
    "btnLimpiarBusquedaProducto",
  );
  const filtroCat = document.getElementById("filtroCategoriaProductoConfig");
  const filtroDist = document.getElementById(
    "filtroDistribuidoraProductoConfig",
  );
  const btnLimpiarFiltros = document.getElementById(
    "btnLimpiarFiltrosProducto",
  );

  if (inputBuscar) {
    inputBuscar.addEventListener("input", () => {
      actualizarControlesFiltros();
      renderizarTablaProductos();
    });
  }

  if (btnLimpiarBusqueda && inputBuscar) {
    btnLimpiarBusqueda.addEventListener("click", () => {
      inputBuscar.value = "";
      inputBuscar.focus();
      actualizarControlesFiltros();
      renderizarTablaProductos();
    });
  }

  if (filtroCat) {
    filtroCat.addEventListener("change", () => {
      actualizarControlesFiltros();
      renderizarTablaProductos();
    });
  }

  if (filtroDist) {
    filtroDist.addEventListener("change", () => {
      actualizarControlesFiltros();
      renderizarTablaProductos();
    });
  }

  if (btnLimpiarFiltros) {
    btnLimpiarFiltros.addEventListener("click", () => {
      if (inputBuscar) inputBuscar.value = "";
      if (filtroCat) filtroCat.value = "";
      if (filtroDist) filtroDist.value = "";
      actualizarControlesFiltros();
      renderizarTablaProductos();
    });
  }

  document.querySelectorAll(".btn-orden-config").forEach((boton) => {
    boton.addEventListener("click", () => {
      const campo = boton.dataset.campo;
      if (!campo) return;

      if (ordenProductos.campo === campo) {
        ordenProductos.direccion =
          ordenProductos.direccion === "asc" ? "desc" : "asc";
      } else {
        ordenProductos.campo = campo;
        ordenProductos.direccion = "asc";
      }

      renderizarTablaProductos();
    });
  });
}

function registrarEventosModalesProducto() {
  const modalCrear = document.querySelector(".modal-overlay-producto-create");
  const formCrear = document.getElementById("formCrearProductoConfig");

  if (modalCrear) {
    modalCrear.addEventListener("click", (event) => {
      if (
        event.target === modalCrear ||
        event.target.closest(".closeModal, .btn-cancelar")
      ) {
        cerrarModalProducto("modal-overlay-producto-create");
      }
    });
  }

  if (formCrear) {
    formCrear.addEventListener("submit", manejarSubmitCrearProducto);
  }

  const modalEditar = document.querySelector(".modal-overlay-producto-edit");
  const formEditar = document.getElementById("formActualizarProductoConfig");

  if (modalEditar) {
    modalEditar.addEventListener("click", (event) => {
      if (
        event.target === modalEditar ||
        event.target.closest(".closeModal, .btn-cancelar")
      ) {
        cerrarModalProducto("modal-overlay-producto-edit");
      }
    });
  }

  if (formEditar) {
    formEditar.addEventListener("submit", manejarSubmitEditarProducto);
  }

  const modalEliminar = document.querySelector(
    ".modal-overlay-producto-eliminar",
  );

  if (modalEliminar) {
    modalEliminar.addEventListener("click", manejarClicModalEliminarProducto);
  }
}

function registrarCierreModalesConTeclado() {
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const modalCrearCat = document.querySelector(".modal-overlay-create");
    if (modalCrearCat && modalCrearCat.style.display === "flex") {
      cerrarModal("modal-overlay-create");
      return;
    }

    const modalEditarCat = document.querySelector(".modal-overlay-edit");
    if (modalEditarCat && modalEditarCat.style.display === "flex") {
      cerrarModal("modal-overlay-edit");
      return;
    }

    const modalElimCat = document.querySelector(".modal-overlay-eliminar");
    if (modalElimCat && modalElimCat.style.display === "flex") {
      modalElimCat.style.display = "none";
      if (resolverConfirmacionEliminar) {
        resolverConfirmacionEliminar(false);
        resolverConfirmacionEliminar = null;
      }
      return;
    }

    const modalCrearProd = document.querySelector(
      ".modal-overlay-producto-create",
    );
    if (modalCrearProd && modalCrearProd.style.display === "flex") {
      cerrarModalProducto("modal-overlay-producto-create");
      return;
    }

    const modalEditarProd = document.querySelector(
      ".modal-overlay-producto-edit",
    );
    if (modalEditarProd && modalEditarProd.style.display === "flex") {
      cerrarModalProducto("modal-overlay-producto-edit");
      return;
    }

    const modalElimProd = document.querySelector(
      ".modal-overlay-producto-eliminar",
    );
    if (modalElimProd && modalElimProd.style.display === "flex") {
      modalElimProd.style.display = "none";
      if (resolverConfirmacionEliminarProducto) {
        resolverConfirmacionEliminarProducto(false);
        resolverConfirmacionEliminarProducto = null;
      }
      return;
    }

    const modalCrearProv = document.querySelector(
      ".modal-overlay-proveedor-create",
    );
    if (modalCrearProv && modalCrearProv.style.display === "flex") {
      cerrarModalProveedor("modal-overlay-proveedor-create");
      return;
    }

    const modalEditarProv = document.querySelector(
      ".modal-overlay-proveedor-edit",
    );
    if (modalEditarProv && modalEditarProv.style.display === "flex") {
      cerrarModalProveedor("modal-overlay-proveedor-edit");
      return;
    }

    const modalElimProv = document.querySelector(
      ".modal-overlay-proveedor-eliminar",
    );
    if (modalElimProv && modalElimProv.style.display === "flex") {
      modalElimProv.style.display = "none";
      if (resolverConfirmacionEliminarProveedor) {
        resolverConfirmacionEliminarProveedor(false);
        resolverConfirmacionEliminarProveedor = null;
      }
    }
  });
}

function registrarValidacionCamposRequired() {
  const campos = document.querySelectorAll(
    ".modal-overlay-edit input[required], .modal-overlay-create input[required], .modal-overlay-proveedor-create input[required], .modal-overlay-proveedor-edit input[required], .modal-overlay-producto-create input[required], .modal-overlay-producto-create select[required], .modal-overlay-producto-edit input[required], .modal-overlay-producto-edit select[required]",
  );

  campos.forEach((campo) => {
    const mensaje =
      campo.tagName === "SELECT"
        ? "Seleccione una opción."
        : "Este campo es obligatorio.";

    campo.addEventListener("invalid", () => {
      if (campo.validity.valueMissing) {
        campo.setCustomValidity(mensaje);
      } else if (campo.validity.rangeUnderflow || campo.validity.stepMismatch) {
        campo.setCustomValidity("Ingrese un número entero mayor o igual a 0.");
      }
    });

    const eventoLimpiar = campo.tagName === "SELECT" ? "change" : "input";
    campo.addEventListener(eventoLimpiar, () => {
      campo.setCustomValidity("");
    });
  });

  const formularios = document.querySelectorAll(
    "#formActualizarCategoria, #formCrearCategoria, #formCrearProveedor, #formActualizarProveedor, #formCrearProductoConfig, #formActualizarProductoConfig",
  );

  formularios.forEach((formulario) => {
    formulario.addEventListener("reset", () => {
      formulario.querySelectorAll("input, select").forEach((campo) => {
        campo.setCustomValidity("");
      });
    });
  });
}

/* =========================================================
   Handlers
   ========================================================= */
function manejarClicListaCategoria(event) {
  const boton = event.target.closest(".btn-editar, .btn-eliminar");
  if (!boton) return;

  const elemento = boton.closest(".categoria");
  if (!elemento) return;

  const id = elemento.dataset.id;

  if (boton.classList.contains("btn-editar")) {
    abrirModalEditar(id);
  } else if (boton.classList.contains("btn-eliminar")) {
    eliminarCategoria(id);
  }
}

function manejarClicModalCrearCategoria(event) {
  const modal = event.currentTarget;
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");

  if (!btnCerrar && event.target !== modal) return;

  cerrarModal("modal-overlay-create");
}

function manejarClicModal(event) {
  const modal = event.currentTarget;
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");

  if (!btnCerrar && event.target !== modal) return;

  cerrarModal("modal-overlay-edit");
}

function manejarClicModalEliminarCategoria(event) {
  const modal = event.currentTarget;
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");
  const btnConfirmar = event.target.closest(".btn-confirmar-eliminar");

  if (!btnCerrar && !btnConfirmar && event.target !== modal) return;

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
  const nombre = formatearNombreCategoria(datosFormulario.get("nombre"));

  await actualizarDatosCategoria(idCategoriaEditar, nombre);
}

async function manejarSubmitModalCrear(event) {
  event.preventDefault();

  const formulario = event.target;
  const datosFormulario = new FormData(formulario);
  const nombre = formatearNombreCategoria(datosFormulario.get("nombre"));

  await crearCategoria(nombre);
}

function manejarClicListaProveedor(event) {
  const boton = event.target.closest(".btn-editar, .btn-eliminar");
  if (!boton) return;

  const elemento = boton.closest(".proveedor-item");
  if (!elemento) return;

  const id = elemento.dataset.id;

  if (boton.classList.contains("btn-editar")) {
    abrirModalEditarProveedor(id);
  } else if (boton.classList.contains("btn-eliminar")) {
    eliminarProveedor(id);
  }
}

function manejarClicModalEliminarProveedor(event) {
  const modal = event.currentTarget;
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");
  const btnConfirmar = event.target.closest(".btn-confirmar-eliminar");

  if (!btnCerrar && !btnConfirmar && event.target !== modal) return;

  modal.style.display = "none";

  if (resolverConfirmacionEliminarProveedor) {
    resolverConfirmacionEliminarProveedor(!!btnConfirmar);
    resolverConfirmacionEliminarProveedor = null;
  }
}

async function manejarSubmitCrearProveedor(event) {
  event.preventDefault();

  const datosFormulario = new FormData(event.target);
  const nombre = String(datosFormulario.get("nombre") ?? "").trim();

  if (!nombre) return;

  await crearProveedor(nombre);
}

async function manejarSubmitEditarProveedor(event) {
  event.preventDefault();

  const datosFormulario = new FormData(event.target);
  const nombre = String(datosFormulario.get("nombre") ?? "").trim();

  if (!nombre) return;

  await actualizarProveedor(idProveedorEditar, nombre);
}

function manejarClicTablaProductos(event) {
  const boton = event.target.closest(".btn-editar, .btn-eliminar");
  if (!boton) return;

  const fila = boton.closest("tr[data-id]");
  if (!fila) return;

  const id = fila.dataset.id;

  if (boton.classList.contains("btn-editar")) {
    abrirModalEditarProducto(id);
  } else if (boton.classList.contains("btn-eliminar")) {
    eliminarProducto(id);
  }
}

function manejarClicModalEliminarProducto(event) {
  const modal = event.currentTarget;
  const btnCerrar = event.target.closest(".closeModal, .btn-cancelar");
  const btnConfirmar = event.target.closest(".btn-confirmar-eliminar");

  if (!btnCerrar && !btnConfirmar && event.target !== modal) return;

  modal.style.display = "none";

  if (resolverConfirmacionEliminarProducto) {
    resolverConfirmacionEliminarProducto(!!btnConfirmar);
    resolverConfirmacionEliminarProducto = null;
  }
}

async function manejarSubmitCrearProducto(event) {
  event.preventDefault();

  const datos = leerDatosFormularioProducto(event.target);

  if (!datos) {
    alertaDatosProductoInvalidos();
    return;
  }

  await crearProducto(datos);
}

async function manejarSubmitEditarProducto(event) {
  event.preventDefault();

  const datos = leerDatosFormularioProducto(event.target);

  if (!datos) {
    alertaDatosProductoInvalidos();
    return;
  }

  await actualizarProducto(idProductoEditar, datos);
}

function leerDatosFormularioProducto(formulario) {
  const datosFormulario = new FormData(formulario);
  const nombre = String(datosFormulario.get("nombre") ?? "").trim();
  const idCategoria = Number(datosFormulario.get("idCategoria"));
  const idDistribuidora = Number(datosFormulario.get("idDistribuidora"));
  const stockIdealTexto = String(datosFormulario.get("stockIdeal") ?? "").trim();
  const stockIdeal = Number(stockIdealTexto);

  if (
    !nombre ||
    !Number.isInteger(idCategoria) ||
    idCategoria < 1 ||
    !Number.isInteger(idDistribuidora) ||
    idDistribuidora < 1 ||
    stockIdealTexto === "" ||
    !Number.isInteger(stockIdeal) ||
    stockIdeal < 0
  ) {
    return null;
  }

  return {
    nombre,
    idCategoria,
    idDistribuidora,
    stockIdeal,
  };
}

/* =========================================================
   Acciones y modales — Categorías
   ========================================================= */
function abrirModalCrearCategoria() {
  const modalCrear = document.querySelector(".modal-overlay-create");

  if (modalCrear) {
    modalCrear.style.display = "flex";
    const input = document.getElementById("categoriaCrearNombre");
    if (input) input.focus();
  }
}

function abrirModalEditar(idCategoria) {
  const categoria = arrayListaCategorias.find(
    (c) => c.idCategoria == idCategoria,
  );

  if (!categoria) return;

  idCategoriaEditar = idCategoria;

  const modal = document.querySelector(".modal-overlay-edit");
  const areaNombre = document.getElementById("categoriaEditarNombre");

  areaNombre.value = formatearNombreCategoria(categoria.nombre_categoria ?? "");
  modal.style.display = "flex";
  areaNombre.focus();
}

function cerrarModal(nombreModal) {
  const modal = document.querySelector(`.${nombreModal}`);

  modal.style.display = "none";
  modal.querySelector("form").reset();
  idCategoriaEditar = null;
}

async function eliminarCategoria(idCategoria) {
  const categoria = arrayListaCategorias.find(
    (c) => c.idCategoria == idCategoria,
  );

  const nombre = formatearNombreCategoria(
    categoria?.nombre_categoria ?? "la categoría",
  );

  const confirmado = await confirmarEliminado(nombre);
  if (!confirmado) return;

  try {
    const response = await fetch(
      BASE_URL + `categorias/eliminar/${idCategoria}`,
      { method: "POST" },
    );

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(resultado.message);
    }

    await mostrarCategorias();
    alertaCategoriaEliminada(nombre);
  } catch (error) {
    console.error("Error al eliminar la categoría:", error);
    alertaErrorEliminarCategoria(nombre);
  }
}

function confirmarEliminado(nombreCategoria) {
  const modal = document.querySelector(".modal-overlay-eliminar");
  const mensaje = document.getElementById("mensajeEliminarCategoria");

  mensaje.textContent = `¿Quiere eliminar la categoría "${formatearNombreCategoria(nombreCategoria)}"? Esta acción no se puede revertir.`;
  modal.style.display = "flex";

  return new Promise((resolver) => {
    resolverConfirmacionEliminar = resolver;
  });
}

/* =========================================================
   Acciones y modales — Proveedores
   ========================================================= */
function abrirModalCrearProveedor() {
  const modal = document.querySelector(".modal-overlay-proveedor-create");
  if (!modal) return;

  modal.style.display = "flex";
  const input = document.getElementById("proveedorCrearNombre");
  if (input) input.focus();
}

function abrirModalEditarProveedor(idProveedor) {
  const proveedor = arrayListaDistribuidoras.find(
    (d) => d.idDistribuidora == idProveedor,
  );

  if (!proveedor) return;

  idProveedorEditar = proveedor.idDistribuidora;

  const modal = document.querySelector(".modal-overlay-proveedor-edit");
  const input = document.getElementById("proveedorEditarNombre");

  input.value = proveedor.nombre_distribuidora ?? "";
  modal.style.display = "flex";
  input.focus();
}

function cerrarModalProveedor(claseModal) {
  const modal = document.querySelector(`.${claseModal}`);
  if (!modal) return;

  modal.style.display = "none";
  const form = modal.querySelector("form");
  if (form) form.reset();

  if (claseModal === "modal-overlay-proveedor-edit") {
    idProveedorEditar = null;
  }
}

async function eliminarProveedor(idProveedor) {
  const proveedor = arrayListaDistribuidoras.find(
    (d) => d.idDistribuidora == idProveedor,
  );

  const nombre = proveedor?.nombre_distribuidora ?? "el proveedor";
  const confirmado = await confirmarEliminadoProveedor(nombre);
  if (!confirmado) return;

  try {
    const response = await fetch(
      BASE_URL + `distribuidoras/eliminar/${idProveedor}`,
      { method: "POST" },
    );

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || `Error HTTP: ${response.status}`);
    }

    await cargarYMostrarDistribuidoras();
    alertaProveedorEliminado(nombre);
  } catch (error) {
    console.error("Error al eliminar proveedor:", error);
    alertaErrorEliminarProveedor(nombre, error.message);
  }
}

function confirmarEliminadoProveedor(nombreProveedor) {
  const modal = document.querySelector(".modal-overlay-proveedor-eliminar");
  const mensaje = document.getElementById("mensajeEliminarProveedor");

  mensaje.textContent = `¿Quiere eliminar el proveedor "${nombreProveedor}"? Esta acción no se puede revertir.`;
  modal.style.display = "flex";

  return new Promise((resolver) => {
    resolverConfirmacionEliminarProveedor = resolver;
  });
}

/* =========================================================
   Acciones y modales — Productos
   ========================================================= */
function abrirModalCrearProducto() {
  poblarSelectsProducto();

  const modal = document.querySelector(".modal-overlay-producto-create");
  if (!modal) return;

  // Preseleccionar categoría o proveedor si están activos en los filtros
  const filtroCat = document.getElementById("filtroCategoriaProductoConfig");
  const filtroDist = document.getElementById(
    "filtroDistribuidoraProductoConfig",
  );
  if (filtroCat && filtroCat.value) {
    document.getElementById("productoCrearCategoria").value = filtroCat.value;
  }
  if (filtroDist && filtroDist.value) {
    document.getElementById("productoCrearDistribuidora").value =
      filtroDist.value;
  }

  modal.style.display = "flex";
  document.getElementById("productoCrearNombre").focus();
}

function abrirModalEditarProducto(idProducto) {
  const producto = arrayListaProductos.find(
    (p) => p.idProducto == idProducto,
  );

  if (!producto) return;

  poblarSelectsProducto();
  idProductoEditar = producto.idProducto;

  const modal = document.querySelector(".modal-overlay-producto-edit");
  document.getElementById("productoEditarNombre").value =
    producto.nombre_producto ?? "";
  document.getElementById("productoEditarCategoria").value = String(
    producto.idCategoria ?? "",
  );
  document.getElementById("productoEditarDistribuidora").value = String(
    producto.idDistribuidora ?? "",
  );
  document.getElementById("productoEditarStockIdeal").value = String(
    producto.stock_ideal ?? 0,
  );

  modal.style.display = "flex";
  document.getElementById("productoEditarNombre").focus();
}

function cerrarModalProducto(claseModal) {
  const modal = document.querySelector(`.${claseModal}`);
  if (!modal) return;

  modal.style.display = "none";
  const form = modal.querySelector("form");
  if (form) form.reset();

  if (claseModal === "modal-overlay-producto-edit") {
    idProductoEditar = null;
  }
}

async function eliminarProducto(idProducto) {
  const producto = arrayListaProductos.find(
    (p) => p.idProducto == idProducto,
  );

  const nombre = producto?.nombre_producto ?? "el producto";
  const detalle = producto
    ? ` (${producto.nombre_categoria} · ${producto.nombre_distribuidora})`
    : "";

  const confirmado = await confirmarEliminadoProducto(nombre, detalle);
  if (!confirmado) return;

  try {
    const response = await fetch(
      BASE_URL + `productos/eliminar/${idProducto}`,
      { method: "POST" },
    );

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(resultado.message);
    }

    await mostrarProductos();
    alertaProductoEliminado(nombre);
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    alertaErrorEliminarProducto(nombre);
  }
}

function confirmarEliminadoProducto(nombreProducto, detalle = "") {
  const modal = document.querySelector(".modal-overlay-producto-eliminar");
  const mensaje = document.getElementById("mensajeEliminarProductoConfig");

  mensaje.textContent = `¿Quiere eliminar el producto "${nombreProducto}"${detalle}? Esta acción no se puede revertir.`;
  modal.style.display = "flex";

  return new Promise((resolver) => {
    resolverConfirmacionEliminarProducto = resolver;
  });
}

/* =========================================================
   Datos / API
   ========================================================= */
async function cargarListaCategorias() {
  const response = await fetch(BASE_URL + "categorias");

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const resultado = await response.json();

  if (!resultado.success) {
    throw new Error("No se pudieron obtener las categorías");
  }
  return resultado.data;
}

async function cargarListaDistribuidoras() {
  const response = await fetch(BASE_URL + "distribuidoras");

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const resultado = await response.json();

  if (!resultado.success) {
    throw new Error("No se pudieron obtener los proveedores");
  }

  return resultado.data;
}

async function cargarListaProductos() {
  const response = await fetch(BASE_URL + "productos");

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const resultado = await response.json();

  if (!resultado.success) {
    throw new Error("No se pudieron obtener los productos");
  }

  return resultado.data;
}

async function actualizarDatosCategoria(id, nombre) {
  try {
    const response = await fetch(BASE_URL + `categorias/actualizar/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre }),
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(resultado.message);
    }

    await Promise.all([mostrarCategorias(), mostrarProductos()]);
    cerrarModal("modal-overlay-edit");
    alertaCategoriaActualizada(nombre);
  } catch (error) {
    console.error("Error al actualizar categoría:", error);
    alertaErrorActualizarCategoria(nombre);
  }
}

async function crearCategoria(nombre) {
  try {
    const response = await fetch(BASE_URL + "categoria/crear", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre }),
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(resultado.message);
    }

    await mostrarCategorias();
    cerrarModal("modal-overlay-create");
    alertaCategoriaCreada(nombre);
  } catch (error) {
    console.error("Error al crear categoría:", error);
    alertaErrorCrearCategoria(nombre);
  }
}

async function crearProveedor(nombre) {
  try {
    const response = await fetch(BASE_URL + "distribuidora/crear", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre }),
    });

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || `Error HTTP: ${response.status}`);
    }

    await cargarYMostrarDistribuidoras();
    cerrarModalProveedor("modal-overlay-proveedor-create");
    alertaProveedorCreado(nombre);
  } catch (error) {
    console.error("Error al crear proveedor:", error);
    alertaErrorCrearProveedor(nombre);
  }
}

async function actualizarProveedor(id, nombre) {
  try {
    const response = await fetch(BASE_URL + `distribuidoras/actualizar/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre }),
    });

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || `Error HTTP: ${response.status}`);
    }

    await Promise.all([cargarYMostrarDistribuidoras(), mostrarProductos()]);
    cerrarModalProveedor("modal-overlay-proveedor-edit");
    alertaProveedorActualizado(nombre);
  } catch (error) {
    console.error("Error al actualizar proveedor:", error);
    alertaErrorActualizarProveedor(nombre);
  }
}

async function crearProducto(datos) {
  try {
    const response = await fetch(BASE_URL + "producto/crear", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || `Error HTTP: ${response.status}`);
    }

    await mostrarProductos();
    cerrarModalProducto("modal-overlay-producto-create");
    alertaProductoCreado(datos.nombre);
  } catch (error) {
    console.error("Error al crear producto:", error);
    alertaErrorCrearProducto(datos.nombre);
  }
}

async function actualizarProducto(id, datos) {
  try {
    const response = await fetch(BASE_URL + `productos/actualizar/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });

    const resultado = await response.json();

    if (!response.ok || !resultado.success) {
      throw new Error(resultado.message || `Error HTTP: ${response.status}`);
    }

    await mostrarProductos();
    cerrarModalProducto("modal-overlay-producto-edit");
    alertaProductoActualizado(datos.nombre);
  } catch (error) {
    console.error("Error al actualizar producto:", error);
    alertaErrorActualizarProducto(datos.nombre);
  }
}

/* =========================================================
   Render
   ========================================================= */
async function mostrarCategorias() {
  const listaCategorias = document.querySelector(".lista-categorias");

  try {
    arrayListaCategorias = (await cargarListaCategorias()).map((categoria) => ({
      ...categoria,
      nombre_categoria: formatearNombreCategoria(categoria.nombre_categoria),
    }));

    listaCategorias.innerHTML = "";

    arrayListaCategorias.forEach((categoria) => {
      const divCategoria = document.createElement("div");

      divCategoria.className = "categoria";
      divCategoria.dataset.id = categoria.idCategoria;

      const nombreSeguro = escapeHtml(categoria.nombre_categoria);
      const inicial = escapeHtml(
        categoria.nombre_categoria?.charAt(0).toUpperCase() ?? "",
      );
      const color = obtenerColorCategoria(categoria.nombre_categoria);

      divCategoria.innerHTML = `
    <div class="categoria-info">
        <div
            class="avatar-categoria"
            style="--cat-bg: ${color.fondo}; --cat-color: ${color.texto}; --cat-bg-dark: ${color.fondoOscuro}; --cat-color-dark: ${color.textoOscuro};"
        >
            ${inicial}
        </div>

        <div class="datos-categoria">
            <span class="nombre-categoria" title="${nombreSeguro}">
                ${nombreSeguro}
            </span>
        </div>
    </div>

    <div class="acciones-categoria">
        <button type="button" class="btn-editar" title="Editar categoría">
            <i class="bi bi-pencil lapiz-editar-categoria"></i>
        </button>

        <button type="button" class="btn-eliminar" title="Eliminar categoría">
            <i class="bi bi-trash3 basurero-eliminar-categoria"></i>
        </button>
    </div>
    `;

      listaCategorias.appendChild(divCategoria);
    });

    actualizarContadorCategorias(arrayListaCategorias.length);
    poblarSelectsProducto();
  } catch (error) {
    console.error("Error al mostrar las categorías:", error);
  }
}

async function cargarYMostrarDistribuidoras() {
  const listaProveedores = document.querySelector(".lista-proveedores");

  try {
    arrayListaDistribuidoras = await cargarListaDistribuidoras();

    if (listaProveedores) {
      listaProveedores.innerHTML = "";

      arrayListaDistribuidoras.forEach((proveedor) => {
        const divProveedor = document.createElement("div");
        divProveedor.className = "proveedor-item";
        divProveedor.dataset.id = proveedor.idDistribuidora;

        const nombreSeguro = escapeHtml(proveedor.nombre_distribuidora);
        const inicial = escapeHtml(
          String(proveedor.nombre_distribuidora ?? "")
            .trim()
            .charAt(0)
            .toUpperCase() || "P",
        );

        divProveedor.innerHTML = `
      <div class="proveedor-info">
          <div class="avatar-proveedor">
              ${inicial}
          </div>

          <div class="datos-proveedor">
              <span class="nombre-proveedor" title="${nombreSeguro}">
                  ${nombreSeguro}
              </span>
          </div>
      </div>

      <div class="acciones-proveedor">
          <button type="button" class="btn-editar" title="Editar proveedor">
              <i class="bi bi-pencil"></i>
          </button>

          <button type="button" class="btn-eliminar" title="Eliminar proveedor">
              <i class="bi bi-trash3"></i>
          </button>
      </div>
      `;

        listaProveedores.appendChild(divProveedor);
      });
    }

    actualizarContadorProveedores(arrayListaDistribuidoras.length);
    poblarSelectsProducto();
  } catch (error) {
    console.error("Error al cargar los proveedores:", error);
  }
}

async function mostrarProductos() {
  try {
    arrayListaProductos = (await cargarListaProductos()).map((producto) => ({
      ...producto,
      nombre_categoria: formatearNombreCategoria(producto.nombre_categoria),
    }));

    actualizarControlesFiltros();
    renderizarTablaProductos();
  } catch (error) {
    console.error("Error al mostrar los productos:", error);
  }
}

function actualizarControlesFiltros() {
  const inputBuscar = document.getElementById("buscarProductoConfig");
  const btnLimpiarBusqueda = document.getElementById(
    "btnLimpiarBusquedaProducto",
  );
  const filtroCat = document.getElementById("filtroCategoriaProductoConfig");
  const filtroDist = document.getElementById(
    "filtroDistribuidoraProductoConfig",
  );
  const btnLimpiarFiltros = document.getElementById(
    "btnLimpiarFiltrosProducto",
  );

  const tieneBusqueda = Boolean(inputBuscar && inputBuscar.value.trim());
  const tieneFiltros =
    tieneBusqueda ||
    Boolean(filtroCat && filtroCat.value) ||
    Boolean(filtroDist && filtroDist.value);

  if (btnLimpiarBusqueda) {
    btnLimpiarBusqueda.classList.toggle("oculto", !tieneBusqueda);
  }

  if (btnLimpiarFiltros) {
    btnLimpiarFiltros.classList.toggle("oculto", !tieneFiltros);
  }
}

function obtenerProductosFiltradosYOrdenados() {
  const termino = normalizarTextoBusqueda(
    document.getElementById("buscarProductoConfig")?.value ?? "",
  );
  const idCategoria =
    document.getElementById("filtroCategoriaProductoConfig")?.value ?? "";
  const idDistribuidora =
    document.getElementById("filtroDistribuidoraProductoConfig")?.value ?? "";

  const filtrados = arrayListaProductos.filter((producto) => {
    if (idCategoria && String(producto.idCategoria) !== idCategoria) {
      return false;
    }

    if (
      idDistribuidora &&
      String(producto.idDistribuidora) !== idDistribuidora
    ) {
      return false;
    }

    if (termino) {
      const texto = normalizarTextoBusqueda(
        `${producto.nombre_producto} ${producto.nombre_categoria} ${producto.nombre_distribuidora}`,
      );
      if (!texto.includes(termino)) {
        return false;
      }
    }

    return true;
  });

  const { campo, direccion } = ordenProductos;
  const factor = direccion === "asc" ? 1 : -1;

  return filtrados.sort((a, b) => {
    if (campo === "stock_actual" || campo === "stock_ideal") {
      const numA = Number(a[campo] ?? 0);
      const numB = Number(b[campo] ?? 0);
      if (numA !== numB) return (numA - numB) * factor;
    } else {
      const strA = String(a[campo] ?? "");
      const strB = String(b[campo] ?? "");
      const cmp = strA.localeCompare(strB, "es", { sensitivity: "base" });
      if (cmp !== 0) return cmp * factor;
    }

    return String(a.nombre_producto ?? "").localeCompare(
      String(b.nombre_producto ?? ""),
      "es",
      { sensitivity: "base" },
    );
  });
}

function actualizarIndicadoresOrden() {
  document.querySelectorAll(".btn-orden-config").forEach((boton) => {
    const icono = boton.querySelector(".icono-orden-config");
    if (!icono) return;

    if (boton.dataset.campo === ordenProductos.campo) {
      icono.textContent = ordenProductos.direccion === "asc" ? "↑" : "↓";
    } else {
      icono.textContent = "";
    }
  });
}

function renderizarTablaProductos() {
  const cuerpo = document.getElementById("cuerpoTablaProductosConfig");
  if (!cuerpo) return;

  const productos = obtenerProductosFiltradosYOrdenados();
  actualizarIndicadoresOrden();

  cuerpo.innerHTML = "";

  if (productos.length === 0) {
    const tr = document.createElement("tr");
    tr.className = "fila-vacia-config";
    const hayFiltro =
      Boolean(document.getElementById("buscarProductoConfig")?.value.trim()) ||
      Boolean(
        document.getElementById("filtroCategoriaProductoConfig")?.value,
      ) ||
      Boolean(
        document.getElementById("filtroDistribuidoraProductoConfig")?.value,
      );

    tr.innerHTML = `<td colspan="5">${
      hayFiltro
        ? "No hay productos que coincidan con los filtros seleccionados."
        : "No hay productos registrados todavía."
    }</td>`;
    cuerpo.appendChild(tr);
  } else {
    productos.forEach((producto) => {
      const tr = document.createElement("tr");
      tr.dataset.id = producto.idProducto;

      const nombreSeguro = escapeHtml(producto.nombre_producto);
      const categoriaSegura = escapeHtml(producto.nombre_categoria);
      const proveedorSeguro = escapeHtml(producto.nombre_distribuidora);
      const stockIdeal = Number(producto.stock_ideal ?? 0);
      const color = obtenerColorCategoria(producto.nombre_categoria);

      tr.innerHTML = `
        <td class="celda-nombre-producto">${nombreSeguro}</td>
        <td class="centrado">
          <span
            class="pill-categoria-config"
            style="--cat-bg: ${color.fondo}; --cat-color: ${color.texto}; --cat-bg-dark: ${color.fondoOscuro}; --cat-color-dark: ${color.textoOscuro};"
          >${categoriaSegura}</span>
        </td>
        <td class="centrado">${proveedorSeguro}</td>
        <td class="centrado celda-ideal-config">${stockIdeal}</td>
        <td class="centrado">
          <div class="acciones-producto">
            <button type="button" class="btn-editar" title="Editar producto">
              <i class="bi bi-pencil"></i>
            </button>
            <button type="button" class="btn-eliminar" title="Eliminar producto">
              <i class="bi bi-trash3"></i>
            </button>
          </div>
        </td>
      `;

      cuerpo.appendChild(tr);
    });
  }

  actualizarContadorProductos(productos.length, arrayListaProductos.length);
}

function poblarSelectsProducto() {
  const selectsCategoriaModal = [
    document.getElementById("productoCrearCategoria"),
    document.getElementById("productoEditarCategoria"),
  ];

  selectsCategoriaModal.forEach((select) => {
    if (!select) return;
    const valorPrevio = select.value;
    select.innerHTML =
      '<option value="" selected disabled>Seleccione una categoría</option>';

    arrayListaCategorias.forEach((categoria) => {
      const option = document.createElement("option");
      option.value = String(categoria.idCategoria);
      option.textContent = categoria.nombre_categoria;
      select.appendChild(option);
    });

    if (valorPrevio) {
      select.value = valorPrevio;
    }
  });

  const filtroCat = document.getElementById("filtroCategoriaProductoConfig");
  if (filtroCat) {
    const valorPrevio = filtroCat.value;
    filtroCat.innerHTML = '<option value="">Todas las categorías</option>';

    arrayListaCategorias.forEach((categoria) => {
      const option = document.createElement("option");
      option.value = String(categoria.idCategoria);
      option.textContent = categoria.nombre_categoria;
      filtroCat.appendChild(option);
    });

    filtroCat.value = arrayListaCategorias.some(
      (c) => String(c.idCategoria) === valorPrevio,
    )
      ? valorPrevio
      : "";
  }

  const selectsDistribuidoraModal = [
    document.getElementById("productoCrearDistribuidora"),
    document.getElementById("productoEditarDistribuidora"),
  ];

  selectsDistribuidoraModal.forEach((select) => {
    if (!select) return;
    const valorPrevio = select.value;
    select.innerHTML =
      '<option value="" selected disabled>Seleccione un proveedor</option>';

    arrayListaDistribuidoras.forEach((distribuidora) => {
      const option = document.createElement("option");
      option.value = String(distribuidora.idDistribuidora);
      option.textContent = distribuidora.nombre_distribuidora;
      select.appendChild(option);
    });

    if (valorPrevio) {
      select.value = valorPrevio;
    }
  });

  const filtroDist = document.getElementById(
    "filtroDistribuidoraProductoConfig",
  );
  if (filtroDist) {
    const valorPrevio = filtroDist.value;
    filtroDist.innerHTML = '<option value="">Todos los proveedores</option>';

    arrayListaDistribuidoras.forEach((distribuidora) => {
      const option = document.createElement("option");
      option.value = String(distribuidora.idDistribuidora);
      option.textContent = distribuidora.nombre_distribuidora;
      filtroDist.appendChild(option);
    });

    filtroDist.value = arrayListaDistribuidoras.some(
      (d) => String(d.idDistribuidora) === valorPrevio,
    )
      ? valorPrevio
      : "";
  }
}

function actualizarContadorCategorias(cantidad) {
  const footer = document.querySelector(".footer-total-categorias");
  if (footer) {
    cantidad = cantidad ?? 0;
    const texto =
      cantidad === 1 ? "categoría registrada" : "categorías registradas";
    footer.textContent = `${cantidad} ${texto}`;
  }
  actualizarContadorTabCatalogos();
}

function actualizarContadorProveedores(cantidad) {
  const footer = document.querySelector(".footer-total-proveedores");
  if (footer) {
    cantidad = cantidad ?? 0;
    const texto =
      cantidad === 1 ? "proveedor registrado" : "proveedores registrados";
    footer.textContent = `${cantidad} ${texto}`;
  }
  actualizarContadorTabCatalogos();
}

function actualizarContadorTabCatalogos() {
  const badge = document.getElementById("tabContadorCatalogos");
  if (!badge) return;

  badge.textContent = String(
    arrayListaCategorias.length + arrayListaDistribuidoras.length,
  );
}

function actualizarContadorProductos(visibles, total) {
  const footer = document.querySelector(".footer-total-productos");
  const badge = document.getElementById("tabContadorProductos");
  const cantTotal = total ?? 0;
  const cantVisibles = visibles ?? 0;

  if (badge) {
    badge.textContent = String(cantTotal);
  }

  if (!footer) return;

  if (cantVisibles !== cantTotal) {
    footer.textContent = `Mostrando ${cantVisibles} de ${cantTotal} productos`;
    return;
  }

  const texto =
    cantTotal === 1 ? "producto registrado" : "productos registrados";

  footer.textContent = `${cantTotal} ${texto}`;
}

/* =========================================================
   Alertas
   ========================================================= */
function alertaCategoriaEliminada(nombreCategoria) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se eliminó la categoría "${nombreCategoria}".`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorEliminarCategoria(nombreCategoria) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `No se pudo eliminar la categoría "${nombreCategoria}".`,
  });
}

function alertaCategoriaActualizada(nombreCategoria) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se actualizó la categoría "${nombreCategoria}" correctamente.`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorActualizarCategoria(nombreCategoria) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `No se pudo actualizar la categoría "${nombreCategoria}".`,
  });
}

function alertaCategoriaCreada(nombreCategoria) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se creó correctamente la categoría "${nombreCategoria}".`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorCrearCategoria(nombreCategoria) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `Hubo un error al añadir la categoría "${nombreCategoria}".`,
  });
}

function alertaProductoCreado(nombreProducto) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se creó el producto "${nombreProducto}".`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorCrearProducto(nombreProducto) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `No se pudo crear el producto "${nombreProducto}".`,
  });
}

function alertaProductoActualizado(nombreProducto) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se actualizó el producto "${nombreProducto}" correctamente.`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorActualizarProducto(nombreProducto) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `No se pudo actualizar el producto "${nombreProducto}".`,
  });
}

function alertaProductoEliminado(nombreProducto) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se eliminó el producto "${nombreProducto}".`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorEliminarProducto(nombreProducto) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `No se pudo eliminar el producto "${nombreProducto}".`,
  });
}

function alertaDatosProductoInvalidos() {
  Swal.fire({
    icon: "warning",
    title: "Datos incompletos",
    text: "Verifique el nombre, categoría, proveedor y existencias ideales del producto.",
  });
}

function alertaProveedorCreado(nombreProveedor) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se creó el proveedor "${nombreProveedor}".`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorCrearProveedor(nombreProveedor) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `No se pudo añadir el proveedor "${nombreProveedor}".`,
  });
}

function alertaProveedorActualizado(nombreProveedor) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se actualizó el proveedor "${nombreProveedor}" correctamente.`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorActualizarProveedor(nombreProveedor) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: `No se pudo actualizar el proveedor "${nombreProveedor}".`,
  });
}

function alertaProveedorEliminado(nombreProveedor) {
  Swal.fire({
    toast: true,
    position: "bottom-right",
    icon: "success",
    title: `Se eliminó el proveedor "${nombreProveedor}".`,
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
  });
}

function alertaErrorEliminarProveedor(nombreProveedor, detalle = "") {
  Swal.fire({
    icon: "error",
    title: "No se pudo eliminar",
    text:
      detalle ||
      `No se pudo eliminar el proveedor "${nombreProveedor}".`,
  });
}

/* =========================================================
   Arranque
   ========================================================= */
init();
