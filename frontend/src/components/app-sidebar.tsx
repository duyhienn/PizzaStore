import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail
} from '@/components/ui/sidebar'

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Bell, ChevronRight, ChevronsUpDown, LogOut, Pizza } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Icons } from './icons'
import path from '@/constants/path'
import authApi from '@/apis/auth.api'
import { getRefreshTokenFromLS } from '@/utils/auth'
import { isAxiosUnauthorizedError } from '@/utils/utils'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useContext } from 'react'
import { AppContext } from '@/contexts/app.context'
import { ErrorResponse } from '@/types/utils.type'

const navItems = [
  {
    title: 'Dashboard',
    url: path.dashboard,
    icon: 'dashboard',
    isActive: false,
    items: [] // Empty array as there are no child items for Dashboard
  },
  {
    title: 'Category',
    url: path.category,
    icon: 'category',
    isActive: false,
    items: [] // No child items
  },
  {
    title: 'Menu Item',
    url: path.menuItem,
    icon: 'pizza',
    isActive: false,
    items: [
      {
        title: 'Menu Item',
        url: path.menuItem,
        icon: 'pizza'
      },
      {
        title: 'Add Menu Item',
        url: path.menuItemAdd,
        icon: 'plus'
      }
    ] // No child items
  },
  {
    title: 'Size',
    url: path.size,
    icon: 'size',
    isActive: false,
    items: []
  },
  {
    title: 'Ingredient',
    url: path.ingredient,
    icon: 'ingredient',
    isActive: false,
    items: []
  },
  {
    title: 'Order',
    url: path.purchaseOrder,
    icon: 'order',
    isActive: false,
    items: []
  }
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const location = useLocation()
  const navigate = useNavigate()
  const { profile, setIsAuthenticated, setProfile } = useContext(AppContext)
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
    <Sidebar collapsible='icon'>
      <SidebarHeader>
        <div className='flex gap-2 py-2 text-sidebar-accent-foreground '>
          <div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-orange-500 text-sidebar-primary-foreground'>
            <Pizza color='#fff' />
          </div>
          <div className='grid flex-1 text-left text-sm leading-tight'>
            <span className='truncate font-semibold text-orange-500'>Pizza</span>
            <span className='truncate text-xs'>Enterprise</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className='overflow-x-hidden'>
        <SidebarGroup>
          <SidebarMenu>
            {navItems.map((item) => {
              const Icon = item.icon ? Icons[item.icon as keyof typeof Icons] : Icons.logo
              return item?.items && item?.items?.length > 0 ? (
                <Collapsible key={item.title} asChild defaultOpen={item.isActive} className='group/collapsible'>
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton tooltip={item.title} isActive={location.pathname == item.url}>
                        {item.icon && <Icon />}
                        <span className='font-semibold'>{item.title}</span>
                        <ChevronRight className='ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90' />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items?.map((subItem) => {
                          // const IconSub = subItem.icon ? Icons[subItem.icon as keyof typeof Icons] : Icons.logo
                          return (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton
                                asChild
                                isActive={location.pathname === subItem.url}
                                className='data-[active=true]:bg-orange-500 data-[active=true]:text-white'
                              >
                                <Link to={subItem.url}>
                                  {/* {subItem.icon && <IconSub />} */}
                                  <span>{subItem.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          )
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              ) : (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title} isActive={location.pathname == item.url}>
                    <Link to={item.url}>
                      <Icon />
                      <span className='font-semibold'>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild className='ring-0 border-0 focus-visible:ring-offset-0 focus-visible:ring-0'>
                <SidebarMenuButton
                  size='lg'
                  className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground focus:outline-0'
                >
                  <Avatar className='h-8 w-8 rounded-lg'>
                    <AvatarImage src='https://github.com/shadcn.png' alt='@shadcn' />
                    <AvatarFallback className='rounded-lg'>{'CN'}</AvatarFallback>
                  </Avatar>
                  <div className='grid flex-1 text-left text-sm leading-tight'>
                    <span className='truncate font-semibold'>{profile?.name}</span>
                    <span className='truncate text-xs'>{profile?.email}</span>
                  </div>
                  <ChevronsUpDown className='ml-auto size-4' />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className='w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg'
                side='bottom'
                align='end'
                sideOffset={4}
              >
                <DropdownMenuLabel className='p-0 font-normal'>
                  <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
                    <Avatar className='h-8 w-8 rounded-lg'>
                      <AvatarImage src='https://github.com/shadcn.png' alt='@shadcn' />
                      <AvatarFallback className='rounded-lg'>{'CN'}</AvatarFallback>
                    </Avatar>
                    <div className='grid flex-1 text-left text-sm leading-tight'>
                      <span className='truncate font-semibold'>{profile?.name}</span>
                      <span className='truncate text-xs'>{profile?.email}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Bell />
                    Notifications
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
