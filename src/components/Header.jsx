import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { SITE } from '../config.js';

const LINKS = [
  { to: '/#projeto', label: 'O projeto' },
  { to: '/#como-funciona', label: 'Como funciona' },
  { to: '/#valores', label: 'Valores' },
  { to: '/#duvidas', label: 'Dúvidas' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const { key } = useLocation();

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container header-row">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <Logo />
          <span>{SITE.nome}</span>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
        <nav id="menu-principal" aria-label="Principal" className={open ? 'site-nav is-open' : 'site-nav'}>
          <ul>
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} onClick={() => setOpen(false)}>{link.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/inscricao" className="btn btn-dark btn-small" onClick={() => setOpen(false)}>
                Inscreva-se
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
