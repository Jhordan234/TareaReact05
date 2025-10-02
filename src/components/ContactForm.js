import { useState } from 'react';
import { FaEnvelope, FaUser, FaCommentDots, FaPaperPlane, FaExclamationCircle } from 'react-icons/fa';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es requerido';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      alert(`¡Gracias por contactarnos, ${formData.name}! 📧\nTe responderemos pronto a ${formData.email}`);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="main-content">
      <div className="container">
        <div className="contact-form">
          <div className="form-header">
            <h2>
              <FaEnvelope /> Contáctanos
            </h2>
            <p>Estamos aquí para ayudarte con cualquier consulta</p>
          </div>
          
          {submitted && (
            <div className="success-message">
              ✅ ¡Mensaje enviado exitosamente!
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">
                <FaUser /> Nombre Completo
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Ingresa tu nombre completo"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && (
                <p className="error-message">
                  <FaExclamationCircle /> {errors.name}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">
                <FaEnvelope /> Correo Electrónico
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="error-message">
                  <FaExclamationCircle /> {errors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="message">
                <FaCommentDots /> Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="¿En qué podemos ayudarte?"
                value={formData.message}
                onChange={handleChange}
              />
              {errors.message && (
                <p className="error-message">
                  <FaExclamationCircle /> {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn-primary">
              <FaPaperPlane /> Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;