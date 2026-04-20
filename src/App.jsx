import React from 'react';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { Services } from './components/Services.jsx';
import { Footer } from './components/Footer.jsx';
import { Technologies } from './components/Technologies.jsx';

function App() {
  // Configuração do link do WhatsApp
  const numeroWhatsApp = "5599985457391"; 
  const mensagem = "Olá, Felipe! Acessei seu portfólio e gostaria de fazer um orçamento para um projeto.";
  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans selection:bg-blue-500 selection:text-white">
      <Navbar linkWhatsApp={linkWhatsApp} />
      <Hero linkWhatsApp={linkWhatsApp} />
      <Services />
      <Technologies />
      <Footer />

      {/* Botão Fixo do WhatsApp */}
      <a 
        href={linkWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-400 text-white p-4 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.5)] hover:shadow-[0_0_30px_rgba(34,197,94,0.8)] hover:-translate-y-1 active:scale-95 transition-all duration-300 animate-bounce flex items-center justify-center group"
        aria-label="Falar no WhatsApp"
      >
        <svg className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.126.556 4.195 1.614 6.012L.15 24l6.103-1.465c1.76.993 3.766 1.516 5.778 1.516 6.646 0 12.031-5.385 12.031-12.031C24.062 5.385 18.677 0 12.031 0zm0 21.996c-1.802 0-3.565-.483-5.111-1.396l-.366-.217-3.799.913.931-3.705-.238-.379c-.999-1.595-1.527-3.428-1.527-5.281 0-5.508 4.487-9.995 9.995-9.995 5.508 0 9.995 4.487 9.995 9.995 0 5.508-4.487 9.995-9.995 9.995z"/>
          <path d="M17.481 15.352c-.302-.151-1.785-.883-2.062-.985-.276-.101-.478-.151-.678.151-.202.302-.78 1.006-.956 1.207-.176.202-.352.226-.654.076-1.503-.757-2.651-1.637-3.66-3.08-.255-.366.168-.291.738-1.488.075-.151.038-.276-.038-.427-.075-.151-.678-1.635-.93-2.239-.245-.589-.494-.509-.678-.518-.176-.008-.377-.008-.578-.008-.201 0-.528.076-.804.402-.276.327-1.055 1.031-1.055 2.515 0 1.484 1.08 2.917 1.231 3.118.151.201 2.126 3.245 5.148 4.545.719.309 1.279.493 1.716.632.721.228 1.378.196 1.867.119.548-.086 1.785-.73 2.036-1.434.252-.704.252-1.308.176-1.434-.075-.126-.276-.201-.578-.352z"/>
        </svg>
      </a>
    </div>
  );
}

export default App;