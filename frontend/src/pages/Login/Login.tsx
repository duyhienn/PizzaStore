import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useMutation } from '@tanstack/react-query'
import authApi from '@/apis/auth.api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Link, useNavigate } from 'react-router-dom'
import path from '@/constants/path'
import { useContext, useState } from 'react'
import { AppContext } from '@/contexts/app.context'
import { isAxiosUnauthorizedError } from '@/utils/utils'
import { ErrorResponse } from '@/types/utils.type'
import { Slide, toast } from 'react-toastify'
import { Pizza } from 'lucide-react'

interface LoginFormInputs {
  email: string
  password: string
}

const schema = yup.object({
  email: yup.string().email('Email is not valid').required('Email is required'),
  password: yup.string().min(3, 'Password must have at least 3 characters').required('Password is required')
})

export default function Login() {
  const { isAuthenticated, setIsAuthenticated, setProfile } = useContext(AppContext)
  const [errorInvalidCredential, setErrorInvalidCredential] = useState('')
  const naviate = useNavigate()
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors }
  } = useForm<LoginFormInputs>({
    resolver: yupResolver(schema)
  })

  const loginMutation = useMutation({
    mutationFn: authApi.login
  })
  const onSubmit = handleSubmit(async (data) => {
    try {
      const res = await loginMutation.mutateAsync(data)
      console.log(res)
      if (res.data.statusCode === 200) {
        setIsAuthenticated(true)
        setProfile(res.data.data.user)
        setErrorInvalidCredential('')
        if (res.data.data.user.role === 'admin') {
          naviate(path.admin)
        } else {
          naviate(path.home)
        }
        toast.success(`Welcome ${res.data.data.user.name}.`, {
          position: 'top-center',
          autoClose: 2000,
          hideProgressBar: false,
          transition: Slide,
          closeButton: false,
          bodyClassName: 'text-center',
          icon: <Pizza size={30} color='#fb923c' strokeWidth={1.5} />
        })
      }
    } catch (error) {
      if (isAxiosUnauthorizedError<ErrorResponse<unknown>>(error)) {
        const formError = error.response?.data
        console.log(formError)
        if (formError) {
          setErrorInvalidCredential(formError.message)
        }
      }
    }
  })

  const handleLoginGoogle = async () => {
    try {
      const res = await authApi.loginGoogle()
      if (res.data.statusCode === 200) {
        const url = res.data.data.url
        window.open(url, '_self')
      }
    } catch (error) {
      console.log(error)
    }
  }

  const checkKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter') e.preventDefault()
  }

  return (
    <div className='container-cus1 lg:grid lg:min-h-[600px] lg:grid-cols-2 xl:min-h-[800px]'>
      <div className='flex items-center justify-center py-12'>
        <div className='mx-auto grid w-[350px] gap-6'>
          <div className='grid gap-2 text-center'>
            <h1 className='text-3xl font-bold'>Login</h1>
            <p className='text-balance text-muted-foreground'>Enter your email below to login to your account</p>
          </div>
          <form onSubmit={onSubmit} onKeyDown={(e) => checkKeyDown(e)}>
            <div className='grid gap-4'>
              <div className='grid gap-2'>
                <Label htmlFor='email'>Email</Label>
                <Input
                  {...register('email')}
                  id='email'
                  placeholder='m@example.com'
                  onChange={() => clearErrors('email')}
                />
                {errors.email && <p className='text-red-500 text-sm'>{errors.email.message}</p>}
              </div>
              <div className='grid gap-2'>
                <Label htmlFor='password'>Password</Label>
                <Input
                  {...register('password')}
                  id='password'
                  type='password'
                  onChange={() => clearErrors('password')}
                />
                {errors.password && <p className='text-red-500 text-sm'>{errors.password.message}</p>}
              </div>
              <div className='text-sm text-red-500'>{errorInvalidCredential ?? ''}</div>
              <Button type='submit' className='w-full bg-orange-500 hover:bg-orange-400'>
                Login
              </Button>
              <Button type='button' variant='outline' className='w-full' onClick={handleLoginGoogle}>
                <img src='/google.png' width={20} height={20} className='mr-3' alt='google' />
                Login with Google
              </Button>
            </div>
          </form>
          <div className='mt-4 text-center text-sm'>
            {/* <Link to='/forgot-password' className='ml-auto inline-block text-sm'>
              <span className='text-orange-500'>Forgot your password?</span>
            </Link>
            <br /> */}
            Don&apos;t have an account?{' '}
            <Link to={path.register} className=''>
              <span className='text-orange-600'>Sign up</span>
            </Link>
          </div>
        </div>
      </div>
      <div className='hidden bg-muted lg:block'>
        <img src='/login_picture.jpg' alt='Image' className='h-[900px] w-full object-cover' />
      </div>
    </div>
  )
}
