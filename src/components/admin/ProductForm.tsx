'use client';

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Product } from '../../lib/data';
import { fileToCompressedBase64 } from '../../lib/imageUtils';
import {
  Video,
  Building2,
  Hotel,
  Heart,
  Upload,
  X,
  Award,
  GraduationCap,
  Gift,
  Loader2,
} from 'lucide-react';

type ResortSpaceType = 'suites' | 'party' | 'events' | 'dining';

const RESORT_SPACE_OPTIONS: { value: ResortSpaceType; label: string }[] = [
  { value: 'suites', label: 'VIP & VVIP Suites' },
  { value: 'party', label: 'Open-Air Party Spaces' },
  { value: 'events', label: 'Event & Meeting Halls' },
  { value: 'dining', label: 'Fine Lounge Dining' },
];

interface ProductFormProps {
  editingProduct: Product | null;
  onSaveProduct: (productData: Omit<Product, 'id' | 'createdAt'>, isEdit: boolean) => void;
  onCancelEdit: () => void;
  onError: (msg: string) => void;
}

export default function ProductForm({
  editingProduct,
  onSaveProduct,
  onCancelEdit,
  onError,
}: ProductFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'real-estate' | 'resort' | 'philanthropy'>('real-estate');
  const [listingType, setListingType] = useState<'sale' | 'rent'>('sale');
  const [resortType, setResortType] = useState<ResortSpaceType>('suites');
  const [price, setPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [location, setLocation] = useState('');
  const [imagesList, setImagesList] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [isProcessingImages, setIsProcessingImages] = useState(false);

  // Foundation Specific State
  const [foundationType, setFoundationType] = useState<'grant' | 'scholarship' | 'achievement'>('grant');
  const [grantAmount, setGrantAmount] = useState('');
  const [deadline, setDeadline] = useState('');

  // Populate form when an item is selected for editing
  useEffect(() => {
    if (editingProduct) {
      setTitle(editingProduct.title);
      setDescription(editingProduct.description);
      setCategory(editingProduct.category);

      if (editingProduct.category === 'resort') {
        const normalized = (editingProduct.listingType ?? '').toLowerCase();
        const validResortTypes: ResortSpaceType[] = ['suites', 'party', 'events', 'dining'];
        setResortType(
          validResortTypes.includes(normalized as ResortSpaceType)
            ? (normalized as ResortSpaceType)
            : 'suites'
        );
        setListingType('sale');
      } else {
        setListingType(editingProduct.listingType === 'rent' ? 'rent' : 'sale');
        setResortType('suites');
      }

      setPrice(editingProduct.price ? editingProduct.price.toString() : '');
      setDiscountPrice(editingProduct.discountPrice ? editingProduct.discountPrice.toString() : '');
      setLocation(editingProduct.location || '');
      setImagesList(editingProduct.images || []);
      setVideoUrl(editingProduct.videoUrl || '');
    } else {
      resetForm();
    }
  }, [editingProduct]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('real-estate');
    setListingType('sale');
    setResortType('suites');
    setPrice('');
    setDiscountPrice('');
    setLocation('');
    setImagesList([]);
    setVideoUrl('');
    setFoundationType('grant');
    setGrantAmount('');
    setDeadline('');
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const remainingSlots = 5 - imagesList.length;
    if (remainingSlots <= 0) {
      onError('Maximum 5 images allowed per listing.');
      return;
    }

    const selectedFiles = Array.from(files).slice(0, remainingSlots);

    // Validate file sizes before reading (10MB cap per raw file)
    const oversized = selectedFiles.find((f) => f.size > 10 * 1024 * 1024);
    if (oversized) {
      onError(`"${oversized.name}" exceeds the 10MB file size limit.`);
      return;
    }

    try {
      setIsProcessingImages(true);
      const base64Results = await Promise.all(
        selectedFiles.map((file) => fileToCompressedBase64(file))
      );
      setImagesList((prev) => [...prev, ...base64Results]);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to convert images for storage.';
      onError(message);
    } finally {
      setIsProcessingImages(false);
      // Reset file input so the same file can be re-selected if removed
      e.target.value = '';
    }
  };

  const handleRemoveImage = (index: number) => {
    setImagesList((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    try {
      if (!title.trim()) throw new Error('Product title is required.');
      if (!description.trim()) throw new Error('Product description is required.');
      if (category !== 'philanthropy' && (!price || parseFloat(price) < 0)) {
        throw new Error('Please enter a valid price amount.');
      }

      const finalImages =
        imagesList.length > 0
          ? [...imagesList]
          : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'];

      const formattedDescription =
        category === 'philanthropy'
          ? `[${foundationType.toUpperCase()}] ${description}${deadline ? ` | Deadline: ${deadline}` : ''}`
          : description;

      const parsedPrice = price ? parseFloat(price) : grantAmount ? parseFloat(grantAmount) : 0;
      const parsedDiscount =
        category === 'real-estate' && listingType === 'sale' && discountPrice
          ? parseFloat(discountPrice)
          : undefined;

      const resolvedListingType =
        category === 'real-estate'
          ? listingType
          : category === 'resort'
          ? resortType
          : undefined;

      onSaveProduct(
        {
          title,
          description: formattedDescription,
          category,
          listingType: resolvedListingType as Product['listingType'],
          price: parsedPrice,
          discountPrice: parsedDiscount,
          location,
          images: finalImages,
          videoUrl,
        },
        !!editingProduct
      );

      if (!editingProduct) resetForm();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred while saving the product.';
      onError(message);
    }
  };

  return (
    <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4 border-b pb-2">
        <h2 className="text-lg font-black text-gray-900">
          {editingProduct ? 'Update Existing Product' : 'Add New Product or Listing'}
        </h2>
        {editingProduct && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-xs text-brand-red font-bold hover:underline"
          >
            Cancel Editing
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Category Selector */}
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
            Select Target Section
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setCategory('real-estate')}
              className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center space-y-1 transition ${
                category === 'real-estate'
                  ? 'bg-brand-teal/10 border-brand-teal text-brand-teal'
                  : 'border-gray-200 text-gray-500'
              }`}
            >
              <Building2 className="w-5 h-5" />
              <span>Real Estate</span>
            </button>

            <button
              type="button"
              onClick={() => setCategory('resort')}
              className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center space-y-1 transition ${
                category === 'resort'
                  ? 'bg-brand-green/20 border-brand-teal text-brand-teal-dark'
                  : 'border-gray-200 text-gray-500'
              }`}
            >
              <Hotel className="w-5 h-5" />
              <span>Resort &amp; Lounge</span>
            </button>

            <button
              type="button"
              onClick={() => setCategory('philanthropy')}
              className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center space-y-1 transition ${
                category === 'philanthropy'
                  ? 'bg-brand-red/10 border-brand-red text-brand-red'
                  : 'border-gray-200 text-gray-500'
              }`}
            >
              <Heart className="w-5 h-5" />
              <span>Foundation</span>
            </button>
          </div>
        </div>

        {/* Philanthropy Options */}
        {category === 'philanthropy' && (
          <div className="p-4 bg-red-50 border border-brand-red/20 rounded-xl space-y-3">
            <label className="block text-xs font-bold text-brand-red uppercase">
              Foundation Opportunity Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setFoundationType('grant')}
                className={`p-2 rounded-lg text-xs font-bold border flex items-center justify-center space-x-1 ${
                  foundationType === 'grant'
                    ? 'bg-brand-red text-white'
                    : 'bg-white text-gray-700 border-gray-200'
                }`}
              >
                <Gift className="w-3.5 h-3.5" />
                <span>Grant Opening</span>
              </button>
              <button
                type="button"
                onClick={() => setFoundationType('scholarship')}
                className={`p-2 rounded-lg text-xs font-bold border flex items-center justify-center space-x-1 ${
                  foundationType === 'scholarship'
                    ? 'bg-brand-red text-white'
                    : 'bg-white text-gray-700 border-gray-200'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Scholarship</span>
              </button>
              <button
                type="button"
                onClick={() => setFoundationType('achievement')}
                className={`p-2 rounded-lg text-xs font-bold border flex items-center justify-center space-x-1 ${
                  foundationType === 'achievement'
                    ? 'bg-brand-red text-white'
                    : 'bg-white text-gray-700 border-gray-200'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>Achievement</span>
              </button>
            </div>

            {(foundationType === 'grant' || foundationType === 'scholarship') && (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                    Fund / Grant Value (₦)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 5000000"
                    value={grantAmount}
                    onChange={(e) => setGrantAmount(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-2 text-xs focus:ring-2 focus:ring-brand-red outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">
                    Application Deadline
                  </label>
                  <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-2 text-xs focus:ring-2 focus:ring-brand-red outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Title & Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Title / Name</label>
            <input
              type="text"
              required
              placeholder={
                category === 'philanthropy'
                  ? 'e.g. Higher Education Grant'
                  : category === 'resort'
                  ? 'e.g. Presidential VVIP Suite'
                  : 'e.g. Executive 4 Bed Duplex'
              }
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Location / City
            </label>
            <input
              type="text"
              placeholder="e.g. Victoria Island, Lagos"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
            />
          </div>
        </div>

        {/* Real Estate Pricing */}
        {category === 'real-estate' && (
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Offer Type</label>
              <div className="flex space-x-4">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                  <input
                    type="radio"
                    name="listingType"
                    checked={listingType === 'sale'}
                    onChange={() => setListingType('sale')}
                    className="text-brand-teal"
                  />
                  <span>For Sale</span>
                </label>
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                  <input
                    type="radio"
                    name="listingType"
                    checked={listingType === 'rent'}
                    onChange={() => setListingType('rent')}
                    className="text-brand-teal"
                  />
                  <span>For Rent</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {listingType === 'rent' ? 'Fixed Rent Price (₦)' : 'Original Price (₦)'}
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 25000000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
                />
              </div>

              {listingType === 'sale' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Discount Price (Optional ₦)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 22000000"
                    value={discountPrice}
                    onChange={(e) => setDiscountPrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Resort Package Type & Pricing */}
        {category === 'resort' && (
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="resort-space-type"
                className="block text-xs font-bold text-gray-700 mb-1"
              >
                Resort Space / Package Category
              </label>
              <select
                id="resort-space-type"
                value={resortType}
                onChange={(e) => setResortType(e.target.value as ResortSpaceType)}
                className="w-full border border-gray-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal"
              >
                {RESORT_SPACE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Rate Per Night / Access Fee (₦)
              </label>
              <input
                type="number"
                required
                placeholder="e.g. 350000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
              />
            </div>
          </div>
        )}

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Product Description
          </label>
          <textarea
            rows={3}
            required
            placeholder="Write detailed specifications, key highlights, or eligibility guidelines..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
          />
        </div>

        {/* Image Uploader */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Upload Product Pictures from Device (Max 5)
          </label>
          <div className="border-2 border-dashed border-gray-300 hover:border-brand-teal rounded-xl p-4 text-center bg-gray-50 transition">
            <input
              type="file"
              accept="image/*"
              multiple
              id="product-file-upload"
              onChange={handleFileUpload}
              disabled={imagesList.length >= 5 || isProcessingImages}
              className="hidden"
            />
            <label
              htmlFor="product-file-upload"
              className={`cursor-pointer flex flex-col items-center justify-center space-y-2 ${
                imagesList.length >= 5 || isProcessingImages ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isProcessingImages ? (
                <>
                  <Loader2 className="w-8 h-8 text-brand-teal animate-spin" />
                  <span className="text-xs font-bold text-gray-700">
                    Optimizing images for storage...
                  </span>
                </>
              ) : (
                <>
                  <Upload className="w-8 h-8 text-brand-teal" />
                  <span className="text-xs font-bold text-gray-700">
                    Click to select images from your device folders
                  </span>
                  <span className="text-[10px] text-gray-400">
                    PNG, JPG, WEBP up to 10MB each ({imagesList.length}/5 uploaded)
                  </span>
                </>
              )}
            </label>
          </div>

          {imagesList.length > 0 && (
            <div className="flex space-x-3 mt-3 overflow-x-auto pb-2">
              {imagesList.map((url, idx) => (
                <div
                  key={idx}
                  className="relative group w-20 h-20 border rounded-lg overflow-hidden shrink-0"
                >
                  <img src={url} alt="Device upload" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute inset-0 bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Video URL */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Embed Video URL (YouTube, Facebook, Instagram, or TikTok)
          </label>
          <div className="flex items-center border border-gray-200 rounded-lg px-2.5 bg-white focus-within:ring-2 focus-within:ring-brand-teal">
            <Video className="w-4 h-4 text-gray-400 mr-2" />
            <input
              type="url"
              placeholder="Paste link e.g. https://www.youtube.com/watch?v=..."
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="w-full py-2.5 text-sm border-none focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isProcessingImages}
          className="w-full bg-brand-teal text-white font-extrabold py-3.5 rounded-xl hover:bg-brand-teal-dark shadow transition mt-4 disabled:opacity-50"
        >
          {editingProduct ? 'Update Product' : 'Publish Product'}
        </button>
      </form>
    </div>
  );
}