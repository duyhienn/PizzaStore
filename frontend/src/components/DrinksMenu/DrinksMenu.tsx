import SectionHeader from '@/components/SectionHeader/SectionHeader'
import { MenuItemResponse } from '@/types/menuItem.type'
import MenuItem from '@/components/Menu/MenuItem'
interface Props {
  menuItemsData: MenuItemResponse[]
}
export default function DrinksMenu({ menuItemsData }: Props) {
  return (
    <section className='container-cus1'>
      <div className='my-8'>
        <SectionHeader mainHeader={'Drinks'} icons={'🍹'} />
      </div>
      <div className='grid sm:grid-cols-4 gap-4'>
        {menuItemsData
          .filter((item) => item.is_active && item.category.name === 'Drinks')
          .map((item) => (
            <MenuItem key={item.id} menuItem={item} />
          ))}
      </div>
    </section>
  )
}
