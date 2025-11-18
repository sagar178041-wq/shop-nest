// pages/index.js
import Image from 'next/image'
import Link from 'next/link'
import products from '../data/products.json'

export default function Home(){
  return (
    <main className="container">
      <h1 style={{
  backgroundColor: 'yellow',
  color: 'black',
  padding: '12px 20px',
  fontSize: '32px',
  fontWeight: 'bold',
  borderRadius: '8px',
  textAlign: 'center',
  marginBottom: '20px'
}}>
  Shop Nest
</h1>

      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18}}>
        <div>
          <h1 style={{margin:0, fontSize:28}}>Top picks for you</h1>
          <div className="small-muted">Based on your browsing</div>
        </div>
        <div className="small-muted">Showing {products.length} products</div>
      </div>

      <div className="grid">
        {products.map(p=>(
          <Link href={`/product/${p.id}`} key={p.id}>
            <div className="product-card" role="button">
              <div className="card-image">
                <Image src={p.image} alt={p.title} fill style={{objectFit:'contain'}}/>
              </div>
              <div className="card-title">{p.title}</div>
              <div className="card-desc">{p.description}</div>
              <div className="card-price">INR {p.price}</div>
              <div className="card-actions">
                <div className="btn btn-outline">Compare</div>
                <div style={{flex:1}} />
                <div className="btn btn-primary">Buy Now</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
