import { MODALIDADES, UFS } from './options.js';
import * as check from '../utils/validation.js';
import { maskCrp, maskInteger, maskPhone } from '../utils/masks.js';

export const PROFESSIONAL_STEPS = [
  {
    title: 'Seus dados',
    fields: [
      { name: 'nome', label: 'Nome completo', autoComplete: 'name', required: 'Escreva seu nome completo.', validate: check.fullName },
      { name: 'nomeSocial', label: 'Nome social', autoComplete: 'nickname' },
      { name: 'email', type: 'email', label: 'E-mail', autoComplete: 'email', inputMode: 'email', required: 'Informe seu e-mail.', validate: check.email },
      { name: 'whatsapp', type: 'tel', label: 'WhatsApp', autoComplete: 'tel-national', inputMode: 'tel', mask: maskPhone, help: 'Com DDD.', required: 'Informe um número de WhatsApp com DDD.', validate: check.phone },
      { name: 'cidade', label: 'Cidade', autoComplete: 'address-level2', required: 'Escreva a cidade onde você atua.' },
      { name: 'uf', type: 'select', label: 'UF', autoComplete: 'address-level1', options: UFS, required: 'Escolha o estado.' },
    ],
  },
  {
    title: 'Atuação',
    fields: [
      { name: 'crp', label: 'CRP', inputMode: 'numeric', mask: maskCrp, help: 'Região e número. Ex.: 06/123456.', required: 'Informe seu CRP.', validate: check.crp },
      { name: 'anoFormacao', label: 'Ano de formação', inputMode: 'numeric', mask: maskInteger(4), required: 'Informe o ano em que você se formou.', validate: check.graduationYear },
      {
        name: 'abordagem',
        type: 'select',
        label: 'Abordagem',
        options: ['Psicanálise', 'TCC', 'Humanista/ACP', 'Gestalt-terapia', 'Analítica junguiana', 'Análise do comportamento', 'Sistêmica', 'Outra'],
        required: 'Escolha sua abordagem principal.',
      },
      { name: 'outraAbordagem', label: 'Qual abordagem?', showIf: (values) => values.abordagem === 'Outra', required: 'Escreva qual é a sua abordagem.' },
      { name: 'publicos', type: 'checkboxes', label: 'Públicos que você atende', options: ['Crianças', 'Adolescentes', 'Adultos', 'Idosos', 'Casais e famílias', 'Grupos'], required: 'Marque pelo menos um público.' },
      {
        name: 'temas',
        type: 'checkboxes',
        label: 'Temas com que você tem experiência',
        options: ['Ansiedade', 'Depressão', 'Luto', 'Relacionamentos', 'Trabalho e estudo', 'Violência e trauma', 'Gênero e sexualidade', 'Questões raciais', 'Uso de álcool e outras drogas', 'Neurodivergências'],
      },
      { name: 'apresentacao', type: 'textarea', label: 'Breve apresentação', help: 'Como você trabalha, em poucas linhas.', maxLength: 500 },
    ],
  },
  {
    title: 'Disponibilidade',
    fields: [
      { name: 'modalidade', type: 'radio', label: 'Modalidade', options: MODALIDADES, required: 'Escolha online, presencial ou tanto faz.' },
      { name: 'disponibilidade', type: 'availability', label: 'Dias e períodos em que você atende', required: 'Marque pelo menos um dia e período.' },
      { name: 'vagas', label: 'Quantas vagas sociais você quer abrir?', inputMode: 'numeric', mask: maskInteger(2), help: 'De 1 a 20.', required: 'Informe quantas vagas sociais você quer abrir.', validate: check.integerBetween(1, 20, 'Informe um número de vagas de 1 a 20.') },
      { name: 'valorMinimo', label: 'Valor mínimo por sessão', prefix: 'R$', inputMode: 'numeric', mask: maskInteger(4), help: 'Em reais, sem centavos.' },
      { name: 'declaracaoCrp', type: 'consent', summaryLabel: 'Declaração sobre o CRP', label: 'Declaro que meu CRP está ativo e regular.', required: 'Para continuar, declare que seu CRP está ativo e regular.' },
      { name: 'consentimento', type: 'consent', summaryLabel: 'Consentimento para tratamento de dados', label: 'Autorizo o tratamento dos meus dados para análise da inscrição e encaminhamentos, conforme a LGPD.', required: 'Para continuar, marque a autorização de uso dos dados.' },
    ],
  },
];
