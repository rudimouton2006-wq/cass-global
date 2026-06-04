/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Send, CheckCircle, Clock } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'tiling',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setErrorMsg('Please complete all required fields.');
      return;
    }
    
    setIsSubmitting(true);
    setErrorMsg('');
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'tiling',
        message: '',
      });
    }, 1000);
  };

  return (
    <div id="quote-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div
        id="quote-modal-body"
        className="relative bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-slate-100 overflow-hidden"
      >
        {/* Header bar */}
        <div className="bg-slate-950 text-white px-6 py-5 flex items-center justify-between border-b border-slate-900">
          <div>
            <span className="text-cyan-400 font-bold text-[9px] tracking-widest uppercase block">Zero-Cost Evaluation</span>
            <h3 className="font-display font-extrabold text-white text-base sm:text-lg uppercase tracking-tight">
              Request On-Site Quote
            </h3>
          </div>
          <button
            id="quote-modal-close"
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-900 duration-150 p-2 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6">
          {isSuccess ? (
            <div id="modal-success-state" className="text-center py-8">
              <div className="mx-auto flex items-center justify-center w-12 h-12 bg-emerald-50 rounded-full text-emerald-600 mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="font-display font-extrabold text-slate-900 text-lg uppercase tracking-tight">
                Quote request received!
              </h4>
              <p className="text-slate-600 text-xs mt-2 leading-relaxed max-w-sm mx-auto">
                Thank you! Our Cape Town coordinator has received your details and will call or email back within 2 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="mt-6 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-lg outline-none"
              >
                Return to Website
              </button>
            </div>
          ) : (
            <form id="modal-quote-form" onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-name" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="modal-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Peter Abrahams"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-semibold focus:border-cyan-500 focus:bg-white outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="modal-phone" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="modal-phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 069 537 8484"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-semibold focus:border-cyan-500 focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-email" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="modal-email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. peter@gmail.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-semibold focus:border-cyan-500 focus:bg-white outline-none"
                />
              </div>

              <div>
                <label htmlFor="modal-service" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                  Project Category
                </label>
                <select
                  id="modal-service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-semibold focus:border-cyan-500 focus:bg-white outline-none"
                >
                  <option value="tiling">Tiling & Flooring</option>
                  <option value="construction">General Construction & Renovation</option>
                  <option value="painting">Painting Services</option>
                  <option value="plumbing">Plumbing Services</option>
                  <option value="removals">Professional Removals</option>
                </select>
              </div>

              <div>
                <label htmlFor="modal-message" className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                  Job details / Specifications
                </label>
                <textarea
                  id="modal-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Please specify tiles size, dimensions, or removal locations..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs font-semibold focus:border-cyan-500 focus:bg-white outline-none resize-none"
                />
              </div>

              {errorMsg && (
                <div id="modal-submit-error" className="bg-red-50 p-3 rounded-lg text-[10px] text-red-800 border border-red-200 flex items-start gap-2 select-none">
                  <span className="font-semibold">{errorMsg}</span>
                </div>
              )}

              {/* Alert standard */}
              <div className="bg-amber-50 p-3 rounded-lg text-[10px] text-amber-900 border border-amber-100 flex items-start gap-2 select-none leading-relaxed">
                <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>On-site visits inside the general Cape Town area are scheduled within 24 hours of submission.</span>
              </div>

              <button
                type="submit"
                id="modal-submit-btn"
                disabled={isSubmitting}
                className="w-full mt-2 bg-cyan-600 hover:bg-cyan-500 text-white font-extrabold uppercase tracking-widest text-xs py-3.5 rounded-lg flex items-center justify-center gap-2 outline-none shadow-md transition-all active:scale-95"
              >
                {isSubmitting ? 'Transmitting Specs...' : 'Request Free Quote'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
