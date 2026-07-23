
import React, { useState } from 'react';
import { ViewMode, SystemSettings } from '../types';
import { 
  CheckSquare, StickyNote, Target, Zap, 
  Settings, MessageSquareText, Layers, 
  Activity, BookOpen, BrainCircuit, Scale, RefreshCcw,
  ShieldAlert, Menu, X
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewMode;
  setView: (view: ViewMode) => void;
  onAddScratchpad: () => void;
  onOpenFocus: () => void;
  widgetEnabled: boolean;
  onToggleWidget: () => void;
  clarityLevel: number;
  onLogClarity: (level: number) => void;
  settings: SystemSettings;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, activeView, setView, onAddScratchpad, 
  onOpenFocus, widgetEnabled, onToggleWidget,
  clarityLevel, onLogClarity, settings
}) => {
  const isZen = settings?.density === 'zen';
  const isRightSidebar = settings?.sidebarPosition === 'right';
  const labels = settings?.pulseLabels || ['Depleted', 'Static', 'Functional', 'High', 'Peak'];
  const [showSystemsDrawer, setShowSystemsDrawer] = useState(false);

  return (
    <div className={`flex flex-col md:flex-row h-screen w-full bg-black overflow-hidden text-white font-['Inter'] ${isRightSidebar ? 'md:flex-row-reverse' : ''}`}>
      {/* Desktop Sidebar */}
      <nav className={`hidden md:flex ${isZen ? 'w-24 md:w-80' : 'w-20 md:w-64'} border-zinc-900 flex-col py-8 shrink-0 bg-black ${isRightSidebar ? 'border-l' : 'border-r'}`}>
        <div className="px-6 mb-12 flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-[var(--accent)] flex items-center justify-center">
            <div className="w-2 h-2 bg-[var(--accent)]"></div>
          </div>
          <h1 className="hidden md:block text-lg font-black tracking-tighter uppercase">ShadowKeep</h1>
        </div>

        <div className="flex-1 px-4 space-y-1 overflow-y-auto no-scrollbar">
          <NavItem active={activeView === 'tasks'} onClick={() => setView('tasks')} icon={<CheckSquare size={18} />} label="Tasks" zen={isZen} />
          <NavItem active={activeView === 'notes'} onClick={() => setView('notes')} icon={<StickyNote size={18} />} label="Vault" zen={isZen} />
          <NavItem active={activeView === 'habits'} onClick={() => setView('habits')} icon={<Target size={18} />} label="Consistency" zen={isZen} />
          <NavItem active={activeView === 'decisions'} onClick={() => setView('decisions')} icon={<Scale size={18} />} label="Decisions" zen={isZen} />
          <NavItem active={activeView === 'codex'} onClick={() => setView('codex')} icon={<BookOpen size={18} />} label="The Codex" zen={isZen} />
          
          <div className="pt-8 space-y-1">
            <p className="px-4 text-[9px] font-black uppercase tracking-[0.4em] text-zinc-800 mb-2">Systems</p>
            <NavItem active={activeView === 'triage'} onClick={() => setView('triage')} icon={<ShieldAlert size={18} />} label="Triage" zen={isZen} />
            <NavItem active={activeView === 'synthesis'} onClick={() => setView('synthesis')} icon={<RefreshCcw size={18} />} label="The Loop" zen={isZen} />
            <NavItem active={activeView === 'audit'} onClick={() => setView('audit')} icon={<Activity size={18} />} label="Flow Audit" zen={isZen} />
            
            <p className="px-4 pt-6 text-[9px] font-black uppercase tracking-[0.4em] text-zinc-800 mb-2">Utilities</p>
            <button onClick={onOpenFocus} className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-zinc-600 hover:text-[var(--accent)] hover:bg-zinc-900 transition-all font-bold text-xs">
              <Zap size={18} />
              <span className="hidden md:block">Focus Protocol</span>
            </button>
            <button onClick={onAddScratchpad} className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-zinc-600 hover:text-[var(--accent)] hover:bg-zinc-900 transition-all font-bold text-xs">
              <MessageSquareText size={18} />
              <span className="hidden md:block">New Scratchpad</span>
            </button>
            <button onClick={onToggleWidget} className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all font-bold text-xs ${widgetEnabled ? 'text-[var(--accent)] bg-zinc-900' : 'text-zinc-700 hover:text-[var(--accent)] hover:bg-zinc-900'}`}>
              <Layers size={18} />
              <span className="hidden md:block">Widget</span>
            </button>
          </div>
        </div>

        <div className="px-4 mt-auto pt-4 border-t border-zinc-900">
          <NavItem active={activeView === 'settings'} onClick={() => setView('settings')} icon={<Settings size={18} />} label="Settings" zen={isZen} />
        </div>
      </nav>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 h-full pb-16 md:pb-0">
        <header className="h-14 md:h-16 border-b border-zinc-900 flex items-center justify-between px-4 md:px-8 shrink-0 bg-black">
          <div className="flex items-center gap-3">
            <div className="md:hidden w-5 h-5 border-2 border-[var(--accent)] flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-[var(--accent)]"></div>
            </div>
            <span className="text-[10px] md:text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400 md:text-zinc-700">ShadowKeep</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-zinc-950 px-2 py-1 rounded-full border border-zinc-900">
              <span className="text-[8px] font-black uppercase tracking-wider text-zinc-500 hidden sm:inline">Pulse:</span>
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button 
                  key={lvl} 
                  onClick={() => onLogClarity(lvl)} 
                  title={labels[lvl-1] || 'Level ' + lvl}
                  className={`w-3 h-3 rounded-full border transition-all ${clarityLevel >= lvl ? 'bg-[var(--accent)] border-[var(--accent)] scale-110 shadow-[0_0_8px_var(--accent)]' : 'bg-transparent border-zinc-800 hover:border-zinc-500'}`} 
                />
              ))}
            </div>

            <button onClick={onOpenFocus} className="md:hidden p-2 text-zinc-400 hover:text-white bg-zinc-900 rounded-lg">
              <Zap size={16} />
            </button>

            <button onClick={() => setShowSystemsDrawer(!showSystemsDrawer)} className="md:hidden p-2 text-zinc-400 hover:text-white bg-zinc-900 rounded-lg">
              {showSystemsDrawer ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </header>

        {/* Mobile Systems Drawer */}
        {showSystemsDrawer && (
          <div className="md:hidden fixed inset-x-0 top-14 bg-zinc-950 border-b border-zinc-900 p-4 z-50 space-y-3 animate-in slide-in-from-top-2">
            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-500">Advanced Systems</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { setView('triage'); setShowSystemsDrawer(false); }} className="flex items-center gap-2 p-3 bg-black border border-zinc-900 rounded-xl text-xs font-bold uppercase text-zinc-300"><ShieldAlert size={16}/> Triage Protocol</button>
              <button onClick={() => { setView('synthesis'); setShowSystemsDrawer(false); }} className="flex items-center gap-2 p-3 bg-black border border-zinc-900 rounded-xl text-xs font-bold uppercase text-zinc-300"><RefreshCcw size={16}/> The Loop</button>
              <button onClick={() => { setView('audit'); setShowSystemsDrawer(false); }} className="flex items-center gap-2 p-3 bg-black border border-zinc-900 rounded-xl text-xs font-bold uppercase text-zinc-300"><Activity size={16}/> Flow Audit</button>
              <button onClick={() => { setView('decisions'); setShowSystemsDrawer(false); }} className="flex items-center gap-2 p-3 bg-black border border-zinc-900 rounded-xl text-xs font-bold uppercase text-zinc-300"><Scale size={16}/> Decision Log</button>
              <button onClick={() => { setView('codex'); setShowSystemsDrawer(false); }} className="flex items-center gap-2 p-3 bg-black border border-zinc-900 rounded-xl text-xs font-bold uppercase text-zinc-300"><BookOpen size={16}/> Codex</button>
              <button onClick={() => { onAddScratchpad(); setShowSystemsDrawer(false); }} className="flex items-center gap-2 p-3 bg-black border border-zinc-900 rounded-xl text-xs font-bold uppercase text-zinc-300"><MessageSquareText size={16}/> Scratchpad</button>
            </div>
          </div>
        )}

        <main className={`flex-1 overflow-y-auto bg-black no-scrollbar ${isZen ? 'p-4 sm:p-12 md:p-24' : 'p-4 sm:p-8 md:p-12'}`}>
          <div className={`${isZen ? 'max-w-6xl' : 'max-w-5xl'} mx-auto min-h-full`}>{children}</div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-black border-t border-zinc-900 flex items-center justify-around z-40 px-2">
        <MobileNavItem active={activeView === 'tasks'} onClick={() => setView('tasks')} icon={<CheckSquare size={20} />} label="Tasks" />
        <MobileNavItem active={activeView === 'notes'} onClick={() => setView('notes')} icon={<StickyNote size={20} />} label="Vault" />
        <MobileNavItem active={activeView === 'habits'} onClick={() => setView('habits')} icon={<Target size={20} />} label="Habits" />
        <MobileNavItem active={activeView === 'settings'} onClick={() => setView('settings')} icon={<Settings size={20} />} label="Settings" />
      </nav>
    </div>
  );
};

const NavItem = ({ active, onClick, icon, label, zen }: any) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${active ? 'bg-[var(--accent)] text-black font-black' : 'text-zinc-700 hover:text-zinc-300 hover:bg-zinc-900'} ${zen ? 'py-4' : 'py-3'}`}>
    {icon}
    <span className="hidden md:block text-xs uppercase tracking-widest">{label}</span>
  </button>
);

const MobileNavItem = ({ active, onClick, icon, label }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center w-16 h-12 rounded-xl transition-all ${active ? 'text-white bg-zinc-900 font-bold' : 'text-zinc-600'}`}>
    {icon}
    <span className="text-[9px] uppercase tracking-wider mt-0.5">{label}</span>
  </button>
);

export default Layout;

