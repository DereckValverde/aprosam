<?php

class RespaldosController
{
    private $respaldoModel;
    private $respuestaEnviada = false;

    public function __construct()
    {
        $this->respaldoModel = model('RespaldoTelegram');
    }

    private function iniciarRespuestaJson(): void
    {
        @ini_set('display_errors', '0');
        @ini_set('html_errors', '0');
        if (ob_get_level() === 0) {
            ob_start();
        }

        register_shutdown_function(function () {
            if ($this->respuestaEnviada) {
                return;
            }
            $ultimoError = error_get_last();
            if ($ultimoError && in_array($ultimoError['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR], true)) {
                while (ob_get_level() > 0) {
                    ob_end_clean();
                }
                if (!headers_sent()) {
                    http_response_code(500);
                    header('Content-Type: application/json; charset=utf-8');
                }
                echo json_encode([
                    'success' => false,
                    'sinConexion' => false,
                    'message' => 'Error interno de PHP: ' . ($ultimoError['message'] ?? 'error inesperado'),
                ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
            }
        });
    }

    private function enviarJson(array $payload, int $statusCode = 200): void
    {
        $this->respuestaEnviada = true;

        while (ob_get_level() > 0) {
            ob_end_clean();
        }

        http_response_code($statusCode);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }

    private function leerBodyJson(): array
    {
        $raw = file_get_contents('php://input');
        if (!is_string($raw) || trim($raw) === '') {
            return $_POST ?: [];
        }
        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : [];
    }

    public function apiEstado()
    {
        $this->iniciarRespuestaJson();

        try {
            $this->enviarJson([
                'success' => true,
                'data' => $this->respaldoModel->obtenerEstadoPublico(),
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'message' => 'No se pudo consultar el estado de respaldos: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function apiGuardarConfiguracion()
    {
        $this->iniciarRespuestaJson();

        try {
            $body = $this->leerBodyJson();
            $resultado = $this->respaldoModel->guardarConfiguracion($body);

            if (!$resultado['ok']) {
                $this->enviarJson([
                    'success' => false,
                    'message' => $resultado['message'],
                ], 422);
                return;
            }

            $this->enviarJson([
                'success' => true,
                'message' => $resultado['message'],
                'data' => $resultado['data'],
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'message' => 'No se pudo guardar la configuración: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function apiProbarConexion()
    {
        $this->iniciarRespuestaJson();

        try {
            $body = $this->leerBodyJson();
            $resultado = $this->respaldoModel->probarConexion($body);

            if (!$resultado['ok']) {
                $status = !empty($resultado['sinConexion']) ? 503 : 422;
                $this->enviarJson([
                    'success' => false,
                    'sinConexion' => (bool) ($resultado['sinConexion'] ?? false),
                    'message' => $resultado['message'],
                ], $status);
                return;
            }

            $this->enviarJson([
                'success' => true,
                'message' => $resultado['message'],
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'sinConexion' => false,
                'message' => 'Error al probar la conexión con Telegram: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function apiRespaldarAhora()
    {
        $this->iniciarRespuestaJson();

        if (function_exists('set_time_limit')) {
            @set_time_limit(90);
        }

        try {
            $resultado = $this->respaldoModel->crearRespaldoManual();

            if (!$resultado['ok']) {
                $status = !empty($resultado['sinConexion']) ? 503 : 500;
                $this->enviarJson([
                    'success' => false,
                    'sinConexion' => (bool) ($resultado['sinConexion'] ?? false),
                    'message' => $resultado['message'],
                ], $status);
                return;
            }

            $this->enviarJson([
                'success' => true,
                'message' => $resultado['message'],
                'entrada' => $resultado['entrada'] ?? null,
                'data' => $resultado['data'] ?? null,
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'sinConexion' => false,
                'message' => 'Error al crear el respaldo: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function apiVerificarAutomatico()
    {
        $this->iniciarRespuestaJson();

        if (function_exists('set_time_limit')) {
            @set_time_limit(60);
        }

        try {
            $resultado = $this->respaldoModel->verificarYRespaldarAutomatico();
            $this->enviarJson([
                'success' => (bool) ($resultado['ok'] ?? false),
                'ejecutado' => (bool) ($resultado['ejecutado'] ?? false),
                'motivo' => $resultado['motivo'] ?? null,
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'ejecutado' => false,
                'motivo' => 'error_interno',
            ]);
        }
    }
}
