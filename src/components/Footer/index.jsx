import './index.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Contact Info */}
        <div className="footer-section">
          <h2 className="footer-title">Contact Us</h2>
          <p>Email: support@ultrapro.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: India</p>
        </div>

        {/* Navigation Links */}
        <div className="footer-section">
          <h2 className="footer-title">Quick Links</h2>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#solutions">Solutions</a></li>
            <li><a href="#ecosystem">Ecosystem</a></li>
            <li><a href="#features">Features</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h2 className="footer-title">Follow Us</h2>
          <div className="social-icons">
            <span>🌐</span>
            <span>🐦</span>
            <span>📘</span>
            <span>📸</span>
          </div>
        </div>

        {/* Deployment Links */}
        <div className="footer-section">
          <h2 className="footer-title">Deploy</h2>
          <ul className="footer-links">
            <li><a href="#deploy-mock">deploy(mock)</a></li>
            <li><a href="#deploy-main">deploy(main)</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom" id="Contactus">
        <p>© 2026 Ultrapro. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer