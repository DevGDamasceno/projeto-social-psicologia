import ChoiceGroup from './ChoiceGroup.jsx';
import AvailabilityGrid from './AvailabilityGrid.jsx';

export default function Field({ field, value, values, error, onChange }) {
  const id = `campo-${field.name}`;
  const helpId = field.help ? `${id}-ajuda` : undefined;
  const errorId = error ? `${id}-erro` : undefined;
  const counterId = field.type === 'textarea' && field.maxLength ? `${id}-contador` : undefined;
  const describedBy = [helpId, errorId, counterId].filter(Boolean).join(' ') || undefined;
  const invalid = error ? true : undefined;
  const optional = !field.required && field.type !== 'consent';
  const label = typeof field.label === 'function' ? field.label(values) : field.label;

  const help = field.help && <p id={helpId} className="help">{field.help}</p>;
  const errorMessage = error && <p id={errorId} className="error">{error}</p>;

  if (field.type === 'radio' || field.type === 'checkboxes' || field.type === 'availability') {
    const Group = field.type === 'availability' ? AvailabilityGrid : ChoiceGroup;
    return (
      <fieldset className="field" aria-describedby={describedBy}>
        <legend>
          {label}
          {optional && <span className="optional"> (opcional)</span>}
        </legend>
        {help}
        {errorMessage}
        <Group field={field} value={value} invalid={invalid} describedBy={errorId} onChange={onChange} />
      </fieldset>
    );
  }

  if (field.type === 'consent') {
    return (
      <div className="field">
        <label className="choice-row">
          <input
            type="checkbox"
            name={field.name}
            checked={value}
            required
            aria-invalid={invalid}
            aria-describedby={describedBy}
            onChange={(event) => onChange(event.target.checked)}
          />
          <span>{label}</span>
        </label>
        {errorMessage}
      </div>
    );
  }

  const common = {
    id,
    name: field.name,
    value,
    required: Boolean(field.required),
    autoComplete: field.autoComplete,
    'aria-invalid': invalid,
    'aria-describedby': describedBy,
    onChange: (event) => onChange(field.mask ? field.mask(event.target.value) : event.target.value),
  };

  let control;
  if (field.type === 'select') {
    control = (
      <select {...common}>
        <option value="">Selecione</option>
        {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    );
  } else if (field.type === 'textarea') {
    control = <textarea {...common} rows={5} maxLength={field.maxLength} />;
  } else {
    control = <input {...common} type={field.type || 'text'} inputMode={field.inputMode} />;
  }

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {optional && <span className="optional"> (opcional)</span>}
      </label>
      {help}
      {field.prefix ? (
        <div className="prefixed">
          <span aria-hidden="true">{field.prefix}</span>
          {control}
        </div>
      ) : control}
      {counterId && <p id={counterId} className="counter">{value.length} de {field.maxLength} caracteres</p>}
      {errorMessage}
    </div>
  );
}
