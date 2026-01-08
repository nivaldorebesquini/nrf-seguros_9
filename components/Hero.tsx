import React from 'react';
import { TrendingDown } from 'lucide-react';
import { ServiceType } from '../types';

interface HeroProps {
  onQuoteClick: (service?: ServiceType) => void;
}

const Hero: React.FC<HeroProps> = ({ onQuoteClick }) => {
  const heroImage = "https://i.postimg.cc/pdVz9B5J/familia-segura-opcao-3.png";

  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('servicos');
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative bg-blue-950 text-white py-20 lg:py-32 overflow-hidden">
      {/* Marcas d'água Estratégicas */}
      <div className="absolute top-0 left-[-5%] pointer-events-none select-none opacity-[0.03] z-0 p-4">
        <span className="text-[6rem] md:text-[10rem] lg:text-[14rem] font-sans font-black text-white leading-none tracking-tighter whitespace-nowrap">
          NRF Seguros
        </span>
      </div>
      
      <div className="absolute bottom-0 left-[15%] md:left-[25%] lg:left-[35%] pointer-events-none select-none opacity-[0.03] z-0 p-4">
        <span className="text-[6rem] md:text-[10rem] lg:text-[14rem] font-sans font-black text-white leading-none tracking-tighter whitespace-nowrap">
          NRF Seguros
        </span>
      </div>

      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-800/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center space-x-2 bg-blue-800/40 border border-blue-700/50 px-3 py-1 rounded-full text-xs font-semibold mb-6">
              <TrendingDown className="h-4 w-4 text-blue-300" />
              <span className="text-blue-100 font-medium uppercase tracking-wider">Consultoria em Redução de Custos</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
              <span className="text-blue-400">Reduza os custos</span> do seu seguro <span className="text-blue-400">mantendo as coberturas</span> mais importantes para você.
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-xl text-justify leading-relaxed">
              Na NRF Seguros, nossa prioridade é analisar sua apólice atual e encontrar formas reais de economia sem abrir mão das suas coberturas.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => onQuoteClick()} 
                className="bg-white text-blue-950 hover:bg-slate-100 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl active:scale-95"
              >
                Solicitar Cotação Gratuita
              </button>
              <button 
                onClick={scrollToServices} 
                className="inline-flex items-center justify-center border-2 border-white/20 hover:border-white/40 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:bg-white/5"
              >
                Nossos Serviços
              </button>
            </div>
          </div>

          <div className="hidden lg:block relative animate-in fade-in slide-in-from-right duration-1000">
            <div className="flex flex-col items-center">
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 bg-blue-900/20 aspect-[4/3] w-full">
                <img 
                  src={heroImage} 
                  alt="Proteção NRF Seguros" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent pointer-events-none"></div>
              </div>
              
              <div className="mt-8 px-6 py-4 text-center max-w-md bg-blue-900/30 rounded-2xl border border-blue-800/50 backdrop-blur-sm shadow-inner transform hover:scale-[1.02] transition-transform">
                <p className="text-blue-100 font-medium italic text-lg leading-relaxed">
                  "Ter um seguro é garantir a tranquilidade da sua família. Mas você não precisa pagar mais caro por isto."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;