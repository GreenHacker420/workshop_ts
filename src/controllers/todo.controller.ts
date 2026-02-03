import type { Context } from 'hono'
import { z } from '@hono/zod-openapi'
import { BaseController } from '../shared/base.controller.js'
import { CreateTodoSchema, UpdateTodoSchema } from '../schemas/todo.schema.js'

interface Todo {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

export class TodoController extends BaseController {
  private static todos: Todo[] = []

  getAll = (c: Context) => {
    return this.ok(c, TodoController.todos, 'Todos fetched successfully')
  }

  getById = (c: Context) => {
    const id = c.req.param('id')
    const todo = TodoController.todos.find((t) => t.id === id)

    if (!todo) {
      return this.notFound(c, 'Todo not found')
    }

    return this.ok(c, todo, 'Todo fetched successfully')
  }

  create = async (c: Context) => {
    const body = (c.req as any).valid('json') as z.infer<typeof CreateTodoSchema>

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: body.title,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    TodoController.todos.push(newTodo)

    return this.created(c, newTodo, 'Todo created successfully')
  }

  update = async (c: Context) => {
    const id = c.req.param('id')
    const body = (c.req as any).valid('json') as z.infer<typeof UpdateTodoSchema>

    const todo = TodoController.todos.find((t) => t.id === id)

    if (!todo) {
      return this.notFound(c, 'Todo not found')
    }

    if (body.title !== undefined) todo.title = body.title
    if (body.completed !== undefined) todo.completed = body.completed

    return this.ok(c, todo, 'Todo updated successfully')
  }

  delete = (c: Context) => {
    const id = c.req.param('id')
    const index = TodoController.todos.findIndex((t) => t.id === id)

    if (index === -1) {
      return this.notFound(c, 'Todo not found')
    }

    const removed = TodoController.todos.splice(index, 1)[0]

    return this.ok(c, {}, 'Todo deleted successfully')
  }
}
