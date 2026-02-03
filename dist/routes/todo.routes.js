import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import { TodoController } from '../controllers/todo.controller.js';
import { CreateResponseSchema, CreateTodoSchema, ErrorSchema, TodoSchema, UpdateTodoSchema, } from '../schemas/todo.schema.js';
export class TodoRoutes {
    controller;
    path = '/todos';
    constructor(controller) {
        this.controller = controller;
    }
    listTodos = createRoute({
        method: 'get',
        path: this.path,
        summary: 'List all todos',
        description: 'Retrieve a list of all todo items.',
        responses: {
            200: {
                description: 'Todos fetched successfully',
                content: {
                    'application/json': {
                        schema: CreateResponseSchema(z.array(TodoSchema)),
                    },
                },
            },
            500: {
                description: 'Server Error',
                content: {
                    'application/json': {
                        schema: ErrorSchema,
                    },
                },
            },
        },
    });
    getTodo = createRoute({
        method: 'get',
        path: `${this.path}/{id}`,
        summary: 'Get a todo',
        description: 'Retrieve a specific todo by its ID.',
        request: {
            params: z.object({
                id: z.string().openapi({ param: { name: 'id', in: 'path' } }),
            }),
        },
        responses: {
            200: {
                description: 'Todo fetched successfully',
                content: {
                    'application/json': {
                        schema: CreateResponseSchema(TodoSchema),
                    },
                },
            },
            404: {
                description: 'Todo not found',
                content: {
                    'application/json': {
                        schema: ErrorSchema,
                    },
                },
            },
        },
    });
    createTodo = createRoute({
        method: 'post',
        path: this.path,
        summary: 'Create a todo',
        description: 'Create a new todo item.',
        request: {
            body: {
                content: {
                    'application/json': {
                        schema: CreateTodoSchema,
                    },
                },
            },
        },
        responses: {
            201: {
                description: 'Todo created successfully',
                content: {
                    'application/json': {
                        schema: CreateResponseSchema(TodoSchema),
                    },
                },
            },
            400: {
                description: 'Validation error',
                content: {
                    'application/json': {
                        schema: ErrorSchema,
                    },
                },
            },
        },
    });
    updateTodo = createRoute({
        method: 'put',
        path: `${this.path}/{id}`,
        summary: 'Update a todo',
        description: 'Update an existing todo item.',
        request: {
            params: z.object({
                id: z.string().openapi({ param: { name: 'id', in: 'path' } }),
            }),
            body: {
                content: {
                    'application/json': {
                        schema: UpdateTodoSchema,
                    },
                },
            },
        },
        responses: {
            200: {
                description: 'Todo updated successfully',
                content: {
                    'application/json': {
                        schema: CreateResponseSchema(TodoSchema),
                    },
                },
            },
            404: {
                description: 'Todo not found',
                content: {
                    'application/json': {
                        schema: ErrorSchema,
                    },
                },
            },
        },
    });
    deleteTodo = createRoute({
        method: 'delete',
        path: `${this.path}/{id}`,
        summary: 'Delete a todo',
        description: 'Delete a todo item by its ID.',
        request: {
            params: z.object({
                id: z.string().openapi({ param: { name: 'id', in: 'path' } }),
            }),
        },
        responses: {
            200: {
                description: 'Todo deleted successfully',
                content: {
                    'application/json': {
                        // We use Zod object for empty data or explicit void
                        schema: CreateResponseSchema(z.object({})),
                    },
                },
            },
            404: {
                description: 'Todo not found',
                content: {
                    'application/json': {
                        schema: ErrorSchema,
                    },
                },
            },
        },
    });
    register(app) {
        app.openapi(this.listTodos, this.controller.getAll);
        app.openapi(this.getTodo, this.controller.getById);
        app.openapi(this.createTodo, this.controller.create);
        app.openapi(this.updateTodo, this.controller.update);
        app.openapi(this.deleteTodo, this.controller.delete);
    }
}
