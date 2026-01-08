import React, { useState, useEffect } from 'react';
import { X, Send, ShieldCheck, ClipboardCheck } from 'lucide-react';
import { ServiceType } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: ServiceType;
}

const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, initialService }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: ServiceType.HEALTH,
    planType: '', // 'Pessoa Jurídica' | 'Pessoa Física'
    cnpj: '',
    livesCount: '',
    currentInsurer: '',
    valueRange: ''
  });

  const healthInsurers = [
    "SulAmérica", "Bradesco Saúde", "Amil", "Unimed", "NotreDame Intermédica", 
    "Porto Saúde", "Omint", "Care Plus", "Allianz Saúde", "Outra"
  ];

  const generalInsurers = [
    "Porto Seguro", "Azul Seguros", "Liberty Seguros", "HDI Seguros", "Tokio Marine", 
    "Allianz", "Sompo", "Mapfre", "Bradesco Auto/RE", "Suhai", "Outra"
  ];

  const valueRanges = [
    "Até R$ 1.500",
    "R$ 1.501 a R$ 3.000",
    "R$ 3.001 a R$ 5.000",
    "R$ 5.001 a R$ 8.000",
    "R$ 8.001 a R$ 10.000",
    "R$ 10.001 a R$ 15.000",
    "Acima de R$ 15.000"
  ];

  const livesOptions = [
    "1 vida", "2 vidas", "3 vidas", "4 vidas", "5 vidas", 
    "6 vidas", "7 vidas", "8 vidas", "9 vidas", "10 vidas", 
    "Acima de 10 vidas"
  ];

  const planTypeOptions = ["Pessoa Jurídica", "Pessoa Física"];

  // Reseta campos dependentes ao trocar de categoria de serviço
  const handleServiceChange = (newService: ServiceType) => {
    setFormData(prev => ({
      ...prev,
      service: newService,
      currentInsurer: '',
      valueRange: '',
      livesCount: '',
      planType: '',
      cnpj: ''
    }));
  };

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, service: initialService }));
    }
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isHealth = formData.service === ServiceType.HEALTH;
    const period = isHealth ? 'Mensal' : 'Anual';
    
    let extraFields = '';
    if (isHealth) {
      extraFields += `*Tipo de Plano:* ${formData.planType}\n`;
      if (formData.planType === 'Pessoa Jurídica' && formData.cnpj) {
        extraFields += `*CNPJ:* ${formData.cnpj}\n`;
      }
      extraFields += `*Vidas no Plano:* ${formData.livesCount}\n`;
    }
    
    const message = encodeURIComponent(
      `*Solicitação de Auditoria - NRF Seguros*\n\n` +
      `*Nome:* ${formData.name}\n` +
      `*E-mail:* ${formData.email}\n` +
      `*WhatsApp:* ${formData.phone}\n` +
      `*Serviço:* ${formData.service}\n` +
      extraFields +
      `*Operadora Atual:* ${formData.currentInsurer}\n` +
      `*Investimento ${period} Aproximado:* ${formData.valueRange}`
    );
    // Número atualizado para 5511949183292
    window.open(`https://wa.me/5511949183292?text=${message}`, '_blank');
    onClose();
  };

  const insurersList = formData.service === ServiceType.HEALTH ? healthInsurers : generalInsurers;
  const valueLabel = formData.service === ServiceType.HEALTH ? 'Custo Mensal Aproximado' : 'Custo Anual Aproximado';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-950/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative animate-in fade-in zoom-in duration-300" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-blue-900 p-2 z-10">
          <X className="h-6 w-6" />
        </button>
        
        <div className="bg-blue-900 p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10 flex items-center space-x-3 mb-2">
            <div className="p-2 bg-blue-800 rounded-lg">
              <ClipboardCheck className="h-5 w-5 text-blue-300" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-200">Auditoria Estratégica</span>
          </div>
          <h2 className="text-3xl font-serif font-bold relative z-10">Análise de Apólice</h2>
          <p className="text-blue-100/80 text-sm mt-2 relative z-10">Insira os dados da sua apólice e um especialista entrará em contato com você.</p>
        </div>

        <div className="p-8 max-h-[75vh] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Nome Completo</label>
                <input 
                  required 
                  placeholder="Seu nome" 
                  autoComplete="name"
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-900 transition-all" 
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">WhatsApp</label>
                <input 
                  required 
                  type="tel"
                  autoComplete="tel"
                  placeholder="(00) 00000-0000" 
                  value={formData.phone} 
                  onChange={e => setFormData({...formData, phone: e.target.value})} 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-900 transition-all" 
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Seu melhor email</label>
              <input 
                required 
                type="email"
                autoComplete="email"
                placeholder="seu@email.com" 
                value={formData.email} 
                onChange={e => setFormData({...formData, email: e.target.value})} 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-900 transition-all" 
              />
            </div>

            <div className={`grid grid-cols-1 ${formData.service === ServiceType.HEALTH ? 'md:grid-cols-2' : ''} gap-4`}>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Interesse Principal</label>
                <select 
                  value={formData.service} 
                  onChange={e => handleServiceChange(e.target.value as ServiceType)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-900 transition-all"
                >
                  <option value={ServiceType.HEALTH}>Plano de Saúde</option>
                  <option value={ServiceType.VEHICLE}>Seguro Veicular</option>
                  <option value={ServiceType.RESIDENTIAL}>Seguro Residencial</option>
                </select>
              </div>

              {formData.service === ServiceType.HEALTH && (
                <div className="space-y-1 animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Tipo de plano</label>
                  <select 
                    required
                    value={formData.planType} 
                    onChange={e => setFormData({...formData, planType: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-900 transition-all"
                  >
                    <option value="">Selecione...</option>
                    {planTypeOptions.map(item => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {formData.service === ServiceType.HEALTH && (
              <div className={`grid grid-cols-1 ${formData.planType === 'Pessoa Jurídica' ? 'md:grid-cols-2' : ''} gap-4 animate-in fade-in slide-in-from-top-2 duration-300`}>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Quantidade de vidas no plano</label>
                  <select 
                    required
                    value={formData.livesCount} 
                    onChange={e => setFormData({...formData, livesCount: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-900 transition-all"
                  >
                    <option value="">Selecione...</option>
                    {livesOptions.map(item => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>

                {formData.planType === 'Pessoa Jurídica' && (
                  <div className="space-y-1 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">CNPJ (Opcional)</label>
                    <input 
                      placeholder="00.000.000/0000-00" 
                      autoComplete="organization"
                      value={formData.cnpj} 
                      onChange={e => setFormData({...formData, cnpj: e.target.value})} 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-900 transition-all" 
                    />
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Operadora Atual</label>
                <select 
                  required
                  value={formData.currentInsurer} 
                  onChange={e => setFormData({...formData, currentInsurer: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-900 transition-all"
                >
                  <option value="">Selecione...</option>
                  {insurersList.map(item => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">{valueLabel}</label>
                <select 
                  required
                  value={formData.valueRange} 
                  onChange={e => setFormData({...formData, valueRange: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-900 transition-all"
                >
                  <option value="">Selecione a faixa...</option>
                  {valueRanges.map(item => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-900 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center space-x-2 hover:bg-blue-950 transition-all active:scale-95 mt-6">
              <span>Solicitar contato</span>
              <Send className="h-4 w-4" />
            </button>
            <p className="text-center text-[10px] text-slate-400 flex items-center justify-center space-x-1">
              <ShieldCheck className="h-3 w-3" />
              <span>Seus dados estão protegidos pela LGPD.</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuoteModal;