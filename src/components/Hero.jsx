import React from 'react';
import perfilImg from '../assets/perfil.jpeg';

export function Hero({ linkWhatsApp }) {
  return (
    <main className="container mx-auto px-6 py-12 md:py-24 flex flex-col-reverse md:flex-row items-center gap-12 animate-fade-in-up">
      <div className="md:w-1/2 flex flex-col items-start space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Disponível para novos projetos
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
          Sistemas sob medida para <span className="text-blue-500">acelerar seu negócio.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl">
          Sou estudante de Engenharia de Software e gestor de negócio. 
          Uno a visão técnica de um desenvolvedor com a estratégica de um empresário 
          para criar sites e sistemas que geram resultados.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
          <a 
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:bg-blue-500 animate-pulse-glow active:scale-95 flex justify-center items-center gap-2"
          >
            Solicitar Orçamento
          </a>
        </div>
      </div>

      <div className="md:w-1/2 flex justify-center mt-12 md:mt-0">
        <div className="relative w-64 h-64 md:w-80 md:h-80 bg-gray-800 rounded-full border-2 border-gray-700 flex items-center justify-center overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.2)] animate-float group">
          <img src={perfilImg} alt="Felipe Fernandes" className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" />
        </div>
      </div>
    </main>
  );
}