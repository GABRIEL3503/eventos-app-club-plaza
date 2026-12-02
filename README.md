# Club Plaza — Eventos deportivos

Plataforma web para publicar, descubrir y administrar los eventos deportivos del **Club Atlético Plaza Huincul**: fútbol, básquet, vóley, natación, pádel y boxeo.

Trabajo Práctico Final Integrador de **Programación Web Avanzada** (UNCo). El proyecto evolucionó a lo largo de la cursada:

- **TP3:** frontend en React con datos locales.
- **TP4:** migración a Laravel + Inertia.js + React, con los eventos en MySQL.
- **TP Final:** plataforma dinámica con autenticación, roles y permisos, CRUD de eventos, subida de imágenes y panel de administración.

## Integrantes

| Nombre | Legajo | GitHub |
|---|---|---|
| Dario Stefanovic | FAI-53732 | `dariostefanovic-afk` |
| Tania Agüero | FAI-5692 | `Taniaaguero-gif` |
| Jorge Medina | FAI-5713 | `GABRIEL3503` |

## Tecnologías

- **Backend:** PHP 8.2, Laravel 12, Eloquent ORM
- **Base de datos:** MySQL (MariaDB vía XAMPP)
- **Puente backend–frontend:** Inertia.js
- **Frontend:** React, Tailwind CSS v4, Lucide React
- **Build:** Vite
- **Organización:** GitHub Projects

## Funcionalidades

**Público (sin iniciar sesión)**
- Listado de eventos paginado desde Laravel.
- Búsqueda y filtros (ver Funcionalidades adicionales), resueltos en el servidor.
- Página de detalle de cada evento (`/eventos/{id}`).

**Autenticación (hecha manualmente, sin paquetes)**
- Registro e inicio de sesión con la fachada `Auth` (`Auth::attempt()`, `Auth::login()`, `Auth::logout()`).
- Contraseñas encriptadas con `Hash::make`.
- Regeneración de la sesión al iniciar sesión, e invalidación de la sesión y del token al cerrarla.
- Formularios en React con el hook `useForm` de Inertia.
- Todo usuario registrado recibe el rol **Organizador**.

**Panel privado (`/dashboard`)**
- CRUD completo de eventos: crear, editar y eliminar.
- Validaciones en el backend (`EventRequest`): título, descripción, fecha, ubicación, precio, categoría, imagen, formato (jpg, png, webp) y tamaño máximo (2 MB).
- Los errores de validación se muestran en los formularios de React.
- Subida de imágenes con `Storage::disk('public')` en `storage/app/public/events`.

**Funcionalidades adicionales (3 puntos)**
- **Filtros avanzados (2 pts):** búsqueda por título o ubicación, categoría, rango de precios y rango de fechas. Se resuelven en el servidor con Eloquent y se mantienen en la URL al cambiar de página.
- **Modo oscuro (1 pt):** switch global en el header para cambiar el tema, gestionado con React y Tailwind CSS.

**Roles y permisos**
- Modelo relacional de 5 tablas: `users`, `roles`, `permissions`, `role_user`, `permission_role`.
- **Administrador:** ve, edita y elimina cualquier evento. Este rol se asigna únicamente desde un seeder.
- **Organizador:** gestiona solo los eventos que creó.
- La autorización se hace en el servidor con `EventPolicy` y `Gate::authorize()`, consultando los permisos guardados en la base.
- Los permisos viajan a React por Inertia, y los botones de editar y eliminar se ocultan si el usuario no tiene permiso.

## Requisitos

- PHP 8.2 o superior
- Composer
- Node.js y npm
- XAMPP (MySQL)

## Instalación y ejecución

**1. Clonar e instalar las dependencias**

```bash
git clone https://github.com/GABRIEL3503/eventos-app-club-plaza.git
cd eventos-app-club-plaza

composer install
npm install
```

**2. Configurar el entorno**

```bash
cp .env.example .env
php artisan key:generate
```

> En Windows (PowerShell / CMD) usar `copy .env.example .env`.

En el archivo `.env`, revisar los datos de la base:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=eventos_db
DB_USERNAME=root
DB_PASSWORD=
```

**3. Crear la base de datos**

Con MySQL iniciado en XAMPP, crear en phpMyAdmin una base vacía llamada `eventos_db`.

**4. Migraciones, seeders y storage**

```bash
php artisan migrate:fresh --seed
php artisan storage:link
```

- `migrate:fresh --seed` crea todas las tablas y carga roles, permisos, usuarios, categorías y eventos de prueba.
- `storage:link` permite que se vean las imágenes subidas desde el formulario.

**5. Levantar el proyecto en dos terminales**

```bash
php artisan serve
```

```bash
npm run dev
```

Abrir **http://127.0.0.1:8000/eventos**

## Credenciales de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@clubplaza.com` | `password` |
| Organizador | `organizador@clubplaza.com` | `password` |

También se puede crear una cuenta nueva desde `/register`; queda con el rol Organizador.

## Rutas principales

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `/eventos` | Público | Listado paginado con filtros avanzados |
| GET | `/eventos/{event}` | Público | Detalle del evento |
| GET / POST | `/login` | Invitado | Inicio de sesión |
| GET / POST | `/register` | Invitado | Registro |
| POST | `/logout` | Autenticado | Cerrar sesión |
| GET | `/dashboard` | Autenticado | Panel de eventos |
| GET / POST | `/eventos/crear`, `/eventos` | Autenticado + Policy | Crear evento |
| GET / PUT | `/eventos/{event}/editar`, `/eventos/{event}` | Autenticado + Policy | Editar evento |
| DELETE | `/eventos/{event}` | Autenticado + Policy | Eliminar evento |

## Base de datos

```
users ──< events >── categories
  │
  └──< role_user >── roles ──< permission_role >── permissions
```

- Un **usuario** tiene muchos eventos; una **categoría** tiene muchos eventos.
- Cada **evento** pertenece a un usuario y a una categoría (`user_id`, `category_id`).
- Usuarios ↔ roles y roles ↔ permisos son relaciones muchos a muchos, a través de tablas pivote.

## Estructura principal

```
eventos-app/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Auth/LoginController.php
│   │   │   ├── Auth/RegisterController.php
│   │   │   ├── DashboardController.php
│   │   │   └── EventController.php
│   │   ├── Middleware/HandleInertiaRequests.php
│   │   └── Requests/EventRequest.php
│   ├── Models/ (User, Event, Category, Role, Permission)
│   └── Policies/EventPolicy.php
├── database/
│   ├── migrations/
│   └── seeders/ (DatabaseSeeder, RoleSeeder, CategorySeeder, EventSeeder)
├── resources/js/
│   ├── Components/ (Header, EventCard, FormField, Pagination, EventActions…)
│   ├── Layouts/AppLayout.jsx
│   └── Pages/
│       ├── Auth/ (Login, Register)
│       ├── Events/ (Index, Show, Form)
│       └── Dashboard.jsx
└── routes/web.php
```

##Organización del equipo##

Las tareas se organizaron en un tablero de GitHub Projects, vinculado al repositorio, donde cada tarea tiene un responsable asignado.

Tablero del proyecto: https://github.com/users/GABRIEL3503/projects/1
### Aportes de cada integrante

| Integrante | Tareas |
|---|---|
| **Dario Stefanovic** | Corrección de estilos del TP4 (colores y precio gratuito) · Modelos `Role` y `Permission` con sus relaciones en `User` · Login, registro y logout manual (controladores, rutas y páginas) · **Filtros avanzados** (precio, fechas, categoría y búsqueda) |
| **Tania Agüero** | `EventPolicy` con reglas por rol · Seeders idempotentes · Vistas de dashboard, formulario de eventos, detalle y paginación en React · **Modo oscuro** |
| **Jorge Medina** | Tabla `categories` y claves foráneas en `events` · Migración de roles, permisos y tablas pivote · Seeder de roles y usuarios · Backend del CRUD (validaciones, subida de imágenes, autorización y dashboard) |

> El detalle de cada aporte se puede ver en el historial de commits del repositorio y en el tablero del proyecto.
## Presentación

Diapositivas de la defensa final: [presentacion-tp-final.pdf](docs/presentacion/presentacion-tp-final.pdf)
## Capturas

**Listado público de eventos (sesión de Administrador)**

![Página de eventos](docs/capturas/pagina-eventos.png)

**Panel de administración `/dashboard`**

![Dashboard del administrador](docs/capturas/dashboard-admin.png)

**Tabla `events` en phpMyAdmin, con las claves foráneas `user_id` y `category_id`**

![Tabla events](docs/capturas/phpmyadmin-events.png)
