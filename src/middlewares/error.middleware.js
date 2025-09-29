// Middleware de error "catch-all".
// Si algo falla en controladores/servicios y llamamos next(err),
// este middleware captura la excepción y responde con 500.
export default function errorMiddleware(err, _req, res, _next) {
    // Importante: loguear el error en servidor para poder depurar
    console.error("[ERROR]", err);
    // Respuesta genérica para no filtrar info sensible al cliente
    res.status(500).json({ ok: false, error: "Error interno del servidor" });
}