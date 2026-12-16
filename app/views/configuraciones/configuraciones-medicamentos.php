<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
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
            <div class="tabs-bar-config" role="tablist" aria-label="Secciones de medicamentos y usuarios">
                <button type="button" class="tab-config-btn activa" role="tab" aria-selected="true" data-tab="medicamentos">
                    <i class="bi bi-capsule" aria-hidden="true"></i>
                    <span>Medicamentos</span>
                </button>
                <button type="button" class="tab-config-btn" role="tab" aria-selected="false" data-tab="usuarios">
                    <i class="bi bi-people" aria-hidden="true"></i>
                    <span>Usuarios</span>
                    <span class="tab-contador" id="tabContadorUsuarios">0</span>
                </button>
            </div>

            <div class="contenedor-principal">

                <!-- Pestaña 1: Medicamentos por usuario -->
                <section class="contenedor-medicamentos-config tab-panel-config activa" data-panel="medicamentos">

                    <div class="medicamentos-config-header">
                        <div>
                            <h2>Medicamentos</h2>
                            <p>Administrar los medicamentos asignados a cada usuario.</p>
                        </div>

                        <button type="button" class="btn-anadir-medicamento-config" id="btnAbrirModalCrearMedicamento">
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

                </section>

                <!-- Pestaña 2: CRUD de Usuarios -->
                <section class="contenedor-usuarios-config tab-panel-config" data-panel="usuarios">

                    <div class="usuarios-config-header">
                        <div>
                            <h2>Usuarios</h2>
                            <p>Administrar los usuarios registrados en el módulo de medicamentos.</p>
                        </div>

                        <div class="usuarios-config-acciones-header">
                            <div class="buscador-usuarios-config">
                                <i class="bi bi-search" aria-hidden="true"></i>
                                <input
                                    type="text"
                                    id="buscarUsuarioConfig"
                                    placeholder="Buscar usuario..."
                                    autocomplete="off">
                                <button
                                    type="button"
                                    id="btnLimpiarBusquedaUsuario"
                                    class="btn-limpiar-input oculto"
                                    aria-label="Limpiar búsqueda"
                                    title="Limpiar búsqueda">
                                    <i class="bi bi-x-lg"></i>
                                </button>
                            </div>

                            <button type="button" class="btn-anadir-usuario-config" id="btnAbrirModalCrearUsuario">
                                <i class="bi bi-plus-lg"></i>
                                <span>Añadir usuario</span>
                            </button>
                        </div>
                    </div>

                    <div class="lista-usuarios-config" id="listaUsuariosConfig">
                        <!-- Lista de usuarios inyectada desde JS -->
                    </div>

                    <div class="usuarios-config-footer">
                        <span class="footer-total-usuarios" id="footerTotalUsuarios">0 usuarios registrados</span>
                    </div>

                </section>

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

        <!-- Modal crear usuario -->
        <div class="modal-overlay-usuario-create">
            <div class="form-container modal-crear-usuario">
                <div class="modal-header">
                    <h2>Añadir usuario</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formCrearUsuario" autocomplete="off">
                    <div class="form-group">
                        <label for="nombreUsuarioCrear">Nombre</label>
                        <input
                            type="text"
                            id="nombreUsuarioCrear"
                            name="nombre"
                            placeholder="Ej. María José"
                            required>
                    </div>

                    <div class="form-row-2">
                        <div class="form-group">
                            <label for="apellido1UsuarioCrear">Primer apellido</label>
                            <input
                                type="text"
                                id="apellido1UsuarioCrear"
                                name="apellido1"
                                placeholder="Ej. Rojas">
                        </div>

                        <div class="form-group">
                            <label for="apellido2UsuarioCrear">Segundo apellido</label>
                            <input
                                type="text"
                                id="apellido2UsuarioCrear"
                                name="apellido2"
                                placeholder="Ej. Mora">
                        </div>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-guardar">Añadir usuario</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal editar usuario -->
        <div class="modal-overlay-usuario-edit">
            <div class="form-container modal-editar-usuario">
                <div class="modal-header">
                    <h2>Editar usuario</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formEditarUsuario" autocomplete="off">
                    <div class="form-group">
                        <label for="nombreUsuarioEditar">Nombre</label>
                        <input
                            type="text"
                            id="nombreUsuarioEditar"
                            name="nombre"
                            required>
                    </div>

                    <div class="form-row-2">
                        <div class="form-group">
                            <label for="apellido1UsuarioEditar">Primer apellido</label>
                            <input
                                type="text"
                                id="apellido1UsuarioEditar"
                                name="apellido1">
                        </div>

                        <div class="form-group">
                            <label for="apellido2UsuarioEditar">Segundo apellido</label>
                            <input
                                type="text"
                                id="apellido2UsuarioEditar"
                                name="apellido2">
                        </div>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-guardar">Guardar cambios</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal eliminar usuario -->
        <div class="modal-overlay-usuario-eliminar">
            <div class="form-container modal-eliminar-usuario">
                <div class="modal-header">
                    <h2>Eliminar usuario</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <p class="mensaje-eliminar" id="mensajeEliminarUsuario"></p>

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
