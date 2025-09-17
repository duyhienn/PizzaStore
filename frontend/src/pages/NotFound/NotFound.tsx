import LoadingSpinner from '@/components/LoadingSpinner'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className='flex flex-col items-center justify-center min-h-[100dvh] px-4 md:px-6 text-center'>
      <div className='max-w-md space-y-4'>
        <h1 className='text-6xl font-bold tracking-tighter'>404</h1>
        <h2 className='text-3xl font-bold tracking-tighter'>Page Not Found</h2>
        <p className='text-gray-500 dark:text-gray-400 text-lg'>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to={'/'}
          className='inline-flex h-10 items-center justify-center rounded-md bg-orange-500 px-8 text-sm font-medium text-gray-50 shadow transition-colors hover:bg-orange-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-gray-50 dark:text-gray-900 dark:hover:bg-gray-50/90 dark:focus-visible:ring-gray-300'
        >
          Go to Homepage
        </Link>
      </div>
    </div>
  )
}
