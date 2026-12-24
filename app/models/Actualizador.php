<?php

class Actualizador
{
    private const GITHUB_OWNER = 'DereckValverde';
    private const GITHUB_REPO = 'aprosam';
    private const GITHUB_BRANCH = 'main';
    private const MAX_HISTORIAL = 30;
    private const MAX_RESPALDOS_AUTO = 5;
    private const ARCHIVO_VERSION_ANTERIOR = 'version_anterior.zip';

    private $rootPath;
    private $estadoPath;
    private $backupsDir;
    private $dbRealPath;

    public function __construct()
    {
        date_default_timezone_set('America/Costa_Rica');
        $this->rootPath = rtrim(str_replace('\\', '/', dirname(APP_PATH)), '/');
        $this->estadoPath = $this->rootPath . '/app/database/actualizaciones_estado.json';
        $this->backupsDir = $this->rootPath . '/app/database/backups';
        $this->dbRealPath = $this->rootPath . '/app/database/database.db';
    }

    public function obtenerEstadoLocal(): array
    {
        $estado = $this->leerArchivoEstado();
        $commitActual = $estado['commitActual'] ?? null;
        $origenVersion = $commitActual ? 'actualizador' : 'inicial';

        if (!$commitActual) {
            $gitSha = $this->leerCommitDesdeGitLocal();
            if ($gitSha) {
                $commitActual = $gitSha;
                $origenVersion = 'git';
            }
        }

        return [
            'repositorio' => self::GITHUB_OWNER . '/' . self::GITHUB_REPO,
            'rama' => self::GITHUB_BRANCH,
            'commitActual' => $commitActual,
            'commitCorto' => $commitActual ? substr($commitActual, 0, 7) : null,
            'mensajeCommit' => $estado['mensajeCommit'] ?? null,
            'fechaCommit' => $estado['fechaCommit'] ?? null,
            'ultimaComprobacion' => $estado['ultimaComprobacion'] ?? null,
            'ultimaActualizacion' => $estado['ultimaActualizacion'] ?? null,
            'origenVersion' => $origenVersion,
            'versionAnterior' => $this->obtenerInfoVersionAnterior($estado),
            'historial' => array_values($estado['historial'] ?? []),
        ];
    }

    private function obtenerInfoVersionAnterior(array $estado): array
    {
        $meta = is_array($estado['versionAnterior'] ?? null) ? $estado['versionAnterior'] : null;
        $rutaZip = $this->backupsDir . '/' . self::ARCHIVO_VERSION_ANTERIOR;

        if (!$meta || !is_file($rutaZip) || filesize($rutaZip) === 0) {
            return ['disponible' => false];
        }

        return [
            'disponible' => true,
            'commit' => $meta['commit'] ?? null,
            'commitCorto' => $meta['commitCorto'] ?? 'Anterior',
            'mensaje' => $meta['mensaje'] ?? 'Versión anterior del sistema',
            'fechaCommit' => $meta['fechaCommit'] ?? null,
            'fechaRespaldo' => $meta['fechaRespaldo'] ?? null,
            'tamanoBytes' => (int) filesize($rutaZip),
        ];
    }

    public function verificarActualizaciones(): array
    {
        $estadoLocal = $this->obtenerEstadoLocal();
        $remoto = $this->obtenerUltimoCommitRemoto();

        if (!$remoto['ok']) {
            return [
                'ok' => false,
                'sinConexion' => $remoto['sinConexion'] ?? false,
                'message' => $remoto['message'],
                'estadoLocal' => $estadoLocal,
            ];
        }

        $ahora = date('Y-m-d H:i:s');
        $archivoEstado = $this->leerArchivoEstado();
        $archivoEstado['ultimaComprobacion'] = $ahora;
        $this->guardarArchivoEstado($archivoEstado);
        $estadoLocal['ultimaComprobacion'] = $ahora;

        $commitRemoto = $remoto['data'];
        $commitLocal = $estadoLocal['commitActual'];

        $hayActualizacion = !$commitLocal || strcasecmp($commitLocal, $commitRemoto['sha']) !== 0;
        $commitsPendientes = [];

        if ($hayActualizacion) {
            if ($commitLocal) {
                $comparacion = $this->obtenerCommitsEntre($commitLocal, self::GITHUB_BRANCH);
                if (!empty($comparacion)) {
                    $commitsPendientes = $comparacion;
                }
            }

            if (empty($commitsPendientes)) {
                $commitsPendientes = [[
                    'sha' => $commitRemoto['sha'],
                    'shaCorto' => $commitRemoto['shaCorto'],
                    'mensaje' => $commitRemoto['mensaje'],
                    'fecha' => $commitRemoto['fecha'],
                ]];
            }
        }

        return [
            'ok' => true,
            'hayActualizacion' => $hayActualizacion,
            'estadoLocal' => $estadoLocal,
            'remoto' => $commitRemoto,
            'commitsPendientes' => $commitsPendientes,
            'totalCommitsPendientes' => count($commitsPendientes),
        ];
    }

    public function aplicarActualizacion(): array
    {
        if (!is_writable($this->rootPath)) {
            return [
                'ok' => false,
                'message' => 'La carpeta del proyecto no tiene permisos de escritura. Instala PHPDesktop fuera de "Archivos de programa" (por ejemplo en C:\\APROSAM).',
            ];
        }

        $verificacion = $this->verificarActualizaciones();
        if (!$verificacion['ok']) {
            return [
                'ok' => false,
                'sinConexion' => $verificacion['sinConexion'] ?? false,
                'message' => $verificacion['message'],
            ];
        }

        if (!$verificacion['hayActualizacion']) {
            return [
                'ok' => true,
                'yaActualizado' => true,
                'message' => 'El sistema ya se encuentra en la última versión disponible.',
                'estadoLocal' => $verificacion['estadoLocal'],
            ];
        }

        // 1. Respaldo automático obligatorio de database.db antes de tocar archivos
        $respaldo = $this->crearRespaldoPrevio();
        if (!$respaldo['ok']) {
            return [
                'ok' => false,
                'message' => $respaldo['message'],
            ];
        }

        if (!is_dir($this->backupsDir) && !@mkdir($this->backupsDir, 0775, true)) {
            return [
                'ok' => false,
                'message' => 'No se pudo preparar la carpeta temporal de actualización.',
            ];
        }

        $tempBase = $this->backupsDir . '/_tmp_upd_' . uniqid('', true);
        $zipPath = $tempBase . '.zip';

        try {
            if (!@mkdir($tempBase, 0775, true) && !is_dir($tempBase)) {
                throw new RuntimeException('No se pudo crear la carpeta temporal para la actualización.');
            }

            // 2. Descargar ZIP de GitHub
            $zipUrl = sprintf(
                'https://github.com/%s/%s/archive/refs/heads/%s.zip',
                self::GITHUB_OWNER,
                self::GITHUB_REPO,
                self::GITHUB_BRANCH
            );

            $descarga = $this->descargarArchivo($zipUrl, $zipPath);
            if (!$descarga['ok']) {
                throw new RuntimeException($descarga['message']);
            }

            // 3. Descomprimir ZIP (ZipArchive con respaldo PowerShell Expand-Archive)
            $extraccion = $this->descomprimirZip($zipPath, $tempBase);
            if (!$extraccion['ok']) {
                throw new RuntimeException($extraccion['message']);
            }

            $carpetaFuente = $this->encontrarRaizExtraida($tempBase);
            if (!$carpetaFuente) {
                throw new RuntimeException('El paquete descargado desde GitHub no contiene la estructura esperada del sistema.');
            }

            // 3.5 Respaldar la versión actual del código (1 solo ZIP rotativo) para permitir volver atrás si algo falla
            $snapshotPrevio = $this->crearSnapshotVersionAnterior();

            // 4. Copiar archivos protegiendo database.db, backups, .env y .git
            $resultadoCopia = $this->copiarArchivosActualizados($carpetaFuente, $this->rootPath);
            if ($resultadoCopia['copiados'] === 0) {
                throw new RuntimeException('No se pudieron aplicar archivos desde el paquete descargado.');
            }

            // 5. Registrar estado e historial local
            $ahora = date('Y-m-d H:i:s');
            $remoto = $verificacion['remoto'];
            $estadoLocalPrevio = $verificacion['estadoLocal'];
            $commitsIncluidos = array_slice($verificacion['commitsPendientes'], 0, 15);

            $archivoEstado = $this->leerArchivoEstado();
            $historial = is_array($archivoEstado['historial'] ?? null) ? $archivoEstado['historial'] : [];

            $nuevaEntrada = [
                'fecha' => $ahora,
                'tipo' => 'actualizacion',
                'commitAnterior' => $estadoLocalPrevio['commitCorto'] ?? 'Inicial',
                'commitNuevo' => $remoto['shaCorto'],
                'commitCompleto' => $remoto['sha'],
                'mensaje' => $remoto['mensaje'],
                'commitsIncluidos' => $commitsIncluidos,
                'archivosActualizados' => $resultadoCopia['copiados'],
                'respaldo' => $respaldo['archivo'],
            ];

            array_unshift($historial, $nuevaEntrada);
            $historial = array_slice($historial, 0, self::MAX_HISTORIAL);

            if (!empty($snapshotPrevio['ok'])) {
                $archivoEstado['versionAnterior'] = [
                    'commit' => $estadoLocalPrevio['commitActual'] ?? null,
                    'commitCorto' => $estadoLocalPrevio['commitCorto'] ?? 'Inicial',
                    'mensaje' => $estadoLocalPrevio['mensajeCommit'] ?? 'Versión anterior del sistema',
                    'fechaCommit' => $estadoLocalPrevio['fechaCommit'] ?? null,
                    'fechaRespaldo' => $ahora,
                    'archivoZip' => self::ARCHIVO_VERSION_ANTERIOR,
                ];
            }

            $archivoEstado['commitActual'] = $remoto['sha'];
            $archivoEstado['mensajeCommit'] = $remoto['mensaje'];
            $archivoEstado['fechaCommit'] = $remoto['fecha'];
            $archivoEstado['ultimaComprobacion'] = $ahora;
            $archivoEstado['ultimaActualizacion'] = $ahora;
            $archivoEstado['historial'] = $historial;

            $this->guardarArchivoEstado($archivoEstado);

            return [
                'ok' => true,
                'yaActualizado' => false,
                'message' => 'Actualización aplicada correctamente.',
                'entrada' => $nuevaEntrada,
                'estadoLocal' => $this->obtenerEstadoLocal(),
                'advertencias' => $resultadoCopia['errores'],
            ];
        } catch (Throwable $e) {
            return [
                'ok' => false,
                'message' => $e->getMessage(),
            ];
        } finally {
            if (file_exists($zipPath)) {
                @unlink($zipPath);
            }
            if (is_dir($tempBase)) {
                $this->eliminarDirectorioRecursivo($tempBase);
            }
        }
    }

    public function revertirVersionAnterior(): array
    {
        if (!is_writable($this->rootPath)) {
            return [
                'ok' => false,
                'message' => 'La carpeta del proyecto no tiene permisos de escritura.',
            ];
        }

        $archivoEstado = $this->leerArchivoEstado();
        $infoAnterior = $this->obtenerInfoVersionAnterior($archivoEstado);
        $rutaZip = $this->backupsDir . '/' . self::ARCHIVO_VERSION_ANTERIOR;

        if (empty($infoAnterior['disponible']) || !is_file($rutaZip)) {
            return [
                'ok' => false,
                'message' => 'No hay una versión anterior guardada para restaurar.',
            ];
        }

        // Respaldo de seguridad de la base de datos antes de restaurar archivos
        $respaldoDb = $this->crearRespaldoPrevio();
        if (!$respaldoDb['ok']) {
            return [
                'ok' => false,
                'message' => $respaldoDb['message'],
            ];
        }

        $tempBase = $this->backupsDir . '/_tmp_rb_' . uniqid('', true);

        try {
            if (!@mkdir($tempBase, 0775, true) && !is_dir($tempBase)) {
                throw new RuntimeException('No se pudo crear la carpeta temporal para restaurar la versión anterior.');
            }

            $extraccion = $this->descomprimirZip($rutaZip, $tempBase);
            if (!$extraccion['ok']) {
                throw new RuntimeException($extraccion['message']);
            }

            $carpetaFuente = $this->encontrarRaizExtraida($tempBase);
            if (!$carpetaFuente) {
                throw new RuntimeException('El respaldo de la versión anterior no contiene una estructura válida del sistema.');
            }

            $resultadoCopia = $this->copiarArchivosActualizados($carpetaFuente, $this->rootPath);
            if ($resultadoCopia['copiados'] === 0) {
                throw new RuntimeException('No se pudieron restaurar los archivos de la versión anterior.');
            }

            $ahora = date('Y-m-d H:i:s');
            $historial = is_array($archivoEstado['historial'] ?? null) ? $archivoEstado['historial'] : [];

            $descAnterior = trim((string) ($infoAnterior['mensaje'] ?? 'Versión anterior'));
            $nuevaEntrada = [
                'fecha' => $ahora,
                'tipo' => 'reversion',
                'commitAnterior' => !empty($archivoEstado['commitActual'])
                    ? substr((string) $archivoEstado['commitActual'], 0, 7)
                    : 'Actual',
                'commitNuevo' => $infoAnterior['commitCorto'] ?? 'Anterior',
                'commitCompleto' => $infoAnterior['commit'] ?? null,
                'mensaje' => 'Restaurada versión anterior: ' . $descAnterior,
                'commitsIncluidos' => [],
                'archivosActualizados' => $resultadoCopia['copiados'],
                'respaldo' => $respaldoDb['archivo'],
            ];

            array_unshift($historial, $nuevaEntrada);
            $historial = array_slice($historial, 0, self::MAX_HISTORIAL);

            $archivoEstado['commitActual'] = $infoAnterior['commit'] ?? null;
            $archivoEstado['mensajeCommit'] = $infoAnterior['mensaje'] ?? null;
            $archivoEstado['fechaCommit'] = $infoAnterior['fechaCommit'] ?? null;
            $archivoEstado['ultimaActualizacion'] = $ahora;
            $archivoEstado['historial'] = $historial;
            unset($archivoEstado['versionAnterior']);

            $this->guardarArchivoEstado($archivoEstado);
            @unlink($rutaZip);

            return [
                'ok' => true,
                'message' => 'Se volvió correctamente a la versión anterior.',
                'entrada' => $nuevaEntrada,
                'estadoLocal' => $this->obtenerEstadoLocal(),
                'advertencias' => $resultadoCopia['errores'],
            ];
        } catch (Throwable $e) {
            return [
                'ok' => false,
                'message' => $e->getMessage(),
            ];
        } finally {
            if (is_dir($tempBase)) {
                $this->eliminarDirectorioRecursivo($tempBase);
            }
        }
    }

    private function crearSnapshotVersionAnterior(): array
    {
        if (!is_dir($this->backupsDir) && !@mkdir($this->backupsDir, 0775, true)) {
            return ['ok' => false, 'message' => 'No se pudo preparar la carpeta de respaldos.'];
        }

        $rutaFinal = $this->backupsDir . '/' . self::ARCHIVO_VERSION_ANTERIOR;
        $rutaTmpZip = $this->backupsDir . '/_tmp_prev_' . uniqid('', true) . '.zip';

        try {
            if (class_exists('ZipArchive')) {
                $zip = new ZipArchive();
                if ($zip->open($rutaTmpZip, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
                    return ['ok' => false, 'message' => 'No se pudo crear el archivo ZIP de respaldo.'];
                }

                $iterador = new RecursiveIteratorIterator(
                    new RecursiveDirectoryIterator($this->rootPath, RecursiveDirectoryIterator::SKIP_DOTS),
                    RecursiveIteratorIterator::LEAVES_ONLY
                );

                $archivosAgregados = 0;
                foreach ($iterador as $elemento) {
                    if ($elemento->isDir()) {
                        continue;
                    }
                    $rutaAbs = str_replace('\\', '/', $elemento->getPathname());
                    $rutaRel = ltrim(substr($rutaAbs, strlen($this->rootPath)), '/');

                    if ($rutaRel === '' || $this->esRutaProtegida($rutaRel)) {
                        continue;
                    }

                    if ($zip->addFile($elemento->getPathname(), $rutaRel)) {
                        $archivosAgregados++;
                    }
                }

                $zip->close();

                if ($archivosAgregados === 0 || !is_file($rutaTmpZip) || filesize($rutaTmpZip) === 0) {
                    @unlink($rutaTmpZip);
                    return ['ok' => false, 'message' => 'El respaldo de versión anterior quedó vacío.'];
                }
            } elseif (stripos(PHP_OS, 'WIN') === 0 && function_exists('exec')) {
                // Respaldo con PowerShell Compress-Archive si php_zip no está habilitado
                $staging = $this->backupsDir . '/_tmp_stage_' . uniqid('', true);
                if (!@mkdir($staging, 0775, true)) {
                    return ['ok' => false, 'message' => 'No se pudo preparar carpeta temporal para respaldo.'];
                }
                try {
                    $copia = $this->copiarArchivosActualizados($this->rootPath, $staging);
                    if ($copia['copiados'] === 0) {
                        return ['ok' => false, 'message' => 'No se encontraron archivos para respaldar.'];
                    }
                    $srcPs = str_replace("'", "''", str_replace('/', '\\', $staging . '/*'));
                    $dstPs = str_replace("'", "''", str_replace('/', '\\', $rutaTmpZip));
                    $cmd = sprintf(
                        'powershell -NoProfile -NonInteractive -Command "Compress-Archive -Path \'%s\' -DestinationPath \'%s\' -Force"',
                        $srcPs,
                        $dstPs
                    );
                    $salida = [];
                    $codigo = 1;
                    @exec($cmd . ' 2>&1', $salida, $codigo);
                    if ($codigo !== 0 || !is_file($rutaTmpZip) || filesize($rutaTmpZip) === 0) {
                        @unlink($rutaTmpZip);
                        return ['ok' => false, 'message' => 'No se pudo comprimir la versión anterior.'];
                    }
                } finally {
                    $this->eliminarDirectorioRecursivo($staging);
                }
            } else {
                return ['ok' => false, 'message' => 'No hay soporte ZIP disponible para respaldar la versión anterior.'];
            }

            if (is_file($rutaFinal)) {
                @unlink($rutaFinal);
            }
            if (!@rename($rutaTmpZip, $rutaFinal)) {
                if (!@copy($rutaTmpZip, $rutaFinal)) {
                    @unlink($rutaTmpZip);
                    return ['ok' => false, 'message' => 'No se pudo guardar la copia de la versión anterior.'];
                }
                @unlink($rutaTmpZip);
            }

            return ['ok' => true, 'archivo' => self::ARCHIVO_VERSION_ANTERIOR];
        } catch (Throwable $e) {
            if (is_file($rutaTmpZip)) {
                @unlink($rutaTmpZip);
            }
            return ['ok' => false, 'message' => $e->getMessage()];
        }
    }

    private function obtenerUltimoCommitRemoto(): array
    {
        $url = sprintf(
            'https://api.github.com/repos/%s/%s/commits/%s',
            self::GITHUB_OWNER,
            self::GITHUB_REPO,
            self::GITHUB_BRANCH
        );

        $respuesta = $this->peticionHttpJson($url, 15);
        if (!$respuesta['ok']) {
            return $respuesta;
        }

        $json = $respuesta['data'];
        $sha = $json['sha'] ?? '';
        if ($sha === '') {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'GitHub respondió en un formato inesperado al consultar la versión.',
            ];
        }

        $mensajeCompleto = (string) ($json['commit']['message'] ?? 'Actualización disponible');
        $primeraLinea = trim(strtok($mensajeCompleto, "\r\n") ?: $mensajeCompleto);
        $fechaIso = (string) ($json['commit']['committer']['date'] ?? $json['commit']['author']['date'] ?? '');

        return [
            'ok' => true,
            'data' => [
                'sha' => $sha,
                'shaCorto' => substr($sha, 0, 7),
                'mensaje' => $primeraLinea,
                'fecha' => $this->formatearFechaIsoLocal($fechaIso),
                'fechaIso' => $fechaIso,
            ],
        ];
    }

    private function obtenerCommitsEntre(string $baseSha, string $headRef): array
    {
        $url = sprintf(
            'https://api.github.com/repos/%s/%s/compare/%s...%s',
            self::GITHUB_OWNER,
            self::GITHUB_REPO,
            rawurlencode($baseSha),
            rawurlencode($headRef)
        );

        $respuesta = $this->peticionHttpJson($url, 15);
        if (!$respuesta['ok'] || !isset($respuesta['data']['commits']) || !is_array($respuesta['data']['commits'])) {
            return [];
        }

        $commits = [];
        foreach (array_reverse($respuesta['data']['commits']) as $item) {
            $sha = (string) ($item['sha'] ?? '');
            if ($sha === '') {
                continue;
            }
            $msg = (string) ($item['commit']['message'] ?? '');
            $primeraLinea = trim(strtok($msg, "\r\n") ?: $msg);
            $fechaIso = (string) ($item['commit']['committer']['date'] ?? $item['commit']['author']['date'] ?? '');

            $commits[] = [
                'sha' => $sha,
                'shaCorto' => substr($sha, 0, 7),
                'mensaje' => $primeraLinea,
                'fecha' => $this->formatearFechaIsoLocal($fechaIso),
            ];
        }

        return array_slice($commits, 0, 15);
    }

    private function peticionHttpJson(string $url, int $timeout = 15): array
    {
        $res = $this->ejecutarPeticionHttp($url, $timeout, null);
        if (!$res['ok']) {
            return $res;
        }

        $json = json_decode($res['body'], true);
        if (!is_array($json)) {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'No se pudo interpretar la respuesta de GitHub.',
            ];
        }

        return [
            'ok' => true,
            'data' => $json,
        ];
    }

    private function descargarArchivo(string $url, string $destino): array
    {
        return $this->ejecutarPeticionHttp($url, 90, $destino);
    }

    private function ejecutarPeticionHttp(string $url, int $timeout, ?string $guardarEn): array
    {
        $headers = [
            'User-Agent: APROSAM-Updater/1.0',
            'Accept: application/vnd.github+json',
        ];

        if (function_exists('curl_init')) {
            $intentos = [true, false]; // Primero con verificación SSL estricta; fallback si PHPDesktop carece de cacert.pem
            $ultimoError = '';
            $ultimoErrno = 0;

            foreach ($intentos as $verificarSsl) {
                $ch = curl_init($url);
                $fp = null;

                curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
                curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
                curl_setopt($ch, CURLOPT_MAXREDIRS, 5);
                curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 10);
                curl_setopt($ch, CURLOPT_TIMEOUT, $timeout);
                curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, $verificarSsl);
                curl_setopt($ch, CURLOPT_SSL_VERIFYHOST, $verificarSsl ? 2 : 0);

                if ($guardarEn !== null) {
                    $fp = @fopen($guardarEn, 'wb');
                    if (!$fp) {
                        if (PHP_VERSION_ID < 80000) {
                            curl_close($ch);
                        }
                        unset($ch);
                        return [
                            'ok' => false,
                            'sinConexion' => false,
                            'message' => 'No se pudo abrir el archivo temporal para descargar la actualización.',
                        ];
                    }
                    curl_setopt($ch, CURLOPT_FILE, $fp);
                } else {
                    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
                }

                $body = curl_exec($ch);
                $errno = curl_errno($ch);
                $error = curl_error($ch);
                $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
                if (PHP_VERSION_ID < 80000) {
                    curl_close($ch);
                }
                unset($ch);

                if ($fp) {
                    fclose($fp);
                }

                if ($errno === 0 && $httpCode >= 200 && $httpCode < 300) {
                    if ($guardarEn !== null && (!file_exists($guardarEn) || filesize($guardarEn) === 0)) {
                        return [
                            'ok' => false,
                            'sinConexion' => false,
                            'message' => 'El paquete descargado desde GitHub está vacío.',
                        ];
                    }
                    return [
                        'ok' => true,
                        'body' => is_string($body) ? $body : '',
                    ];
                }

                $ultimoErrno = $errno;
                $ultimoError = $error;

                // Solo reintentar sin CA bundle si el error fue específicamente de certificado local faltante en Windows
                if ($verificarSsl && in_array($errno, [60, 77], true)) {
                    continue;
                }

                if ($httpCode === 403) {
                    return [
                        'ok' => false,
                        'sinConexion' => false,
                        'message' => 'GitHub limitó temporalmente las consultas. Intenta nuevamente en unos minutos.',
                    ];
                }

                if ($httpCode === 404) {
                    return [
                        'ok' => false,
                        'sinConexion' => false,
                        'message' => 'No se encontró el repositorio o la rama configurada en GitHub.',
                    ];
                }

                break;
            }

            $esSinConexion = in_array($ultimoErrno, [6, 7, 28, 35, 56], true);
            return [
                'ok' => false,
                'sinConexion' => $esSinConexion,
                'message' => $esSinConexion
                    ? 'No se pudo conectar con GitHub. Verifica tu conexión a internet.'
                    : ('Error al comunicarse con GitHub: ' . ($ultimoError ?: 'respuesta no válida')),
            ];
        }

        // Respaldo con streams nativos de PHP si cURL no está habilitado
        if (!ini_get('allow_url_fopen')) {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'PHP no tiene habilitado cURL ni allow_url_fopen en php.ini.',
            ];
        }

        $contexto = stream_context_create([
            'http' => [
                'method' => 'GET',
                'header' => implode("\r\n", $headers) . "\r\n",
                'timeout' => $timeout,
                'follow_location' => 1,
                'ignore_errors' => true,
            ],
            'ssl' => [
                'verify_peer' => false,
                'verify_peer_name' => false,
            ],
        ]);

        $contenido = @file_get_contents($url, false, $contexto);
        if ($contenido === false) {
            return [
                'ok' => false,
                'sinConexion' => true,
                'message' => 'No se pudo conectar con GitHub. Verifica tu conexión a internet.',
            ];
        }

        $statusLine = $http_response_header[0] ?? '';
        if (!preg_match('/\s2\d{2}\b/', $statusLine)) {
            return [
                'ok' => false,
                'sinConexion' => false,
                'message' => 'GitHub devolvió un error al consultar la actualización.',
            ];
        }

        if ($guardarEn !== null) {
            if (@file_put_contents($guardarEn, $contenido) === false) {
                return [
                    'ok' => false,
                    'sinConexion' => false,
                    'message' => 'No se pudo guardar el paquete descargado.',
                ];
            }
            return ['ok' => true, 'body' => ''];
        }

        return ['ok' => true, 'body' => $contenido];
    }

    private function descomprimirZip(string $zipPath, string $destinoDir): array
    {
        if (class_exists('ZipArchive')) {
            $zip = new ZipArchive();
            if ($zip->open($zipPath) !== true) {
                return [
                    'ok' => false,
                    'message' => 'No se pudo abrir el paquete ZIP de actualización.',
                ];
            }
            $extraido = $zip->extractTo($destinoDir);
            $zip->close();

            if (!$extraido) {
                return [
                    'ok' => false,
                    'message' => 'No se pudo descomprimir el paquete de actualización.',
                ];
            }

            return ['ok' => true];
        }

        // Respaldo automático en Windows si php_zip no está activo en PHPDesktop
        if (stripos(PHP_OS, 'WIN') === 0 && function_exists('exec')) {
            $zipPs = str_replace("'", "''", str_replace('/', '\\', $zipPath));
            $destPs = str_replace("'", "''", str_replace('/', '\\', $destinoDir));
            $cmd = sprintf(
                'powershell -NoProfile -NonInteractive -Command "Expand-Archive -LiteralPath \'%s\' -DestinationPath \'%s\' -Force"',
                $zipPs,
                $destPs
            );
            $salida = [];
            $codigo = 1;
            @exec($cmd . ' 2>&1', $salida, $codigo);

            if ($codigo === 0) {
                return ['ok' => true];
            }
        }

        return [
            'ok' => false,
            'message' => 'No está disponible la extensión ZipArchive de PHP para descomprimir la actualización.',
        ];
    }

    private function encontrarRaizExtraida(string $tempBase): ?string
    {
        if (file_exists($tempBase . '/index.php') && file_exists($tempBase . '/app/config/routes.php')) {
            return $tempBase;
        }

        $items = @scandir($tempBase);
        if (!is_array($items)) {
            return null;
        }

        foreach ($items as $item) {
            if ($item === '.' || $item === '..') {
                continue;
            }
            $candidato = $tempBase . '/' . $item;
            if (
                is_dir($candidato) &&
                file_exists($candidato . '/index.php') &&
                file_exists($candidato . '/app/config/routes.php')
            ) {
                return $candidato;
            }
        }

        return null;
    }

    private function esRutaProtegida(string $rutaRelativa): bool
    {
        $normalizada = ltrim(str_replace('\\', '/', $rutaRelativa), '/');
        $lower = strtolower($normalizada);

        if ($lower === '.git' || strpos($lower, '.git/') === 0) {
            return true;
        }

        if ($lower === '.env' || strpos($lower, '.env.') === 0) {
            return true;
        }

        if ($lower === 'app/database/backups' || strpos($lower, 'app/database/backups/') === 0) {
            return true;
        }

        if (
            $lower === 'app/database/actualizaciones_estado.json' ||
            $lower === 'app/database/respaldos_config.json' ||
            $lower === 'app/database/respaldos_estado.json' ||
            $lower === 'app/database/schema.sql'
        ) {
            return true;
        }

        // Proteger database.db y cualquier archivo SQLite real (permitiendo únicamente database.demo.db)
        if ($lower !== 'app/database/database.demo.db') {
            if (
                preg_match('/\.(db|db-wal|db-shm|sqlite|sqlite3)$/i', $lower) ||
                $lower === 'app/database/database.db'
            ) {
                return true;
            }
        }

        return false;
    }

    private function copiarArchivosActualizados(string $origenDir, string $destinoDir): array
    {
        $copiados = 0;
        $errores = [];

        $iterador = new RecursiveIteratorIterator(
            new RecursiveDirectoryIterator($origenDir, RecursiveDirectoryIterator::SKIP_DOTS),
            RecursiveIteratorIterator::SELF_FIRST
        );

        foreach ($iterador as $elemento) {
            $rutaAbsoluta = str_replace('\\', '/', $elemento->getPathname());
            $rutaRelativa = ltrim(substr($rutaAbsoluta, strlen($origenDir)), '/');

            if ($rutaRelativa === '' || $this->esRutaProtegida($rutaRelativa)) {
                continue;
            }

            $rutaDestino = $destinoDir . '/' . $rutaRelativa;

            if ($elemento->isDir()) {
                if (!is_dir($rutaDestino)) {
                    @mkdir($rutaDestino, 0775, true);
                }
                continue;
            }

            $dirPadre = dirname($rutaDestino);
            if (!is_dir($dirPadre)) {
                @mkdir($dirPadre, 0775, true);
            }

            if (@copy($rutaAbsoluta, $rutaDestino)) {
                $copiados++;
            } else {
                $errores[] = $rutaRelativa;
            }
        }

        return [
            'copiados' => $copiados,
            'errores' => $errores,
        ];
    }

    private function crearRespaldoPrevio(): array
    {
        if (!file_exists($this->dbRealPath)) {
            return [
                'ok' => true,
                'archivo' => null,
            ];
        }

        if (!is_dir($this->backupsDir) && !@mkdir($this->backupsDir, 0775, true)) {
            return [
                'ok' => false,
                'message' => 'No se pudo crear la carpeta de respaldos antes de actualizar.',
            ];
        }

        $nombreRespaldo = 'database_pre_update_' . date('Ymd_His') . '.db';
        $destino = $this->backupsDir . '/' . $nombreRespaldo;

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

        if (!$respaldado) {
            return [
                'ok' => false,
                'message' => 'No se pudo respaldar database.db antes de actualizar. Operación cancelada por seguridad.',
            ];
        }

        $this->depurarRespaldosAntiguos();

        return [
            'ok' => true,
            'archivo' => $nombreRespaldo,
        ];
    }

    private function depurarRespaldosAntiguos(): void
    {
        $archivos = glob($this->backupsDir . '/database_pre_update_*.db');
        if (!is_array($archivos) || count($archivos) <= self::MAX_RESPALDOS_AUTO) {
            return;
        }

        rsort($archivos);
        $sobrantes = array_slice($archivos, self::MAX_RESPALDOS_AUTO);
        foreach ($sobrantes as $viejo) {
            @unlink($viejo);
        }
    }

    private function leerCommitDesdeGitLocal(): ?string
    {
        $headPath = $this->rootPath . '/.git/HEAD';
        if (!file_exists($headPath)) {
            return null;
        }

        $contenido = trim((string) @file_get_contents($headPath));
        if ($contenido === '') {
            return null;
        }

        if (strpos($contenido, 'ref:') === 0) {
            $ref = trim(substr($contenido, 4));
            $refPath = $this->rootPath . '/.git/' . $ref;
            if (file_exists($refPath)) {
                $sha = trim((string) @file_get_contents($refPath));
                return preg_match('/^[0-9a-f]{40}$/i', $sha) ? $sha : null;
            }

            $packedRefs = $this->rootPath . '/.git/packed-refs';
            if (file_exists($packedRefs)) {
                $lineas = @file($packedRefs, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
                if (is_array($lineas)) {
                    foreach ($lineas as $linea) {
                        if ($linea[0] === '#' || $linea[0] === '^') {
                            continue;
                        }
                        $partes = preg_split('/\s+/', trim($linea));
                        if (count($partes) >= 2 && $partes[1] === $ref && preg_match('/^[0-9a-f]{40}$/i', $partes[0])) {
                            return $partes[0];
                        }
                    }
                }
            }

            return null;
        }

        return preg_match('/^[0-9a-f]{40}$/i', $contenido) ? $contenido : null;
    }

    private function leerArchivoEstado(): array
    {
        if (!file_exists($this->estadoPath)) {
            return [];
        }

        $raw = @file_get_contents($this->estadoPath);
        if (!is_string($raw) || $raw === '') {
            return [];
        }

        $data = json_decode($raw, true);
        return is_array($data) ? $data : [];
    }

    private function guardarArchivoEstado(array $estado): void
    {
        $dir = dirname($this->estadoPath);
        if (!is_dir($dir)) {
            @mkdir($dir, 0775, true);
        }

        @file_put_contents(
            $this->estadoPath,
            json_encode($estado, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
        );
    }

    private function formatearFechaIsoLocal(string $fechaIso): string
    {
        if ($fechaIso === '') {
            return '';
        }

        try {
            $dt = new DateTime($fechaIso);
            $dt->setTimezone(new DateTimeZone('America/Costa_Rica'));
            return $dt->format('d/m/Y h:i a');
        } catch (Throwable $e) {
            return $fechaIso;
        }
    }

    private function eliminarDirectorioRecursivo(string $dir): void
    {
        if (!is_dir($dir)) {
            return;
        }

        $iterador = new RecursiveIteratorIterator(
            new RecursiveDirectoryIterator($dir, RecursiveDirectoryIterator::SKIP_DOTS),
            RecursiveIteratorIterator::CHILD_FIRST
        );

        foreach ($iterador as $item) {
            if ($item->isDir()) {
                @rmdir($item->getPathname());
            } else {
                @unlink($item->getPathname());
            }
        }

        @rmdir($dir);
    }
}
