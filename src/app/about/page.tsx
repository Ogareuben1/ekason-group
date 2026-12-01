'use client';

import { ShieldCheck, Target, Award, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-gray-50 flex flex-col">
      <div className="bg-[#09403A] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl font-black mb-4">About Ekason Group</h1>
          <p className="text-gray-200 text-base max-w-2xl mx-auto font-light leading-relaxed">
            A premier conglomerate pioneering standard-setting developments in real estate, luxury hospitality, and philanthropic development.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision & Commitment</h2>
            <p className="text-gray-600 leading-relaxed text-sm mb-4">
              Founded on principles of integrity and operational excellence, Ekason Group continuously shapes urban landscapes while providing world-class hospitality experiences.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm">
              Through our philanthropic division, we reinvest into communities—ensuring that economic growth directly translates to social development.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm grid grid-cols-2 gap-6">
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <span className="block text-3xl font-black text-[#09403A]">15+</span>
              <span className="text-xs text-gray-500 font-semibold">Years Experience</span>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <span className="block text-3xl font-black text-[#09403A]">100+</span>
              <span className="text-xs text-gray-500 font-semibold">Completed Projects</span>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <span className="block text-3xl font-black text-[#09403A]">50K+</span>
              <span className="text-xs text-gray-500 font-semibold">Happy Guests</span>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <span className="block text-3xl font-black text-[#09403A]">₦200M+</span>
              <span className="text-xs text-gray-500 font-semibold">Community Impact</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}