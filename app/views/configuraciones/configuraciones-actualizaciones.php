<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <?php require_once LAYOUT_PATH . 'pwa.php'; ?>
    <link rel="stylesheet" href="<?= asset('public/assets/css/header.css') ?>">
    <link rel="stylesheet" href="<?= asset('public/assets/bootstrap-icons/bootstrap-icons.min.css') ?>">
    <link rel="stylesheet" href="<?= asset('public/assets/css/main.css') ?>">
    <link rel="stylesheet" href="<?= asset('public/assets/css/configuraciones/configuraciones.css') ?>">
    <link rel="stylesheet" href="<?= asset('public/assets/css/configuraciones/configuraciones-actualizaciones.css') ?>">
    <title>Configuraciones del sistema | Actualizaciones</title>
</head>

<body>

    <?php
    $paginaActual = 'configuraciones';
    $seccionConfiguracion = 'actualizaciones';
    require_once LAYOUT_PATH . 'header.php';
    ?>

    <div class="config-layout">

        <?php require_once LAYOUT_PATH . 'sidebar-configuraciones.php'; ?>

        <main class="content">
            <div class="contenedor-principal">

                <section class="contenedor-actualizaciones">

                    <!-- Aviso preventivo para colaboradoras -->
                    <div class="aviso-precaucion-tecnica" role="alert">
                        <i class="bi bi-shield-exclamation" aria-hidden="true"></i>
                        <div class="aviso-precaucion-texto">
                            <strong>Área de mantenimiento técnico</strong>
                            <p>Esta sección es exclusiva para actualizaciones del sistema. Si no sabes lo que estás haciendo, por favor no toques ni modifiques ninguna opción aquí.</p>
                        </div>
                    </div>

                    <header class="actualizaciones-header">
                        <div class="actualizaciones-titulo-grupo">
                            <h2>Actualizaciones</h2>
                            <p class="actualizaciones-meta-linea" id="metaEstadoActualizaciones">Cargando estado...</p>
                        </div>

                        <div class="actualizaciones-header-acciones">
                            <button type="button" class="btn-revertir-actualizacion oculto" id="btnRevertirActualizacion">
                                <i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i>
                                <span id="textoBtnRevertirActualizacion">Volver a la versión anterior</span>
                            </button>

                            <button type="button" class="btn-buscar-actualizaciones" id="btnBuscarActualizaciones">
                                <i class="bi bi-arrow-repeat" id="iconoBuscarActualizaciones" aria-hidden="true"></i>
                                <span id="textoBtnBuscarActualizaciones">Buscar actualizaciones</span>
                            </button>
                        </div>
                    </header>

                    <!-- Aviso dinámico solo cuando se revisa o hay actualización -->
                    <div class="aviso-actualizacion oculto" id="panelResultadoActualizacion" aria-live="polite"></div>

                    <div class="seccion-historial">
                        <div class="historial-titulo-fila">
                            <h3>Historial</h3>
                            <span class="contador-historial" id="badgeTotalHistorial">0</span>
                        </div>

                        <div class="lista-historial-actualizaciones" id="listaHistorialActualizaciones">
                            <div class="estado-vacio-historial">
                                <i class="bi bi-clock-history" aria-hidden="true"></i>
                                <p>Cargando historial...</p>
                            </div>
                        </div>
                    </div>

                    <footer class="actualizaciones-footer">
                        <span id="footerTotalHistorial">0 actualizaciones instaladas</span>
                    </footer>

                </section>

            </div>
        </main>

    </div>

</body>

<script src="<?= BASE_URL ?>public/assets/js/sweetalert2.all.min.js"></script>
<script>
    const BASE_URL = "<?= BASE_URL ?>";
</script>
<script src="<?= asset('public/assets/js/configuraciones/configuraciones-actualizaciones.js') ?>"></script>

</html>
