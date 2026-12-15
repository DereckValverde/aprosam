<?php

class UsuariosController
{
    private $usuarioModel;

    public function __construct()
    {
        $this->usuarioModel = model('Usuario');
    }

    public function apiObtenerUsuarios()
    {
        header('Content-Type: application/json');

        $usuarios = $this->usuarioModel->obtenerUsuarios();

        if (is_array($usuarios)) {
            echo json_encode([
                'success' => true,
                'data' => $usuarios
            ]);
            return;
        }

        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error al obtener los usuarios.'
        ]);
    }

    public function apiCrearUsuario()
    {
        header('Content-Type: application/json');

        $datos = json_decode(file_get_contents('php://input'), true);
        if (!is_array($datos)) {
            $datos = $_POST;
        }

        $nombre = trim((string) ($datos['nombre'] ?? ''));
        $apellido1 = trim((string) ($datos['apellido1'] ?? ''));
        $apellido2 = trim((string) ($datos['apellido2'] ?? ''));

        if ($nombre === '') {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'El nombre es obligatorio.'
            ]);
            return;
        }

        if ($this->usuarioModel->existeUsuario($nombre, $apellido1, $apellido2)) {
            http_response_code(409);
            echo json_encode([
                'success' => false,
                'message' => 'Ya existe un usuario registrado con ese nombre.'
            ]);
            return;
        }

        $usuarioCreado = $this->usuarioModel->crearUsuario([
            'nombre' => $nombre,
            'apellido1' => $apellido1,
            'apellido2' => $apellido2,
        ]);

        if ($usuarioCreado) {
            echo json_encode([
                'success' => true,
                'message' => 'Usuario creado correctamente.',
                'data' => $usuarioCreado
            ]);
            return;
        }

        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error al crear el usuario.'
        ]);
    }

    public function apiActualizarUsuario($idUsuario = null)
    {
        header('Content-Type: application/json');

        $datos = json_decode(file_get_contents('php://input'), true);
        if (!is_array($datos)) {
            $datos = $_POST;
        }

        $nombre = trim((string) ($datos['nombre'] ?? ''));
        $apellido1 = trim((string) ($datos['apellido1'] ?? ''));
        $apellido2 = trim((string) ($datos['apellido2'] ?? ''));

        if (empty($idUsuario) || $nombre === '') {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'El usuario y el nombre son obligatorios.'
            ]);
            return;
        }

        if ($this->usuarioModel->existeUsuario($nombre, $apellido1, $apellido2, $idUsuario)) {
            http_response_code(409);
            echo json_encode([
                'success' => false,
                'message' => 'Ya existe otro usuario registrado con ese nombre.'
            ]);
            return;
        }

        $actualizado = $this->usuarioModel->actualizarUsuario($idUsuario, [
            'nombre' => $nombre,
            'apellido1' => $apellido1,
            'apellido2' => $apellido2,
        ]);

        if ($actualizado) {
            echo json_encode([
                'success' => true,
                'message' => 'Usuario actualizado correctamente.',
                'data' => $actualizado
            ]);
            return;
        }

        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error al actualizar el usuario.'
        ]);
    }

    public function apiEliminarUsuario($idUsuario = null)
    {
        header('Content-Type: application/json');

        if (empty($idUsuario)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'El identificador del usuario es obligatorio.'
            ]);
            return;
        }

        $eliminado = $this->usuarioModel->eliminarUsuario($idUsuario);

        if ($eliminado) {
            echo json_encode([
                'success' => true,
                'message' => 'Usuario eliminado correctamente.'
            ]);
            return;
        }

        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error al eliminar el usuario.'
        ]);
    }
}
