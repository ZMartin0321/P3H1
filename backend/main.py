import json
import uuid
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

DATA_FILE = Path(__file__).parent / "data" / "tasks.json"

app = FastAPI(title="TaskCampus API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- Modelos ----------

class TaskInput(BaseModel):
    titulo: str = Field(..., min_length=1, max_length=200)
    descripcion: str = Field(default="")
    asignatura: str = Field(..., min_length=1, max_length=100)
    fecha_entrega: str = Field(..., pattern=r"^\d{4}-\d{2}-\d{2}$")
    prioridad: str = Field(..., pattern=r"^(baja|media|alta)$")
    estado: str = Field(default="pendiente", pattern=r"^(pendiente|en proceso|finalizada)$")


class Task(TaskInput):
    id: str


class Summary(BaseModel):
    total: int
    pendientes: int
    en_proceso: int
    finalizadas: int
    alta_prioridad: int


# ---------- Persistencia ----------

def load_tasks() -> list[dict]:
    if not DATA_FILE.exists():
        DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
        DATA_FILE.write_text("[]", encoding="utf-8")
    content = DATA_FILE.read_text(encoding="utf-8").strip()
    if not content:
        return []
    return json.loads(content)


def save_tasks(tasks: list[dict]) -> None:
    DATA_FILE.write_text(json.dumps(tasks, ensure_ascii=False, indent=2), encoding="utf-8")


# ---------- Endpoints ----------

@app.get("/tasks/summary", response_model=Summary, tags=["Tasks"])
def get_summary():
    tasks = load_tasks()
    return Summary(
        total=len(tasks),
        pendientes=sum(1 for t in tasks if t["estado"] == "pendiente"),
        en_proceso=sum(1 for t in tasks if t["estado"] == "en proceso"),
        finalizadas=sum(1 for t in tasks if t["estado"] == "finalizada"),
        alta_prioridad=sum(1 for t in tasks if t["prioridad"] == "alta"),
    )


@app.get("/tasks", response_model=list[Task], tags=["Tasks"])
def list_tasks(
    estado: Optional[str] = None,
    prioridad: Optional[str] = None,
    asignatura: Optional[str] = None,
):
    tasks = load_tasks()
    if estado:
        tasks = [t for t in tasks if t["estado"] == estado]
    if prioridad:
        tasks = [t for t in tasks if t["prioridad"] == prioridad]
    if asignatura:
        tasks = [t for t in tasks if asignatura.lower() in t["asignatura"].lower()]
    return tasks


@app.get("/tasks/{task_id}", response_model=Task, tags=["Tasks"])
def get_task(task_id: str):
    tasks = load_tasks()
    for task in tasks:
        if task["id"] == task_id:
            return task
    raise HTTPException(status_code=404, detail="Tarea no encontrada")


@app.post("/tasks", response_model=Task, status_code=201, tags=["Tasks"])
def create_task(body: TaskInput):
    tasks = load_tasks()
    new_task = {"id": str(uuid.uuid4()), **body.model_dump()}
    tasks.append(new_task)
    save_tasks(tasks)
    return new_task


@app.put("/tasks/{task_id}", response_model=Task, tags=["Tasks"])
def update_task(task_id: str, body: TaskInput):
    tasks = load_tasks()
    for i, task in enumerate(tasks):
        if task["id"] == task_id:
            tasks[i] = {"id": task_id, **body.model_dump()}
            save_tasks(tasks)
            return tasks[i]
    raise HTTPException(status_code=404, detail="Tarea no encontrada")


@app.delete("/tasks/{task_id}", status_code=204, tags=["Tasks"])
def delete_task(task_id: str):
    tasks = load_tasks()
    new_tasks = [t for t in tasks if t["id"] != task_id]
    if len(new_tasks) == len(tasks):
        raise HTTPException(status_code=404, detail="Tarea no encontrada")
    save_tasks(new_tasks)
