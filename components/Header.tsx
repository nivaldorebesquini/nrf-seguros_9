import React, { useState } from 'react';
import { ShieldCheck, Menu, X } from 'lucide-react';

interface HeaderProps {
  onQuoteClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onQuoteClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Altura aproximada do header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="sticky top-0 z-[80] bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div 
            className="flex items-center space-x-2 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ShieldCheck className="h-8 w-8 text-blue-900" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-blue-950 leading-none">NRF</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500">Corretora de Seguros</span>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <button 
              onClick={() => scrollToSection('servicos')} 
              className="text-sm font-bold text-slate-600 hover:text-blue-900 transition-colors"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('sobre')} 
              className="text-sm font-bold text-slate-600 hover:text-blue-900 transition-colors"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('historia')} 
              className="text-sm font-bold text-slate-600 hover:text-blue-900 transition-colors"
            >
              Minha História
            </button>
            <button 
              onClick={onQuoteClick} 
              className="bg-blue-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-950 transition-all active:scale-95 shadow-md"
            >
              Solicitar Cotação
            </button>
          </nav>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="md:hidden p-2 text-blue-950 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`md:hidden absolute w-full bg-white border-b border-slate-200 transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
          <button 
            onClick={() => scrollToSection('servicos')} 
            className="w-full text-left py-3 px-4 text-slate-600 font-bold hover:bg-slate-50 rounded-xl"
          >
            Nossos Serviços
          </button>
          <button 
            onClick={() => scrollToSection('sobre')} 
            className="w-full text-left py-3 px-4 text-slate-600 font-bold hover:bg-slate-50 rounded-xl"
          >
            Sobre a NRF
          </button>
          <button 
            onClick={() => scrollToSection('historia')} 
            className="w-full text-left py-3 px-4 text-slate-600 font-bold hover:bg-slate-50 rounded-xl"
          >
            Minha História
          </button>
          <div className="pt-2">
            <button 
              onClick={() => { setIsMenuOpen(false); onQuoteClick(); }} 
              className="w-full bg-blue-900 text-white py-4 rounded-xl font-bold shadow-lg"
            >
              Solicitar Cotação Gratuita
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;