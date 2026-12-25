import MultiStepForm from '../components/MultiStepForm.jsx';
import CrisisNotice from '../components/CrisisNotice.jsx';
import { CLIENT_STEPS } from '../data/clientForm.js';
import usePageTitle from '../hooks/usePageTitle.js';

export default function ClientSignup() {
  usePageTitle('Inscrição para atendimento');

  return (
    <MultiStepForm
      type="atendimento"
      steps={CLIENT_STEPS}
      title="Quero ser atendido(a)"
      intro="Três etapas curtas. Responda no seu tempo."
      aside={<CrisisNotice />}
      nextSteps={[
        'A equipe leria sua inscrição e procuraria alguém compatível em horário e modalidade.',
        'Você receberia um contato para marcar a primeira conversa.',
        'Nessa conversa, vocês se conheceriam e combinariam o valor.',
      ]}
    />
  );
}
