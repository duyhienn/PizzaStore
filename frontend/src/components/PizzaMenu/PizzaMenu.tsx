import menuItemApi from '@/apis/menu.api'
import MenuItem from '@/components/Menu/MenuItem'
import SectionHeader from '@/components/SectionHeader/SectionHeader'
import { useQuery } from '@tanstack/react-query'
import { MenuItemResponse } from '@/types/menuItem.type'

interface Props {
  menuItemsData: MenuItemResponse[]
}

export default function PizzaMenu({ menuItemsData }: Props) {
  return (
    <section className='container-cus1'>
      <div className='my-8'>
        <SectionHeader mainHeader={'Pizza'} icons={'🍕'} />
      </div>
      <div className='grid sm:grid-cols-4 gap-4'>
        {menuItemsData
          .filter((item) => item.is_active && item.category.name === 'Pizza')
          .map((item) => (
            <MenuItem key={item.id} menuItem={item} />
          ))}
      </div>
    </section>
  )
}
