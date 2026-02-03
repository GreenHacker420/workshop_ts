import { z } from '@hono/zod-openapi';
export { CreateResponseSchema, ErrorSchema } from '../shared/schemas.js';

export const TodoSchema = z.object({
    id: z.string().uuid().openapi({
        example: '123e4567-e89b-12d3-a456-426614174000',
        description: 'The unique identifier of the todo',
    }),
    title: z.string().min(1).openapi({
        example: 'Buy milk',
        description: 'The title of the todo',
    }),
    completed: z.boolean().default(false).openapi({
        example: false,
        description: 'Whether the todo is completed',
    }),
    createdAt: z.string().datetime().openapi({
        example: '2026-02-02T00:00:00.000Z',
        description: 'Creation timestamp',
    }),
});

export const CreateTodoSchema = TodoSchema.pick({
    title: true,
});
export const UpdateTodoSchema = TodoSchema.pick({
    title: true,
    completed: true,
}).partial();
