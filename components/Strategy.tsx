import React from 'react';
import { CAMPAIGN_DATA } from '../constants';
import { ArrowDown, Facebook, Instagram, Video, ShoppingCart, Users } from 'lucide-react';

export const Strategy: React.FC = () => {
  return (
    <div className="p-8 h-full overflow-y-auto">
       <div className="mb-8">
        <h2 className="text-3xl font-serif text-stone-800 mb-2">Estratégia de Mídia</h2>
        <p className="text-stone-500">
          Estrutura de funil para aquisição, consideração e conversão.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {CAMPAIGN_DATA.funnel.map((stage, index) => {
          // Visual width based on funnel shape
          const widthClass = index === 0 ? 'w-full' : index === 1 ? 'w-4/5' : 'w-3/5';
          const bgClass = index === 0 ? 'bg-stone-200' : index === 1 ? 'bg-stone-300' : 'bg-stone-800 text-white';
          const textClass = index === 2 ? 'text-stone-300' : 'text-stone-600';
          const titleClass = index === 2 ? 'text-white' : 'text-stone-800';
          
          return (
            <div key={index} className="flex flex-col items-center">
              {index > 0 && <ArrowDown className="text-stone-300 my-2" size={24} />}
              
              <div className={`${widthClass} transition-all duration-500 hover:scale-[1.01]`}>
                <div className={`${bgClass} rounded-2xl p-6 shadow-sm relative overflow-hidden`}>
                  {/* Background decoration */}
                  <div className="absolute right-0 top-0 h-full w-2 bg-black/5"></div>
                  
                  <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className={`text-xl font-bold ${titleClass}`}>{stage.name}</h3>
                        <span className={`text-xs font-mono py-1 px-2 rounded ${index === 2 ? 'bg-stone-700' : 'bg-stone-100 text-stone-600'}`}>
                          {stage.percentage}% Verba
                        </span>
                      </div>
                      <p className={`text-sm ${textClass} mb-2`}>
                        <span className="font-semibold">Objetivo:</span> {stage.objective}
                      </p>
                      <p className={`text-sm ${textClass}`}>
                         <span className="font-semibold">Formato:</span> {stage.format}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {index === 0 && <Video className={textClass} />}
                      {index === 1 && <Instagram className={textClass} />}
                      {index === 2 && <ShoppingCart className={textClass} />}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
           <h3 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
             <Facebook size={20} className="text-blue-600"/>
             <Instagram size={20} className="text-pink-600"/>
             Conteúdo Orgânico
           </h3>
           <ul className="list-disc list-inside space-y-2 text-stone-600 text-sm">
             <li><strong className="text-stone-800">Série Bastidores:</strong> Testes de conforto, corte de peças.</li>
             <li><strong className="text-stone-800">Qual é a sua Dilady?</strong> Comparativo de corpos diferentes.</li>
             <li><strong className="text-stone-800">UGC:</strong> Repost de clientes reais (#SeuCorpoSuaDilady).</li>
             <li><strong className="text-stone-800">Canal de Transmissão:</strong> Cupons relâmpago exclusivos.</li>
           </ul>
        </div>

         <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
           <h3 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
             <Users size={20} className="text-purple-600"/>
             Influenciadores
           </h3>
           <div className="space-y-4">
             <div className="p-3 bg-stone-50 rounded-lg">
                <p className="font-semibold text-stone-800 text-sm">Micro-influenciadoras</p>
                <p className="text-xs text-stone-500">Gestante Real • Plus Size Fashionista • Mulher 50+</p>
             </div>
             <div className="p-3 bg-stone-50 rounded-lg">
                <p className="font-semibold text-stone-800 text-sm">Desafio do Conforto</p>
                <p className="text-xs text-stone-500">12 horas usando a peça e documentando nos Stories.</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};