// App base de Express: configura JSON, monta rutas y maneja errores
import express from "express";
import tasksRoutes from "./routes/tasks.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";
const app = express();

// Middleware nativo de Express para parsear JSON en el body de las solicitudes
app.use(express.json());

// Prefijo común para versionar la API (buena práctica)
const prefix = "/api/v1";

// Montamos el router de tareas bajo /api/v1/tasks
app.use(prefix + "/tasks", tasksRoutes);

// Middleware de manejo centralizado de errores (debe ir al final)
app.use(errorMiddleware);

// Arrancamos el servidor HTTP

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}${prefix}`);
});