import React, { useState } from 'react';
import './App.css';

function Login({ onLogin }) {
  // Estado local para el formulario
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'estudiante'
  });

  // Estado para errores
  const [errors, setErrors] = useState({});

  // Estado para loading
  const [isLoading, setIsLoading] = useState(false);

  // Manejar cambios en los inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validar formulario
  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'El usuario es requerido';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simular una llamada a API
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Llamar a la función onLogin del padre
      onLogin(formData);
    } catch (error) {
      setErrors({ general: 'Error al iniciar sesión. Inténtalo de nuevo.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Panel Visual */}
      <div className="login-visual-panel">
        <div className="brand-header">
          <h2>IED Venecia</h2>
          <p>Innovación Educativa ONEXXT</p>
        </div>

        <div className="hero-content">
          <span className="rocket-icon">🚀</span>
          <h3>El futuro comienza aquí</h3>
          <p>Plataforma Digital Académica</p>
        </div>

        <div className="glow-effect"></div>
      </div>

      {/* Panel del Formulario */}
      <div className="login-form-panel">
        <div className="form-header">
          <div className="shield-icon">🛡️</div>
          <h1>¡Bienvenido!</h1>
          <p>Ingresa tus credenciales para acceder</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Selector de rol */}
          <div className="input-group">
            <label htmlFor="role">Tipo de usuario</label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              className="role-select"
            >
              <option value="estudiante">Estudiante</option>
              <option value="profesor">Profesor</option>
            </select>
          </div>

          {/* Campo de usuario */}
          <div className="input-group">
            <label htmlFor="username">Usuario</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="Ingresa tu usuario"
              className={errors.username ? 'error' : ''}
              required
            />
            {errors.username && <span className="error-message">{errors.username}</span>}
          </div>

          {/* Campo de contraseña */}
          <div className="input-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Ingresa tu contraseña"
              className={errors.password ? 'error' : ''}
              required
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          {/* Error general */}
          {errors.general && <div className="error-message general">{errors.general}</div>}

          {/* Botón de envío */}
          <button
            type="submit"
            className="btn-login"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Iniciando sesión...
              </>
            ) : (
              'ENTRAR AL SISTEMA'
            )}
          </button>
        </form>

        <div className="form-footer">
          <p>¿Olvidaste tu acceso? <span>Contacta a coordinación</span></p>
          <div className="login-info">
            <p><strong>Acceso Profesores:</strong></p>
            <p>prof.garcia / prof123 (Matemáticas)</p>
            <p>prof.lopez / prof123 (Física)</p>
            <p>prof.martinez / prof123 (Sistemas)</p>
            <p>prof.rodriguez / prof123 (Inglés)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;