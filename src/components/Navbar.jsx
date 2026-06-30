import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Navbar.css'

export default function Navbar() {
  const { count, setCartOpen } = useCart()
  const location = useLocation()

  const links = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="navbar">
      <Link to="/" className="logo">ÉLITE</Link>

      <ul className="nav-links">
        {links.map(link => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={location.pathname === link.to ? 'active' : ''}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <button className="cart-btn" onClick={() => setCartOpen(true)}>
        Cart {count > 0 && `(${count})`}
      </button>
    </nav>
  )
}