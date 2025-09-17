import Hero from '@/components/Hero'
import MenuCategory from '@/components/MenuCategory'
import SectionHeader from '@/components/SectionHeader/SectionHeader'
import PizzaMenu from '@/components/PizzaMenu'
import PastaMenu from '@/components/PastaMenu'
import { useQuery } from '@tanstack/react-query'
import menuItemApi from '@/apis/menu.api'
import SaucesMenu from '@/components/SaucesMenu'
import DrinksMenu from '@/components/DrinksMenu'
import DessertsMenu from '@/components/DessertsMenu'
export default function Home() {
  const { data: menuItemsData } = useQuery({
    queryKey: ['menuItems'],
    queryFn: () => menuItemApi.getAllMenuItem()
  })

  return (
    <>
      <Hero />
      <MenuCategory />
      <PizzaMenu menuItemsData={menuItemsData?.data.data ?? []} />
      <PastaMenu menuItemsData={menuItemsData?.data.data ?? []} />
      <SaucesMenu menuItemsData={menuItemsData?.data.data ?? []} />
      <DessertsMenu menuItemsData={menuItemsData?.data.data ?? []} />
      <DrinksMenu menuItemsData={menuItemsData?.data.data ?? []} />
      <section className='container-cus1 text-center my-16' id='about-section'>
        <SectionHeader subHeader={'Our story'} mainHeader={'About us'} />
        <div className='text-gray-500 max-w-md mx-auto mt-4 flex flex-col gap-4'>
          <p>
            We are a passionate company dedicated to providing high-quality products and outstanding services to our
            customers. With over 10 years of experience in the industry, we take pride in our ability to meet the
            diverse needs of consumers.
          </p>
          <p>
            Our team consists of dedicated professionals who are always ready to listen and support customers to create
            the best experiences possible. We believe in creativity and innovation, continuously improving our products
            and services.
          </p>
          <p>
            At our company, we not only aim for profit but also commit to contributing to the community and the
            environment. We believe that sustainable development is the key to a better future.
          </p>
        </div>
      </section>
      <section className='container-cus1 text-center my-8' id='contact-section'>
        <SectionHeader subHeader={"Don't hesitate"} mainHeader={'Contact us'} />
        <div className='mt-8'>
          <a className='text-4xl underline text-gray-500' href='tel:+46738123123'>
            +46 738 123 123
          </a>
        </div>
      </section>
    </>
  )
}
