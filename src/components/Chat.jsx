import { useEffect, useRef } from 'react'
import Message from './Message'
import ChatInput from './ChatInput'
import Header from './Header'
import { useChat } from '../context/chat-context'
import { useConfig, PERSONALIDADES } from '../context/config-context'
import useOllama from '../api/useOllama'

const sugerencias = ['¿Qué es React?', 'Dame una idea para un proyecto', 'Explícame qué es un hook']

export default function Chat() {
  const { state, dispatch } = useChat()
  const { enviar, detener, respuesta, cargando, error } = useOllama()
  // la configuración viene del contexto, ya no se pasa por props
  const { modelo, personalidad, temperatura } = useConfig()
  const finRef = useRef(null)
  const mensajes = state.chat.mensajes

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
    const final = await enviar([...mensajes, nuevo], {
      modelo,
      system: PERSONALIDADES[personalidad]?.prompt,
      temperatura,
    })
    if (final === null) dispatch({ type: 'actualizar_respuesta', payload: '⚠️ No pude responder, revisa el error de abajo.' })
  }

  return (
    <div className="flex h-screen flex-1 flex-col bg-gray-950 text-white">
      <Header />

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
