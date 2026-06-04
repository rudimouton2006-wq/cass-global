/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Phone, Shield, Star, ThumbsUp, Clock, Grid, Truck, Settings } from 'lucide-react';
import { PageId } from '../types';
// @ts-ignore
import tilingPillarImage from '../assets/images/regenerated_image_1780442460695.jpg';
// @ts-ignore
import constructionPillarImage from '../assets/images/regenerated_image_1780442709272.jpg';
// @ts-ignore
import removalsPillarImage from '../assets/images/regenerated_image_1780442710301.png';

interface HomeProps {
  setActivePage: (page: PageId) => void;
  openQuoteModal: () => void;
}

export default function Home({ setActivePage, openQuoteModal }: HomeProps) {
  return (
    <div id="home-view" className="animate-fade-in font-sans selection:bg-cyan-500 selection:text-slate-900">
      
      {/* Hero Section */}
      <section id="hero-section" className="relative bg-slate-950 min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Image with elegant overlay gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1920"
            alt="Cass Global Premium Interior Renovation and Modern Spaces"
            className="w-full h-full object-cover opacity-45 object-center scale-105 transition-transform duration-10000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-3xl">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-slate-900/90 border border-slate-700/60 rounded-full px-4 py-1.5 mb-6 shadow-indigo-500/5 shadow-sm">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                Over 2 Decades of Premium Craftsmanship
              </span>
            </div>

            <h1 className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight uppercase">
              Transforming <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-amber-400">
                Spaces with Expertise
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal">
              Over 20 years of trusted quality in construction, custom tiling, renovation, and professional office or home removals in Cape Town, Western Cape.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:items-center">
              <button
                id="hero-explore-cta"
                onClick={() => {
                  setActivePage('tiling');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-4 rounded-md text-base font-bold tracking-wider uppercase transition-all duration-200 shadow-lg shadow-cyan-500/10 flex items-center justify-center gap-2"
              >
                Explore Services
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="tel:0695378484"
                id="hero-call-cta"
                className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-md text-base font-bold tracking-wider uppercase transition-all duration-200 hover:border-slate-500 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 text-cyan-400" />
                Call 069 537 8484
              </a>
            </div>

            {/* Micro proof stats */}
            <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-6 border-t border-slate-900 pt-8 max-w-lg">
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-extrabold text-white">20+</span>
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block mt-1">Years of Service</span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-extrabold text-cyan-400">100%</span>
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block mt-1">Satisfaction Rate</span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-extrabold text-amber-500">10k+</span>
                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider block mt-1">Safe Moves</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust and Key Attributes Banner */}
      <section id="trust-banner" className="bg-slate-900 border-y border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-around gap-6 h-full text-center md:text-left">
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="bg-cyan-950/60 p-2.5 rounded-lg border border-cyan-800/30">
                <Shield className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Fast. Safe. Affordable.</h3>
                <p className="text-xs text-slate-400 font-medium">Guaranteed professional excellence in every job</p>
              </div>
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="bg-indigo-950/60 p-2.5 rounded-lg border border-indigo-800/30">
                <Star className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm uppercase tracking-wider">2 Decades of Experience</h3>
                <p className="text-xs text-slate-400 font-medium">Cape Town's trusted residential & commercial partner</p>
              </div>
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="bg-amber-950/60 p-2.5 rounded-lg border border-amber-800/30">
                <ThumbsUp className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Quality Materials</h3>
                <p className="text-xs text-slate-400 font-medium">Ceramic, porcelain, natural stone and superior construction items</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Pillars / Core Areas Grid */}
      <section id="pillars-section" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-cyan-600 font-bold uppercase tracking-widest text-xs">Our Core Expertise</span>
            <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight uppercase mt-2">
              Three Pillars of Premium Service
            </h2>
            <p className="text-slate-600 mt-4 text-base sm:text-lg">
              CASS GLOBAL delivers specialized, highly-skilled services with dedicated professionals across construction, styling, and safe relocations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Pillar 1: Tiling & Flooring */}
            <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
              <div className="h-52 overflow-hidden relative">
                <img
                  src={tilingPillarImage}
                  alt="Elite Tile Installation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-cyan-600 text-white p-2 rounded-lg shadow-md">
                  <Grid className="w-5 h-5" />
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-display font-extrabold text-slate-900 text-xl uppercase tracking-tight group-hover:text-cyan-600 transition-colors duration-200">
                  Tiling & Flooring
                </h3>
                <p className="text-slate-600 mt-3 text-sm leading-relaxed flex-grow">
                  Precision laying of premium porcelain, sleek ceramic, laminate flooring, and robust natural stone. Complete wall tile installation and old home tiles restoration.
                </p>
                <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setActivePage('tiling');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-cyan-600 font-bold inline-flex items-center gap-1 hover:text-cyan-500 text-sm tracking-wide"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-slate-400 font-mono">Ceramic • Porcelain • Stone</span>
                </div>
              </div>
            </div>

            {/* Pillar 2: General Construction */}
            <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
               <div className="h-52 overflow-hidden relative">
                <img
                  src={constructionPillarImage}
                  alt="Expert Renovations and general maintenance"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white p-2 rounded-lg shadow-md">
                  <Settings className="w-5 h-5" />
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-display font-extrabold text-slate-900 text-xl uppercase tracking-tight group-hover:text-blue-600 transition-colors duration-200">
                  General Construction
                </h3>
                <p className="text-slate-600 mt-3 text-sm leading-relaxed flex-grow">
                  Comprehensive home maintenance, painting services, plumbing, high-safety electrical installations, and overall master renovations for both homes and businesses.
                </p>
                <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setActivePage('construction');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-blue-600 font-bold inline-flex items-center gap-1 hover:text-blue-500 text-sm tracking-wide"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-slate-400 font-mono">Build • Plumb • Electrify</span>
                </div>
              </div>
            </div>

            {/* Pillar 3: Professional Removals */}
            <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full group">
              <div className="h-52 overflow-hidden relative">
                <img
                  src={removalsPillarImage}
                  alt="Professional Relocation Services"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-amber-600 text-white p-2 rounded-lg shadow-md">
                  <Truck className="w-5 h-5" />
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-display font-extrabold text-slate-900 text-xl uppercase tracking-tight group-hover:text-amber-500 transition-colors duration-200">
                  Professional Removals
                </h3>
                <p className="text-slate-600 mt-3 text-sm leading-relaxed flex-grow">
                  Sovereign trucking services, reliable home removals, detailed office relocation, and transportation of elite bulky items (including pianos and premium furniture).
                </p>
                <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setActivePage('removals');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-amber-600 font-bold inline-flex items-center gap-1 hover:text-amber-500 text-sm tracking-wide"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-amber-500 font-mono font-bold">WhatsApp: 069 537 8485</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us & Cape Town Regional Prominence */}
      <section id="why-choose-us" className="py-20 bg-slate-950 text-white relative overflow-hidden">
        {/* Abstract subtle highlight */}
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-12 right-1/4 w-[250px] h-[250px] bg-amber-500/5 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <span className="text-cyan-400 font-bold uppercase tracking-widest text-xs">Unmatched Cape Town Service</span>
              <h2 className="font-display font-extrabold text-white text-3xl sm:text-4xl tracking-tight uppercase mt-2 leading-tight">
                Crafting Legacies Across The Western Cape
              </h2>
              <p className="text-slate-300 mt-6 text-base sm:text-lg leading-relaxed">
                Cass Global operates on a foundation of pristine accuracy, extreme adherence to client budgets, and meticulous timelines. Here is why homeowners and businesses in Cape Town continue to choose our team for over two decades:
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex gap-4">
                  <div className="bg-slate-900 border border-slate-800 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold uppercase tracking-tight text-white">Always On Schedule</h4>
                    <p className="text-sm text-slate-400 mt-1">Whether remodeling a premium commercial kitchen or moving delicate furniture, we value the promptness of your schedule.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-slate-900 border border-slate-800 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                    <Shield className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold uppercase tracking-tight text-white">Fully Insured & Guaranteed</h4>
                    <p className="text-sm text-slate-400 mt-1">All labor, tiling installations, construction structures, and removal logistics are fully secured and insured for peace of mind.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-slate-900 border border-slate-800 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                    <Star className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold uppercase tracking-tight text-white">Flawless Artisanal Finishes</h4>
                    <p className="text-sm text-slate-400 mt-1">We don't cut corners. From sleek tile grouting to painting prep and heavy removals, every detail is engineered to satisfy absolute perfection.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Call To Action Block */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-12 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-[40px] pointer-events-none" />
              
              <h3 className="font-display font-extrabold text-white text-2xl uppercase tracking-tight mb-4">
                Ready to transform <br className="hidden sm:block" />
                your residential space?
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Cass Global provides transparent, competitively priced quote evaluations with zero hidden fees. Book an on-site expert assessment today.
              </p>

              <div className="space-y-4">
                <button
                  onClick={openQuoteModal}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold uppercase tracking-widest text-sm py-4 rounded-lg shadow-lg active:scale-95 transition-all outline-none"
                >
                  Book Assessment & Get Quote
                </button>
                <div className="text-center text-xs text-slate-500">
                  Or email directly via <span className="text-slate-300 font-bold">cassglobalcpt@gmail.com</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section id="testimonials-section" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-amber-600 font-bold uppercase tracking-widest text-xs">Customer Testimonials</span>
            <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight uppercase mt-2">
              What Cape Town Says About CASS GLOBAL
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between h-full">
              <div>
                <div className="flex gap-1 text-amber-500 mb-4">
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                </div>
                <p className="text-slate-600 italic text-sm leading-relaxed">
                  "Cass Global completely transformed our new home's main lobby and kitchen in Cape Town. The large-format porcelain tiling was laid with elite precision. Not a single loose edge or wave. Stellar work!"
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100">
                <span className="block font-bold text-slate-900 text-sm">Arendse family</span>
                <span className="text-xs text-slate-500">Residential Client • Camps Bay</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between h-full">
              <div>
                <div className="flex gap-1 text-amber-500 mb-4">
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                </div>
                <p className="text-slate-600 italic text-sm leading-relaxed">
                  "Moving our office from Bellville to central Cape Town was our biggest logistical concern. Cass Global came in with pre-labeled packing guidance and heavy-duty trucks. They handled our upright piano and server racks flawlessly. Highly recommend their removal phone!"
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100">
                <span className="block font-bold text-slate-900 text-sm">Deon Smal</span>
                <span className="text-xs text-slate-500">Corporate Manager • Bellville</span>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between h-full">
              <div>
                <div className="flex gap-1 text-amber-500 mb-4">
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                  <Star className="w-4  h-4 fill-current" />
                </div>
                <p className="text-slate-600 italic text-sm leading-relaxed">
                  "Very rare to find honest, experienced contractors who handle plumbing, painting, and tiling under a single banner. Cass Global keeps communication clean, budgets realistic, and delivers modern sleek results."
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100">
                <span className="block font-bold text-slate-900 text-sm">Letoya M.</span>
                <span className="text-xs text-slate-500">Renovation Client • Rondebosch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
