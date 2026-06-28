# Task Management API

Backend basico para registrar y administrar tareas.

## Arquitectura

La estructura es simple para una primera entrega:

- `src/server.js`: inicia el servidor.
- `src/app.js`: configura Express, middlewares, rutas y Swagger.
- `src/db.js`: conecta con SQLite y crea la tabla `tasks`.
- `src/routes/tasks.routes.js`: contiene los endpoints REST.
- `tests/tasks.test.js`: pruebas de integracion con Supertest.

## Requisitos

- Node.js instalado.
- npm instalado.

## Instalacion

```bash
npm install
```

## Ejecutar el servidor

```bash
npm run dev
```

La API queda disponible en:

```text
http://localhost:3000
```

La documentacion Swagger queda en:

```text
http://localhost:3000/api-docs
```

## Endpoints principales

```text
GET    /health
GET    /api/tasks
GET    /api/tasks/:id
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id
```

## Crear una tarea

```json
{
  "title": "Prepare final project",
  "description": "Build a basic REST API",
  "priority": "high",
  "status": "pending",
  "assigned_user": "sofia"
}
```

Valores permitidos:

- `priority`: `low`, `medium`, `high`
- `status`: `pending`, `in_progress`, `done`

## Filtros

Se pueden consultar tareas por usuario asignado, estado o prioridad:

```text
GET /api/tasks?assigned_user=sofia
GET /api/tasks?status=pending
GET /api/tasks?priority=high
GET /api/tasks?assigned_user=sofia&status=pending&priority=high
```

## Pruebas

```bash
npm test
```

## Git y GitHub

Comandos basicos para guardar el progreso:

```bash
git init
git add .
git commit -m "feat: add basic task api"
```

Para subirlo a GitHub, primero crea un repositorio vacio en GitHub y despues ejecuta:

```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git branch -M main
git push -u origin main
```

## Nota sobre la base de datos

Se usa SQLite para simplificar la primera entrega. La base se crea automaticamente en `data/tasks.sqlite` cuando se ejecuta la API.
