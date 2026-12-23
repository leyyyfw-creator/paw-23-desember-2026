import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import http from '../../utils/http'
import loginSchema from './schemas/login-schema'

const Login = () => {
  const navigate = useNavigate()

  const [isSubmit, setIsSubmit] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data) => {
    setIsSubmit(true)

    try {
      const response = await http.post('/login', {
        email: data.email,
        password: data.password,
      })

      if (response.status === 200) {
        localStorage.setItem("paw2-auth", response.data?.data?.access_token)
        localStorage.setItem("paw2-user", JSON.stringify(response.data?.data?.user))
        // paw2-user

        navigate('/home')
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
            <h2 className="card-title">Selamat Datang Kembali</h2>
            <p className="text-base-content/70">
              Masukkan email dan kata sandi untuk melanjutkan.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-2 space-y-4"
            noValidate
          >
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
                  placeholder="Masukkan kata sandi"
                  autoComplete="current-password"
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
                  'Masuk'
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

export default Login
