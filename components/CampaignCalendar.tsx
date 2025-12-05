import React from 'react';
import { CAMPAIGN_DATA } from '../constants';
import { Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';

export const CampaignCalendar: React.FC = () => {
  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-serif text-stone-800 mb-2">Cronograma</h2>
        <p className="text-stone-500">
          Planejamento tático de 4 semanas.
        </p>
      </div>

      <div className="relative border-l-2 border-stone-200 ml-4 space-y-12">
        {CAMPAIGN_DATA.calendar.map((week, index) => {
          return (
            <div key={index} className="relative pl-8 group">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-stone-300 group-hover:border-orange-400 group-hover:scale-125 transition-all"></div>
              
              <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-bold tracking-widest text-orange-500 uppercase mb-1 block">
                      Semana {week.week}
                    </span>
                    <h3 className="text-xl font-bold text-stone-800">{week.theme}</h3>
                  </div>
                  <div className="px-3 py-1 bg-stone-100 rounded-full text-sm font-medium text-stone-600">
                    Foco: {week.focus}
                  </div>
                </div>

                <div className="space-y-3">
                  {week.actions.map((action, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-stone-400 mt-0.5" />
                      <span className="text-stone-600 text-sm">{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
