import guidesBase from './guidesData.json';
import completeTransferGuide from './completeTransferGuide.json';

export interface GuideArticle {
  id: string;
  slug: string;
  title: string;
  seoTitle?: string;
  subtitle: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: 'Banking Fees' | 'Forex Education' | 'Global Economy' | 'Money Transfers';
  summary: string;
  keyTakeaways: string[];
  content: Array<{
    heading: string;
    paragraphs: string[];
    callout?: {
      type: 'tip' | 'warning' | 'info';
      title: string;
      text: string;
    };
    table?: {
      headers: string[];
      rows: string[][];
    };
  }>;
  faq?: Array<{
    question: string;
    answer: string;
  }>;
}

export const GUIDES: GuideArticle[] = [
  ...(guidesBase as GuideArticle[]),
  completeTransferGuide as GuideArticle,
];
