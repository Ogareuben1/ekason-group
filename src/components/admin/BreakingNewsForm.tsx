'use client';

import { useState, ChangeEvent, FormEvent } from 'react';
import { BreakingNews } from '../../lib/data';
import { fileToCompressedBase64 } from '../../lib/imageUtils';
import { Upload, X, Loader2 } from 'lucide-react';

interface BreakingNewsFormProps {
  onPublishNews: (banner: BreakingNews) => void;
  onError: (msg: string) => void;
}

export default function BreakingNewsForm({ onPublishNews, onError }: BreakingNewsFormProps) {
  const [newsTitle, setNewsTitle] = useState('');
  const [newsDesc, setNewsDesc] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [newsImage, setNewsImage] = useState<string>('');
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (file.size > 10 * 1024 * 1024) {
      onError('Banner image exceeds the 10MB file size limit.');
      return;
    }

    try {
      setIsProcessingImage(true);
      const base64Url = await fileToCompressedBase64(file);
      setNewsImage(base64Url);
    } catch (err: any) {
      onError(err.message || 'Failed to process banner image.');
    } finally {
      setIsProcessingImage(false);
      e.target.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    try {
      if (!newsTitle.trim()) throw new Error('Announcement title is required.');
      if (!newsDesc.trim()) throw new Error('Announcement details are required.');
      if (!startDate || !endDate) throw new Error('Start date and End date are required.');

      const newBanner: BreakingNews = {
        id: `news-${Date.now()}`,
        title: newsTitle,
        description: newsDesc,
        startDate,
        endDate,
        date: startDate,
        isActive: true,
        isBreaking: true,
        linkUrl: '#real-estate',
        image: newsImage || undefined,
      };

      onPublishNews(newBanner);

      setNewsTitle('');
      setNewsDesc('');
      setStartDate('');
      setEndDate('');
      setNewsImage('');
    } catch (err: any) {
      onError(err.message || 'Failed to publish announcement.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <h2 className="text-lg font-black text-gray-900 mb-4 border-b pb-2">
        Publish Breaking Announcement
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Announcement Title
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Free VIP Lounge Access for Weekend Guests!"
            value={newsTitle}
            onChange={(e) => setNewsTitle(e.target.value)}
            className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Details & Highlights
          </label>
          <textarea
            rows={2}
            required
            placeholder="Write breaking event description..."
            value={newsDesc}
            onChange={(e) => setNewsDesc(e.target.value)}
            className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Upload Event Banner Picture from Device
          </label>
          <div className="border-2 border-dashed border-gray-300 hover:border-brand-red rounded-xl p-4 text-center bg-gray-50 transition">
            <input
              type="file"
              accept="image/*"
              id="news-file-upload"
              onChange={handleFileUpload}
              disabled={isProcessingImage}
              className="hidden"
            />
            <label
              htmlFor="news-file-upload"
              className={`cursor-pointer flex flex-col items-center justify-center space-y-2 ${
                isProcessingImage ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isProcessingImage ? (
                <>
                  <Loader2 className="w-7 h-7 text-brand-red animate-spin" />
                  <span className="text-xs font-bold text-gray-700">
                    Optimizing image for storage...
                  </span>
                </>
              ) : (
                <>
                  <Upload className="w-7 h-7 text-brand-red" />
                  <span className="text-xs font-bold text-gray-700">
                    Click to select event image from device
                  </span>
                </>
              )}
            </label>
          </div>

          {newsImage && (
            <div className="mt-3 relative w-32 h-20 border rounded-lg overflow-hidden">
              <img src={newsImage} alt="Event Preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setNewsImage('')}
                className="absolute top-1 right-1 bg-black/60 text-white p-1 rounded-full"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Start Date</label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">End Date</label>
            <input
              type="date"
              required
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isProcessingImage}
          className="w-full bg-brand-red text-white font-extrabold py-3.5 rounded-xl hover:bg-red-700 shadow transition mt-2 uppercase tracking-wide text-sm disabled:opacity-50"
        >
          Publish Breaking
        </button>
      </form>
    </div>
  );
}