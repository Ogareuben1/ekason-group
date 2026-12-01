"use client";

import { useState } from "react";
import Link from "next/link";
import { Product, BreakingNews } from "@/lib/data";
import { useStoreData } from "@/lib/useStoreData";
import ProductForm from "@/components/admin/ProductForm";
import InventoryList from "@/components/admin/InventoryList";
import BreakingNewsForm from "@/components/admin/BreakingNewsForm";
import {
  ArrowLeft,
  PlusCircle,
  Megaphone,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

export default function AdminPage() {
  const { products, breakingNews, updateProducts, updateBreakingNews } =
    useStoreData();
  const [activeTab, setActiveTab] = useState<"products" | "news">("products");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const triggerFeedback = (type: "success" | "error", message: string) => {
    if (type === "success") {
      setSuccessMsg(message);
      setErrorMsg("");
    } else {
      setErrorMsg(message);
      setSuccessMsg("");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveProduct = (
    productData: Omit<Product, "id" | "createdAt">,
    isEdit: boolean
  ) => {
    if (isEdit && editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id ? { ...p, ...productData } : p
      );
      updateProducts(updated);
      setEditingProduct(null);
      triggerFeedback(
        "success",
        `Product "${productData.title}" was updated successfully!`
      );
    } else {
      const newProduct: Product = {
        ...productData,
        id: `prod-${Date.now()}`,
        createdAt: new Date().toISOString().split("T")[0],
      };
      updateProducts([newProduct, ...products]);
      triggerFeedback(
        "success",
        `Product "${productData.title}" was published successfully!`
      );
    }
  };

  const handleEditSelect = (product: Product) => {
    setEditingProduct(product);
    setActiveTab("products");
    setSuccessMsg("");
    setErrorMsg("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      updateProducts(products.filter((p) => p.id !== id));
      if (editingProduct?.id === id) setEditingProduct(null);
      triggerFeedback("success", "Listing deleted successfully.");
    }
  };

  const handlePublishNews = (newBanner: BreakingNews) => {
    updateBreakingNews([newBanner, ...breakingNews]);
    triggerFeedback(
      "success",
      "Breaking Announcement published and synced to Homepage!"
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-brand-grey-light">
      <header className="bg-brand-teal text-white shadow-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center space-x-3">
            <Link
              href="/"
              className="flex items-center space-x-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Website</span>
            </Link>
            <h1 className="text-xl font-black">Ekason Management Portal</h1>
          </div>
          <span className="rounded-full border border-brand-green/30 bg-brand-green/20 px-3 py-1 text-xs font-bold text-brand-green">
            Admin Access
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-grow px-4 py-8">
        {successMsg && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-emerald-400 bg-emerald-100 p-4 font-bold text-emerald-800 shadow-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setSuccessMsg("")}
              className="text-emerald-800 hover:opacity-75"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-rose-400 bg-rose-100 p-4 font-bold text-rose-800 shadow-sm">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorMsg("")}
              className="text-rose-800 hover:opacity-75"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => {
              setActiveTab("products");
              setEditingProduct(null);
            }}
            className={`flex items-center space-x-2 rounded-xl px-6 py-2.5 text-sm font-bold transition ${
              activeTab === "products"
                ? "bg-brand-teal text-white shadow"
                : "bg-white text-gray-600 hover:bg-gray-200"
            }`}
          >
            <PlusCircle className="h-4 w-4" />
            <span>
              {editingProduct ? "Editing Product" : "Post / Manage Inventory"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("news");
              setSuccessMsg("");
              setErrorMsg("");
            }}
            className={`flex items-center space-x-2 rounded-xl px-6 py-2.5 text-sm font-bold transition ${
              activeTab === "news"
                ? "bg-brand-red text-white shadow"
                : "bg-white text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Megaphone className="h-4 w-4" />
            <span>Publish Breaking Announcement</span>
          </button>
        </div>

        {activeTab === "products" ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <ProductForm
              editingProduct={editingProduct}
              onSaveProduct={handleSaveProduct}
              onCancelEdit={() => setEditingProduct(null)}
              onError={(msg) => triggerFeedback("error", msg)}
            />
            <InventoryList
              products={products}
              onEdit={handleEditSelect}
              onDelete={handleDeleteProduct}
            />
          </div>
        ) : (
          <BreakingNewsForm
            onPublishNews={handlePublishNews}
            onError={(msg) => triggerFeedback("error", msg)}
          />
        )}
      </main>
    </div>
  );
}