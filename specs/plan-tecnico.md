# Plan Técnico — TaskCampus

## Arquitectura general

TaskCampus sigue una arquitectura cliente-servidor desacoplada:

```
[Navegador]
    ↓ HTTP (fetch)
[Frontend — Vite + TypeScript + Tailwind CSS]
    ↓ HTTP REST (JSON)
[Backend — Python + FastAPI]
    ↓ lectura/escritura
[Persistencia — backend/data/tasks.json]
```

## Tecnologías utilizadas

| Capa       | Tecnología                     | Motivo                                      |
|------------|-------------------------------|---------------------------------------------|
| Frontend   | TypeScript                    | Tipado estático, mejor mantenibilidad       |
| Bundler    | Vite                          | Velocidad en desarrollo y HMR               |
| Estilos    | Tailwind CSS (CDN)            | Utilidades CSS rápidas y responsivas        |
| Backend    | Python 3.10+ / FastAPI        | API REST rápida con validación automática   |
| Validación | Pydantic                      | Modelos de datos tipados en Python          |
| CORS       | FastAPI CORSMiddleware        | Permite conexión entre puertos distintos    |
| Persistencia| Archivo JSON                 | Sin dependencias externas de base de datos  |

## Flujo frontend → backend

1. El usuario interactúa con la interfaz (formularios, botones, filtros).
2. El módulo `api.ts` realiza llamadas `fetch` al backend en `http://localhost:8000`.
3. FastAPI recibe la petición, valida con Pydantic, lee/escribe `tasks.json` y devuelve JSON.
4. El frontend actualiza el DOM dinámicamente sin recargar la página.

## Persistencia en JSON

- Ruta: `backend/data/tasks.json`
- Si el archivo no existe al iniciar, el backend lo crea automáticamente con `[]`.
- Cada tarea se almacena como objeto JSON con los campos: `id`, `titulo`, `descripcion`, `asignatura`, `fecha_entrega`, `prioridad`, `estado`.
- Las operaciones de escritura reemplazan el archivo completo (lista serializada).

## Endpoints

| Método | Ruta            | Descripción               |
|--------|-----------------|---------------------------|
| GET    | /tasks          | Devuelve lista de tareas  |
| GET    | /tasks/summary  | Devuelve resumen estadístico |
| GET    | /tasks/{id}     | Devuelve una tarea por ID |
| POST   | /tasks          | Crea una nueva tarea      |
| PUT    | /tasks/{id}     | Actualiza tarea existente |
| DELETE | /tasks/{id}     | Elimina tarea por ID      |

## Cómo se conecta el frontend con el backend

El archivo `frontend/src/api.ts` define todas las funciones de comunicación:

```typescript
const BASE_URL = 'http://localhost:8000';

export async function getTasks(): Promise<Task[]> { ... }
export async function createTask(task: TaskInput): Promise<Task> { ... }
export async function updateTask(id: string, task: TaskInput): Promise<Task> { ... }
export async function deleteTask(id: string): Promise<void> { ... }
export async function getSummary(): Promise<Summary> { ... }
```

## Cómo ejecutar el proyecto

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

El frontend queda disponible en `http://localhost:5173` y la API en `http://localhost:8000`.
