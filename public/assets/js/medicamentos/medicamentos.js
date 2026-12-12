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

  const estadoVencimiento = evaluarEstadoVencimiento(fechaVencimiento);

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
      <span class="badge-estado-vencimiento"></span>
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

  actualizarBadgeVencimientoEnFila(fila, fechaVencimiento);

  fila
    .querySelector(".btn-eliminar-medicamento")
    .addEventListener("click", () => {
      fila.remove();
      actualizarEstadoBotonGuardar();
    });

  const inputVencFila = fila.querySelector(".input-fila-vencimiento");
  inputVencFila.addEventListener("change", () => {
    actualizarBadgeVencimientoEnFila(fila, inputVencFila.value.trim());
  });

  inicializarFlatpickrEnFila(fila);

  const filaAgregar = listaMedicamentosMes.querySelector(
    ".fila-agregar-medicamento",
  );
  listaMedicamentosMes.insertBefore(fila, filaAgregar);
  limpiarCamposMedicamento();
  actualizarEstadoBotonGuardar();

  if (estadoVencimiento === "vencido") {
    mostrarToastAdvertencia(
      `Atención: "${nombre}" tiene una fecha de vencimiento ya pasada.`,
    );
  }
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
        `En la fila ${i + 1} ("${nombre}"), la fecha de vencimiento no puede ser anterior a la fecha de ingreso.`,
      );
      vencimientoInput.focus();
      return;
    }

    medicamentosParaPdf.push({
      nombre,
      fechaIngreso: fechaIngresoTexto,
      fechaVencimiento: fechaVencimientoTexto,
      estadoVencimiento: evaluarEstadoVencimiento(fechaVencimientoTexto),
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

    if (typeof Swal !== "undefined") {
      Swal.fire({
        toast: true,
        position: "bottom-right",
        icon: "success",
        title: "PDF de ficha médica descargado.",
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: true,
      });
    }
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

function evaluarEstadoVencimiento(fechaTexto) {
  const fechaVenc = parsearFechaDMY(fechaTexto);
  if (!fechaVenc) return "normal";

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const diffDias = Math.ceil((fechaVenc - hoy) / (1000 * 60 * 60 * 24));

  if (diffDias < 0) return "vencido";
  if (diffDias <= 30) return "por-vencer";
  return "normal";
}

function actualizarBadgeVencimientoEnFila(fila, fechaTexto) {
  const badge = fila.querySelector(".badge-estado-vencimiento");
  if (!badge) return;

  const estado = evaluarEstadoVencimiento(fechaTexto);
  badge.classList.remove("badge-vencido", "badge-por-vencer");

  if (estado === "vencido") {
    badge.textContent = "Vencido";
    badge.classList.add("badge-vencido");
  } else if (estado === "por-vencer") {
    badge.textContent = "Por vencer";
    badge.classList.add("badge-por-vencer");
  } else {
    badge.textContent = "";
  }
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
      "Debe ser posterior al ingreso",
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
  const colaboradoraSeleccionada = Boolean(
    dropdown.value && dropdown.value !== "",
  );
  const tieneUsuario = Boolean(usuarioSeleccionado);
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
    onChange: function (selectedDates, dateStr, instance) {
      if (instance.input.classList.contains("input-fila-vencimiento")) {
        actualizarBadgeVencimientoEnFila(fila, dateStr);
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
  };

  fila.querySelectorAll(".input-fecha-medicamento").forEach((input) => {
    if (!input._flatpickr) {
      flatpickr(input, opciones);
    }
  });
}

function mostrarToastAdvertencia(texto) {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      toast: true,
      position: "bottom-right",
      icon: "warning",
      title: texto,
      showConfirmButton: false,
      timer: 4500,
      timerProgressBar: true,
    });
    return;
  }

  console.warn(texto);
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

    const tieneEtiquetaVenc =
      item.estadoVencimiento === "vencido" ||
      item.estadoVencimiento === "por-vencer";

    const altoPorNombre = lineasNombre.length * 4.8 + 5;
    const altoPorLote = lineasLote.length * 4.8 + 5;
    const altoPorVenc = tieneEtiquetaVenc ? 12.5 : altoFilaBase;
    const altoFila = Math.max(
      altoFilaBase,
      altoPorNombre,
      altoPorLote,
      altoPorVenc,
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

    // Columna 3: Fecha de vencimiento (+ estado si aplica)
    if (tieneEtiquetaVenc) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.8);
      doc.setTextColor(30, 41, 59);
      doc.text(
        item.fechaVencimiento,
        colX[2] + columnas[2].ancho / 2,
        y + altoFila / 2 - 0.8,
        { align: "center" },
      );

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.6);
      if (item.estadoVencimiento === "vencido") {
        doc.setTextColor(185, 28, 28);
        doc.text(
          "Vencido",
          colX[2] + columnas[2].ancho / 2,
          y + altoFila / 2 + 3.6,
          { align: "center" },
        );
      } else {
        doc.setTextColor(180, 83, 9);
        doc.text(
          "Por vencer",
          colX[2] + columnas[2].ancho / 2,
          y + altoFila / 2 + 3.6,
          { align: "center" },
        );
      }
    } else {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.8);
      doc.setTextColor(30, 41, 59);
      doc.text(
        item.fechaVencimiento,
        colX[2] + columnas[2].ancho / 2,
        centroY,
        { align: "center" },
      );
    }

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
