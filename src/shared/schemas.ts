import { z } from '@hono/zod-openapi'

export const ErrorSchema = z.object({
    success: z.boolean().default(false).openapi({ example: false }),
    message: z.string().openapi({ example: 'Something went wrong' }),
    error: z.any().optional().openapi({ description: 'Optional detailed error info' }),
})


export const CreateResponseSchema = <T extends z.ZodType>(dataSchema: T) =>
    z.object({
        success: z.boolean().default(true).openapi({ example: true }),
        message: z.string().openapi({ example: 'Operation successful' }),
        data: dataSchema,
    })


export const EmptyDataSchema = z.object({}).openapi({ description: 'No data returned' })
