
import React, { useState } from 'react';
import { Download, Upload, Trash2, Shield, Info, Palette, Layout, Type, Bell, User, Gauge, Clock, Calendar, AlertTriangle, RefreshCcw, History } from 'lucide-react';
import { AppState, SystemSettings, ViewMode, RecycleBinItem } from '../types';
import { format, differenceInDays } from 'date-fns';
import { notificationService } from '../services/notificationService';

interface SettingsProps {
  data: AppState;
  onExport: () => void;
  onImport: (data: AppState) => void;
  onUpdateSettings: (updates: Partial<SystemSettings>) => void;
  onRestoreFromBin: (id: string) => void;
  onPurgeFromBin: (id: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ data, onExport, onImport, onUpdateSettings, onRestoreFromBin, onPurgeFromBin }) => {
  const { settings, recycleBin } = data;
  const [activeTab, setActiveTab] = useState<'config' | 'recycle'>('config');

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        onImport(imported);
        alert('Vault imported.');
      } catch {
        alert('Import failed.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-16 max-w-4xl pb-24 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-6xl font-black tracking-tighter uppercase mb-2">Matrix</h2>
          <div className="flex gap-4">
             <button onClick={() => setActiveTab('config')} className={`text-[10px] font-black uppercase tracking-widest ${activeTab === 'config' ? 'text-white underline underline-offset-8 decoration-2' : 'text-zinc-700'}`}>Configuration</button>
             <button onClick={() => setActiveTab('recycle')} className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${activeTab === 'recycle' ? 'text-white underline underline-offset-8 decoration-2' : 'text-zinc-700'}`}>Recycle Bin <span className="bg-zinc-900 px-1.5 py-0.5 rounded">{recycleBin.length}</span></button>
          </div>
        </div>
      </header>

      {activeTab === 'config' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Aesthetic Protocols */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-zinc-400">
              <Palette size={18} />
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em]">Aesthetic Protocols</h3>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase text-zinc-700">Neural Palette</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['monochrome', 'emerald', 'amber', 'cobalt'] as const).map(p => (
                    <button 
                      key={p} 
                      onClick={() => onUpdateSettings({ palette: p })}
                      className={`h-12 border-2 transition-all rounded-lg ${settings.palette === p ? 'border-white scale-105' : 'border-zinc-900 opacity-40'} ${
                        p === 'monochrome' ? 'bg-zinc-800' : 
                        p === 'emerald' ? 'bg-emerald-900' : 
                        p === 'amber' ? 'bg-amber-900' : 'bg-blue-900'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase text-zinc-700">UI Density</label>
                <div className="flex gap-2">
                  {(['tactical', 'zen'] as const).map(d => (
                    <button 
                      key={d} 
                      onClick={() => onUpdateSettings({ density: d })}
                      className={`flex-1 py-3 border-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${settings.density === d ? 'border-white bg-white text-black' : 'border-zinc-900 text-zinc-700'}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase text-zinc-700">Widget Opacity ({Math.round(settings.widgetOpacity * 100)}%)</label>
                <input 
                  type="range" min="0.1" max="1" step="0.1" 
                  value={settings.widgetOpacity} 
                  onChange={e => onUpdateSettings({ widgetOpacity: parseFloat(e.target.value) })}
                  className="w-full accent-white"
                />
              </div>
            </div>
          </section>

          {/* Notifications Protocol */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-zinc-400">
              <Bell size={18} />
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em]">Deadline & Alert Engine</h3>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-zinc-400">System Permission</span>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${('Notification' in window && Notification.permission === 'granted') ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'}`}>
                    {'Notification' in window ? Notification.permission : 'Not Supported'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={async () => {
                      const granted = await notificationService.requestPermission();
                      if (granted) {
                        alert("Notification permissions granted!");
                      } else {
                        alert("Permissions not granted or blocked by browser.");
                      }
                      window.location.reload();
                    }}
                    className="flex-1 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-white rounded-xl text-[10px] font-black uppercase tracking-wider text-white"
                  >
                    Request System Permission
                  </button>
                  <button 
                    onClick={() => {
                      notificationService.send("Deadline Test", "System alert engine active and responding.", true);
                    }}
                    className="py-2.5 px-4 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-wider"
                  >
                    Test Alert
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Android App & PWA Mobile Setup */}
          <section className="space-y-6 md:col-span-2">
            <div className="flex items-center gap-3 text-zinc-400">
              <Clock size={18} />
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em]">Android APK & Mobile App Installation</h3>
            </div>

            <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">1. Direct Home Screen App (PWA)</h4>
                  <p className="text-[10px] text-zinc-500 font-medium mt-1">Install directly onto your Android phone as a standalone application without store downloads.</p>
                </div>
                <button 
                  onClick={() => {
                    alert("To install on your phone:\n1. Open this app in Chrome / Android browser\n2. Tap the browser menu (⋮)\n3. Tap 'Add to Home Screen' or 'Install App'");
                  }}
                  className="px-5 py-2.5 bg-white text-black font-black uppercase text-[10px] tracking-widest rounded-xl hover:bg-zinc-200 transition-all"
                >
                  Install PWA Guide
                </button>
              </div>

              <div className="pt-4 border-t border-zinc-900 space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-white">2. Standalone Android APK Build</h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed">
                  This app includes full <span className="text-white font-bold">Capacitor Android configuration</span> (<code className="text-zinc-300 bg-black px-1 py-0.5 rounded">capacitor.config.json</code>).
                </p>
                <div className="bg-black p-4 rounded-xl font-mono text-[10px] text-zinc-400 space-y-1 border border-zinc-900 overflow-x-auto">
                  <p className="text-zinc-500"># Command steps to generate standalone Android .apk:</p>
                  <p><span className="text-emerald-400">1.</span> npm run build</p>
                  <p><span className="text-emerald-400">2.</span> npx cap add android</p>
                  <p><span className="text-emerald-400">3.</span> npx cap sync android</p>
                  <p><span className="text-emerald-400">4.</span> npx cap open android <span className="text-zinc-600">(Opens Android Studio to Build -&gt; Build APK)</span></p>
                </div>
              </div>
            </div>
          </section>

          {/* Data & Security */}
          <section className="space-y-6">
            <div className="flex items-center gap-3 text-zinc-400">
              <Shield size={18} />
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em]">Data & Security</h3>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button onClick={onExport} className="flex items-center gap-4 p-5 bg-black border border-zinc-900 rounded-xl hover:border-white transition-all text-left">
                  <Download size={16} />
                  <span className="text-[10px] font-black uppercase">Export</span>
                </button>
                <label className="flex items-center gap-4 p-5 bg-black border border-zinc-900 rounded-xl hover:border-white transition-all text-left cursor-pointer">
                  <Upload size={16} />
                  <span className="text-[10px] font-black uppercase">Import</span>
                  <input type="file" className="hidden" onChange={handleFileImport} />
                </label>
              </div>
              
              <button onClick={() => { if(confirm('Purge all cognitive records?')) { localStorage.clear(); window.location.reload(); } }} className="w-full flex items-center gap-4 p-5 bg-black border border-red-900/30 rounded-xl hover:bg-red-950 transition-all text-left group">
                <Trash2 size={16} className="text-red-900 group-hover:text-red-500" />
                <span className="text-[10px] font-black uppercase text-red-900 group-hover:text-red-500">Factory Hard Reset</span>
              </button>
            </div>
          </section>
        </div>
      ) : (
        <section className="space-y-12 animate-in fade-in duration-300">
           <div className="bg-zinc-950 border-l-4 border-l-white p-8 rounded-2xl flex items-center justify-between">
              <div className="space-y-1">
                 <h4 className="text-sm font-black uppercase tracking-widest">Temporal Recycling</h4>
                 <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">Deleted items are preserved for 15 days before permanent evaporation.</p>
              </div>
              <History className="text-zinc-800" size={32} />
           </div>

           <div className="space-y-3">
              {recycleBin.length === 0 ? (
                <div className="p-20 text-center border-2 border-dashed border-zinc-900 rounded-[3rem]">
                   <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-800">Recycle Bin is empty</p>
                </div>
              ) : (
                recycleBin.sort((a,b) => b.deletedAt - a.deletedAt).map(item => (
                  <div key={item.id} className="bg-black border border-zinc-900 p-6 rounded-2xl flex items-center justify-between hover:border-zinc-700 transition-all group">
                     <div className="flex items-center gap-6">
                        <div className="px-3 py-1 bg-zinc-900 text-[8px] font-black uppercase rounded-full text-zinc-500">{item.type}</div>
                        <div>
                           <p className="text-sm font-black uppercase tracking-tight text-white">{item.type === 'task' ? item.data.text : item.data.title}</p>
                           <p className="text-[9px] font-bold text-zinc-700 uppercase tracking-widest mt-1">Deleted {format(item.deletedAt, 'MMM dd')} ({15 - differenceInDays(Date.now(), item.deletedAt)} days remaining)</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onRestoreFromBin(item.id)} className="p-3 bg-zinc-900 hover:bg-white hover:text-black rounded-xl text-zinc-400 transition-all" title="Restore"><RefreshCcw size={16}/></button>
                        <button onClick={() => { if(confirm('Permanently delete this item?')) onPurgeFromBin(item.id); }} className="p-3 bg-zinc-900 hover:bg-red-900 hover:text-white rounded-xl text-zinc-400 transition-all" title="Purge"><Trash2 size={16}/></button>
                     </div>
                  </div>
                ))
              )}
           </div>
        </section>
      )}
      
      <footer className="pt-12 flex items-center justify-between border-t border-zinc-900 opacity-20">
        <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.5em]">
          <Info size={12} />
          <span>v2.9.1-STABLE-OS</span>
        </div>
      </footer>
    </div>
  );
};

export default Settings;
