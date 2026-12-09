import { useState, useEffect, useRef } from 'react'
import { SquarePen, Sparkles } from 'lucide-react'
import Message from './components/Message'
import ChatInput from './components/ChatInput'

const sugerencias = ['¿Qué es React?', 'Dame una idea para un proyecto', 'Explícame qué es un hook']

export default function App() {
  const [messages, setMessages] = useState([])
  const [pensando, setPensando] = useState(false)
  const finRef = useRef(null)

  // bajar el scroll cada que llega un mensaje
  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, pensando])

  const sendMessage = (text) => {
    setMessages((prev) => [...prev, { text, sender: 'user' }])
    setPensando(true)

    // por ahora la respuesta es simulada, en la parte 2 se conecta con la IA
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: `Respuesta generada para: "${text}" 🤖`, sender: 'bot' },
      ])
      setPensando(false)
    }, 1000)
  }

  const nuevoChat = () => {
    setMessages([])
    setPensando(false)
  }

  return (
    <div className="flex h-screen w-full flex-col bg-gray-950 text-white">
      <header className="flex items-center justify-between border-b border-gray-800 px-4 py-3">
        <h1 className="flex items-center gap-2 text-lg font-semibold">
          <Sparkles size={20} className="text-blue-400" /> DevfSeek
        </h1>
        <button
          onClick={nuevoChat}
          className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-gray-300 hover:bg-gray-800 cursor-pointer"
        >
          <SquarePen size={16} /> Nuevo chat
        </button>
      </header>

      <main className="scroll-fino flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-6 px-4 text-center">
            <h2 className="text-3xl font-semibold">¿En qué te puedo ayudar?</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {sugerencias.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-4 p-4">
            {messages.map((msg, index) => (
              <Message key={index} {...msg} />
            ))}
            {pensando && <p className="animate-pulse pl-11 text-gray-400">Escribiendo...</p>}
            <div ref={finRef} />
          </div>
        )}
      </main>

      <ChatInput onSend={sendMessage} disabled={pensando} />
    </div>
  )
}
