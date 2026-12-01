'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, GraduationCap, Lightbulb, ShieldCheck, ArrowRight, Loader2, Sparkles } from 'lucide-react';

export interface FoundationItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  images?: string[];
  date?: string;
  category?: string;
  location?: string;
  impactGoal?: string;
  currentImpact?: string;
}

interface FoundationSectionProps {
  posts?: FoundationItem[];
  isLoading?: boolean;
}

export default function FoundationSection({ posts = [], isLoading = false }: FoundationSectionProps) {
  const defaultInitiatives = [
    {
      icon: GraduationCap,
      title: 'Youth Empowerment & Education',
      description: 'Providing full scholarships, skill acquisition programs, and tech bootcamps for underprivileged youth.',
    },
    {
      icon: Lightbulb,
      title: 'SME Support & Grants',
      description: 'Seed funding, mentorship, and business support packages for emerging African entrepreneurs.',
    },
    {
      icon: ShieldCheck,
      title: 'Community Welfare & Healthcare',
      description: 'Free medical outreach, clean water infrastructure, and sustainable community empowerment projects.',
    },
  ];

  return (
    <section className="py-16 bg-[#09403A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center space-x-1.5 bg-[#63DB00]/10 text-[#63DB00] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-[#63DB00]/20 mb-3">
            <Heart className="w-3.5 h-3.5 fill-[#63DB00]" />
            <span>Ekason Foundation</span>
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight">Giving Back to Our Communities</h2>
          <p className="text-gray-300 text-sm mt-3 leading-relaxed">
            A dedicated corporate social responsibility initiative focused on sustainable human development and community upliftment.
          </p>
        </div>

        {/* Dynamic Database / Admin Items vs Default Pillars */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-[#63DB00]" />
          </div>
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => {
              const coverImage = post.image || post.images?.[0];
              return (
                <Link
                  key={post.id}
                  href="/foundation"
                  className="group bg-[#0E5E56]/40 hover:bg-[#0E5E56] border border-white/10 hover:border-[#63DB00]/50 rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between cursor-pointer shadow-lg"
                >
                  <div>
                    {coverImage ? (
                      <div className="relative h-44 w-full rounded-xl overflow-hidden mb-5 border border-white/10 bg-black/30">
                        <img
                          src={coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-[#63DB00]/10 border border-[#63DB00]/20 flex items-center justify-center mb-5 group-hover:bg-[#63DB00] transition duration-300">
                        <Sparkles className="w-6 h-6 text-[#63DB00] group-hover:text-[#09403A] transition duration-300" />
                      </div>
                    )}

                    <h3 className="font-bold text-lg text-white mb-2 group-hover:text-[#63DB00] transition">
                      {post.title}
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed mb-4 line-clamp-3">
                      {post.description}
                    </p>

                    {(post.currentImpact || post.impactGoal) && (
                      <div className="mb-4 rounded-xl bg-black/25 border border-white/10 p-3 text-[11px] space-y-1">
                        {post.currentImpact && (
                          <p className="text-[#63DB00] font-semibold">
                            Impact: {post.currentImpact}
                          </p>
                        )}
                        {post.impactGoal && (
                          <p className="text-gray-300">
                            Goal: {post.impactGoal}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="flex items-center space-x-2 text-xs font-bold text-[#63DB00]">
                      <span>Read Update</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition duration-300" />
                    </span>
                    {post.date && (
                      <span className="text-[10px] text-gray-400 font-semibold">{post.date}</span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {defaultInitiatives.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={index}
                  href="/foundation"
                  className="group bg-[#0E5E56]/40 hover:bg-[#0E5E56] border border-white/10 hover:border-[#63DB00]/50 rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between cursor-pointer shadow-lg"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#63DB00]/10 border border-[#63DB00]/20 flex items-center justify-center mb-5 group-hover:bg-[#63DB00] transition duration-300">
                      <Icon className="w-6 h-6 text-[#63DB00] group-hover:text-[#09403A] transition duration-300" />
                    </div>
                    <h3 className="font-bold text-lg text-white mb-2 group-hover:text-[#63DB00] transition">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 text-xs font-bold text-[#63DB00]">
                    <span>Explore Initiative</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition duration-300" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}