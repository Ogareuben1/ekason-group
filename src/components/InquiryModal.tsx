'use client';

import { useState } from 'react';
import { Property } from '../lib/data';
import { X, Send } from 'lucide-react';

interface ModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function InquiryModal({ property, onClose }: ModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!property) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl relative animate-in fade-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-brand-green/20 text-brand-teal rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
              ✓
            </div>
            <h3 className="text-xl font-bold text-gray-900">Inquiry Sent!</h3>
            <p className="text-sm text-gray-500 mt-1">An Ekason Real Estate agent will contact you shortly.</p>
          </div>
        ) : (
          <>
            <span className="text-xs font-bold text-brand-teal uppercase tracking-wider block mb-1">
              Property Inquiry
            </span>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{property.title}</h3>
            <p className="text-brand-teal font-extrabold text-sm mb-4">{property.price} • {property.location}</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Oga Rueben"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+234 800 000 0000"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Message</label>
                <textarea
                  rows={3}
                  defaultValue={`I am interested in ${property.title}. Please send full brochure & inspection schedule.`}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-brand-teal text-white font-bold py-2.5 rounded-lg hover:bg-brand-teal-dark transition flex items-center justify-center space-x-2"
              >
                <span>Submit Request</span>
                <Send className="w-4 h-4 text-brand-green" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}