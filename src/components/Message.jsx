import { Bot, User } from 'lucide-react'

export default function Message({ text, sender }) {
  const esUsuario = sender === 'user'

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
        className={`max-w-[75%] whitespace-pre-wrap rounded-2xl px-4 py-2 leading-relaxed ${
          esUsuario ? 'bg-blue-600 rounded-tr-sm' : 'bg-gray-800 rounded-tl-sm'
        }`}
      >
        {text}
      </div>
    </div>
  )
}
