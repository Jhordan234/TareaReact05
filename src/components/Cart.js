import { FaShoppingCart, FaTrash, FaCreditCard } from 'react-icons/fa';

function Cart({ cart, onRemoveFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="main-content">
        <div className="container">
          <div className="cart">
            <div className="cart-header">
              <FaShoppingCart />
              <h2>Carrito de Compras</h2>
            </div>
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <p>Tu carrito está vacío</p>
              <p>¡Agrega algunos productos hermosos!</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="container">
        <div className="cart">
          <div className="cart-header">
            <FaShoppingCart />
            <h2>Carrito de Compras ({cart.length} {cart.length === 1 ? 'artículo' : 'artículos'})</h2>
          </div>
          <ul className="cart-items">
            {cart.map((item, index) => (
              <li key={index} className="cart-item">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <p style={{ color: '#667eea', fontWeight: '600' }}>
                    {item.category}
                  </p>
                </div>
                <div className="cart-item-actions">
                  <div className="cart-item-price">
                    S/ {item.price.toFixed(2)}
                  </div>
                  <button 
                    className="btn-remove"
                    onClick={() => onRemoveFromCart(index)}
                  >
                    <FaTrash /> Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            Total: S/ {total.toFixed(2)}
          </div>
          <button 
            className="btn-primary"
            onClick={() => alert('¡Gracias por tu compra! 🎉\nFuncionalidad de pago próximamente.')}
          >
            <FaCreditCard /> Proceder al Pago
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;