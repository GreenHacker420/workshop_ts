import { serve } from '@hono/node-server'
import { App } from './app.js'

const application = new App()

serve(
  {
    fetch: application.app.fetch,
    port: 8787
  },
  (info) => {
    console.log(`Server running on http://localhost:${info.port}`)
  }
)
