import Header from '@/components/Header'

interface Props {
  children?: React.ReactNode
}

export default function MainLayout({ children }: Props) {
  return (
    <>
      <Header />
      <div>{children}</div>
      <footer className='absolute left-0 right-0  border-t p-8 text-center text-gray-500 mt-16'>
        &copy; 2023 All rights reserved
      </footer>
    </>
  )
}
