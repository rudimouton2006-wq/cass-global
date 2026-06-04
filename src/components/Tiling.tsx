/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Layers, CheckCircle2, ChevronRight, HelpCircle, Smartphone, Calculator } from 'lucide-react';

// @ts-ignore
import tileImg0 from '../assets/images/regenerated_image_1780443202366.jpg';
// @ts-ignore
import tileImg1 from '../assets/images/regenerated_image_1780443203238.webp';
// @ts-ignore
import tileImg2 from '../assets/images/regenerated_image_1780443204097.jpg';
// @ts-ignore
import tileImg3 from '../assets/images/regenerated_image_1780443204857.jpg';
// @ts-ignore
import tileImg4 from '../assets/images/regenerated_image_1780443205757.jpg';
// @ts-ignore
import tileImg5 from '../assets/images/regenerated_image_1780443206167.jpg';

export default function Tiling() {
  const [selectedMaterial, setSelectedMaterial] = useState<'all' | 'ceramic' | 'porcelain' | 'stone'>('all');
  
  // Interactive mini tiling cost estimator state
  const [areaSize, setAreaSize] = useState<number>(35);
  const [tileType, setTileType] = useState<'ceramic' | 'porcelain' | 'stone'>('porcelain');
  const [jobType, setJobType] = useState<'installation' | 'repair' | 'restoration'>('installation');

  const services = [
    {
      title: "Floor Tiles Installation",
      image: tileImg0,
      desc: "Complete precision laying of large-format slabs, creating seamless, structurally sound floor layouts for living zones, bathrooms, and corridors.",
      bullets: ["Laser-aligned margins", "Zero lip page transitions", "Premium high-grade synthetic adhesive"]
    },
    {
      title: "Floor and Wall Tiles Repair",
      image: tileImg1,
      desc: "Fast, specialized repair of cracked, loose, or hollow tiles. We extract old grout and matching tile layouts without damaging surroundings.",
      bullets: ["Seamless extraction", "Adhesive level optimization", "Perfect matching color grouting"]
    },
    {
      title: "Old Home Tiles Restoration",
      image: tileImg2,
      desc: "Restoring historic Victorian tiles and retro ceramics in Cape Town's iconic cottages to their maximum aesthetic prominence.",
      bullets: ["Deep chemical extraction", "High gloss polishing sealer", "Structural crack retrofitting"]
    },
    {
      title: "Laminate Floor Installation & Repair",
      image: tileImg3,
      desc: "Premium wood-look laminate installations, complete with moisture barriers, expansion gaps, and elegant edge skirting accessories.",
      bullets: ["Multi-layer sound damping", "Moisture barrier seal", "Sleek profile skirting trims"]
    },
    {
      title: "Water Proof Floor Installation",
      image: tileImg4,
      desc: "Necessary luxury vinyl and waterproof core tile installations designed specifically for humid bathrooms, damp wash-rooms, and pool-side zones.",
      bullets: ["Damp-proof compound backing", "Full perimeter sealing", "Zero mould synthetic lining"]
    },
    {
      title: "Wall and Floor Restoration",
      image: tileImg5,
      desc: "Comprehensive restoration of tile grout lines, surface deep-cleaning, and professional waterproofing of high-exposure tiled showers.",
      bullets: ["Grout replacement and bleaching", "Thermal seal reinforcement", "Long-term mold resistance"]
    }
  ];

  // Estimate calculation block
  // Base rates in ZAR (South African Rand) per square meter
  const rates = {
    tile: {
      ceramic: 280, // ZAR per sqm
      porcelain: 390,
      stone: 560
    },
    job: {
      installation: 220, // labor ZAR per sqm
      repair: 180,
      restoration: 260
    }
  };

  const calculateEstimate = () => {
    const tileCost = rates.tile[tileType] * areaSize;
    const laborCost = rates.job[jobType] * areaSize;
    const total = tileCost + laborCost;
    return {
      tileCost: Math.round(tileCost),
      laborCost: Math.round(laborCost),
      total: Math.round(total)
    };
  };

  const estimateResult = calculateEstimate();

  return (
    <div id="tiling-view" className="animate-fade-in py-16 sm:py-24 font-sans bg-white text-slate-800 selection:bg-cyan-500 selection:text-slate-900 tiling-grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cyan-600 font-bold uppercase tracking-widest text-xs">Premium Finishes</span>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight uppercase mt-2">
            Expert Tiling Solutions
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            We work meticulously with premium **ceramic, porcelain, and natural stone** to transform residential and commercial surfaces into masterpieces of design.
          </p>
        </div>

        {/* Specialized Material Showcase Selectors */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {(['all', 'ceramic', 'porcelain', 'stone'] as const).map((mat) => (
            <button
              key={mat}
              id={`material-btn-${mat}`}
              onClick={() => setSelectedMaterial(mat)}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 border ${
                selectedMaterial === mat
                  ? 'bg-cyan-650 bg-cyan-600 text-white border-cyan-600 shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
            >
              {mat === 'all' ? 'All Materials' : mat}
            </button>
          ))}
        </div>

        {/* Dynamic Service Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 border-t border-slate-100 pt-10">
          {services.map((srv, idx) => (
            <div
              key={idx}
              id={`tiling-service-card-${idx}`}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-cyan-200 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Topic Image */}
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover transform hover:scale-105 duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-slate-950/90 flex items-center justify-center text-cyan-400 shadow-md">
                    <Layers className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-8 pb-2">
                  <h3 className="font-display font-extrabold text-slate-900 text-lg uppercase tracking-tight mb-3">
                    {srv.title}
                  </h3>
                  
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              </div>

              <div className="mt-6 mx-8 mb-8 pt-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-3">Our Standards:</h4>
                <ul className="space-y-2">
                  {srv.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Elegant Information Banner about material properties */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-2xl p-8 sm:p-12 border border-slate-800 shadow-xl overflow-hidden relative">
          <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8">
              <h3 className="font-display font-extrabold text-white text-xl sm:text-2xl uppercase tracking-tight">
                Our Artisanal Material Expertise
              </h3>
              <p className="text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
                Whether you select the timeless affordability of **Ceramic**, the high-density strength of custom **Porcelain**, or the luxury unique layout of natural **Travertine, Slate, Marble or Stone**, Cass Global guarantees correct damp sealing, secure bonding adhesives, and seamless grout expansion joint layout.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end gap-3 flex-wrap">
              <span className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-md text-xs font-mono font-bold">Porcelain</span>
              <span className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-md text-xs font-mono font-bold">Ceramic</span>
              <span className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-md text-xs font-mono font-bold">Natural Stone</span>
            </div>
          </div>
        </div>

        {/* Interactive Estimator Block to make the site highly functional */}
        <div className="mt-20 border border-slate-200 rounded-2xl p-8 sm:p-12 bg-slate-50">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Inputs LHS */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="w-5 h-5 text-cyan-600" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Interactive tools</span>
              </div>
              <h3 className="font-display font-extrabold text-slate-900 text-2xl uppercase tracking-tight">
                Tiling Budget Planner
              </h3>
              <p className="text-slate-600 text-sm mt-1 mb-8">
                Get a quick commercial estimation based on standardized Cape Town regional industry labor and material rates.
              </p>

              <div className="space-y-6">
                
                {/* Area Input */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Estimated Area Size:</label>
                    <span className="text-base font-bold text-cyan-600">{areaSize} m²</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="300"
                    step="5"
                    value={areaSize}
                    onChange={(e) => setAreaSize(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600 focus:outline-none"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1 font-mono">
                    <span>10 m²</span>
                    <span>150 m²</span>
                    <span>300 m²</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Tile Type Select */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Material Premium:</label>
                    <select
                      value={tileType}
                      onChange={(e) => setTileType(e.target.value as any)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 font-medium outline-none"
                    >
                      <option value="ceramic">Ceramic (Affordable & Versatile)</option>
                      <option value="porcelain">Porcelain (High Density & Durable)</option>
                      <option value="stone">Natural Stone (Luxury & Unique)</option>
                    </select>
                  </div>

                  {/* Job Type Select */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Job Context:</label>
                    <select
                      value={jobType}
                      onChange={(e) => setJobType(e.target.value as any)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 font-medium outline-none"
                    >
                      <option value="installation">Fresh Ground/Wall Installation</option>
                      <option value="repair">Hollow/Cracked Tile Repair</option>
                      <option value="restoration">Aesthetic Restorations</option>
                    </select>
                  </div>
                </div>

              </div>
            </div>

            {/* Calculations Result RHS */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-md p-8 flex flex-col justify-between h-full">
              <div className="space-y-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Estimated Quote Breakdown</span>
                
                <div className="flex justify-between text-sm py-2 border-b border-slate-100">
                  <span className="text-slate-500">Material Cost ({areaSize}m²):</span>
                  <span className="font-bold text-slate-900 block">R {estimateResult.tileCost.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-sm py-2 border-b border-slate-100">
                  <span className="text-slate-500">Labor & Prep Cost ({areaSize}m²):</span>
                  <span className="font-bold text-slate-900 block">R {estimateResult.laborCost.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <span className="text-slate-900 font-bold uppercase tracking-wider text-sm">ZAR Total (Excl. VAT):</span>
                  <span className="text-2xl font-extrabold text-cyan-600 font-display">R {estimateResult.total.toLocaleString()}*</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-[11px] text-slate-400 leading-normal mb-4">
                  *Disclaimer: This is an automated estimate for guiding budgeting purposes. Floor layout preparation levels, site heights, and premium grout features will adjust the final quote.
                </p>
                <div className="text-xs text-slate-500 font-semibold uppercase">
                  Contact Main: <a href="tel:0695378484" className="text-cyan-600 underline hover:text-cyan-500">069 537 8484</a>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
