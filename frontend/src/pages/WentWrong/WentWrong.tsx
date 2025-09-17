import { Link } from 'react-router-dom'

interface Props {
  customMessage?: string
}

export default function WentWrong({ customMessage }: Props) {
  return (
    <div className='flex h-[100dvh] flex-col items-center justify-center gap-6 px-4 md:px-6'>
      <TriangleAlertIcon className='h-16 w-16 dark:text-gray-400 text-orange-500' />
      <div className='space-y-2 text-center'>
        <h1 className='text-3xl font-bold'>{customMessage ?? 'Oops, something went wrong!'}</h1>
        <p className='text-gray-500 dark:text-gray-400'>
          We're sorry, but it looks like there was an error. Please try again later or contact us if the issue persists.
        </p>
      </div>
      <Link
        to={'/'}
        className='inline-flex h-10 items-center justify-center rounded-md bg-orange-500 px-8 text-sm font-medium text-gray-50 shadow transition-colors hover:bg-orange-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-gray-50 dark:text-gray-900 dark:hover:bg-gray-50/90 dark:focus-visible:ring-gray-300'
      >
        Go to Homepage
      </Link>
    </div>
  )
}

function TriangleAlertIcon(props: { className: string }) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3' />
      <path d='M12 9v4' />
      <path d='M12 17h.01' />
    </svg>
  )
}
