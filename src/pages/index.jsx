import React from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import socialMeta from '../components/SocialMeta';
import { organizationLd, jsonLdScript } from '../lib/structuredData';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Portfolio from '../components/Portfolio';
import Comercializadoras from '../components/Comercializadoras';
const Stats = dynamic(() => import('../components/Stats'), { ssr: false });
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import PromoPopup from '../components/PromoPopup';

export default function Home() {
  return (
    <>
      <Head>
        <title>Lotes en Ibarlucea y Gran Rosario | Fantín Desarrollos</title>
        <meta
          name="description"
          content="Lotes con financiación propia en Ibarlucea, a 15 minutos de Rosario: entrega mínima y hasta 100 cuotas. 27 años entregando lo que prometemos."
        />
        {socialMeta({
          title: "Lotes en Ibarlucea y Gran Rosario | Fantín Desarrollos",
          description: "Lotes con financiación propia en Ibarlucea, a 15 minutos de Rosario: entrega mínima y hasta 100 cuotas. 27 años entregando lo que prometemos.",
          image: "/og/home.jpg",
          path: "/",
        })}
        {jsonLdScript('org', organizationLd())}
        <meta name="theme-color" content="#1e3310" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Comercializadoras />
        <Stats />
        <Contact />
      </main>
      <Footer bgClass="bg-dark-green" />
      <PromoPopup />
    </>
  );
}
