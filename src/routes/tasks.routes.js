// Router de tareas: define endpoints y encadena middlewares.
// Aquí conectamos cada ruta con su controlador y, cuando aplica,
// con su validación Joi correspondiente.
import { Router } from "express";
import * as Tasks from "../controllers/tasks.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
    createTaskSchema,
    updateTaskSchema,
    listQuerySchema,
} from "../schemas/task.schema.js";
const ruta = Router();
// Listar con filtros/orden/paginación (valida query)
ruta.get("/", validate(listQuerySchema, "query"), Tasks.listTasks);
// Obtener por id (no necesita validación Joi en params para este ejercicio)
ruta.get("/:id", Tasks.getTaskById);
// Crear (valida body)
ruta.post("/", validate(createTaskSchema), Tasks.createTask);
// Actualizar parcial (valida body)
ruta.patch("/:id", validate(updateTaskSchema), Tasks.updateTask);
// Eliminar (sin body)
ruta.delete("/:id", Tasks.deleteTask);
export default ruta;