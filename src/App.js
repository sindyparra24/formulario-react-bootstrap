import RegistrationForm from './components/RegistrationForm';

export default function App() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xxl-8">
          <div className="text-center mb-4">
            <h1 className="display-6 app-title">Formulario de Registro</h1>
          </div>
        </div>

        <div className="col-12 col-md-10 col-lg-8 col-xxl-6">
          <div className="card glass">
            <div className="card-body p-4 p-md-5">
              <RegistrationForm />
              <p className="text-center mt-4 text-secondary footer-note">
                Al registrarte aceptas nuestras condiciones de uso.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* === Footer con copyright === */}
      <footer className="text-center mt-5 footer-note">
        © {new Date().getFullYear()} <strong>SINDY PARRA</strong>. Todos los derechos reservados.
      </footer>
    </div>
  );
}
