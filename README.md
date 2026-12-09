# DevfSeek 🤖

Mi clon sencillo de ChatGPT/DeepSeek para el módulo de React Avanzado de DEV.F. Lo voy armando por partes, cada entrega en su propia rama:

- `parte-1` → interfaz del chat con Tailwind y validación con React Hook Form ✅
- `parte-2` → conexión con la IA local (Ollama), historial de chats, contexto y useReducer ✅
- `parte-3` → useContext para el estado global ✅
- `parte-4` → servidor con Express ✅

## Parte 1

- Estilos con **Tailwind CSS v4** (plugin de Vite) e iconos de lucide-react
- El input del chat usa **React Hook Form + Zod**: no deja mandar mensajes vacíos ni de más de 500 caracteres y te dice el error abajo
- Por ahora el bot responde con un mensaje simulado después de 1 segundo
- Botón de nuevo chat, sugerencias al inicio y el scroll baja solito

## Parte 2

- Ya responde una IA de verdad usando **Ollama** con el modelo **DeepSeek R1** (`deepseek-r1:1.5b`). Las instrucciones están en `src/api/ollama.md`
- Hice un custom hook `useOllama` que manda la conversación completa y va mostrando la respuesta conforme llega (streaming). También se puede detener
- Lo que DeepSeek "piensa" (`<think>`) lo separé en un desplegable para que no ensucie la respuesta
- Componente **History** con los chats anteriores: los puedes abrir, borrar o empezar uno nuevo
- El estado global va con **Context + useReducer** y se guarda en localStorage
- Hay un selector por si tienes otros modelos instalados

## Parte 3

- Separé el estado global en **dos contextos** con `createContext` y su Provider envolviendo la app:
  - `ChatProvider` (useReducer) → chats e historial
  - `ConfigProvider` → modelo, personalidad del bot, creatividad (temperatura) y si se muestra lo que piensa DeepSeek
- Cada contexto tiene su hook (`useChat()` y `useConfig()`) que usa `useContext` y avisa si lo usas fuera del Provider
- Header, Ajustes, Chat y Message leen la configuración directo del contexto, ya no hay que pasar props de un componente a otro (adiós prop drilling)
- Nuevo panel de ajustes ⚙️ y aviso si Ollama no está corriendo
- La configuración también se guarda en localStorage

## Parte 4

- Agregué la carpeta `express/` con un servidor de **Express** que responde **Hola Mundo** (más detalles en `express/README.md`)
- También tiene `GET /api/saludo` que responde en JSON, y el front lo usa para mostrar arriba si el servidor está conectado o apagado

## Cómo correrlo

```bash
pnpm install
pnpm dev                 # el chat en http://localhost:5173

# en otra terminal, el servidor
cd express && pnpm install && cd ..
pnpm server              # http://localhost:8080
```

Para que el chat responda necesitas Ollama corriendo con el modelo `deepseek-r1:1.5b` (ver `src/api/ollama.md`).
