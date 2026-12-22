import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// Es un enlace de verdad (antes era un botón): así Google llega a cada desarrollo desde la home.
const MotionLink = motion(Link);

export default function ProjectCard({ proyecto }) {
  if (!proyecto) return null;

  const isActivo = proyecto.lifecycle === 'activo';
  const cardLogo = proyecto.logoCard || proyecto.logo;

  return (
    <MotionLink
      href={`/proyectos/${proyecto.id}`}
      layout
      variants={item}
      className="group relative block h-[24rem] w-full overflow-hidden rounded-2xl border border-premium-line bg-premium-gray text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-green sm:h-[26rem]"
    >
      {/* Image */}
      <div className="absolute inset-0">
        <Image
          src={proyecto.imagen || '/placeholder.svg'}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          style={{ objectPosition: proyecto.focos?.[proyecto.imagen] }}
          alt={`Desarrollo ${proyecto.nombre} en ${proyecto.ubicacion}`}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            isActivo ? '' : 'grayscale-[0.65] contrast-[0.9] brightness-90'
          }`}
        />
        {/* Bottom gradient overlay */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            isActivo
              ? 'bg-gradient-to-t from-dark-green via-premium-black/40 to-transparent group-hover:from-deep-green/95'
              : 'bg-gradient-to-t from-premium-black via-premium-black/45 to-transparent'
          }`}
        />
      </div>

      {/* Location (top-left, where the badge used to be) */}
      <p className="absolute left-6 top-6 z-10 font-sans text-xs uppercase tracking-widest text-sage/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
        {proyecto.ubicacion}
      </p>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-6">
        {cardLogo ? (
          <h3 className="mt-2 flex items-center gap-3">
            <img
              src={cardLogo || '/placeholder.svg'}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-12 w-12 shrink-0 object-contain object-center drop-shadow-[0_2px_10px_rgba(255,255,255,0.18)]"
            />
            <span className="whitespace-nowrap font-heading text-xl font-semibold leading-tight text-tech-white sm:text-2xl">
              {proyecto.nombre}
            </span>
          </h3>
        ) : (
          <h3 className="mt-2 font-heading text-2xl font-bold text-tech-white sm:text-3xl">
            {proyecto.nombre}
          </h3>
        )}

        {/* Reveal on hover */}
        <div className="grid grid-rows-[0fr] transition-all duration-500 ease-out group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <span className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-semibold text-primary-green">
              {isActivo ? 'Ver Masterplan y Ficha' : 'Ver Legado Histórico'}
              <ArrowRight
                size={16}
                className="transition-transform duration-300 ease-in-out group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </div>
    </MotionLink>
  );
}
