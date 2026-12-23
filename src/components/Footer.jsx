import React from 'react';
import Link from 'next/link';
import { desarrollos } from '../data/desarrollos';
import { FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa';

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/fantindesarrollos/',
    Icon: FaInstagram,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/FantinDesarrollos',
    Icon: FaFacebookF,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@fantindesarrollos',
    Icon: FaYoutube,
  },
];

const navLinks = [
  { label: 'Desarrollos', href: '/#proyectos' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Contacto', href: '/#contacto' },
];

// Los barrios se agrupan por localidad para no repetir "Ibarlucea" en cada línea.
const enIbarlucea = desarrollos.filter((d) => d.ubicacion === 'Ibarlucea');
const otrasLocalidades = desarrollos.filter((d) => d.ubicacion !== 'Ibarlucea');

const titleClass =
  'font-sans text-xs font-semibold uppercase tracking-widest text-premium-muted';
const linkClass =
  'font-sans text-sm text-tech-white/90 transition-colors duration-300 hover:text-primary-green';

export default function Footer({ bgClass = 'bg-premium-black' }) {
  return (
    <footer className={bgClass}>
      <div className="mx-auto w-full max-w-7xl px-6 pb-8 pt-14 sm:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1.5fr_0.8fr_1.2fr] lg:gap-x-10">
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/#inicio"
              className="block h-16 w-[200px] overflow-hidden transition-opacity duration-300 hover:opacity-80"
            >
              {/* El PNG trae margen transparente: se recorta para alinear el logo con los títulos */}
              <img
                src="/images/isologotipo.png"
                alt="Fantín Desarrollos"
                loading="lazy"
                decoding="async"
                className="-ml-[35px] -mt-[29px] w-[270px] max-w-none"
              />
            </Link>
          </div>

          <div>
            <h2 className={titleClass}>En Ibarlucea</h2>
            <ul className="mt-5 space-y-3">
              {enIbarlucea.map((d) => (
                <li key={d.id}>
                  <Link href={`/proyectos/${d.id}`} className={linkClass}>
                    {d.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={titleClass}>Otras localidades</h2>
            <ul className="mt-5 space-y-3">
              {otrasLocalidades.map((d) => (
                <li key={d.id}>
                  <Link href={`/proyectos/${d.id}`} className={linkClass}>
                    {d.nombre}{' '}
                    <span className="block text-xs text-premium-muted sm:inline">{d.ubicacion}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Pie de página">
            <h2 className={titleClass}>Fantín</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={titleClass}>WhatsApp</h2>
            <a
              href="https://wa.me/5493412553096"
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 block whitespace-nowrap ${linkClass}`}
            >
              +54 9 341 255-3096
            </a>
            <div className="mt-5 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-tech-white/20 text-tech-white/80 transition-colors duration-300 hover:border-primary-green hover:text-primary-green"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-tech-white/10 pt-6 font-sans text-xs text-premium-muted">
          &copy; 2026 Fantín Desarrollos
        </p>
      </div>
    </footer>
  );
}
