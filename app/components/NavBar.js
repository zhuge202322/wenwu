"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: '馆藏精品', path: '/' },
    { name: '证书查询', path: '/verify' },
    { name: '领导团队', path: '/team' },
    { name: '关于我们', path: '/about' },
  ];

  const isActive = (path) => {
      if (path === '/' && pathname === '/') return true;
      if (path !== '/' && pathname.startsWith(path)) return true;
      return false;
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-40 bg-[#F9F8F4]/95 backdrop-blur-md py-4 md:py-6 px-6 md:px-12 flex justify-between items-center border-b border-[#e5e5e5]/50 transition-all duration-300">
        <Link href="/" className="flex items-center gap-4 cursor-pointer group">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-[#8B2E2E] text-[#F9F8F4] flex items-center justify-center text-xs md:text-sm font-bold rounded-sm shadow-sm group-hover:bg-[#7a2626] transition-colors font-serif">
            珍
          </div>
          <span className="tracking-[0.2em] md:tracking-[0.3em] text-lg md:text-xl font-bold text-[#1a1a1a]">保利永安</span>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-12 text-sm text-[#666]">
          {navItems.map(item => (
            <Link 
              key={item.name} 
              href={item.path}
              className={`hover:text-[#8B2E2E] transition-colors tracking-[0.2em] relative group py-2 ${isActive(item.path) ? 'text-[#8B2E2E]' : ''}`}
            >
              {item.name}
              <span className={`absolute bottom-0 left-0 h-[1px] bg-[#8B2E2E] transition-all duration-300 group-hover:w-full opacity-50 ${isActive(item.path) ? 'w-full' : 'w-0'}`}></span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-[#1a1a1a] hover:text-[#8B2E2E] transition-colors p-2"
          onClick={() => setIsOpen(true)}
        >
            <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-50 bg-[#F9F8F4] transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
          <div className="flex flex-col h-full p-6">
              <div className="flex justify-between items-center mb-16">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#8B2E2E] text-[#F9F8F4] flex items-center justify-center text-sm font-bold rounded-sm font-serif">
                        珍
                    </div>
                    <span className="tracking-[0.3em] text-xl font-bold text-[#1a1a1a]">保利永安</span>
                 </div>
                 <button onClick={() => setIsOpen(false)} className="text-[#1a1a1a] hover:text-[#8B2E2E] p-2">
                     <X className="w-8 h-8" />
                 </button>
              </div>
              
              <div className="flex flex-col gap-8 items-center justify-center flex-1">
                  {navItems.map(item => (
                    <Link 
                      key={item.name} 
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`text-2xl tracking-[0.2em] font-serif ${isActive(item.path) ? 'text-[#8B2E2E]' : 'text-[#1a1a1a]'}`}
                    >
                      {item.name}
                    </Link>
                  ))}
              </div>

              <div className="text-center text-xs text-[#999] tracking-widest mt-auto mb-8">
                  POLY FOREVERWELL
              </div>
          </div>
      </div>
    </>
  );
}
