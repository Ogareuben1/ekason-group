'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import FoundationSection, { type FoundationItem } from '../components/FoundationSection';
import InquiryModal from '../components/InquiryModal';
import BookingModal from '../components/BookingModal';
import { useStoreData } from '../lib/useStoreData';
import {
  Product,
  BreakingNews,
  Property,
  ResortRoom,
} from '../lib/data';
import { ArrowRight, Building2, Hotel, Megaphone, Sparkles, Tag, Loader2 } from 'lucide-react';

/**
 * Helper function for unbiased array shuffling using the Fisher-Yates algorithm.
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function normalizeCategory(category?: string): string {
  return (category ?? '').trim().toLowerCase().replace(/_/g, '-');
}

export default function Home() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<ResortRoom | null>(null);

  // 1. Live synced data from Admin Portal (localStorage)
  const { products: localProducts, breakingNews: localNews, isLoaded: isStorageLoaded } = useStoreData();

  // 2. Optional remote database states (for API routes when active)
  const [apiProducts, setApiProducts] = useState<Product[]>([]);
  const [apiNews, setApiNews] = useState<BreakingNews[]>([]);
  const [isApiLoading, setIsApiLoading] = useState<boolean>(false);

  // Fetch from backend API if endpoints are available
  useEffect(() => {
    let isMounted = true;

    async function fetchAllDataFromBackend() {
      try {
        setIsApiLoading(true);

        const [productsResponse, newsResponse] = await Promise.allSettled([
          fetch('/api/products', { cache: 'no-store' }),
          fetch('/api/news', { cache: 'no-store' }),
        ]);

        if (
          isMounted &&
          productsResponse.status === 'fulfilled' &&
          productsResponse.value.ok
        ) {
          const dbProducts: Product[] = await productsResponse.value.json();
          if (Array.isArray(dbProducts)) {
            setApiProducts(dbProducts);
          }
        }

        if (
          isMounted &&
          newsResponse.status === 'fulfilled' &&
          newsResponse.value.ok
        ) {
          const dbNews: BreakingNews[] = await newsResponse.value.json();
          if (Array.isArray(dbNews)) {
            setApiNews(dbNews);
          }
        }
      } catch (error) {
        console.warn('Using local synced data (API unavailable):', error);
      } finally {
        if (isMounted) setIsApiLoading(false);
      }
    }

    fetchAllDataFromBackend();

    const interval = setInterval(fetchAllDataFromBackend, 600000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Merge local Admin Portal uploads with any remote API items (deduplicated by ID)
  const mergedProducts = useMemo(() => {
    const map = new Map<string, Product>();
    apiProducts.forEach((p) => map.set(p.id, p));
    localProducts.forEach((p) => map.set(p.id, p)); // Admin local uploads take priority
    return Array.from(map.values());
  }, [apiProducts, localProducts]);

  const mergedNews = useMemo(() => {
    const map = new Map<string, BreakingNews>();
    apiNews.forEach((n) => map.set(n.id, n));
    localNews.forEach((n) => map.set(n.id, n));
    return Array.from(map.values());
  }, [apiNews, localNews]);

  // Derived Homepage Section Lists
  const realEstateProducts = useMemo(() => {
    const filtered = mergedProducts.filter(
      (p) => normalizeCategory(p.category) === 'real-estate'
    );
    if (filtered.length <= 5) return filtered;
    const [latest, ...rest] = filtered;
    return [latest, ...shuffleArray(rest).slice(0, 4)];
  }, [mergedProducts]);

  const resortProducts = useMemo(() => {
    const filtered = mergedProducts.filter(
      (p) => normalizeCategory(p.category) === 'resort'
    );
    if (filtered.length <= 5) return filtered;
    const [latest, ...rest] = filtered;
    return [latest, ...shuffleArray(rest).slice(0, 4)];
  }, [mergedProducts]);

  const foundationPosts = useMemo<FoundationItem[]>(() => {
    const filtered = mergedProducts.filter((p) => {
      const cat = normalizeCategory(p.category);
      return cat === 'philanthropy' || cat === 'foundation';
    });

    const ordered =
      filtered.length <= 5
        ? filtered
        : [filtered[0], ...shuffleArray(filtered.slice(1)).slice(0, 4)];

    return ordered.map((item) => {
      const productWithLegacyImage = item as Product & { image?: string };
      return {
        id: item.id,
        title: item.title,
        description: item.description,
        image: item.images?.[0] || productWithLegacyImage.image || '/Ekason-logo.PNG',
        category: item.category,
        location: item.location,
        impactGoal: item.impactGoal,
        currentImpact: item.currentImpact,
      };
    });
  }, [mergedProducts]);

  const breakingAnnouncement = useMemo(() => {
    if (!mergedNews.length) return null;
    return mergedNews.find((n) => n.isActive || n.isBreaking) || mergedNews[0] || null;
  }, [mergedNews]);

  const isLoading = !isStorageLoaded && isApiLoading;

  return (
    <div className="bg-gray-50 flex flex-col">
      {/* Hero Section Split Layout */}
      <section className="bg-[#09403A] text-white py-12 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#0E5E56]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-white p-0.5 shrink-0 shadow-md">
                <img
                  src="/Ekason-logo.PNG"
                  alt="Ekason Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="inline-block bg-white/10 text-[#63DB00] text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full border border-white/10">
                Excellence Across Sectors
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Building Infrastructure, <br />
              <span className="text-[#63DB00]">Elevating Hospitality &amp; Lives</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-200 max-w-xl font-light leading-relaxed">
              Ekason Group delivers high-value real estate investments, luxury resort and lounge experiences, and sustainable philanthropic initiatives.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/real-estate"
                className="bg-[#63DB00] text-[#09403A] font-extrabold px-7 py-3.5 rounded-xl shadow-lg hover:brightness-110 transition flex items-center justify-center space-x-2 text-sm"
              >
                <span>Explore Real Estate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/resort"
                className="bg-white/10 text-white font-bold px-7 py-3.5 rounded-xl border border-white/20 hover:bg-white/20 transition flex items-center justify-center text-sm"
              >
                Book Resort Stay
              </Link>
            </div>
          </div>

          {/* Hero Promo Box (Breaking Announcement) */}
          <div className="lg:col-span-5">
            {breakingAnnouncement ? (
              <div className="bg-gradient-to-br from-[#0E5E56] to-[#07302B] border border-white/15 rounded-2xl p-5 shadow-2xl relative overflow-hidden group">
                <div className="flex justify-between items-center mb-3 relative z-20">
                  <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full flex items-center space-x-1 shadow-md animate-pulse">
                    <Megaphone className="w-3.5 h-3.5" />
                    <span>Breaking Offer</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#63DB00] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                    Limited Time Promo
                  </span>
                </div>

                <div className="relative h-48 sm:h-56 w-full rounded-xl overflow-hidden mb-4 border border-white/10 bg-black/40">
                  <img
                    src={
                      breakingAnnouncement.image ||
                      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
                    }
                    alt={breakingAnnouncement.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>

                <h3 className="font-extrabold text-lg sm:text-xl text-white mb-2 leading-snug">
                  {breakingAnnouncement.title}
                </h3>

                <p className="text-xs text-gray-300 line-clamp-2 mb-4 leading-relaxed">
                  {breakingAnnouncement.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-[11px] text-gray-400 font-semibold">
                    Valid:{' '}
                    {breakingAnnouncement.startDate
                      ? new Date(breakingAnnouncement.startDate).toLocaleDateString()
                      : 'Active'}{' '}
                    —{' '}
                    {breakingAnnouncement.endDate
                      ? new Date(breakingAnnouncement.endDate).toLocaleDateString()
                      : 'Ongoing'}
                  </span>
                  <Link
                    href={breakingAnnouncement.linkUrl || '/real-estate'}
                    className="bg-[#63DB00] text-[#09403A] text-xs font-black px-4 py-2 rounded-lg hover:brightness-110 transition flex items-center space-x-1"
                  >
                    <span>Claim Promo</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-[#0E5E56]/40 border border-white/10 p-8 rounded-2xl text-center">
                <Megaphone className="w-8 h-8 text-[#63DB00] mx-auto mb-2" />
                <p className="text-xs text-gray-300">Stay tuned for upcoming news &amp; grand promos!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Real Estate Section */}
      <section id="real-estate" className="scroll-mt-20 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#09403A] flex items-center space-x-2">
              <Building2 className="w-7 h-7 text-[#09403A]" />
              <span>Real Estate Portfolio</span>
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Featured luxury developments &amp; investments (Live Postings)
            </p>
          </div>
          <Link
            href="/real-estate"
            className="text-xs font-bold text-[#09403A] hover:underline flex items-center space-x-1"
          >
            <span>View All Properties</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-[#09403A]" />
          </div>
        ) : realEstateProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {realEstateProducts.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                    <img
                      src={property.images?.[0] || '/Ekason-logo.PNG'}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                    {property.discountPrice && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-md flex items-center space-x-1">
                        <Tag className="w-3 h-3" />
                        <span>Discounted</span>
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <span className="inline-block bg-[#09403A]/10 text-[#09403A] text-[11px] font-bold px-2.5 py-0.5 rounded mb-2">
                      {property.listingType?.toLowerCase() === 'rent' ? 'For Rent' : 'For Sale'}
                    </span>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{property.title}</h3>
                    <p className="text-gray-500 text-xs mb-3">
                      {property.location ?? 'Location on request'}
                    </p>
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {property.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center justify-between border-t border-gray-100 mt-4">
                  <span className="text-[#09403A] font-black text-base">
                    ₦{property.price?.toLocaleString()}
                  </span>
                  <button
                    onClick={() => setSelectedProperty(property as unknown as Property)}
                    className="bg-[#09403A] text-white text-xs px-4 py-2 rounded-xl font-bold hover:bg-[#07302B] transition"
                  >
                    Inquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-8 text-sm">
            No real estate listings available right now.
          </p>
        )}
      </section>

      {/* Resort & Hospitality Section */}
      <section id="resort" className="scroll-mt-20 py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#09403A] flex items-center space-x-2">
                <Hotel className="w-7 h-7 text-[#63DB00]" />
                <span>Ekason Resort &amp; Lounge</span>
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Experience luxury, relaxation, and exclusive VIP accommodation.
              </p>
            </div>
            <Link
              href="/resort"
              className="text-xs font-bold text-[#09403A] hover:underline flex items-center space-x-1"
            >
              <span>View All Suites</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-[#09403A]" />
            </div>
          ) : resortProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {resortProducts.map((room) => (
                <div
                  key={room.id}
                  className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 flex flex-col sm:flex-row"
                >
                  <div className="w-full sm:w-1/2 h-52 sm:h-auto relative bg-gray-100">
                    <img
                      src={room.images?.[0] || '/Ekason-logo.PNG'}
                      alt={room.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between w-full sm:w-1/2">
                    <div>
                      <span className="text-[10px] font-extrabold text-[#09403A] bg-[#63DB00] px-2.5 py-1 rounded-md uppercase tracking-wider">
                        ★ {room.rating ? room.rating.toFixed(1) : '4.9'} VIP Suite
                      </span>
                      <h3 className="font-bold text-lg text-gray-900 mt-3 mb-1">{room.title}</h3>
                      <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">
                        {room.description}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center justify-between pt-3 border-t border-gray-200">
                      <span className="text-[#09403A] font-extrabold text-base">
                        ₦{room.price?.toLocaleString()}
                        <span className="text-xs text-gray-400 font-normal">/night</span>
                      </span>
                      <button
                        onClick={() => setSelectedRoom(room as unknown as ResortRoom)}
                        className="bg-[#63DB00] text-[#09403A] font-extrabold text-xs px-4 py-2 rounded-xl hover:brightness-105 shadow transition"
                      >
                        Reserve Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400 py-8 text-sm">
              No resort listings available right now.
            </p>
          )}
        </div>
      </section>

      {/* Foundation Section (Synced with Admin Philanthropy Uploads) */}
      <div id="foundation" className="scroll-mt-20">
        <FoundationSection posts={foundationPosts} isLoading={isLoading} />
      </div>

      {/* Modals */}
      <InquiryModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
      <BookingModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </div>
  );
}