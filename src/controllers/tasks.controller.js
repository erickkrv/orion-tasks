// Controladores: traducen HTTP - servicios.
// - Reciben req/res/next (Express)
// - Llaman a la capa de servicios
// - Eligen los códigos HTTP correctos
// - Dan forma estándar a la respuesta ({ ok, data|error, ... })
import * as Service from "../services/tasks.service.js";
// GET /tasks (listado con filtros, orden y paginación)
export function listTasks(req, res, next) {
    try {
        // Los query params ya vienen validados y "limpios" por el middleware
        const { status, priority, page, limit, sortBy, direction, search } = req.query;
        const result = Service.list({
            status,
            priority,
            page,
            limit,
            sortBy,
            direction,
            search,
        });
        // 200 OK con datos y metadatos
        res.status(200).json({ ok: true, ...result });
    } catch (err) {
        next(err); // delegamos al middleware de errores
    }
}
// GET /tasks/:id (obtener una por ID)
export function getTaskById(req, res, next) {
    try {
        const task = Service.getById(req.params.id);
        if (!task) {
            // Si no existe ³ 404 Not Found con mensaje claro
            return res.status(404).json({ ok: false, error: "Tarea no encontrada" });
        }
        res.status(200).json({ ok: true, data: task });
    } catch (err) {
        next(err);
    }
}
// POST /tasks (crear)
export function createTask(req, res, next) {
    try {
        // El body ya está validado por Joi (campos extra removidos)
        const task = Service.create(req.body);
        // 201 Created con la entidad creada
        res.status(201).json({ ok: true, data: task });
    } catch (err) {
        next(err);
    }
}
// PATCH /tasks/:id (actualizar parcial)
export function updateTask(req, res, next) {
    try {
        const task = Service.update(req.params.id, req.body);
        if (!task) {
            // Si no existe ³ 404 Not Found
            return res.status(404).json({ ok: false, error: "Tarea no encontrada" });
        }
        res.status(200).json({ ok: true, data: task });
    } catch (err) {
        next(err);
    }
}
// DELETE /tasks/:id (eliminar)
export function deleteTask(req, res, next) {
    try {
        const deleted = Service.remove(req.params.id);
        if (!deleted) {
            // Si no existe ³ 404
            return res.status(404).json({ ok: false, error: "Tarea no encontrada" });
        }
        // 204 No Content: operación exitosa sin cuerpo en la respuesta
        res.status(204).send();
    } catch (err) {
        next(err);
    }
}