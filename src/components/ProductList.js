import { Link } from 'react-router-dom';
import { FaShoppingCart, FaBox } from 'react-icons/fa';

function ProductList({ products, onAddToCart }) {
  return (
    <div className="main-content">
      <div className="hero-section">
        <h1>Descubre Nuestras Artesanías</h1>
        <p>Piezas únicas creadas por artesanos talentosos de todo el mundo</p>
      </div>
      
      <div className="product-list">
        <div className="section-title">
          <h2>
            <FaBox /> Catálogo de Productos
          </h2>
          <p>Cada pieza cuenta una historia única</p>
        </div>
        
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`}>
                <div className="product-image-container">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                  />
                  {product.badge && (
                    <div className="product-badge">{product.badge}</div>
                  )}
                </div>
              </Link>
              <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-price">S/ {product.price.toFixed(2)}</div>
                <button 
                  className="btn-primary"
                  onClick={() => {
                    onAddToCart(product);
                    alert(`✅ ${product.name} agregado al carrito!`);
                  }}
                >
                  <FaShoppingCart /> Agregar al Carrito
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductList;