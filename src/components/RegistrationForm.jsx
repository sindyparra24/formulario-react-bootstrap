import { useState } from 'react';

const initialValues = { name: '', email: '', password: '' };

function validate(values) {
  const errors = {};

  // Nombre: solo letras (tildes y espacios)
  const onlyLetters = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;

  if (!values.name.trim()) {
    errors.name = 'El nombre es obligatorio.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'El nombre debe tener al menos 2 caracteres.';
  } else if (!onlyLetters.test(values.name.trim())) {
    errors.name = 'El nombre solo debe contener letras y espacios.';
  }

  // Correo
  if (!values.email.trim()) {
    errors.email = 'El correo es obligatorio.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = 'Ingresa un correo válido (ej. usuario@dominio.com).';
  }

  // Contraseña
  if (!values.password) {
    errors.password = 'La contraseña es obligatoria.';
  } else if (values.password.length < 8) {
    errors.password = 'La contraseña debe tener mínimo 8 caracteres.';
  }

  return errors;
}

export default function RegistrationForm() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === 'name') {
      // Limpiar dobles espacios
      const cleaned = value.replace(/\s{2,}/g, ' ');
      setValues((v) => ({ ...v, [name]: cleaned }));
      return;
    }

    setValues((v) => ({ ...v, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true });
    if (!isValid) return;

    alert(`Registro exitoso.\nNombre: ${values.name}\nCorreo: ${values.email}`);
    setValues(initialValues);
    setTouched({});
    setShowPass(false);
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      {/* Nombre (form-floating) */}
      <div className="form-floating mb-3">
        <input
          id="name"
          name="name"
          type="text"
          className={`form-control ${
            touched.name ? (errors.name ? 'is-invalid' : 'is-valid') : ''
          }`}
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          onKeyDown={(e) => {
            const allowed = ['Backspace','Tab','ArrowLeft','ArrowRight','Delete','Home','End',' '];
            if (!allowed.includes(e.key) && /\d/.test(e.key)) {
              e.preventDefault();
            }
          }}
          placeholder="Tu nombre completo"
          required
        />
        <label htmlFor="name">Nombre</label>
        {touched.name && errors.name && (
          <div className="invalid-feedback">{errors.name}</div>
        )}
      </div>

      {/* Correo (form-floating) */}
      <div className="form-floating mb-3">
        <input
          id="email"
          name="email"
          type="email"
          className={`form-control ${
            touched.email ? (errors.email ? 'is-invalid' : 'is-valid') : ''
          }`}
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="usuario@dominio.com"
          required
        />
        <label htmlFor="email">Correo</label>
        {touched.email && errors.email && (
          <div className="invalid-feedback">{errors.email}</div>
        )}
      </div>

      {/* Contraseña con toggle mostrar/ocultar */}
      <div className="mb-4">
        <div className="input-group">
          <div className="form-floating">
            <input
              id="password"
              name="password"
              type={showPass ? 'text' : 'password'}
              className={`form-control ${
                touched.password ? (errors.password ? 'is-invalid' : 'is-valid') : ''
              }`}
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Mínimo 8 caracteres"
              required
              style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
            />
            <label htmlFor="password">Contraseña</label>
            {touched.password && errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
          </div>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => setShowPass((s) => !s)}
            aria-label={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            title={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
          >
            {showPass ? 'Ocultar' : 'Mostrar'}
          </button>
        </div>
        <div className="form-text mt-2">Debe tener al menos 8 caracteres.</div>
      </div>

      <button type="submit" className="btn btn-primary w-100" disabled={!isValid}>
        Registrarme
      </button>
    </form>
  );
}
