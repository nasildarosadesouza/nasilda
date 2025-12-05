import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Personas } from './components/Personas';
import { Strategy } from './components/Strategy';
import { CampaignCalendar } from './components/CampaignCalendar';
import { AiCreator } from './components/AiCreator';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.DASHBOARD:
        return <Dashboard />;
      case Tab.PERSONAS:
        return <Personas />;
      case Tab.STRATEGY:
        return <Strategy />;
      case Tab.CALENDAR:
        return <CampaignCalendar />;
      case Tab.AI_CREATOR:
        return <AiCreator />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#fcfbf9]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 ml-64 h-screen overflow-hidden">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
