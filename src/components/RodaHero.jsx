import { Link } from 'react-router-dom';

const CENTER = 300;
const RADIUS = 205;
const VACANT = 4; // cadeira de baixo (180°)

// 9 cadeiras a cada 40°. `person` define a cor de quem está sentado.
const CHAIRS = [
  { person: '#0F4C5C' },
  { person: '#0A2F39' },
  { person: '#0F4C5C' },
  { person: '#0A2F39' },
  { person: null }, // a cadeira vaga (VACANT)
  { person: '#F2745F' },
  { person: '#0A2F39' },
  { person: '#0F4C5C' },
  { person: '#0A2F39' },
].map((chair, index) => ({ ...chair, index, angle: 20 + index * 40 }));

const BACKREST = 'M -46 -22 Q 0 -70 46 -22';

function Chair({ vacant, person }) {
  return (
    <>
      {vacant && <path d={BACKREST} className="chair-back-outline" />}
      <path d={BACKREST} className={vacant ? 'chair-back chair-back-vacant' : 'chair-back'} />
      <rect
        x="-38"
        y="-32"
        width="76"
        height="68"
        rx="24"
        className={vacant ? 'chair-seat chair-seat-vacant' : 'chair-seat'}
      />
      {person && (
        <g fill={person}>
          <rect x="-35" y="-23" width="70" height="28" rx="14" />
          <circle cx="0" cy="5" r="18" stroke="#fff" strokeWidth="3" />
        </g>
      )}
    </>
  );
}

function Placed({ angle, order, children }) {
  return (
    <g transform={`translate(${CENTER} ${CENTER}) rotate(${angle}) translate(0 ${-RADIUS})`}>
      <g className="chair-enter" style={{ '--i': order }}>{children}</g>
    </g>
  );
}

export default function RodaHero() {
  const others = CHAIRS.filter((chair) => chair.index !== VACANT);
  const vacant = CHAIRS[VACANT];

  return (
    <svg className="roda" viewBox="32 40 536 536" role="group" aria-label="Uma roda de cadeiras com um lugar vago">
      <g aria-hidden="true">
        {others.map((chair, order) => (
          <Placed key={chair.index} angle={chair.angle} order={order}>
            <Chair person={chair.person} />
          </Placed>
        ))}
      </g>
      <Link to="/inscricao/atendimento" className="seat-link" aria-label="Este lugar é seu: inscrever-se para atendimento">
        <rect x="222" y="345" width="156" height="220" fill="transparent" />
        <g className="seat-label" aria-hidden="true">
          <text x={CENTER} y="378">Este lugar</text>
          <text x={CENTER} y="412">é seu</text>
          <path d="M 300 428 V 452 M 291 443 L 300 453 L 309 443" />
        </g>
        <Placed angle={vacant.angle} order={others.length}>
          <circle cx="0" cy="-6" r="60" className="seat-focus" />
          <Chair vacant />
        </Placed>
      </Link>
    </svg>
  );
}
