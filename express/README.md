# Servidor de DevfSeek (Express)

Mi primer servidor con Express. Por ahora solo responde "Hola Mundo", más adelante aquí se guardará el historial de los chats.

```bash
cd express
pnpm install
pnpm start      # o pnpm dev para que se reinicie solo al guardar
```

Rutas:

| Ruta | Qué hace |
|------|----------|
| `GET /` | Responde "Hola Mundo" |
| `GET /api/saludo` | Responde un JSON con el saludo y la hora (lo usa el front para saber si el servidor está prendido) |
| cualquier otra | 404 en JSON |
