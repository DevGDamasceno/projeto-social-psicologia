const onlyDigits = (value) => value.replace(/\D/g, '');

export function maskPhone(value) {
  // Número colado com +55 perde o código do país.
  const raw = value.trim().startsWith('+55') ? value.trim().slice(3) : value;
  const d = onlyDigits(raw).slice(0, 11);
  if (!d) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  const cut = d.length === 11 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, cut)}-${d.slice(cut)}`;
}

export function maskCrp(value) {
  const d = onlyDigits(value).slice(0, 8);
  return d.length <= 2 ? d : `${d.slice(0, 2)}/${d.slice(2)}`;
}

export const maskInteger = (length) => (value) => onlyDigits(value).slice(0, length);
