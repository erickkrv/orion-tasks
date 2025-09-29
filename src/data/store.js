// "Store" en memoria para simular una base de datos.
// Ventajas didácticas: 0 fricción y foco en la capa de servicios.
// Más adelante, reemplazamos este store por una BD real sin tocar rutas/controladores.
let _id = 3; // contador para IDs autoincrementales
// Helper para timestamps ISO (coherente con APIs modernas)
const now = () => new Date().toISOString();
// Datos de ejemplo (semilla)
export const store = {
    tasks: [
        {
            id: 1,
            title: "Configurar proyecto",
            status: "todo",
            priority: "high",
            dueDate: "2025-09-01",
            createdAt: now(),
            updatedAt: now(),
        },
        {
            id: 2,
            title: "Definir rutas",
            status: "doing",
            priority: "medium",
            dueDate: "2025-09-03",
            createdAt: now(),
            updatedAt: now(),
        },
        {
            id: 3,
            title: "Primer controlador",
            status: "done",
            priority: "low",
            dueDate: "2025-09-05",
            createdAt: now(),
            updatedAt: now(),
        },
    ],
    // Genera el siguiente ID (simula autoincrement en BD)
    nextId: () => ++_id,
};