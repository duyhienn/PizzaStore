import { MenuItemIngredient } from '@/types/menuItem.type'
import { formatCurrency } from '@/utils/utils'

interface ToppingProps {
  ingredient: MenuItemIngredient
}

export default function Topping({ ingredient }: ToppingProps) {
  return (
    <div className='flex flex-col items-center bg-white rounded-xl shadow-md'>
      <img
        className='w-[88px] h-[88px] mt-3'
        // src='https://cdn.dodostatic.net/static/Img/Ingredients/99e9b405ad3943498cecb4ade8036307.png'
        src={ingredient.ingredient.image}
        alt=''
      />
      <span className='text-xs mt-3'>{ingredient.ingredient.name}</span>
      <span className='text-small mt-3 mb-2'>{formatCurrency(ingredient.price)}</span>
    </div>
  )
}
