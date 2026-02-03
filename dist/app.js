import { OpenAPIHono } from '@hono/zod-openapi';
import { apiReference } from '@scalar/hono-api-reference';
import { TodoController } from './controllers/todo.controller.js';
import { TodoRoutes } from './routes/todo.routes.js';
export class App {
    constructor() {
        this.app = new OpenAPIHono({ strict: false });
        this.setupErrorHandling();
        this.setupRoutes();
        this.setupDocs();
    }
    setupRoutes() {
        const todoController = new TodoController();
        const todoRoutes = new TodoRoutes(todoController);
        this.app.get('/', (c) => c.text('Hello Hono!'));
        todoRoutes.register(this.app);
    }
    setupDocs() {
        this.app.doc('/doc', {
            openapi: '3.0.0',
            info: {
                version: '1.0.0',
                title: 'Hono Workshop API',
                description: 'A simple Todo API built with Hono, Zod, and OpenAPI',
            },
        });
        this.app.get('/reference', apiReference({
            spec: {
                url: '/doc',
            },
        }));
    }
    setupErrorHandling() {
        this.app.notFound((c) => c.text('Custom 404 Message', 404));
        this.app.onError((err, c) => {
            console.error(err);
            if ('format' in err) {
                return c.json({ success: false, message: 'Validation Error', error: err }, 400);
            }
            return c.text('Custom Error Message', 500);
        });
    }
}
