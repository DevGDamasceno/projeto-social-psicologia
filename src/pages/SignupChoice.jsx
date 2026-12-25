import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';

export default function SignupChoice() {
  usePageTitle('Inscrição');

  return (
    <div className="container choice-page">
      <h1>Por onde você chega?</h1>
      <p className="lead">São dois formulários diferentes. Escolha o seu.</p>
      <div className="choice-grid">
        <Link to="/inscricao/atendimento" className="choice choice-client">
          <span className="choice-title">Quero ser atendido(a)</span>
          <span>Para quem procura terapia a um valor social. Três etapas curtas.</span>
          <span className="choice-go" aria-hidden="true">Começar →</span>
        </Link>
        <Link to="/inscricao/psicologos" className="choice choice-pro">
          <span className="choice-title">Sou psicólogo(a)</span>
          <span>Para quem tem CRP ativo e quer abrir vagas sociais. Três etapas curtas.</span>
          <span className="choice-go" aria-hidden="true">Começar →</span>
        </Link>
      </div>
    </div>
  );
}
