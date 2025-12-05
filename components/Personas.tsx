import React from 'react';
import { CAMPAIGN_DATA } from '../constants';
import { User, Heart, Sparkles, Briefcase } from 'lucide-react';

export const Personas: React.FC = () => {
  const getIcon = (id: string) => {
    switch(id) {
      case 'nova-mae': return Heart;
      case 'mulher-real': return Sparkles;
      case 'pratica': return Briefcase;
      default: return User;
    }
  };

  const getGradient = (id: string) => {
     switch(id) {
      case 'nova-mae': return "from-rose-50 to-orange-50 border-rose-100";
      case 'mulher-real': return "from-purple-50 to-pink-50 border-purple-100";
      case 'pratica': return "from-blue-50 to-stone-50 border-blue-100";
      default: return "from-stone-50 to-stone-100 border-stone-200";
    }
  };

  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-serif text-stone-800 mb-2">Público-Alvo</h2>
        <p className="text-stone-500">
          Segmentação estratégica para personalização da comunicação e oferta.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CAMPAIGN_DATA.personas.map((persona) => {
          const Icon = getIcon(persona.id);
          const gradientClass = getGradient(persona.id);

          return (
            <div key={persona.id} className={`bg-gradient-to-br ${gradientClass} border rounded-2xl p-6 relative overflow-hidden group hover:shadow-lg transition-all duration-300`}>
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon size={120} />
              </div>

              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-stone-700 mb-6">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-bold text-stone-800 mb-2">{persona.name}</h3>
                <div className="inline-block px-3 py-1 bg-white/60 backdrop-blur-sm rounded-full text-xs font-semibold text-stone-600 mb-4 border border-white/50">
                  Linha: {persona.productLine}
                </div>

                <p className="text-stone-600 text-sm leading-relaxed mb-6 min-h-[60px]">
                  {persona.description}
                </p>

                <div className="space-y-3">
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Necessidades</p>
                  <div className="flex flex-wrap gap-2">
                    {persona.needs.map((need, i) => (
                      <span key={i} className="px-3 py-1 bg-white rounded-md text-sm text-stone-600 shadow-sm border border-stone-100">
                        {need}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
