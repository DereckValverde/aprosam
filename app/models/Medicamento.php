<?php

class Medicamento
{
    private $db;

    public function __construct()
    {
        require_once dirname(__DIR__) . '/config/connection.php';
        $this->db = Database::getInstance()->getConnection();
    }

    public function obtenerPorUsuario($idUsuario)
    {
        $query = "SELECT m.idMedicamento, m.nombre
                  FROM Medicamentos m
                  INNER JOIN Usuarios_Medicamentos um ON um.idMedicamento = m.idMedicamento
                  WHERE um.idUsuario = :idUsuario
                  ORDER BY m.nombre ASC";

        $stmt = $this->db->prepare($query);
        $stmt->execute([
            ':idUsuario' => $idUsuario
        ]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function crearParaUsuario($idUsuario, $nombre)
    {
        $nombre = trim($nombre);

        try {
            $this->db->beginTransaction();

            $idMedicamento = $this->obtenerIdPorNombre($nombre);

            if (!$idMedicamento) {
                $queryCrear = "INSERT INTO Medicamentos (nombre) VALUES (:nombre)";
                $stmtCrear = $this->db->prepare($queryCrear);
                $stmtCrear->execute([
                    ':nombre' => $nombre
                ]);

                $idMedicamento = (int) $this->db->lastInsertId();
            } else {
                $idMedicamento = (int) $idMedicamento;
            }

            $queryRelacion = "INSERT OR IGNORE INTO Usuarios_Medicamentos (idUsuario, idMedicamento)
                              VALUES (:idUsuario, :idMedicamento)";
            $stmtRelacion = $this->db->prepare($queryRelacion);
            $stmtRelacion->execute([
                ':idUsuario' => $idUsuario,
                ':idMedicamento' => $idMedicamento
            ]);

            $this->db->commit();

            return [
                'idMedicamento' => $idMedicamento,
                'nombre' => $nombre
            ];
        } catch (PDOException $error) {
            if ($this->db->inTransaction()) {
                $this->db->rollBack();
            }
            return false;
        }
    }

    public function actualizarNombreParaUsuario($idUsuario, $idMedicamento, $nombre)
    {
        $nombre = trim($nombre);

        try {
            $this->db->beginTransaction();

            $idExistente = $this->obtenerIdPorNombre($nombre);
            $idExistente = $idExistente ? (int) $idExistente : null;
            $idMedicamento = (int) $idMedicamento;

            // Si ya existe otro medicamento con ese nombre, reasignar la relación al existente.
            if ($idExistente !== null && $idExistente !== $idMedicamento) {
                $queryRelacion = "INSERT OR IGNORE INTO Usuarios_Medicamentos (idUsuario, idMedicamento)
                                  VALUES (:idUsuario, :idMedicamentoNuevo)";
                $stmtRelacion = $this->db->prepare($queryRelacion);
                $stmtRelacion->execute([
                    ':idUsuario' => $idUsuario,
                    ':idMedicamentoNuevo' => $idExistente
                ]);

                $queryEliminarRelacion = "DELETE FROM Usuarios_Medicamentos
                                          WHERE idUsuario = :idUsuario AND idMedicamento = :idMedicamentoAnterior";
                $stmtEliminarRelacion = $this->db->prepare($queryEliminarRelacion);
                $stmtEliminarRelacion->execute([
                    ':idUsuario' => $idUsuario,
                    ':idMedicamentoAnterior' => $idMedicamento
                ]);

                $this->eliminarMedicamentoSiNoTieneRelaciones($idMedicamento);

                $this->db->commit();
                return [
                    'idMedicamento' => $idExistente,
                    'nombre' => $nombre
                ];
            }

            // Si el medicamento está compartido con otros usuarios, separar para no renombrarles a todos.
            $totalRelaciones = $this->contarRelacionesMedicamento($idMedicamento);
            if ($totalRelaciones > 1) {
                $queryCrear = "INSERT INTO Medicamentos (nombre) VALUES (:nombre)";
                $stmtCrear = $this->db->prepare($queryCrear);
                $stmtCrear->execute([':nombre' => $nombre]);
                $nuevoId = (int) $this->db->lastInsertId();

                $queryEliminarRelacion = "DELETE FROM Usuarios_Medicamentos
                                          WHERE idUsuario = :idUsuario AND idMedicamento = :idMedicamentoAnterior";
                $stmtEliminarRelacion = $this->db->prepare($queryEliminarRelacion);
                $stmtEliminarRelacion->execute([
                    ':idUsuario' => $idUsuario,
                    ':idMedicamentoAnterior' => $idMedicamento
                ]);

                $queryNuevaRelacion = "INSERT INTO Usuarios_Medicamentos (idUsuario, idMedicamento)
                                       VALUES (:idUsuario, :idMedicamentoNuevo)";
                $stmtNuevaRelacion = $this->db->prepare($queryNuevaRelacion);
                $stmtNuevaRelacion->execute([
                    ':idUsuario' => $idUsuario,
                    ':idMedicamentoNuevo' => $nuevoId
                ]);

                $this->db->commit();
                return [
                    'idMedicamento' => $nuevoId,
                    'nombre' => $nombre
                ];
            }

            // Solo lo usa este usuario: actualizar nombre directamente.
            $query = "UPDATE Medicamentos SET nombre = :nombre WHERE idMedicamento = :idMedicamento";
            $stmt = $this->db->prepare($query);
            $stmt->execute([
                ':nombre' => $nombre,
                ':idMedicamento' => $idMedicamento
            ]);

            $this->db->commit();
            return [
                'idMedicamento' => $idMedicamento,
                'nombre' => $nombre
            ];
        } catch (PDOException $error) {
            if ($this->db->inTransaction()) {
                $this->db->rollBack();
            }
            return false;
        }
    }

    public function eliminarDeUsuario($idUsuario, $idMedicamento)
    {
        try {
            $this->db->beginTransaction();

            $queryRelacion = "DELETE FROM Usuarios_Medicamentos
                              WHERE idUsuario = :idUsuario AND idMedicamento = :idMedicamento";
            $stmtRelacion = $this->db->prepare($queryRelacion);
            $stmtRelacion->execute([
                ':idUsuario' => $idUsuario,
                ':idMedicamento' => $idMedicamento
            ]);

            $this->eliminarMedicamentoSiNoTieneRelaciones($idMedicamento);

            $this->db->commit();
            return true;
        } catch (PDOException $error) {
            if ($this->db->inTransaction()) {
                $this->db->rollBack();
            }
            return false;
        }
    }

    public function existeAsignacion($idUsuario, $nombre, $idMedicamentoExcluir = null)
    {
        $query = "SELECT COUNT(*) AS total
                  FROM Medicamentos m
                  INNER JOIN Usuarios_Medicamentos um ON um.idMedicamento = m.idMedicamento
                  WHERE um.idUsuario = :idUsuario
                    AND LOWER(TRIM(m.nombre)) = LOWER(TRIM(:nombre))";

        $params = [
            ':idUsuario' => $idUsuario,
            ':nombre' => trim($nombre)
        ];

        if ($idMedicamentoExcluir !== null) {
            $query .= " AND m.idMedicamento != :idMedicamentoExcluir";
            $params[':idMedicamentoExcluir'] = $idMedicamentoExcluir;
        }

        $stmt = $this->db->prepare($query);
        $stmt->execute($params);
        $resultado = $stmt->fetch(PDO::FETCH_ASSOC);

        return ((int) ($resultado['total'] ?? 0)) > 0;
    }

    public function perteneceAUsuario($idUsuario, $idMedicamento)
    {
        $query = "SELECT COUNT(*) AS total
                  FROM Usuarios_Medicamentos
                  WHERE idUsuario = :idUsuario AND idMedicamento = :idMedicamento";

        $stmt = $this->db->prepare($query);
        $stmt->execute([
            ':idUsuario' => $idUsuario,
            ':idMedicamento' => $idMedicamento
        ]);

        $resultado = $stmt->fetch(PDO::FETCH_ASSOC);
        return ((int) ($resultado['total'] ?? 0)) > 0;
    }

    private function contarRelacionesMedicamento($idMedicamento)
    {
        $query = "SELECT COUNT(*) AS total FROM Usuarios_Medicamentos WHERE idMedicamento = :idMedicamento";
        $stmt = $this->db->prepare($query);
        $stmt->execute([':idMedicamento' => $idMedicamento]);
        $resultado = $stmt->fetch(PDO::FETCH_ASSOC);
        return (int) ($resultado['total'] ?? 0);
    }

    private function obtenerIdPorNombre($nombre)
    {
        $query = "SELECT idMedicamento
                  FROM Medicamentos
                  WHERE LOWER(TRIM(nombre)) = LOWER(TRIM(:nombre))
                  LIMIT 1";

        $stmt = $this->db->prepare($query);
        $stmt->execute([
            ':nombre' => trim($nombre)
        ]);

        $resultado = $stmt->fetch(PDO::FETCH_ASSOC);
        return $resultado['idMedicamento'] ?? null;
    }

    private function eliminarMedicamentoSiNoTieneRelaciones($idMedicamento)
    {
        $queryUsuarios = "SELECT COUNT(*) AS total FROM Usuarios_Medicamentos WHERE idMedicamento = :idMedicamento";
        $stmtUsuarios = $this->db->prepare($queryUsuarios);
        $stmtUsuarios->execute([':idMedicamento' => $idMedicamento]);
        $usuarios = (int) (($stmtUsuarios->fetch(PDO::FETCH_ASSOC)['total'] ?? 0));

        if ($usuarios > 0) {
            return;
        }

        $queryFichas = "SELECT COUNT(*) AS total FROM Fichas_Medicas WHERE idMedicamento = :idMedicamento";
        $stmtFichas = $this->db->prepare($queryFichas);
        $stmtFichas->execute([':idMedicamento' => $idMedicamento]);
        $fichas = (int) (($stmtFichas->fetch(PDO::FETCH_ASSOC)['total'] ?? 0));

        if ($fichas > 0) {
            return;
        }

        $queryEliminar = "DELETE FROM Medicamentos WHERE idMedicamento = :idMedicamento";
        $stmtEliminar = $this->db->prepare($queryEliminar);
        $stmtEliminar->execute([':idMedicamento' => $idMedicamento]);
    }
}
