import { formatCurrency } from '@/utils/utils'
import DialogMenuItem from '@/components/DialogMenuItem'
import { MenuItemResponse } from '@/types/menuItem.type'
const sizes = ['Small', 'Medium', 'Large']
const tabsSize = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' }
]

interface MenuItemProps {
  menuItem: MenuItemResponse
}

export default function MenuItem({ menuItem }: MenuItemProps) {
  return (
    <div className='flex flex-col gap-y-3 bg-slate-50 p-4 rounded-lg hover:bg-white hover:shadow-md transition-all'>
      <img
        src={menuItem?.image}
        className='mx-auto w-[200px] h-[200px] hover:scale-105 transition object-cover'
        alt='pizzaItem'
      />
      <h4 className='font-semibold'>{menuItem?.name}</h4>
      <p className='text-gray-500 text-sm '>{menuItem?.description}</p>
      <div className='flex justify-between items-center mt-auto'>
        <span className='text-base lg:text-lg font-medium'>from {formatCurrency(menuItem?.price)}</span>
        <DialogMenuItem actionName='Select' menuItem={menuItem} />
      </div>
    </div>
  )
}
