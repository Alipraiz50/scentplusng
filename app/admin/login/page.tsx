"use client";

import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/SharedUI';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/admin/dashboard'); // <--- UPDATED ROUTE HERE
    } catch (err) {
      setError('Invalid email or password. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-xl shadow-2xl w-full max-w-md border border-gray-200"
      >
        <div className="text-center mb-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/scents.png" alt="Logo" className="h-12 mx-auto mb-4 object-contain" />
          <h1 className="text-2xl font-serif font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm mt-2">Please sign in to manage your store.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs uppercase font-bold tracking-widest text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              placeholder="admin@scentplus.ng"
              className="w-full p-4 bg-white border border-gray-300 rounded-lg text-gray-900 font-medium focus:ring-2 focus:ring-[#884A54] focus:border-[#884A54] outline-none transition-all placeholder-gray-400"
              value={email} onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs uppercase font-bold tracking-widest text-gray-700 mb-2">Password</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className="w-full p-4 bg-white border border-gray-300 rounded-lg text-gray-900 font-medium focus:ring-2 focus:ring-[#884A54] focus:border-[#884A54] outline-none transition-all placeholder-gray-400"
              value={password} onChange={e => setPassword(e.target.value)}
            />
          </div>
          
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center font-medium border border-red-100">
              {error}
            </div>
          )}
          
          <Button className="w-full justify-center shadow-lg" disabled={isLoading}>
            {isLoading ? 'Signing In...' : 'Access Dashboard'}
          </Button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-gray-400 text-xs">Protected Area • ScentPlusNg &copy; 2025</p>
        </div>
      </motion.div>
    </div>
  );
}