import Joi from "joi";
const statusEnum = ["todo", "doing", "done"];
const priorityEnum = ["low", "medium", "high"];
export const createTaskSchema = Joi.object({
    title: Joi.string().min(3).max(80).required(),
    status: Joi.string().valid(...statusEnum).default("todo"),
    priority: Joi.string().valid(...priorityEnum).default("medium"),
    dueDate: Joi.string().isoDate().allow(null, "")
});
export const updateTaskSchema = Joi.object({
    title: Joi.string().min(3).max(80),
    status: Joi.string().valid(...statusEnum),
    priority: Joi.string().valid(...priorityEnum),
    dueDate: Joi.string().isoDate().allow(null, "")
}).min(1);
export const listQuerySchema = Joi.object({
    status: Joi.string().valid(...statusEnum),
    priority: Joi.string().valid(...priorityEnum),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    sortBy: Joi.string().valid("id", "title", "status", "priority",
        "dueDate", "createdAt").default("id"),
    direction: Joi.string().valid("asc", "desc").default("asc"),
    search: Joi.string().max(100)
});