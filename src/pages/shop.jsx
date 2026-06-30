import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import './Shop.css'

export default function Shop() {
  const [searchParams] = useSearchParams()
  const [active, setActive] = useState('all')
  const { addToCart } = useCart()

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setActive(cat)
  }, [searchParams])

  const filters = ['all', 'men', 'women', 'kids']
  const filtered = active === 'all' ? products : products.filter(p => p.category === active)

  return (
    <div className="shop-page">
      <div className="shop-header">
        <span className="section-tag">✦ All Products</span>
        <h2 className="section-title">Shop Collection</h2>
      </div>

      <div className="filters">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`filter-btn ${active === f ? 'active' : ''}`}
          >
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="shop-grid">
        {filtered.map(p => (
          <div key={p.id} className="product-card">
            <div className="product-img">
              <img src={p.image} alt={p.name} />
              {p.badge && <span className="product-badge">{p.badge}</span>}
            </div>
            <div className="product-name">{p.name}</div>
            <div className="product-category">{p.category.toUpperCase()}</div>
            <div className="product-footer">
              <div className="product-price">
                {p.oldPrice && <span className="old-price">${p.oldPrice}</span>}
                ${p.price}
              </div>
              <button onClick={() => addToCart(p)} className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.75rem' }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}