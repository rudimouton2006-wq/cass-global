/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, CheckCircle, Send, ShieldAlert, AlertCircle, Clock } from 'lucide-react';

interface ContactProps {
  preFilledService?: string;
}

export default function Contact({ preFilledService = 'tiling' }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: preFilledService,
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    // Simulate API transmission to our mail route or client state
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      // Reset form on success
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'tiling',
        message: '',
      });
    }, 1200);
  };

  return (
    <div id="contact-view" className="animate-fade-in py-16 sm:py-24 font-sans bg-white text-slate-800 selection:bg-cyan-500 selection:text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cyan-600 font-bold uppercase tracking-widest text-xs">Reach Out Today</span>
          <h2 className="font-display font-extrabold text-slate-900 text-3xl sm:text-4xl tracking-tight uppercase mt-2">
            Contact Us & Request Quote
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Have questions about specialized tiling, renovations or immediate truck availability? Our coordination helpdesk is open 7 days a week.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Form Area LHS (7 Columns) */}
          <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 rounded-2xl border border-slate-200">
            {submitStatus === 'success' ? (
              <div id="contact-submit-success" className="text-center py-12 px-6 bg-white rounded-xl border border-emerald-100 shadow-sm animate-fade-in">
                <div className="mx-auto flex items-center justify-center w-16 h-16 bg-emerald-50 rounded-full text-emerald-600 mb-6">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl uppercase tracking-tight">
                  Quote request transmitted!
                </h3>
                <p className="text-slate-600 text-sm mt-3 leading-relaxed max-w-md mx-auto">
                  Thank you for reaching out to **CASS GLOBAL**. Our Cape Town planning coordinators have received your specifications. We will contact you back inside 2 hours for confirming your assessment.
                </p>
                <button
                  type="button"
                  id="contact-form-reset"
                  onClick={() => setSubmitStatus('idle')}
                  className="mt-8 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-lg"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form id="quote-request-form" onSubmit={handleSubmit} className="space-y-6">
                
                {submitStatus === 'error' && (
                  <div className="flex gap-3 bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl text-sm leading-normal">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <span>Please complete the Name, Email, and Phone fields so we can reach you.</span>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name-input"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Arendse"
                      className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 font-medium outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone-input"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 069 537 8484"
                      className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 font-medium outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email-input"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 font-medium outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="service-select" className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                    Service Required
                  </label>
                  <select
                    id="service-select"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 font-medium outline-none transition-all"
                  >
                    <option value="tiling">Tiling & Flooring</option>
                    <option value="construction">General Construction & Renovation</option>
                    <option value="painting">Painting Services</option>
                    <option value="plumbing">Plumbing Services</option>
                    <option value="removals">Professional Removals</option>
                    <option value="other">Other Maintenance Repairs</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                    Your Message / Requirements
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Explain what needs fixing, tiling sizes, or moving locations (e.g. Camps Bay to Rondebosch)..."
                    className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 font-medium outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  id="contact-form-submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white font-extrabold uppercase tracking-widest text-xs py-4 rounded-lg shadow-md hover:shadow-lg active:scale-95 transition-all outline-none flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Transmitting Specifications...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Quote Application
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Details & Info RHS (5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Contact Box */}
            <div className="bg-slate-900 text-white rounded-2xl p-8 border border-slate-800 shadow-md">
              <span className="text-cyan-400 font-bold text-[10px] uppercase tracking-widest">Office Locations & Core Info</span>
              <h3 className="font-display font-extrabold text-xl uppercase tracking-tight text-white mt-1 mb-6">
                Official Directory
              </h3>

              <div className="space-y-6">
                
                <div className="flex gap-4">
                  <div className="bg-slate-800/80 rounded-lg w-10 h-10 flex items-center justify-center text-cyan-400 border border-slate-700/60 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">EMAIL ADDRESS</span>
                    <a href="mailto:cassglobalcpt@gmail.com" className="text-white hover:text-cyan-400 font-medium text-sm mt-0.5 block">
                      cassglobalcpt@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-slate-800/80 rounded-lg w-10 h-10 flex items-center justify-center text-cyan-400 border border-slate-700/60 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">GENERAL AND CONSTRUCTION</span>
                    <a href="tel:0695378484" className="text-white hover:text-cyan-400 font-extrabold text-base mt-0.5 block">
                      069 537 8484
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-slate-800/80 rounded-lg w-10 h-10 flex items-center justify-center text-amber-500 border border-slate-700/60 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest text-amber-500">REMOVALS HOTLINE</span>
                    <a href="tel:0695378485" className="text-amber-400 hover:text-amber-300 font-extrabold text-base mt-0.5 block">
                      069 537 8485
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-slate-800/80 rounded-lg w-10 h-10 flex items-center justify-center text-cyan-400 border border-slate-700/60 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">MAIN HEADQUARTERS</span>
                    <span className="text-white font-medium text-sm mt-0.5 block">
                      Cape Town, Western Cape, <br />South Africa.
                    </span>
                  </div>
                </div>

              </div>

              {/* Social Channels */}
              <div className="mt-8 pt-6 border-t border-slate-800">
                <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">FOLLOW OUR DESIGNS</span>
                <div className="flex gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-slate-800 text-slate-300 hover:text-white p-2.5 rounded-lg border border-slate-700/60 transition-colors inline-flex items-center gap-2 text-xs font-semibold"
                  >
                    <Instagram className="w-4 h-4 text-cyan-400" />
                    <span>Instagram Profile</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Response Time Guarantee Box */}
            <div className="bg-amber-50/50 border border-amber-200 text-amber-900 rounded-2xl p-6 flex gap-4">
              <Clock className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-amber-900">
                  Response Times Guarantee
                </h4>
                <p className="text-slate-600 text-xs mt-1 leading-normal">
                  All requests during office hours are analyzed by an experienced South African build estimator, and responded to on average with an on-site calendar scheduling within **120 minutes**.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
