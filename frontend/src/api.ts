import type { Task, TaskInput, Summary, Filters } from './types';

const BASE_URL = 'http://localhost:8000';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Error desconocido' }));
    throw new Error(err.detail ?? `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as unknown as T;
  return res.json() as Promise<T>;
}

export async function getTasks(filters: Partial<Filters> = {}): Promise<Task[]> {
  const params = new URLSearchParams();
  if (filters.estado) params.set('estado', filters.estado);
  if (filters.prioridad) params.set('prioridad', filters.prioridad);
  if (filters.asignatura) params.set('asignatura', filters.asignatura);
  const query = params.toString() ? `?${params}` : '';
  const res = await fetch(`${BASE_URL}/tasks${query}`);
  return handleResponse<Task[]>(res);
}

export async function getTask(id: string): Promise<Task> {
  const res = await fetch(`${BASE_URL}/tasks/${id}`);
  return handleResponse<Task>(res);
}

export async function createTask(data: TaskInput): Promise<Task> {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse<Task>(res);
}

export async function updateTask(id: string, data: TaskInput): Promise<Task> {
  const res = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse<Task>(res);
}

export async function deleteTask(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/tasks/${id}`, { method: 'DELETE' });
  return handleResponse<void>(res);
}

export async function getSummary(): Promise<Summary> {
  const res = await fetch(`${BASE_URL}/tasks/summary`);
  return handleResponse<Summary>(res);
}
