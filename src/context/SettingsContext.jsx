import { useState, useEffect, useContext } from 'react';
import { SettingsContext } from './createSettingsContext';

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('github_workspace_settings');
    return saved ? JSON.parse(saved) : { theme: 'dark', paginationSize: 10, defaultSearchType: 'users' };
  });

  useEffect(() => {
    localStorage.setItem('github_workspace_settings', JSON.stringify(settings));
    const root = window.document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings]);

  const updateSettings = (updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

