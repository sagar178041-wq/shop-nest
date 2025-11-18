// pages/product/[id].js
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useState } from 'react'

export default function ProductPage({ product }){
  const router = useRouter()
  if (router.isFallback) return <div>Loading...</div>

  const [qty,setQty] = useState(1)

  function addToCart(){
    const cart = JSON.parse(localStorage.getItem('cart')||'[]')
    const exist = cart.find(i=>i.id===product.id)
    if (exist) { exist.quantity += qty }
    else cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, quantity: qty })
    localStorage.setItem('cart', JSON.stringify(cart))
    // dispatch storage event for Navbar
    window.dispatchEvent(new Event('storage'))
    alert('Added to cart')
  }

  return (
    <main className="container">
      <div className="product-page">
        <div>
          <div style={{position:'relative', width:'100%', height:420}}><Image src={product.image} alt={product.title} fill style={{objectFit:'contain'}}/></div>
          <h2 style={{marginTop:12}}>{product.title}</h2>
          <div className="small-muted">{product.description}</div>
        </div>

        <aside style={{padding:16, borderRadius:8, border:'1px solid #ececec', height:'fit-content', background:'#fff'}}>
          <div style={{fontSize:18, fontWeight:700}}>INR {product.price}</div>
          <div style={{marginTop:10}}>
            <label className="small-muted">Quantity</label>
            <select value={qty} onChange={e=>setQty(Number(e.target.value))} style={{marginLeft:8,padding:6}}>
              {[1,2,3,4,5].map(n=> <option key={n} value={n}>{n}</option>)}
            </select>
          </div>

          <div style={{marginTop:14, display:'flex', gap:8}}>
            <button className="btn btn-primary" onClick={addToCart}>Add to Cart</button>
            <button className="btn btn-outline" onClick={()=>{ addToCart(); router.push('/cart') }}>Buy & Checkout</button>
          </div>
        </aside>
      </div>
    </main>
  )
}

export async function getStaticPaths(){
  const products = (await import('../../data/products.json')).default
  const paths = products.map(p=>({ params:{ id: p.id } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }){
  const products = (await import('../../data/products.json')).default
  const product = products.find(p=>p.id === params.id) || null
  return { props: { product } }
}
