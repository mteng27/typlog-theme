export enum FontStyle {
  SANS = 'sans',
  SERIF = 'serif',
  MONO = 'mono'
}

export enum LayoutStyle {
  LIST = 'list',
  GRID = 'grid',
  MINIMAL = 'minimal'
}

export interface ThemeConfig {
  name: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  fontStyle: FontStyle;
  layoutStyle: LayoutStyle;
  borderRadius: number;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}