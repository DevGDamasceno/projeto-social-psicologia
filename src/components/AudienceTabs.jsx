import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PASSOS } from '../data/home.js';

export default function AudienceTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  function onKeyDown(event) {
    const last = PASSOS.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next].focus();
  }

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Como funciona para cada público">
        {PASSOS.map((grupo, index) => (
          <button
            key={grupo.id}
            ref={(element) => { tabRefs.current[index] = element; }}
            type="button"
            role="tab"
            id={`aba-${grupo.id}`}
            aria-controls={`painel-${grupo.id}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            className={`tab tab-${grupo.id}`}
            onClick={() => setActive(index)}
            onKeyDown={onKeyDown}
          >
            {grupo.aba}
          </button>
        ))}
      </div>
      {PASSOS.map((grupo, index) => (
        <div
          key={grupo.id}
          role="tabpanel"
          id={`painel-${grupo.id}`}
          aria-labelledby={`aba-${grupo.id}`}
          hidden={index !== active}
          className={`panel panel-${grupo.id}`}
        >
          <ol className="steps">
            {grupo.passos.map((passo, n) => (
              <li key={passo.titulo}>
                <span className="step-number" aria-hidden="true">{n + 1}</span>
                <h3>{passo.titulo}</h3>
                <p>{passo.texto}</p>
              </li>
            ))}
          </ol>
          <Link to={grupo.cta.to} className={grupo.id === 'atendimento' ? 'btn btn-client' : 'btn btn-pro'}>
            {grupo.cta.label}
          </Link>
        </div>
      ))}
    </>
  );
}
