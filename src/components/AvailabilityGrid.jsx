import { DIAS, PERIODOS } from '../data/options.js';

export default function AvailabilityGrid({ field, value, invalid, describedBy, onChange }) {
  const toggle = (slot, checked) =>
    onChange(checked ? [...value, slot] : value.filter((item) => item !== slot));

  return (
    <table className="availability">
      <thead>
        <tr>
          <td />
          {PERIODOS.map((periodo) => <th key={periodo.value} scope="col">{periodo.label}</th>)}
        </tr>
      </thead>
      <tbody>
        {DIAS.map((dia) => (
          <tr key={dia.value}>
            <th scope="row">
              <abbr title={dia.label}>{dia.short}</abbr>
            </th>
            {PERIODOS.map((periodo) => {
              const slot = `${dia.value}-${periodo.value}`;
              return (
                <td key={slot}>
                  <label>
                    <input
                      type="checkbox"
                      name={field.name}
                      value={slot}
                      checked={value.includes(slot)}
                      aria-invalid={invalid}
                      aria-describedby={describedBy}
                      aria-label={`${dia.label}, ${periodo.label.toLowerCase()}`}
                      onChange={(event) => toggle(slot, event.target.checked)}
                    />
                  </label>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
