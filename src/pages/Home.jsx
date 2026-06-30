import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import './Home.css'

export default function Home() {
  const { addToCart } = useCart()
  const [time, setTime] = useState({ h: 12, m: 34, s: 50 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev
        s--
        if (s < 0) { s = 59; m-- }
        if (m < 0) { m = 59; h-- }
        if (h < 0) { h = 23 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const pad = n => String(n).padStart(2, '0')

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <span className="hero-badge">COLLECTION 2025 — NEW ARRIVAL</span>
          <h1 className="hero-title">
            Style That<br />
            <em>Speaks</em><br />
            For You
          </h1>
          <p className="hero-subtitle">
            Discover our latest premium collection — designs that blend contemporary style with exceptional quality.
          </p>
          <div className="hero-actions">
            <Link to="/shop"><button className="btn-primary">Shop Collection</button></Link>
            <Link to="/about"><button className="btn-outline">Learn More</button></Link>
          </div>
        </div>

        <div className="hero-image-side">
          <div className="hero-img-placeholder">
            <img src="first.jpg" alt="hero" />
            <div className="hero-tag">New ✦</div>
            <div className="hero-tag2">−30% OFF</div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        {[['1,200+', 'Products Available'], ['50K', 'Happy Customers'], ['24 hrs', 'Fast Delivery']].map(([num, label]) => (
          <div key={label} className="stat-item">
            <span className="stat-num">{num}</span>
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div>

      {/* COLLECTIONS */}
      <section className="collections-section">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-tag">✦ Browse Categories</span>
          <h2 className="section-title">Our Featured Collections</h2>
        </div>
        <div className="collections-grid">
          <Link to="/shop?category=men">
            <div className="collection-card collection-card-large">
              <img src="men.webp" alt="Men" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
              <div className="card-info">
                <span className="card-label">MODERN</span>
                <div className="card-name">Men's Wear</div>
              </div>
            </div>
          </Link>
          <div className="right-cards">
            {[
              { img: 'women.webp', label: 'ELEGANT', name: "Women's Wear", cat: 'women', position: 'center top' },
              { img: 'kids.avif', label: 'PLAYFUL', name: "Kids' Wear", cat: 'kids', position: 'center 5%' }
            ].map(c => (
              <Link to={`/shop?category=${c.cat}`} key={c.cat}>
                <div className="collection-card collection-card-small">
                  <img src={c.img} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: c.position }} />
                  <div className="card-info">
                    <span className="card-label">{c.label}</span>
                    <div className="card-name">{c.name}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section">
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="section-tag">✦ Best Sellers</span>
          <h2 className="section-title">Handpicked For You</h2>
        </div>
        <div className="products-grid">
          {products.map(p => (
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
                <button onClick={() => addToCart(p)} className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.75rem' }}>Add</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OFFER BANNER */}
      <div className="offer-banner">
        <div>
          <span className="offer-tag">✦ LIMITED OFFER</span>
          <div className="offer-title">Up To <em>50% Off</em> On Winter Collection</div>
          <p className="offer-desc">Offer ends soon — don't miss out!</p>
        </div>
        <div className="countdown">
          {[['h', 'HRS'], ['m', 'MIN'], ['s', 'SEC']].map(([key, label], i) => (
            <>
              <div key={label} className="count-item">
                <span className="count-num">{pad(time[key])}</span>
                <span className="count-label">{label}</span>
              </div>
              {i < 2 && <span className="count-divider">:</span>}
            </>
          ))}
        </div>
        <Link to="/shop"><button className="btn-primary">Shop the Deal</button></Link>
      </div>

      {/* NEWSLETTER */}
      <div className="newsletter">
        <span className="section-tag">✦ STAY IN THE LOOP</span>
        <h2 className="section-title">Subscribe to Our Newsletter</h2>
        <p>Be the first to know about new collections and exclusive deals.</p>
        <div className="email-form">
          <input className="email-input" type="email" placeholder="Enter your email..." />
          <button className="btn-primary">Subscribe</button>
        </div>
      </div>
    </div>
  )
}