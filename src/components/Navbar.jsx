import React from 'react';

export function Navbar({ linkWhatsApp }) {
  return (
    <header className="container mx-auto px-6 py-6 flex justify-between items-center">
      <div className="text-2xl font-bold tracking-tighter">
        Felipe<span className="text-blue-500">.Dev</span>
      </div>
      <a 
        href={linkWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:inline-flex bg-gray-800 hover:bg-gray-700 text-white px-5 py-2 rounded-lg font-semibold transition-all duration-300 border border-gray-700 hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] active:scale-95"
      >
        Falar no WhatsApp
      </a>
    </header>
  );
}