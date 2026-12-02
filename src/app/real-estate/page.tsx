'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import InquiryModal from '../../components/InquiryModal';
import CheckoutPaymentSection from '../../components/CheckoutPaymentSection';
import { useStoreData } from '../../lib/useStoreData';
import { Product, Property } from '../../lib/data';
import {
  Building2,
  Search,
  Filter,
  Tag,
  MapPin,
  ArrowUpDown,
  ShoppingCart,
  X,
  Trash2,
  Loader2,
} from 'lucide-react';

function RealEstateContent() {
  const searchParams = useSearchParams();
  const preselectedItemId = searchParams.get('item');

  // 1. Live synced data from Admin Portal (localStorage)
  const { products: localProducts, isLoaded: isStorageLoaded } = useStoreData();

  // 2. Optional remote database state (for Render API routes when active)
  const [apiProducts, setApiProducts] = useState<Product[]>([]);
  const [isApiLoading, setIsApiLoading] = useState(false);

  const [selectedProperty, setSelectedProperty] = useState<Property | Product | null>(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Cart State for purchases
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [handledDeepLink, setHandledDeepLink] = useState(false);

  // Fetch remote real-estate products from the backend API if available
  useEffect(() => {
    let isMounted = true;

    async function fetchRealEstateProducts() {
      try {
        setIsApiLoading(true);
        const res = await fetch('/api/products?category=real-estate', {
          cache: 'no-store',
        });
        if (isMounted && res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            setApiProducts(data);
          }
        }
      } catch (error) {
        console.warn('Using local synced real estate data (API unavailable):', error);
      } finally {
        if (isMounted) setIsApiLoading(false);
      }
    }

    fetchRealEstateProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  // Merge remote API products with Admin Portal localStorage uploads (deduplicated by ID)
  const mergedRealEstateProducts = useMemo(() => {
    const map = new Map<string, Product>();

    const isRealEstate = (p: Product) =>
      !p.category ||
      p.category.toLowerCase() === 'real-estate' ||
      p.category.toLowerCase() === 'real_estate';

    apiProducts.filter(isRealEstate).forEach((p) => map.set(p.id, p));
    localProducts.filter(isRealEstate).forEach((p) => map.set(p.id, p));

    return Array.from(map.values());
  }, [apiProducts, localProducts]);

  // Auto-add & open checkout drawer if navigated with ?item=<id> from Homepage
  useEffect(() => {
    if (
      !handledDeepLink &&
      preselectedItemId &&
      mergedRealEstateProducts.length > 0
    ) {
      const target = mergedRealEstateProducts.find(
        (p) => p.id === preselectedItemId
      );
      if (target) {
        setCart((prev) =>
          prev.some((item) => item.id === target.id) ? prev : [...prev, target]
        );
        setIsCartOpen(true);
        setHandledDeepLink(true);
      }
    }
  }, [preselectedItemId, mergedRealEstateProducts, handledDeepLink]);

  // Extract unique locations dynamically from merged products
  const uniqueLocations = useMemo(() => {
    const locations = mergedRealEstateProducts
      .filter((p) => p.location)
      .map((p) => p.location as string);
    return Array.from(new Set(locations));
  }, [mergedRealEstateProducts]);

  // Filter and Sort Logic over merged products
  const realEstateList = useMemo(() => {
    return mergedRealEstateProducts
      .filter((p) => {
        const pListingType = p.listingType ? p.listingType.toLowerCase() : '';
        const matchesType = typeFilter === 'all' || pListingType === typeFilter.toLowerCase();
        const matchesLocation = locationFilter === 'all' || p.location === locationFilter;

        const matchesSearch =
          p.title.toLowerCase().includes(search.toLowerCase()) ||
          (p.location?.toLowerCase() ?? '').includes(search.toLowerCase());

        return matchesType && matchesLocation && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'oldest') {
          return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
        }
        // Default: newest first
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
      });
  }, [mergedRealEstateProducts, search, typeFilter, locationFilter, sortBy]);

  const isLoading = !isStorageLoaded && isApiLoading;

  // Cart Actions
  const addToCart = (product: Product) => {
    if (!cart.some((item) => item.id === product.id)) {
      setCart([...cart, product]);
    }
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
  const cartSummary = cart.map((item) => item.title).join(', ');

  return (
    <div className="bg-gray-50 flex flex-col">
      {/* Hero Header */}
      <div className="bg-[#09403A] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-[#0E5E56]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl sm:text-5xl font-black mb-3">Real Estate Portfolio</h1>
            <p className="text-gray-200 text-sm sm:text-base max-w-2xl font-light">
              Browse premium residential developments, commercial hubs, and luxury plots across prime locations.
            </p>
          </div>

          {/* Cart Trigger Badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative bg-[#63DB00] text-[#09403A] px-5 py-3 rounded-xl font-extrabold flex items-center space-x-2 shadow-lg hover:brightness-110 transition shrink-0"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="text-sm">Cart</span>
            {cart.length > 0 && (
              <span className="bg-red-600 text-white text-xs font-black rounded-full w-5 h-5 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Extended Filter Bar */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          {/* Search Input */}
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3 top-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search title or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#09403A] bg-gray-50/50"
            />
          </div>

          {/* Listing Type Filter */}
          <div className="flex items-center space-x-2 w-full">
            <Filter className="w-4 h-4 text-gray-400 shrink-0" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50/50 focus:outline-none focus:border-[#09403A]"
            >
              <option value="all">All Offerings</option>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
          </div>

          {/* Location Filter */}
          <div className="flex items-center space-x-2 w-full">
            <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50/50 focus:outline-none focus:border-[#09403A]"
            >
              <option value="all">All Locations</option>
              {uniqueLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center space-x-2 w-full">
            <ArrowUpDown className="w-4 h-4 text-gray-400 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50/50 focus:outline-none focus:border-[#09403A]"
            >
              <option value="newest">Newly Added</option>
              <option value="oldest">Oldest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-[#09403A] mb-3" />
            <p className="text-sm text-gray-500 font-medium">Fetching real estate listings...</p>
          </div>
        ) : realEstateList.length > 0 ? (
          /* Listings Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {realEstateList.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition duration-300"
              >
                <div>
                  <div className="relative h-52 w-full bg-gray-100">
                    {property.images && property.images.length > 0 ? (
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <Building2 className="w-12 h-12" />
                      </div>
                    )}
                    {property.discountPrice && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-md flex items-center space-x-1 shadow">
                        <Tag className="w-3 h-3" />
                        <span>Discounted</span>
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <span className="inline-block bg-[#09403A]/10 text-[#09403A] text-[11px] font-extrabold px-2.5 py-0.5 rounded mb-2">
                      {property.listingType?.toLowerCase() === 'rent' ? 'For Rent' : 'For Sale'}
                    </span>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{property.title}</h3>
                    <p className="text-gray-500 text-xs mb-3 flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <span>{property.location ?? 'Location on request'}</span>
                    </p>
                    <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                      {property.description}
                    </p>
                  </div>
                </div>

                {/* Price and Double Action CTA */}
                <div className="p-5 border-t border-gray-100 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                  <span className="text-[#09403A] font-black text-lg">
                    ₦{property.price.toLocaleString()}
                  </span>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setSelectedProperty(property)}
                      className="flex-1 sm:flex-none border border-[#09403A] text-[#09403A] text-xs px-3 py-2 rounded-xl font-bold hover:bg-[#09403A]/5 transition"
                    >
                      Inquire
                    </button>
                    <button
                      onClick={() => addToCart(property)}
                      className="flex-1 sm:flex-none bg-[#09403A] text-white text-xs px-3.5 py-2 rounded-xl font-bold hover:bg-[#07302B] transition flex items-center justify-center space-x-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Buy Now</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center max-w-md mx-auto my-12">
            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-gray-800">No properties matched your search</h3>
            <p className="text-xs text-gray-500 mt-1">Try resetting your filters or adjusting search terms.</p>
          </div>
        )}
      </div>

      {/* Shopping Cart & Checkout Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between">
            {/* Header */}
            <div className="p-5 bg-[#09403A] text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5 text-[#63DB00]" />
                <h2 className="font-extrabold text-base">Property Checkout ({cart.length})</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items & Payment Selector */}
            <div className="p-5 flex-1 overflow-y-auto space-y-5">
              {cart.length > 0 ? (
                <>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center space-x-4 border border-gray-100 p-3 rounded-xl bg-gray-50"
                      >
                        {item.images && item.images.length > 0 ? (
                          <img
                            src={item.images[0]}
                            alt={item.title}
                            className="w-16 h-16 rounded-lg object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-lg bg-gray-200 flex items-center justify-center shrink-0">
                            <Building2 className="w-6 h-6 text-gray-400" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-xs text-gray-900 truncate">{item.title}</h4>
                          <p className="text-[11px] text-gray-500">{item.location ?? 'N/A'}</p>
                          <p className="text-xs font-black text-[#09403A] mt-1">
                            ₦{item.price.toLocaleString()}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="text-red-500 hover:text-red-700 p-1 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Total Bar */}
                  <div className="flex justify-between items-center text-sm font-bold text-gray-900 bg-gray-100 px-4 py-3 rounded-xl">
                    <span>Total Amount:</span>
                    <span className="text-[#09403A] text-base font-black">
                      ₦{cartTotal.toLocaleString()}
                    </span>
                  </div>

                  {/* Reusable Checkout Payment Options */}
                  <CheckoutPaymentSection
                    totalAmount={cartTotal}
                    itemSummary={cartSummary}
                  />
                </>
              ) : (
                <div className="text-center py-16 text-gray-400">
                  <ShoppingCart className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <p className="text-xs">Your real estate cart is currently empty.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Modal */}
      <InquiryModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}

export default function RealEstatePage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-[#09403A] mb-3" />
          <p className="text-sm text-gray-500 font-medium">Loading properties...</p>
        </div>
      }
    >
      <RealEstateContent />
    </Suspense>
  );
}