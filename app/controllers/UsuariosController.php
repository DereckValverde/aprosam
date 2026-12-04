<?php

class UsuariosController
{

    private $UsuarioModel;


    public function __construct()
    {
        $this->UsuarioModel = model('Usuario');
    }

    public function apiObtenerUsuarios()
    {
        header('Content-Type: application/json');

        $usuarios = $this->UsuarioModel->obtenerUsuarios();

        if ($usuarios) {
            echo json_encode(
                [
                    'success' => true,
                    'data' => $usuarios
                ]
            );
        } else {
            echo json_encode(
                [
                    'success' => false,
                    'message' => 'Error al obtener los usuarios.'
                ]
            );
        }
    }
}
