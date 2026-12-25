import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/** Ao navegar: rola até a âncora (ou ao topo) e leva o foco para o destino. */
export default function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  const lastKey = useRef(key);

  useEffect(() => {
    const navigated = lastKey.current !== key;
    lastKey.current = key;

    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
      return;
    }
    if (!navigated) return;
    window.scrollTo(0, 0);
    document.getElementById('conteudo')?.focus({ preventScroll: true });
  }, [pathname, hash, key]);

  return null;
}
