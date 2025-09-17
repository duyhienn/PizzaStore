import authApi from '@/apis/auth.api'
import LoadingSpinner from '@/components/LoadingSpinner'
import { AppContext } from '@/contexts/app.context'
import useQueryParams from '@/hooks/useQueryParams'
import WentWrong from '@/pages/WentWrong'
import { Pizza } from 'lucide-react'
import { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { Slide, toast } from 'react-toastify'

export default function GoogleCallback() {
  const { isAuthenticated, setIsAuthenticated, setProfile } = useContext(AppContext)
  const navigate = useNavigate()
  const queryParams = useQueryParams()
  console.log(queryParams)
  useEffect(() => {
    const handleLoginGoogle = async () => {
      try {
        const res = await authApi.loginGoogleCallback(queryParams)
        if (res.data.statusCode === 200) {
          setIsAuthenticated(true)
          setProfile(res.data.data.user)
          navigate('/')
          toast.success(`Welcome ${res.data.data.user.name}.`, {
            position: 'top-center',
            autoClose: 2000,
            hideProgressBar: true,
            transition: Slide,
            closeButton: false,
            bodyClassName: 'text-center',
            icon: <Pizza size={30} color='#fb923c' strokeWidth={1.5} />
          })
        }
      } catch (error) {
        console.error('Error logging in with Google:', error)
      }
    }

    handleLoginGoogle()
  }, [queryParams])

  return (
    <>
      {Object.keys(queryParams).length === 0 ? (
        <WentWrong customMessage='Sorry, there was a login issue.' />
      ) : (
        <div className='flex flex-col items-center justify-center min-h-[100dvh] px-4 md:px-6 text-center'>
          <LoadingSpinner size={60} className='text-orange-500' />
          <h2 className='text-3xl tracking-tighter'>Signing in ...</h2>
        </div>
      )}
    </>
  )
}
