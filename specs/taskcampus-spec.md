# Especificación del sistema TaskCampus

## Problema
Los estudiantes necesitan organizar sus tareas académicas, fechas de entrega y estado de avance.

## Objetivo
Desarrollar una aplicación web para registrar, consultar, actualizar y eliminar tareas académicas.

## Usuarios
Estudiantes universitarios.

## Historias de usuario
- Como estudiante, quiero registrar tareas para organizar mis actividades.
- Como estudiante, quiero filtrar tareas por estado para identificar mis pendientes.
- Como estudiante, quiero marcar tareas como finalizadas para controlar mi avance.
- Como estudiante, quiero editar tareas cuando cambien los datos de una actividad.
- Como estudiante, quiero eliminar tareas que ya no sean necesarias.
- Como estudiante, quiero ver un resumen para conocer mi progreso académico.

## Requisitos funcionales
RF01. Registrar tareas.
RF02. Listar tareas.
RF03. Consultar una tarea por ID.
RF04. Editar tareas.
RF05. Eliminar tareas.
RF06. Filtrar tareas.
RF07. Mostrar resumen estadístico.

## Requisitos no funcionales
RNF01. La interfaz debe ser clara y sencilla.
RNF02. El backend debe exponer una API REST.
RNF03. El código debe estar organizado y versionado para GitHub.
RNF04. El proyecto debe incluir documentación de instalación.
RNF05. La persistencia debe realizarse mediante archivo JSON.
RNF06. El sistema debe ser fácil de ejecutar localmente.

## Endpoints
| Método | Ruta            | Descripción          |
|--------|-----------------|----------------------|
| GET    | /tasks          | Listar tareas        |
| GET    | /tasks/{id}     | Consultar tarea      |
| POST   | /tasks          | Crear tarea          |
| PUT    | /tasks/{id}     | Actualizar tarea     |
| DELETE | /tasks/{id}     | Eliminar tarea       |
| GET    | /tasks/summary  | Mostrar resumen      |
