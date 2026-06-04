/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Hammer, Paintbrush, Droplet, Zap, Wrench, ShieldCheck, ArrowUpRight } from 'lucide-react';

// @ts-ignore
import elecImg from '../assets/images/regenerated_image_1780443464995.png';
// @ts-ignore
import paintImg from '../assets/images/regenerated_image_1780443466043.jpg';
// @ts-ignore
import plumbImg from '../assets/images/regenerated_image_1780443466635.jpg';
// @ts-ignore
import renoImg from '../assets/images/regenerated_image_1780443467524.png';

export default function Construction() {
  const categories = [
    {
      id: "electrical",
      icon: <Zap className="w-6 h-6 text-cyan-400" />,
      title: "Electrical Installations",
      image: elecImg,
      desc: "Comprehensive safe rewiring, distribution board (DB) upgrades, lighting system setup, backup inverter installations (essential for load-shedding ready homes), and overall electrical repairs compliant with SANS standards.",
      highlights: ["Distribution Board Upgrades", "Backup Inverter Integration", "Fault Detection", "Certificate of Compliance (CoC) Assured"]
    },
    {
      id: "painting",
      icon: <Paintbrush className="w-6 h-6 text-cyan-400" />,
      title: "Painting Services",
      image: paintImg,
      desc: "High-end wall preparation, moisture sealing, damp-proofing, and expert coat applications using premium weather-proof paints to secure Cape Town properties from salt air and Cape winter rains.",
      highlights: ["Damp proofing treatments", "Interior feature walls", "Exterior structural painting", "High gloss and matte finishes"]
    },
    {
      id: "plumbing",
      icon: <Droplet className="w-6 h-6 text-cyan-400" />,
      title: "Plumbing Services",
      image: plumbImg,
      desc: "Fast drain diagnostic, clean pipe installation, geyser replacements, luxury bathroom restorations, water pressure optimization, and leak repairs with minimal damage footprint.",
      highlights: ["Geyser replacements", "Sleek bathroom plumbing", "Emergency leak repairs", "Drain extraction"]
    },
    {
      id: "renovations",
      icon: <Hammer className="w-6 h-6 text-cyan-400" />,
      title: "General Renovations",
      image: renoImg,
      desc: "Structural wall removals to open up kitchens, modern ceiling installations, customized drywalls, kitchen cupboard fitting, and turnkey residential improvements designed to maximize resale values.",
      highlights: ["Open-plan layout conversion", "Sleek drywall installations", "Modern ceiling modeling", "Complete master cabinetry"]
    }
  ];

  return (
    <div id="construction-view" className="animate-fade-in py-16 sm:py-24 font-sans bg-slate-50 text-slate-800 selection:bg-cyan-500 selection:text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cyan-600 font-bold uppercase tracking-widest text-xs">A-to-Z General Maintenance</span>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight uppercase mt-2">
            Comprehensive Maintenance & Renovation
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            No need to manage four different subcontractors. Cass Global provides certified electrical, painting, plumbing, and general renovation experts under one premium reliable team.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              id={`construction-cat-${cat.id}`}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-cyan-200 transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Topic Image */}
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transform hover:scale-105 duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-slate-950/90 rounded-xl flex items-center justify-center text-cyan-400 shadow-md">
                    {cat.icon}
                  </div>
                  <div className="absolute top-4 right-4 bg-slate-950/80 text-white font-mono text-xs px-2.5 py-1 rounded-full">
                    #0{idx + 1}
                  </div>
                </div>

                <div className="px-8 pt-6">
                  <h3 className="font-display font-extrabold text-slate-900 text-xl uppercase tracking-tight">
                    {cat.title}
                  </h3>

                  <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
              </div>

              <div className="mt-8 mx-8 mb-8 pt-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-3">Highlights & Capabilities:</h4>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {cat.highlights.map((hl, hlIdx) => (
                    <div key={hlIdx} className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quality Assurance section with an industrial vibe */}
        <div className="mt-20 bg-slate-950 text-white rounded-2xl p-8 sm:p-12 border border-slate-800 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-500/5 rounded-full blur-[60px] pointer-events-none" />
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-3 py-1 mb-4 select-none">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">SANS & Local Code Compliant</span>
              </div>
              <h3 className="font-display font-extrabold text-white text-xl sm:text-2xl uppercase tracking-tight">
                Safety & Compliance is our Absolute Guarantee
              </h3>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                All electrical and architectural works performed by our operators comply with the SANS wiring regulation guides and national building standards in South Africa. Our plumbing lines and damp waterproofing are heavily verified to survive the rough seasonal weather of the Atlantic coastal region.
              </p>
            </div>

            <div className="lg:col-span-4 bg-slate-900 rounded-xl p-6 border border-slate-800/80 text-center">
              <span className="block text-slate-500 text-xs font-bold uppercase tracking-wider">Book a Site Visit To Begin</span>
              <a
                href="mailto:cassglobalcpt@gmail.com"
                className="mt-3 inline-flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300 group text-sm tracking-wide bg-slate-950 px-6 py-3 rounded-lg border border-slate-800 hover:border-slate-700 w-full justify-center transition-all"
              >
                cassglobalcpt@gmail.com
                <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
