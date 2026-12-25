import { useEffect } from 'react';
import { SITE } from '../config.js';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE.nome}` : `${SITE.nome} · ${SITE.descricaoCurta}`;
  }, [title]);
}
