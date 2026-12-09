import express from 'express'

const app = express()
const PORT = process.env.PORT || 8080

app.use(express.json())

// dejo que el front (Vite en localhost:5173) le pueda hablar al servidor
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173')
  res.header('Access-Control-Allow-Headers', 'Content-Type')
  next()
})

// el clásico Hola Mundo
app.get('/', (req, res) => {
  res.send('Hola Mundo 👋 desde el servidor de DevfSeek')
})

// endpoint para que el front sepa que el servidor está vivo
app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola Mundo', servidor: 'Express', hora: new Date().toISOString() })
})

// cualquier otra ruta
app.use((req, res) => {
  res.status(404).json({ error: `No existe la ruta ${req.method} ${req.path}` })
})

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`)
})
