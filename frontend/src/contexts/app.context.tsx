import { createContext, useState } from 'react'
import { User } from '@/types/user.type'
import { getAccessTokenFromLS, getProfileFromLs } from '@/utils/auth'
import { CartItem } from '@/types/cart.type'

interface AppContextInterface {
  isAuthenticated: boolean
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>
  profile: User | null
  setProfile: React.Dispatch<React.SetStateAction<User | null>>
  // extendedPurchase: ExtendedPurchase[]
  // setExtendedPurchase: React.Dispatch<React.SetStateAction<ExtendedPurchase[]>>
  reset: () => void
  cartItems: CartItem[]
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>
}

// interface ChildrenProp {
//   children: React.ReactNode
// }

const initialAppContext: AppContextInterface = {
  isAuthenticated: Boolean(getAccessTokenFromLS()),
  setIsAuthenticated: () => null,
  profile: getProfileFromLs(),
  setProfile: () => null,
  // extendedPurchase: [],
  // setExtendedPurchase: () => null,
  reset: () => null,
  cartItems: [],
  setCartItems: () => null
}

export const AppContext = createContext<AppContextInterface>(initialAppContext)
export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(initialAppContext.isAuthenticated)
  // const [extendedPurchase, setExtendedPurchase] = useState<ExtendedPurchase[]>(initialAppContext.extendedPurchase)
  const [profile, setProfile] = useState<User | null>(initialAppContext.profile)
  const [cartItems, setCartItems] = useState<CartItem[]>(initialAppContext.cartItems)
  const reset = () => {
    setIsAuthenticated(false)
    // setExtendedPurchase([])
    setProfile(null)
    setCartItems([])
  }
  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        profile,
        setProfile,
        cartItems,
        setCartItems,
        // extendedPurchase,
        // setExtendedPurchase,
        reset
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
