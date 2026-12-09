import { createContext, useContext, useEffect, useState } from 'react'
import { obtenerModelos, MODELO_PREFERIDO } from '../api/useOllama'

// personalidades que se mandan como mensaje de "system" a la IA
// eslint-disable-next-line react-refresh/only-export-components
export const PERSONALIDADES = {
  amigable: { nombre: 'Amigable 😊', prompt: 'Eres DevfSeek, un asistente amigable. Responde siempre en español y de forma clara.' },
  profe: { nombre: 'Profe de programación 👨‍🏫', prompt: 'Eres un profe de programación paciente. Explica en español con ejemplos sencillos de código.' },
  breve: { nombre: 'Directo al grano ⚡', prompt: 'Responde en español con la respuesta más corta posible, máximo 2 frases.' },
}

const ConfigContext = createContext()

const configGuardada = () =>
  JSON.parse(localStorage.getItem('devfseek-config') || 'null') || {
    modelo: '',
    personalidad: 'amigable',
    temperatura: 0.7,
    mostrarPensamiento: true,
  }

export function ConfigProvider({ children }) {
  const [config, setConfig] = useState(configGuardada)
  const [modelos, setModelos] = useState([])
  const [ollamaOk, setOllamaOk] = useState(null)

  // pido los modelos una sola vez y elijo uno si no había
  useEffect(() => {
    obtenerModelos()
      .then((lista) => {
        setModelos(lista)
        setOllamaOk(true)
        setConfig((c) => {
          if (c.modelo && lista.includes(c.modelo)) return c
          const preferidos = ['deepseek-r1', 'llama3.2', 'qwen']
          const elegido = preferidos.map((p) => lista.find((m) => m.startsWith(p))).find(Boolean)
          return { ...c, modelo: elegido || lista[0] || MODELO_PREFERIDO }
        })
      })
      .catch(() => {
        setOllamaOk(false)
        setConfig((c) => ({ ...c, modelo: c.modelo || MODELO_PREFERIDO }))
      })
  }, [])

  useEffect(() => {
    localStorage.setItem('devfseek-config', JSON.stringify(config))
  }, [config])

  // cambiar solo una opción sin perder las demás
  const cambiar = (clave, valor) => setConfig((c) => ({ ...c, [clave]: valor }))

  const value = { ...config, modelos, ollamaOk, cambiar }
  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useConfig() {
  const context = useContext(ConfigContext)
  if (!context) throw new Error('useConfig debe usarse dentro de <ConfigProvider>')
  return context
}
