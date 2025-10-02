import { Link } from 'react-router-dom';
import { FaStore, FaShoppingCart, FaEnvelope, FaUserPlus, FaQuestionCircle } from 'react-icons/fa';

function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div className="logo-section">
            <div className="logo-icon">🎨</div>
            <div className="logo-text">
              <h1>Artesanías del Mundo</h1>
              <p>Tradición y Arte en cada Pieza</p>
            </div>
          </div>
        </Link>
        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/">
                <FaStore className="nav-icon" />
                Tienda
              </Link>
            </li>
            <li>
              <Link to="/cart">
                <FaShoppingCart className="nav-icon" />
                Carrito
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </Link>
            </li>
            <li>
              <Link to="/register">
                <FaUserPlus className="nav-icon" />
                Registro
              </Link>
            </li>
            <li>
              <Link to="/help">
                <FaQuestionCircle className="nav-icon" />
                Ayuda
              </Link>
            </li>
            <li>
              <Link to="/contact">
                <FaEnvelope className="nav-icon" />
                Contacto
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;