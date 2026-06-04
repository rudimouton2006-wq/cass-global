/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Truck, Shield, Calendar, Phone, Check, Box, MessageSquare, AlertCircle } from 'lucide-react';

// @ts-ignore
import longDistanceImg from '../assets/images/regenerated_image_1780443653349.webp';

export default function Removals() {
  const [cargoVolume, setCargoVolume] = useState<'small' | 'medium' | 'large' | 'piano'>('medium');

  const services = [
    {
      title: "Home Removals",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
      desc: "Full packer-assistance, secure box grouping, and heavy-duty protective padding for beds, kitchenwares, and electronics with modern safe tail-lift transit.",
      details: ["Priced competitively by distance/duration", "Sleek thick bubble cushioning and strap tie-downs"]
    },
    {
      title: "Office Relocation",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600",
      desc: "Careful corporate moving, server racks shielding, secure document management, and weekend schedules to ensure close-to-zero downtime for your business.",
      details: ["Pre-labeled box indexing", "Delicate tech assets packing systems"]
    },
    {
      title: "Furniture & Appliances",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600",
      desc: "Specialized lifting and transit of high-weight premium domestic items, including complex upright pianos, grand refrigerators, glass showcases, and heavy sofas.",
      details: ["Piano-specific harness wraps", "Double protective wool blankets"]
    },
    {
      title: "Long Distance Moves",
      image: longDistanceImg,
      desc: "Reliable logistical transport extending beyond Cape Town city borders to other districts or provinces in South Africa with GPS-updated notifications.",
      details: ["Pre-route reconnaissance done", "Continuous transit cargo tracking checks"]
    }
  ];

  // Helper truck advisor
  const trucks = {
    small: {
      name: "1.5-Ton Utility Bakkie / Cargo Van",
      capacity: "Ideal for bachelors, 1-bedroom flat apartments, or single room furniture items moving.",
      features: "Fast navigation, easy Cape Town downtown parking."
    },
    medium: {
      name: "4-Ton Medium Delivery Truck (Hino/Hyundai)",
      capacity: "Perfect for 2 to 3-bedroom family houses, full lounge arrangements, and general bulk boxes.",
      features: "Fully enclosed rainproof, hydraulic tail-lift assistance."
    },
    large: {
      name: "8-Ton Heavy cargo Rig",
      capacity: "Designed for massive multi-story office corporate transfers, double-story villas, or massive retail storage clearance.",
      features: "Large tie-down tracks, expert heavy crew of 4."
    },
    piano: {
      name: "Specialized Piano Carriage vehicle",
      capacity: "Upright or baby-grand pianos requiring specialized heavy harness frames and floor stabilization pads.",
      features: "Anti-vibrational mattress locks, absolute custom quote care."
    }
  };

  return (
    <div id="removals-view" className="animate-fade-in py-16 sm:py-24 font-sans bg-amber-50/20 text-slate-800 selection:bg-amber-500 selection:text-white removals-radial-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Block (with Warm Gold/Brown Accent) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-700 font-extrabold uppercase tracking-widest text-xs px-3.5 py-1 bg-amber-100/80 border border-amber-200 rounded-full inline-block">
            Sovereign Truck Logistics
          </span>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight uppercase mt-4">
            Professional Truck Service & Relocation
          </h2>
          <p className="text-amber-900 font-semibold text-base sm:text-lg mt-3">
            Moving house or office? We've got you covered!
          </p>
          <p className="text-slate-600 mt-2 text-sm">
            Our specialized moving crew treats your precious home furniture, fragile corporate tech, and high-weight pianos with absolute elite accountability.
          </p>
        </div>

        {/* Removals Hero Phone Highlights (WhatsApp & Call) */}
        <div className="mb-16 bg-gradient-to-br from-amber-700 via-amber-800 to-amber-950 text-white p-8 sm:p-12 rounded-3xl border border-amber-600/30 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7">
              <span className="text-amber-350 text-xs font-bold uppercase tracking-widest">Immediate Removals Dispatch</span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight mt-1">
                Direct Removals Hotline
              </h3>
              <p className="text-amber-150 text-sm mt-3 leading-relaxed">
                Need high priority booking, weekend quotes, or immediate emergency truck dispatch? Connect with our logistics coordinator via Call or WhatsApp instantly.
              </p>
              
              <ul className="mt-6 space-y-2 text-xs sm:text-sm text-amber-100 font-medium">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-400" /> Fully wrapped protection standard for pianos & glass cabinets</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-400" /> Enclosed vehicles keeping dust and Western Cape rain out</li>
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <a
                href="tel:0695378485"
                id="removals-phone-cta"
                className="bg-white hover:bg-slate-50 text-amber-950 px-6 py-4 rounded-xl font-extrabold text-base tracking-wider uppercase text-center flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all"
              >
                <Phone className="w-5 h-5 text-amber-700 fill-current animate-pulse" />
                Call 069 537 8485
              </a>

              <a
                href="https://wa.me/27695378485?text=Hi%20Cass%20Global,%20I'd%20like%20a%20quote%20for%20a%20removal%20service."
                target="_blank"
                rel="noreferrer"
                id="removals-whatsapp-cta"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-4 rounded-xl font-extrabold text-base tracking-wider uppercase text-center flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                WhatsApp 069 537 8485
              </a>
            </div>
          </div>
        </div>

        {/* Services List Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {services.map((srv, idx) => (
            <div
              key={idx}
              id={`removals-srv-${idx}`}
              className="bg-white rounded-2xl border border-amber-200/50 shadow-sm hover:shadow-lg hover:border-amber-400/40 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Topic Image */}
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover transform hover:scale-105 duration-350"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-amber-50/90 p-2 rounded-xl text-amber-700 shadow-sm">
                    <Box className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-8 pb-2">
                  <h4 className="font-display font-extrabold text-slate-900 text-lg uppercase tracking-tight mb-3">
                    {srv.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              </div>

              <div className="mt-6 mx-8 mb-8 pt-4 border-t border-slate-100">
                <ul className="space-y-1.5 text-xs text-amber-800 font-semibold">
                  {srv.details.map((dt, dIdx) => (
                    <li key={dIdx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-amber-500 rounded-full shrink-0" />
                      <span>{dt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Truck Advisor Widget */}
        <div className="border border-amber-200 rounded-2xl p-8 sm:p-12 bg-white shadow-xl">
          <div className="max-w-2xl">
            <h3 className="font-display font-extrabold text-slate-900 text-2xl uppercase tracking-tight">
              Select Your Move Scale
            </h3>
            <p className="text-slate-600 text-sm mt-1 mb-8">
              Choose your load below to view which specialized logistical vehicle we recommend in our Cape Town fleet pool.
            </p>
          </div>

          <div className="grid sm:grid-cols-4 gap-3 mb-8">
            {(['small', 'medium', 'large', 'piano'] as const).map((v) => (
              <button
                key={v}
                id={`truck-btn-${v}`}
                onClick={() => setCargoVolume(v)}
                className={`py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                  cargoVolume === v
                    ? 'bg-amber-700 text-white border-amber-700 shadow-md'
                    : 'bg-white text-slate-600 border-amber-200 hover:border-amber-400'
                }`}
              >
                {v === 'small' && 'Single / Flat'}
                {v === 'medium' && '2-3 Bedroom'}
                {v === 'large' && 'Large Corporate'}
                {v === 'piano' && 'Upright & Piano'}
              </button>
            ))}
          </div>

          <div className="bg-amber-50/50 rounded-xl p-6 border border-amber-100 flex flex-col md:flex-row md:items-center gap-6">
            <div className="bg-amber-700/10 p-4 rounded-full text-amber-700 shrink-0">
              <Truck className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <div className="text-amber-800 font-bold text-xs uppercase tracking-wider font-mono">Recommended Fleet Vehicle</div>
              <h4 className="text-slate-900 font-extrabold text-lg uppercase tracking-tight">{trucks[cargoVolume].name}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{trucks[cargoVolume].capacity}</p>
              <div className="text-xs text-amber-700 font-semibold mt-2">Features: {trucks[cargoVolume].features}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
