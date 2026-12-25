import { MODALIDADES, UFS } from './options.js';
import * as check from '../utils/validation.js';
import { maskInteger, maskPhone } from '../utils/masks.js';

const isMinor = (values) => {
  const age = check.ageFrom(values.nascimento);
  return age !== null && age < 18;
};

export const CLIENT_STEPS = [
  {
    title: 'Seus dados',
    fields: [
      { name: 'nome', label: 'Nome completo', autoComplete: 'name', required: 'Escreva seu nome completo.', validate: check.fullName },
      { name: 'nomeSocial', label: 'Nome social ou como prefere ser chamado(a)', autoComplete: 'nickname' },
      { name: 'nascimento', type: 'date', label: 'Data de nascimento', autoComplete: 'bday', required: 'Informe sua data de nascimento, com dia, mês e ano.', validate: check.birthDate },
      { name: 'avisoMenor', type: 'note', showIf: isMinor, text: 'Como você tem menos de 18 anos, precisamos dos dados de um responsável.' },
      { name: 'responsavelNome', label: 'Nome do responsável', showIf: isMinor, required: 'Escreva o nome do responsável.', validate: check.fullName },
      { name: 'responsavelParentesco', label: 'Parentesco', help: 'Ex.: mãe, pai, avó, tutor.', showIf: isMinor, required: 'Diga qual é o parentesco do responsável com você.' },
      { name: 'responsavelTelefone', type: 'tel', label: 'Telefone do responsável', inputMode: 'tel', mask: maskPhone, showIf: isMinor, required: 'Informe o telefone do responsável.', validate: check.phone },
      { name: 'whatsapp', type: 'tel', label: 'WhatsApp', autoComplete: 'tel-national', inputMode: 'tel', mask: maskPhone, help: 'Com DDD.', required: 'Informe um número de WhatsApp com DDD.', validate: check.phone },
      { name: 'email', type: 'email', label: 'E-mail', autoComplete: 'email', inputMode: 'email', required: 'Informe seu e-mail.', validate: check.email },
      { name: 'cidade', label: 'Cidade', autoComplete: 'address-level2', required: 'Escreva a cidade onde você mora.' },
      { name: 'uf', type: 'select', label: 'UF', autoComplete: 'address-level1', options: UFS, required: 'Escolha o estado.' },
    ],
  },
  {
    title: 'Atendimento',
    fields: [
      { name: 'modalidade', type: 'radio', label: 'Modalidade', options: MODALIDADES, required: 'Escolha online, presencial ou tanto faz.' },
      { name: 'disponibilidade', type: 'availability', label: 'Dias e períodos em que você pode', required: 'Marque pelo menos um dia e período.' },
      { name: 'jaFezTerapia', type: 'radio', label: 'Você já fez terapia antes?', options: ['Sim', 'Não', 'Prefiro não dizer'] },
      {
        name: 'preferencia',
        type: 'checkboxes',
        label: 'Preferência sobre quem vai atender',
        help: 'Pode marcar mais de uma. Nem sempre é possível atender a todas.',
        options: ['Sem preferência', 'Mulher', 'Homem', 'Profissional LGBTQIA+', 'Profissional negro(a)'],
        exclusive: 'Sem preferência',
      },
      { name: 'motivo', type: 'textarea', label: 'O que te traz aqui?', help: 'Escreva só o que se sentir à vontade.', maxLength: 1000 },
    ],
  },
  {
    title: 'Renda e consentimento',
    fields: [
      { name: 'pessoas', label: 'Quantas pessoas moram na casa, contando você?', inputMode: 'numeric', mask: maskInteger(2), required: 'Informe quantas pessoas moram na casa.', validate: check.integerBetween(1, 30, 'Informe um número de 1 a 30.') },
      {
        name: 'renda',
        type: 'select',
        label: 'Renda familiar mensal',
        help: 'Some a renda de todas as pessoas da casa.',
        options: ['Sem renda no momento', 'Até 1 salário mínimo', 'De 1 a 2 salários mínimos', 'De 2 a 3 salários mínimos', 'De 3 a 5 salários mínimos', 'Mais de 5 salários mínimos'],
        required: 'Escolha a faixa de renda da casa.',
      },
      { name: 'valorPossivel', label: 'Quanto você consegue pagar por sessão?', prefix: 'R$', inputMode: 'numeric', mask: maskInteger(4), help: 'Em reais, sem centavos.' },
      {
        name: 'consentimento',
        type: 'consent',
        summaryLabel: 'Consentimento para tratamento de dados',
        // O texto muda para menores: se a condição mudar, a marcação é desfeita.
        resetWhenChanges: isMinor,
        label: (values) =>
          isMinor(values)
            ? 'Como responsável, autorizo o tratamento dos dados informados, inclusive os de saúde, apenas para o encaminhamento ao atendimento, conforme a LGPD.'
            : 'Autorizo o tratamento dos meus dados, inclusive os de saúde, apenas para o encaminhamento ao atendimento, conforme a LGPD.',
        required: 'Para continuar, marque a autorização de uso dos dados.',
      },
      { name: 'ciencia', type: 'consent', summaryLabel: 'Ciência sobre emergências', label: 'Estou ciente de que este não é um serviço de emergência.', required: 'Marque que você está ciente de que não é um serviço de emergência.' },
    ],
  },
];
