export type Prioridad = 'baja' | 'media' | 'alta';
export type Estado = 'pendiente' | 'en proceso' | 'finalizada';

export interface Task {
  id: string;
  titulo: string;
  descripcion: string;
  asignatura: string;
  fecha_entrega: string;
  prioridad: Prioridad;
  estado: Estado;
}

export type TaskInput = Omit<Task, 'id'>;

export interface Summary {
  total: number;
  pendientes: number;
  en_proceso: number;
  finalizadas: number;
  alta_prioridad: number;
}

export interface Filters {
  estado: string;
  prioridad: string;
  asignatura: string;
}
