'use client';

import { useState, useEffect } from 'react';
import {
  INITIAL_PRODUCTS,
  INITIAL_BREAKING_NEWS,
  Product,
  BreakingNews,
} from './data';

export function useStoreData() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [breakingNews, setBreakingNews] = useState<BreakingNews[]>(INITIAL_BREAKING_NEWS);
  const [isLoaded, setIsLoaded] = useState(false);

  const loadFromStorage = () => {
    if (typeof window === 'undefined') return;

    try {
      const savedProducts = localStorage.getItem('products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        localStorage.setItem('products', JSON.stringify(INITIAL_PRODUCTS));
      }

      const savedNews = localStorage.getItem('breakingNews');
      if (savedNews) {
        setBreakingNews(JSON.parse(savedNews));
      } else {
        localStorage.setItem('breakingNews', JSON.stringify(INITIAL_BREAKING_NEWS));
      }
    } catch (error) {
      console.error('Error reading localStorage:', error);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    loadFromStorage();

    // Listen for changes made in Admin Portal (same tab or other tabs)
    window.addEventListener('storage', loadFromStorage);
    window.addEventListener('local-storage-update', loadFromStorage);

    return () => {
      window.removeEventListener('storage', loadFromStorage);
      window.removeEventListener('local-storage-update', loadFromStorage);
    };
  }, []);

  const updateProducts = (newProducts: Product[]) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('products', JSON.stringify(newProducts));
        setProducts(newProducts);
        window.dispatchEvent(new Event('local-storage-update'));
      } catch (err) {
        console.error('Storage quota exceeded while saving products:', err);
        alert('Browser storage limit reached. Try deleting older listings or uploading fewer images.');
      }
    }
  };

  const updateBreakingNews = (newNews: BreakingNews[]) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('breakingNews', JSON.stringify(newNews));
        setBreakingNews(newNews);
        window.dispatchEvent(new Event('local-storage-update'));
      } catch (err) {
        console.error('Storage quota exceeded while saving breaking news:', err);
        alert('Browser storage limit reached. Try uploading a smaller banner image.');
      }
    }
  };

  return {
    products,
    breakingNews,
    updateProducts,
    updateBreakingNews,
    isLoaded,
  };
}