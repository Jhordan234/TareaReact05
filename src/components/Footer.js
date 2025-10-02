import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope, FaHeart } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>
            🎨 Artesanías del Mundo
          </h3>
          <p>
            Conectando artesanos talentosos con personas que aprecian el arte y la tradición. 
            Cada compra apoya directamente a las comunidades artesanales.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaTwitter />
            </a>
            <a href="https://wa.me/51999999999" target="_blank" rel="noopener noreferrer" className="social-link">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Enlaces Rápidos</h3>
          <Link to="/">Inicio</Link>
          <Link to="/cart">Carrito</Link>
          <Link to="/register">Registro</Link>
          <Link to="/help">Centro de Ayuda</Link>
          <Link to="/contact">Contáctanos</Link>
        </div>

        <div className="footer-section">
          <h3>Información</h3>
          <a href="#sobre">Sobre Nosotros</a>
          <a href="#artesanos">Nuestros Artesanos</a>
          <a href="#envios">Política de Envíos</a>
          <a href="#devoluciones">Devoluciones</a>
          <a href="#terminos">Términos y Condiciones</a>
        </div>

        <div className="footer-section">
          <h3>Contacto</h3>
          <p>
            <FaMapMarkerAlt style={{ marginRight: '0.5rem' }} />
            Av. Los Artesanos 123, Lima, Perú
          </p>
          <p>
            <FaPhone style={{ marginRight: '0.5rem' }} />
            +51 999 999 999
          </p>
          <p>
            <FaEnvelope style={{ marginRight: '0.5rem' }} />
            info@artesaniasdelmundo.com
          </p>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
            Lunes a Viernes: 9:00 AM - 6:00 PM<br />
            Sábados: 10:00 AM - 2:00 PM
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2025 Artesanías del Mundo. Todos los derechos reservados. 
          Hecho con <FaHeart style={{ color: '#ff6b6b', margin: '0 0.3rem' }} /> por artesanos y para artesanos.
        </p>
      </div>
    </footer>
  );
}

export default Footer;