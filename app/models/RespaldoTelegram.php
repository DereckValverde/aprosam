<?php

class RespaldoTelegram
{
    private const MAX_HISTORIAL = 10;
    private const FRECUENCIAS_VALIDAS = [7, 15];
    private const FRECUENCIA_DEFECTO = 7;

    private $rootPath;
    private $configPath;
    private $estadoPath;
    private $backupsDir;
    private $dbRealPath;

    public function __construct()
    {
        date_default_timezone_set('America/Costa_Rica');
        $this->rootPath = rtrim(str_replace('\\', '/', dirname(APP_PATH)), '/');
        $this->configPath = $this->rootPath . '/app/database/respaldos_config.json';
        $this->estadoPath = $this->rootPath . '/app/database/respaldos_estado.json';
        $this->backupsDir = $this->rootPath . '/app/database/backups';
        $this->dbRealPath = $this->rootPath . '/app/database/database.db';
    }

    public function obtenerEstadoPublico(): array
    {
        $config = $this->leerConfig();
        $estado = $this->leerEstado();

        $token = trim((string) ($config['botToken'] ?? ''));
        $chatId = trim((string) ($config['chatId'] ?? ''));
        $frecuencia = (int) ($config['frecuenciaDias'] ?? self::FRECUENCIA_DEFECTO);
        if (!in_array($frecuencia, self::FRECUENCIAS_VALIDAS, true)) {
            $frecuencia = self::FRECUENCIA_DEFECTO;
        }
        $habilitado = true;
        $configurado = $token !== '' && $chatId !== '';

        $hashActual = $this->calcularHashBaseDatos();
        $ultimoHash = (string) ($estado['ultimoHash'] ?? '');
        $ultimoRespaldo = $estado['ultimoRespaldo'] ?? null;

        $proximoRespaldo = null;
        if ($configurado && $habilitado && $ultimoRespaldo) {
            $ts = strtotime($ultimoRespaldo);
            if ($ts !== false) {
                $proximoRespaldo = date('Y-m-d H:i:s', $ts + ($frecuencia * 86400));
            }
        }

        $hayCambiosPendientes = $hashActual !== null && ($ultimoHash === '' || !hash_equals($ultimoHash, $hashActual));
        $tamanoDb = file_exists($this->dbRealPath) ? (int) filesize($this->dbRealPath) : 0;

        return [
            'configurado' => $configurado,
            'habilitado' => $habilitado,
            'tieneToken' => $token !== '',
            'tokenEnmascarado' => $this->enmascararToken($token),
            'chatId' => $chatId,
            'frecuenciaDias' => $frecuencia,
            'ultimoRespaldo' => $ultimoRespaldo,
            'ultimaComprobacion' => $estado['ultimaComprobacion'] ?? null,
            'proximoRespaldo' => $proximoRespaldo,
            'hayCambiosPendientes' => $hayCambiosPendientes,
            'tamanoDbBytes' => $tamanoDb,
            'ultimoError' => $estado['ultimoError'] ?? null,
            'historial' => array_slice(array_values($estado['historial'] ?? []), 0, self::MAX_HISTORIAL),
        ];
    }

    public function guardarConfiguracion(array $input): array
    {
        $configActual = $this->leerConfig();

        $tokenNuevo = trim((string) ($input['botToken'] ?? ''));
        $tokenFinal = $tokenNuevo !== '' ? $tokenNuevo : trim((string) ($configActual['botToken'] ?? ''));

        $chatId = trim((string) ($input['chatId'] ?? ($configActual['chatId'] ?? '')));
        $frecuencia = (int) ($input['frecuenciaDias'] ?? ($configActual['frecuenciaDias'] ?? self::FRECUENCIA_DEFECTO));
        if (!in_array($frecuencia, self::FRECUENCIAS_VALIDAS, true)) {
            $frecuencia = self::FRECUENCIA_DEFECTO;
        }
        $habilitado = true;

        if ($tokenFinal === '') {
            return [
                'ok' => false,
                'message' => 'Ingresa el token del bot de Telegram obtenido con @BotFather.',
            ];
        }

        if (!preg_match('/^\d{5,}:[A-Za-z0-9_-]{20,}$/', $tokenFinal)) {
            return [
                'ok' => false,
                'message' => 'El formato del token del bot no parece válido. Verifica que lo copiaste completo.',
            ];
        }

        if ($chatId === '' || !preg_match('/^-?\d+$/', $chatId)) {
            return [
                'ok' => false,
                'message' => 'Ingresa un ID de chat numérico válido (por ejemplo 123456789 o -1001234567890).',
            ];
        }

        $nuevaConfig = [
            'botToken' => $tokenFinal,
            'chatId' => $chatId,
            'frecuenciaDias' => $frecuencia,
            'habilitado' => $habilitado,
            'actualizadoEn' => date('Y-m-d H:i:s'),
        ];

        if (!$this->guardarJson($this->configPath, $nuevaConfig)) {
            return [
                'ok' => false,
                'message' => 'No se pudo guardar el archivo local de configuración de respaldos.',
            ];
        }

        // Limpiar error previo si había
        $estado = $this->leerEstado();
        if (!empty($estado['ultimoError'])) {
            $estado['ultimoError'] = null;
            $this->guardarJson($this->estadoPath, $estado);
        }

        return [
            'ok' => true,
            'message' => 'Configuración de respaldos guardada correctamente.',
            'data' => $this->obtenerEstadoPublico(),
        ];
    }

    public function probarConexion(array $input = []): array
    {
        $configActual = $this->leerConfig();
        $token = trim((string) ($input['botToken'] ?? ''));
        if ($token === '') {
            $token = trim((string) ($configActual['botToken'] ?? ''));
        }
        $chatId = trim((string) ($input['chatId'] ?? ''));
        if ($chatId === '') {
            $chatId = trim((string) ($configActual['chatId'] ?? ''));
        }

        if ($token === '' || $chatId === '') {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'Completa el token del bot y el ID del chat antes de probar la conexión.',
            ];
        }

        // 1. Verificar token con getMe
        $resBot = $this->peticionTelegram($token, 'getMe', [], 15);
        if (!$resBot['ok']) {
            return $resBot;
        }
        $botNombre = $resBot['data']['result']['username'] ?? 'Bot';

        // 2. Enviar mensaje de prueba al chat
        $texto = "Conexión verificada correctamente.\n"
            . "Sistema APROSAM conectado para copias de seguridad.\n"
            . "Fecha: " . date('d/m/Y h:i a');

        $resMsg = $this->peticionTelegram($token, 'sendMessage', [
            'chat_id' => $chatId,
            'text' => $texto,
        ], 15);

        if (!$resMsg['ok']) {
            return $resMsg;
        }

        return [
            'ok' => true,
            'message' => "Conexión exitosa con @{$botNombre}. Se envió un mensaje de prueba al chat.",
        ];
    }

    public function crearRespaldoManual(): array
    {
        return $this->ejecutarRespaldo('manual');
    }

    public function verificarYRespaldarAutomatico(): array
    {
        $config = $this->leerConfig();
        $token = trim((string) ($config['botToken'] ?? ''));
        $chatId = trim((string) ($config['chatId'] ?? ''));
        $habilitado = true;
        $frecuencia = (int) ($config['frecuenciaDias'] ?? self::FRECUENCIA_DEFECTO);
        if (!in_array($frecuencia, self::FRECUENCIAS_VALIDAS, true)) {
            $frecuencia = self::FRECUENCIA_DEFECTO;
        }

        if (!$habilitado || $token === '' || $chatId === '') {
            return [
                'ok' => true,
                'ejecutado' => false,
                'motivo' => 'no_configurado',
            ];
        }

        if (!file_exists($this->dbRealPath)) {
            return [
                'ok' => true,
                'ejecutado' => false,
                'motivo' => 'sin_bd',
            ];
        }

        $estado = $this->leerEstado();
        $ultimoRespaldo = $estado['ultimoRespaldo'] ?? null;

        if ($ultimoRespaldo) {
            $tsUltimo = strtotime($ultimoRespaldo);
            if ($tsUltimo !== false && (time() - $tsUltimo) < ($frecuencia * 86400)) {
                return [
                    'ok' => true,
                    'ejecutado' => false,
                    'motivo' => 'aun_no_toca',
                ];
            }
        }

        $hashActual = $this->calcularHashBaseDatos();
        $ultimoHash = (string) ($estado['ultimoHash'] ?? '');
        $ahora = date('Y-m-d H:i:s');

        if ($hashActual !== null && $ultimoHash !== '' && hash_equals($ultimoHash, $hashActual)) {
            $estado['ultimaComprobacion'] = $ahora;
            $estado['ultimoError'] = null;
            $this->guardarJson($this->estadoPath, $estado);

            return [
                'ok' => true,
                'ejecutado' => false,
                'motivo' => 'sin_cambios',
            ];
        }

        $resultado = $this->ejecutarRespaldo('automatico');
        $resultado['ejecutado'] = !empty($resultado['ok']);
        $resultado['motivo'] = !empty($resultado['ok']) ? 'respaldado' : 'error_envio';
        return $resultado;
    }

    private function ejecutarRespaldo(string $tipo): array
    {
        $config = $this->leerConfig();
        $token = trim((string) ($config['botToken'] ?? ''));
        $chatId = trim((string) ($config['chatId'] ?? ''));

        if ($token === '' || $chatId === '') {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'Primero configura el token del bot y el ID del chat de Telegram.',
            ];
        }

        if (!file_exists($this->dbRealPath)) {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'No se encontró la base de datos database.db para respaldar.',
            ];
        }

        if (!is_dir($this->backupsDir) && !@mkdir($this->backupsDir, 0775, true)) {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'No se pudo preparar la carpeta temporal para generar el respaldo.',
            ];
        }

        $hashActual = $this->calcularHashBaseDatos() ?? '';
        $nombrePublico = 'APROSAM_respaldo_' . date('Y-m-d_Hi') . '.db';
        $tmpPath = $this->backupsDir . '/_tmp_tg_' . date('Ymd_His') . '_' . substr(md5((string) microtime(true)), 0, 6) . '.db';

        try {
            $snapshotOk = $this->crearSnapshotSeguro($tmpPath);
            if (!$snapshotOk) {
                throw new RuntimeException('No se pudo generar la copia temporal de la base de datos.');
            }

            $tamanoBytes = (int) filesize($tmpPath);
            $etiquetaTipo = $tipo === 'manual' ? 'Manual' : 'Automático';
            $caption = "Respaldo APROSAM ({$etiquetaTipo})\n"
                . "Fecha: " . date('d/m/Y h:i a') . "\n"
                . "Tamaño: " . $this->formatearTamano($tamanoBytes);

            $envio = $this->enviarDocumentoTelegram($token, $chatId, $tmpPath, $nombrePublico, $caption);

            $ahora = date('Y-m-d H:i:s');
            $estado = $this->leerEstado();
            $estado['ultimaComprobacion'] = $ahora;

            if (!$envio['ok']) {
                $estado['ultimoError'] = $envio['message'];
                $this->guardarJson($this->estadoPath, $estado);
                return $envio;
            }

            $historial = is_array($estado['historial'] ?? null) ? $estado['historial'] : [];
            $nuevaEntrada = [
                'fecha' => $ahora,
                'tipo' => $tipo,
                'archivo' => $nombrePublico,
                'tamanoBytes' => $tamanoBytes,
                'hashCorto' => $hashActual !== '' ? substr($hashActual, 0, 8) : '',
            ];

            array_unshift($historial, $nuevaEntrada);
            $historial = array_slice($historial, 0, self::MAX_HISTORIAL);

            $estado['ultimoRespaldo'] = $ahora;
            $estado['ultimoHash'] = $hashActual;
            $estado['ultimoError'] = null;
            $estado['historial'] = $historial;

            $this->guardarJson($this->estadoPath, $estado);

            return [
                'ok' => true,
                'message' => 'Respaldo enviado correctamente a Telegram.',
                'entrada' => $nuevaEntrada,
                'data' => $this->obtenerEstadoPublico(),
            ];
        } catch (Throwable $e) {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => $e->getMessage(),
            ];
        } finally {
            if (file_exists($tmpPath)) {
                @unlink($tmpPath);
            }
        }
    }

    private function crearSnapshotSeguro(string $destino): bool
    {
        $respaldado = false;
        try {
            if (extension_loaded('pdo_sqlite')) {
                require_once dirname(__DIR__) . '/config/connection.php';
                $db = Database::getInstance()->getConnection();
                $sqlDestino = str_replace("'", "''", $destino);
                $db->exec("VACUUM INTO '{$sqlDestino}'");
                $respaldado = file_exists($destino) && filesize($destino) > 0;
            }
        } catch (Throwable $e) {
            $respaldado = false;
        }

        if (!$respaldado) {
            $respaldado = @copy($this->dbRealPath, $destino) && file_exists($destino) && filesize($destino) > 0;
        }

        return $respaldado;
    }

    private function enviarDocumentoTelegram(
        string $token,
        string $chatId,
        string $rutaArchivo,
        string $nombrePublico,
        string $caption
    ): array {
        if (!function_exists('curl_init') || !class_exists('CURLFile')) {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'PHP no tiene habilitada la extensión cURL para enviar archivos a Telegram.',
            ];
        }

        $campos = [
            'chat_id' => $chatId,
            'caption' => $caption,
            'document' => new CURLFile($rutaArchivo, 'application/octet-stream', $nombrePublico),
        ];

        return $this->peticionTelegram($token, 'sendDocument', $campos, 35);
    }

    private function peticionTelegram(string $token, string $metodo, array $campos, int $timeout = 20): array
    {
        if (!function_exists('curl_init')) {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'PHP no tiene habilitada la extensión cURL en este entorno.',
            ];
        }

        $url = "https://api.telegram.org/bot{$token}/{$metodo}";
        $intentos = [true, false]; // Verificación SSL estricta primero; fallback si PHPDesktop carece de cacert.pem
        $ultimoErrno = 0;
        $ultimoError = '';

        foreach ($intentos as $verificarSsl) {
            $ch = curl_init($url);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 10);
            curl_setopt($ch, CURLOPT_TIMEOUT, $timeout);
            curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, $verificarSsl);
            curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, $verificarSsl ? 2 : 0);

            if (!empty($campos)) {
                curl_setopt($ch, CURLOPT_POST, true);
                curl_setopt($ch, CURLOPT_POSTFIELDS, $campos);
            }

            $body = curl_exec($ch);
            $errno = curl_errno($ch);
            $error = curl_error($ch);
            $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);

            if (PHP_VERSION_ID < 80000) {
                curl_close($ch);
            }
            unset($ch);

            if ($errno === 0 && is_string($body)) {
                $json = json_decode($body, true);
                if (is_array($json) && !empty($json['ok'])) {
                    return [
                        'ok' => true,
                        'data' => $json,
                    ];
                }

                $desc = is_array($json) ? (string) ($json['description'] ?? '') : '';
                return [
                    'ok' => false,
                    'sinConexion' => false,
                    'message' => $this->traducirErrorTelegram($httpCode, $desc),
                ];
            }

            $ultimoErrno = $errno;
            $ultimoError = $error;

            if ($verificarSsl && in_array($errno, [60, 77], true)) {
                continue;
            }

            break;
        }

        $esSinConexion = in_array($ultimoErrno, [6, 7, 28, 35, 56], true);
        return [
            'ok' => false,
            'sinConexion' => $esSinConexion,
            'message' => $esSinConexion
                ? 'No se pudo conectar con Telegram. Verifica tu conexión a internet.'
                : ('Error al comunicarse con Telegram: ' . ($ultimoError ?: 'respuesta no válida')),
        ];
    }

    private function traducirErrorTelegram(int $httpCode, string $descripcion): string
    {
        $lower = strtolower($descripcion);

        if ($httpCode === 401 || strpos($lower, 'unauthorized') !== false) {
            return 'El token del bot de Telegram no es válido. Revísalo en @BotFather.';
        }

        if (strpos($lower, 'chat not found') !== false || strpos($lower, 'peer_id_invalid') !== false) {
            return 'No se encontró el chat de Telegram. Asegúrate de haberle enviado /start al bot (o haberlo añadido al grupo) y verifica el ID del chat.';
        }

        if (strpos($lower, 'bot was blocked') !== false || strpos($lower, 'kicked') !== false) {
            return 'El bot no tiene permiso para escribir en ese chat o fue bloqueado.';
        }

        if ($descripcion !== '') {
            return 'Telegram respondió con error: ' . $descripcion;
        }

        return 'Telegram no pudo completar la operación (HTTP ' . $httpCode . ').';
    }

    private function calcularHashBaseDatos(): ?string
    {
        if (!file_exists($this->dbRealPath)) {
            return null;
        }

        $hash = @hash_file('sha256', $this->dbRealPath);
        return is_string($hash) ? $hash : null;
    }

    private function enmascararToken(string $token): string
    {
        if ($token === '') {
            return '';
        }

        $len = strlen($token);
        if ($len <= 12) {
            return str_repeat('•', $len);
        }

        return substr($token, 0, 8) . '••••••••' . substr($token, -4);
    }

    private function formatearTamano(int $bytes): string
    {
        if ($bytes < 1024) {
            return $bytes . ' B';
        }
        if ($bytes < 1048576) {
            return round($bytes / 1024, 1) . ' KB';
        }
        return round($bytes / 1048576, 2) . ' MB';
    }

    private function leerConfig(): array
    {
        return $this->leerJson($this->configPath);
    }

    private function leerEstado(): array
    {
        return $this->leerJson($this->estadoPath);
    }

    private function leerJson(string $ruta): array
    {
        if (!file_exists($ruta)) {
            return [];
        }

        $raw = @file_get_contents($ruta);
        if (!is_string($raw) || $raw === '') {
            return [];
        }

        $data = json_decode($raw, true);
        return is_array($data) ? $data : [];
    }

    private function guardarJson(string $ruta, array $data): bool
    {
        $dir = dirname($ruta);
        if (!is_dir($dir) && !@mkdir($dir, 0775, true)) {
            return false;
        }

        $contenido = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        return @file_put_contents($ruta, $contenido) !== false;
    }
}
