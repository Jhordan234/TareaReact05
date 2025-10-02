import { useState } from 'react';
import { FaUserPlus, FaUser, FaEnvelope, FaLock, FaExclamationCircle, FaCheckCircle } from 'react-icons/fa';

function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [registered, setRegistered] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'El nombre completo es requerido';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirma tu contraseña';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setRegistered(true);
      alert(`¡Bienvenido, ${formData.fullName}! 🎉\nTu cuenta ha sido creada exitosamente.`);
      setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
      setTimeout(() => setRegistered(false), 3000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="main-content">
      <div className="container">
        <div className="register-form">
          <div className="form-header">
            <h2>
              <FaUserPlus /> Crear Cuenta
            </h2>
            <p>Regístrate para acceder a ofertas exclusivas</p>
          </div>
          
          {registered && (
            <div className="success-message">
              <FaCheckCircle /> ¡Registro exitoso! Bienvenido a nuestra comunidad.
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">
                <FaUser /> Nombre Completo
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Tu nombre completo"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && (
                <p className="error-message">
                  <FaExclamationCircle /> {errors.fullName}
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
              <label htmlFor="password">
                <FaLock /> Contraseña
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Mínimo 6 caracteres"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && (
                <p className="error-message">
                  <FaExclamationCircle /> {errors.password}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">
                <FaLock /> Confirmar Contraseña
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Repite tu contraseña"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && (
                <p className="error-message">
                  <FaExclamationCircle /> {errors.confirmPassword}
                </p>
              )}
            </div>

            <button type="submit" className="btn-primary">
              <FaUserPlus /> Registrarse
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;