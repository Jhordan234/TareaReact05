import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaShoppingCart, FaTag } from 'react-icons/fa';

function ProductDetail({ products, onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container">
        <div className="product-detail">
          <h2>Producto no encontrado</h2>
          <button className="btn-back" onClick={() => navigate('/')}>
            <FaArrowLeft /> Volver a la tienda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="container">
        <div className="product-detail">
          <div className="product-detail-content">
            <div className="product-detail-image-container">
              <img 
                src={product.image} 
                alt={product.name}
                className="product-detail-image"
              />
            </div>
            <div className="product-detail-info">
              <div className="product-detail-category">
                <FaTag /> {product.category}
              </div>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <p>{product.longDescription}</p>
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
              <button className="btn-back" onClick={() => navigate('/')}>
                <FaArrowLeft /> Volver a la tienda
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;