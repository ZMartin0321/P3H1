import { getTasks, createTask, updateTask, deleteTask, getSummary } from './api';
import type { Task, TaskInput, Filters } from './types';

// ── State ──────────────────────────────────────────────────────────────────
let tasks: Task[] = [];
let editingId: string | null = null;
let filters: Filters = { estado: '', prioridad: '', asignatura: '' };

// ── DOM refs ───────────────────────────────────────────────────────────────
const taskList       = document.getElementById('task-list') as HTMLElement;
const toast          = document.getElementById('toast') as HTMLElement;

// Create modal
const createModal    = document.getElementById('create-modal') as HTMLElement;
const taskForm       = document.getElementById('task-form') as HTMLFormElement;

// Edit modal
const editModal      = document.getElementById('edit-modal') as HTMLElement;
const editForm       = document.getElementById('edit-form') as HTMLFormElement;

// Filters
const filterEstado      = document.getElementById('filter-estado') as HTMLSelectElement;
const filterPrioridad   = document.getElementById('filter-prioridad') as HTMLSelectElement;
const filterAsignatura  = document.getElementById('filter-asignatura') as HTMLInputElement;
const btnClearFilters   = document.getElementById('btn-clear-filters') as HTMLButtonElement;

// ── Toast ──────────────────────────────────────────────────────────────────
function showToast(msg: string, type: 'success' | 'error' = 'success') {
  const icon = type === 'success'
    ? `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`
    : `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`;
  toast.innerHTML = icon + `<span>${msg}</span>`;
  toast.className = `fixed bottom-6 right-6 px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl z-50 flex items-center gap-2 transition-all duration-300 ${
    type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
  }`;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('opacity-0');
    setTimeout(() => { toast.classList.add('hidden'); toast.classList.remove('opacity-0'); }, 300);
  }, 2500);
}

// ── Summary ────────────────────────────────────────────────────────────────
async function refreshSummary() {
  try {
    const s = await getSummary();
    (document.getElementById('sum-total') as HTMLElement).textContent = String(s.total);
    (document.getElementById('sum-pendientes') as HTMLElement).textContent = String(s.pendientes);
    (document.getElementById('sum-en-proceso') as HTMLElement).textContent = String(s.en_proceso);
    (document.getElementById('sum-finalizadas') as HTMLElement).textContent = String(s.finalizadas);
    (document.getElementById('sum-alta') as HTMLElement).textContent = String(s.alta_prioridad);
  } catch { /* non-critical */ }
}

// ── Badges ─────────────────────────────────────────────────────────────────
function prioridadBadge(p: string): string {
  const map: Record<string, string> = {
    alta:  'bg-red-100 text-red-700',
    media: 'bg-yellow-100 text-yellow-700',
    baja:  'bg-green-100 text-green-700',
  };
  return `<span class="px-2 py-0.5 rounded-full text-xs font-semibold ${map[p] ?? ''}">${p}</span>`;
}

function estadoBadge(e: string): string {
  const map: Record<string, string> = {
    pendiente:    'bg-amber-100 text-amber-700',
    'en proceso': 'bg-blue-100 text-blue-700',
    finalizada:   'bg-emerald-100 text-emerald-700',
  };
  return `<span class="px-2 py-0.5 rounded-full text-xs font-semibold ${map[e] ?? ''}">${e}</span>`;
}

// ── Render tasks ───────────────────────────────────────────────────────────
function renderTasks() {
  const counter = document.getElementById('task-count');
  if (counter) counter.textContent = `${tasks.length} tarea${tasks.length !== 1 ? 's' : ''}`;

  if (tasks.length === 0) {
    taskList.innerHTML = `
      <div class="col-span-full text-center py-16 text-gray-400">
        <svg class="mx-auto mb-4 w-12 h-12 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
        </svg>
        <p class="text-sm">No hay tareas registradas aún.</p>
        <p class="text-xs mt-1 text-gray-300">Usa el botón <strong class="text-indigo-400">+ Nueva tarea</strong> para comenzar.</p>
      </div>`;
    return;
  }

  taskList.innerHTML = tasks.map((t) => `
    <div class="task-card bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-3" data-id="${t.id}">
      <div class="flex items-start justify-between gap-2">
        <h3 class="font-semibold text-gray-800 text-sm leading-snug">${escHtml(t.titulo)}</h3>
        <div class="flex flex-col gap-1 items-end shrink-0">
          ${prioridadBadge(t.prioridad)}
          ${estadoBadge(t.estado)}
        </div>
      </div>
      ${t.descripcion ? `<p class="text-xs text-gray-500 leading-relaxed">${escHtml(t.descripcion)}</p>` : ''}
      <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400 border-t border-gray-100 pt-3">
        <span class="flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253"/>
          </svg>
          ${escHtml(t.asignatura)}
        </span>
        <span class="flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
          ${t.fecha_entrega}
        </span>
      </div>
      <div class="flex gap-2">
        <button class="btn-edit flex-1 text-xs font-semibold py-2 px-3 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition" data-id="${t.id}">
          Editar
        </button>
        <button class="btn-delete flex-1 text-xs font-semibold py-2 px-3 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition" data-id="${t.id}">
          Eliminar
        </button>
      </div>
    </div>`).join('');

  taskList.querySelectorAll('.btn-edit').forEach((btn) =>
    btn.addEventListener('click', () => openEditModal((btn as HTMLElement).dataset['id']!))
  );
  taskList.querySelectorAll('.btn-delete').forEach((btn) =>
    btn.addEventListener('click', () => handleDelete((btn as HTMLElement).dataset['id']!))
  );
}

function escHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── Load ───────────────────────────────────────────────────────────────────
async function loadTasks() {
  try {
    tasks = await getTasks(filters);
    renderTasks();
    await refreshSummary();
  } catch {
    showToast('No se pudo conectar con el servidor.', 'error');
  }
}

// ── Create modal ───────────────────────────────────────────────────────────
function openCreateModal() {
  taskForm.reset();
  createModal.classList.remove('hidden');
  (taskForm.querySelector('[name="titulo"]') as HTMLInputElement).focus();
}

function closeCreateModal() {
  createModal.classList.add('hidden');
  taskForm.reset();
}

document.getElementById('btn-open-create')!.addEventListener('click', openCreateModal);
document.getElementById('btn-close-create')!.addEventListener('click', closeCreateModal);
document.getElementById('btn-cancel-create')!.addEventListener('click', closeCreateModal);
createModal.addEventListener('click', (e) => { if (e.target === createModal) closeCreateModal(); });

taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(taskForm);
  const data: TaskInput = {
    titulo:        fd.get('titulo') as string,
    descripcion:   fd.get('descripcion') as string,
    asignatura:    fd.get('asignatura') as string,
    fecha_entrega: fd.get('fecha_entrega') as string,
    prioridad:     fd.get('prioridad') as TaskInput['prioridad'],
    estado:        fd.get('estado') as TaskInput['estado'],
  };
  try {
    await createTask(data);
    closeCreateModal();
    showToast('Tarea creada correctamente.');
    await loadTasks();
  } catch (err) {
    showToast((err as Error).message, 'error');
  }
});

// ── Delete ─────────────────────────────────────────────────────────────────
async function handleDelete(id: string) {
  if (!confirm('¿Eliminar esta tarea?')) return;
  try {
    await deleteTask(id);
    showToast('Tarea eliminada.');
    await loadTasks();
  } catch (err) {
    showToast((err as Error).message, 'error');
  }
}

// ── Edit modal ─────────────────────────────────────────────────────────────
function openEditModal(id: string) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  editingId = id;
  (editForm.querySelector('[name="titulo"]') as HTMLInputElement).value = task.titulo;
  (editForm.querySelector('[name="descripcion"]') as HTMLTextAreaElement).value = task.descripcion;
  (editForm.querySelector('[name="asignatura"]') as HTMLInputElement).value = task.asignatura;
  (editForm.querySelector('[name="fecha_entrega"]') as HTMLInputElement).value = task.fecha_entrega;
  (editForm.querySelector('[name="prioridad"]') as HTMLSelectElement).value = task.prioridad;
  (editForm.querySelector('[name="estado"]') as HTMLSelectElement).value = task.estado;
  editModal.classList.remove('hidden');
  (editForm.querySelector('[name="titulo"]') as HTMLInputElement).focus();
}

function closeEditModal() {
  editModal.classList.add('hidden');
  editingId = null;
}

document.getElementById('btn-close-modal')!.addEventListener('click', closeEditModal);
document.getElementById('btn-close-modal-2')!.addEventListener('click', closeEditModal);
editModal.addEventListener('click', (e) => { if (e.target === editModal) closeEditModal(); });

editForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!editingId) return;
  const fd = new FormData(editForm);
  const data: TaskInput = {
    titulo:        fd.get('titulo') as string,
    descripcion:   fd.get('descripcion') as string,
    asignatura:    fd.get('asignatura') as string,
    fecha_entrega: fd.get('fecha_entrega') as string,
    prioridad:     fd.get('prioridad') as TaskInput['prioridad'],
    estado:        fd.get('estado') as TaskInput['estado'],
  };
  try {
    await updateTask(editingId, data);
    closeEditModal();
    showToast('Tarea actualizada correctamente.');
    await loadTasks();
  } catch (err) {
    showToast((err as Error).message, 'error');
  }
});

// ── Filters ────────────────────────────────────────────────────────────────
filterEstado.addEventListener('change', () => { filters.estado = filterEstado.value; loadTasks(); });
filterPrioridad.addEventListener('change', () => { filters.prioridad = filterPrioridad.value; loadTasks(); });

let debounceTimer: ReturnType<typeof setTimeout>;
filterAsignatura.addEventListener('input', () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => { filters.asignatura = filterAsignatura.value; loadTasks(); }, 350);
});

btnClearFilters.addEventListener('click', () => {
  filters = { estado: '', prioridad: '', asignatura: '' };
  filterEstado.value = '';
  filterPrioridad.value = '';
  filterAsignatura.value = '';
  loadTasks();
});

// ── Init ───────────────────────────────────────────────────────────────────
loadTasks();
