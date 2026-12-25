export default function ChoiceGroup({ field, value, invalid, describedBy, onChange }) {
  const multiple = field.type === 'checkboxes';

  function toggle(option, checked) {
    if (!multiple) return onChange(option);
    if (!checked) return onChange(value.filter((item) => item !== option));
    // Uma opção "exclusiva" desmarca as outras, e vice-versa.
    if (option === field.exclusive) return onChange([option]);
    return onChange([...value.filter((item) => item !== field.exclusive), option]);
  }

  return (
    <div className="choices">
      {field.options.map((option) => (
        <label key={option} className="choice-row">
          <input
            type={multiple ? 'checkbox' : 'radio'}
            name={field.name}
            value={option}
            checked={multiple ? value.includes(option) : value === option}
            required={!multiple && Boolean(field.required)}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            onChange={(event) => toggle(option, event.target.checked)}
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}
