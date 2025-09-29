// Capa de servicios = lógica de negocio pura (no depende de Express).
// Aquí centralizamos reglas: filtros, búsqueda, orden, paginación, etc.
// Esto permite cambiar el "storage" (memoria ³ BD) sin tocar controladores/rutas.
import { store } from "../data/store.js";
// Lista blanca de campos que permitimos ordenar (previene errores y abuso)
const ORDER_BY = {
    id: "id",
    title: "title",
    status: "status",
    priority: "priority",
    dueDate: "dueDate",
    createdAt: "createdAt",
};
// Listar con filtros, búsqueda, orden y paginación
export function list({
                         status,
                         priority,
                         page = 1,
                         limit = 10,
                         sortBy = "id",
                         direction = "asc",
                         search,
                     }) {
    // Copiamos para no mutar el array original
    let data = [...store.tasks];
    // 1) Filtros exactos
    if (status) data = data.filter((t) => t.status === status);
    if (priority) data = data.filter((t) => t.priority === priority);
    // 2) Búsqueda por texto en title (case-insensitive)
    if (search) {
        const q = search.toLowerCase();
        data = data.filter((t) => t.title.toLowerCase().includes(q));
    }
    // 3) Orden (estable, controlado por lista blanca)
    const key = ORDER_BY[sortBy] || "id";
    const dir = direction === "desc" ? -1 : 1;
// Usamos sort sobre la copia; comparador simple por el campo elegido
    data.sort((a, b) => {
        if (a[key] > b[key]) return 1 * dir;
        if (a[key] < b[key]) return -1 * dir;
        return 0;
    });
    // 4) Paginación
    const total = data.length;
    const start = (page - 1) * limit;
    const end = start + limit;
    const results = data.slice(start, end);
    // 5) Devolvemos metadatos y resultados
    return { total, page, limit, data: results };
}
// Obtener una tarea por ID
export function getById(id) {
    return store.tasks.find((t) => t.id === Number(id)) || null;
}
// Crear una tarea nueva
export function create({ title, status = "todo", priority = "medium", dueDate }) {
    const timestamp = new Date().toISOString();
    const task = {
        id: store.nextId(),
        title,
        status,
        priority,
        dueDate: dueDate || null,
        createdAt: timestamp,
        updatedAt: timestamp,
    };
    store.tasks.push(task);
    return task;
}
// Actualizar parcialmente una tarea existente
export function update(id, payload) {
    const idx = store.tasks.findIndex((t) => t.id === Number(id));
    if (idx === -1) return null;
    const timestamp = new Date().toISOString();
    // Merge superficial: conservamos lo anterior y sobrescribimos con lo nuevo
    store.tasks[idx] = {
        ...store.tasks[idx],
        ...payload,
        updatedAt: timestamp,
    };
    return store.tasks[idx];
}
// Eliminar una tarea por ID
export function remove(id) {
    const idx = store.tasks.findIndex((t) => t.id === Number(id));
    if (idx === -1) return false;
    store.tasks.splice(idx, 1);
    return true;
}
