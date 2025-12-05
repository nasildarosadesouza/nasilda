import React from 'react';
import { CAMPAIGN_DATA } from '../constants';
import { TrendingUp, ShoppingBag, Users, Heart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const Dashboard: React.FC = () => {
  const kpiIcons = [TrendingUp, ShoppingBag, Users];

  const funnelData = CAMPAIGN_DATA.funnel.map(f => ({
    name: f.name.split(' ')[0],
    value: f.percentage,
    fullName: f.name
  }));

  const COLORS = ['#d6d3d1', '#a8a29e', '#78716c']; // Stone shades

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <header className="mb-8">
        <h2 className="text-3xl font-serif text-stone-800 mb-2">{CAMPAIGN_DATA.name}</h2>
        <p className="text-stone-500 max-w-3xl text-lg leading-relaxed">
          {CAMPAIGN_DATA.concept}
        </p>
      </header>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CAMPAIGN_DATA.kpis.map((kpi, index) => {
          const Icon = kpiIcons[index] || TrendingUp;
          return (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-stone-500 text-sm font-medium uppercase tracking-wide">{kpi.label}</span>
                <div className="p-2 bg-orange-50 rounded-lg text-orange-400">
                  <Icon size={20} />
                </div>
              </div>
              <div className="text-3xl font-bold text-stone-800">{kpi.value}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Objectives */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
          <h3 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
            <TargetIcon /> Objetivos Estratégicos
          </h3>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="mt-1 min-w-[24px] h-6 rounded-full bg-stone-100 flex items-center justify-center text-xs font-bold text-stone-600">1</div>
              <div>
                <span className="block font-medium text-stone-900">Primário</span>
                <span className="text-stone-600 text-sm">{CAMPAIGN_DATA.objectives.primary}</span>
              </div>
            </li>
            <li className="flex gap-3">
              <div className="mt-1 min-w-[24px] h-6 rounded-full bg-stone-100 flex items-center justify-center text-xs font-bold text-stone-600">2</div>
              <div>
                <span className="block font-medium text-stone-900">Secundário</span>
                <span className="text-stone-600 text-sm">{CAMPAIGN_DATA.objectives.secondary}</span>
              </div>
            </li>
             <li className="flex gap-3">
              <div className="mt-1 min-w-[24px] h-6 rounded-full bg-stone-100 flex items-center justify-center text-xs font-bold text-stone-600">3</div>
              <div>
                <span className="block font-medium text-stone-900">Terciário</span>
                <span className="text-stone-600 text-sm">{CAMPAIGN_DATA.objectives.tertiary}</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Budget Allocation Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
          <h3 className="text-lg font-bold text-stone-800 mb-4">Alocação de Verba (Funil)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e7e5e4" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} tick={{fill: '#57534e', fontSize: 12}} />
                <Tooltip 
                   cursor={{fill: '#f5f5f4'}}
                   contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e7e5e4' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-between text-xs text-stone-500 px-4">
             <span>Topo (20%)</span>
             <span>Meio (30%)</span>
             <span>Fundo (50%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const TargetIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-400"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
);
