const RegisterForm = () => (
  <form className="register-form">
    <div className="form-group">
      <label htmlFor="register-name">Nombre</label>
      <input type="text" id="register-name" name="name" />
    </div>
    <div className="form-group">
      <label htmlFor="register-email">Correo</label>
      <input type="email" id="register-email" name="email" aria-describedby="email-hint" />
      <p id="email-hint" className="hint">Usa tu correo institucional.</p>
    </div>
    <div className="form-group">
      <label htmlFor="register-career">Carrera</label>
      <input type="text" id="register-career" name="career" />
    </div>
    <button type="button">Comenzar encuesta</button>
  </form>
);

export default RegisterForm;
