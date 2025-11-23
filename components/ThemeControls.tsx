import React, { useState } from 'react';
import { ThemeConfig, FontStyle, LayoutStyle } from '../types';
import { PRESET_THEMES } from '../constants';
import { generateThemeFromDescription } from '../services/geminiService';
import { Sparkles, Loader2, Wand2, RefreshCcw, Copy, Check } from 'lucide-react';

interface ThemeControlsProps {
  theme: ThemeConfig;
  setTheme: (theme: ThemeConfig) => void;
}

const ThemeControls: React.FC<ThemeControlsProps> = ({ theme, setTheme }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      const newTheme = await generateThemeFromDescription(prompt, theme);
      setTheme(newTheme);
    } catch (e) {
      alert("Failed to generate theme. Please check your API key.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyCSS = () => {
    const css = `
:root {
  --bg-color: ${theme.backgroundColor};
  --surface-color: ${theme.surfaceColor};
  --text-color: ${theme.textColor};
  --muted-color: ${theme.mutedColor};
  --accent-color: ${theme.accentColor};
  --radius: ${theme.borderRadius}px;
  --font-family: ${theme.fontStyle === 'serif' ? 'Merriweather, serif' : theme.fontStyle === 'mono' ? 'JetBrains Mono, monospace' : 'Inter, sans-serif'};
}

body {
  background-color: var(--bg-color);
  color: var(--text-color);
  font-family: var(--font-family);
}
    `.trim();
    navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-80 h-full bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
      <div className="p-5 border-b border-gray-100">
        <h1 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
          <span className="w-6 h-6 bg-black rounded text-white flex items-center justify-center text-xs font-serif">T</span>
          Typlog Architect
        </h1>
        <p className="text-xs text-gray-500 mt-1">Design minimalist themes</p>
      </div>

      <div className="p-5 space-y-8 flex-1">
        {/* AI Generator */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <h2 className="text-sm font-semibold text-gray-900">AI Generator</h2>
          </div>
          <div className="space-y-3">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A cozy coffee shop vibe with warm browns and cream..."
              className="w-full text-sm p-3 rounded-lg border border-gray-200 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none resize-none h-24 bg-gray-50"
            />
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt}
              className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
              {isGenerating ? 'Dreaming...' : 'Generate Theme'}
            </button>
          </div>
        </section>

        {/* Presets */}
        <section>
          <h2 className="text-sm font-semibold text-gray-900 mb-3">Presets</h2>
          <div className="grid grid-cols-2 gap-2">
            {PRESET_THEMES.map((preset) => (
              <button
                key={preset.name}
                onClick={() => setTheme(preset)}
                className={`text-xs px-3 py-2 rounded-md border text-left transition-all ${
                  theme.name === preset.name 
                    ? 'border-gray-900 bg-gray-900 text-white' 
                    : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white'
                }`}
              >
                {preset.name}
              </button>
            ))}
          </div>
        </section>

        {/* Manual Controls */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900">Colors</h2>
            <button 
              onClick={() => setTheme({ ...theme, name: 'Custom' })} 
              className="text-xs text-gray-400 hover:text-gray-900"
            >
              <RefreshCcw className="w-3 h-3" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center justify-between">
              <label className="text-xs text-gray-600">Background</label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-mono">{theme.backgroundColor}</span>
                <input 
                  type="color" 
                  value={theme.backgroundColor}
                  onChange={(e) => setTheme({...theme, backgroundColor: e.target.value})}
                  className="w-6 h-6 p-0 border-0 rounded overflow-hidden cursor-pointer"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs text-gray-600">Surface</label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-mono">{theme.surfaceColor}</span>
                <input 
                  type="color" 
                  value={theme.surfaceColor}
                  onChange={(e) => setTheme({...theme, surfaceColor: e.target.value})}
                  className="w-6 h-6 p-0 border-0 rounded overflow-hidden cursor-pointer"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs text-gray-600">Text</label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-mono">{theme.textColor}</span>
                <input 
                  type="color" 
                  value={theme.textColor}
                  onChange={(e) => setTheme({...theme, textColor: e.target.value})}
                  className="w-6 h-6 p-0 border-0 rounded overflow-hidden cursor-pointer"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs text-gray-600">Accent</label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-mono">{theme.accentColor}</span>
                <input 
                  type="color" 
                  value={theme.accentColor}
                  onChange={(e) => setTheme({...theme, accentColor: e.target.value})}
                  className="w-6 h-6 p-0 border-0 rounded overflow-hidden cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-gray-900">Typography & Layout</h2>
          
          <div className="space-y-2">
            <label className="text-xs text-gray-600">Font Style</label>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {Object.values(FontStyle).map((f) => (
                <button
                  key={f}
                  onClick={() => setTheme({...theme, fontStyle: f})}
                  className={`flex-1 text-xs py-1.5 rounded-md capitalize transition-all ${
                    theme.fontStyle === f ? 'bg-white shadow-sm text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-gray-600">Layout</label>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {Object.values(LayoutStyle).map((l) => (
                <button
                  key={l}
                  onClick={() => setTheme({...theme, layoutStyle: l})}
                  className={`flex-1 text-xs py-1.5 rounded-md capitalize transition-all ${
                    theme.layoutStyle === l ? 'bg-white shadow-sm text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-xs text-gray-600">Border Radius</label>
              <span className="text-xs text-gray-400">{theme.borderRadius}px</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="24" 
              value={theme.borderRadius} 
              onChange={(e) => setTheme({...theme, borderRadius: Number(e.target.value)})}
              className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
            />
          </div>
        </section>
      </div>

      <div className="p-5 border-t border-gray-200 bg-gray-50">
        <button 
          onClick={handleCopyCSS}
          className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied CSS!' : 'Export CSS'}
        </button>
      </div>
    </div>
  );
};

export default ThemeControls;