<?php
$seccionConfiguracion = $seccionConfiguracion ?? '';
$esSeccionMantenimiento = in_array($seccionConfiguracion, ['actualizaciones', 'respaldos'], true);
?>

<aside class="sidebar">

    <div class="sidebar-brand">
        <span class="sidebar-brand-icon">
            <i class="bi bi-gear"></i>
        </span>
        <div class="sidebar-brand-text">
            <p class="sidebar-title">Configuraciones del sistema</p>
            <p class="sidebar-subtitle">Ajustes generales</p>
        </div>
    </div>

    <nav aria-label="Secciones de configuración">
        <ul class="sidebar-menu">
            <li>
                <a<?= $seccionConfiguracion === 'horario' ? ' class="active" aria-current="page"' : '' ?> href="<?= BASE_URL . 'configuraciones/horario' ?>">
                    <i class="bi bi-calendar3"></i>Horario
                </a>
            </li>
            <li>
                <a<?= $seccionConfiguracion === 'medicamentos' ? ' class="active" aria-current="page"' : '' ?> href="<?= BASE_URL . 'configuraciones/medicamentos' ?>">
                    <i class="bi bi-capsule"></i>Medicamentos
                </a>
            </li>
            <li>
                <a<?= $seccionConfiguracion === 'inventario' ? ' class="active" aria-current="page"' : '' ?> href="<?= BASE_URL . 'configuraciones/inventario' ?>">
                    <i class="bi bi-box-seam"></i>Inventario
                </a>
            </li>
        </ul>

        <hr class="sidebar-divider">

        <details class="sidebar-admin-card"<?= $esSeccionMantenimiento ? ' open' : '' ?>>
            <summary class="sidebar-admin-summary">
                <span class="sidebar-admin-label">
                    <i class="bi bi-wrench-adjustable"></i>
                    <span>Mantenimiento</span>
                </span>
                <i class="bi bi-chevron-down sidebar-admin-chevron" aria-hidden="true"></i>
            </summary>

            <ul class="sidebar-menu sidebar-admin-menu">
                <li>
                    <a<?= $seccionConfiguracion === 'actualizaciones' ? ' class="active" aria-current="page"' : '' ?> href="<?= BASE_URL . 'configuraciones/actualizaciones' ?>">
                        <i class="bi bi-arrow-repeat"></i>Actualizaciones
                    </a>
                </li>
                <li>
                    <a<?= $seccionConfiguracion === 'respaldos' ? ' class="active" aria-current="page"' : '' ?> href="<?= BASE_URL . 'configuraciones/respaldos' ?>">
                        <i class="bi bi-cloud-arrow-up"></i>Respaldos
                    </a>
                </li>
            </ul>
        </details>
    </nav>

</aside>
