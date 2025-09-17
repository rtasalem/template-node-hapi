import Inert from '@hapi/inert'
import { health } from '../routes/health.js'

export const router = {
  plugin: {
    name: 'router',
    async register (server) {
      await server.route(health)
    }
  }
}
