<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php require_once LAYOUT_PATH . 'pwa.php'; ?>
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/header.css' ?>"> <!-- hoja de estilos del header -->
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/bootstrap-icons/bootstrap-icons.min.css' ?>"> <!-- Iconos de bootstrap -->
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/main.css' ?>"> <!-- Font Inter -->
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/flatpickr/flatpickr.min.css' ?>">
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/medicamentos/medicamentos.css' ?>">
    <title>Medicamentos</title>
</head>

<body>

    <!-- Header -->
    <?php
    $paginaActual = 'medicamentos';
    require_once LAYOUT_PATH . 'header.php';
    ?>

    <main>
        <header class="medicamentos-header">
            <h1 class="inter-semibold">Control de Medicamentos</h1>


            <button id="btnGuardarFichaMedica">
                <span>Guardar ficha médica</span>
            </button>

        </header>

        <div class="caja-principal">

            <section class="seccion-usuarios">

                <span class="titulo-seccion-usuarios inter-semibold">Lista de usuarios</span>

                <hr width="90%">

                <label class="buscador-usuarios" for="buscarUsuario">
                    <i class="bi bi-search" aria-hidden="true"></i>
                    <input
                        type="search"
                        id="buscarUsuario"
                        name="buscarUsuario"
                        class="inter-normal"
                        placeholder="Buscar nombre o apellidos"
                        aria-label="Buscar usuario por nombre o apellidos"
                        autocomplete="off"
                        spellcheck="false">
                </label>


                <div class="lista-usuarios">
                    <!-- usuarios inyectados desde JS -->

                    <!-- ejemplo de como se vería un usuario -->
                    <div class="caja-usuario">
                        <img src="<?= BASE_URL . 'public/assets/images/logo.jpg' ?>" alt="imagen de usuario">

                        <div class="nombreCompleto">
                            <span class="nombre">Sara</span>
                            <span class="apellidos">García López</span>
                        </div>
                    </div>

                    <!-- ejemplo de como se vería un usuario -->
                    <div class="caja-usuario">
                        <img src="<?= BASE_URL . 'public/assets/images/logo.jpg' ?>" alt="imagen de usuario" width="40px" height="40px">

                        <div class="nombreCompleto">
                            <span class="nombre">Sara</span>
                            <span class="apellidos">García López</span>
                        </div>
                    </div>

                    <!-- ejemplo de como se vería un usuario -->
                    <div class="caja-usuario">
                        <img src="<?= BASE_URL . 'public/assets/images/logo.jpg' ?>" alt="imagen de usuario" width="40px" height="40px">

                        <div class="nombreCompleto">
                            <span class="nombre">Sara</span>
                            <span class="apellidos">García López</span>
                        </div>
                    </div>
                </div>

            </section>

            <section class="seccion-ficha-medica">
                <header class="ficha-medica-header">

                    <div class="header-info-usuario">
                        <img src="<?= BASE_URL . 'public/assets/images/logo.jpg' ?>" alt="imagen de usuario">

                        <div class="header-nombre-usuario">
                            <span class="pill-ficha-medica inter-semibold">Ficha médica</span>
                            <span class="nombre-usuario inter-semibold">Sofía Lopez Rodriguez</span>
                        </div>
                    </div>

                    <div class="dropdown-colaboradoras">
                        <span>Encargada: </span>
                        <select name="dropdown" id="dropdown">
                            <!-- Los valores se inyectan desde js -->
                            <option value="" selected disabled style="font-weight: bold; background-color: #bbbbbb; color: #ffffff;"> </option>
                        </select>


                    </div>

                </header>

                <div class="caja-tabla">
                    <table class="tabla-medicamentos">
                        <thead>
                            <tr>
                                <th>Nombre del medicamento</th>
                                <th>Fecha de ingreso</th>
                                <th>Fecha de vencimiento</th>
                                <th>Lote</th>
                                <th class="col-acciones">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="mensaje-vacio">
                                <td colspan="5">No hay medicamentos registrados</td>
                            </tr>
                            <tr class="fila-agregar-medicamento">
                                <td>
                                    <input type="text" id="nombreMedicamento" class="input-tabla-medicamento" placeholder="Nombre del medicamento" aria-label="Nombre del medicamento">
                                </td>
                                <td>
                                    <input type="text" id="fechaIngresoMedicamento" class="input-tabla-medicamento input-fecha-medicamento" placeholder="Fecha de ingreso" aria-label="Fecha de ingreso">
                                </td>
                                <td>
                                    <input type="text" id="fechaVencimientoMedicamento" class="input-tabla-medicamento input-fecha-medicamento" placeholder="Fecha de vencimiento" aria-label="Fecha de vencimiento">
                                </td>
                                <td>
                                    <input type="text" id="loteMedicamento" class="input-tabla-medicamento" placeholder="Lote" aria-label="Lote">
                                </td>
                                <td class="celda-acciones-medicamento">
                                    <button type="button" id="btnAniadirMedicamento" class="btn-agregar-fila-medicamento" aria-label="Agregar medicamento" title="Agregar medicamento">
                                        <i class="bi bi-plus-lg" aria-hidden="true"></i>
                                        <span>Añadir</span>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>

    </main>

</body>

<script>
    const BASE_URL = "<?= BASE_URL ?>";
</script>
<script src="<?= BASE_URL . 'public/assets/flatpickr/flatpickr.min.js' ?>"></script>
<script src="<?= BASE_URL . 'public/assets/flatpickr/es.js' ?>"></script>
<script src="<?= BASE_URL . 'public/assets/js/medicamentos/medicamentos.js' ?>"></script>

</html>