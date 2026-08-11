import React, { useState } from 'react';
import { Header } from './components/Header';
import { OverviewScorecard } from './components/OverviewScorecard';
import { AppsShowcase } from './components/AppsShowcase';
import { PolicyMapping } from './components/PolicyMapping';
import { ReportingPortal } from './components/ReportingPortal';
import { LegalStandards } from './components/LegalStandards';
import { PocDirectory } from './components/PocDirectory';
import { AiAuditor } from './components/AiAuditor';

import { MEDIA_MULTITOOL_APPS } from './data/appsData';
import { AppComplianceStatus } from './types';
import { ShieldCheck, Mail, Lock, ExternalLink } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [selectedApp, setSelectedApp] = useState<AppComplianceStatus | null>(null);

  const [reportModalApp, setReportModalApp] = useState<{ name: string; id: string } | null>(null);

  const handleOpenReportModalWithApp = (appName: string, appId: string) => {
    setReportModalApp({ name: appName, id: appId });
    setActiveTab('reporting');
  };

  const handleSelectAppAndShowPassport = (app: AppComplianceStatus) => {
    setSelectedApp(app);
    setActiveTab('apps');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openReportModal={() => setActiveTab('reporting')}
      />

      {/* Main Workspace Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <OverviewScorecard
            apps={MEDIA_MULTITOOL_APPS}
            onSelectApp={handleSelectAppAndShowPassport}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'apps' && (
          <AppsShowcase
            apps={MEDIA_MULTITOOL_APPS}
            selectedApp={selectedApp}
            onSelectApp={setSelectedApp}
            openReportModalWithApp={handleOpenReportModalWithApp}
          />
        )}

        {activeTab === 'policy' && <PolicyMapping />}

        {activeTab === 'reporting' && (
          <ReportingPortal
            defaultAppName={reportModalApp?.name || 'Veritas AI'}
            defaultAppId={reportModalApp?.id || 'veritas-ai'}
          />
        )}

        {activeTab === 'legal' && <LegalStandards />}

        {activeTab === 'poc' && <PocDirectory />}

        {activeTab === 'auditor' && <AiAuditor />}
      </main>

      {/* Global Footer */}
      <footer className="bg-slate-900 text-white border-t-4 border-blue-600 py-8 text-xs mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-blue-600 text-white font-bold flex items-center justify-center">
              <ShieldCheck size={18} />
            </div>
            <div>
              <div className="font-black text-white uppercase tracking-wider">Media Multi-Tool Child Safety Shield</div>
              <p className="text-[11px] text-slate-400">
                Google Play Child Endangerment & CSAE Policy Protection Portal
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-slate-300 text-xs font-medium">
            <span>Designated POC: <a href="mailto:themediamultitool@gmail.com" className="text-blue-400 hover:underline font-bold">themediamultitool@gmail.com</a></span>
            <span>Emergency Hotline: <strong className="text-white font-mono">+1 (800) 555-MMT-SAFE</strong></span>
            <a
              href="https://support.google.com/googleplay/android-developer/answer/9878822"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white flex items-center gap-1 underline font-bold"
            >
              <span>Google Play Policy Hub</span>
              <ExternalLink size={10} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
