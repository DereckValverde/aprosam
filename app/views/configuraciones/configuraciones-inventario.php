<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <?php require_once LAYOUT_PATH . 'pwa.php'; ?>
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/header.css' ?>">
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/bootstrap-icons/bootstrap-icons.min.css' ?>">
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/main.css' ?>">
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/configuraciones/configuraciones.css' ?>">
    <link rel="stylesheet" href="<?= BASE_URL . 'public/assets/css/configuraciones/configuraciones-inventario.css' ?>">
    <title>Configuraciones del sistema | Inventario</title>
</head>

<body>

    <?php
    $paginaActual = 'configuraciones';
    $seccionConfiguracion = 'inventario';
    require_once LAYOUT_PATH . 'header.php';
    ?>

    <div class="config-layout">

        <?php require_once LAYOUT_PATH . 'sidebar-configuraciones.php'; ?>

        <main class="content">
            <div class="tabs-bar-config" role="tablist" aria-label="Secciones de inventario">
                <button type="button" class="tab-config-btn activa" role="tab" aria-selected="true" data-tab="productos">
                    <i class="bi bi-box-seam" aria-hidden="true"></i>
                    <span>Productos</span>
                    <span class="tab-contador" id="tabContadorProductos">0</span>
                </button>
                <button type="button" class="tab-config-btn" role="tab" aria-selected="false" data-tab="catalogos">
                    <i class="bi bi-tags" aria-hidden="true"></i>
                    <span>Categorías y Proveedores</span>
                    <span class="tab-contador" id="tabContadorCatalogos">0</span>
                </button>
            </div>

            <div class="contenedor-principal">

                <!-- Pestaña 1: CRUD completo de Productos (pantalla completa) -->
                <section class="contenedor-productos tab-panel-config activa" data-panel="productos">

                    <div class="toolbar-productos-config">
                        <div class="toolbar-filtros-grupo">
                            <div class="buscador-productos-config">
                                <i class="bi bi-search" aria-hidden="true"></i>
                                <input
                                    type="text"
                                    id="buscarProductoConfig"
                                    placeholder="Buscar producto..."
                                    autocomplete="off">
                                <button
                                    type="button"
                                    id="btnLimpiarBusquedaProducto"
                                    class="btn-limpiar-input oculto"
                                    aria-label="Limpiar búsqueda"
                                    title="Limpiar búsqueda">
                                    <i class="bi bi-x-lg"></i>
                                </button>
                            </div>

                            <select id="filtroCategoriaProductoConfig" class="filtro-select-config" aria-label="Filtrar por categoría">
                                <option value="">Todas las categorías</option>
                            </select>

                            <select id="filtroDistribuidoraProductoConfig" class="filtro-select-config" aria-label="Filtrar por proveedor">
                                <option value="">Todos los proveedores</option>
                            </select>

                            <button
                                type="button"
                                id="btnLimpiarFiltrosProducto"
                                class="btn-limpiar-filtros-config oculto"
                                title="Restablecer filtros">
                                <i class="bi bi-arrow-counterclockwise"></i>
                                <span>Limpiar</span>
                            </button>
                        </div>

                        <button type="button" class="btn-anadir-nuevo-producto">
                            <i class="bi bi-plus-lg"></i>
                            <span>Añadir producto</span>
                        </button>
                    </div>

                    <div class="tabla-productos-config-wrap">
                        <table class="tabla-productos-config">
                            <thead>
                                <tr>
                                    <th class="col-producto">
                                        <button type="button" class="btn-orden-config" data-campo="nombre_producto">
                                            <span>Producto</span>
                                            <span class="icono-orden-config"></span>
                                        </button>
                                    </th>
                                    <th class="col-categoria centrado">
                                        <button type="button" class="btn-orden-config btn-orden-centrado" data-campo="nombre_categoria">
                                            <span>Categoría</span>
                                            <span class="icono-orden-config"></span>
                                        </button>
                                    </th>
                                    <th class="col-proveedor centrado">
                                        <button type="button" class="btn-orden-config btn-orden-centrado" data-campo="nombre_distribuidora">
                                            <span>Proveedor</span>
                                            <span class="icono-orden-config"></span>
                                        </button>
                                    </th>
                                    <th class="col-ideal centrado">
                                        <button type="button" class="btn-orden-config btn-orden-centrado" data-campo="stock_ideal">
                                            <span>Existencias ideales</span>
                                            <span class="icono-orden-config"></span>
                                        </button>
                                    </th>
                                    <th class="col-acciones centrado">Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="cuerpoTablaProductosConfig">
                                <!-- Productos inyectados desde JS -->
                            </tbody>
                        </table>
                    </div>

                    <div class="productos-footer">
                        <span class="footer-total-productos">0 productos registrados</span>
                    </div>

                </section>

                <!-- Pestaña 2: Categorías y Proveedores lado a lado -->
                <div class="columna-catalogos tab-panel-config" data-panel="catalogos">

                    <section class="contenedor-categorias">

                        <div class="categorias-header">
                            <div>
                                <h2>Categorías</h2>
                                <p>Clasificación de productos del inventario.</p>
                            </div>

                            <button type="button" class="btn-anadir-nueva-categoria" title="Añadir categoría">
                                <i class="bi bi-plus-lg"></i>
                                <span>Añadir categoría</span>
                            </button>
                        </div>

                        <div class="lista-categorias">
                            <!-- Lista de categorías inyectadas desde JS -->
                        </div>

                        <div class="categorias-footer">
                            <span class="footer-total-categorias">0 categorías registradas</span>
                        </div>

                    </section>

                    <section class="contenedor-proveedores">

                        <div class="proveedores-header">
                            <div>
                                <h2>Proveedores</h2>
                                <p>Distribuidoras asociadas al inventario.</p>
                            </div>

                            <button type="button" class="btn-anadir-nuevo-proveedor" title="Añadir proveedor">
                                <i class="bi bi-plus-lg"></i>
                                <span>Añadir proveedor</span>
                            </button>
                        </div>

                        <div class="lista-proveedores">
                            <!-- Lista de proveedores inyectada desde JS -->
                        </div>

                        <div class="proveedores-footer">
                            <span class="footer-total-proveedores">0 proveedores registrados</span>
                        </div>

                    </section>

                </div>

            </div>
        </main>

        <!-- Modal editar categoría -->
        <div class="modal-overlay-edit">
            <div class="form-container modal-editar-categoria">
                <div class="modal-header">
                    <h2>Editar categoría</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formActualizarCategoria" autocomplete="off">
                    <div class="form-group">
                        <label for="categoriaEditarNombre">Nombre</label>
                        <input
                            type="text"
                            id="categoriaEditarNombre"
                            name="nombre"
                            value=""
                            required>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-guardar">Guardar cambios</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal crear categoría -->
        <div class="modal-overlay-create">
            <div class="form-container modal-crear-categoria">
                <div class="modal-header">
                    <h2>Añadir categoría</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formCrearCategoria" autocomplete="off">
                    <div class="form-group">
                        <label for="categoriaCrearNombre">Nombre</label>
                        <input
                            type="text"
                            id="categoriaCrearNombre"
                            name="nombre"
                            value=""
                            required>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-anadir-categoria">Añadir categoría</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal eliminar categoría -->
        <div class="modal-overlay-eliminar">
            <div class="form-container modal-eliminar-categoria">
                <div class="modal-header">
                    <h2>Eliminar categoría</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <p class="mensaje-eliminar" id="mensajeEliminarCategoria"></p>

                <div class="modal-buttons">
                    <button type="button" class="btn-cancelar">Cancelar</button>
                    <button type="button" class="btn-confirmar-eliminar">Sí, eliminar</button>
                </div>
            </div>
        </div>

        <!-- Modal crear producto -->
        <div class="modal-overlay-producto-create">
            <div class="form-container modal-crear-producto-config">
                <div class="modal-header">
                    <h2>Añadir producto</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formCrearProductoConfig" autocomplete="off">
                    <div class="form-group">
                        <label for="productoCrearNombre">Nombre del producto</label>
                        <input
                            type="text"
                            id="productoCrearNombre"
                            name="nombre"
                            placeholder="Ej. Arroz grano entero 2 kg"
                            required>
                    </div>

                    <div class="form-row-2">
                        <div class="form-group">
                            <label for="productoCrearCategoria">Categoría</label>
                            <select id="productoCrearCategoria" name="idCategoria" required>
                                <option value="" selected disabled>Seleccione una categoría</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="productoCrearDistribuidora">Proveedor</label>
                            <select id="productoCrearDistribuidora" name="idDistribuidora" required>
                                <option value="" selected disabled>Seleccione un proveedor</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="productoCrearStockIdeal">Existencias ideales</label>
                        <input
                            type="number"
                            id="productoCrearStockIdeal"
                            name="stockIdeal"
                            min="0"
                            step="1"
                            placeholder="Ej. 6"
                            required>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-anadir-categoria">Añadir producto</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal editar producto -->
        <div class="modal-overlay-producto-edit">
            <div class="form-container modal-editar-producto-config">
                <div class="modal-header">
                    <h2>Editar producto</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formActualizarProductoConfig" autocomplete="off">
                    <div class="form-group">
                        <label for="productoEditarNombre">Nombre del producto</label>
                        <input
                            type="text"
                            id="productoEditarNombre"
                            name="nombre"
                            required>
                    </div>

                    <div class="form-row-2">
                        <div class="form-group">
                            <label for="productoEditarCategoria">Categoría</label>
                            <select id="productoEditarCategoria" name="idCategoria" required>
                                <option value="" disabled>Seleccione una categoría</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="productoEditarDistribuidora">Proveedor</label>
                            <select id="productoEditarDistribuidora" name="idDistribuidora" required>
                                <option value="" disabled>Seleccione un proveedor</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="productoEditarStockIdeal">Existencias ideales</label>
                        <input
                            type="number"
                            id="productoEditarStockIdeal"
                            name="stockIdeal"
                            min="0"
                            step="1"
                            required>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-guardar">Guardar cambios</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal eliminar producto -->
        <div class="modal-overlay-producto-eliminar">
            <div class="form-container modal-eliminar-producto-config">
                <div class="modal-header">
                    <h2>Eliminar producto</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <p class="mensaje-eliminar" id="mensajeEliminarProductoConfig"></p>

                <div class="modal-buttons">
                    <button type="button" class="btn-cancelar">Cancelar</button>
                    <button type="button" class="btn-confirmar-eliminar">Sí, eliminar</button>
                </div>
            </div>
        </div>

        <!-- Modal crear proveedor -->
        <div class="modal-overlay-proveedor-create">
            <div class="form-container modal-crear-proveedor">
                <div class="modal-header">
                    <h2>Añadir proveedor</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formCrearProveedor" autocomplete="off">
                    <div class="form-group">
                        <label for="proveedorCrearNombre">Nombre del proveedor</label>
                        <input
                            type="text"
                            id="proveedorCrearNombre"
                            name="nombre"
                            placeholder="Ej. Supercoop"
                            required>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-anadir-categoria">Añadir proveedor</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal editar proveedor -->
        <div class="modal-overlay-proveedor-edit">
            <div class="form-container modal-editar-proveedor">
                <div class="modal-header">
                    <h2>Editar proveedor</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <form action="#" method="POST" id="formActualizarProveedor" autocomplete="off">
                    <div class="form-group">
                        <label for="proveedorEditarNombre">Nombre del proveedor</label>
                        <input
                            type="text"
                            id="proveedorEditarNombre"
                            name="nombre"
                            required>
                    </div>

                    <div class="modal-buttons">
                        <button type="button" class="btn-cancelar">Cancelar</button>
                        <button type="submit" class="btn-guardar">Guardar cambios</button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Modal eliminar proveedor -->
        <div class="modal-overlay-proveedor-eliminar">
            <div class="form-container modal-eliminar-proveedor">
                <div class="modal-header">
                    <h2>Eliminar proveedor</h2>
                    <i class="bi bi-x-lg closeModal" role="button" aria-label="Cerrar"></i>
                </div>

                <p class="mensaje-eliminar" id="mensajeEliminarProveedor"></p>

                <div class="modal-buttons">
                    <button type="button" class="btn-cancelar">Cancelar</button>
                    <button type="button" class="btn-confirmar-eliminar">Sí, eliminar</button>
                </div>
            </div>
        </div>

    </div>

</body>

<script src="<?= BASE_URL ?>public/assets/js/sweetalert2.all.min.js"></script>
<script>
    const BASE_URL = "<?= BASE_URL ?>";
</script>
<script src="<?= BASE_URL . 'public/assets/js/configuraciones/configuraciones-inventario.js' ?>"></script>

</html>
