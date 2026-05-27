# TaskCampus — Backend

API REST construida con **Python + FastAPI** para gestionar tareas académicas.

## Requisitos

- Python 3.10 o superior

## Instalación

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
```

## Ejecución

```bash
uvicorn main:app --reload
```

La API queda disponible en: `http://localhost:8000`

Documentación interactiva: `http://localhost:8000/docs`

## Endpoints

| Método | Ruta              | Descripción                       |
|--------|-------------------|-----------------------------------|
| GET    | /tasks            | Lista todas las tareas            |
| GET    | /tasks/summary    | Devuelve resumen estadístico      |
| GET    | /tasks/{id}       | Devuelve una tarea por ID         |
| POST   | /tasks            | Crea una nueva tarea              |
| PUT    | /tasks/{id}       | Actualiza una tarea existente     |
| DELETE | /tasks/{id}       | Elimina una tarea por ID          |

## Parámetros de filtro (GET /tasks)

| Parámetro  | Valores posibles                        |
|------------|-----------------------------------------|
| estado     | `pendiente`, `en proceso`, `finalizada` |
| prioridad  | `baja`, `media`, `alta`                 |
| asignatura | texto parcial (búsqueda insensible)     |

Ejemplo: `GET /tasks?estado=pendiente&prioridad=alta`

## Estructura de una tarea

```json
{
  "id": "uuid-generado-automaticamente",
  "titulo": "Entregar informe de cálculo",
  "descripcion": "Capítulos 3 y 4 del libro",
  "asignatura": "Cálculo II",
  "fecha_entrega": "2026-06-15",
  "prioridad": "alta",
  "estado": "pendiente"
}
```

## Persistencia

Los datos se guardan en `backend/data/tasks.json`.  
Si el archivo no existe al iniciar, se crea automáticamente con una lista vacía.
