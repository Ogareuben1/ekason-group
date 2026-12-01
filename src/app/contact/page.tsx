'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-gray-50 flex flex-col">
      <div className="bg-[#09403A] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-black mb-3">Contact Us</h1>
          <p className="text-gray-200 text-sm sm:text-base max-w-2xl font-light">
            Get in touch with our team for property inquiries, bookings, or foundation partnerships.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-[#09403A] shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Headquarters</h3>
                <p className="text-xs text-gray-500 mt-1">12 Ekason Corporate Tower, Victoria Island, Lagos, Nigeria</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <Phone className="w-6 h-6 text-[#09403A] shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Phone</h3>
                <p className="text-xs text-gray-500 mt-1">+234 (0) 800 EKASON GROUP</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <Mail className="w-6 h-6 text-[#09403A] shrink-0" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Email</h3>
                <p className="text-xs text-gray-500 mt-1">info@ekasongroup.com</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent Successfully!</h3>
                <p className="text-xs text-gray-500">Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name</label>
                    <input required type="text" className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#09403A]" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                    <input required type="email" className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#09403A]" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Subject</label>
                  <input required type="text" className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#09403A]" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Message</label>
                  <textarea required rows={4} className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#09403A]"></textarea>
                </div>

                <button type="submit" className="bg-[#09403A] text-white font-bold px-6 py-3 rounded-xl text-xs hover:bg-[#07302B] transition flex items-center space-x-2">
                  <span>Send Message</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}