/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import BentoGrid from './components/BentoGrid';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Map from './components/Map';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';

export default function App() {
  // ETAPA 3: Lógica de Interação JS
  // Script rápido e iterativo injetado via useEffect (para simular a tag <script> vanilla em React)
  useEffect(() => {
    const WPP_URL = "https://wa.me/55041999221443";
    
    const engatarRotasWhatsApp = () => {
      // Coleta todos os botões e links da página
      const interativos = document.querySelectorAll('button, a');
      
      interativos.forEach((elemento) => {
        // Ignora a navegação âncora (menu) e o botão mobile toggle (para não quebrar a UX base da arquitetura)
        if (
          elemento.classList.contains('mobile-menu-btn') || 
          (elemento.getAttribute('href') && elemento.getAttribute('href')?.startsWith('#')) ||
          elemento.closest('#localizacao') // Evitar interferir nos controles nativos dentro da section do mapa
        ) {
          return;
        }

        // Se o designer estilizou um <a> parecendo botão, ou se é apenas um anchor que não leva a lugar algum:
        if (elemento.tagName.toLowerCase() === 'a') {
          elemento.setAttribute('href', WPP_URL);
          elemento.setAttribute('target', '_blank');
        } 
        // Padronização rigorosa em TAGS <button> originais
        else if (elemento.tagName.toLowerCase() === 'button') {
          // Utilizando o onclick explicitamente como pedido na restrição de "Vanilla"
          (elemento as HTMLButtonElement).onclick = (e) => {
            e.preventDefault();
            window.open(WPP_URL, '_blank');
          };
        }
      });
    };

    // Executa imediatamente na montagem
    engatarRotasWhatsApp();

    // Listener para o caso de elementos injetados posteriormente
    const observador = new MutationObserver(engatarRotasWhatsApp);
    observador.observe(document.body, { childList: true, subtree: true });

    return () => observador.disconnect();
  }, []);

  return (
    <div className="bg-[#070707] text-white min-h-screen font-sans selection:bg-brand-gold/30 selection:text-white relative">
      <Header />
      <Hero />
      <Marquee />
      <BentoGrid />
      <About />
      <Testimonials />
      <Map />
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}


