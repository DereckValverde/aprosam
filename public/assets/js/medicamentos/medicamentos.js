/* =========================================================
   Estado
   ========================================================= */
var usuarioSeleccionado = null;

/* =========================================================
   Referencias al DOM
   ========================================================= */
const dropdown = document.getElementById("dropdown");
const btnAniadirMedicamento = document.getElementById("btnAniadirMedicamento");
const nombreUsuario = document.querySelector(".nombre-usuario");
const listaUsuarios = document.querySelector(".lista-usuarios");

/* =========================================================
   Punto de entrada
   ========================================================= */
function init() {
  registrarEventos();
  inicializarCamposFecha();
  cargarDropdownColaboradoras();
  cargarListaUsuarios();
}

/* =========================================================
   Registro de eventos
   ========================================================= */
function registrarEventos() {
  btnAniadirMedicamento.addEventListener("click", manejarAnadirMedicamento);

  detectarUsuarioSeleccionado();
}

/* =========================================================
   Handlers
   ========================================================= */
/* =========================================================
   Acciones
   ========================================================= */
function manejarAnadirMedicamento() {
  //tomar valores de inputs
  const nombre = document.getElementById("nombreMedicamento").value.trim();
  const fechaIngreso = document.getElementById("fechaIngresoMedicamento").value;
  const fechaVencimiento = document.getElementById(
    "fechaVencimientoMedicamento",
  ).value;
  const lote = document.getElementById("loteMedicamento").value.trim();

  if (!nombre || !fechaIngreso || !fechaVencimiento || !lote) {
    //mensaje de faltan campos por rellenar
    console.log("Faltan campos por rellenar");

    return;
  }

  console.log("Medicamento añadido");
}

function detectarUsuarioSeleccionado() {
  listaUsuarios.addEventListener("click", (event) => {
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

    const nombreCompleto = `${nombre} ${apellidos}`.trim();

    nombreUsuario.textContent = nombreCompleto;
  });
}
/* =========================================================
   Render
   ========================================================= */
async function cargarDropdownColaboradoras() {
  const listaColaboradoras = await obtenerListaColaboradoras();

  listaColaboradoras.forEach((colaboradora) => {
    const option = document.createElement("option");

    option.value = colaboradora.nombre;
    option.textContent = colaboradora.nombre;

    dropdown.appendChild(option);
  });
}

async function cargarListaUsuarios() {
  const listaUsuarios = document.querySelector(".lista-usuarios");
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
