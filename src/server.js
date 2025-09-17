import path from 'node:path'
import Hapi from '@hapi/hapi'
import Scooter from '@hapi/scooter'
import { router } from './plugins/router.js'

export async function createServer () {
  const server = Hapi.server({
    routes: {
      validate: {
        options: {
          abortEarly: false
        }
      }
    },
    router: {
      stripTrailingSlash: true
    }
  })

  await server.register([
    Scooter,
    router
  ])

  server.ext('onPreResponse', catchAll)

  return server
}
