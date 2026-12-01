'use client';

import { useState } from 'react';
import { ResortRoom } from '../lib/data';
import { X, Calendar, CheckCircle2 } from 'lucide-react';

interface BookingModalProps {
  room: ResortRoom | null;
  onClose: () => void;
}

export default function BookingModal({ room, onClose }: BookingModalProps) {
  const [confirmed, setConfirmed] = useState(false);

  if (!room) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmed ? (
          <div className="text-center py-10">
            <CheckCircle2 className="w-16 h-16 text-brand-green mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-900">Reservation Confirmed!</h3>
            <p className="text-sm text-gray-500 mt-2">
              We have reserved <strong>{room.name}</strong> for your stay. Confirmation details have been logged.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <span className="text-xs font-bold text-brand-teal uppercase tracking-wider block">
                Ekason Resort & Lounge
              </span>
              <h3 className="text-2xl font-black text-gray-900">{room.name}</h3>
              <p className="text-brand-teal font-extrabold text-base mt-0.5">
                {room.pricePerNight} <span className="text-xs text-gray-500 font-normal">/ night</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Check-in Date</label>
                  <input
                    type="date"
                    required
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Check-out Date</label>
                  <input
                    type="date"
                    required
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Guest Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chief Raymond"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+234 800 000 0000"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-green text-brand-teal-dark font-extrabold py-3 rounded-lg hover:brightness-105 transition flex items-center justify-center space-x-2 shadow-md mt-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Confirm Reservation</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}