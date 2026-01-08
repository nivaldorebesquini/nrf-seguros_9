import React from 'react';
import { Building2 } from 'lucide-react';

const History: React.FC = () => {
  const profileImage = "https://i.postimg.cc/PxqK1j9q/Foto-2-para-site.jpg";

  return (
    <section id="historia" className="py-24 bg-white overflow-hidden border-t border-slate-100 relative">
      <div className="absolute top-[-5%] right-[-10%] pointer-events-none select-none opacity-[0.02] z-0">
        <span className="text-[10rem] md:text-[15rem] lg:text-[20rem] font-sans font-black text-blue-900 leading-none tracking-tighter whitespace-nowrap">
          NRF Seguros
        </span>
      </div>

      <div className="absolute bottom-[-5%] left-[-15%] pointer-events-none select-none opacity-[0.02] z-0">
        <span className="text-[10rem] md:text-[15rem] lg:text-[20rem] font-sans font-black text-blue-900 leading-none tracking-tighter whitespace-nowrap rotate-[-10deg]">
          NRF Seguros
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="relative animate-in fade-in slide-in-from-left duration-1000">
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-slate-50">
              <img 
                src={profileImage} 
                alt="Nivaldo Rebesquini Filho - Trajetória" 
                className="w-full h-auto object-cover object-top aspect-[4/5]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop";
                }}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-900/10 rounded-full blur-2xl"></div>
            <div className="absolute top-10 -left-10 w-24 h-24 bg-blue-900/5 rounded-full blur-xl"></div>
          </div>

          <div className="space-y-8 animate-in fade-in slide-in-from-right duration-1000">
            <div className="space-y-2">
              <p className="text-blue-900 font-bold text-sm uppercase tracking-[0.2em]">Trajetória e Valores</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950">
                Minha História
              </h2>
            </div>

            <div className="space-y-6 text-slate-700 leading-relaxed text-lg text-justify">
              <p>
                <span className="font-bold text-blue-900">Nivaldo Rebesquini Filho</span>, 44 anos, cristão, formado em <span className="italic">Engenharia Mecânica</span> em 2014 e com passagem por grandes multinacionais do ramo metalúrgico e automobilístico.
              </p>
              
              <p>
                Já atuava com seguros de forma paralela, fazendo o seguro dos carros dos seus colegas em parceria com uma amiga que possuía uma corretora. Mas em 2020 negou propostas para trabalhar no exterior para se dedicar definitivamente ao ramo dos seguros.
              </p>

              <div className="p-6 bg-slate-50 rounded-2xl border-l-4 border-blue-900 flex items-start space-x-4">
                <Building2 className="h-6 w-6 text-blue-900 mt-1 flex-shrink-0" />
                <p className="text-base italic">
                  Foi quando fundou a <span className="font-bold">NRF Corretora de Seguros</span> e começou a atuar junto à grandes corretoras do mercado, como a corretora <span className="font-bold">Revise Seu Plano</span>, dos seus amigos <span className="font-bold">Daniel Buontempo</span> e <span className="font-bold">Raphael Santisi</span>, aos quais deve imensa gratidão e ainda seguem como parceiros comerciais e de negócios.
                </p>
              </div>

              <p>
                Agora, focado em alavancar a NRF Seguros, Nivaldo Rebesquini e seu time de especialistas, atendem a clientes exigentes que desejam um atendimento personalizado e humanizado e que buscam a redução nos custos das suas apólices priorizando a manutenção ou a melhoria das coberturas atuais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;