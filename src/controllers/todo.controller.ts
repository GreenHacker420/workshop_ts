import type { Context } from 'hono'

interface Todo {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
}

export class TodoController {
  private static todos: Todo[] = []

  getAll = (c: Context) => {
    const response: ApiResponse<Todo[]> = {
      success: true,
      message: 'Todos fetched successfully',
      data: TodoController.todos
    }

    return c.json(response)
  }

  getById = (c: Context) => {
    const id = c.req.param('id')
    const todo = TodoController.todos.find(t => t.id === id)

    if (!todo) {
      return c.json<ApiResponse<null>>(
        {
          success: false,
          message: 'Todo not found'
        },
        404
      )
    }

    return c.json<ApiResponse<Todo>>({
      success: true,
      message: 'Todo fetched successfully',
      data: todo
    })
  }

  create = async (c: Context) => {
    const body = await c.req.json<{ title: string }>()

    if (!body?.title) {
      return c.json<ApiResponse<null>>(
        {
          success: false,
          message: 'Title is required'
        },
        400
      )
    }

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: body.title,
      completed: false,
      createdAt: new Date().toISOString()
    }

    TodoController.todos.push(newTodo)

    return c.json<ApiResponse<Todo>>(
      {
        success: true,
        message: 'Todo created successfully',
        data: newTodo
      },
      201
    )
  }

  update = async (c: Context) => {
    const id = c.req.param('id')
    const body = await c.req.json<Partial<Pick<Todo, 'title' | 'completed'>>>()

    const todo = TodoController.todos.find(t => t.id === id)

    if (!todo) {
      return c.json<ApiResponse<null>>(
        {
          success: false,
          message: 'Todo not found'
        },
        404
      )
    }

    if (body.title !== undefined) todo.title = body.title
    if (body.completed !== undefined) todo.completed = body.completed

    return c.json<ApiResponse<Todo>>({
      success: true,
      message: 'Todo updated successfully',
      data: todo
    })
  }

  delete = (c: Context) => {
    const id = c.req.param('id')
    const index = TodoController.todos.findIndex(t => t.id === id)

    if (index === -1) {
      return c.json<ApiResponse<null>>(
        {
          success: false,
          message: 'Todo not found'
        },
        404
      )
    }

    const removed = TodoController.todos.splice(index, 1)[0]

    return c.json<ApiResponse<Todo>>({
      success: true,
      message: 'Todo deleted successfully',
      data: removed
    })
  }
}
