import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SendHorizontal, Square } from 'lucide-react'
import { messageSchema } from '../schema'

export default function ChatInput({ onSend, onStop, cargando }) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({ resolver: zodResolver(messageSchema), defaultValues: { text: '' } })

  const texto = useWatch({ control, name: 'text' }) ?? ''

  const onSubmit = (data) => {
    if (cargando) return
    onSend(data.text)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="border-t border-gray-800 bg-gray-950 p-4">
      <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-2xl bg-gray-800 px-3 py-2 ring-1 ring-gray-700 focus-within:ring-blue-500">
        <input
          type="text"
          autoComplete="off"
          placeholder="Escribe un mensaje..."
          className="flex-1 bg-transparent p-2 text-white placeholder-gray-500 outline-none"
          {...register('text')}
        />
        <span className={`text-xs ${texto.length > 500 ? 'text-red-400' : 'text-gray-500'}`}>
          {texto.length}/500
        </span>
        {cargando ? (
          <button type="button" onClick={onStop} className="rounded-xl bg-gray-600 p-2 hover:bg-gray-500 cursor-pointer" aria-label="Detener">
            <Square size={20} />
          </button>
        ) : (
          <button type="submit" className="rounded-xl bg-blue-600 p-2 hover:bg-blue-500 cursor-pointer" aria-label="Enviar">
            <SendHorizontal size={20} />
          </button>
        )}
      </div>
      {errors.text && <p className="mx-auto mt-2 max-w-3xl text-sm text-red-400">{errors.text.message}</p>}
    </form>
  )
}
