import React from 'react';
import { ShieldCheck, Lock, AlertTriangle, FileText, UserCheck, Bot, Smartphone, ExternalLink } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openReportModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, openReportModal }) => {
  const navItems = [
    { id: 'overview', label: 'Overview & Scorecard', icon: ShieldCheck },
    { id: 'apps', label: 'All 10 Apps', icon: Smartphone },
    { id: 'policy', label: 'Google Policy Rules', icon: FileText },
    { id: 'reporting', label: 'In-App Reporting', icon: AlertTriangle },
    { id: 'legal', label: 'Published Standards', icon: Lock },
    { id: 'poc', label: 'Designated POC', icon: UserCheck },
    { id: 'auditor', label: 'AI Policy Auditor', icon: Bot },
  ];

  return (
    <header className="bg-slate-900 border-b-4 border-blue-600 text-slate-100 sticky top-0 z-40 shadow-xl">
      {/* Top Announcement Bar */}
      <div className="bg-slate-950 border-b border-slate-800 px-4 py-2 text-xs text-slate-300 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Google Play Child Safety Standards & Child Endangerment Policy Compliance Center</span>
          <span className="bg-blue-900/50 text-blue-300 px-2.5 py-0.5 rounded-sm text-[10px] font-bold border border-blue-500/80 tracking-widest uppercase">
            AUG 26, 2026 EXPANSION CERTIFIED
          </span>
        </div>
        <div className="flex items-center gap-4 text-slate-300 text-xs font-medium">
          <span>POC Email: <strong className="text-white">themediamultitool@gmail.com</strong></span>
          <a
            href="https://support.google.com/googleplay/android-developer/answer/9878822"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 underline font-bold"
          >
            Google Policy Docs <ExternalLink size={10} />
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-sm flex items-center justify-center font-black text-xl text-white shadow-sm shrink-0">
            M
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tighter leading-none text-white uppercase">MEDIA MULTI-TOOL</h1>
              <span className="text-[10px] bg-slate-800 text-blue-300 px-2 py-0.5 rounded-sm font-mono border border-slate-700 font-bold uppercase tracking-wider">
                CENTRAL SAFETY HUB
              </span>
            </div>
            <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mt-1">
              Protected Ecosystem & Google Play Compliance Verification
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={openReportModal}
            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-widest px-4 py-2.5 rounded-sm transition-all shadow-md cursor-pointer active:scale-95"
            id="header-report-abuse-btn"
          >
            <AlertTriangle size={14} />
            <span>Submit In-App Report</span>
          </button>
        </div>
      </div>

      {/* Tab Items */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto no-scrollbar gap-1 border-t border-slate-800 pt-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'border-blue-500 text-blue-400 bg-slate-800/80'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
              id={`nav-tab-${item.id}`}
            >
              <Icon size={14} className={isActive ? 'text-blue-400' : 'text-slate-400'} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
