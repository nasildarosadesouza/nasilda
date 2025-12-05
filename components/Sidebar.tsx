import React from 'react';
import { Tab } from '../types';
import { LayoutDashboard, Users, Target, Calendar, Sparkles } from 'lucide-react';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: Tab.DASHBOARD, label: 'Visão Geral', icon: LayoutDashboard },
    { id: Tab.PERSONAS, label: 'Personas', icon: Users },
    { id: Tab.STRATEGY, label: 'Estratégia & Funil', icon: Target },
    { id: Tab.CALENDAR, label: 'Calendário', icon: Calendar },
    { id: Tab.AI_CREATOR, label: 'Assistente IA', icon: Sparkles },
  ];

  return (
    <div className="w-64 bg-stone-900 text-stone-100 h-screen fixed left-0 top-0 flex flex-col shadow-xl z-10">
      <div className="p-6 border-b border-stone-700">
        <h1 className="text-2xl font-serif font-bold tracking-wider text-orange-200">Dilady</h1>
        <p className="text-xs text-stone-400 mt-1 uppercase tracking-widest">Campaign Manager</p>
      </div>
      
      <nav className="flex-1 py-6">
        <ul className="space-y-2 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-orange-100/10 text-orange-200 font-medium' 
                      : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-6 border-t border-stone-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-400 to-pink-500"></div>
          <div>
            <p className="text-sm font-medium text-stone-200">Marketing Team</p>
            <p className="text-xs text-stone-500">Online</p>
          </div>
        </div>
      </div>
    </div>
  );
};
