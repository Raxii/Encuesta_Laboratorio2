const ChoiceOption = ({ questionId, option, checked, onAnswer }) => (
  <div className="choice-option">
    <input
      type="radio"
      id={`question-${questionId}-${option.value}`}
      name={`question-${questionId}`}
      value={option.value}
      checked={checked}
      onChange={(event) => onAnswer(questionId, event.target.value)}
    />
    <label htmlFor={`question-${questionId}-${option.value}`}>
      {option.label}
    </label>
  </div>
);

export default ChoiceOption;
