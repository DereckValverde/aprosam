<?php
//app/config/routes.php

$router = new Router();

//Ruta principal
$router->get('', ['HorarioController', 'index']);

//Rutas para el módulo de Horario
$router->get('horario', ['HorarioController', 'index']);
$router->get('etiquetas-horario', ['HorarioController', 'apiObtenerEtiquetas']);
$router->post('etiqueta-horario/crear', ['HorarioController', 'apiCrearEtiqueta']);
$router->post('etiquetas-horario/actualizar', ['HorarioController', 'apiActualizarEtiqueta']);
$router->post('etiquetas-horario/eliminar', ['HorarioController', 'apiEliminarEtiqueta']);

//Rutas para el módulo de Inventario
$router->get('inventario', ['InventarioController', 'index']);
$router->get('categorias', ['InventarioController', 'apiObtenerCategorias']);
$router->get('productos', ['InventarioController', 'apiObtenerProductos']);
$router->get('distribuidoras', ['InventarioController', 'apiObtenerDistribuidoras']);

//Rutas para el módulo de Medicamento
$router->get('medicamentos', ['MedicamentosController', 'index']);
$router->get('medicamentos/usuario', ['MedicamentosController', 'apiObtenerPorUsuario']);
$router->post('medicamentos/crear', ['MedicamentosController', 'apiCrearMedicamento']);
$router->post('medicamentos/actualizar', ['MedicamentosController', 'apiActualizarMedicamento']);
$router->post('medicamentos/eliminar', ['MedicamentosController', 'apiEliminarMedicamento']);

//Rutas para el módulo de configuraciones
$router->get('configuraciones', ['ConfiguracionesController', 'index']);
$router->get('configuraciones/horario', ['ConfiguracionesController', 'horario']);
$router->get('configuraciones/medicamentos', ['ConfiguracionesController', 'medicamentos']);
$router->get('configuraciones/inventario', ['ConfiguracionesController', 'inventario']);
$router->get('configuraciones/actualizaciones', ['ConfiguracionesController', 'actualizaciones']);
$router->get('configuraciones/respaldos', ['ConfiguracionesController', 'respaldos']);

//Configuraciones: Actualizaciones desde GitHub
$router->get('actualizaciones/estado', ['ActualizacionesController', 'apiEstado']);
$router->get('actualizaciones/verificar', ['ActualizacionesController', 'apiVerificar']);
$router->post('actualizaciones/aplicar', ['ActualizacionesController', 'apiAplicar']);
$router->post('actualizaciones/revertir', ['ActualizacionesController', 'apiRevertir']);

//Configuraciones: Respaldos automáticos y manuales hacia Telegram
$router->get('respaldos/estado', ['RespaldosController', 'apiEstado']);
$router->post('respaldos/configuracion', ['RespaldosController', 'apiGuardarConfiguracion']);
$router->post('respaldos/probar', ['RespaldosController', 'apiProbarConexion']);
$router->post('respaldos/ejecutar', ['RespaldosController', 'apiRespaldarAhora']);
$router->post('respaldos/auto', ['RespaldosController', 'apiVerificarAutomatico']);

//Inventario: Crear un producto
$router->post('producto/crear', ['InventarioController', 'apiCrearProducto']);

//Inventario: Actualizar un producto
$router->post('productos/actualizar', ['InventarioController', 'apiActualizarProducto']);

//Inventario: Ajustar el stock actual de un producto
$router->post('productos/actualizar-stock', ['InventarioController', 'apiActualizarStock']);

//Inventario: Eliminar un producto
$router->post('productos/eliminar', ['InventarioController', 'apiEliminarProducto']);

//Medicamentos: CRUD de usuarios
$router->get('usuarios', ['UsuariosController', 'apiObtenerUsuarios']);
$router->post('usuario/crear', ['UsuariosController', 'apiCrearUsuario']);
$router->post('usuarios/actualizar', ['UsuariosController', 'apiActualizarUsuario']);
$router->post('usuarios/eliminar', ['UsuariosController', 'apiEliminarUsuario']);

//Configuraciones: Crear una categoría
$router->post('categoria/crear', ['InventarioController', 'apiCrearCategoria']);

//Configuraciones: Crear una colaboradora
$router->post('colaboradora/crear', ['ColaboradorasController', 'apiCrearColaboradora']);

//Configuraciones: Actualizar una colaboradora
$router->post('colaboradoras/actualizar', ['ColaboradorasController', 'apiActualizarColaboradora']);

//Configuraciones: Actualizar una categoría
$router->post('categorias/actualizar', ['InventarioController', 'apiActualizarCategoria']);

//Configuraciones: eliminar una categoría
$router->post('categorias/eliminar', ['InventarioController', 'apiEliminarCategoria']);

//Configuraciones: CRUD de proveedores (distribuidoras)
$router->post('distribuidora/crear', ['InventarioController', 'apiCrearDistribuidora']);
$router->post('distribuidoras/actualizar', ['InventarioController', 'apiActualizarDistribuidora']);
$router->post('distribuidoras/eliminar', ['InventarioController', 'apiEliminarDistribuidora']);

//Configuraciones: eliminar una colaboradora
$router->post('colaboradoras/eliminar', ['ColaboradorasController', 'apiEliminarColaboradora']);

//Ruta de prueba para obtener colaboradoras
$router->get('colaboradoras', ['ColaboradorasController', 'apiColaboradoras']);

//Rutas de errores
$router->get('error/404', ['ErrorController', 'error404']);

return $router;
