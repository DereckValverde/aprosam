<?php

class MedicamentosController
{
    private $medicamentoModel;

    public function __construct()
    {
        $this->medicamentoModel = model('Medicamento');
    }

    public function index()
    {
        view('medicamentos/medicamentos');
    }

    public function apiObtenerPorUsuario($idUsuario)
    {
        header('Content-Type: application/json');

        if (empty($idUsuario)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'El usuario es obligatorio.'
            ]);
            return;
        }

        $medicamentos = $this->medicamentoModel->obtenerPorUsuario($idUsuario);

        echo json_encode([
            'success' => true,
            'data' => $medicamentos
        ]);
    }

    public function apiCrearMedicamento()
    {
        header('Content-Type: application/json');

        $datos = json_decode(file_get_contents('php://input'), true);

        if (!is_array($datos)) {
            $datos = $_POST;
        }

        $idUsuario = trim((string) ($datos['idUsuario'] ?? ''));
        $nombre = trim((string) ($datos['nombre'] ?? ''));

        if ($idUsuario === '' || $nombre === '') {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'El usuario y el nombre del medicamento son obligatorios.'
            ]);
            return;
        }

        if ($this->medicamentoModel->existeAsignacion($idUsuario, $nombre)) {
            http_response_code(409);
            echo json_encode([
                'success' => false,
                'message' => 'Este medicamento ya está asignado a este usuario.'
            ]);
            return;
        }

        $medicamento = $this->medicamentoModel->crearParaUsuario($idUsuario, $nombre);

        if ($medicamento) {
            echo json_encode([
                'success' => true,
                'message' => 'Medicamento guardado correctamente.',
                'data' => $medicamento
            ]);
            return;
        }

        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error al guardar el medicamento.'
        ]);
    }

    public function apiActualizarMedicamento($idMedicamento)
    {
        header('Content-Type: application/json');

        $datos = json_decode(file_get_contents('php://input'), true);

        if (!is_array($datos)) {
            $datos = $_POST;
        }

        $idUsuario = trim((string) ($datos['idUsuario'] ?? ''));
        $nombre = trim((string) ($datos['nombre'] ?? ''));

        if ($idUsuario === '' || $nombre === '' || empty($idMedicamento)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'El usuario y el nombre del medicamento son obligatorios.'
            ]);
            return;
        }

        if (!$this->medicamentoModel->perteneceAUsuario($idUsuario, $idMedicamento)) {
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => 'El medicamento no pertenece a este usuario.'
            ]);
            return;
        }

        if ($this->medicamentoModel->existeAsignacion($idUsuario, $nombre, $idMedicamento)) {
            http_response_code(409);
            echo json_encode([
                'success' => false,
                'message' => 'Este medicamento ya está asignado a este usuario.'
            ]);
            return;
        }

        $actualizado = $this->medicamentoModel->actualizarNombreParaUsuario($idUsuario, $idMedicamento, $nombre);

        if ($actualizado) {
            echo json_encode([
                'success' => true,
                'message' => 'Medicamento actualizado correctamente.',
                'data' => $actualizado
            ]);
            return;
        }

        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error al actualizar el medicamento.'
        ]);
    }

    public function apiEliminarMedicamento()
    {
        header('Content-Type: application/json');

        $datos = json_decode(file_get_contents('php://input'), true);

        if (!is_array($datos)) {
            $datos = $_POST;
        }

        $idUsuario = trim((string) ($datos['idUsuario'] ?? ''));
        $idMedicamento = trim((string) ($datos['idMedicamento'] ?? ''));

        if ($idUsuario === '' || $idMedicamento === '') {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'El usuario y el medicamento son obligatorios.'
            ]);
            return;
        }

        $eliminado = $this->medicamentoModel->eliminarDeUsuario($idUsuario, $idMedicamento);

        if ($eliminado) {
            echo json_encode([
                'success' => true,
                'message' => 'Medicamento eliminado correctamente.'
            ]);
            return;
        }

        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error al eliminar el medicamento.'
        ]);
    }
}
