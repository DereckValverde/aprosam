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


            <button id="btnGuardarFichaMedica" type="button">
                <span>Guardar ficha médica</span>
            </button>

        </header>

        <div class="caja-principal">

            <section class="seccion-usuarios inter-normal">

                <div class="usuarios-header">
                    <span class="linea-titulo" aria-hidden="true"></span>
                    <span class="titulo-seccion-usuarios">Usuarios</span>
                    <span class="linea-titulo" aria-hidden="true"></span>
                </div>

                <label class="buscador-usuarios" for="buscarUsuario">
                    <i class="bi bi-search" aria-hidden="true"></i>
                    <input
                        type="search"
                        id="buscarUsuario"
                        name="buscarUsuario"
                        class="inter-normal"
                        placeholder="Buscar usuario"
                        aria-label="Buscar usuario por nombre o apellidos"
                        autocomplete="off"
                        spellcheck="false">
                </label>


                <div class="lista-usuarios">
                    <!-- usuarios inyectados desde JS -->
                </div>

            </section>

            <section class="seccion-ficha-medica">
                <header class="ficha-medica-header">

                    <div class="header-info-usuario">
                        <div class="avatar-usuario-header sin-usuario" id="avatarUsuarioHeader" aria-hidden="true">
                            <i class="bi bi-person"></i>
                        </div>

                        <div class="header-nombre-usuario">
                            <span class="pill-ficha-medica inter-semibold">Ficha médica</span>
                            <span class="nombre-usuario inter-semibold"></span>
                        </div>
                    </div>

                    <div class="dropdown-colaboradoras">
                        <div class="grupo-encargada">
                            <span class="selector-encargada-label">Encargada:</span>
                            <select name="dropdown" id="dropdown" disabled title="Seleccione un usuario primero">
                                <!-- Los valores se inyectan desde js -->
                                <option value="" selected disabled style="font-weight: bold; background-color: #bbbbbb; color: #ffffff;"> </option>
                            </select>
                        </div>
                    </div>

                </header>

                <div class="estado-tabla-medicamentos" id="estadoTablaMedicamentos">
                    <p id="textoEstadoMedicamentos">Seleccione un usuario y encargada</p>
                </div>

                <div class="caja-tabla oculto" id="cajaTablaMedicamentos">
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
                        <tbody id="listaMedicamentosMes">
                            <tr class="fila-agregar-medicamento">
                                <td class="celda-nombre-medicamento">
                                    <div class="contenedor-autocompletado">
                                        <input type="text" id="nombreMedicamento" class="input-tabla-medicamento" placeholder="Nombre del medicamento" aria-label="Nombre del medicamento" autocomplete="off">
                                        <div id="sugerenciasMedicamento" class="lista-sugerencias" aria-label="Sugerencias de medicamentos"></div>
                                    </div>
                                    <span class="error-campo-medicamento" data-error-para="nombreMedicamento" role="alert"></span>
                                </td>
                                <td>
                                    <input type="text" id="fechaIngresoMedicamento" class="input-tabla-medicamento input-fecha-medicamento" placeholder="Fecha de ingreso" aria-label="Fecha de ingreso">
                                    <span class="error-campo-medicamento" data-error-para="fechaIngresoMedicamento" role="alert"></span>
                                </td>
                                <td>
                                    <input type="text" id="fechaVencimientoMedicamento" class="input-tabla-medicamento input-fecha-medicamento" placeholder="Fecha de vencimiento" aria-label="Fecha de vencimiento">
                                    <span class="error-campo-medicamento" data-error-para="fechaVencimientoMedicamento" role="alert"></span>
                                </td>
                                <td>
                                    <input type="text" id="loteMedicamento" class="input-tabla-medicamento" placeholder="Lote" aria-label="Lote">
                                    <span class="error-campo-medicamento" data-error-para="loteMedicamento" role="alert"></span>
                                </td>
                                <td class="celda-acciones-medicamento">
                                    <button type="button" id="btnAgregarALista" class="btn-agregar-fila-medicamento" aria-label="Añadir a la lista del mes" title="Añadir a la lista del mes">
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

<script src="<?= BASE_URL ?>public/assets/js/sweetalert2.all.min.js"></script>
<script src="<?= BASE_URL ?>public/assets/js/jspdf.umd.min.js"></script>
<script>
    const BASE_URL = "<?= BASE_URL ?>";
</script>
<script src="<?= BASE_URL . 'public/assets/flatpickr/flatpickr.min.js' ?>"></script>
<script src="<?= BASE_URL . 'public/assets/flatpickr/es.js' ?>"></script>
<script src="<?= BASE_URL . 'public/assets/js/medicamentos/medicamentos.js' ?>"></script>

</html>