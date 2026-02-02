import { Hono } from 'hono'
import { TodoRoutes } from './routes/todo.routes.js'

export class App {
  public app: Hono

  constructor() {
    this.app = new Hono({ strict: false })
    this.setupErrorHandling()
    this.setupRoutes()
  }

  private setupRoutes() {
    const todoRoutes = new TodoRoutes()

    this.app.get('/', (c) => c.text('Hello Hono!'))
    todoRoutes.register(this.app)
  }

  private setupErrorHandling() {
    this.app.notFound((c) => c.text('Custom 404 Message', 404))

    this.app.onError((err, c) => {
      console.error(err)
      return c.text('Custom Error Message', 500)
    })
  }
}
