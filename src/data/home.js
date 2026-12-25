export const PARA_QUEM = [
  'Quem quer fazer terapia e não consegue pagar o preço de mercado.',
  'Quem está sem renda ou com o orçamento apertado.',
  'Estudantes, quem trabalha por conta própria, famílias com muitas pessoas para sustentar.',
  'Menores de idade, com a participação de um responsável.',
];

export const PASSOS = [
  {
    id: 'atendimento',
    aba: 'Para quem busca atendimento',
    cta: { to: '/inscricao/atendimento', label: 'Quero ser atendido(a)' },
    passos: [
      { titulo: 'Você preenche a inscrição', texto: 'São três etapas curtas: seus dados, sua disponibilidade e sua renda.' },
      { titulo: 'A equipe lê e procura alguém compatível', texto: 'Levamos em conta horário e modalidade, online ou presencial.' },
      { titulo: 'Primeira conversa', texto: 'Vocês se conhecem e combinam o valor de cada sessão.' },
      { titulo: 'Sessões semanais', texto: 'O atendimento segue com o mesmo profissional, no horário combinado.' },
    ],
  },
  {
    id: 'psicologos',
    aba: 'Para psicólogos',
    cta: { to: '/inscricao/psicologos', label: 'Sou psicólogo(a)' },
    passos: [
      { titulo: 'Você preenche a inscrição', texto: 'Conte como atua, quem atende e quando pode.' },
      { titulo: 'Conferimos o seu CRP', texto: 'O registro precisa estar ativo e regular.' },
      { titulo: 'Você define horários e vagas sociais', texto: 'Quantas vagas abrir é uma decisão sua.' },
      { titulo: 'Você recebe encaminhamentos', texto: 'Só de pessoas compatíveis com seus horários e sua modalidade.' },
    ],
  },
];

export const DUVIDAS = [
  {
    pergunta: 'Quem pode se inscrever?',
    resposta: 'Qualquer pessoa que queira fazer terapia e não consiga pagar o preço de mercado. A renda informada serve para orientar o valor da sessão.',
  },
  {
    pergunta: 'Quanto tempo demora para eu ser chamado(a)?',
    resposta: 'Não dá para prometer um prazo. Depende das vagas abertas e de encontrar alguém compatível com seu horário e modalidade. Quanto mais horários você marcar, mais opções existem.',
  },
  {
    pergunta: 'O atendimento é online ou presencial?',
    resposta: 'Os dois são possíveis. O presencial depende de haver profissional na sua cidade.',
  },
  {
    pergunta: 'Menores de idade podem participar?',
    resposta: 'Sim, com um responsável. A inscrição pede nome, parentesco e telefone de quem vai acompanhar.',
  },
  {
    pergunta: 'O que eu contar fica em sigilo?',
    resposta: 'As sessões seguem o sigilo profissional previsto no Código de Ética do Psicólogo. Os dados da inscrição são usados apenas para o encaminhamento.',
  },
  {
    pergunta: 'Sou psicólogo(a). Preciso ter CRP ativo?',
    resposta: 'Sim. O CRP precisa estar ativo e regular, e é conferido antes de qualquer encaminhamento.',
  },
];
