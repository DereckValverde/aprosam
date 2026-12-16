<?php

// Genera URL de recurso estático con versión basada en fecha de modificación (evita caché viejo tras actualizar)
function asset(string $path): string
{
    $limpio = ltrim($path, '/');
    $raiz = dirname(rtrim(APP_PATH, '/\\'));
    $archivo = $raiz . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $limpio);
    $version = is_file($archivo) ? (string) filemtime($archivo) : '1';

    return BASE_URL . $limpio . '?v=' . $version;
}

//Método para cargar vistas
function view(string $viewPath)
{
    $file = VIEW_PATH . '/' . $viewPath . '.php';

    if (file_exists($file)) {
        if (!headers_sent()) {
            header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
            header('Pragma: no-cache');
        }
        require_once $file;
    } else {
        die("La vista '{$viewPath}' no existe.");
    }
}

function model($model)
{
    require_once __DIR__ . '/../models/' . $model . '.php';

    return new $model();
}
