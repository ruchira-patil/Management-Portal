import jsonServer from 'json-server'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const server = jsonServer.create()
const router = jsonServer.router(path.join(__dirname, 'db.json'))
const middlewares = jsonServer.defaults()

server.use(middlewares)
server.use(jsonServer.bodyParser)

server.post('/login', (req, res) => {
  const { username, password } = req.body
  const users = router.db.get('users').value()
  const found = users.find(u => u.username === username && u.password === password)
  if (!found) return res.status(401).json({ error: "invalid" })
  res.json({ user: { id: found.id, name: found.name, role: found.role } })
})

server.use(router)
server.listen(4000, () => {})
