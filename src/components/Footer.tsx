"use client";

import Image from "next/image";
import Link from "next/link";
import { FOOTER_CONTACT } from "@/lib/data";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-brand-teal bg-brand-teal-dark py-12 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/Ekason-logo.PNG"
                alt="Ekason Group Logo"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover"
                style={{ width: "36px", height: "36px" }}
              />
              <span className="text-xl font-black uppercase text-white">
                Ekason Group
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-gray-400">
              Leading multi-sector enterprise in luxury real estate, boutique
              resort hospitality, and community empowerment initiatives.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold uppercase text-brand-green">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/#real-estate" className="transition hover:text-white">
                  Real Estate
                </Link>
              </li>
              <li>
                <Link href="/#resort" className="transition hover:text-white">
                  Resort &amp; Lounge
                </Link>
              </li>
              <li>
                <Link href="/#foundation" className="transition hover:text-white">
                  Ekason Foundation
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/admin" className="transition hover:text-white">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold uppercase text-brand-green">
              Contact Information
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center space-x-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-brand-green" />
                <span>{FOOTER_CONTACT.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-brand-green" />
                <span>{FOOTER_CONTACT.email}</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                <span>{FOOTER_CONTACT.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold uppercase text-brand-green">
              Follow Us
            </h4>
            <div className="flex space-x-3">
              {/* Facebook */}
              <a
                href={FOOTER_CONTACT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ekason Group on Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-green hover:text-brand-teal"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={FOOTER_CONTACT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ekason Group on Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-green hover:text-brand-teal"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href={FOOTER_CONTACT.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ekason Group on YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-green hover:text-brand-teal"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href={FOOTER_CONTACT.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ekason Group on TikTok"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-green hover:text-brand-teal"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.57-1.31 1.56-1.3 2.56.01.8.36 1.58.97 2.11.75.66 1.8.88 2.77.67 1.01-.2 1.89-.9 2.27-1.85.27-.67.36-1.41.35-2.13V.02z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-xs text-gray-400">
          © 2026 Ekason Group. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}