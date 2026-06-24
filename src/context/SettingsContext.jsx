import { useState, useEffect } from 'react';
import { SettingsContext } from './createSettingsContext';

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

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSetting }}>
      {children}
    </SettingsContext.Provider>
  );
};

