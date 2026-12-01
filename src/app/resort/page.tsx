'use client';

import { useState, useEffect, useMemo } from 'react';
import BookingModal from '../../components/BookingModal';
import { useStoreData } from '../../lib/useStoreData';
import { Product } from '../../lib/data';
import {
  Hotel,
  Star,
  Wifi,
  Utensils,
  Tv,
  ShieldCheck,
  CreditCard,
  Building,
  PhoneCall,
  Copy,
  Check,
  X,
  Sparkles,
  Users,
  GlassWater,
  Loader2,
} from 'lucide-react';

type AmenityFilterKey = 'all' | 'suites' | 'party' | 'events' | 'dining';

const AMENITY_FILTERS: {
  key: Exclude<AmenityFilterKey, 'all'>;
  label: string;
  icon: typeof Hotel;
  keywords: string[];
}[] = [
  {
    key: 'suites',
    label: 'VIP & VVIP Suites',
    icon: Hotel,
    keywords: ['suite', 'vip', 'vvip', 'room', 'chalet', 'accommodation', 'stay'],
  },
  {
    key: 'party',
    label: 'Open-Air Party Spaces',
    icon: GlassWater,
    keywords: ['party', 'open-air', 'open air', 'pool', 'garden', 'outdoor', 'lounge'],
  },
  {
    key: 'events',
    label: 'Event & Meeting Halls',
    icon: Users,
    keywords: ['event', 'meeting', 'hall', 'conference', 'banquet', 'seminar', 'corporate'],
  },
  {
    key: 'dining',
    label: 'Fine Lounge Dining',
    icon: Utensils,
    keywords: ['dining', 'restaurant', 'food', 'bar', 'grill', 'kitchen', 'menu'],
  },
];

export default function ResortPage() {
  // 1. Live synced data from Admin Portal (localStorage)
  const { products: localProducts, isLoaded: isStorageLoaded } = useStoreData();

  // 2. Optional remote database state (for API routes when active)
  const [apiProducts, setApiProducts] = useState<Product[]>([]);
  const [isApiLoading, setIsApiLoading] = useState<boolean>(false);

  // Interactive Amenity Filter State
  const [activeFilter, setActiveFilter] = useState<AmenityFilterKey>('all');

  // Modal and Payment States
  const [selectedRoom, setSelectedRoom] = useState<Product | null>(null);
  const [activePaymentModal, setActivePaymentModal] = useState<Product | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'spot'>('card');
  const [copied, setCopied] = useState<boolean>(false);

  /**
   * Fetch remote resort items from backend database if available.
   */
  useEffect(() => {
    let isMounted = true;

    async function fetchResortProducts() {
      try {
        setIsApiLoading(true);
        const response = await fetch('/api/products?category=resort', {
          cache: 'no-store',
        });
        if (isMounted && response.ok) {
          const dbProducts: Product[] = await response.json();
          if (Array.isArray(dbProducts)) {
            setApiProducts(dbProducts);
          }
        }
      } catch (error) {
        console.warn('Using local synced resort data (API unavailable):', error);
      } finally {
        if (isMounted) setIsApiLoading(false);
      }
    }

    fetchResortProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  // Merge remote API products with Admin Portal localStorage uploads (deduplicated by ID)
  const resortRooms = useMemo(() => {
    const map = new Map<string, Product>();

    apiProducts
      .filter((p) => !p.category || p.category.toLowerCase() === 'resort')
      .forEach((p) => map.set(p.id, p));

    localProducts
      .filter((p) => p.category?.toLowerCase() === 'resort')
      .forEach((p) => map.set(p.id, p));

    return Array.from(map.values());
  }, [apiProducts, localProducts]);

  // Filter resort listings based on the selected amenity button
  const filteredRooms = useMemo(() => {
    if (activeFilter === 'all') return resortRooms;

    const filterConfig = AMENITY_FILTERS.find((f) => f.key === activeFilter);
    if (!filterConfig) return resortRooms;

    return resortRooms.filter((room) => {
      const searchable = `${room.title ?? ''} ${room.description ?? ''} ${(room as unknown as { subCategory?: string; type?: string }).subCategory ?? ''} ${(room as unknown as { type?: string }).type ?? ''}`.toLowerCase();
      return filterConfig.keywords.some((keyword) => searchable.includes(keyword));
    });
  }, [resortRooms, activeFilter]);

  const isLoading = !isStorageLoaded && isApiLoading;

  const handleToggleFilter = (key: Exclude<AmenityFilterKey, 'all'>) => {
    setActiveFilter((prev) => (prev === key ? 'all' : key));
  };

  // Copy bank account utility
  const handleCopyAccount = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /**
   * Safe mapping adapter from Product -> ResortRoom required by BookingModal.
   */
  const formattedRoomForModal = selectedRoom
    ? {
        ...selectedRoom,
        name: selectedRoom.title,
        pricePerNight: selectedRoom.price.toString(),
        image: selectedRoom.images?.[0] || '/Ekason-logo.PNG',
        rating: selectedRoom.rating ?? 5,
      }
    : null;

  const activeFilterLabel =
    activeFilter === 'all'
      ? null
      : AMENITY_FILTERS.find((f) => f.key === activeFilter)?.label ?? null;

  return (
    <div className="bg-gray-50 flex flex-col">
      {/* Hero Banner */}
      <div className="bg-[#09403A] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#0E5E56]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-2 text-[#63DB00] font-bold text-xs uppercase tracking-widest mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Hospitality &amp; Entertainment Hub</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black mb-3">Ekason Resort &amp; Lounge</h1>
          <p className="text-gray-200 text-sm sm:text-base max-w-3xl font-light leading-relaxed">
            Luxury suites, top-tier lounge dining, VVIP spaces, open-air party grounds, executive meeting halls, and VIP entertainment tailored for your ultimate relaxation.
          </p>
        </div>
      </div>

      {/* Interactive Key Offerings Filter Bar */}
      <div className="bg-white border-b border-gray-200 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {AMENITY_FILTERS.map((item) => {
              const Icon = item.icon;
              const isSelected = activeFilter === item.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleToggleFilter(item.key)}
                  aria-pressed={isSelected}
                  className={`p-3 rounded-xl border transition flex items-center justify-center space-x-2 cursor-pointer ${
                    isSelected
                      ? 'bg-[#09403A] text-white border-[#09403A] shadow-sm'
                      : 'bg-gray-50 text-gray-800 border-gray-100 hover:border-[#09403A]/40 hover:bg-emerald-50/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#63DB00]' : 'text-[#09403A]'}`} />
                  <span className="text-xs font-bold">{item.label}</span>
                </button>
              );
            })}
          </div>

          {activeFilterLabel && (
            <div className="mt-3 flex items-center justify-between text-xs text-gray-600 px-1">
              <span>
                Showing <strong className="text-[#09403A]">{activeFilterLabel}</strong> ({filteredRooms.length}{' '}
                {filteredRooms.length === 1 ? 'listing' : 'listings'})
              </span>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="font-bold text-[#09403A] hover:underline cursor-pointer"
              >
                Show All Packages
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Suites & Amenities Listings Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-[#09403A] mb-3" />
            <p className="text-sm text-gray-500 font-medium">Syncing latest resort packages...</p>
          </div>
        ) : filteredRooms.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredRooms.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm flex flex-col sm:flex-row hover:shadow-md transition duration-300"
              >
                {/* Room Image */}
                <div className="w-full sm:w-1/2 h-64 sm:h-auto relative bg-gray-100">
                  {room.images && room.images.length > 0 ? (
                    <img
                      src={room.images[0]}
                      alt={room.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <Hotel className="w-12 h-12" />
                    </div>
                  )}
                </div>

                {/* Details & Info */}
                <div className="p-6 flex flex-col justify-between w-full sm:w-1/2">
                  <div>
                    <div className="flex items-center space-x-1 text-amber-500 mb-2">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-xs text-gray-500 font-semibold ml-1">5.0 VIP Experience</span>
                    </div>

                    <h3 className="font-bold text-xl text-gray-900 mb-2">{room.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">{room.description}</p>

                    <div className="flex items-center space-x-3 text-gray-400 mb-4">
                      <Wifi className="w-4 h-4" />
                      <Utensils className="w-4 h-4" />
                      <Tv className="w-4 h-4" />
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Pricing and Reservation Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 gap-2">
                    <span className="text-[#09403A] font-extrabold text-lg">
                      ₦{room.price.toLocaleString()}
                      <span className="text-xs text-gray-400 font-normal">/day</span>
                    </span>

                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => setSelectedRoom(room)}
                        className="border border-[#09403A] text-[#09403A] font-bold text-xs px-3 py-2 rounded-xl hover:bg-[#09403A]/5 transition"
                      >
                        Inquire
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActivePaymentModal(room);
                          setPaymentMethod('card');
                        }}
                        className="bg-[#63DB00] text-[#09403A] font-extrabold text-xs px-4 py-2 rounded-xl hover:brightness-105 shadow transition"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center max-w-md mx-auto my-12">
            <Hotel className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-gray-800">
              {activeFilterLabel
                ? `No "${activeFilterLabel}" Listings Found`
                : 'No Resort Packages Available'}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              {activeFilterLabel
                ? 'Try selecting another category or view all available resort packages.'
                : 'Check back shortly for new VIP suites and lounge bookings.'}
            </p>
            {activeFilterLabel && (
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="mt-4 bg-[#09403A] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#07302B] transition cursor-pointer"
              >
                Show All Packages
              </button>
            )}
          </div>
        )}
      </div>

      {/* Comprehensive Reservation & Direct Payment Modal */}
      {activePaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100">
            {/* Modal Header */}
            <div className="bg-[#09403A] text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-base">Confirm Reservation</h3>
                <p className="text-xs text-gray-300">{activePaymentModal.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePaymentModal(null)}
                className="p-1 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Total Summary */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex justify-between items-center">
                <span className="text-xs font-bold text-gray-600">Total Booking Rate:</span>
                <span className="text-[#09403A] font-black text-lg">
                  ₦{activePaymentModal.price.toLocaleString()} /day
                </span>
              </div>

              {/* Payment Method Tabs */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">Select Payment Method:</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition flex flex-col items-center justify-center space-y-1 ${
                      paymentMethod === 'card'
                        ? 'bg-[#09403A] text-white border-[#09403A]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Paystack Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transfer')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition flex flex-col items-center justify-center space-y-1 ${
                      paymentMethod === 'transfer'
                        ? 'bg-[#09403A] text-white border-[#09403A]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    <span>Bank Transfer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('spot')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition flex flex-col items-center justify-center space-y-1 ${
                      paymentMethod === 'spot'
                        ? 'bg-[#09403A] text-white border-[#09403A]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Pay on Spot</span>
                  </button>
                </div>
              </div>

              {/* TAB 1: Online Card Payment */}
              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Secure checkout powered by Paystack. Supports Visa, Mastercard, Verve, and Apple Pay.
                  </p>
                  <button
                    type="button"
                    onClick={() => alert('Launching Paystack Checkout Gateway...')}
                    className="w-full bg-[#63DB00] text-[#09403A] font-black py-3.5 rounded-xl shadow-lg hover:brightness-110 transition flex items-center justify-center space-x-2 text-sm"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Proceed to Paystack Online Checkout</span>
                  </button>
                </div>
              )}

              {/* TAB 2: Bank Transfer Details */}
              {paymentMethod === 'transfer' && (
                <div className="space-y-3 bg-emerald-50/60 p-4 rounded-xl border border-emerald-100">
                  <p className="text-xs text-gray-600 mb-2">
                    Transfer the total booking sum directly to our official corporate account:
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center py-1 border-b border-emerald-200/60">
                      <span className="text-gray-500">Bank Name:</span>
                      <span className="font-extrabold text-gray-900">Zenith Bank PLC</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-emerald-200/60">
                      <span className="text-gray-500">Account Name:</span>
                      <span className="font-extrabold text-gray-900">Ekason Resort &amp; Lounge Ltd</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span className="text-gray-500">Account Number:</span>
                      <div className="flex items-center space-x-2">
                        <span className="font-black text-[#09403A] text-sm">1012345678</span>
                        <button
                          type="button"
                          onClick={() => handleCopyAccount('1012345678')}
                          className="p-1 bg-white rounded border border-gray-200 hover:bg-gray-50 text-gray-600"
                        >
                          {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 pt-2 italic">
                    *After transfer, send proof of payment to booking@ekasongroup.com or call front desk.
                  </p>
                </div>
              )}

              {/* TAB 3: Pay on Spot Contact */}
              {paymentMethod === 'spot' && (
                <div className="space-y-4 bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Prefer paying upon arrival at the desk? Reserve your booking space directly via our line:
                  </p>
                  <div className="bg-white p-3 rounded-lg border border-gray-200 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Front Desk Hotline</p>
                      <p className="text-sm font-black text-[#09403A]">+234 800 352 7667</p>
                    </div>
                    <a
                      href="tel:+2348003527667"
                      className="bg-[#09403A] text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-[#07302B] transition"
                    >
                      Call Now
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal with Transformed Object */}
      <BookingModal room={formattedRoomForModal} onClose={() => setSelectedRoom(null)} />
    </div>
  );
}