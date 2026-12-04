<?php

class Usuario
{

    private $db;

    public function __construct()
    {
        $this->db = Database::getInstance()->getConnection();
    }

    public function obtenerUsuarios()
    {
        $query = "
        SELECT * FROM usuarios
        ORDER BY nombre ASC;
        ";

        $stmt = $this->db->prepare($query);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
