<?php

class Usuario
{
    private $db;

    public function __construct()
    {
        require_once dirname(__DIR__) . '/config/connection.php';
        $this->db = Database::getInstance()->getConnection();
    }

    public function obtenerUsuarios()
    {
        $query = "
            SELECT
                u.idUsuario,
                u.nombre,
                u.apellido1,
                u.apellido2,
                COUNT(um.idMedicamento) AS total_medicamentos
            FROM Usuarios u
            LEFT JOIN Usuarios_Medicamentos um ON um.idUsuario = u.idUsuario
            GROUP BY u.idUsuario
            ORDER BY u.nombre ASC, u.apellido1 ASC, u.apellido2 ASC
        ";

        $stmt = $this->db->prepare($query);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function existeUsuario($nombre, $apellido1 = '', $apellido2 = '', $idExcluir = null)
    {
        $query = "
            SELECT COUNT(*) AS total
            FROM Usuarios
            WHERE LOWER(TRIM(nombre)) = LOWER(TRIM(:nombre))
              AND LOWER(TRIM(COALESCE(apellido1, ''))) = LOWER(TRIM(:apellido1))
              AND LOWER(TRIM(COALESCE(apellido2, ''))) = LOWER(TRIM(:apellido2))
        ";

        $params = [
            ':nombre' => trim((string) $nombre),
            ':apellido1' => trim((string) $apellido1),
            ':apellido2' => trim((string) $apellido2),
        ];

        if ($idExcluir !== null) {
            $query .= " AND idUsuario != :idExcluir";
            $params[':idExcluir'] = (int) $idExcluir;
        }

        $stmt = $this->db->prepare($query);
        $stmt->execute($params);
        $resultado = $stmt->fetch(PDO::FETCH_ASSOC);

        return ((int) ($resultado['total'] ?? 0)) > 0;
    }

    public function crearUsuario($datos)
    {
        $nombre = trim((string) ($datos['nombre'] ?? ''));
        $apellido1 = trim((string) ($datos['apellido1'] ?? ''));
        $apellido2 = trim((string) ($datos['apellido2'] ?? ''));

        $query = "
            INSERT INTO Usuarios (nombre, apellido1, apellido2)
            VALUES (:nombre, :apellido1, :apellido2)
        ";

        $stmt = $this->db->prepare($query);
        $creado = $stmt->execute([
            ':nombre' => $nombre,
            ':apellido1' => $apellido1 !== '' ? $apellido1 : null,
            ':apellido2' => $apellido2 !== '' ? $apellido2 : null,
        ]);

        if (!$creado) {
            return false;
        }

        return [
            'idUsuario' => (int) $this->db->lastInsertId(),
            'nombre' => $nombre,
            'apellido1' => $apellido1 !== '' ? $apellido1 : null,
            'apellido2' => $apellido2 !== '' ? $apellido2 : null,
        ];
    }

    public function actualizarUsuario($idUsuario, $datos)
    {
        $nombre = trim((string) ($datos['nombre'] ?? ''));
        $apellido1 = trim((string) ($datos['apellido1'] ?? ''));
        $apellido2 = trim((string) ($datos['apellido2'] ?? ''));

        $query = "
            UPDATE Usuarios
            SET nombre = :nombre,
                apellido1 = :apellido1,
                apellido2 = :apellido2
            WHERE idUsuario = :id
        ";

        $stmt = $this->db->prepare($query);
        $actualizado = $stmt->execute([
            ':nombre' => $nombre,
            ':apellido1' => $apellido1 !== '' ? $apellido1 : null,
            ':apellido2' => $apellido2 !== '' ? $apellido2 : null,
            ':id' => (int) $idUsuario,
        ]);

        if (!$actualizado) {
            return false;
        }

        return [
            'idUsuario' => (int) $idUsuario,
            'nombre' => $nombre,
            'apellido1' => $apellido1 !== '' ? $apellido1 : null,
            'apellido2' => $apellido2 !== '' ? $apellido2 : null,
        ];
    }

    public function eliminarUsuario($idUsuario)
    {
        $idUsuario = (int) $idUsuario;

        try {
            $this->db->beginTransaction();

            $stmtMeds = $this->db->prepare(
                "SELECT idMedicamento FROM Usuarios_Medicamentos WHERE idUsuario = :id"
            );
            $stmtMeds->execute([':id' => $idUsuario]);
            $idsMedicamentos = $stmtMeds->fetchAll(PDO::FETCH_COLUMN);

            $stmtFichas = $this->db->prepare(
                "DELETE FROM Fichas_Medicas WHERE idUsuario = :id"
            );
            $stmtFichas->execute([':id' => $idUsuario]);

            $stmtRelaciones = $this->db->prepare(
                "DELETE FROM Usuarios_Medicamentos WHERE idUsuario = :id"
            );
            $stmtRelaciones->execute([':id' => $idUsuario]);

            $stmtUsuario = $this->db->prepare(
                "DELETE FROM Usuarios WHERE idUsuario = :id"
            );
            $stmtUsuario->execute([':id' => $idUsuario]);

            foreach ($idsMedicamentos as $idMedicamento) {
                $this->eliminarMedicamentoSiHuerfano((int) $idMedicamento);
            }

            $this->db->commit();
            return true;
        } catch (PDOException $error) {
            if ($this->db->inTransaction()) {
                $this->db->rollBack();
            }
            return false;
        }
    }

    private function eliminarMedicamentoSiHuerfano($idMedicamento)
    {
        $stmtRel = $this->db->prepare(
            "SELECT COUNT(*) AS total FROM Usuarios_Medicamentos WHERE idMedicamento = :id"
        );
        $stmtRel->execute([':id' => $idMedicamento]);
        if ((int) (($stmtRel->fetch(PDO::FETCH_ASSOC)['total'] ?? 0)) > 0) {
            return;
        }

        $stmtFichas = $this->db->prepare(
            "SELECT COUNT(*) AS total FROM Fichas_Medicas WHERE idMedicamento = :id"
        );
        $stmtFichas->execute([':id' => $idMedicamento]);
        if ((int) (($stmtFichas->fetch(PDO::FETCH_ASSOC)['total'] ?? 0)) > 0) {
            return;
        }

        $stmtDel = $this->db->prepare(
            "DELETE FROM Medicamentos WHERE idMedicamento = :id"
        );
        $stmtDel->execute([':id' => $idMedicamento]);
    }
}
