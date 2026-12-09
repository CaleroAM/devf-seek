import { Bot, User, Brain } from 'lucide-react'
import { separarPensamiento } from '../api/useOllama'
import { useConfig } from '../context/config-context'

export default function Message({ text, sender, escribiendo }) {
  const { mostrarPensamiento } = useConfig()
  const esUsuario = sender === 'user'
  const { pensamiento, respuesta, pensandoAun } = esUsuario
    ? { respuesta: text }
    : separarPensamiento(text)

  return (
    <div className={`flex gap-3 ${esUsuario ? 'flex-row-reverse' : ''}`}>
      <div
        className={`h-8 w-8 shrink-0 rounded-full grid place-items-center ${
          esUsuario ? 'bg-blue-600' : 'bg-emerald-600'
        }`}
      >
        {esUsuario ? <User size={16} /> : <Bot size={16} />}
      </div>
      <div
        className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2 leading-relaxed ${
          esUsuario ? 'bg-blue-600 rounded-tr-sm' : 'bg-gray-800 rounded-tl-sm'
        }`}
      >
        {/* lo que piensa DeepSeek se puede abrir/cerrar */}
        {pensamiento && mostrarPensamiento && (
          <details className="mb-2 text-sm text-gray-400" open={pensandoAun}>
            <summary className="flex cursor-pointer items-center gap-1">
              <Brain size={14} /> {pensandoAun ? 'Pensando...' : 'Ver lo que pensó'}
            </summary>
            <p className="mt-1 border-l-2 border-gray-600 pl-2">{pensamiento}</p>
          </details>
        )}
        {respuesta || (pensandoAun && !mostrarPensamiento && <span className="text-gray-400">Pensando...</span>)}
        {escribiendo && <span className="ml-1 animate-pulse">▍</span>}
      </div>
    </div>
  )
}
