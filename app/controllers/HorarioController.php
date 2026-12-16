<?php

class HorarioController
{
    private $etiquetaModel;

    public function __construct()
    {
        $this->etiquetaModel = model('EtiquetaHorario');
    }

    // Ruta que va a la vista de "horario"
    public function index()
    {
        view('horario/horario');
    }

    private function enviarJson(array $payload, int $status = 200): void
    {
        http_response_code($status);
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

    private function longitudTexto(string $texto): int
    {
        if (function_exists('mb_strlen')) {
            return mb_strlen($texto, 'UTF-8');
        }
        $conteo = preg_match_all('/./u', $texto);
        return $conteo !== false ? $conteo : strlen($texto);
    }

    public function apiObtenerEtiquetas()
    {
        try {
            $etiquetas = $this->etiquetaModel->obtenerTodas();
            $this->enviarJson([
                'success' => true,
                'data' => $etiquetas,
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'message' => 'No se pudieron obtener las etiquetas del horario.',
            ], 500);
        }
    }

    public function apiCrearEtiqueta()
    {
        try {
            $datos = $this->leerBodyJson();
            $nombre = trim(preg_replace('/\s+/', ' ', (string) ($datos['nombre'] ?? '')));
            $color = EtiquetaHorario::normalizarColor((string) ($datos['color'] ?? ''));

            if ($nombre === '') {
                $this->enviarJson([
                    'success' => false,
                    'message' => 'El nombre de la etiqueta es obligatorio.',
                ], 422);
                return;
            }

            if ($this->longitudTexto($nombre) > 24) {
                $this->enviarJson([
                    'success' => false,
                    'message' => 'El nombre de la etiqueta debe tener máximo 24 caracteres.',
                ], 422);
                return;
            }

            if ($this->etiquetaModel->existeNombre($nombre)) {
                $this->enviarJson([
                    'success' => false,
                    'message' => 'Ya existe una etiqueta con ese nombre.',
                ], 409);
                return;
            }

            $id = $this->etiquetaModel->crear($nombre, $color);

            $this->enviarJson([
                'success' => true,
                'message' => 'Etiqueta creada correctamente.',
                'data' => [
                    'idEtiqueta' => $id,
                    'nombre' => $nombre,
                    'color' => $color,
                ],
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'message' => 'No se pudo crear la etiqueta.',
            ], 500);
        }
    }

    public function apiActualizarEtiqueta($id = null)
    {
        try {
            $idInt = (int) $id;
            $datos = $this->leerBodyJson();
            $nombre = trim(preg_replace('/\s+/', ' ', (string) ($datos['nombre'] ?? '')));
            $color = EtiquetaHorario::normalizarColor((string) ($datos['color'] ?? ''));

            if ($idInt <= 0) {
                $this->enviarJson([
                    'success' => false,
                    'message' => 'ID de etiqueta no válido.',
                ], 400);
                return;
            }

            if ($nombre === '') {
                $this->enviarJson([
                    'success' => false,
                    'message' => 'El nombre de la etiqueta es obligatorio.',
                ], 422);
                return;
            }

            if ($this->longitudTexto($nombre) > 24) {
                $this->enviarJson([
                    'success' => false,
                    'message' => 'El nombre de la etiqueta debe tener máximo 24 caracteres.',
                ], 422);
                return;
            }

            if ($this->etiquetaModel->existeNombre($nombre, $idInt)) {
                $this->enviarJson([
                    'success' => false,
                    'message' => 'Ya existe otra etiqueta con ese nombre.',
                ], 409);
                return;
            }

            $this->etiquetaModel->actualizar($idInt, $nombre, $color);

            $this->enviarJson([
                'success' => true,
                'message' => 'Etiqueta actualizada correctamente.',
                'data' => [
                    'idEtiqueta' => $idInt,
                    'nombre' => $nombre,
                    'color' => $color,
                ],
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'message' => 'No se pudo actualizar la etiqueta.',
            ], 500);
        }
    }

    public function apiEliminarEtiqueta($id = null)
    {
        try {
            $idInt = (int) $id;
            if ($idInt <= 0) {
                $this->enviarJson([
                    'success' => false,
                    'message' => 'ID de etiqueta no válido.',
                ], 400);
                return;
            }

            $this->etiquetaModel->eliminar($idInt);

            $this->enviarJson([
                'success' => true,
                'message' => 'Etiqueta eliminada correctamente.',
            ]);
        } catch (Throwable $e) {
            $this->enviarJson([
                'success' => false,
                'message' => 'No se pudo eliminar la etiqueta.',
            ], 500);
        }
    }
}
