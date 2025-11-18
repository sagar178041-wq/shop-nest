// components/Navbar.js
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar(){
  const [cartCount, setCartCount] = useState(0)

  useEffect(()=> {
    function update(){ 
      const c = JSON.parse(localStorage.getItem('cart')||'[]').reduce((s,i)=>s+i.quantity,0)
      setCartCount(c)
    }
    update()
    window.addEventListener('storage', update)
    return ()=> window.removeEventListener('storage', update)
  },[])

  return (
    <header className="header">
      <div className="logo"><Link href="/"><div style={{display:'inline'}}>My<span style={{color:'#ff9900'}}>Store</span></div></Link></div>

      <div className="search">
        <input placeholder="Search for products, brands and more" />
        <button>Search</button>
      </div>

      <div className="actions">
        <Link href="/"><div style={{fontSize:13}}><div className="small-muted">Hello,</div><div>Sign in</div></div></Link>
        <Link href="/cart"><div style={{display:'flex',alignItems:'center',gap:8}}><div>Cart</div><div className="badge">{cartCount}</div></div></Link>
      </div>
    </header>
  )
}
