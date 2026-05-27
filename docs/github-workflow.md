# GitHub Workflow — TaskCampus

Documentación del flujo de trabajo con Git y GitHub para el proyecto TaskCampus.

## 1. Inicializar repositorio

```bash
git init
git remote add origin https://github.com/TU_USUARIO/taskcampus.git
```

## 2. Rama de especificaciones

```bash
git checkout -b feature/specs
git add specs/
git commit -m "docs: agregar especificación SDD de TaskCampus"
git push -u origin feature/specs
```

## 3. Rama de backend

```bash
git checkout -b feature/backend
git add backend/
git commit -m "feat: implementar API REST de tareas en Python"
git push -u origin feature/backend
```

## 4. Rama de frontend

```bash
git checkout -b feature/frontend
git add frontend/
git commit -m "feat: implementar frontend TypeScript con Tailwind"
git push -u origin feature/frontend
```

## 5. Rama de documentación

```bash
git checkout -b feature/docs
git add docs/ README.md .gitignore
git commit -m "docs: agregar README e instrucciones de uso"
git push -u origin feature/docs
```

## 6. Crear Pull Requests en GitHub

Para cada rama, crea un Pull Request hacia `main`:

1. Ir a `https://github.com/TU_USUARIO/taskcampus`
2. Hacer clic en **"Compare & pull request"** al lado de la rama recién subida.
3. Completar:
   - **Título**: usar el mismo mensaje del commit (ej: `feat: implementar API REST de tareas en Python`)
   - **Descripción**: explicar los cambios realizados.
4. Hacer clic en **"Create pull request"**.
5. Revisar y hacer **"Merge pull request"** cuando todo esté correcto.

### Ejemplo de Pull Request — Backend

```
Título: feat: implementar API REST de tareas en Python

Descripción:
- Endpoints: GET /tasks, GET /tasks/{id}, POST /tasks, PUT /tasks/{id}, DELETE /tasks/{id}, GET /tasks/summary
- Persistencia en backend/data/tasks.json
- Validación con modelos Pydantic
- CORS habilitado para el frontend
```

## 7. Merge a main y limpieza

```bash
git checkout main
git pull origin main

# Eliminar ramas locales ya mergeadas
git branch -d feature/specs
git branch -d feature/backend
git branch -d feature/frontend
git branch -d feature/docs
```

## Resumen del flujo

```
main
 ├── feature/specs     → docs: especificación SDD
 ├── feature/backend   → feat: API REST Python
 ├── feature/frontend  → feat: frontend TypeScript
 └── feature/docs      → docs: README e instrucciones
```

## Integrante

**Martin Alexander Peña Paladines**
