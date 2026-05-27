# Tareas de Desarrollo — TaskCampus

## Lista de tareas por etapa

### Etapa 1 — Estructura y especificación
- [x] T01. Crear estructura de carpetas del repositorio.
- [x] T02. Crear especificación funcional (`taskcampus-spec.md`).
- [x] T03. Crear plan técnico (`plan-tecnico.md`).
- [x] T04. Crear lista de tareas de desarrollo (`tareas-desarrollo.md`).

### Etapa 2 — Backend
- [x] T05. Configurar entorno Python y FastAPI.
- [x] T06. Crear `requirements.txt` con dependencias.
- [x] T07. Implementar modelo Pydantic para `Task`.
- [x] T08. Implementar endpoint `GET /tasks` (listar tareas).
- [x] T09. Implementar endpoint `GET /tasks/{id}` (consultar por ID).
- [x] T10. Implementar endpoint `POST /tasks` (crear tarea).
- [x] T11. Implementar endpoint `PUT /tasks/{id}` (actualizar tarea).
- [x] T12. Implementar endpoint `DELETE /tasks/{id}` (eliminar tarea).
- [x] T13. Implementar endpoint `GET /tasks/summary` (resumen estadístico).
- [x] T14. Configurar CORS para permitir peticiones del frontend.
- [x] T15. Inicializar `tasks.json` si no existe.

### Etapa 3 — Frontend
- [x] T16. Configurar proyecto Vite + TypeScript.
- [x] T17. Configurar Tailwind CSS.
- [x] T18. Definir tipos TypeScript (`types.ts`).
- [x] T19. Implementar módulo de API (`api.ts`).
- [x] T20. Crear formulario para registrar tarea.
- [x] T21. Crear formulario para editar tarea (modal).
- [x] T22. Crear listado de tareas con tarjetas.
- [x] T23. Crear filtros por estado, prioridad y asignatura.
- [x] T24. Crear panel de resumen estadístico.
- [x] T25. Implementar mensajes visuales de confirmación.
- [x] T26. Aplicar diseño responsive y estilo académico.

### Etapa 4 — Documentación
- [x] T27. Crear `README.md` principal con instrucciones completas.
- [x] T28. Crear `README-backend.md` con detalle del API.
- [x] T29. Crear `docs/github-workflow.md` con flujo de ramas.
- [x] T30. Crear `.gitignore` apropiado.

### Etapa 5 — Verificación
- [x] T31. Probar creación de tareas desde el formulario.
- [x] T32. Probar listado y filtros.
- [x] T33. Probar edición de tarea existente.
- [x] T34. Probar eliminación de tarea.
- [x] T35. Verificar respuesta de `/tasks/summary`.
- [x] T36. Verificar que README tenga instrucciones claras.

## Estimación de esfuerzo

| Etapa            | Tareas | Tiempo estimado |
|------------------|--------|-----------------|
| Estructura/Specs | 4      | 30 min          |
| Backend          | 11     | 1.5 h           |
| Frontend         | 11     | 2 h             |
| Documentación    | 4      | 30 min          |
| Verificación     | 6      | 30 min          |
| **Total**        | **36** | **~5 h**        |
