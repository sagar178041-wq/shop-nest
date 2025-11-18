// pages/cart.js
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Cart(){
  const [items,setItems] = useState([])

  useEffect(()=> {
    setItems(JSON.parse(localStorage.getItem('cart')||'[]'))
  },[])

  function removeItem(id){
    const next = items.filter(i=>i.id!==id)
    setItems(next)
    localStorage.setItem('cart', JSON.stringify(next))
    window.dispatchEvent(new Event('storage'))
  }

  const total = items.reduce((s,i)=> s + i.price * i.quantity, 0)

  return (
    <main className="container">
      <h1>Shopping Cart</h1>
      {items.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link href="/"><div className="btn btn-outline">Continue shopping</div></Link>
        </div>
      ) : (
        <div style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:20}}>
          <div>
            <div className="cart-list">
              {items.map(it=>(
                <div className="cart-item" key={it.id}>
                  <div style={{width:80, height:80, position:'relative'}}>
                    <Image src={it.image} alt={it.title} fill style={{objectFit:'cover'}}/>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700}}>{it.title}</div>
                    <div className="small-muted">Qty: {it.quantity}</div>
                    <div style={{marginTop:8, fontWeight:700}}>INR {it.price * it.quantity}</div>
                  </div>
                  <div>
                    <button className="btn btn-outline" onClick={()=>removeItem(it.id)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside style={{padding:16, border:'1px solid #eaeaea', borderRadius:8}}>
            <div style={{fontSize:18, fontWeight:700}}>Order summary</div>
            <div style={{marginTop:10}} className="small-muted">Items: {items.length}</div>
            <div style={{marginTop:14, fontSize:20, fontWeight:800}}>INR {total}</div>
            <div style={{marginTop:12}}>
              <button className="btn btn-primary" onClick={()=>alert('Checkout demo: integrate Razorpay/Stripe')}>Proceed to Checkout</button>
            </div>
          </aside>
        </div>
      )}
    </main>
  )
}
