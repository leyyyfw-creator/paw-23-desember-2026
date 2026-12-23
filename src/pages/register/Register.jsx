import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import http from '../../utils/http'
import registerSchema from './schemas/register-schema'

const Register = () => {
  const navigate = useNavigate()

  const [isSubmit, setIsSubmit] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data) => {
    setIsSubmit(true)

    try {
      const response = await http.post('/register', {
        name: data.name,
        email: data.email,
        password: data.password,
      })

      if (response.status === 201) {
        navigate('/')
      }

      console.log(response.data)
    } catch (error) {
      const apiErrors = error.response?.data?.errors

      if (apiErrors) {
        for (const field in apiErrors) {
          setError(field, { message: apiErrors[field] })
        }
        return
      }
    } finally {
      setIsSubmit(false)
    }
  }

  return (
    <div className="flex w-full items-center justify-center px-4 py-8">
      <div className="card card-border card-md w-full max-w-md">
        <div className="card-body">
          <div className="space-y-1">
            <h2 className="card-title">Buat Akun Baru</h2>
            <p className="text-base-content/70">
              Lengkapi data di bawah ini untuk membuat akun.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-2 space-y-4"
            noValidate
          >
            <div className="flex flex-col gap-1.5">
              <label className="floating-label">
                <span>Nama lengkap</span>
                <input
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className="input input-md w-full"
                  {...register('name')}
                />
              </label>
              {errors.name && (
                <p id="name-error" className="text-error text-sm" role="alert">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="floating-label">
                <span>Email</span>
                <input
                  type="email"
                  placeholder="nama@email.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className="input input-md w-full"
                  {...register('email')}
                />
              </label>
              {errors.email && (
                <p id="email-error" className="text-error text-sm" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="floating-label">
                <span>Kata sandi</span>
                <input
                  type="password"
                  placeholder="Minimal 8 karakter"
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? 'password-error' : undefined
                  }
                  className="input input-md w-full"
                  {...register('password')}
                />
              </label>
              {errors.password && (
                <p
                  id="password-error"
                  className="text-error text-sm"
                  role="alert"
                >
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmit}
              >
                {isSubmit ? (
                  <>
                    <span
                      className="loading loading-spinner loading-xs"
                      aria-hidden="true"
                    ></span>
                    <span className="sr-only">Memproses…</span>
                  </>
                ) : (
                  'Buat Akun'
                )}
              </button>
              <button type="reset" className="btn btn-outline">
                Atur ulang
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register
