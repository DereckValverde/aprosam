# Sistema de Gestión Administrativa — APROSAM

Aplicación web local de escritorio desarrollada en **PHP nativo (MVC)**, **SQLite** y **JavaScript** como proyecto de Trabajo Comunal Universitario (TCU) para la **Asociación para la Promoción de la Salud Mental (APROSAM)**.

El sistema digitaliza tres procesos operativos diarios que anteriormente se realizaban de forma manual, funcionando **100 % sin conexión a internet** mediante [PHP Desktop](https://github.com/cztomczak/phpdesktop) y ofreciendo soporte responsivo / PWA para uso complementario en tablet y celular.

---

## Módulos principales

### 1. Horario mensual
- Generación dinámica del calendario según mes y año, con asignación de turnos de mañana y tarde mediante **arrastrar y soltar** (*drag & drop*).
- Gestión de **sustituciones** entre paréntesis con recálculo automático del contador de turnos por colaboradora y filtro visual individual.
- Sombreado de días especiales y **etiquetas de borde personalizables** (ej. *Verduras*, *Feriado*, *Diario*).
- Conservación automática del horario en sesión al navegar entre módulos y exportación a **PDF horizontal** en una sola hoja.

![Módulo de Horario](docs/screenshots/horario.png)

### 2. Inventario
- Recuento físico mensual de existencias (abarrotes, artículos de limpieza, artículos personales, etc.) con guardado inmediato, filtros por categoría/proveedor, búsqueda y ordenamiento.
- Cálculo automático de reposición (`Existencias ideales − Existencias actuales`) y generación de la **Lista de Diario en PDF** agrupada por categoría, lista para imprimir o compartir.

![Módulo de Inventario](docs/screenshots/inventario.png)

### 3. Control de Medicamentos
- Confección de fichas médicas por residente con autocompletado de medicamentos frecuentes, alta rápida de medicamentos nuevos, columna de **Cantidad**, calendario en español y validaciones de fechas (ingreso/vencimiento) y lote.
- **Lista editable de fichas** para preparar varios usuarios antes de imprimir y exportación a un único **PDF** con dos copias por ficha en la misma hoja (frente y reverso del envase).

![Módulo de Medicamentos](docs/screenshots/medicamentos.png)

### 4. Configuraciones y Mantenimiento
- **Catálogos (CRUD):** administración de colaboradoras, etiquetas del horario con selector de color y vista previa, usuarios residentes, medicamentos frecuentes, productos, categorías y proveedores (con protección referencial).
- **Actualizaciones desde GitHub:** verificación e instalación de nuevas versiones desde la aplicación con respaldo previo de la base de datos.
- **Respaldos en Telegram:** copias de seguridad automáticas y manuales de la base de datos hacia un chat privado de Telegram.
- **Modo oscuro global:** persistente en toda la interfaz, manteniendo siempre fondo blanco en los documentos PDF generados.

---

## Arquitectura y tecnologías

- **Backend:** PHP 8 (arquitectura MVC propia con `Router` y modelos PDO, sin frameworks externos).
- **Base de datos:** SQLite (`PDO_SQLITE`) con creación/migración segura de tablas y **base de datos de demostración anónima** (`app/database/database.demo.db`).
- **Frontend:** HTML5, CSS3 (modo claro/oscuro y diseño responsivo), JavaScript Vanilla y Service Worker (PWA).
- **Librerías locales (offline):** SweetAlert2, jsPDF, html2pdf.js, Flatpickr y Bootstrap Icons.
- **Empaquetado de escritorio:** PHP Desktop.

```text
├── app/
│   ├── config/          # Configuración global, conexión SQLite y rutas
│   ├── controllers/     # Controladores de módulos y APIs JSON
│   ├── core/            # Enrutador propio (Router.php)
│   ├── database/        # Base de datos demo anónima (database.demo.db)
│   ├── helpers/         # Carga de vistas, modelos y versionado de assets
│   ├── models/          # Modelos SQLite, actualizador GitHub y respaldos Telegram
│   └── views/           # Vistas HTML/PHP y layouts reutilizables
├── docs/screenshots/    # Capturas de demostración
├── public/assets/       # CSS, JS, íconos y librerías locales
├── index.php
└── sw.js
```

> **Privacidad de datos:** por seguridad, la base de datos de producción (`database.db`) y las credenciales locales de Telegram (`respaldos_config.json`) están excluidas mediante `.gitignore`. Al ejecutar el proyecto por primera vez, el sistema crea automáticamente una copia local a partir de `database.demo.db` con datos ficticios para pruebas.

---

## Requisitos y ejecución local

### Requisitos
- Windows con [PHP Desktop](https://github.com/cztomczak/phpdesktop) (PHP 8 con extensión `pdo_sqlite` habilitada; `curl` y `zip` para actualizaciones y respaldos).

### Instrucciones de ejecución
1. Descargue y descomprima [PHP Desktop](https://github.com/cztomczak/phpdesktop).
2. Descargue el archivo `.zip` de este repositorio desde GitHub y descomprímalo.
3. **Renombre la carpeta descomprimida del proyecto a `www`**.
4. Abra la carpeta de PHP Desktop y sustituya su carpeta `www` por la carpeta `www` que acaba de renombrar.
5. Ejecute el archivo `.exe` de PHP Desktop para iniciar el sistema.

---

## Autor

Desarrollado por **Dereck Valverde Madrigal** — Trabajo Comunal Universitario (TCU), Universidad Fidélitas.
