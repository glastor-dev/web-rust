import Link from 'next/link';
import { ArrowUpRight } from '@/components/ui/Icon';

const NAVIGATION_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Configurador B2B', href: '/arquitectura' },
  { label: 'Argentina (AR)', href: '/argentina' },
  { label: 'English (EN)', href: '/en' },
];

const RESOURCE_LINKS = [
  { label: 'Glastor Open Source (/open-source)', href: '/open-source' },
  {
    label: 'Organización @glastor-core (OSS)',
    href: 'https://github.com/glastor-core',
    external: true,
  },
  { label: 'Todos los RFDs (/recursos)', href: '/recursos' },
  { label: 'English RFDs (/en/resources)', href: '/en/resources' },
  { label: 'Ecosistema Rust', href: '/recursos?tech=rust' },
  { label: 'Docker & Microservicios', href: '/recursos?tech=docker' },
  { label: 'Portal Legal', href: '/legales' },
];

export function FooterNav() {
  return (
    <nav aria-label="Navegación del pie de página" className="contents">
      <div>
        <p className="text-xs font-bold text-white tracking-widest uppercase mb-5">
          Ingeniería & Soluciones
        </p>
        <ul className="space-y-3">
          {NAVIGATION_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-zinc-400 hover:text-brand transition-colors text-sm"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-xs font-bold text-white tracking-widest uppercase mb-5">
          Stack & Recursos
        </p>
        <ul className="space-y-3">
          {RESOURCE_LINKS.map((link) => (
            <li key={link.href}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-brand transition-colors text-sm flex items-center justify-between group"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>
              ) : (
                <Link
                  href={link.href}
                  className="text-zinc-400 hover:text-brand transition-colors text-sm"
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
