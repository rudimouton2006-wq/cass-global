/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, FileText, ChevronRight, Globe } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  openQuoteModal: () => void;
}

export default function Navbar({ activePage, setActivePage, openQuoteModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'tiling', label: 'Tiling & Flooring' },
    { id: 'construction', label: 'General Construction' },
    { id: 'removals', label: 'Removals' },
    { id: 'contact', label: 'Contact Us' },
  ] as const;

  const handleNavClick = (pageId: PageId) => {
    setActivePage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Banner with Quick Actions */}
      <div id="top-bar" className="bg-slate-900 text-slate-300 text-xs py-2 px-4 sm:px-6 md:px-8 flex justify-between items-center border-b border-slate-800 font-sans">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span>General: <a href="tel:0695378484" className="hover:text-white font-medium">069 537 8484</a></span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-amber-500" />
            <span>Removals: <a href="tel:0695378485" className="hover:text-white font-medium">069 537 8485</a></span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-slate-400">Cape Town, South Africa</span>
        </div>
      </div>

      {/* Main Premium Sticky Header */}
      <header
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-950/95 backdrop-blur-md shadow-lg border-b border-slate-800'
            : 'bg-slate-950 border-b border-slate-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo area */}
            <div
              id="brand-logo"
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleNavClick('home')}
            >
              <div className="relative w-10 h-10 bg-gradient-to-tr from-indigo-700 via-blue-600 to-cyan-500 rounded-lg flex items-center justify-center shadow-md overflow-hidden">
                <Globe className="w-5 h-5 text-white transform group-hover:scale-110 transition-transform duration-200" />
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl tracking-tight text-white leading-none">
                  CASS <span className="text-cyan-400">GLOBAL</span>
                </span>
                <span className="text-[10px] text-slate-400 tracking-widest uppercase font-semibold mt-0.5">
                  Cape Town
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" aria-label="Desktop" className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    onClick={() => handleNavClick(link.id)}
                    className={`px-3.5 py-2 rounded-md text-sm font-semibold tracking-wide transition-all duration-200 ${
                      isActive
                        ? 'bg-slate-800 text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-900/60 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Quote Action Button */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                id="header-quote-cta"
                onClick={openQuoteModal}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-5 py-2.5 rounded-md text-sm font-bold tracking-wider uppercase transition-all duration-200 transform active:scale-95 shadow-md flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Get a Free Quote
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                id="mobile-quote-quick-cta"
                onClick={openQuoteModal}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 p-2 rounded-md transition-colors"
                title="Get Free Quote"
              >
                <FileText className="w-4 h-4" />
              </button>
              <button
                id="mobile-drawer-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="bg-slate-900 hover:bg-slate-800 text-slate-200 p-2.5 rounded-md transition-colors border border-slate-800"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          id="mobile-drawer"
          className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            isOpen ? 'max-h-screen py-4 border-t border-slate-800 bg-slate-950' : 'max-h-0'
          }`}
        >
          <div className="px-4 space-y-2">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-md text-base font-semibold transition-all duration-150 flex items-center justify-between ${
                    isActive
                      ? 'bg-slate-900 text-white border-l-4 border-cyan-500'
                      : 'text-slate-300 hover:bg-slate-900/50 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'rotate-90 text-cyan-400' : 'text-slate-600'}`} />
                </button>
              );
            })}
            <div className="pt-4 pb-2 border-t border-slate-900 gap-3 grid grid-cols-2">
              <a
                href="tel:0695378484"
                className="flex items-center justify-center gap-2 bg-slate-900 text-slate-100 py-3 px-4 rounded-md text-sm font-semibold border border-slate-800"
              >
                <Phone className="w-4 h-4 text-cyan-400" />
                Call General
              </a>
              <button
                onClick={() => {
                  setIsOpen(false);
                  openQuoteModal();
                }}
                className="flex items-center justify-center gap-2 bg-cyan-600 text-white py-3 px-4 rounded-md text-sm font-bold uppercase tracking-wider"
              >
                <FileText className="w-4 h-4" />
                Free Quote
              </button>
            </div>
            <div className="text-center text-xs text-slate-500 py-2">
              South Africa • Cape Town
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
