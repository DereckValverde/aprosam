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
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/configuraciones/configuraciones-horario.css' ?>">
    <title>Configuraciones del sistema | Horario</title>
</head>

<body>

    <?php
    $paginaActual = 'configuraciones';
    $seccionConfiguracion = 'horario';
    require_once LAYOUT_PATH . 'header.php';
    ?>


    <div class="config-layout">

        <?php require_once LAYOUT_PATH . 'sidebar-configuraciones.php'; ?>


        <main class="content">
            <div class="contenedor-principal">

                <div class="contenedor-colaboradoras">

                    <div class="colaboradoras-header">
                        <div>
                            <h2>Colaboradoras</h2>
                            <p>Administrar las colaboradoras.</p>
                        </div>

                        <button class="btn-anadir-nueva-colaboradora">
                            <i class="bi bi-plus-lg"></i>
                            <span>Añadir colaboradora</span>
                        </button>
                    </div>

                    <div class="lista-colaboradoras">

                        <!-- Lista de colaboradoras inyectadas desde JS -->

                    </div>

                    <div class="colaboradoras-footer">
                        <span class="footer-total-colaboradoras">0 colaboradoras registradas</span>
                    </div>

                </div>

                <!-- Tarjeta CRUD de Etiquetas del horario -->
                <div class="contenedor-etiquetas">

                    <div class="etiquetas-header">
                        <div>
                            <h2>Etiquetas del horario</h2>
                            <p>Marcas visuales para señalar días especiales (ej. Verduras, As de Pava, Diario).</p>
                        </div>

                        <button type="button" class="btn-anadir-nueva-etiqueta">
                            <i class="bi bi-plus-lg"></i>
                            <span>Añadir etiqueta</span>
                        </button>
                    </div>

                    <div class="lista-etiquetas-config">
                        <!-- Lista de etiquetas inyectadas desde JS -->
                    </div>

                    <div class="etiquetas-footer">
                        <span class="footer-total-etiquetas">0 etiquetas registradas</span>
                    </div>

                </div>

            </div>
        </main>

        <!-- Modal editar colaboradora -->
        <div class="modal-overlay-edit">
            <div class="form-container modal-editar-colaboradora">
                <div class="modal-header">
                    <h2>Añadir colaboradora</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formActualizarColaboradora" autocomplete="off">
                    <div class="form-group">
                        <label for="nombre">Nombre</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            value="María"
                            required>
                    </div>

                    <div class="form-group">
                        <label for="rol">Apellido</label>
                        <input
                            type="text"
                            id="apellido"
                            name="apellido"
                            value="Hernandez">
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-guardar">Guardar cambios</button>
                    </div>
                </form>
            </div>
        </div>


        <!-- Modal crear colaboradora -->
        <div class="modal-overlay-create">
            <div class="form-container modal-crear-colaboradora">
                <div class="modal-header">
                    <h2>Añadir colaboradora</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formCrearColaboradora" autocomplete="off">
                    <div class="form-group">
                        <label for="nombre">Nombre</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            value=""
                            required>
                    </div>

                    <div class="form-group">
                        <label for="rol">Apellido</label>
                        <input
                            type="text"
                            id="apellido"
                            name="apellido"
                            value="">
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-anadir-colaboradora">Añadir colaboradora</button>
                    </div>
                </form>
            </div>
        </div>


        <div class="modal-overlay-eliminar">
            <div class="form-container modal-eliminar-colaboradora">
                <div class="modal-header">
                    <h2>Eliminar colaboradora</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <p class="mensaje-eliminar" id="mensajeEliminarColaboradora"></p>

                <div class="modal-buttons">
                    <button type="button" class="btn-cancelar">Cancelar</button>
                    <button type="button" class="btn-confirmar-eliminar">Sí, eliminar</button>
                </div>
            </div>
        </div>

        <!-- Modal crear / editar etiqueta -->
        <div class="modal-overlay-etiqueta">
            <div class="form-container modal-etiqueta">
                <div class="modal-header">
                    <h2 id="tituloModalEtiqueta">Añadir etiqueta</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formEtiquetaHorario" autocomplete="off">
                    <div class="form-group">
                        <label for="inputNombreEtiqueta">Nombre de la etiqueta</label>
                        <input
                            type="text"
                            id="inputNombreEtiqueta"
                            name="nombre"
                            maxlength="24"
                            placeholder="Ej: As de Pava, Verduras, Feriado..."
                            required>
                    </div>

                    <div class="form-group">
                        <label>Color de borde y etiqueta</label>
                        <div class="selector-colores-etiqueta" id="selectorColoresEtiqueta">
                            <!-- Colores generados desde JS -->
                        </div>
                        <div class="vista-previa-etiqueta-wrap">
                            <span class="vista-previa-label">Vista previa:</span>
                            <span class="vista-previa-badge" id="vistaPreviaEtiqueta">ETIQUETA</span>
                        </div>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-guardar-etiqueta" id="btnSubmitEtiqueta">Añadir etiqueta</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal eliminar etiqueta -->
        <div class="modal-overlay-eliminar-etiqueta">
            <div class="form-container modal-eliminar-etiqueta">
                <div class="modal-header">
                    <h2>Eliminar etiqueta</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <p class="mensaje-eliminar" id="mensajeEliminarEtiqueta"></p>

                <div class="modal-buttons">
                    <button type="button" class="btn-cancelar">Cancelar</button>
                    <button type="button" class="btn-confirmar-eliminar-etiqueta">Sí, eliminar</button>
                </div>
            </div>
        </div>


    </div>

</body>

<script src="<?= BASE_URL ?>public/assets/js/sweetalert2.all.min.js"></script>
<script>
    const BASE_URL = "<?= BASE_URL ?>";
</script>
<script src="<?= BASE_URL . 'public/assets/js/configuraciones/configuraciones-horario.js' ?>"></script>

</html>