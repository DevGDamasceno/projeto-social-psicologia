// Cada validador recebe o valor preenchido e devolve a mensagem de erro ou ''.

export function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  const exists = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return exists ? date : null;
}

export function ageFrom(value) {
  const birth = parseDate(value);
  const today = new Date();
  if (!birth || birth.getFullYear() < 1900 || birth > today) return null;
  const hadBirthday =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  return today.getFullYear() - birth.getFullYear() - (hadBirthday ? 0 : 1);
}

export function fullName(value) {
  return value.trim().split(/\s+/).length >= 2 ? '' : 'Escreva o nome e o sobrenome.';
}

export function email(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
    ? ''
    : 'Confira o e-mail. Ele precisa ter o formato nome@provedor.com.';
}

export function phone(value) {
  const digits = value.replace(/\D/g, '');
  return /^[1-9][1-9]\d{8,9}$/.test(digits)
    ? ''
    : 'Informe o DDD e o número, com 10 ou 11 dígitos. Ex.: (11) 91234-5678.';
}

export function birthDate(value) {
  const date = parseDate(value);
  if (!date) return 'Informe uma data que exista, com dia, mês e ano.';
  if (date > new Date()) return 'A data de nascimento não pode estar no futuro.';
  if (date.getFullYear() < 1900) return 'Confira o ano de nascimento.';
  return '';
}

export function crp(value) {
  const match = /^(\d{2})\/(\d{4,6})$/.exec(value);
  if (!match) return 'Escreva a região e o número do registro. Ex.: 06/123456.';
  const region = Number(match[1]);
  return region >= 1 && region <= 24 ? '' : 'A região do CRP vai de 01 a 24. Confira os dois primeiros dígitos.';
}

export function graduationYear(value) {
  const year = Number(value);
  const current = new Date().getFullYear();
  return year >= 1960 && year <= current ? '' : `Informe um ano entre 1960 e ${current}.`;
}

export const integerBetween = (min, max, message) => (value) => {
  const number = Number(value);
  return Number.isInteger(number) && number >= min && number <= max ? '' : message;
};

export const isEmpty = (value) =>
  Array.isArray(value) ? value.length === 0 : typeof value === 'boolean' ? !value : !String(value ?? '').trim();

export const isVisible = (field, values) => !field.showIf || field.showIf(values);

export function validateFields(fields, values) {
  const errors = {};
  for (const field of fields) {
    if (field.type === 'note' || !isVisible(field, values)) continue;
    const value = values[field.name];
    if (isEmpty(value)) {
      // Campo de data incompleto ou impossível chega vazio do navegador.
      if (field.required) errors[field.name] = field.required;
      continue;
    }
    const message = field.validate?.(value, values);
    if (message) errors[field.name] = message;
  }
  return errors;
}
