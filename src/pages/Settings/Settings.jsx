import { useSettings } from '../../context/SettingsContext';

function Settings() {
  const { settings, updateSettings } = useSettings();

  return (
    <div className="max-w-2xl mx-auto p-6 text-white space-y-8">
      <h2 className="text-3xl font-bold">Workspace Settings</h2>
      
      <div className="space-y-6 bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
        {/* Theme Toggle */}
        <div>
          <label className="block text-sm font-bold mb-2">Theme</label>
          <select 
            value={settings.theme} 
            onChange={(e) => updateSettings({ theme: e.target.value })}
            className="bg-slate-950 p-2 rounded-lg border border-slate-700 w-full"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
        </div>

        {/* Pagination */}
        <div>
          <label className="block text-sm font-bold mb-2">Pagination Size</label>
          <div className="flex gap-2">
            {[10, 20, 50].map(size => (
              <button 
                key={size}
                onClick={() => updateSettings({ paginationSize: size })}
                className={`px-4 py-2 rounded-lg ${settings.paginationSize === size ? 'bg-teal-600' : 'bg-slate-800'}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;