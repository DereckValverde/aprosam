<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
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

            <div class="acciones-header-medicamentos">
                <button id="btnVerListaFichas" class="btn-ver-lista-fichas" type="button" title="Ver y editar las fichas añadidas a la lista">
                    <i class="bi bi-card-checklist" aria-hidden="true"></i>
                    <span>Fichas en lista</span>
                    <span class="badge-contador-fichas" id="contadorListaFichas">0</span>
                </button>

                <button id="btnGuardarFichaMedica" type="button" disabled>
                    <span class="btn-guardar-contenido">
                        <i class="bi bi-file-earmark-pdf" aria-hidden="true"></i>
                        <span id="textoBtnGuardarPdf">Guardar PDF</span>
                    </span>
                </button>
            </div>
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
                            <div class="pills-ficha-row">
                                <span class="pill-ficha-medica inter-semibold">Ficha médica</span>
                                <span class="pill-editando-ficha inter-semibold oculto" id="pillEditandoFicha">Guardado</span>
                            </div>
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
                                <th class="col-nombre">Nombre del medicamento</th>
                                <th class="col-cantidad">Cantidad</th>
                                <th class="col-fecha">Fecha de ingreso</th>
                                <th class="col-fecha-venc">Fecha de vencimiento</th>
                                <th class="col-lote">Lote</th>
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
                                    <input type="text" id="cantidadMedicamento" class="input-tabla-medicamento" placeholder="Ej. 30" maxlength="40" aria-label="Cantidad" autocomplete="off">
                                    <span class="error-campo-medicamento" data-error-para="cantidadMedicamento" role="alert"></span>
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
                                    <input type="text" id="loteMedicamento" class="input-tabla-medicamento" placeholder="Lote" aria-label="Lote" autocomplete="off">
                                    <span class="error-campo-medicamento" data-error-para="loteMedicamento" role="alert"></span>
                                </td>
                                <td class="celda-acciones-medicamento">
                                    <button type="button" id="btnAgregarALista" class="btn-agregar-fila-medicamento" aria-label="Añadir medicamento a la tabla" title="Añadir medicamento">
                                        <i class="bi bi-plus-lg" aria-hidden="true"></i>
                                        <span>Añadir</span>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <footer class="ficha-medica-footer oculto" id="fichaMedicaFooter">
                    <span class="resumen-ficha-actual" id="resumenFichaActual">0 medicamentos en esta ficha</span>
                    <div class="acciones-ficha-footer">
                        <button type="button" id="btnAnadirFichaALista" class="btn-anadir-ficha-lista" disabled>
                            <i class="bi bi-plus-circle" aria-hidden="true"></i>
                            <span id="textoBtnAnadirFicha">Añadir ficha a la lista</span>
                        </button>
                    </div>
                </footer>
            </section>
        </div>

        <!-- Modal: Lista de fichas preparadas para PDF -->
        <div class="modal-overlay-fichas" id="modalListaFichas" aria-hidden="true">
            <div class="modal-lista-fichas" role="dialog" aria-modal="true" aria-labelledby="tituloModalListaFichas">
                <div class="modal-fichas-header">
                    <div>
                        <h2 id="tituloModalListaFichas">Fichas listas para guardar en PDF</h2>
                        <p id="subtituloModalListaFichas">Cada usuario se genera con 2 copias en la misma hoja (frente y reverso).</p>
                    </div>
                    <button type="button" class="btn-cerrar-modal-fichas" id="btnCerrarModalFichas" aria-label="Cerrar">
                        <i class="bi bi-x-lg" aria-hidden="true"></i>
                    </button>
                </div>

                <div class="modal-fichas-cuerpo" id="cuerpoListaFichas">
                    <!-- Fichas en cola inyectadas desde JS -->
                </div>

                <div class="modal-fichas-footer">
                    <button type="button" class="btn-vaciar-lista-fichas" id="btnVaciarListaFichas">
                        <i class="bi bi-trash3" aria-hidden="true"></i>
                        <span>Vaciar lista</span>
                    </button>

                    <div class="modal-fichas-footer-derecha">
                        <button type="button" class="btn-cerrar-secundario" id="btnCerrarModalFichasSec">Cerrar</button>
                        <button type="button" class="btn-guardar-modal-pdf" id="btnGuardarPdfDesdeModal" disabled>
                            <i class="bi bi-file-earmark-pdf" aria-hidden="true"></i>
                            <span>Guardar PDF</span>
                        </button>
                    </div>
                </div>
            </div>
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
