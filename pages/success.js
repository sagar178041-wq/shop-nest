import { useRouter } from 'next/router'
export default function Success(){
  const router = useRouter()
  const p = router.query.product
  return (
    <main style={{padding: 24}}>
      <h1>Payment flow simulated</h1>
      <p>Product {p} — this is a demo success screen.</p>
      <p>To enable real Stripe Checkout: add server code using `stripe.checkout.sessions.create(...)` and return `session.url`.</p>
    </main>
  )
}
