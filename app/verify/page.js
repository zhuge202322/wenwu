"use client";
import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { Search, AlertCircle, Maximize2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

function VerifyContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get('id');
  
  const [queryId, setQueryId] = useState(initialId || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [product, setProduct] = useState(null);

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!queryId.trim()) return;

    setLoading(true);
    setError(null);
    setProduct(null);

    try {
      const res = await fetch(`/api/certificate?id=${encodeURIComponent(queryId.trim())}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || '未找到该证书编号对应的产品');
      }

      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // If initialId is present, auto search
  useEffect(() => {
    if (initialId) {
       setQueryId(initialId);
       // Trigger search logic - separate from handleSearch to avoid event obj issues
       const fetchCert = async () => {
         setLoading(true);
         setError(null);
         try {
           const res = await fetch(`/api/certificate?id=${encodeURIComponent(initialId)}`);
           const data = await res.json();
           if (!res.ok) throw new Error(data.error || '未找到该证书编号对应的产品');
           setProduct(data);
         } catch (err) {
           setError(err.message);
         } finally {
           setLoading(false);
         }
       };
       fetchCert();
    }
  }, [initialId]);

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-[#2C2A29] font-serif selection:bg-[#8B2E2E] selection:text-white pb-20">
      {/* 顶部极简导航 */}
      <NavBar />

      {/* Main Content */}
      <main className="pt-32 md:pt-48 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
           <span className="inline-block text-[#8B2E2E] text-[10px] tracking-[0.6em] mb-4 md:mb-6 uppercase border-b border-[#8B2E2E]/30 pb-2">Verification</span>
           <h1 className="text-3xl md:text-5xl font-light tracking-[0.2em] text-[#1a1a1a] mb-6 md:mb-8">
             鉴定证书查询
           </h1>
           <p className="text-[#666] max-w-2xl mx-auto leading-loose text-base md:text-lg font-light tracking-wide mb-8 md:mb-12">
             请输入您的藏品鉴定证书编号，以验证真伪并查看详细档案。
           </p>

           <form onSubmit={handleSearch} className="max-w-xl mx-auto flex flex-col md:flex-row gap-4">
              <input 
                type="text" 
                value={queryId}
                onChange={(e) => setQueryId(e.target.value)}
                placeholder="请输入证书编号 (例如: CERT001)" 
                className="flex-1 bg-white border border-[#e5e5e5] p-4 text-center tracking-widest focus:outline-none focus:border-[#8B2E2E] transition-colors shadow-sm"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="bg-[#8B2E2E] text-white px-8 tracking-[0.2em] hover:bg-[#7a2626] transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? '查询中...' : <><Search size={18} /> 查询</>}
              </button>
           </form>

           {error && (
             <div className="mt-8 text-[#8B2E2E] flex items-center justify-center gap-2 animate-in fade-in">
               <AlertCircle size={18} />
               <span>{error}</span>
             </div>
           )}
        </div>

        {/* Result Display */}
        {product && (
          <div className="bg-white border border-[#e5e5e5] shadow-xl p-8 md:p-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
             <div className="flex flex-col md:flex-row gap-12 md:gap-20">
                {/* Left: Image */}
                <div className="w-full md:w-1/2 relative group">
                   <div className="absolute inset-4 border-2 border-[#8B2E2E]/10 z-20 pointer-events-none translate-x-4 translate-y-4"></div>
                   <div className="relative aspect-[3/4] overflow-hidden bg-[#f0ede6]">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        className="w-full h-full object-cover"
                      />
                   </div>
                </div>

                {/* Right: Info */}
                <div className="w-full md:w-1/2 flex flex-col justify-center space-y-8">
                   <div className="space-y-4">
                      <div className="flex items-center gap-3">
                         <span className="w-8 h-[1px] bg-[#8B2E2E]"></span>
                         <span className="text-[#8B2E2E] tracking-[0.2em] text-sm font-bold">{product.category}</span>
                      </div>
                      <h2 className="text-3xl md:text-4xl leading-relaxed text-[#1a1a1a] font-serif">
                        {product.title}
                      </h2>
                      <p className="text-sm text-[#999] tracking-widest uppercase">
                         ID: {product.id}
                      </p>
                   </div>

                   <div className="w-full h-[1px] bg-[#e5e5e5]"></div>

                   <div className="text-[#666] leading-loose text-justify space-y-4 font-light text-lg">
                      {product.desc.split('\n').map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                   </div>
                   
                   {product.period && (
                      <div className="pt-4">
                         <span className="text-[#1a1a1a] font-bold tracking-widest mr-4">年代:</span>
                         <span className="text-[#666]">{product.period}</span>
                      </div>
                   )}
                </div>
             </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F9F8F4] flex items-center justify-center">Loading...</div>}>
      <VerifyContent />
    </Suspense>
  );
}
