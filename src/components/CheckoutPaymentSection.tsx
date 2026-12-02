'use client';

import { useState } from 'react';
import {
  CreditCard,
  Building,
  PhoneCall,
  Copy,
  Check,
  Sparkles,
  MessageCircle,
  Mail,
} from 'lucide-react';

export const BANK_TRANSFER_DETAILS = {
  bankName: 'United Bank For Africa',
  accountNumber: '2056167270',
  accountName: 'Eka Aadu Dickson',
  primaryPhone: '0806 401 7698',
  secondaryPhone: '0807 882 5193',
  whatsappNumber: '2348064017698',
  email: 'info@ekasonhomes.com',
};

interface CheckoutPaymentSectionProps {
  totalAmount: number;
  amountSuffix?: string;
  itemSummary: string;
  transactionType?: 'purchase' | 'reservation' | 'donation';
}

export default function CheckoutPaymentSection({
  totalAmount,
  amountSuffix = '',
  itemSummary,
  transactionType = 'purchase',
}: CheckoutPaymentSectionProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'spot'>('card');
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyAccount = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isDonation = transactionType === 'donation';
  const formattedAmount = `₦${totalAmount.toLocaleString()}${amountSuffix}`;

  const whatsappProofUrl = isDonation
    ? `https://wa.me/${BANK_TRANSFER_DETAILS.whatsappNumber}?text=${encodeURIComponent(
        `Hello Ekason Prime Brains Ltd, this is a FOUNDATION DONATION of ${formattedAmount} for: ${itemSummary}. Please find my payment receipt attached.`
      )}`
    : `https://wa.me/${BANK_TRANSFER_DETAILS.whatsappNumber}?text=${encodeURIComponent(
        `Hello Ekason Prime Brains Ltd, I have made a bank transfer of ${formattedAmount} for: ${itemSummary}. Please find my payment receipt attached.`
      )}`;

  const emailProofUrl = isDonation
    ? `mailto:${BANK_TRANSFER_DETAILS.email}?subject=${encodeURIComponent(
        `Foundation Donation Receipt - ${itemSummary} (${formattedAmount})`
      )}&body=${encodeURIComponent(
        `Hello Ekason Prime Brains Ltd,\n\nTransaction Type: Foundation Donation\nInitiative / Fund: ${itemSummary}\nAmount Donated: ${formattedAmount}\n\nBank: ${BANK_TRANSFER_DETAILS.bankName}\nAccount Number: ${BANK_TRANSFER_DETAILS.accountNumber}\nAccount Name: ${BANK_TRANSFER_DETAILS.accountName}\n\nPlease find my proof of payment attached.`
      )}`
    : `mailto:${BANK_TRANSFER_DETAILS.email}?subject=${encodeURIComponent(
        `Proof of Payment - ${formattedAmount}`
      )}&body=${encodeURIComponent(
        `Hello Ekason Prime Brains Ltd,\n\nI have completed a bank transfer of ${formattedAmount} for:\n${itemSummary}\n\nBank: ${BANK_TRANSFER_DETAILS.bankName}\nAccount Number: ${BANK_TRANSFER_DETAILS.accountNumber}\nAccount Name: ${BANK_TRANSFER_DETAILS.accountName}\n\nPlease find my payment confirmation attached.`
      )}`;

  const whatsappSpotUrl = isDonation
    ? `https://wa.me/${BANK_TRANSFER_DETAILS.whatsappNumber}?text=${encodeURIComponent(
        `Hello Ekason Prime Brains Ltd, I would like to arrange a FOUNDATION DONATION of ${formattedAmount} for: ${itemSummary}.`
      )}`
    : `https://wa.me/${BANK_TRANSFER_DETAILS.whatsappNumber}?text=${encodeURIComponent(
        `Hello Ekason Prime Brains Ltd, I would like to arrange Pay on Spot for: ${itemSummary} (${formattedAmount}).`
      )}`;

  return (
    <div className="space-y-4">
      {/* Payment Method Tabs */}
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-2">
          Select Payment Method:
        </label>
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
            <span>Pay via Card</span>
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

      {/* TAB 1: Pay via Card -> Coming Soon View */}
      {paymentMethod === 'card' && (
        <div className="bg-emerald-50/50 border border-[#09403A]/15 rounded-xl p-5 text-center space-y-3">
          <div className="inline-flex items-center space-x-1.5 bg-[#09403A] text-[#63DB00] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Coming Soon</span>
          </div>
          <h4 className="text-sm font-extrabold text-gray-900">
            Online Card Checkout Coming Soon
          </h4>
          <p className="text-xs text-gray-600 leading-relaxed max-w-sm mx-auto">
            Direct card payments are being finalized and will be live shortly. In the meantime, you can pay immediately via <strong>Bank Transfer</strong> or arrange <strong>Pay on Spot</strong>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setPaymentMethod('transfer')}
              className="bg-[#09403A] text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-[#07302B] transition"
            >
              Use Bank Transfer
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('spot')}
              className="border border-[#09403A] text-[#09403A] font-bold text-xs px-4 py-2 rounded-xl hover:bg-[#09403A]/5 transition"
            >
              Pay on Spot
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: Bank Transfer Details */}
      {paymentMethod === 'transfer' && (
        <div className="space-y-3 bg-emerald-50/60 p-4 rounded-xl border border-emerald-100">
          <p className="text-xs text-gray-600 mb-2">
            {isDonation
              ? 'Transfer your donation directly to our official account and include a note that it is for the Foundation:'
              : 'Transfer the total sum directly to our official account:'}
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center py-1 border-b border-emerald-200/60">
              <span className="text-gray-500">Bank Name:</span>
              <span className="font-extrabold text-gray-900">
                {BANK_TRANSFER_DETAILS.bankName}
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-emerald-200/60">
              <span className="text-gray-500">Account Name:</span>
              <span className="font-extrabold text-gray-900">
                {BANK_TRANSFER_DETAILS.accountName}
              </span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-gray-500">Account Number:</span>
              <div className="flex items-center space-x-2">
                <span className="font-black text-[#09403A] text-sm">
                  {BANK_TRANSFER_DETAILS.accountNumber}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyAccount(BANK_TRANSFER_DETAILS.accountNumber)}
                  aria-label="Copy account number"
                  className="p-1 bg-white rounded border border-gray-200 hover:bg-gray-50 text-gray-600"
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

          <div className="pt-2 space-y-2">
            <p className="text-[11px] text-gray-500 italic">
              *After transfer, send proof of payment to {BANK_TRANSFER_DETAILS.email} or via WhatsApp/Call.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={whatsappProofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white font-bold py-2 px-3 rounded-lg text-[11px] hover:brightness-105 transition flex items-center justify-center space-x-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Send via WhatsApp</span>
              </a>
              <a
                href={emailProofUrl}
                className="bg-[#09403A] text-white font-bold py-2 px-3 rounded-lg text-[11px] hover:bg-[#07302B] transition flex items-center justify-center space-x-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send via Email</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Pay on Spot Contact */}
      {paymentMethod === 'spot' && (
        <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
          <p className="text-xs text-gray-600 leading-relaxed">
            {isDonation
              ? 'Prefer coordinating your donation or corporate grant directly? Reach us via our lines or WhatsApp:'
              : 'Prefer paying on spot? Reserve or confirm details directly via our lines or WhatsApp:'}
          </p>
          <div className="bg-white p-3 rounded-lg border border-gray-200 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">
                Primary &amp; Alternate Lines
              </p>
              <p className="text-sm font-black text-[#09403A]">
                {BANK_TRANSFER_DETAILS.primaryPhone}
              </p>
              <p className="text-[11px] text-gray-500 font-semibold">
                {BANK_TRANSFER_DETAILS.secondaryPhone}
              </p>
            </div>
            <div className="flex flex-col gap-1.5 shrink-0">
              <a
                href="tel:+2348064017698"
                className="bg-[#09403A] text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-[#07302B] transition text-center"
              >
                Call Now
              </a>
              <a
                href={whatsappSpotUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:brightness-105 transition text-center"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}