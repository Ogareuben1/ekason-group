'use client';

import { useState } from 'react';
import { Property, Product } from '../lib/data';
import { X, Send, Phone, MessageCircle, Mail } from 'lucide-react';

interface ModalProps {
  property: Property | Product | null;
  onClose: () => void;
}

export default function InquiryModal({ property, onClose }: ModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!property) return null;

  const formattedPrice =
    typeof property.price === 'number'
      ? `₦${property.price.toLocaleString()}`
      : property.price;

  const defaultMessage = `I am interested in ${property.title}. Please send the full brochure, payment plan options, and inspection schedule.`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalMessage = message.trim() || defaultMessage;
    const subject = `Property Inquiry: ${property.title}`;
    const body = `Hello Ekason Prime Brains Ltd,\n\nName: ${fullName}\nPhone: ${phone}\nProperty: ${property.title} (${formattedPrice} - ${property.location ?? 'Abuja'})\n\nMessage:\n${finalMessage}`;

    window.location.href = `mailto:info@ekasonhomes.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  const whatsappInquiryUrl = `https://wa.me/2348064017698?text=${encodeURIComponent(
    `Hello Ekason Prime Brains Ltd, I would like to inquire about "${property.title}" (${formattedPrice}).`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl relative max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close inquiry modal"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-[#63DB00]/20 text-[#09403A] rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
              ✓
            </div>
            <h3 className="text-xl font-bold text-gray-900">Opening Email Client...</h3>
            <p className="text-sm text-gray-500 mt-1">
              Your inquiry is addressed to <strong>info@ekasonhomes.com</strong>. You can also reach us directly via Call or WhatsApp below.
            </p>
          </div>
        ) : (
          <>
            <span className="text-xs font-bold text-[#09403A] uppercase tracking-wider block mb-1">
              Property Inquiry
            </span>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{property.title}</h3>
            <p className="text-[#09403A] font-extrabold text-sm mb-4">
              {formattedPrice} • {property.location ?? 'Location on request'}
            </p>

            {/* Direct Call / WhatsApp / Email Quick Actions */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 mb-4 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600">
                Direct Contact (Instant Response)
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+2348064017698"
                  className="bg-white border border-gray-200 text-gray-800 hover:border-[#09403A] font-bold py-2 px-3 rounded-lg text-xs transition flex items-center justify-center space-x-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#09403A]" />
                  <span>0806 401 7698</span>
                </a>
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white font-bold py-2 px-3 rounded-lg text-xs hover:brightness-105 transition flex items-center justify-center space-x-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
              <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                <span>Alt Line: +234 807 882 5193</span>
                <a
                  href="mailto:info@ekasonhomes.com"
                  className="inline-flex items-center space-x-1 text-[#09403A] font-semibold hover:underline"
                >
                  <Mail className="w-3 h-3" />
                  <span>info@ekasonhomes.com</span>
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Oga Reuben"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#09403A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#09403A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={defaultMessage}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#09403A]"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#09403A] text-white font-bold py-2.5 rounded-lg hover:bg-[#07302B] transition flex items-center justify-center space-x-2 text-xs"
              >
                <span>Send Inquiry via Email</span>
                <Send className="w-3.5 h-3.5 text-[#63DB00]" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}