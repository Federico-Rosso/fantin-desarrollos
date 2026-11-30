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
        <title>Fantín Desarrollos | 27 años entregando lo que prometemos</title>
        <meta
          name="description"
          content="Loteos, barrios y desarrollos urbanos donde la naturaleza y la arquitectura moderna se encuentran en equilibrio. 27 años entregando lo que prometemos."
        />
        {socialMeta({
          title: "Fantín Desarrollos | 27 años entregando lo que prometemos",
          description: "Loteos, barrios y desarrollos urbanos donde la naturaleza y la arquitectura moderna se encuentran en equilibrio. 27 años entregando lo que prometemos.",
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
