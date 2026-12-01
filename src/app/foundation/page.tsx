'use client';

import { useState, useEffect, useMemo } from 'react';
import { useStoreData } from '../../lib/useStoreData';
import { Product } from '../../lib/data';
import {
  Heart,
  Droplet,
  GraduationCap,
  Users,
  CheckCircle2,
  CreditCard,
  Building,
  PhoneCall,
  Copy,
  Check,
  X,
  Image as ImageIcon,
  Loader2,
} from 'lucide-react';

export default function FoundationPage() {
  // 1. Live synced data from Admin Portal (localStorage)
  const { products: localProducts, isLoaded: isStorageLoaded } = useStoreData();

  // 2. Optional remote database state (for API routes when active)
  const [apiProducts, setApiProducts] = useState<Product[]>([]);
  const [isApiLoading, setIsApiLoading] = useState<boolean>(false);

  // Donation Modal & Selection States
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [selectedInitiative, setSelectedInitiative] = useState<string | null>(null);
  const [donationAmount, setDonationAmount] = useState<number>(25000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'contact'>('card');
  const [copied, setCopied] = useState(false);

  /**
   * Fetch remote philanthropy/foundation initiatives from backend API if available.
   */
  useEffect(() => {
    let isMounted = true;

    async function fetchFoundationProducts() {
      try {
        setIsApiLoading(true);
        const response = await fetch('/api/products?category=philanthropy', {
          cache: 'no-store',
        });
        if (isMounted && response.ok) {
          const dbProducts: Product[] = await response.json();
          if (Array.isArray(dbProducts)) {
            setApiProducts(dbProducts);
          }
        }
      } catch (error) {
        console.warn('Using local synced foundation data (API unavailable):', error);
      } finally {
        if (isMounted) setIsApiLoading(false);
      }
    }

    fetchFoundationProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  // Merge remote API products with Admin Portal localStorage uploads (deduplicated by ID)
  const dynamicPhilanthropyItems = useMemo(() => {
    const map = new Map<string, Product>();

    const isPhilanthropy = (p: Product) => {
      const cat = (p.category ?? '').trim().toLowerCase().replace(/_/g, '-');
      return !cat || cat === 'philanthropy' || cat === 'foundation';
    };

    apiProducts.filter(isPhilanthropy).forEach((p) => map.set(p.id, p));
    localProducts.filter(isPhilanthropy).forEach((p) => map.set(p.id, p));

    return Array.from(map.values());
  }, [apiProducts, localProducts]);

  const isLoading = !isStorageLoaded && isApiLoading;

  // Static core pillars mapping
  const staticInitiatives = [
    {
      id: 'clean-water',
      icon: Droplet,
      title: 'Clean Water Initiative',
      description:
        'Constructed 50+ solar-powered water boreholes across rural communities, delivering clean drinking water to over 100,000 households.',
      impact: '50+ Boreholes Built',
      image:
        'https://images.unsplash.com/photo-1578357078586-491adf1aa5ba?auto=format&fit=crop&q=80&w=1000',
      caption: 'Rural African community members and children gathering around a clean water borehole tap.',
    },
    {
      id: 'education-grants',
      icon: GraduationCap,
      title: 'Youth Education Grants',
      description:
        'Full university scholarships awarded to over 200 underprivileged scholars across STEM and humanities fields.',
      impact: '200+ Scholars Funded',
      image:
        'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1000',
      caption: 'Black African school children happily studying together outside renovated classrooms.',
    },
    {
      id: 'community-empowerment',
      icon: Users,
      title: 'Community Empowerment',
      description:
        'Providing seed capital micro-grants and intensive vocational training programs for local women and youth entrepreneurs.',
      impact: '₦50M+ Granted',
      image:
        'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=1000',
      caption: 'Local African women entrepreneurs receiving micro-grants and vocational equipment.',
    },
  ];

  // Authentic African Charity Outreach Gallery
  const galleryOutreach = [
    {
      url: 'https://images.unsplash.com/photo-1526976668912-1a811878dd37?auto=format&fit=crop&q=80&w=600',
      title: 'Community Health Outreach',
      desc: 'Free primary healthcare & diagnostic clinics for rural African families.',
    },
    {
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600',
      title: 'Youth Skill Acquisition',
      desc: 'Vocational workshops empowering local youth with technical expertise.',
    },
    {
      url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=600',
      title: 'Rural Relief Distribution',
      desc: 'Emergency food packages and essential items delivered to vulnerable households.',
    },
  ];

  const handleCopyAccount = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const finalDonationValue = customAmount ? parseFloat(customAmount) || 0 : donationAmount;

  return (
    <div className="bg-gray-50 flex flex-col">
      {/* Hero Header */}
      <div className="bg-[#09403A] text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-[#0E5E56]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 text-[#63DB00] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <Heart className="w-4 h-4 fill-current text-red-500" />
            <span>Ekason Empowerment Foundation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black mb-4">Empowering African Communities</h1>
          <p className="text-gray-200 text-base max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Giving back is at the core of our corporate ethos. We create sustainable social impact through clean water boreholes, youth education, and economic grants for African families.
          </p>

          <button
            onClick={() => {
              setSelectedInitiative('General Foundation Fund');
              setIsDonateOpen(true);
            }}
            className="bg-[#63DB00] text-[#09403A] font-extrabold text-sm px-8 py-3.5 rounded-xl shadow-lg hover:brightness-110 transition inline-flex items-center space-x-2"
          >
            <Heart className="w-4 h-4 fill-current text-[#09403A]" />
            <span>Support Our Cause / Donate Now</span>
          </button>
        </div>
      </div>

      {/* Core Initiatives Grid & Dynamic Campaigns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-12">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-black text-gray-900 mb-2">Our Key Impact Pillars</h2>
          <p className="text-xs text-gray-500">
            Transforming lives across rural communities through sustainable social initiatives.
          </p>

          {isLoading && (
            <div className="flex items-center justify-center mt-4 text-gray-500 space-x-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#09403A]" />
              <span className="text-xs font-medium">Syncing active community projects...</span>
            </div>
          )}
        </div>

        {/* Static Featured Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {staticInitiatives.map((item) => {
            const Icon = item.icon;
            return (
              <div
                id={item.id}
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition duration-300"
              >
                <div>
                  <div className="relative h-60 w-full bg-gray-200">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 bg-[#09403A] text-white p-2 rounded-xl shadow-md">
                      <Icon className="w-5 h-5 text-[#63DB00]" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-bold text-xl text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-xs leading-relaxed mb-4">{item.description}</p>
                    <p className="text-[11px] text-gray-600 italic bg-emerald-50/60 p-2.5 rounded-lg border border-emerald-100">
                      "{item.caption}"
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-gray-100 mt-4 flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 text-xs font-extrabold text-[#09403A]">
                    <CheckCircle2 className="w-4 h-4 text-[#63DB00]" />
                    <span>{item.impact}</span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedInitiative(item.title);
                      setIsDonateOpen(true);
                    }}
                    className="text-xs bg-[#09403A]/10 text-[#09403A] hover:bg-[#09403A] hover:text-white px-3.5 py-2 rounded-xl font-bold transition"
                  >
                    Donate to Project
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Admin & Database Initiatives Section */}
        {dynamicPhilanthropyItems.length > 0 && (
          <div className="pt-8 border-t border-gray-200">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900">Active Community Campaigns</h3>
              <p className="text-xs text-gray-500">
                Newly posted outreach programs, grants, and scholarships requiring active social backing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {dynamicPhilanthropyItems.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition duration-300"
                >
                  <div>
                    <div className="relative h-60 w-full bg-gray-100">
                      <img
                        src={project.images?.[0] || '/Ekason-logo.PNG'}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3 bg-[#09403A] text-white p-2 rounded-xl shadow-md">
                        <Heart className="w-5 h-5 text-[#63DB00]" />
                      </div>
                    </div>

                    <div className="p-6">
                      <h4 className="font-bold text-xl text-gray-900 mb-2">{project.title}</h4>
                      <p className="text-gray-600 text-xs leading-relaxed mb-4">
                        {project.description}
                      </p>
                      {project.currentImpact && (
                        <p className="text-[11px] text-gray-600 italic bg-emerald-50/60 p-2.5 rounded-lg border border-emerald-100">
                          &ldquo;Target Impact Goal: {project.currentImpact}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-gray-100 mt-4 flex items-center justify-between">
                    <span className="text-[#09403A] font-extrabold text-sm">
                      {project.price > 0
                        ? `Target: ₦${project.price.toLocaleString()}`
                        : 'Community Outreach'}
                    </span>

                    <button
                      onClick={() => {
                        setSelectedInitiative(project.title);
                        setIsDonateOpen(true);
                      }}
                      className="text-xs bg-[#63DB00] text-[#09403A] hover:brightness-105 px-3.5 py-2 rounded-xl font-extrabold transition shadow-sm"
                    >
                      Back Campaign
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Charity Outreach Photo Gallery */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex items-center space-x-2 mb-6">
            <ImageIcon className="w-5 h-5 text-[#09403A]" />
            <h3 className="text-xl font-bold text-gray-900">Charity Outreach Moments</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryOutreach.map((outreach, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm"
              >
                <div className="h-48 w-full bg-gray-100">
                  <img
                    src={outreach.url}
                    alt={outreach.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-sm text-gray-900">{outreach.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{outreach.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Donation Modal with Payment Gateways */}
      {isDonateOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100">
            {/* Modal Header */}
            <div className="bg-[#09403A] text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-base">Make a Foundation Donation</h3>
                <p className="text-xs text-gray-300">
                  {selectedInitiative || 'General Community Fund'}
                </p>
              </div>
              <button
                onClick={() => setIsDonateOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Preset Donation Amounts */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Select Amount (₦):
                </label>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[10000, 25000, 50000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => {
                        setDonationAmount(amt);
                        setCustomAmount('');
                      }}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                        donationAmount === amt && !customAmount
                          ? 'bg-[#09403A] text-white border-[#09403A]'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      ₦{amt.toLocaleString()}
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  placeholder="Or enter custom amount in ₦..."
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#09403A]"
                />
              </div>

              {/* Total Donation Summary */}
              <div className="bg-emerald-50/60 p-3.5 rounded-xl border border-emerald-100 flex justify-between items-center">
                <span className="text-xs font-bold text-gray-600">Your Donation Amount:</span>
                <span className="text-[#09403A] font-black text-lg">
                  ₦{finalDonationValue.toLocaleString()}
                </span>
              </div>

              {/* Payment Method Tabs */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Select Payment Method:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition flex flex-col items-center justify-center space-y-1 ${
                      paymentMethod === 'card'
                        ? 'bg-[#09403A] text-white border-[#09403A]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Paystack Card</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('transfer')}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition flex flex-col items-center justify-center space-y-1 ${
                      paymentMethod === 'transfer'
                        ? 'bg-[#09403A] text-white border-[#09403A]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    <span>Bank Transfer</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('contact')}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition flex flex-col items-center justify-center space-y-1 ${
                      paymentMethod === 'contact'
                        ? 'bg-[#09403A] text-white border-[#09403A]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Direct Wire</span>
                  </button>
                </div>
              </div>

              {/* CARD METHOD */}
              {paymentMethod === 'card' && (
                <button
                  onClick={() =>
                    alert(`Redirecting to Paystack Gateway for ₦${finalDonationValue.toLocaleString()}...`)
                  }
                  className="w-full bg-[#63DB00] text-[#09403A] font-black py-3.5 rounded-xl shadow-lg hover:brightness-110 transition flex items-center justify-center space-x-2 text-sm"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Donate ₦{finalDonationValue.toLocaleString()} via Paystack</span>
                </button>
              )}

              {/* TRANSFER METHOD */}
              {paymentMethod === 'transfer' && (
                <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs">
                  <div className="flex justify-between items-center py-1 border-b border-gray-200">
                    <span className="text-gray-500">Bank:</span>
                    <span className="font-bold text-gray-900">First Bank of Nigeria</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-gray-200">
                    <span className="text-gray-500">Account Name:</span>
                    <span className="font-bold text-gray-900">Ekason Empowerment Foundation</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-gray-500">Account Number:</span>
                    <div className="flex items-center space-x-2">
                      <span className="font-black text-[#09403A] text-sm">2039876543</span>
                      <button
                        onClick={() => handleCopyAccount('2039876543')}
                        className="p-1 bg-white rounded border border-gray-200 hover:bg-gray-100"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-green-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* DIRECT CONTACT METHOD */}
              {paymentMethod === 'contact' && (
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2 text-xs">
                  <p className="text-gray-600">
                    For corporate grants, equipment donations, or wire transfers:
                  </p>
                  <p className="font-extrabold text-[#09403A]">foundation@ekasongroup.com</p>
                  <p className="font-bold text-gray-800">+234 800 352 7667</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}