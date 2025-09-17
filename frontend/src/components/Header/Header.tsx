import path from '@/constants/path'
import { Link, useNavigate } from 'react-router-dom'
import { Button, buttonVariants } from '@/components/ui/button'
import { useContext, useEffect } from 'react'
import { AppContext } from '@/contexts/app.context'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger
} from '@/components/ui/sheet'
import { DropdownMenuArrow } from '@radix-ui/react-dropdown-menu'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import authApi from '@/apis/auth.api'
import { getRefreshTokenFromLS } from '@/utils/auth'
import { ShoppingCart, X } from 'lucide-react'
import Cart from '@/pages/Cart'
import { isAxiosUnauthorizedError } from '@/utils/utils'
import { ErrorResponse } from '@/types/utils.type'
import cartApi from '@/apis/cart.api'
export default function Header() {
  const { profile, isAuthenticated, setIsAuthenticated, setProfile, setCartItems } = useContext(AppContext)
  const queryClient = useQueryClient()
  const naviagate = useNavigate()
  const logoutMutation = useMutation({ mutationFn: authApi.logout })

  const { data: cartData } = useQuery({ queryKey: ['cart-items'], queryFn: () => cartApi.getCart() })

  useEffect(() => {
    if (cartData?.data.data) {
      setCartItems(cartData.data.data)
    }
  }, [cartData?.data.data])

  function handleLogout(): void {
    logoutMutation.mutate(
      { refresh_token: getRefreshTokenFromLS() },
      {
        onSuccess: () => {
          setIsAuthenticated(false)
          setProfile(null)
          queryClient.clear()
        },
        onError: (error) => {
          if (isAxiosUnauthorizedError<ErrorResponse<unknown>>(error)) {
            naviagate(path.login)
          }
        }
      }
    )
  }

  return (
    <div className='sticky top-0 z-50 w-full bg-white shadow-lg'>
      <header className='max-w-7xl mx-auto flex items-center justify-between py-4 px-3 border-0'>
        <nav className='flex items-center space-x-8 font-semibold text-gray-500'>
          <Link to='/' className='text-orange-500 font-semibold text-3xl flex items-center'>
            Pizza
          </Link>
          <Link to='/' className=''>
            Home
          </Link>
          <a href='#about-section' className=''>
            About
          </a>
          <a href='#contact-section' className=''>
            Contact
          </a>
        </nav>
        <nav className='flex items-center gap-x-4'>
          {!isAuthenticated && (
            <>
              <Link
                to={path.login}
                className={`${buttonVariants({ variant: 'outline' })} min-w-24 hover:bg-orange-600 hover:text-white`}
              >
                Login
              </Link>
              <Button asChild className='min-w-24 bg-orange-500 hover:bg-orange-600'>
                <Link to={path.register}>Register</Link>
              </Button>
            </>
          )}

          {isAuthenticated && (
            <div className='flex items-center gap-x-2'>
              <span className='text-base font-medium text-orange-400'>{profile?.name}</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant='outline' size='icon' className='overflow-hidden rounded-full'>
                    <img
                      src='/default_profile.png'
                      width={36}
                      height={36}
                      alt='Avatar'
                      className='overflow-hidden rounded-full'
                    />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {profile?.role === 'admin' && (
                    <>
                      <DropdownMenuItem>
                        <Link to={path.admin}>Admin Dashboard</Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                    </>
                  )}
                  <DropdownMenuItem>
                    <Link to={path.profile}>Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link to={path.userOrder}>My Order</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
                  <DropdownMenuArrow className='fill-gray-400' />
                </DropdownMenuContent>
              </DropdownMenu>
              <Sheet>
                <SheetTrigger asChild>
                  <Button onClick={() => {}} className='flex items-center gap-x-2 bg-orange-500 hover:bg-orange-600'>
                    <ShoppingCart color='#ffffff' />
                    <span className='text-sm'>({cartData?.data.data.length ?? 0})</span>
                  </Button>
                </SheetTrigger>
                <SheetPortal>
                  <SheetContent className='max-w-[500px] sm:max-w-[500px] p-0 overflow-y-auto max-h-screen'>
                    <SheetHeader>
                      <SheetTitle className='text-orange-500 text-lg py-3 pl-3'>My CartItem</SheetTitle>
                    </SheetHeader>
                    <Cart cartData={cartData?.data.data ?? []} />
                  </SheetContent>
                </SheetPortal>
              </Sheet>
            </div>
          )}
        </nav>
      </header>
    </div>
  )
}
