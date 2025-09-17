import { Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { AppSidebar } from '@/components/app-sidebar'
import { Separator } from '@/components/ui/separator'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { Outlet, useNavigate } from 'react-router'
import { Breadcrumbs } from '@/components/breabreadcrumbs'
import { getRefreshTokenFromLS } from '@/utils/auth'
import { isAxiosUnauthorizedError } from '@/utils/utils'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useContext } from 'react'
import { AppContext } from '@/contexts/app.context'
import { ErrorResponse } from '@/types/utils.type'
import authApi from '@/apis/auth.api'
import path from '@/constants/path'
export default function AdminLayout() {
  const navigate = useNavigate()
  const { setIsAuthenticated, setProfile } = useContext(AppContext)
  const queryClient = useQueryClient()
  const logoutMutation = useMutation({ mutationFn: authApi.logout })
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
          if (isAxiosUnauthorizedError<ErrorResponse<any>>(error)) {
            navigate(path.login)
          }
        }
      }
    )
  }

  return (
    <div className='flex min-h-screen w-full flex-col bg-muted/40'>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className='h-16 gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center justify-between gap-2 px-4'>
                <SidebarTrigger className='-ml-1' />
                <Separator orientation='vertical' className='mr-2 h-4' />
                <Breadcrumbs />
              </div>
              <header className='flex h-14 py-2 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6'>
                <div className='relative ml-auto flex-1 md:grow-0'>
                  <Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
                  <Input
                    type='search'
                    placeholder='Search...'
                    className='w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px] focus-visible:ring-transparent'
                  />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant='outline' size='icon' className='overflow-hidden rounded-full'>
                      <img
                        src='https://github.com/shadcn.png'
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
                    <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </header>
            </div>
          </header>
          <Outlet></Outlet>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
