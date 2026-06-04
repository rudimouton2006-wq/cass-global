/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Instagram, Globe, Check } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  setActivePage: (page: PageId) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const handlePageSelect = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="global-footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          
          {/* Column 1: Logo & Vision (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handlePageSelect('home')}>
              <div className="w-9 h-9 bg-gradient-to-tr from-indigo-700 via-blue-600 to-cyan-500 rounded-lg flex items-center justify-center shadow-md">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-extrabold text-lg text-white tracking-tight">
                CASS <span className="text-cyan-400">GLOBAL</span>
              </span>
            </div>
            
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              CASS GLOBAL is a certified South African master service provider with over 20 years of trusted quality across Cape Town, specializing in premium tile installations, overall maintenance, renovations, and safe office removals.
            </p>

            <div className="text-xs text-slate-500 flex items-center gap-1.5 font-semibold uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
              <span>Full Public Liability Secured Insurance</span>
            </div>
          </div>

          {/* Column 2: Navigator Links (3 Columns) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest">Navigation Link</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => handlePageSelect('home')} className="hover:text-white transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => handlePageSelect('about')} className="hover:text-white transition-colors">
                  About Our Legacy
                </button>
              </li>
              <li>
                <button onClick={() => handlePageSelect('tiling')} className="hover:text-white transition-colors">
                  Tiling & Flooring
                </button>
              </li>
              <li>
                <button onClick={() => handlePageSelect('construction')} className="hover:text-white transition-colors">
                  General Renovation
                </button>
              </li>
              <li>
                <button onClick={() => handlePageSelect('removals')} className="hover:text-white transition-colors">
                  Professional Removals
                </button>
              </li>
              <li>
                <button onClick={() => handlePageSelect('contact')} className="hover:text-white transition-colors">
                  Get Free Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Hours (4 Columns) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest">Coordinate Channels</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">General Works Hotline</span>
                  <a href="tel:0695378484" className="text-slate-200 hover:text-white font-semibold">069 537 8484</a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Removals Hotline</span>
                  <a href="tel:0695378485" className="text-slate-200 hover:text-white font-semibold">069 537 8485</a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Direct Inbox Mail</span>
                  <a href="mailto:cassglobalcpt@gmail.com" className="text-slate-200 hover:text-white">cassglobalcpt@gmail.com</a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Service Bounds</span>
                  <p className="text-slate-400">Cape Town, Western Cape, South Africa</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright row with pride marker */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-medium">
          <div>
            &copy; {new Date().getFullYear()} CASS GLOBAL (PTY) LTD. All Rights Reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Crafted with pride in South Africa</span>
            <span className="text-xl inline-block select-none transform hover:scale-110 duration-150" role="img" aria-label="South Africa Flag">🇿🇦</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
