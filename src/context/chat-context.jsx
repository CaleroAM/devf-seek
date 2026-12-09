import { createContext, useContext, useReducer, useEffect } from 'react'

const ChatContext = createContext()

const nuevoChatVacio = () => ({ id: Date.now(), titulo: '', mensajes: [] })

function estadoInicial() {
  const guardado = JSON.parse(localStorage.getItem('devfseek-historial') || '[]')
  return { historial: guardado, chat: nuevoChatVacio() }
}

// guarda el chat actual en el historial (si tiene mensajes)
function guardarEnHistorial(historial, chat) {
  if (chat.mensajes.length === 0) return historial
  const sinEste = historial.filter((c) => c.id !== chat.id)
  return [chat, ...sinEste]
}

function chatReducer(state, action) {
  switch (action.type) {
    case 'agregar_mensaje': {
      const chat = state.chat
      const mensajes = [...chat.mensajes, action.payload]
      // el título del chat es el primer mensaje
      const titulo = chat.titulo || action.payload.text.slice(0, 40)
      const nuevo = { ...chat, titulo, mensajes }
      return { chat: nuevo, historial: guardarEnHistorial(state.historial, nuevo) }
    }
    case 'actualizar_respuesta': {
      // va reemplazando el texto del último mensaje del bot mientras llega el streaming
      const mensajes = [...state.chat.mensajes]
      mensajes[mensajes.length - 1] = { ...mensajes[mensajes.length - 1], text: action.payload }
      const nuevo = { ...state.chat, mensajes }
      return { chat: nuevo, historial: guardarEnHistorial(state.historial, nuevo) }
    }
    case 'nuevo_chat':
      return { ...state, chat: nuevoChatVacio() }
    case 'abrir_chat': {
      const chat = state.historial.find((c) => c.id === action.payload)
      return chat ? { ...state, chat } : state
    }
    case 'borrar_chat': {
      const historial = state.historial.filter((c) => c.id !== action.payload)
      const chat = state.chat.id === action.payload ? nuevoChatVacio() : state.chat
      return { historial, chat }
    }
    default:
      throw new Error(`Acción desconocida: ${action.type}`)
  }
}

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(chatReducer, undefined, estadoInicial)

  useEffect(() => {
    localStorage.setItem('devfseek-historial', JSON.stringify(state.historial))
  }, [state.historial])

  return <ChatContext.Provider value={{ state, dispatch }}>{children}</ChatContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useChat() {
  const context = useContext(ChatContext)
  if (!context) throw new Error('useChat debe usarse dentro de <ChatProvider>')
  return context
}
