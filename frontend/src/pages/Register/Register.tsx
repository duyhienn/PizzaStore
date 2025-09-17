import authApi from '@/apis/auth.api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import path from '@/constants/path'
import { ErrorResponse } from '@/types/utils.type'
import showToast from '@/utils/toast.utils'
import { isAxiosUnprocessableEntityError } from '@/utils/utils'
import { yupResolver } from '@hookform/resolvers/yup'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import * as yup from 'yup'
interface RegisterFormData {
  email: string
  password: string
  password_confirmation: string
}
const validationSchema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(3, 'Password must be at least 6 characters').required('Password is required'),
  password_confirmation: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required')
})

export function Register() {
  const naviagate = useNavigate()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm<RegisterFormData>({
    resolver: yupResolver(validationSchema)
  })

  const loginMutation = useMutation({
    mutationFn: authApi.register
  })
  const onSubmit = handleSubmit(async (data) => {
    try {
      const res = await loginMutation.mutateAsync(data)
      if (res.data.statusCode === 201) {
        naviagate(path.login)
        showToast({ message: 'Register successfully', type: 'success', position: 'top-center', autoClose: 2000 })
      }
    } catch (error) {
      if (isAxiosUnprocessableEntityError<ErrorResponse<RegisterFormData>>(error)) {
        const formError = error.response?.data?.data ?? error.response?.data?.errors
        console.log(formError)
        if (formError) {
          Object.keys(formError).forEach((key) => {
            setError(key as keyof RegisterFormData, {
              message: formError[key as keyof RegisterFormData],
              type: 'Server'
            })
          })
        }
      }
    }
  })

  const checkKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter') e.preventDefault()
  }

  return (
    <div className='container-cus1 lg:grid lg:min-h-[600px] lg:grid-cols-2 xl:min-h-[800px]'>
      <div className='flex items-center justify-center py-12'>
        <form onSubmit={onSubmit} onKeyDown={(e) => checkKeyDown(e)} className='mx-auto grid w-[350px] gap-6'>
          <div className='grid gap-2 text-center'>
            <h1 className='text-3xl font-bold'>Register</h1>
            <p className='text-balance text-muted-foreground'>Enter your email below to register your account</p>
          </div>
          <div className='grid gap-4'>
            <div className='grid gap-2'>
              <Label htmlFor='email'>Email</Label>
              <Input id='email' type='email' placeholder='m@example.com' {...register('email')} />
              {errors.email && <p className='text-red-500 text-sm'>{errors.email.message}</p>}
            </div>
            <div className='grid gap-2'>
              <div className='flex items-center'>
                <Label htmlFor='password'>Password</Label>
              </div>
              <Input id='password' type='password' {...register('password')} />
              {errors.password && <p className='text-red-500 text-sm'>{errors.password.message}</p>}
            </div>
            <div className='grid gap-2'>
              <div className='flex items-center'>
                <Label htmlFor='confirmPassword'>Confirm Password</Label>
              </div>
              <Input id='confirmPassword' type='password' {...register('password_confirmation')} />
              {errors.password_confirmation && (
                <p className='text-red-500 text-sm'>{errors.password_confirmation.message}</p>
              )}
            </div>
            <Button type='submit' className='w-full bg-orange-500 hover:bg-orange-400'>
              Register
            </Button>
            <Button variant='outline' className='w-full'>
              <img src='/google.png' width={20} height={20} className='mr-3' alt='google' />
              Login with Google
            </Button>
          </div>
          <div className='mt-4 text-center text-sm'>
            Already have an account?{' '}
            <Link to={path.login}>
              <span className='text-orange-500'>Sign in</span>
            </Link>
          </div>
        </form>
      </div>
      <div className='hidden bg-muted lg:block'>
        <img src='/register_picture.jpg' alt='Image' className='h-[900px] w-full object-cover ' />
      </div>
    </div>
  )
}
