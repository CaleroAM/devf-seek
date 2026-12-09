import { useEffect, useRef, useState } from 'react'
import { Cpu } from 'lucide-react'
import Message from './Message'
import ChatInput from './ChatInput'
import { useChat } from '../context/chat-context'
import useOllama, { obtenerModelos, MODELO_PREFERIDO } from '../api/useOllama'

const sugerencias = ['¿Qué es React?', 'Dame una idea para un proyecto', 'Explícame qué es un hook']

export default function Chat() {
  const { state, dispatch } = useChat()
  const { enviar, detener, respuesta, cargando, error } = useOllama()
  const [modelos, setModelos] = useState([])
  const [modelo, setModelo] = useState('')
  const finRef = useRef(null)
  const mensajes = state.chat.mensajes

  // al cargar pido a Ollama la lista de modelos
  useEffect(() => {
    obtenerModelos()
      .then((lista) => {
        setModelos(lista)
        // primero DeepSeek R1; si no está, uno ligero de los conocidos
        const preferidos = ['deepseek-r1', 'llama3.2', 'qwen']
        const elegido = preferidos.map((p) => lista.find((m) => m.startsWith(p))).find(Boolean)
        setModelo(elegido || lista[0] || MODELO_PREFERIDO)
      })
      .catch(() => setModelo(MODELO_PREFERIDO))
  }, [])

  // mientras llega el streaming voy actualizando el último mensaje
  useEffect(() => {
    if (respuesta) dispatch({ type: 'actualizar_respuesta', payload: respuesta })
  }, [respuesta, dispatch])

  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensajes])

  const sendMessage = async (text) => {
    const nuevo = { text, sender: 'user' }
    dispatch({ type: 'agregar_mensaje', payload: nuevo })
    dispatch({ type: 'agregar_mensaje', payload: { text: '', sender: 'bot' } })
    const final = await enviar([...mensajes, nuevo], modelo)
    if (final === null) dispatch({ type: 'actualizar_respuesta', payload: '⚠️ No pude responder, revisa el error de abajo.' })
  }

  return (
    <div className="flex h-screen flex-1 flex-col bg-gray-950 text-white">
      <header className="flex items-center justify-end gap-2 border-b border-gray-800 px-4 py-2 text-sm text-gray-400">
        <Cpu size={16} />
        <select
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
          className="w-56 rounded-lg bg-gray-800 px-2 py-1 text-gray-200 outline-none"
        >
          {modelos.length === 0 && <option value={modelo}>{modelo || 'cargando...'}</option>}
          {modelos.map((m) => <option key={m}>{m}</option>)}
        </select>
      </header>

      <main className="scroll-fino flex-1 overflow-y-auto">
        {mensajes.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-6 px-4 text-center">
            <h2 className="text-3xl font-semibold">¿En qué te puedo ayudar?</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {sugerencias.map((s) => (
                <button key={s} onClick={() => sendMessage(s)} className="rounded-full border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 cursor-pointer">
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-4 p-4">
            {mensajes.map((msg, i) => (
              <Message key={i} {...msg} escribiendo={cargando && i === mensajes.length - 1} />
            ))}
            <div ref={finRef} />
          </div>
        )}
      </main>

      {error && <p className="mx-auto max-w-3xl px-4 text-sm text-red-400">{error}</p>}
      <ChatInput onSend={sendMessage} onStop={detener} cargando={cargando} />
    </div>
  )
}
