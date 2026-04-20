import React from 'react';

// Componente de Serviços
export function Services() {
  return (
    <section id="sobre" className="border-t border-gray-800 bg-gray-900/50 py-20 mt-12">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">O que eu desenvolvo</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(59,130,246,0.2)] active:border-blue-500 active:-translate-y-2 active:shadow-[0_10px_30px_rgba(59,130,246,0.2)] transition-all duration-300 group cursor-default">
            <h3 className="text-2xl font-bold mb-4 text-gray-100 group-hover:text-blue-400 group-active:text-blue-400 transition-colors">Sites Institucionais</h3>
            <p className="text-gray-400 leading-relaxed">
              Landing pages profissionais otimizadas para conversão.
            </p>
          </div>
          <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(59,130,246,0.2)] active:border-blue-500 active:-translate-y-2 active:shadow-[0_10px_30px_rgba(59,130,246,0.2)] transition-all duration-300 group cursor-default">
            <h3 className="text-2xl font-bold mb-4 text-gray-100 group-hover:text-blue-400 group-active:text-blue-400 transition-colors">Sistemas Web</h3>
            <p className="text-gray-400 leading-relaxed">
              Plataformas de gestão para automatizar processos internos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}