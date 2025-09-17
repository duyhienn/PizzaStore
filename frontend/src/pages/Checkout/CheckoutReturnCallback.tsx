import paymentApi from '@/apis/payment.api'
import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import path from '@/constants/path'
import { formatCurrency, GMTToLocalStingTime } from '@/utils/utils'
import { ChevronsUpDown } from 'lucide-react'
import CollapsibleIngre from '@/components/CollapsibleIngreOrder'
export const CheckoutReturnCallback = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sessionObject, setSessionObject] = useState<any>(null)
  const [order, setOrder] = useState<any>(null)
  const [errorStatus, setErrorStatus] = useState<number | null>(null)
  useEffect(() => {
    const queryString = window.location.search
    const urlParams = new URLSearchParams(queryString)
    const sessionId = urlParams.get('session_id')

    paymentApi
      .getCheckoutSessionStatus(sessionId as string)
      .then((res) => {
        console.log(res.data.statusCode)

        setStatus(res.data.data.status)
        setSessionObject(res.data.data.session_object)
        setOrder(res.data.data.order)
        setLoading(false)
      })
      .catch((err) => {
        setErrorStatus(err.response.status)
        setLoading(false)
      })
  }, [])

  console.log(errorStatus)
  console.log(loading)

  if (loading) {
    return (
      <div className='container-cus1'>
        <div className='min-h-screen px-6 pb-6 md:pt-48'>
          <Card className='w-full sm:mx-auto max-w-md bg-white shadow-xl'>
            <CardHeader className='text-center'>
              <CardTitle className='text-3xl font-bold text-stone-800'>Processing</CardTitle>
            </CardHeader>
            <CardContent className='text-center space-y-4'>
              <div className='w-32 h-32 mx-auto relative'>
                <div className='absolute inset-0 border-t-4 border-orange-500 rounded-full animate-spin'></div>
                <div className='absolute inset-4 border-t-4 border-orange-300 rounded-full animate-spin animation-delay-150'></div>
                <div className='absolute inset-8 border-t-4 border-orange-100 rounded-full animate-spin animation-delay-300'></div>
              </div>
              <p className='text-xl text-stone-600'>Confirming your order...</p>
            </CardContent>
            <CardFooter className='flex justify-center'>
              <p className='text-sm text-stone-500'>This may take a few moments</p>
            </CardFooter>
          </Card>
        </div>
      </div>
    )
  }

  if (errorStatus) {
    return (
      <div className='container-cus1'>
        <div className='min-h-screen px-6 pb-6 md:pt-48'>
          <Card className='w-full sm:mx-auto max-w-md bg-white shadow-xl'>
            <CardHeader className='text-center'>
              <CardTitle className='text-3xl font-bold text-stone-800'>There was no order processed.</CardTitle>
            </CardHeader>
            <CardContent className='text-center space-y-4'>
              <div className='w-32 h-32 mx-auto relative'>
                {/* <div className='absolute inset-0 border-t-4 border-orange-500 rounded-full animate-spin'></div>
                <div className='absolute inset-4 border-t-4 border-orange-300 rounded-full animate-spin animation-delay-150'></div>
                <div className='absolute inset-8 border-t-4 border-orange-100 rounded-full animate-spin animation-delay-300'></div> */}
              </div>
              <p className='text-xl text-stone-600'>Something went wrong</p>
            </CardContent>
            <CardFooter className='flex justify-center'>
              <p className='text-sm text-stone-500'>Please try again later</p>
            </CardFooter>
          </Card>
        </div>
      </div>
    )
  }

  if (status === 'open') {
    return <Navigate to='/checkout/stripe' />
  }

  if (status === 'complete') {
    return (
      <section id='success' className='container-cus1'>
        <div className='min-h-screen bg-background p-6 md:p-12'>
          <div className='mx-auto max-w-6xl grid gap-8 md:grid-cols-2'>
            <div className='space-y-8'>
              <div className='space-y-4'>
                <h1 className='text-4xl font-bold tracking-tight'>Thank you for your purchase!</h1>
                <p className='text-muted-foreground'>
                  Your order will be processed within 24 hours during working days. We will notify you by email once
                  your order has been shipped.
                </p>
              </div>

              <div className='space-y-6'>
                <h2 className='text-xl font-semibold'>Billing address</h2>
                <div className='space-y-2'>
                  <div className='grid grid-cols-[100px_1fr]'>
                    <span className='text-muted-foreground'>Name</span>
                    <span>{sessionObject?.customer_details?.name}</span>
                  </div>
                  <div className='grid grid-cols-[100px_1fr]'>
                    <span className='text-muted-foreground'>Address</span>
                    <span>{sessionObject?.customer_details?.address?.line1}</span>
                  </div>
                  <div className='grid grid-cols-[100px_1fr]'>
                    <span className='text-muted-foreground'>Phone</span>
                    <span>{sessionObject?.customer_details?.phone}</span>
                  </div>
                  <div className='grid grid-cols-[100px_1fr]'>
                    <span className='text-muted-foreground'>Email</span>
                    <span>{sessionObject?.customer_details?.email}</span>
                  </div>
                </div>
              </div>

              <Button asChild className='bg-orange-500 hover:bg-orange-600 text-white px-8'>
                <Link to={path.userOrder}>Track Your Order</Link>
              </Button>
            </div>

            <Card className='p-6'>
              <h2 className='text-xl font-semibold mb-6'>Order Summary</h2>

              <div className='grid grid-cols-[160px_1fr_1fr] mb-6 text-sm'>
                <div className='text-muted-foreground py-1'>Date</div>
                <div className='text-muted-foreground border-l border-muted-foreground px-4 py-1'>Order Number</div>
                <div className='text-muted-foreground border-l border-muted-foreground px-4 py-1'>Payment Method</div>

                <div className='py-1'>{GMTToLocalStingTime(order?.created_at)}</div>
                <div className='border-l border-muted-foreground px-4 py-1'>{order?.id}</div>
                <div className='border-l border-muted-foreground px-4 py-1'>
                  {sessionObject?.payment_method_types?.[0] === 'card' ? 'Visa Card' : ''}
                </div>
              </div>

              <div className='space-y-4 mb-6'>
                {order?.order_items.map((item: any) => (
                  <div className='grid grid-cols-[80px_1fr_auto] gap-4 items-center'>
                    <img src={item.image} alt={item.name} className='size-20 rounded-full object-cover' />
                    <div>
                      <h3 className='font-medium'>{item.name}</h3>
                      <p className='text-sm text-muted-foreground'>
                        Size: {item?.size?.size_name} : {item?.size?.price}
                      </p>
                      <p className='text-sm text-muted-foreground'>Qty: {item?.quantity}</p>
                    </div>
                    <div className='text-right'>{formatCurrency(item?.price * item?.quantity)}</div>
                    <CollapsibleIngre item={item} />
                  </div>
                ))}
              </div>

              <div className='space-y-2 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Sub Total</span>
                  <span>{formatCurrency(order?.total_amount)}</span>
                </div>
                {/* <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Shipping</span>
                  <span>$2.00</span>
                </div> */}
                {/* <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Tax</span>
                  <span>$5.00</span>
                </div> */}
                <div className='flex justify-between pt-4 font-bold'>
                  <span>Order Total</span>
                  <span>{formatCurrency(order?.total_amount)}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    )
  }
}
