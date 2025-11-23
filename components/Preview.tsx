import React from 'react';
import { ThemeConfig, LayoutStyle, FontStyle } from '../types';
import { SAMPLE_POSTS } from '../constants';
import { ExternalLink, Search, Menu } from 'lucide-react';

interface PreviewProps {
  theme: ThemeConfig;
}

const Preview: React.FC<PreviewProps> = ({ theme }) => {
  // Determine font family style object
  const getFontFamily = () => {
    switch (theme.fontStyle) {
      case FontStyle.SERIF: return '"Merriweather", serif';
      case FontStyle.MONO: return '"JetBrains Mono", monospace';
      default: return '"Inter", sans-serif';
    }
  };

  // Styles wrapper for the iframe-like content
  const containerStyle: React.CSSProperties = {
    backgroundColor: theme.backgroundColor,
    color: theme.textColor,
    fontFamily: getFontFamily(),
    transition: 'all 0.3s ease',
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: theme.surfaceColor,
    borderRadius: `${theme.borderRadius}px`,
    // Only show border if surface is same as background to maintain structure
    border: theme.surfaceColor === theme.backgroundColor ? `1px solid ${theme.mutedColor}30` : 'none',
  };

  return (
    <div className="flex-1 h-full bg-gray-100 p-8 flex flex-col items-center justify-center overflow-hidden">
      
      {/* Browser Mockup Frame */}
      <div className="w-full max-w-4xl h-full max-h-[90vh] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
        
        {/* Browser Header */}
        <div className="bg-gray-50 border-b border-gray-200 p-3 flex items-center gap-4">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <div className="flex-1 bg-white border border-gray-200 rounded-md py-1 px-3 text-xs text-gray-500 flex items-center justify-between">
            <span>typlog.com/design-daily</span>
            <ExternalLink className="w-3 h-3 opacity-50" />
          </div>
        </div>

        {/* Content Area - The actual Theme Preview */}
        <div className="flex-1 overflow-y-auto" style={containerStyle}>
          
          {/* Blog Header */}
          <header className="max-w-3xl mx-auto px-6 py-12 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold" style={{ color: theme.textColor }}>Design Daily</h1>
              <p className="mt-2 text-sm opacity-80" style={{ color: theme.mutedColor }}>Thoughts on minimalism and code.</p>
            </div>
            <nav className="hidden sm:flex gap-6 text-sm font-medium">
              <span className="cursor-pointer opacity-60 hover:opacity-100">About</span>
              <span className="cursor-pointer opacity-60 hover:opacity-100">Archive</span>
              <span className="cursor-pointer opacity-60 hover:opacity-100">Subscribe</span>
            </nav>
            <Menu className="sm:hidden w-6 h-6" />
          </header>

          {/* Featured / Main Content */}
          <main className="max-w-3xl mx-auto px-6 pb-20">
            
            {/* Search Mock */}
            <div className="mb-12 relative opacity-50">
               <input 
                  disabled
                  placeholder="Search articles..."
                  className="w-full py-2 bg-transparent border-b text-sm focus:outline-none"
                  style={{ borderColor: theme.mutedColor, color: theme.textColor }}
               />
               <Search className="w-4 h-4 absolute right-0 top-2.5" />
            </div>

            {/* Posts Layout */}
            <div className={`
              ${theme.layoutStyle === LayoutStyle.GRID ? 'grid grid-cols-1 sm:grid-cols-2 gap-6' : 'flex flex-col gap-12'}
              ${theme.layoutStyle === LayoutStyle.MINIMAL ? 'gap-8' : ''}
            `}>
              {SAMPLE_POSTS.map((post) => (
                <article 
                  key={post.id} 
                  style={theme.layoutStyle !== LayoutStyle.MINIMAL ? cardStyle : {}}
                  className={`
                    ${theme.layoutStyle === LayoutStyle.MINIMAL ? 'border-b pb-8 last:border-0' : 'p-6 transition-transform hover:-translate-y-1'}
                  `}
                >
                  <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider mb-3" style={{ color: theme.accentColor }}>
                    <span>{post.category}</span>
                  </div>
                  
                  <h2 className={`font-bold mb-3 hover:opacity-70 cursor-pointer ${theme.layoutStyle === LayoutStyle.GRID ? 'text-lg' : 'text-2xl'}`}>
                    {post.title}
                  </h2>
                  
                  <p className="text-sm leading-relaxed mb-4 opacity-80" style={{ color: theme.mutedColor }}>
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs opacity-60" style={{ color: theme.mutedColor }}>
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination Mock */}
            <div className="mt-16 flex justify-center gap-2">
              <button 
                className="px-4 py-2 text-sm rounded transition-colors"
                style={{ backgroundColor: theme.surfaceColor, color: theme.textColor, borderRadius: theme.borderRadius }}
              >
                Previous
              </button>
              <button 
                className="px-4 py-2 text-sm rounded transition-colors"
                style={{ backgroundColor: theme.accentColor, color: theme.backgroundColor === '#ffffff' ? '#ffffff' : theme.backgroundColor, borderRadius: theme.borderRadius }}
              >
                1
              </button>
              <button 
                className="px-4 py-2 text-sm rounded transition-colors opacity-50"
                style={{ backgroundColor: theme.surfaceColor, color: theme.textColor, borderRadius: theme.borderRadius }}
              >
                2
              </button>
              <button 
                className="px-4 py-2 text-sm rounded transition-colors opacity-50"
                style={{ backgroundColor: theme.surfaceColor, color: theme.textColor, borderRadius: theme.borderRadius }}
              >
                3
              </button>
            </div>

          </main>

          {/* Footer */}
          <footer className="border-t py-12 text-center text-sm opacity-60" style={{ borderColor: `${theme.mutedColor}30`, color: theme.mutedColor }}>
            <p>&copy; 2024 Design Daily. Powered by Typlog.</p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Preview;