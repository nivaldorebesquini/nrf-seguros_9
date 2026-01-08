import React, { useState } from 'react';
import { Users, ChevronLeft, ChevronRight, Quote, ClipboardCheck } from 'lucide-react';
import { ServiceType } from '../types';

const testimonials = [
  {
    text: "Nivaldo, existe um divisor de águas entre antes de você e depois de você a respeito do nosso plano de saúde. Nós em casa sentimos muita segurança em tudo que você nos orientou. Nós somos muito gratos pela sua atenção, carinho e dedicação conosco.",
    author: "Odair Franceschet"
  },
  {
    text: "Eu achei fantástico o trabalho de redução de custos do meu plano de saúde e ainda melhorando o padrão do meu plano. Foi feito um estudo minucioso e estou extremamente feliz. Sou fã de carteirinha.",
    author: "Dra. Paloma Raiane Vargas"
  },
  {
    text: "Quero agradecer muito por todo trabalho realizado durante o meu processo de mudança do convênio, tudo foi realizado com muito profissionalismo e tranquilidade. Deixo aqui minha gratidão pelo atendimento humanizado.",
    author: "Simone dos Santos B."
  }
];

interface TestimonialsProps {
  onQuoteClick: (service?: ServiceType) => void;
}

const Testimonials: React.FC<TestimonialsProps> = ({ onQuoteClick }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
      {/* Marca d'água Grande Central */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.02] z-0 w-full text-center">
        <span className="text-[10rem] md:text-[15rem] lg:text-[20rem] font-sans font-black text-blue-900 leading-none tracking-tighter whitespace-nowrap">
          NRF Seguros
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <div className="flex flex-col items-center space-y-8">
          <div className="p-4 bg-white rounded-full shadow-sm">
            <Users className="h-8 w-8 text-blue-900" />
          </div>
          
          <p className="text-xl md:text-2xl font-serif font-medium text-blue-950 max-w-3xl">
            "Temos centenas de clientes satisfeitos com redução real de custos e manutenção integral de coberturas."
          </p>

          <div className="relative w-full max-w-4xl mx-auto px-12 py-8 bg-white rounded-3xl shadow-sm border border-slate-100">
            <Quote className="absolute top-4 left-6 h-8 w-8 text-blue-100" />
            <div className="min-h-[180px] flex flex-col justify-center transition-all duration-500">
              <p className="text-lg text-slate-700 italic mb-6">{testimonials[activeIndex].text}</p>
              <p className="font-bold text-blue-900 tracking-widest text-sm">— {testimonials[activeIndex].author}</p>
            </div>

            <button onClick={prevTestimonial} className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-blue-900 transition-transform active:scale-90"><ChevronLeft className="h-8 w-8" /></button>
            <button onClick={nextTestimonial} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-blue-900 transition-transform active:scale-90"><ChevronRight className="h-8 w-8" /></button>
          </div>

          <div className="pt-4 flex flex-col items-center space-y-6">
            <p className="text-blue-900 font-bold uppercase tracking-[0.25em] text-sm animate-pulse">
              Junte-se a eles
            </p>
            
            <button onClick={() => onQuoteClick()} className="bg-blue-900 hover:bg-blue-950 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl flex items-center space-x-3 active:scale-95 group transition-all">
              <ClipboardCheck className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span>Solicitar uma cotação</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;