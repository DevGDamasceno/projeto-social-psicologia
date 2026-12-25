import { DIAS, PERIODOS } from '../data/options.js';
import { isEmpty, isVisible } from '../utils/validation.js';

function format(field, value) {
  if (field.type === 'consent') return 'Sim';
  if (field.type === 'date') return value.split('-').reverse().join('/');
  if (field.type === 'availability') {
    return DIAS.map((dia) => {
      const periodos = PERIODOS.filter((p) => value.includes(`${dia.value}-${p.value}`));
      return periodos.length ? `${dia.label}: ${periodos.map((p) => p.label.toLowerCase()).join(', ')}` : null;
    })
      .filter(Boolean)
      .join('; ');
  }
  if (Array.isArray(value)) return value.join(', ');
  return field.prefix ? `${field.prefix} ${value}` : value;
}

export default function Summary({ steps, values }) {
  return steps.map((step) => (
    <section key={step.title} className="summary-block">
      <h3>{step.title}</h3>
      <dl>
        {step.fields
          .filter((field) => field.type !== 'note' && isVisible(field, values) && !isEmpty(values[field.name]))
          .map((field) => (
            <div key={field.name}>
              <dt>{field.summaryLabel || field.label}</dt>
              <dd>{format(field, values[field.name])}</dd>
            </div>
          ))}
      </dl>
    </section>
  ));
}
