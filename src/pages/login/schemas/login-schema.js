import { z } from 'zod'

const loginSchema = z.object({
  email: z.email('Format email tidak valid'),
  password: z.string().min(8, 'Kata sandi minimal 8 karakter'),
})

export default loginSchema
