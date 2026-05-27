export type SectionId = 'hero' | 'collaborate' | 'about' | 'contact' | 'faq';

export interface VideoSnippet {
  id: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  slides: Array<{
    timestamp: string;
    caption: string;
    visualData: {
      type: 'chart' | 'logs' | 'feed' | 'network';
      title: string;
      value?: string;
      details?: string[];
      metrics?: { label: string; value: string; trend?: 'up' | 'down' }[];
    };
  }>;
}

export interface CompanyNode {
  id: string;
  name: string;
  icon: string;
  description: string;
  role: string;
}

export interface AlliancePattern {
  id: string;
  name: string;
  color: string;
  companies: CompanyNode[];
  synergyResult: string;
}

export interface QuestionAnswer {
  id: string;
  question: string;
  answer: string;
  category: string;
}
