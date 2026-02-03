export class BaseController {

    ok(c, data, message = 'Operation successful') {
        return c.json({
            success: true,
            message,
            data,
        }, 200);
    }

    created(c, data, message = 'Created successfully') {
        return c.json({
            success: true,
            message,
            data,
        }, 201);
    }

    error(c, message = 'An error occurred', status = 500, error) {
        return c.json({
            success: false,
            message,
            error: error instanceof Error ? error.message : error,
        }, status);
    }

    notFound(c, message = 'Resource not found') {
        return c.json({
            success: false,
            message,
            error: undefined,
        }, 404);
    }

    badRequest(c, message = 'Bad request') {
        return c.json({
            success: false,
            message,
            error: undefined,
        }, 400);
    }
}
