import { useState } from 'react'
import { Cpu, Settings, CircleAlert } from 'lucide-react'
import { useConfig } from '../context/config-context'
import Ajustes from './Ajustes'

export default function Header() {
  const { modelo, modelos, ollamaOk, cambiar } = useConfig()
  const [abierto, setAbierto] = useState(false)

  return (
    <header className="flex items-center justify-end gap-2 border-b border-gray-800 px-4 py-2 text-sm text-gray-400">
      {ollamaOk === false && (
        <span className="mr-auto flex items-center gap-1 text-amber-400">
          <CircleAlert size={16} /> Ollama no está corriendo
        </span>
      )}
      <Cpu size={16} />
      <select value={modelo} onChange={(e) => cambiar('modelo', e.target.value)} className="w-56 rounded-lg bg-gray-800 px-2 py-1 text-gray-200 outline-none">
        {!modelos.includes(modelo) && <option value={modelo}>{modelo || 'cargando...'}</option>}
        {modelos.map((m) => <option key={m}>{m}</option>)}
      </select>
      <button onClick={() => setAbierto(true)} className="rounded-lg p-1.5 hover:bg-gray-800 hover:text-white cursor-pointer" aria-label="Ajustes">
        <Settings size={18} />
      </button>
      {abierto && <Ajustes onCerrar={() => setAbierto(false)} />}
    </header>
  )
}
