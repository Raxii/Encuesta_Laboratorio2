const TextAnswer = ({ questionId, value, onAnswer }) => (
  <div className="form-group">
    <label htmlFor={`question-${questionId}-answer`}>Tu respuesta</label>
    <textarea id={`question-${questionId}-answer`} name={`question-${questionId}`} rows={3} value={value}
      onChange={(event) => onAnswer(questionId, event.target.value)} />
  </div>
);

export default TextAnswer;
