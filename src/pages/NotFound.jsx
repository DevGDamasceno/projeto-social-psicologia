import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';

export default function NotFound() {
  usePageTitle('Página não encontrada');

  return (
    <div className="container choice-page">
      <h1>Esta página não existe.</h1>
      <p className="lead">O endereço pode ter mudado ou foi digitado errado.</p>
      <Link to="/" className="btn btn-dark">Voltar ao início</Link>
    </div>
  );
}
