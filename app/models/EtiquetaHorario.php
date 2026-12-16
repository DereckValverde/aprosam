<?php

require_once APP_PATH . '/config/connection.php';

class EtiquetaHorario
{
    private $db;

    public const COLORES_PERMITIDOS = [
        '#2a7336', // Verde
        '#890f94', // Morado
        '#b86a00', // Ámbar
        '#1d4ed8', // Azul
        '#b91c1c', // Rojo
        '#0f766e', // Turquesa
        '#be185d', // Rosa
        '#4338ca', // Índigo
        '#7c2d12', // Terracota
        '#334155', // Pizarra
    ];

    public function __construct()
    {
        $this->db = Database::getInstance()->getConnection();
        $this->asegurarTabla();
    }

    private function asegurarTabla(): void
    {
        $stmt = $this->db->query(
            "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'etiquetas_horario'"
        );
        $existia = (bool) $stmt->fetchColumn();

        if (!$existia) {
            $this->db->exec(
                "CREATE TABLE IF NOT EXISTS etiquetas_horario (
                    idEtiqueta INTEGER PRIMARY KEY AUTOINCREMENT,
                    nombre TEXT NOT NULL UNIQUE COLLATE NOCASE,
                    color TEXT NOT NULL DEFAULT '#2a7336'
                )"
            );

            $iniciales = [
                ['Verduras', '#2a7336'],
                ['As de Pava', '#890f94'],
                ['Diario', '#b86a00'],
            ];

            $ins = $this->db->prepare(
                "INSERT OR IGNORE INTO etiquetas_horario (nombre, color) VALUES (:nombre, :color)"
            );
            foreach ($iniciales as $item) {
                $ins->execute([
                    ':nombre' => $item[0],
                    ':color' => $item[1],
                ]);
            }
        }
    }

    public function obtenerTodas(): array
    {
        $stmt = $this->db->query(
            "SELECT idEtiqueta, nombre, color FROM etiquetas_horario ORDER BY idEtiqueta ASC"
        );
        return $stmt->fetchAll();
    }

    public function existeNombre(string $nombre, ?int $excluirId = null): bool
    {
        if ($excluirId !== null) {
            $stmt = $this->db->prepare(
                "SELECT 1 FROM etiquetas_horario WHERE LOWER(TRIM(nombre)) = LOWER(TRIM(:nombre)) AND idEtiqueta != :id LIMIT 1"
            );
            $stmt->execute([':nombre' => $nombre, ':id' => $excluirId]);
        } else {
            $stmt = $this->db->prepare(
                "SELECT 1 FROM etiquetas_horario WHERE LOWER(TRIM(nombre)) = LOWER(TRIM(:nombre)) LIMIT 1"
            );
            $stmt->execute([':nombre' => $nombre]);
        }

        return (bool) $stmt->fetchColumn();
    }

    public function crear(string $nombre, string $color): int
    {
        $stmt = $this->db->prepare(
            "INSERT INTO etiquetas_horario (nombre, color) VALUES (:nombre, :color)"
        );
        $stmt->execute([
            ':nombre' => $nombre,
            ':color' => $color,
        ]);

        return (int) $this->db->lastInsertId();
    }

    public function actualizar(int $id, string $nombre, string $color): bool
    {
        $stmt = $this->db->prepare(
            "UPDATE etiquetas_horario SET nombre = :nombre, color = :color WHERE idEtiqueta = :id"
        );
        return $stmt->execute([
            ':id' => $id,
            ':nombre' => $nombre,
            ':color' => $color,
        ]);
    }

    public function eliminar(int $id): bool
    {
        $stmt = $this->db->prepare("DELETE FROM etiquetas_horario WHERE idEtiqueta = :id");
        return $stmt->execute([':id' => $id]);
    }

    public static function normalizarColor(string $color): string
    {
        $limpio = strtolower(trim($color));
        if (preg_match('/^#[0-9a-f]{6}$/', $limpio)) {
            return $limpio;
        }
        return self::COLORES_PERMITIDOS[0];
    }
}
