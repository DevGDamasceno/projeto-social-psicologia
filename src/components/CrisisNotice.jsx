import { CRISE } from '../config.js';

export default function CrisisNotice({ className = 'crisis' }) {
  const [cvv, samu] = CRISE;
  return (
    <p className={className}>
      Este site não atende emergências. Em crise, ligue{' '}
      <a href={`tel:${cvv.numero}`}>{cvv.numero}</a> ({cvv.nome}) ou{' '}
      <a href={`tel:${samu.numero}`}>{samu.numero}</a> ({samu.nome}).
    </p>
  );
}
