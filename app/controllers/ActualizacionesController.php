<?php

class ActualizacionesController
{
    private $actualizadorModel;
    private $respuestaEnviada = false;

    public function __construct()
    {
        $this->actualizadorModel = model('Actualizador');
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

    public function apiEstado()
    {
        $this->iniciarRespuestaJson();

        try {
            $this->enviarJson([
                'success' => true,
                'data' => $this->actualizadorModel->obtenerEstadoLocal(),
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'message' => 'No se pudo consultar el estado local: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function apiVerificar()
    {
        $this->iniciarRespuestaJson();

        try {
            $resultado = $this->actualizadorModel->verificarActualizaciones();

            if (!$resultado['ok']) {
                $status = !empty($resultado['sinConexion']) ? 503 : 502;
                $this->enviarJson([
                    'success' => false,
                    'sinConexion' => (bool) ($resultado['sinConexion'] ?? false),
                    'message' => $resultado['message'],
                    'estadoLocal' => $resultado['estadoLocal'] ?? null,
                ], $status);
                return;
            }

            $this->enviarJson([
                'success' => true,
                'hayActualizacion' => $resultado['hayActualizacion'],
                'estadoLocal' => $resultado['estadoLocal'],
                'remoto' => $resultado['remoto'],
                'commitsPendientes' => $resultado['commitsPendientes'],
                'totalCommitsPendientes' => $resultado['totalCommitsPendientes'],
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'sinConexion' => false,
                'message' => 'Error al verificar actualizaciones: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function apiAplicar()
    {
        $this->iniciarRespuestaJson();

        if (function_exists('set_time_limit')) {
            @set_time_limit(180);
        }
        @ini_set('memory_limit', '256M');

        try {
            $resultado = $this->actualizadorModel->aplicarActualizacion();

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
                'yaActualizado' => (bool) ($resultado['yaActualizado'] ?? false),
                'message' => $resultado['message'],
                'entrada' => $resultado['entrada'] ?? null,
                'estadoLocal' => $resultado['estadoLocal'] ?? null,
                'advertencias' => $resultado['advertencias'] ?? [],
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'sinConexion' => false,
                'message' => 'Error al aplicar la actualización: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function apiRevertir()
    {
        $this->iniciarRespuestaJson();

        if (function_exists('set_time_limit')) {
            @set_time_limit(180);
        }
        @ini_set('memory_limit', '256M');

        try {
            $resultado = $this->actualizadorModel->revertirVersionAnterior();

            if (!$resultado['ok']) {
                $this->enviarJson([
                    'success' => false,
                    'message' => $resultado['message'],
                ], 500);
                return;
            }

            $this->enviarJson([
                'success' => true,
                'message' => $resultado['message'],
                'entrada' => $resultado['entrada'] ?? null,
                'estadoLocal' => $resultado['estadoLocal'] ?? null,
                'advertencias' => $resultado['advertencias'] ?? [],
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'message' => 'Error al volver a la versión anterior: ' . $e->getMessage(),
            ], 500);
        }
    }
}
