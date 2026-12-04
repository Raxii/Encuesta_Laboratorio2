const AdminQuestionForm = () => (
  <form className="admin-form">
    <div className="form-group">
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input type="text" id="admin-text" name="text" />
    </div>
    <div className="form-group">
      <label htmlFor="admin-type">Tipo</label>
      <select id="admin-type" name="type">
        <option value="single">Opción única</option>
        <option value="text">Texto</option>
      </select>
    </div>
    <div className="form-group">
      <label htmlFor="admin-options">Opciones (una por línea)</label>
      <textarea id="admin-options" name="options" rows={3} />
    </div>
    <div className="choice-option">
      <input type="checkbox" id="admin-required" name="required" />
      <label htmlFor="admin-required">Obligatoria</label>
    </div>
    <button type="button">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
