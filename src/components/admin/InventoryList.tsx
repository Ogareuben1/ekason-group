"use client";

import { Product } from "@/lib/data";
import { Edit3, Trash2 } from "lucide-react";

interface InventoryListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export default function InventoryList({
  products,
  onEdit,
  onDelete,
}: InventoryListProps) {
  return (
    <div className="rounded-2xl border border-brand-grey/40 bg-white p-6 shadow-sm">
      <h2 className="mb-4 border-b border-brand-grey/30 pb-2 text-lg font-black text-brand-teal-dark">
        Active Inventory ({products.length})
      </h2>
      <div className="max-h-[650px] space-y-4 overflow-y-auto pr-1">
        {products.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-xl border border-gray-100 p-3 hover:bg-brand-grey-light/60"
          >
            <div className="flex items-center space-x-3">
              <img
                src={item.images[0] || "/Ekason-logo.PNG"}
                alt={item.title}
                className="h-12 w-12 rounded-lg object-cover"
              />
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-teal">
                  {item.category}
                </span>
                <h4 className="max-w-[130px] truncate text-xs font-bold text-gray-900">
                  {item.title}
                </h4>
                <p className="text-[11px] font-semibold text-gray-500">
                  {item.price > 0
                    ? `₦${item.price.toLocaleString()}`
                    : "Philanthropy Item"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => onEdit(item)}
                className="rounded-lg bg-gray-100 p-1.5 text-gray-600 transition hover:bg-brand-teal hover:text-white"
                title="Edit Item"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(item.id)}
                className="rounded-lg bg-gray-100 p-1.5 text-gray-600 transition hover:bg-brand-red hover:text-white"
                title="Delete Item"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}