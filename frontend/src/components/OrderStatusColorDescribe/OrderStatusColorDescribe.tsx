export default function OrderStatusColorDescribe() {
  return (
    <div className='flex gap-2 mt-2 gap-x-4 self-end'>
      <div className='flex items-center gap-1'>
        <div className='w-3 h-3 rounded-full bg-gray-500'></div>
        <span className='text-sm'>Pending</span>
      </div>
      <div className='flex items-center gap-1'>
        <div className='w-3 h-3 rounded-full bg-sky-500'></div>
        <span className='text-sm'>Confirmed</span>
      </div>
      <div className='flex items-center gap-1'>
        <div className='w-3 h-3 rounded-full bg-orange-500'></div>
        <span className='text-sm'>Shipping</span>
      </div>
      <div className='flex items-center gap-1'>
        <div className='w-3 h-3 rounded-full bg-green-500'></div>
        <span className='text-sm'>Completed</span>
      </div>
      <div className='flex items-center gap-1'>
        <div className='w-3 h-3 rounded-full bg-red-500'></div>
        <span className='text-sm'>Cancelled</span>
      </div>
    </div>
  )
}
