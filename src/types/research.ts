export type Discipline =
  | 'All'
  | 'Cognitive Science'
  | 'Architecture & Acoustics'
  | 'Materials & Ecology'
  | 'Chronobiology'
  | 'History of Science';

export type ChatRoom = 'all' | 'requests' | 'salon';

export interface ResearchSection {
  heading: string;
  body: string;
}

export interface ResearchArticle {
  id: string;
  volume: string;
  title: string;
  subtitle: string;
  discipline: Exclude<Discipline, 'All'>;
  authors: string[];
  institution: string;
  publishedDate: string;
  readTimeMinutes: number;
  citationsCount: number;
  doi: string;
  abstract: string;
  pullQuote: string;
  keyFindings: string[];
  methodology: string;
  sections: ResearchSection[];
  footnotes: string[];
  imageUrl?: string;
  imageAlt?: string;
  figureCaption: string;
  diagramType?: 'pollinator-network' | 'watermark-lineage' | 'phonetic-spectrum';
  featured?: boolean;
}

export interface ChatReply {
  id: string;
  authorName: string;
  authorRole: string;
  initials: string;
  timestamp: string;
  content: string;
  citedArticleId?: string;
  isCuratorNote?: boolean;
}

export interface ChatThread {
  id: string;
  room: Exclude<ChatRoom, 'all'>;
  sessionId?: string;
  authorName: string;
  authorRole: string;
  initials: string;
  timestamp: string;
  content: string;
  referencedArticleId?: string;
  helpfulCount: number;
  pending?: boolean;
  error?: string;
  replies: ChatReply[];
}

export interface ResearchCollection {
  id: string;
  number: string;
  title: string;
  curator: string;
  paperCount: number;
  summary: string;
  discipline: Exclude<Discipline, 'All'>;
}
