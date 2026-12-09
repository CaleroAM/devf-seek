import { z } from 'zod'

// reglas del mensaje: ni vacío ni gigante
export const messageSchema = z.object({
  text: z
    .string()
    .trim()
    .min(2, 'Escribe al menos 2 caracteres')
    .max(500, 'El mensaje es demasiado largo (máx. 500)'),
})
