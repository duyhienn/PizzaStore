import menuItemApi from '@/apis/menu.api'
import { AppContext } from '@/contexts/app.context'
import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'

export default function Profile() {
  const { profile } = useContext(AppContext)

  return (
    <div className='container-cus1'>
      <div className='flex flex-col items-center py-8'>
        <div className='w-full bg-white rounded-lg shadow-md p-8'>
          <h1 className='text-3xl font-bold text-gray-900 mb-6'>My Profile</h1>

          <div className='space-y-4'>
            <div className='flex items-center'>
              <img src='/default_profile.png' alt='Profile' className='w-24 h-24 rounded-full object-cover' />
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700'>Name</label>
                <div className='mt-1 text-gray-900'>{profile?.name || 'Not set'}</div>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700'>Email</label>
                <div className='mt-1 text-gray-900'>{profile?.email}</div>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700'>Phone</label>
                <div className='mt-1 text-gray-900'>{profile?.phone || 'Not set'}</div>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700'>Address</label>
                <div className='mt-1 text-gray-900'>{profile?.address || 'Not set'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
