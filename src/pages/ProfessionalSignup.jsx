import MultiStepForm from '../components/MultiStepForm.jsx';
import { PROFESSIONAL_STEPS } from '../data/professionalForm.js';
import usePageTitle from '../hooks/usePageTitle.js';

export default function ProfessionalSignup() {
  usePageTitle('Inscrição para psicólogos');

  return (
    <MultiStepForm
      type="psicologos"
      steps={PROFESSIONAL_STEPS}
      title="Sou psicólogo(a)"
      intro="Três etapas para abrir vagas a valor social."
      nextSteps={[
        'A equipe conferiria seu CRP.',
        'Você confirmaria os horários e as vagas sociais.',
        'Os encaminhamentos compatíveis chegariam até você.',
      ]}
    />
  );
}
