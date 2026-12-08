/* =========================================================
   Estado
   ========================================================= */
var usuarioSeleccionado = null;
var medicamentosUsuario = [];

/* =========================================================
   Referencias al DOM
   ========================================================= */
const dropdown = document.getElementById("dropdown");
const listaUsuarios = document.querySelector(".lista-usuarios");
const nombreUsuario = document.querySelector(".nombre-usuario");

const inputNombreMedicamento = document.getElementById("nombreMedicamento");
const inputFechaIngreso = document.getElementById("fechaIngresoMedicamento");
const inputFechaVencimiento = document.getElementById("fechaVencimientoMedicamento");
const inputLote = document.getElementById("loteMedicamento");
const sugerenciasMedicamento = document.getElementById("sugerenciasMedicamento");

const btnAgregarALista = document.getElementById("btnAgregarALista");
const listaMedicamentosMes = document.getElementById("listaMedicamentosMes");
const estadoTablaMedicamentos = document.getElementById("estadoTablaMedicamentos");
const cajaTablaMedicamentos = document.getElementById("cajaTablaMedicamentos");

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

  inputNombreMedicamento.addEventListener("input", manejarAutocompletadoMedicamento);
  inputNombreMedicamento.addEventListener("focus", manejarAutocompletadoMedicamento);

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
function detectarUsuarioSeleccionado() {
  listaUsuarios.addEventListener("click", async (event) => {
    const cajaUsuario = event.target.closest(".caja-usuario");
    if (!cajaUsuario) return;

    const seleccionada = listaUsuarios.querySelector(".caja-usuario.seleccionada");
    if (seleccionada) {
      seleccionada.classList.remove("seleccionada");
    }

    cajaUsuario.classList.add("seleccionada");
    usuarioSeleccionado = cajaUsuario.dataset.usuarioId;

    const nombre = cajaUsuario.querySelector(".nombre").textContent;
    const apellidos = cajaUsuario.querySelector(".apellidos")?.textContent || "";
    nombreUsuario.textContent = `${nombre} ${apellidos}`.trim();

    reiniciarFichaMedicamentos();
    await cargarMedicamentosUsuario();
    actualizarVisibilidadTabla();
  });
}

function manejarAgregarALista() {
  const nombre = inputNombreMedicamento.value.trim();
  const fechaIngreso = inputFechaIngreso.value;
  const fechaVencimiento = inputFechaVencimiento.value;
  const lote = inputLote.value.trim();

  if (!usuarioSeleccionado) {
    mostrarMensaje("Selecciona un usuario antes de agregar un medicamento a la lista.");
    return;
  }

  if (!nombre || !fechaIngreso || !fechaVencimiento || !lote) {
    mostrarMensaje("Este campo es obligatorio.");
    return;
  }

  const fila = document.createElement("tr");
  fila.className = "fila-medicamento-lista";
  fila.innerHTML = `
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento" value="${escapeAttr(nombre)}" aria-label="Nombre del medicamento">
    </td>
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento input-fecha-medicamento" value="${escapeAttr(fechaIngreso)}" placeholder="dd/mm/aaaa" aria-label="Fecha de ingreso">
    </td>
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento input-fecha-medicamento" value="${escapeAttr(fechaVencimiento)}" placeholder="dd/mm/aaaa" aria-label="Fecha de vencimiento">
    </td>
    <td>
      <input type="text" class="input-tabla-medicamento input-celda-medicamento" value="${escapeAttr(lote)}" aria-label="Lote">
    </td>
    <td class="celda-acciones-medicamento">
      <button type="button" class="btn-accion-medicamento btn-eliminar-medicamento" aria-label="Quitar de la lista" title="Quitar de la lista">
        <i class="bi bi-trash" aria-hidden="true"></i>
      </button>
    </td>
  `;

  fila.querySelector(".btn-eliminar-medicamento").addEventListener("click", () => {
    fila.remove();
  });

  inicializarFlatpickrEnFila(fila);

  const filaAgregar = listaMedicamentosMes.querySelector(".fila-agregar-medicamento");
  listaMedicamentosMes.insertBefore(fila, filaAgregar);
  limpiarCamposMedicamento();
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
    medicamento.nombre.toLowerCase().includes(texto)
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

async function cargarListaUsuarios() {
  const usuarios = await obtenerListaUsuarios();

  if (!usuarios) return;

  listaUsuarios.innerHTML = "";

  usuarios.forEach((usuario) => {
    const div = document.createElement("div");
    div.className = "caja-usuario";
    div.dataset.usuarioId = usuario.idUsuario;

    const img = document.createElement("img");
    img.src = BASE_URL + "public/assets/images/logo.jpg";
    img.alt = "imagen de usuario";

    const nombreCompleto = document.createElement("div");
    nombreCompleto.className = "nombreCompleto";

    const nombre = document.createElement("span");
    nombre.className = "nombre";
    nombre.textContent = usuario.nombre;
    nombreCompleto.appendChild(nombre);

    const apellidosTexto =
      [usuario.apellido1, usuario.apellido2].filter(Boolean).join(" ").trim() ||
      (usuario.apellidos || "").trim();

    if (apellidosTexto) {
      const apellidos = document.createElement("span");
      apellidos.className = "apellidos";
      apellidos.textContent = apellidosTexto;
      nombreCompleto.appendChild(apellidos);
    }

    div.appendChild(img);
    div.appendChild(nombreCompleto);

    listaUsuarios.appendChild(div);
  });
}

function renderizarSugerencias(coincidencias, texto) {
  sugerenciasMedicamento.innerHTML = "";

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
      ocultarSugerenciasMedicamento();
    });
    sugerenciasMedicamento.appendChild(item);
  });

  sugerenciasMedicamento.classList.add("activa");
}

function ocultarSugerenciasMedicamento() {
  sugerenciasMedicamento.innerHTML = "";
  sugerenciasMedicamento.classList.remove("activa");
}

function limpiarCamposMedicamento() {
  inputNombreMedicamento.value = "";
  inputFechaIngreso.value = "";
  inputFechaVencimiento.value = "";
  inputLote.value = "";

  if (inputFechaIngreso._flatpickr) inputFechaIngreso._flatpickr.clear();
  if (inputFechaVencimiento._flatpickr) inputFechaVencimiento._flatpickr.clear();

  ocultarSugerenciasMedicamento();
  inputNombreMedicamento.focus();
}

function reiniciarFichaMedicamentos() {
  dropdown.value = "";
  limpiarCamposMedicamentoSinFoco();

  const filasAgregadas = listaMedicamentosMes.querySelectorAll("tr:not(.fila-agregar-medicamento)");
  filasAgregadas.forEach((fila) => fila.remove());
}

function limpiarCamposMedicamentoSinFoco() {
  inputNombreMedicamento.value = "";
  inputFechaIngreso.value = "";
  inputFechaVencimiento.value = "";
  inputLote.value = "";

  if (inputFechaIngreso._flatpickr) inputFechaIngreso._flatpickr.clear();
  if (inputFechaVencimiento._flatpickr) inputFechaVencimiento._flatpickr.clear();

  ocultarSugerenciasMedicamento();
}

async function cargarMedicamentosUsuario() {
  medicamentosUsuario = [];
  ocultarSugerenciasMedicamento();

  if (!usuarioSeleccionado) return;

  try {
    const response = await fetch(BASE_URL + `medicamentos/usuario/${usuarioSeleccionado}`);

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const resultado = await response.json();

    if (!resultado.success) {
      throw new Error(resultado.message || "No se pudieron obtener los medicamentos.");
    }

    medicamentosUsuario = resultado.data || [];
  } catch (error) {
    console.error("Error al cargar medicamentos del usuario:", error);
    medicamentosUsuario = [];
  }
}

function actualizarVisibilidadTabla() {
  const colaboradoraSeleccionada = dropdown.value && dropdown.value !== "";
  const puedeMostrar = Boolean(usuarioSeleccionado) && colaboradoraSeleccionada;

  estadoTablaMedicamentos.classList.toggle("oculto", puedeMostrar);
  cajaTablaMedicamentos.classList.toggle("oculto", !puedeMostrar);

  if (!puedeMostrar) {
    ocultarSugerenciasMedicamento();
  }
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
  div.textContent = texto;
  return div.innerHTML;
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
   Carga de datos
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

init();
