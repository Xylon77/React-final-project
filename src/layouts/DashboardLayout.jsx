import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function DashboardLayout() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  async function handleLogout() {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  const isActive = (path) => location.pathname === path;
  
  // Immersive Aurora link stylings
  const linkClass = (path) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden group ${
      isActive(path)
        ? 'bg-gradient-to-r from-teal-500/20 to-indigo-500/20 text-teal-300 border border-teal-500/30 shadow-lg shadow-teal-950/40 backdrop-blur-md'
        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent'
    }`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row relative overflow-hidden font-sans">
      
      {/* GLOBAL AURORA LIGHT ENGINE MESHES */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Shifting Mint/Emerald wave */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[60%] rounded-full bg-emerald-500/10 mix-blend-screen filter blur-[80px] animate-aurora-slow"></div>
        {/* Shifting Electric Cyan wave */}
        <div className="absolute top-[-20%] right-[-5%] w-[60%] h-[50%] rounded-full bg-cyan-500/10 mix-blend-screen filter blur-[90px] animate-aurora-delayed"></div>
        {/* Deep background Violet aura */}
        <div className="absolute bottom-[-10%] left-[20%] w-[55%] h-[55%] rounded-full bg-indigo-600/10 mix-blend-screen filter blur-[100px] animate-aurora-slow"></div>
      </div>

      {/* SIDEBAR - Aurora Frosted Glass Structure */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900/40 backdrop-blur-xl border-r border-slate-800/60 p-4 shrink-0 z-10">
        <div className="mb-10 px-2 pt-2">
          <h1 className="text-2xl font-black tracking-wider bg-linear-to-r from-teal-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent animate-pulse">
            DevWorkspace
          </h1>
          <p className="text-[10px] text-teal-400/60 tracking-widest uppercase font-bold mt-1">Zulfiqar's Creation V1</p>
        </div>

        <nav className="space-y-2 flex-1">
          <Link to="/search" className={linkClass('/search')}>
  <span className="relative z-10 flex items-center gap-2">
    <span className={`w-1.5 h-1.5 rounded-full ${isActive('/search') ? 'bg-teal-400' : 'bg-transparent'}`}></span>
    User Search
  </span>
          </Link>
          {/* Notifications Link */}
<Link to="/notifications" className={linkClass('/notifications')}>
  <span className="relative z-10 flex items-center gap-2">
    <span className={`w-1.5 h-1.5 rounded-full ${isActive('/notifications') ? 'bg-teal-400 shadow-glow' : 'bg-transparent'}`}></span>
    Notifications
  </span>
</Link>

{/* Settings Link */}
<Link to="/settings" className={linkClass('/settings')}>
  <span className="relative z-10 flex items-center gap-2">
    <span className={`w-1.5 h-1.5 rounded-full ${isActive('/settings') ? 'bg-teal-400 shadow-glow' : 'bg-transparent'}`}></span>
    Settings
  </span>
</Link>
{/* Favorites Link */}
<Link to="/favorites" className={linkClass('/favorites')}>
  <span className="relative z-10 flex items-center gap-2">
    <span className={`w-1.5 h-1.5 rounded-full ${isActive('/favorites') ? 'bg-teal-400 shadow-glow' : 'bg-transparent'}`}></span>
    Favorites
  </span>
</Link>
          <Link to="/dashboard" className={linkClass('/dashboard')}>
            <span className="relative z-10 flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${isActive('/dashboard') ? 'bg-teal-400 shadow-glow' : 'bg-transparent'}`}></span>
              Dashboard
            </span>
          </Link>
          <Link to="/explorer" className={linkClass('/explorer')}>
            <span className="relative z-10 flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${isActive('/explorer') ? 'bg-teal-400 shadow-glow' : 'bg-transparent'}`}></span>
              Repository Explorer
            </span>
          </Link>
          <Link to="/collections" className={linkClass('/collections')}>
            <span className="relative z-10 flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${isActive('/collections') ? 'bg-teal-400 shadow-glow' : 'bg-transparent'}`}></span>
              Collections
            </span>
          </Link>
        </nav>

        {/* User Footprint Profile Panel */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-2">
          <div className="px-2 py-1 bg-white/5 rounded-xl border border-white/5 backdrop-blur-sm">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Active Operator</p>
            <p className="text-xs font-medium text-slate-300 truncate mt-0.5">{currentUser?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full mt-1 text-center px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-red-400/80 hover:text-red-400 hover:bg-red-500/10 rounded-xl border border-transparent hover:border-red-500/20 transition-all duration-200"
          >
            Terminal Sign Out
          </button>
        </div>
      </aside>

      {/* MOBILE NAV */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 bg-slate-900/60 backdrop-blur-lg border-b border-slate-800/60 z-10">
        <h1 className="text-lg font-bold bg-linear-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
          DevWorkspace
        </h1>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-xs font-bold uppercase tracking-widest text-teal-400 bg-teal-500/10 border border-teal-500/30 px-3 py-1.5 rounded-lg"
        >
          Menu
        </button>
      </header>

      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/90 backdrop-blur-2xl border-b border-slate-800/80 px-6 py-4 space-y-2 z-10">
          <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className={linkClass('/dashboard')}>Dashboard</Link>
          <Link to="/explorer" onClick={() => setMobileMenuOpen(false)} className={linkClass('/explorer')}>Repository Explorer</Link>
          <Link to="/collections" onClick={() => setMobileMenuOpen(false)} className={linkClass('/collections')}>Collections</Link>
          <button onClick={handleLogout} className="w-full text-left text-sm font-semibold text-red-400 pt-2 border-t border-slate-800 mt-2">Sign Out</button>
        </div>
      )}

      {/* MAIN VIEW CANVAS */}
      <div className="flex-1 flex flex-col min-w-0 z-10 relative">
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;