"use client";
import React from 'react';

export default function ImageCarousel() {
  const images = [
    '/img/01.png',
    '/img/02.png',
    '/img/03.png',
    '/img/04.png',
    '/img/05.png',
    '/img/06.png',
    '/img/07.png',
    '/img/08.png',
    '/img/09.png',
    '/img/10.png',
    '/img/11.png',
    '/img/12.png',
  ];

  return (
    <div className="w-full bg-[#f0ede6] py-20 border-t border-[#e5e5e5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <span className="text-[#8B2E2E] tracking-[0.2em] text-sm block mb-4">HIGHLIGHTS</span>
          <h2 className="text-3xl tracking-[0.2em] text-[#1a1a1a]">典藏预览</h2>
      </div>

      <div className="relative w-full">
        {/* Scrolling Container */}
        {/* Animation duration increased to 80s to maintain elegant speed with more images */}
        <div 
          className="flex w-max animate-scroll pause-on-hover"
          style={{ animationDuration: '80s' }}
        >
          {/* First set of images */}
          {images.map((src, index) => (
            <div key={`original-${index}`} className="w-[300px] md:w-[400px] h-[250px] mx-4 relative group cursor-pointer">
               <div className="w-full h-full bg-[#eaddcf] rounded-sm shadow-md overflow-hidden border border-[#d6d3cc]">
                  <img
                    src={src}
                    alt={`Collection ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 sepia-[0.1] group-hover:sepia-0"
                  />
               </div>
            </div>
          ))}
          
          {/* Duplicate set for seamless loop */}
          {images.map((src, index) => (
            <div key={`duplicate-${index}`} className="w-[300px] md:w-[400px] h-[250px] mx-4 relative group cursor-pointer">
               <div className="w-full h-full bg-[#eaddcf] rounded-sm shadow-md overflow-hidden border border-[#d6d3cc]">
                  <img
                    src={src}
                    alt={`Collection ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 sepia-[0.1] group-hover:sepia-0"
                  />
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
