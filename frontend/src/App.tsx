import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'
import useRouteElement from './useRouteElement'
import { useContext, useEffect } from 'react'
import { AppContext } from '@/contexts/app.context'
import { localStorageEventTarget } from '@/utils/auth'
function App() {
  const routeElement = useRouteElement()
  const { reset } = useContext(AppContext)
  useEffect(() => {
    localStorageEventTarget.addEventListener('clearLS', reset)
    return () => {
      localStorageEventTarget.removeEventListener('clearLS', reset)
    }
  }, [reset])
  return (
    <>
      {routeElement}
      <ToastContainer />
    </>
  )
}

export default App
