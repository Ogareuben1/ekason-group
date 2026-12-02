'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Building, Home, Heart, Shield, Info, Phone } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Helper function to check if a route is active
  const isActive = (path: string) => pathname === path;

  // Show Admin Portal access only on /giovanni (and nested /giovanni/* routes)
  const showGiovanniAdminLink =
    pathname === '/giovanni' || pathname?.startsWith('/giovanni/');

  const navLinks = [
    {
      name: 'Real Estate',
      href: '/real-estate',
      icon: Building,
      iconColor: 'text-[#09403A]',
    },
    {
      name: 'Resort & Lounge',
      href: '/resort',
      icon: Home,
      iconColor: 'text-[#63DB00]',
    },
    {
      name: 'Foundation',
      href: '/foundation',
      icon: Heart,
      iconColor: 'text-red-500',
    },
    {
      name: 'About Us',
      href: '/about',
      icon: Info,
      iconColor: 'text-gray-500',
    },
    {
      name: 'Contact Us',
      href: '/contact',
      icon: Phone,
      iconColor: 'text-gray-500',
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-white p-0.5 group-hover:scale-105 transition-transform">
              <Image
                src="/Ekason-logo.PNG"
                alt="Ekason Group Logo"
                fill
                sizes="(max-width: 768px) 100vw, 44px"
                className="object-contain"
                priority
              />
            </div>
            <div>
              <span className="text-xl font-black tracking-wider text-[#09403A] uppercase block leading-none">
                Ekason Group
              </span>
              <span className="text-[10px] text-gray-500 font-medium tracking-widest block uppercase mt-1">
                Real Estate • Hospitality • Philanthropy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-2 text-sm font-semibold">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 ${
                    active
                      ? 'bg-[#09403A] text-white shadow-sm font-bold'
                      : 'text-gray-700 hover:text-[#09403A] hover:bg-gray-50'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      active ? 'text-[#63DB00]' : link.iconColor
                    }`}
                  />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button (Visible only on /giovanni) */}
          {showGiovanniAdminLink && (
            <div className="hidden md:flex items-center space-x-4">
              <Link
                href="/giovanni"
                className={`px-4 py-2 rounded-xl text-sm font-bold transition shadow flex items-center space-x-1.5 ${
                  isActive('/giovanni')
                    ? 'bg-[#63DB00] text-[#09403A] ring-2 ring-[#09403A]'
                    : 'bg-[#09403A] text-white hover:bg-[#07302B]'
                }`}
              >
                <Shield
                  className={`w-4 h-4 ${
                    isActive('/giovanni') ? 'text-[#09403A]' : 'text-[#63DB00]'
                  }`}
                />
                <span>Admin Portal</span>
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 focus:outline-none p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 space-y-2 shadow-lg">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? 'bg-[#09403A] text-white font-bold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    active ? 'text-[#63DB00]' : link.iconColor
                  }`}
                />
                <span>{link.name}</span>
              </Link>
            );
          })}

          {/* Mobile Admin Link (Visible only on /giovanni) */}
          {showGiovanniAdminLink && (
            <Link
              href="/giovanni"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl text-sm font-bold transition ${
                isActive('/giovanni')
                  ? 'bg-[#63DB00] text-[#09403A]'
                  : 'bg-[#09403A]/10 text-[#09403A]'
              }`}
            >
              <Shield className="w-4 h-4 text-[#63DB00]" />
              <span>Admin Portal</span>
            </Link>
          )}
        </div>
      )}
    </header>
  );
}