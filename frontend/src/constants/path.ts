const path = {
  home: '/',
  login: '/login',
  register: '/register',
  profile: '/profile',
  userOrder: '/orders',
  checkout: '/checkout',
  checkoutStripe: '/checkout/stripe',
  checkoutStripeReturn: '/checkout/stripe/callback',
  checkoutCOD: '/checkout/cod',
  googleCallback: '/auth/callback/google',

  //admin
  admin: '/admin',
  dashboard: '/admin/dashboard',
  employee: '/admin/employee',
  menuItem: '/admin/memu-items',
  menuItemAdd: '/admin/memu-items/add',
  menuItemEdit: '/admin/memu-items/:id',
  category: '/admin/category',
  categoryAdd: '/admin/category/add',
  categoryEdit: '/admin/category/:id',
  size: '/admin/size',
  sizeAdd: '/admin/size/add',
  sizeEdit: '/admin/size/:id',
  ingredient: '/admin/ingredient',
  ingredientAdd: '/admin/ingredient/add',
  ingredientEdit: '/admin/ingredient/:id',
  purchaseOrder: '/admin/purchase-order'
}

export default path
