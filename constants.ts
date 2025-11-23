import { ThemeConfig, FontStyle, LayoutStyle, BlogPost } from './types';

export const DEFAULT_THEME: ThemeConfig = {
  name: 'Clean Slate',
  backgroundColor: '#ffffff',
  surfaceColor: '#f9fafb',
  textColor: '#111827',
  mutedColor: '#6b7280',
  accentColor: '#2563eb',
  fontStyle: FontStyle.SANS,
  layoutStyle: LayoutStyle.LIST,
  borderRadius: 8,
};

export const SAMPLE_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "The Art of Digital Minimalism",
    excerpt: "In a world of constant noise, finding silence in our digital spaces is not just a luxury, it's a necessity for clarity and mental peace.",
    date: "October 24, 2023",
    readTime: "4 min read",
    category: "Design"
  },
  {
    id: 2,
    title: "Typography in Modern Web Design",
    excerpt: "Why font choice matters more than you think. A deep dive into pairing serifs with geometric sans-serifs for maximum readability.",
    date: "November 02, 2023",
    readTime: "6 min read",
    category: "Typography"
  },
  {
    id: 3,
    title: "Reflections on a Quiet Weekend",
    excerpt: "Sometimes the best productivity tool is simply disconnecting. Here is what I learned from 48 hours without the internet.",
    date: "November 15, 2023",
    readTime: "3 min read",
    category: "Lifestyle"
  },
    {
    id: 4,
    title: "Building for the Long Term",
    excerpt: "Software architecture isn't just about the code you write today, but how that code survives the next five years of changes.",
    date: "December 01, 2023",
    readTime: "8 min read",
    category: "Engineering"
  }
];

export const PRESET_THEMES: ThemeConfig[] = [
  DEFAULT_THEME,
  {
    name: 'Dark Academia',
    backgroundColor: '#1c1917',
    surfaceColor: '#292524',
    textColor: '#e7e5e4',
    mutedColor: '#a8a29e',
    accentColor: '#d97706',
    fontStyle: FontStyle.SERIF,
    layoutStyle: LayoutStyle.LIST,
    borderRadius: 4,
  },
  {
    name: 'Swiss Style',
    backgroundColor: '#f5f5f5',
    surfaceColor: '#ffffff',
    textColor: '#000000',
    mutedColor: '#525252',
    accentColor: '#ef4444',
    fontStyle: FontStyle.SANS,
    layoutStyle: LayoutStyle.GRID,
    borderRadius: 0,
  },
  {
    name: 'Monospaced Life',
    backgroundColor: '#0f172a',
    surfaceColor: '#1e293b',
    textColor: '#94a3b8',
    mutedColor: '#64748b',
    accentColor: '#38bdf8',
    fontStyle: FontStyle.MONO,
    layoutStyle: LayoutStyle.MINIMAL,
    borderRadius: 6,
  }
];