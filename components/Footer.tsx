import React from 'react';
import { ShieldCheck, Phone, Mail, Briefcase, Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  onWorkClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onWorkClick }) => {
  return (
    <footer className="bg-blue-950 text-white py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 mb-12">
          
          {/* Coluna 1: Identidade da Marca */}
          <div className="flex flex-col items-start text-left">
            <div 
              className="flex items-center space-x-3 mb-6 group cursor-pointer" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ShieldCheck className="h-10 w-10 text-white" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white leading-none">NRF</span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-blue-300 font-medium">Corretora de Seguros</span>
              </div>
            </div>
            <p className="text-blue-400/80 text-xs leading-relaxed max-w-xs mb-4 uppercase tracking-widest font-semibold">
              Especialistas em auditoria de apólices e redução estratégica de custos.
            </p>
            <p className="text-blue-500/60 text-[10px] uppercase tracking-widest font-bold">
              CNPJ: 39.558.026/0001-95
            </p>
          </div>

          {/* Coluna 2: Contatos Diretos */}
          <div className="flex flex-col items-start text-left">
            <p className="text-blue-300 font-bold uppercase tracking-[0.25em] text-[10px] mb-6 border-b border-blue-800 pb-2 w-full">
              Nossos contatos:
            </p>
            <div className="space-y-4 w-full">
              <a 
                href="https://wa.me/5511949183292" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors group"
              >
                <div className="p-2 bg-blue-900/40 rounded-lg group-hover:bg-blue-900 transition-colors">
                  <Phone className="h-4 w-4 text-blue-300" />
                </div>
                <span className="text-sm font-medium">+55 11 94918-3292</span>
              </a>

              <a 
                href="mailto:contato@nrfseguros.com.br" 
                className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors group overflow-hidden"
              >
                <div className="p-2 bg-blue-900/40 rounded-lg group-hover:bg-blue-900 transition-colors">
                  <Mail className="h-4 w-4 text-blue-300" />
                </div>
                <span className="text-sm font-medium truncate">contato@nrfseguros.com.br</span>
              </a>
            </div>
          </div>

          {/* Coluna 3: Social e Ações */}
          <div className="flex flex-col items-start text-left">
            <p className="text-blue-300 font-bold uppercase tracking-[0.25em] text-[10px] mb-6 border-b border-blue-800 pb-2 w-full">
              Conecte-se conosco:
            </p>
            <div className="flex items-center space-x-4 mb-8">
              <a 
                href="https://www.instagram.com/nivaldorebesquini/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-xl border border-blue-800/50 text-blue-300 hover:text-white hover:bg-blue-900/50 transition-all hover:scale-105"
                title="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/nivaldo-rebesquini/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-xl border border-blue-800/50 text-blue-300 hover:text-white hover:bg-blue-900/50 transition-all hover:scale-105"
                title="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>

            {onWorkClick && (
              <button 
                onClick={onWorkClick}
                className="inline-flex items-center space-x-2 text-blue-300 hover:text-white transition-all text-[10px] font-bold border border-blue-800 hover:border-blue-700 px-6 py-3 rounded-lg bg-blue-900/20 active:scale-95 uppercase tracking-widest w-full justify-center md:w-auto"
              >
                <Briefcase className="h-3 w-3" />
                <span>Trabalhe Conosco</span>
              </button>
            )}
          </div>
        </div>

        {/* Linha de Copyright Final */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-blue-500/50 text-[9px] uppercase tracking-[0.2em] font-bold space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} NRF Corretora de Seguros — Todos os direitos reservados</p>
          <div className="flex space-x-6">
            <span className="cursor-default">Ética</span>
            <span className="cursor-default">Transparência</span>
            <span className="cursor-default">Segurança</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;