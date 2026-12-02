"use client";

import Link from "next/link";
import {
  ShieldCheck,
  Building2,
  HandCoins,
  Award,
  ArrowRight,
  Calendar,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-gray-50 flex flex-col">
      {/* Hero Banner */}
      <div className="bg-[#09403A] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-300 mb-3">
            Welcome to Ekason Prime Brains Ltd
          </span>
          <h1 className="text-3xl sm:text-5xl font-black mb-4">
            Bridging the Gap Between Luxury &amp; Affordability
          </h1>
          <p className="text-gray-200 text-base max-w-2xl mx-auto font-light leading-relaxed">
            A premier conglomerate pioneering standard-setting developments in
            affordable luxury real estate, boutique hospitality, and
            philanthropic community impact.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-16">
        {/* Welcome & MD Message */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Our Vision &amp; Commitment
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              The idea of <strong>Ekason Prime Brains Ltd</strong> is crested in
              a new order of bridging the gap between luxury and affordability in
              homes. We have proven that luxury living can be made accessible
              within serene, secure environments that meet the highest standards
              of real estate development in Nigeria and across Sub-Saharan
              Africa.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Our ongoing development at <strong>Texas Residence in Lugbe 1 Layout, Abuja</strong>—our
              second major estate project following the successful extension of{" "}
              <strong>Marcus Polli Estate in Gwarinpa</strong>—stands as a
              testimony to the craftsmanship, modern house prototypes, and
              attention to detail delivered by our experienced technical team.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Our fidelity in keeping every promise made to our clients has
              endeared us to homeowners and investors alike, establishing us as a
              trusted name in Abuja real estate and beyond—while our resort and
              foundation arms continue to enrich guests and empower communities.
            </p>

            {/* MD Sign-off */}
            <div className="pt-4 border-t border-gray-200">
              <p className="font-bold text-gray-900 text-base">
                Eka A’adu Dickson
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#09403A]">
                Managing Director, Ekason Prime Brains Ltd
              </p>
            </div>
          </div>

          {/* Highlights & Stats Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm grid grid-cols-2 gap-5">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <span className="block text-2xl sm:text-3xl font-black text-[#09403A]">
                  15+
                </span>
                <span className="text-xs text-gray-500 font-semibold mt-1 block">
                  Years Experience
                </span>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <span className="block text-2xl sm:text-3xl font-black text-[#09403A]">
                  100+
                </span>
                <span className="text-xs text-gray-500 font-semibold mt-1 block">
                  Completed Projects
                </span>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <span className="block text-2xl sm:text-3xl font-black text-[#09403A]">
                  50K+
                </span>
                <span className="text-xs text-gray-500 font-semibold mt-1 block">
                  Happy Guests
                </span>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <span className="block text-2xl sm:text-3xl font-black text-[#09403A]">
                  ₦200M+
                </span>
                <span className="text-xs text-gray-500 font-semibold mt-1 block">
                  Community Impact
                </span>
              </div>
            </div>

            {/* Key Pillars */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-start space-x-3">
                <Building2 className="w-5 h-5 text-[#09403A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    Proven Abuja Estates
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Delivering modern prototypes across Texas Residence (Lugbe 1)
                    and Marcus Polli Estate Extension (Gwarinpa).
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <HandCoins className="w-5 h-5 text-[#09403A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    Stress-Free Homeownership
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Flexible payment structures paired with direct mortgage
                    institution linkages tailored to your budget.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <ShieldCheck className="w-5 h-5 text-[#09403A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    Unwavering Fidelity
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Transparent delivery and strict adherence to every commitment
                    made to our clients.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-[#09403A] rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">
              Ready to Own Your Home Without Stress?
            </h3>
            <p className="text-gray-200 text-xs sm:text-sm leading-relaxed">
              Schedule an inspection of our Abuja estates or speak with our team
              about flexible payment plans and mortgage options.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact?subject=Schedule%20a%20Visit"
              className="bg-white text-[#09403A] font-bold px-5 py-3 rounded-xl text-xs hover:bg-gray-100 transition inline-flex items-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule a Visit</span>
            </Link>
            <Link
              href="/contact"
              className="border border-white/30 text-white font-bold px-5 py-3 rounded-xl text-xs hover:bg-white/10 transition inline-flex items-center space-x-2"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}