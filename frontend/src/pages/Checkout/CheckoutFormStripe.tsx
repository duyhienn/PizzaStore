import { useCallback } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js'
import paymentApi from '@/apis/payment.api'

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
// This is your test secret API key.
const stripePromise = loadStripe(
  'pk_test_51PrM84LOMUk1QogVn4GqmZQZOzrmaSrMgbS6p43A4h9DCWphQ8KCBfjOEf8IilrNo0P7KF6b8KwPST4cOp3QTJED00Vn059yfF'
)

export const CheckoutForm = () => {
  const fetchClientSecret = useCallback(async () => {
    // Create a Checkout Session
    const res = await paymentApi.createCheckoutSession()
    return res.data.data.clientSecret
  }, [])

  const options = { fetchClientSecret }

  return (
    <div id='checkout' className='bg-white'>
      <EmbeddedCheckoutProvider stripe={stripePromise} options={options}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  )
}
