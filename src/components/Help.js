import { FaQuestionCircle, FaShippingFast, FaCreditCard, FaUndo, FaHeadset, FaShieldAlt, FaInfoCircle } from 'react-icons/fa';

function Help() {
  return (
    <div className="main-content">
      <div className="container">
        <div className="help-section">
          <div className="help-header">
            <h2>
              <FaQuestionCircle /> Centro de Ayuda
            </h2>
            <p>Encuentra respuestas a tus preguntas más frecuentes</p>
          </div>

          <div className="help-grid">
            <div className="help-card">
              <div className="help-card-icon">
                <FaShippingFast />
              </div>
              <h3>Envíos</h3>
              <p>Realizamos envíos a todo el país. El tiempo de entrega es de 3-7 días hábiles dependiendo de tu ubicación.</p>
            </div>

            <div className="help-card">
              <div className="help-card-icon">
                <FaCreditCard />
              </div>
              <h3>Pagos Seguros</h3>
              <p>Aceptamos todas las tarjetas de crédito y débito. Tus datos están protegidos con encriptación SSL.</p>
            </div>

            <div className="help-card">
              <div className="help-card-icon">
                <FaUndo />
              </div>
              <h3>Devoluciones</h3>
              <p>Tienes 30 días para devolver tu producto si no estás satisfecho. Proceso simple y rápido.</p>
            </div>

            <div className="help-card">
              <div className="help-card-icon">
                <FaShieldAlt />
              </div>
              <h3>Garantía</h3>
              <p>Todos nuestros productos cuentan con garantía de autenticidad y calidad artesanal.</p>
            </div>

            <div className="help-card">
              <div className="help-card-icon">
                <FaHeadset />
              </div>
              <h3>Soporte 24/7</h3>
              <p>Nuestro equipo está disponible para ayudarte en cualquier momento. Contáctanos por email o teléfono.</p>
            </div>

            <div className="help-card">
              <div className="help-card-icon">
                <FaInfoCircle />
              </div>
              <h3>Sobre Productos</h3>
              <p>Cada artesanía es única y hecha a mano. Pueden existir pequeñas variaciones que las hacen especiales.</p>
            </div>
          </div>

          <div className="faq-section">
            <h3>
              <FaQuestionCircle /> Preguntas Frecuentes
            </h3>

            <div className="faq-item">
              <h4>¿Cómo puedo realizar un pedido?</h4>
              <p>Navega por nuestro catálogo, agrega los productos que te gusten al carrito y procede con el pago. Recibirás un email de confirmación inmediatamente.</p>
            </div>

            <div className="faq-item">
              <h4>¿Los productos son auténticos?</h4>
              <p>Sí, todos nuestros productos son artesanías auténticas elaboradas por artesanos tradicionales. Cada pieza viene con certificado de autenticidad.</p>
            </div>

            <div className="faq-item">
              <h4>¿Cuál es el costo de envío?</h4>
              <p>El costo de envío varía según tu ubicación. En compras superiores a S/ 200, el envío es totalmente GRATIS a todo el Perú.</p>
            </div>

            <div className="faq-item">
              <h4>¿Puedo cancelar mi pedido?</h4>
              <p>Sí, puedes cancelar tu pedido sin costo alguno dentro de las primeras 24 horas. Después de ese tiempo, contacta a nuestro equipo de soporte.</p>
            </div>

            <div className="faq-item">
              <h4>¿Ofrecen envoltorio para regalo?</h4>
              <p>¡Por supuesto! Ofrecemos servicio de envoltorio para regalo sin costo adicional. Solo indícalo en las notas del pedido.</p>
            </div>

            <div className="faq-item">
              <h4>¿Cómo cuido mis artesanías?</h4>
              <p>Cada producto viene con instrucciones específicas de cuidado. En general, recomendamos limpiar con un paño suave y seco, y evitar la exposición directa al sol.</p>
            </div>

            <div className="faq-item">
              <h4>¿Realizan envíos internacionales?</h4>
              <p>Actualmente realizamos envíos solo dentro del Perú. Estamos trabajando para expandir nuestros servicios a nivel internacional próximamente.</p>
            </div>

            <div className="faq-item">
              <h4>¿Puedo visitar un showroom físico?</h4>
              <p>Sí, contamos con un showroom en Lima donde puedes ver nuestros productos. Te recomendamos agendar una cita previa para una mejor atención.</p>
            </div>
          </div>

          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
            color: 'white', 
            padding: '2rem', 
            borderRadius: '12px', 
            textAlign: 'center',
            marginTop: '3rem'
          }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>
              ¿No encontraste lo que buscabas?
            </h3>
            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              Nuestro equipo está listo para ayudarte con cualquier consulta
            </p>
            <a href="/contact" style={{ 
              background: 'white', 
              color: '#667eea', 
              padding: '0.8rem 2rem', 
              borderRadius: '25px', 
              textDecoration: 'none',
              fontWeight: '600',
              display: 'inline-block',
              transition: 'transform 0.3s ease'
            }}>
              Contáctanos Ahora
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Help;