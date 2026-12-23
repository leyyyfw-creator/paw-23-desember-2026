import { z } from 'zod'

const registerSchema = z.object({
  name: z.string().trim().min(3, 'Nama lengkap minimal 3 karakter'),
  email: z.email('Format email tidak valid'),
  password: z.string().min(8, 'Kata sandi minimal 8 karakter'),
})

export default registerSchema
