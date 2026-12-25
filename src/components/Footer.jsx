import { Link } from 'react-router-dom';
import CrisisNotice from './CrisisNotice.jsx';
import { SITE } from '../config.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <CrisisNotice className="footer-crisis" />
        <div className="footer-row">
          <p>
            <strong>{SITE.nome}</strong>, projeto de psicoterapia social. Protótipo.
          </p>
          <ul>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><Link to="/inscricao">Inscrição</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
