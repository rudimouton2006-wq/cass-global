/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageId } from './types';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Tiling from './components/Tiling';
import Construction from './components/Construction';
import Removals from './components/Removals';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // Render correct body based on user route select
  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <Home
            setActivePage={setActivePage}
            openQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        );
      case 'about':
        return <About />;
      case 'tiling':
        return <Tiling />;
      case 'construction':
        return <Construction />;
      case 'removals':
        return <Removals />;
      case 'contact':
        return <Contact preFilledService="tiling" />;
      default:
        return (
          <Home
            setActivePage={setActivePage}
            openQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 transition-colors duration-200">
      
      {/* Sticky global brand header with call indicators */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        openQuoteModal={() => setIsQuoteModalOpen(true)}
      />

      {/* Primary content router block */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Global Brand footer with maps coordinate structure and regulatory highlights */}
      <Footer setActivePage={setActivePage} />

      {/* Get Free Quote on-demand modal overlay */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />

    </div>
  );
}

