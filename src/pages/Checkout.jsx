import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCart } from '../context/CartContext.jsx'
import { Field, FieldRow } from '../components/Field.jsx'
import Steps from '../components/Steps.jsx'
import OrderPanel from '../components/OrderPanel.jsx'
import { ArrowLeft } from '../components/Icons.jsx'

const STEPS = ['Shipping', 'Payment', 'Review']
const COUNTRIES = ['Egypt', 'United States', 'United Kingdom', 'Germany', 'France']

export default function Checkout() {
  const { items, clearAllItems } = useCart()
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  if (done) {
    return (
      <div className="page checkout">
        <h1 className="type-page-title">Thank you</h1>
        <p className="type-body-lg">Your order has been placed (demo — nothing was charged).</p>
        <p><Link to="/" className="link link--underline">Back to Home</Link></p>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="page checkout">
        <Link to="/products" className="arrow-btn" aria-label="Back"><ArrowLeft /></Link>
        <h1 className="type-page-title">Your bag is empty</h1>
        <p><Link to="/products" className="link link--underline">Go to products</Link></p>
      </div>
    )
  }

  const last = step === STEPS.length - 1
  const onSubmit = async (e) => {
    e.preventDefault()
    if (last) {
      try {
        await clearAllItems()
        setDone(true)
      } catch (error) {
        console.error('Error clearing cart:', error)
        toast.error('Could not place order. Please try again.')
      }
    } else {
      setStep(step + 1)
    }
  }

  return (
    <div className="page checkout">
      {step === 0 ? (
        <Link to="/bag" className="arrow-btn" aria-label="Back to bag"><ArrowLeft /></Link>
      ) : (
        <button type="button" className="arrow-btn" aria-label="Previous step" onClick={() => setStep(step - 1)}><ArrowLeft /></button>
      )}
      <Steps items={STEPS} active={step} />

      <div className="checkout__layout">
        <form className="checkout__form" onSubmit={onSubmit}>
          {step === 0 && (
            <>
              <h2 className="field-group__title">Contact</h2>
              <Field label="Email" name="email" type="email" required />
              <h2 className="field-group__title">Shipping address</h2>
              <FieldRow>
                <Field label="First name" name="first" required />
                <Field label="Last name" name="last" required />
              </FieldRow>
              <Field label="Address" name="address" required />
              <FieldRow>
                <Field label="City" name="city" required />
                <Field label="Postal code" name="zip" required />
              </FieldRow>
              <Field label="Country" name="country" as="select" options={COUNTRIES} />
            </>
          )}
          {step === 1 && (
            <>
              <h2 className="field-group__title">Payment</h2>
              <p className="detail-info__note">Demo only. Do not enter real card details.</p>
              <Field label="Name on card" name="cardname" required />
              <Field label="Card number" name="card" inputMode="numeric" required />
              <FieldRow>
                <Field label="Expiry" name="exp" placeholder="MM/YY" required />
                <Field label="CVC" name="cvc" inputMode="numeric" required />
              </FieldRow>
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="field-group__title">Review</h2>
              <p className="type-body-lg">Check your order on the right, then place it.</p>
            </>
          )}
          <button type="submit" className="btn btn--lg btn--text-sm btn--block">{last ? 'PLACE ORDER' : 'CONTINUE'}</button>
        </form>

        <OrderPanel variant="checkout" />
      </div>
    </div>
  )
}
