export interface Persona {
  id: string;
  name: string;
  description: string;
  needs: string[];
  productLine: string;
}

export interface FunnelStage {
  name: string;
  percentage: number;
  objective: string;
  format: string;
}

export interface WeeklyPlan {
  week: number;
  theme: string;
  focus: string;
  actions: string[];
}

export interface CampaignData {
  name: string;
  concept: string;
  objectives: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
  personas: Persona[];
  funnel: FunnelStage[];
  calendar: WeeklyPlan[];
  kpis: { label: string; value: string }[];
}

export enum Tab {
  DASHBOARD = 'dashboard',
  PERSONAS = 'personas',
  STRATEGY = 'strategy',
  CALENDAR = 'calendar',
  AI_CREATOR = 'ai_creator'
}
