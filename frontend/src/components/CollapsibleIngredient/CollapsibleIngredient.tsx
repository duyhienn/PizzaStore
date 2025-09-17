import { ChevronsUpDown } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { MenuItemIngredient } from '@/types/menuItem.type'

interface Props {
  menuItemIngredients: MenuItemIngredient[]
}

export default function CollapsibleIngredient({ menuItemIngredients }: Props) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className='w-[350px] space-y-2'>
      <div className='flex items-center gap-x-4'>
        <h4 className='text-sm font-semibold'>Includes {menuItemIngredients?.length} ingredients</h4>
        <CollapsibleTrigger asChild>
          <Button variant='ghost' size='sm'>
            <ChevronsUpDown className='h-4 w-4' />
            <span className='sr-only'>Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent className='space-y-2'>
        {menuItemIngredients?.map((ingredient) => (
          <div key={ingredient.id} className='rounded-md px-4 py-2 font-mono text-sm shadow-sm'>
            - {ingredient?.ingredient.name} : ${ingredient?.price}
          </div>
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}
