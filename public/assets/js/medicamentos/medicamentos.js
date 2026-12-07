/* =========================================================
   Referencias al DOM
   ========================================================= */
const dropdown = document.getElementById("dropdown");
const btnAniadirMedicamento = document.getElementById("btnAniadirMedicamento");

/* =========================================================
   Punto de entrada
   ========================================================= */
function init() {
  registrarEventos();
  inicializarCamposFecha();
  cargarDropdownColaboradoras();
}

/* =========================================================
   Registro de eventos
   ========================================================= */
function registrarEventos() {
  btnAniadirMedicamento.addEventListener("click", manejarAnadirMedicamento);
}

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
  } else {
    console.log("Medicamento añadido");
  }
}

/* =========================================================
   Render
   ========================================================= */
async function cargarDropdownColaboradoras() {
  const listaColaboradoras = await cargarListaColaboradoras();

  listaColaboradoras.forEach((colaboradora) => {
    const option = document.createElement("option");

    option.value = colaboradora.nombre;
    option.textContent = colaboradora.nombre;

    dropdown.appendChild(option);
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
async function cargarListaColaboradoras() {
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

init();
