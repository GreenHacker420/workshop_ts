import { Hono } from 'hono'
import { TodoController } from '../controllers/todo.controller.js'

export class TodoRoutes {
  private controller = new TodoController()
  public path = '/todos'

  register(app: Hono) {
    app.get(this.path, this.controller.getAll)
    app.get(`${this.path}/:id`, this.controller.getById)
    app.post(this.path, this.controller.create)
    app.put(`${this.path}/:id`, this.controller.update)
    app.delete(`${this.path}/:id`, this.controller.delete)
  }
}
