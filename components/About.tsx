import React from 'react';
import { Calendar, CheckCircle2, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  const profileImage = "https://i.postimg.cc/mr11WbXp/nivaldo-nrf-jpg.jpg";

  return (
    <section id="sobre" className="py-24 bg-slate-50 overflow-hidden relative">
      {/* Marcas d'água Grandes - Estratégicas */}
      <div className="absolute bottom-[5%] left-[-10%] pointer-events-none select-none opacity-[0.02] z-0">
        <span className="text-[10rem] md:text-[15rem] lg:text-[20rem] font-sans font-black text-blue-900 leading-none tracking-tighter whitespace-nowrap rotate-[-5deg]">
          NRF Seguros
        </span>
      </div>

      <div className="absolute top-[-5%] right-[-15%] pointer-events-none select-none opacity-[0.02] z-0">
        <span className="text-[10rem] md:text-[15rem] lg:text-[20rem] font-sans font-black text-blue-900 leading-none tracking-tighter whitespace-nowrap rotate-[10deg]">
          NRF Seguros
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="order-2 lg:order-1 space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-blue-900 font-bold text-sm uppercase tracking-widest">
                <Calendar className="h-4 w-4" />
                <span>Desde 2020</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950">
                Sobre a NRF Seguros
              </h2>
            </div>

            <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
              <p className="text-justify">
                Criada em <span className="font-bold text-blue-900">26/10/2020</span> por Nivaldo Rebesquini Filho, a NRF Seguros já proporcionou aos seus clientes <span className="font-bold text-blue-900">mais de 5 milhões de reais em economia financeira</span> através de um atendimento profissional e humanizado para clientes exigentes que buscam otimização de custos em seus planos de saúde e em seguros gerais.
              </p>
              
              <div className="flex space-x-4">
                <div className="mt-1 flex-shrink-0"><CheckCircle2 className="h-5 w-5 text-blue-900" /></div>
                <p className="text-justify">
                  Analisamos a sua apólice, rede credenciada e seu histórico de saúde e, caso seja recomendado no momento, fazemos a migração da sua seguradora visando a redução de custos com a manutenção das características que são importantes pra você.
                </p>
              </div>

              <div className="flex space-x-4">
                <div className="mt-1 flex-shrink-0"><CheckCircle2 className="h-5 w-5 text-blue-900" /></div>
                <p className="text-justify">
                  Segurança e transparência total durante todo o processo de migração mantendo você informado sobre cada etapa da migração até a sua conclusão.
                </p>
              </div>

              <div className="flex space-x-4">
                <div className="mt-1 flex-shrink-0"><CheckCircle2 className="h-5 w-5 text-blue-900" /></div>
                <p className="text-justify">
                  Fazemos o acompanhamento anual em 100% das apólices para evitar o acúmulo dos seguidos reajustes anuais garantindo assim que você esteja sempre na melhor opção do mercado pagando sempre o melhor valor.
                </p>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 animate-in fade-in slide-in-from-right duration-1000">
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-4 border-white">
              <img 
                src={profileImage} 
                alt="Nivaldo Rebesquini Filho - NRF Seguros" 
                className="w-full h-auto object-cover aspect-[3/4]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop";
                }}
              />
            </div>
            
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-blue-900/5 rounded-full -z-0"></div>
            
            <div className="absolute bottom-8 right-8 z-20 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/20 hidden md:block transform hover:scale-105 transition-transform duration-300">
              <p className="text-blue-950 font-bold text-xl leading-tight">Nivaldo Rebesquini Filho</p>
              <p className="text-blue-900 font-semibold text-xs uppercase tracking-widest mt-1">Sócio fundador</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;