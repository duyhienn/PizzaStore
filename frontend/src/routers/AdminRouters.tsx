import path from '@/constants/path'
import { AppContext } from '@/contexts/app.context'
import AdminLayout from '@/layouts/AdminLayout'
import Dashboard from '@/pages/Admin/Dashboard'
import MenuItem from '@/pages/Admin/MenuItem/MenuItem'
import MenuItemEdit from '@/pages/Admin/MenuItem/MenuItemEdit'
import MenuItemAdd from '@/pages/Admin/MenuItem/MenuItemAdd'
import { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import Category from '@/pages/Admin/Category'
import CategoryAdd from '@/pages/Admin/Category/CategoryAdd'
import CategoryEdit from '@/pages/Admin/Category/CategoryEdit'
import Size from '@/pages/Admin/Sizes/Size'
import Ingredient from '@/pages/Admin/Ingredient'
import IngredientAdd from '@/pages/Admin/Ingredient/IngredientAdd'
import IngredientEdit from '@/pages/Admin/Ingredient/IngredientEdit'
import PurchaseOrder from '@/pages/Admin/PurchaseOrder'
import SizeAdd from '@/pages/Admin/Sizes/SizeAdd'
import SizeEdit from '@/pages/Admin/Sizes/SizeEdit'
function ProtectedRouteAdmin() {
  const { isAuthenticated, profile } = useContext(AppContext)
  return isAuthenticated && profile?.role === 'admin' ? <Outlet /> : <Navigate to='/login' />
}
function RejectedRoute() {
  const { isAuthenticated } = useContext(AppContext)
  return !isAuthenticated ? <Outlet /> : <Navigate to='/' />
}

const AdminRoutes = [
  {
    path: '',
    element: <ProtectedRouteAdmin></ProtectedRouteAdmin>,
    children: [
      {
        path: path.admin,
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />
          },
          {
            path: path.dashboard,
            element: <Dashboard></Dashboard>
          },
          {
            path: path.menuItem,
            element: <MenuItem></MenuItem>
          },
          {
            path: path.menuItemAdd,
            element: <MenuItemAdd></MenuItemAdd>
          },
          {
            path: path.menuItemEdit,
            element: <MenuItemEdit></MenuItemEdit>
          },
          {
            path: path.category,
            element: <Category></Category>
          },
          {
            path: path.categoryAdd,
            element: <CategoryAdd></CategoryAdd>
          },
          {
            path: path.categoryEdit,
            element: <CategoryEdit></CategoryEdit>
          },
          {
            path: path.size,
            element: <Size></Size>
          },
          {
            path: path.sizeAdd,
            element: <SizeAdd></SizeAdd>
          },
          {
            path: path.sizeEdit,
            element: <SizeEdit></SizeEdit>
          },
          {
            path: path.ingredient,
            element: <Ingredient></Ingredient>
          },
          {
            path: path.ingredientAdd,
            element: <IngredientAdd></IngredientAdd>
          },
          {
            path: path.ingredientEdit,
            element: <IngredientEdit></IngredientEdit>
          },
          {
            path: path.purchaseOrder,
            element: <PurchaseOrder></PurchaseOrder>
          }
        ]
      }
    ]
  }
]

export default AdminRoutes
