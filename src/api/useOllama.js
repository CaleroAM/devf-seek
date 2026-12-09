import { useState, useRef, useCallback } from 'react'

export const OLLAMA_URL = 'http://localhost:11434'
// el modelo que pide el curso; si no lo tienes se usa otro de los que tengas
export const MODELO_PREFERIDO = 'deepseek-r1:1.5b'

// Custom hook para hablar con Ollama usando streaming
export default function useOllama() {
  const [respuesta, setRespuesta] = useState('')
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const controller = useRef(null)

  const enviar = useCallback(async (historial, { modelo, system, temperatura }) => {
    setCargando(true)
    setRespuesta('')
    setError(null)
    controller.current = new AbortController()
    let texto = ''

    try {
      const res = await fetch(`${OLLAMA_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.current.signal,
        body: JSON.stringify({
          model: modelo,
          // primero la personalidad y luego toda la conversación para que se acuerde del contexto
          messages: [
            ...(system ? [{ role: 'system', content: system }] : []),
            ...historial.map((m) => ({
              role: m.sender === 'user' ? 'user' : 'assistant',
              content: m.text,
            })),
          ],
          options: { temperature: temperatura },
          stream: true,
        }),
      })

      if (!res.ok || !res.body) throw new Error(`Ollama respondió ${res.status}`)

      const reader = res.body.getReader()
      const decoder = new TextDecoder('utf-8')
      let buffer = ''

      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })

        // cada línea es un JSON con un pedacito de la respuesta
        const lineas = buffer.split('\n')
        buffer = lineas.pop()
        for (const linea of lineas) {
          if (!linea.trim()) continue
          const parte = JSON.parse(linea)
          if (parte.message?.content) {
            texto += parte.message.content
            setRespuesta(texto)
          }
        }
      }
      return texto
    } catch (err) {
      if (err.name === 'AbortError') return texto
      const msg = err.message === 'Failed to fetch'
        ? 'No me pude conectar con Ollama. ¿Está corriendo en localhost:11434?'
        : err.message
      setError(msg)
      return null
    } finally {
      setCargando(false)
    }
  }, [])

  const detener = useCallback(() => controller.current?.abort(), [])

  return { enviar, detener, respuesta, cargando, error }
}

// lista de modelos instalados en Ollama
export async function obtenerModelos() {
  const res = await fetch(`${OLLAMA_URL}/api/tags`)
  const data = await res.json()
  return data.models
    .map((m) => m.name)
    .filter((n) => !n.includes('embed')) // los de embeddings no sirven para chatear
}

// DeepSeek R1 manda lo que "piensa" entre <think></think>, lo separo de la respuesta
export function separarPensamiento(texto) {
  const inicio = texto.indexOf('<think>')
  if (inicio === -1) return { pensamiento: '', respuesta: texto }
  const fin = texto.indexOf('</think>')
  if (fin === -1) return { pensamiento: texto.slice(inicio + 7), respuesta: '', pensandoAun: true }
  return {
    pensamiento: texto.slice(inicio + 7, fin).trim(),
    respuesta: (texto.slice(0, inicio) + texto.slice(fin + 8)).trim(),
  }
}
