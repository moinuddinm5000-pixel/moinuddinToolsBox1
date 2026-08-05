export type CategoryId = 
  | 'pdf-image' 
  | 'text-content' 
  | 'developer-code' 
  | 'math-design' 
  | 'calc-time';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  description: string;
  iconName: string;
  badgeColor: string;
}

export interface ToolItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: CategoryId;
  iconName: string;
  tags: string[];
  isPopular?: boolean;
  isNew?: boolean;
}

export type PageRoute = 
  | { type: 'home' }
  | { type: 'tool'; toolId: string }
  | { type: 'about' }
  | { type: 'contact' }
  | { type: 'privacy' }
  | { type: 'terms' }
  | { type: 'disclaimer' };
