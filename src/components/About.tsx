/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, HeartHandshake, Eye, Award, Hammer, Clock, Users } from 'lucide-react';
// @ts-ignore
import aboutImage from '../assets/images/regenerated_image_1780442900050.jpg';

export default function About() {
  const highlights = [
    {
      icon: <Hammer className="w-6 h-6 text-cyan-400" />,
      title: "Masterful Precision",
      desc: "Every tile placement, wall alignment, and electrical conduit is inspected for meticulous layout accuracy.",
    },
    {
      icon: <Clock className="w-6 h-6 text-cyan-400" />,
      title: "20 Years of Loyalty",
      desc: "Over two decades serving Cape Town residential homes, corporate offices, and architectural developers.",
    },
    {
      icon: <Users className="w-6 h-6 text-cyan-400" />,
      title: "Skilled Artisanship",
      desc: "Our fully vetting South African workforce receives high-standard training on modern layouts and porcelain finishes.",
    },
  ];

  return (
    <div id="about-view" className="animate-fade-in py-16 sm:py-24 font-sans bg-slate-50 selection:bg-cyan-500 selection:text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main grid showcasing brand history and values */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Visual Block on LHS */}
          <div className="lg:col-span-5 space-y-6 relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-cyan-200 rounded-2xl blur-2xl opacity-40 -z-10" />
            
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white">
              <img
                src={aboutImage}
                alt="Cass Global Master Craftsman Reviewing Site"
                className="w-full h-80 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-8 bg-slate-950 text-white relative">
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-cyan-500 text-slate-950 p-4 rounded-xl shadow-lg font-display font-extrabold text-2xl">
                  20+
                </div>
                <h4 className="font-display font-bold text-lg uppercase tracking-tight text-white">Cape Town Pride</h4>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                  We are deeply rooted in the Western Cape, delivering projects that stand robust against local weather forces, combining Sleek Modernism with Premium South African architecture.
                </p>
              </div>
            </div>
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-200 text-center shadow-sm">
                <span className="block text-3xl font-extrabold text-slate-900 font-display">120+</span>
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 block">Tiled Villas</span>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 text-center shadow-sm">
                <span className="block text-3xl font-extrabold text-cyan-600 font-display">100%</span>
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1 block">Insured Cargo</span>
              </div>
            </div>
          </div>

          {/* Context Copy RHS */}
          <div className="lg:col-span-7">
            <span className="text-cyan-600 font-bold uppercase tracking-widest text-xs">Who We Are</span>
            <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight uppercase mt-2">
              Your Trusted Partner in Quality Construction
            </h2>
            
            <div className="mt-6 text-slate-700 space-y-6 text-base sm:text-lg leading-relaxed">
              <p className="font-semibold text-slate-900">
                With over 20 years of trusted expertise, CASS GLOBAL offers top-quality solutions for homes and businesses. From sleek modern designs to timeless classics, our skilled team transforms spaces with precision and care.
              </p>
              <p className="text-slate-600 text-sm sm:text-base">
                Our legacy was forged on a commitment to elite tiling techniques, fast response times, and premium truck removals. We serve Cape Town and surrounding Western Cape regions, executing everything from minor residential repairs to master retail renovations.
              </p>
              <p className="text-slate-600 text-sm sm:text-base">
                Whether replacing damaged slate slabs, installing modern waterproof vinyl flooring, rewiring a distribution board, or relocating your delicate upright piano, our qualified artisans manage every asset with extreme accountability.
              </p>
            </div>

            {/* Core Values / Vision Points */}
            <div className="mt-12 grid sm:grid-cols-2 gap-6 pt-8 border-t border-slate-200">
              <div className="flex gap-3">
                <div className="bg-cyan-50 text-cyan-600 w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border border-cyan-100">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Highest Security</h4>
                  <p className="text-xs text-slate-500 mt-1">Full public liability coverage and materials guarantees.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-cyan-50 text-cyan-600 w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border border-cyan-100">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Customer Aligned</h4>
                  <p className="text-xs text-slate-500 mt-1">Pricing matches initial quotes precisely, with zero surprises.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Why CASS GLOBAL Features Row */}
        <div className="mt-24 pt-16 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Our Operational Standards</span>
            <h3 className="font-display font-extrabold text-slate-900 text-2xl sm:text-3xl uppercase tracking-tight mt-1">
              Engineered for Complete Satisfaction
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((h, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow">
                <div className="bg-slate-900 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                  {h.icon}
                </div>
                <h4 className="font-display font-bold text-slate-900 text-base uppercase tracking-wider">
                  {h.title}
                </h4>
                <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                  {h.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
