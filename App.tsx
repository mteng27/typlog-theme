import React, { useState } from 'react';
import ThemeControls from './components/ThemeControls';
import Preview from './components/Preview';
import { ThemeConfig } from './types';
import { DEFAULT_THEME } from './constants';

const App: React.FC = () => {
  const [currentTheme, setCurrentTheme] = useState<ThemeConfig>(DEFAULT_THEME);

  return (
    <div className="flex h-screen w-full bg-gray-100">
      <ThemeControls theme={currentTheme} setTheme={setCurrentTheme} />
      <Preview theme={currentTheme} />
    </div>
  );
};

export default App;