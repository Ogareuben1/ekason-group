"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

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
            Feel free to contact us or schedule a visit for property inquiries,
            flexible payment &amp; mortgage options, resort bookings, or
            foundation partnerships.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Contact Details & Work Days */}
          <div className="space-y-5">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-[#09403A] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Head Office</h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Suite 25, Jinifa Plaza, Samuel Ademulegun Street, Central
                  Business District, Abuja, Nigeria.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <Phone className="w-6 h-6 text-[#09403A] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Phone</h3>
                <div className="text-xs text-gray-500 mt-1 space-y-1">
                  <p>
                    <a
                      href="tel:+2348064017698"
                      className="hover:text-[#09403A] transition"
                    >
                      (+234) 0806 401 7698
                    </a>
                  </p>
                  <p>
                    <a
                      href="tel:+2348078825193"
                      className="hover:text-[#09403A] transition"
                    >
                      (+234) 0807 882 5193
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <Mail className="w-6 h-6 text-[#09403A] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Email</h3>
                <p className="text-xs text-gray-500 mt-1">
                  <a
                    href="mailto:info@ekasonhomes.com"
                    className="hover:text-[#09403A] transition"
                  >
                    info@ekasonhomes.com
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
              <Clock className="w-6 h-6 text-[#09403A] shrink-0 mt-0.5" />
              <div className="w-full">
                <h3 className="font-bold text-gray-900 text-sm">Work Days</h3>
                <ul className="text-xs text-gray-500 mt-1.5 space-y-1">
                  <li className="flex justify-between">
                    <span>Monday – Friday:</span>
                    <span className="font-medium text-gray-700">
                      9:00 AM – 7:00 PM
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday:</span>
                    <span className="font-medium text-gray-700">
                      9:00 AM – 2:00 PM
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday:</span>
                    <span className="font-medium text-gray-700">Closed</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Contact / Visit Form */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Thank you for reaching out to Ekason Prime Brains Ltd. Our
                  team will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs font-bold text-[#09403A] underline hover:opacity-80"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  Get in Touch or Schedule a Visit
                </h2>
                <p className="text-xs text-gray-500 mb-4">
                  Complete the form below and an advisor will reach out promptly.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Full name"
                      className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#09403A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                      className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#09403A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+234 ..."
                      className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#09403A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Inquiry Type
                    </label>
                    <select
                      defaultValue="Property Inquiry"
                      className="w-full p-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-[#09403A]"
                    >
                      <option value="Property Inquiry">Property Inquiry</option>
                      <option value="Schedule a Site Visit">
                        Schedule a Site Visit
                      </option>
                      <option value="Flexible Payment / Mortgage">
                        Flexible Payment / Mortgage
                      </option>
                      <option value="Resort & Lounge Booking">
                        Resort &amp; Lounge Booking
                      </option>
                      <option value="Foundation Partnership">
                        Foundation Partnership
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Texas Residence Lugbe 1 inquiry"
                    className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#09403A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us how we can assist you..."
                    className="w-full p-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#09403A]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-[#09403A] text-white font-bold px-6 py-3 rounded-xl text-xs hover:bg-[#07302B] transition flex items-center space-x-2"
                >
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