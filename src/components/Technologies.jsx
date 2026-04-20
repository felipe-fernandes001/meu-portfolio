import React from 'react';

export function Technologies() {
  // Lista de tecnologias com suas respectivas cores (estilo Neon)
  const techs = [
    { name: 'React', color: 'text-cyan-400', bg: 'bg-cyan-400/10', border: 'border-cyan-400/20' },
    { name: 'Tailwind CSS', color: 'text-sky-400', bg: 'bg-sky-400/10', border: 'border-sky-400/20' },
    { name: 'JavaScript', color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' },
    { name: 'Node.js', color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    { name: 'PostgreSQL', color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20' },
    { name: 'GitHub', color: 'text-white', bg: 'bg-white/10', border: 'border-white/20' },
    { name: 'Vercel', color: 'text-gray-300', bg: 'bg-gray-300/10', border: 'border-gray-300/20' },
    { name: 'SaaS Logic', color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/20' },
  ];

  return (
    <section className="border-t border-gray-800 bg-gray-900 py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">Tecnologias que utilizo</h2>
      </div>

      {/* Contêiner pai: define a janela invisível e corta tudo que sair da tela */}
      <div className="overflow-hidden whitespace-nowrap w-full">
        {/* Contêiner filho: tem a largura máxima (w-max) e executa a animação linear */}
        <div className="flex w-max gap-8 md:gap-12 animate-scroll px-4">
          {[...techs, ...techs].map((tech, index) => (
            <div 
              key={index} 
              className={`flex items-center gap-2 px-6 py-3 rounded-full border ${tech.bg} ${tech.border} hover:-translate-y-1 transition-transform duration-300 cursor-default shadow-lg`}
            >
              {/* Ponto pulsante para dar um efeito de "ativo/online" */}
              <span className={`w-2 h-2 rounded-full bg-current animate-pulse ${tech.color}`}></span>
              <span className={`font-semibold ${tech.color}`}>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}