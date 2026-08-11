import React, { useState } from 'react';
import { AppComplianceStatus } from '../types';
import { Search, ShieldCheck, CheckCircle2, AlertTriangle, FileText, Download, X, Copy, Check, ExternalLink, Sparkles } from 'lucide-react';

interface AppsShowcaseProps {
  apps: AppComplianceStatus[];
  selectedApp: AppComplianceStatus | null;
  onSelectApp: (app: AppComplianceStatus | null) => void;
  openReportModalWithApp: (appName: string, appId: string) => void;
}

export const AppsShowcase: React.FC<AppsShowcaseProps> = ({
  apps,
  selectedApp,
  onSelectApp,
  openReportModalWithApp,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['ALL', 'AI Analysis', 'Investigative', 'OSINT / Security', 'Gamified Utility', 'Utility'];

  const filteredApps = apps.filter((app) => {
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          app.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'ALL' || app.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadCertificate = (app: AppComplianceStatus) => {
    window.open(`/api/export/compliance-certificate/${app.id}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white border border-slate-200 p-5 rounded-sm shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 bg-blue-600"></div>
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">Protected Ecosystem Application Roster</h2>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              Official Child Safety Standards & Google Play Compliance Passports for all 10 apps.
            </p>
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search size={14} className="absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search apps..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 focus:border-blue-600 text-xs text-slate-900 pl-9 pr-3 py-2 rounded-sm outline-none font-medium"
              id="app-search-input"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-50 border border-slate-300 text-xs text-slate-800 px-3 py-2 rounded-sm outline-none cursor-pointer font-medium"
            id="app-category-filter"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'ALL' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of 10 Apps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredApps.map((app) => (
          <div
            key={app.id}
            className="bg-white border border-slate-200 border-l-4 border-l-blue-600 hover:border-blue-600 rounded-sm p-5 shadow-sm flex flex-col justify-between transition-all"
            id={`app-card-detailed-${app.id}`}
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">{app.name}</h3>
                    {app.isPro && (
                      <span className="text-[10px] bg-blue-100 text-blue-800 border border-blue-300 font-bold px-1.5 py-0.5 rounded-sm uppercase">
                        PRO
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{app.category}</span>
                </div>
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 border border-green-300 text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-widest">
                  <CheckCircle2 size={12} className="text-green-700" />
                  <span>100% Compliant</span>
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">{app.description}</p>

              <div className="space-y-1.5 bg-slate-50 p-3 rounded-sm border border-slate-200 text-xs mb-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Google Safety Controls:</div>
                <div className="flex items-center justify-between text-slate-700">
                  <span>CSAE Prohibited ToS:</span>
                  <span className="text-green-700 font-bold uppercase text-[10px]">✓ Published</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span>In-App Report Mechanism:</span>
                  <span className="text-green-700 font-bold uppercase text-[10px]">✓ Integrated</span>
                </div>
                <div className="flex items-center justify-between text-slate-700">
                  <span>Aug 26 2026 Chat Expansion:</span>
                  <span className="text-green-700 font-bold uppercase text-[10px]">✓ Compliant</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-slate-200">
              <button
                onClick={() => onSelectApp(app)}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider py-2 px-3 rounded-sm transition-all cursor-pointer shadow-sm"
                id={`btn-passport-${app.id}`}
              >
                View Compliance Passport
              </button>
              <button
                onClick={() => openReportModalWithApp(app.name, app.id)}
                className="bg-rose-100 hover:bg-rose-200 text-rose-800 border border-rose-300 text-xs font-bold p-2 rounded-sm transition-all cursor-pointer"
                title="Test In-App Report Button"
                id={`btn-test-report-${app.id}`}
              >
                <AlertTriangle size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Selected App Compliance Passport Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border-2 border-slate-900 rounded-sm max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative text-slate-900">
            <button
              onClick={() => onSelectApp(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-900 p-1 rounded-sm hover:bg-slate-100 cursor-pointer"
              id="close-passport-modal-btn"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
              <div className="w-12 h-12 rounded-sm bg-blue-600 text-white flex items-center justify-center font-bold shadow-md">
                <ShieldCheck size={28} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">{selectedApp.name}</h3>
                  {selectedApp.isPro && (
                    <span className="text-xs bg-blue-100 text-blue-800 border border-blue-300 font-bold px-2 py-0.5 rounded-sm uppercase">
                      PRO
                    </span>
                  )}
                  <span className="text-xs bg-green-100 text-green-800 border border-green-300 font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                    Certified 100% Compliant
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5 font-medium">
                  Official Google Play Child Safety Standards Verification & Certificate
                </p>
              </div>
            </div>

            <div className="space-y-6 text-xs text-slate-700">
              {/* Overview & Audience */}
              <div className="bg-slate-50 p-4 rounded-sm border border-slate-200 space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <span className="text-slate-500 block text-[10px] font-bold uppercase">Category</span>
                    <strong className="text-slate-900">{selectedApp.category}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] font-bold uppercase">Target Audience</span>
                    <strong className="text-slate-900">{selectedApp.targetAudience}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] font-bold uppercase">Age Rating</span>
                    <strong className="text-slate-900">{selectedApp.ageRating}</strong>
                  </div>
                </div>
              </div>

              {/* 5 Google Child Safety Standards Breakdown */}
              <div className="space-y-3">
                <h4 className="font-black text-sm uppercase tracking-tight text-slate-900 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  <span>Google Play 5 Child Safety Standards Self-Certification</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-slate-50 p-3 rounded-sm border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-1">1. Published Standards</span>
                    <p className="text-slate-600 text-[11px]">
                      Explicitly prohibits CSAE/CSAM in publicly accessible ToS and Community Guidelines.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-sm border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-1">2. In-App Feedback Mechanism</span>
                    <p className="text-slate-600 text-[11px]">
                      Self-certified in-app mechanism accessible at <code className="bg-slate-200 px-1 py-0.5 rounded font-mono">{selectedApp.inAppReportEndpoint}</code>.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-sm border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-1">3. Address CSAM</span>
                    <p className="text-slate-600 text-[11px]">
                      Automated quarantine and purge upon actual knowledge, followed by escalation.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-sm border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-1">4. Legal & NCMEC Compliance</span>
                    <p className="text-slate-600 text-[11px]">
                      Direct reporting process to NCMEC CyberTipline and relevant local authorities.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-sm border border-slate-200">
                  <span className="font-bold text-slate-900 block mb-1">5. Designated Child Safety Point of Contact</span>
                  <p className="text-slate-600 text-[11px]">
                    Authorized representative: <strong className="text-slate-900">themediamultitool@gmail.com</strong> (Positioned to speak to review & take immediate action).
                  </p>
                </div>
              </div>

              {/* Key Safety Controls */}
              <div className="space-y-2">
                <h4 className="font-black text-sm uppercase tracking-tight text-slate-900">App Safety & Moderation Controls:</h4>
                <ul className="space-y-1.5 bg-slate-50 p-4 rounded-sm border border-slate-200">
                  {selectedApp.keySafetyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Copy & Export Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap justify-between items-center gap-3">
                <button
                  onClick={() => openReportModalWithApp(selectedApp.name, selectedApp.id)}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-sm transition-all cursor-pointer flex items-center gap-2 shadow-sm"
                >
                  <AlertTriangle size={14} />
                  <span>Launch In-App Report Test</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDownloadCertificate(selectedApp)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-widest px-4 py-2.5 rounded-sm transition-all cursor-pointer flex items-center gap-2 shadow-sm"
                  >
                    <Download size={14} />
                    <span>Download Google Self-Cert JSON</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
