/* =========================================================
   Referencias al DOM
   ========================================================= */
const dropdown = document.getElementById("dropdown");
/* =========================================================
   Punto de entrada
   ========================================================= */
function init() {
  cargarDropdownColaboradoras();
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
