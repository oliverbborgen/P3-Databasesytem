import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from "node:url"; //makes it easier to use import, instead of using ../../ we can use @ to automatically b in SRC folder

//Mail: test@student.aau.dk
//Password: kodeord67

//alt her fra til næste kommentar skal slettes når database og server er oppe og kører
function mockApi() {
  let loggedIn = false
  const user = { id: 1, name: 'Test User', email: 'test@student.aau.dk' }
  const password = 'kodeord67'

  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use('/api', (req, res) => {
        const reply = (status, body) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(body))
        }

        if (req.url === '/login') {
          let data = ''
          req.on('data', (chunk) => (data += chunk))
          req.on('end', () => {
            const body = JSON.parse(data || '{}')
            loggedIn = body.email === user.email && body.password === password
            loggedIn ? reply(200, user) : reply(401, { error: 'Invalid email or password' })
          })
        } else if (req.url === '/me') {
          loggedIn ? reply(200, user) : reply(401, { error: 'Not logged in' })
        } else {
          loggedIn = false // /logout
          reply(200, {})
        }
      })
    },
  }
}
//her fra skal der ikke slettes mere

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8080', // forward /api requests to Spring Boot
    },
  },
})