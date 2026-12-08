<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php require_once LAYOUT_PATH . 'pwa.php'; ?>
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/header.css' ?>">
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/bootstrap-icons/bootstrap-icons.min.css' ?>">
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/main.css' ?>">
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/configuraciones/configuraciones.css' ?>">
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/configuraciones/configuraciones-medicamentos.css' ?>">
    <title>Configuraciones del sistema | Medicamentos</title>
</head>

<body>

    <?php
    $paginaActual = 'configuraciones';
    $seccionConfiguracion = 'medicamentos';
    require_once LAYOUT_PATH . 'header.php';
    ?>

    <div class="config-layout">

        <?php require_once LAYOUT_PATH . 'sidebar-configuraciones.php'; ?>

        <main class="content">
            <div class="contenedor-principal">

                <div class="contenedor-medicamentos-config">

                    <div class="medicamentos-config-header">
                        <div>
                            <h2>Medicamentos</h2>
                            <p>Administrar los medicamentos asignados a cada usuario.</p>
                        </div>

                        <button class="btn-anadir-medicamento-config" id="btnAbrirModalCrearMedicamento">
                            <i class="bi bi-plus-lg"></i>
                            <span>Añadir medicamento</span>
                        </button>
                    </div>

                    <div class="filtro-usuario-medicamentos">
                        <label class="selector-usuario-config" for="selectUsuarioMedicamentos">
                            <span>Usuario:</span>
                            <select id="selectUsuarioMedicamentos">
                                <option value="" selected disabled>Seleccione un usuario</option>
                            </select>
                        </label>
                    </div>

                    <div class="lista-medicamentos-config" id="listaMedicamentosConfig">
                        <p class="mensaje-sin-seleccion">Seleccione un usuario para ver sus medicamentos.</p>
                    </div>

                    <div class="medicamentos-config-footer">
                        <span class="footer-total-medicamentos" id="footerTotalMedicamentos">0 medicamentos registrados</span>
                    </div>

                </div>

            </div>
        </main>

        <!-- Modal crear medicamento -->
        <div class="modal-overlay-create">
            <div class="form-container modal-crear-medicamento">
                <div class="modal-header">
                    <h2>Añadir medicamento</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formCrearMedicamento" autocomplete="off">
                    <div class="form-group">
                        <label for="nombreMedicamentoCrear">Nombre del medicamento</label>
                        <input
                            type="text"
                            id="nombreMedicamentoCrear"
                            name="nombreMedicamento"
                            value=""
                            required>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-guardar">Guardar medicamento</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal editar medicamento -->
        <div class="modal-overlay-edit">
            <div class="form-container modal-editar-medicamento">
                <div class="modal-header">
                    <h2>Editar medicamento</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formEditarMedicamento" autocomplete="off">
                    <div class="form-group">
                        <label for="nombreMedicamentoEditar">Nombre del medicamento</label>
                        <input
                            type="text"
                            id="nombreMedicamentoEditar"
                            name="nombreMedicamento"
                            value=""
                            required>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-guardar">Guardar cambios</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal eliminar medicamento -->
        <div class="modal-overlay-eliminar">
            <div class="form-container modal-eliminar-medicamento">
                <div class="modal-header">
                    <h2>Eliminar medicamento</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <p class="mensaje-eliminar" id="mensajeEliminarMedicamento"></p>

                <div class="modal-buttons">
                    <button type="button" class="btn-cancelar">Cancelar</button>
                    <button type="button" class="btn-confirmar-eliminar">Sí, eliminar</button>
                </div>
            </div>
        </div>

    </div>

</body>

<script src="<?= BASE_URL ?>public/assets/js/sweetalert2.all.min.js"></script>
<script>
    const BASE_URL = "<?= BASE_URL ?>";
</script>
<script src="<?= BASE_URL . 'public/assets/js/configuraciones/configuraciones-medicamentos.js' ?>"></script>

</html>
