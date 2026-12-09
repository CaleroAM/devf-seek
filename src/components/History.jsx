import { SquarePen, MessageSquare, Trash2, Sparkles } from 'lucide-react'
import { useChat } from '../context/chat-context'

export default function History() {
  const { state, dispatch } = useChat()

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-gray-800 bg-gray-900 p-3 md:flex">
      <h1 className="mb-4 flex items-center gap-2 px-2 text-lg font-semibold">
        <Sparkles size={20} className="text-blue-400" /> DevfSeek
      </h1>
      <button
        onClick={() => dispatch({ type: 'nuevo_chat' })}
        className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm hover:bg-blue-500 cursor-pointer"
      >
        <SquarePen size={16} /> Nuevo chat
      </button>

      <p className="mt-6 mb-2 px-2 text-xs uppercase text-gray-500">Historial</p>
      <ul className="scroll-fino flex-1 space-y-1 overflow-y-auto">
        {state.historial.length === 0 && <li className="px-2 text-sm text-gray-500">Aún no hay chats</li>}
        {state.historial.map((c) => (
          <li key={c.id} className="group flex items-center">
            <button
              onClick={() => dispatch({ type: 'abrir_chat', payload: c.id })}
              className={`flex flex-1 items-center gap-2 truncate rounded-lg px-2 py-2 text-left text-sm cursor-pointer ${
                c.id === state.chat.id ? 'bg-gray-800 text-white' : 'text-gray-300 hover:bg-gray-800'
              }`}
              title={c.titulo}
            >
              <MessageSquare size={14} className="shrink-0" />
              <span className="truncate">{c.titulo}</span>
            </button>
            <button
              onClick={() => dispatch({ type: 'borrar_chat', payload: c.id })}
              className="p-1 text-gray-500 opacity-0 hover:text-red-400 group-hover:opacity-100 cursor-pointer"
              aria-label="Borrar chat"
            >
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
