import type { Context } from 'hono'
import type { ContentfulStatusCode } from 'hono/utils/http-status'

export abstract class BaseController {
    protected ok<T>(c: Context, data: T, message: string = 'Operation successful') {
        return c.json(
            {
                success: true,
                message,
                data,
            },
            200
        )
    }

    protected created<T>(c: Context, data: T, message: string = 'Created successfully') {
        return c.json(
            {
                success: true,
                message,
                data,
            },
            201
        )
    }

    protected error(c: Context, message: string = 'An error occurred', status: ContentfulStatusCode = 500, error?: any) {
        return c.json(
            {
                success: false,
                message,
                error: error instanceof Error ? error.message : error,
            },
            status
        )
    }

    protected notFound(c: Context, message: string = 'Resource not found') {
        return c.json(
            {
                success: false,
                message,
                error: undefined,
            },
            404
        )
    }

    protected badRequest(c: Context, message: string = 'Bad request') {
        return c.json(
            {
                success: false,
                message,
                error: undefined,
            },
            400
        )
    }
}
