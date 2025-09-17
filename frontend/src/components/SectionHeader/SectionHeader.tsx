interface Props {
  subHeader?: string
  mainHeader: string
  icons?: string
}

export default function SectionHeader({ subHeader, mainHeader, icons }: Props) {
  return (
    <>
      <h3 className='uppercase text-gray-500 font-semibold leading-4'>{subHeader}</h3>
      <h2 className='text-orange-500 font-bold text-4xl italic'>
        {mainHeader} {icons}
      </h2>
    </>
  )
}
