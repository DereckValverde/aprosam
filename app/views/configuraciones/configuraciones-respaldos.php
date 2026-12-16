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
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/configuraciones/configuraciones-respaldos.css' ?>">
    <title>Configuraciones del sistema | Respaldos</title>
</head>

<body>

    <?php
    $paginaActual = 'configuraciones';
    $seccionConfiguracion = 'respaldos';
    require_once LAYOUT_PATH . 'header.php';
    ?>

    <div class="config-layout">

        <?php require_once LAYOUT_PATH . 'sidebar-configuraciones.php'; ?>

        <main class="content">
            <div class="contenedor-principal">

                <section class="contenedor-respaldos">

                    <!-- Aviso preventivo para colaboradoras -->
                    <div class="aviso-precaucion-tecnica" role="alert">
                        <i class="bi bi-shield-exclamation" aria-hidden="true"></i>
                        <div class="aviso-precaucion-texto">
                            <strong>Área de mantenimiento técnico</strong>
                            <p>Esta sección es exclusiva para copias de seguridad del sistema. Si no sabes lo que estás haciendo, por favor no toques ni modifiques ninguna opción aquí.</p>
                        </div>
                    </div>

                    <header class="respaldos-header">
                        <div class="respaldos-titulo-grupo">
                            <div class="respaldos-titulo-fila">
                                <h2>Respaldos</h2>
                                <span class="badge-estado-telegram sin-configurar" id="badgeEstadoTelegram">Sin configurar</span>
                            </div>
                            <p class="respaldos-meta-linea" id="metaEstadoRespaldos">Cargando estado...</p>
                        </div>

                        <div class="respaldos-acciones">
                            <button type="button" class="btn-config-telegram" id="btnToggleConfigTelegram" aria-expanded="false">
                                <i class="bi bi-sliders2" aria-hidden="true"></i>
                                <span>Configurar</span>
                            </button>

                            <button type="button" class="btn-respaldar-ahora" id="btnRespaldarAhora" disabled>
                                <i class="bi bi-cloud-arrow-up" id="iconoRespaldarAhora" aria-hidden="true"></i>
                                <span id="textoBtnRespaldarAhora">Respaldar ahora</span>
                            </button>
                        </div>
                    </header>

                    <!-- Aviso dinámico de último error o resultado -->
                    <div class="aviso-respaldo oculto" id="panelAvisoRespaldo" aria-live="polite"></div>

                    <!-- Panel plegable de configuración de Telegram -->
                    <form class="panel-config-telegram oculto" id="formConfigTelegram" autocomplete="off">
                        <div class="config-telegram-grid">
                            <div class="campo-respaldo">
                                <label for="inputBotToken">Token del bot de Telegram</label>
                                <input
                                    type="password"
                                    id="inputBotToken"
                                    name="botToken"
                                    placeholder="Ej: 123456789:AAH..."
                                    autocomplete="new-password"
                                >
                                <small class="ayuda-campo" id="ayudaBotToken">Obtenido en Telegram desde @BotFather.</small>
                            </div>

                            <div class="campo-respaldo">
                                <label for="inputChatId">ID del chat de Telegram</label>
                                <input
                                    type="text"
                                    id="inputChatId"
                                    name="chatId"
                                    placeholder="Ej: 123456789 o -1001234567890"
                                    autocomplete="off"
                                >
                                <small class="ayuda-campo">Chat privado o grupo exclusivo donde llegarán las copias.</small>
                            </div>

                            <div class="campo-respaldo campo-frecuencia">
                                <label for="selectFrecuencia">Frecuencia de revisión automática</label>
                                <select id="selectFrecuencia" name="frecuenciaDias">
                                    <option value="7">Cada 7 días (solo si hubo cambios)</option>
                                    <option value="15">Cada 15 días (solo si hubo cambios)</option>
                                </select>
                                <small class="ayuda-campo">Siempre activo: revisa automáticamente y solo envía copia si la base de datos cambió.</small>
                            </div>
                        </div>

                        <div class="config-telegram-footer">
                            <div class="config-telegram-botones">
                                <button type="button" class="btn-probar-telegram" id="btnProbarTelegram">
                                    <i class="bi bi-send" aria-hidden="true"></i>
                                    <span>Probar conexión</span>
                                </button>
                                <button type="submit" class="btn-guardar-telegram" id="btnGuardarTelegram">
                                    <i class="bi bi-check2" aria-hidden="true"></i>
                                    <span>Guardar</span>
                                </button>
                            </div>
                        </div>
                    </form>

                    <!-- Historial de respaldos enviados -->
                    <div class="seccion-historial">
                        <div class="historial-titulo-fila">
                            <h3>Historial de respaldos</h3>
                            <span class="contador-historial" id="badgeTotalHistorialRespaldos">0</span>
                        </div>

                        <div class="lista-historial-respaldos" id="listaHistorialRespaldos">
                            <div class="estado-vacio-historial">
                                <i class="bi bi-cloud-check" aria-hidden="true"></i>
                                <p>Cargando historial...</p>
                            </div>
                        </div>
                    </div>

                    <footer class="respaldos-footer">
                        <span id="footerTotalRespaldos">0 respaldos enviados</span>
                        <span id="footerTamanoDb"></span>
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
<script src="<?= BASE_URL . 'public/assets/js/configuraciones/configuraciones-respaldos.js' ?>"></script>

</html>
