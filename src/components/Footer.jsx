import React from 'react';

export function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800 bg-gray-900 py-10 mt-auto">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-gray-400 text-sm text-center md:text-left">
          &copy; {anoAtual} Felipe Fernandes. Todos os direitos reservados.
        </div>

        <div className="flex gap-6 text-sm font-medium">
          <a href="https://linkedin.com/in/seulink" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 hover:-translate-y-1 transition-all inline-block">
            LinkedIn
          </a>
          <a href="https://github.com/seugithub" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 hover:-translate-y-1 transition-all inline-block">
            GitHub
          </a>
          <a href="https://instagram.com/felipe_fernandeskeys" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 hover:-translate-y-1 transition-all inline-block">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}