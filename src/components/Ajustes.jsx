import { X } from 'lucide-react'
import { useConfig, PERSONALIDADES } from '../context/config-context'

// panel de ajustes: lee y cambia todo directo del contexto, sin props
export default function Ajustes({ onCerrar }) {
  const { personalidad, temperatura, mostrarPensamiento, cambiar } = useConfig()

  return (
    <div className="fixed inset-0 z-10 grid place-items-center bg-black/60 p-4" onClick={onCerrar}>
      <div className="w-full max-w-md rounded-2xl bg-gray-900 p-6 ring-1 ring-gray-700" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Ajustes</h2>
          <button onClick={onCerrar} className="text-gray-400 hover:text-white cursor-pointer" aria-label="Cerrar"><X size={20} /></button>
        </div>

        <label className="mb-1 block text-sm text-gray-400">Personalidad del bot</label>
        <div className="mb-5 flex flex-col gap-2">
          {Object.entries(PERSONALIDADES).map(([clave, p]) => (
            <label key={clave} className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 ring-1 ${personalidad === clave ? 'bg-blue-600/20 ring-blue-500' : 'ring-gray-700'}`}>
              <input type="radio" name="personalidad" checked={personalidad === clave} onChange={() => cambiar('personalidad', clave)} />
              {p.nombre}
            </label>
          ))}
        </div>

        <label className="mb-1 block text-sm text-gray-400">
          Creatividad (temperatura): <b className="text-white">{temperatura}</b>
        </label>
        <input type="range" min="0" max="1.5" step="0.1" value={temperatura} onChange={(e) => cambiar('temperatura', Number(e.target.value))} className="mb-5 w-full" />

        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={mostrarPensamiento} onChange={(e) => cambiar('mostrarPensamiento', e.target.checked)} />
          Mostrar lo que piensa el modelo (DeepSeek R1)
        </label>
      </div>
    </div>
  )
}
