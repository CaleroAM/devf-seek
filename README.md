# DevfSeek 🤖

Mi clon sencillo de ChatGPT/DeepSeek para el módulo de React Avanzado de DEV.F. Lo voy armando por partes, cada entrega en su propia rama:

- `parte-1` → interfaz del chat con Tailwind y validación con React Hook Form ✅
- `parte-2` → conexión con la IA local (Ollama), historial de chats, contexto y useReducer
- `parte-3` → useContext para el estado global
- `parte-4` → servidor con Express

## Parte 1

- Estilos con **Tailwind CSS v4** (plugin de Vite) e iconos de lucide-react
- El input del chat usa **React Hook Form + Zod**: no deja mandar mensajes vacíos ni de más de 500 caracteres y te dice el error abajo
- Por ahora el bot responde con un mensaje simulado después de 1 segundo
- Botón de nuevo chat, sugerencias al inicio y el scroll baja solito

```bash
pnpm install
pnpm dev
```
