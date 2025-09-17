import { useContext } from 'react'
import path from '@/constants/path'
import MainLayout from '@/layouts/MainLayout'
import Home from '@/pages/Home'
import Login from '@/pages/Login/Login'
import Register from '@/pages/Register'
import { AppContext } from '@/contexts/app.context'
import { Navigate, Outlet } from 'react-router'
import GoogleCallback from '@/components/GoogleCallback'
import Profile from '@/pages/Profile'
import NotFound from '@/pages/NotFound'
import Checkout from '@/pages/Checkout'
import { CheckoutForm } from '@/pages/Checkout/CheckoutFormStripe'
import { CheckoutReturnCallback } from '@/pages/Checkout/CheckoutReturnCallback'
import CheckoutCod from '@/pages/Checkout/CheckoutCod'
import Purchase from '@/pages/Purchase'

function ProtectedRoute() {
  const { isAuthenticated, profile } = useContext(AppContext)
  if (profile?.role) {
    console.log('Role: ' + profile?.role)
  }
  return isAuthenticated ? <Outlet /> : <Navigate to='/login' />
}
function RejectedRoute() {
  const { isAuthenticated } = useContext(AppContext)
  return !isAuthenticated ? <Outlet /> : <Navigate to='/' />
}

const ClientRoutes = [
  {
    path: '',
    element: <RejectedRoute />,
    children: [
      {
        path: path.login,
        element: (
          <MainLayout>
            <Login></Login>
          </MainLayout>
        )
      },
      {
        path: path.register,
        element: (
          <MainLayout>
            <Register></Register>
          </MainLayout>
        )
      }
    ]
  },

  {
    path: '',
    element: <ProtectedRoute />,
    children: [
      {
        path: path.profile,
        element: (
          <MainLayout>
            <Profile></Profile>
          </MainLayout>
        )
      },
      {
        path: path.checkout,
        element: (
          <MainLayout>
            <Checkout></Checkout>
          </MainLayout>
        )
      },
      {
        path: path.checkoutStripe,
        element: (
          <MainLayout>
            <CheckoutForm></CheckoutForm>
          </MainLayout>
        )
      },
      {
        path: path.checkoutStripeReturn,
        element: (
          <MainLayout>
            <CheckoutReturnCallback></CheckoutReturnCallback>
          </MainLayout>
        )
      },
      {
        path: path.checkoutCOD,
        element: (
          <MainLayout>
            <CheckoutCod></CheckoutCod>
          </MainLayout>
        )
      },
      {
        path: path.userOrder,
        element: (
          <MainLayout>
            <Purchase></Purchase>
          </MainLayout>
        )
      }
    ]
  },

  {
    path: path.googleCallback,
    element: <GoogleCallback />
  },
  {
    index: true,
    path: path.home,
    element: (
      <MainLayout>
        <Home></Home>
      </MainLayout>
    )
  },
  {
    path: '*',
    element: <NotFound></NotFound>
  }
]
export default ClientRoutes
