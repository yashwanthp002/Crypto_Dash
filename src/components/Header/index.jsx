import {useState} from 'react'
import './index.css'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <h1 className="logo">Ultrapro</h1>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#solutions">Solutions</a></li>
          <li><a href="#ecosystem">Ecosystem</a></li>
          <li><a href="#features">Features</a></li>
        </ul>

        {/* CTA Button */}
       <a href="#Contactus"><button className="contact-btn">Contact Us</button></a>

        {/* Hamburger */}
        <div className="hamburger" onClick={toggleMenu}>
          ☰
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="mobile-menu">
          <li><a href="#home" onClick={toggleMenu}>Home</a></li>
          <li><a href="#solutions" onClick={toggleMenu}>Solutions</a></li>
          <li><a href="#ecosystem" onClick={toggleMenu}>Ecosystem</a></li>
          <li><a href="#features" onClick={toggleMenu}>Features</a></li>
          <li>
            <button className="mobile-btn">Contact Us</button>
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Header