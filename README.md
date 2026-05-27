# TaskCampus

## Descripción

Aplicación web para gestionar tareas académicas estudiantiles. Permite registrar, consultar, actualizar, eliminar y filtrar tareas, además de mostrar un resumen estadístico del estado de avance.

## Tecnologías utilizadas

| Capa       | Tecnología          |
|------------|---------------------|
| Frontend   | TypeScript          |
| Maquetado  | HTML                |
| Estilos    | Tailwind CSS        |
| Bundler    | Vite                |
| Backend    | Python + FastAPI    |
| Validación | Pydantic            |
| Persistencia | JSON              |
| Versionado | GitHub              |
| Metodología | Spec Driven Development |

## Estructura del proyecto

```
taskcampus/
├── specs/
│   ├── taskcampus-spec.md       # Especificación funcional SDD
│   ├── plan-tecnico.md          # Arquitectura y decisiones técnicas
│   └── tareas-desarrollo.md     # Lista de tareas de desarrollo
│
├── frontend/
│   ├── index.html               # SPA principal
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── src/
│       ├── main.ts              # Lógica de la aplicación
│       ├── api.ts               # Funciones de consumo de la API
│       ├── types.ts             # Tipos TypeScript
│       └── styles.css
│
├── backend/
│   ├── main.py                  # API REST con FastAPI
│   ├── requirements.txt
│   ├── data/
│   │   └── tasks.json           # Persistencia
│   └── README-backend.md
│
├── docs/
│   └── github-workflow.md       # Flujo de ramas y commits
│
├── README.md
└── .gitignore
```

## Instalación del backend

```bash
cd backend
python -m venv .venv
```

**Windows:**
```bash
.venv\Scripts\activate
```

**macOS / Linux:**
```bash
source .venv/bin/activate
```

```bash
pip install -r requirements.txt
```

## Instalación del frontend

```bash
cd frontend
npm install
```

## Ejecución del backend

```bash
cd backend
uvicorn main:app --reload
```

API disponible en: `http://localhost:8000`  
Documentación interactiva: `http://localhost:8000/docs`

## Ejecución del frontend

```bash
cd frontend
npm run dev
```

Interfaz disponible en: `http://localhost:5173`

> Asegúrate de tener el backend corriendo antes de abrir el frontend.

## Endpoints disponibles

| Método | Ruta             | Descripción                   |
|--------|------------------|-------------------------------|
| GET    | /tasks           | Listar tareas (con filtros)   |
| GET    | /tasks/summary   | Resumen estadístico           |
| GET    | /tasks/{id}      | Consultar tarea por ID        |
| POST   | /tasks           | Crear nueva tarea             |
| PUT    | /tasks/{id}      | Actualizar tarea existente    |
| DELETE | /tasks/{id}      | Eliminar tarea                |

**Parámetros de filtro para GET /tasks:**
- `estado`: `pendiente` | `en proceso` | `finalizada`
- `prioridad`: `baja` | `media` | `alta`
- `asignatura`: texto parcial

## Funcionalidades

- **Registrar tarea**: formulario con título, descripción, asignatura, fecha, prioridad y estado.
- **Listar tareas**: tarjetas con badges de prioridad y estado.
- **Filtrar tareas**: por estado, prioridad y asignatura en tiempo real.
- **Editar tarea**: modal con datos precargados.
- **Eliminar tarea**: confirmación antes de eliminar.
- **Resumen estadístico**: panel con totales por estado y prioridad alta.
- **Mensajes visuales**: toast de éxito/error tras cada acción.
- **Diseño responsive**: adaptable a móvil, tablet y escritorio.

## Uso de GitHub

El proyecto sigue un flujo de ramas por funcionalidad:

```
feature/specs    → especificación SDD
feature/backend  → API REST
feature/frontend → interfaz TypeScript
feature/docs     → documentación
```

Cada rama genera un Pull Request hacia `main`. Ver [`docs/github-workflow.md`](docs/github-workflow.md) para los comandos completos.

## Integrante

**Martin Alexander Peña Paladines**
