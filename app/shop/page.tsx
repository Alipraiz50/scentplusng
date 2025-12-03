"use client";

import React, { useState, Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Menu, X, Filter, Home, ChevronRight 
} from 'lucide-react';
import { useStore, Product } from '@/context/StoreContext';
import { Button, CheckoutDrawer } from '@/components/SharedUI';

/* eslint-disable @next/next/no-img-element */

const THEME = {
  fonts: { heading: "font-serif", body: "font-sans" },
  colors: { primary: '#884A54', text: '#1A1A1A' }
};

// --- Navbar (Reused) ---
const Navbar = () => {
  const { cart, setCheckoutOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md py-4 shadow-sm">
        <div className="container mx-auto px-4 md:px-6 lg:px-12 flex justify-between items-center">
          <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="text-[#1A1A1A]" />
          </button>
          <div className="flex-1 md:flex-none text-center md:text-left">
            <Link href="/">
              <img src="/scents.png" alt="ScentPlusNg Logo" className="h-6 md:h-8 mx-auto md:mx-0 object-contain cursor-pointer" />
            </Link>
          </div>
          <div className="hidden md:flex gap-8 text-xs font-medium tracking-[0.15em] text-[#1A1A1A] uppercase">
            <Link href="/" className="hover:text-[#884A54] transition-colors">Home</Link>
            <Link href="/shop" className="text-[#884A54] transition-colors">Shop </Link>
            <Link href="/about" className="hover:text-[#884A54] transition-colors">About</Link>
             <Link href="/contact" className="hover:text-[#884A54] transition-colors">Contact</Link>
              <Link href="/howtoorder" className="hover:text-[#884A54] transition-colors">How To Order</Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer group" onClick={() => setCheckoutOpen(true)}>
              <ShoppingBag size={20} className="text-[#1A1A1A] group-hover:text-[#884A54] transition-colors" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#884A54] text-white text-[9px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </div>
          </div>
        </div>
      </nav>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-white z-60 flex flex-col items-center justify-center space-y-8">
            <button className="absolute top-6 right-6" onClick={() => setMobileMenuOpen(false)}><X size={24} /></button>
            <Link href="/" className="text-2xl font-serif">Home</Link>
            <Link href="/shop" className="text-2xl font-serif text-[#884A54]">Shop</Link>
            <Link href="/contact" className="text-2xl font-serif text-[#884A54]">Contact</Link>
            <Link href="/about" className="text-2xl font-serif text-[#884A54]">About</Link>
            <Link href="/howtoorder" className="text-2xl font-serif text-[#884A54]">How To Order</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- Product Card ---
const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useStore();
  return (
    <div className="group">
      {/* Fixed: aspect-[3/4] -> aspect-3/4 */}
      <div className="relative aspect-3/4 bg-[#F9F5F6] overflow-hidden mb-4 rounded-sm">
        <img src={product.image || "/perf.jpg"} alt={product.name} className="object-cover w-full h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-white/90 to-transparent">
          <Button onClick={() => addToCart(product, "50ml", 1)} className="w-full text-xs py-3">Add to Cart</Button>
        </div>
      </div>
      <div className="text-center space-y-1">
        <p className="text-[10px] text-gray-500 uppercase tracking-[0.15em] truncate">{product.category}</p>
        <h3 className="text-sm md:text-base font-serif text-[#1A1A1A] truncate">{product.name}</h3>
        <p className="text-[#884A54] font-medium text-xs md:text-sm">₦{product.price.toLocaleString()}</p>
      </div>
    </div>
  );
};

// --- Shop Content (Wrapped in Suspense) ---
const ShopContent = () => {
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const { products } = useStore();

  // FIXED: Replaced useState/useEffect with useMemo to prevent set-state-in-effect error
  const filteredProducts = useMemo(() => {
    if (categoryFilter) {
      return products.filter(p => p.category === categoryFilter);
    }
    return products;
  }, [categoryFilter, products]);

  return (
    <div className="container mx-auto px-4 md:px-6 lg:px-12 py-12">
      <div className="flex items-center text-xs text-gray-500 mb-8 uppercase tracking-widest">
        <Link href="/" className="hover:text-[#884A54]"><Home size={14} /></Link>
        <ChevronRight size={14} className="mx-2" />
        <span>Shop</span>
        {categoryFilter && (
          <>
            <ChevronRight size={14} className="mx-2" />
            <span className="text-[#884A54] font-bold">{categoryFilter}</span>
          </>
        )}
      </div>

      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className={`text-3xl md:text-5xl ${THEME.fonts.heading} mb-4`}>
            {categoryFilter ? categoryFilter : "All Collections"}
          </h1>
          <p className="text-gray-500">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} found
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs uppercase font-bold tracking-widest border px-4 py-2 rounded-full cursor-pointer hover:bg-gray-50">
          <Filter size={14} /> Filter
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(p => <ProductCard key={p.id} product={p} />)
        ) : (
          <div className="col-span-full py-20 text-center text-gray-400">
            <p className="text-lg font-serif">No products found in this category.</p>
            <Link href="/shop" className="text-[#884A54] text-sm underline mt-4 block">View all products</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default function ShopPage() {
  return (
    <div className={`bg-white min-h-screen text-[#1A1A1A] ${THEME.fonts.body}`}>
      <Navbar />
      <CheckoutDrawer />
      <main className="pt-20">
        <Suspense fallback={<div className="h-screen flex items-center justify-center">Loading...</div>}>
          <ShopContent />
        </Suspense>
      </main>
    </div>
  );
}