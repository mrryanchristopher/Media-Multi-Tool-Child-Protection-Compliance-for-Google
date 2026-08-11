import React from 'react';
import { AppComplianceStatus } from '../types';
import { ShieldCheck, CheckCircle2, AlertOctagon, Users, Lock, ChevronRight, FileCheck, PhoneCall, Download } from 'lucide-react';

interface OverviewScorecardProps {
  apps: AppComplianceStatus[];
  onSelectApp: (app: AppComplianceStatus) => void;
  onNavigateTab: (tab: string) => void;
}

export const OverviewScorecard: React.FC<OverviewScorecardProps> = ({ apps, onSelectApp, onNavigateTab }) => {
  const totalApps = apps.length;
  const compliantApps = apps.filter(a => a.complianceScore === 100).length;

  return (
    <div className="space-y-8">
      {/* Hero Protection Banner */}
      <div className="bg-slate-900 text-white border-b-4 border-blue-600 rounded-sm p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-900/50 border border-blue-500/80 text-blue-300 px-3 py-1 rounded-sm text-[10px] font-bold tracking-widest uppercase">
              <ShieldCheck size={14} className="text-blue-400" />
              <span>OFFICIAL COMPLIANCE DECLARATION & PROTECTIVE SHIELD</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
              Protecting Media Multi-Tool Ecosystem Across All Apps & Web Services
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Demonstrating full compliance with Google Play's <strong className="text-blue-400">Child Endangerment</strong> and <strong className="text-blue-400">Child Safety Standards</strong> policies (including the <span className="text-amber-300 font-bold uppercase">August 26, 2026</span> expansion for anonymous/random chat).
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-sm border border-slate-800 flex flex-col items-center justify-center min-w-[220px] text-center shadow-inner">
            <span className="text-3xl font-black text-blue-400">100%</span>
            <span className="text-[11px] font-black tracking-wider uppercase text-slate-200 mt-1">CSAM / CSAE ZERO-TOLERANCE</span>
            <span className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-widest">10 OF 10 APPS VERIFIED</span>
            <div className="w-full bg-slate-800 h-2 rounded-sm mt-3 overflow-hidden">
              <div className="bg-blue-600 h-full w-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 border-l-4 border-l-blue-600 rounded-sm p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <div className="text-blue-600 font-black text-lg">01</div>
            <span className="text-[10px] font-bold bg-green-100 text-green-800 border border-green-300 px-2 py-0.5 rounded-sm uppercase tracking-widest">10 / 10 APPS</span>
          </div>
          <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">{compliantApps} Covered Apps</h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">All Media Multi-Tool apps audit-approved and policy-compliant.</p>
        </div>

        <div className="bg-white border border-slate-200 border-l-4 border-l-blue-600 rounded-sm p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <div className="text-blue-600 font-black text-lg">02</div>
            <span className="text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300 px-2 py-0.5 rounded-sm uppercase tracking-widest">AUG 26, 2026</span>
          </div>
          <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">Chat Policy Expansion</h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">Anonymous & random chat apps covered under expanded safety standards.</p>
        </div>

        <div className="bg-white border border-slate-200 border-l-4 border-l-blue-600 rounded-sm p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <div className="text-blue-600 font-black text-lg">03</div>
            <span className="text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-300 px-2 py-0.5 rounded-sm uppercase tracking-widest">5 / 5 STANDARDS</span>
          </div>
          <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">Published ToS & In-App Reports</h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">Self-certified in-app mechanism & public CSAE prohibition.</p>
        </div>

        <div className="bg-white border border-slate-200 border-l-4 border-l-blue-600 rounded-sm p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <div className="text-blue-600 font-black text-lg">04</div>
            <span className="text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-300 px-2 py-0.5 rounded-sm uppercase tracking-widest">24/7 SLA</span>
          </div>
          <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">Designated Safety POC</h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">Direct point of contact for Google Play & NCMEC notices.</p>
        </div>
      </div>

      {/* Google Play Policy Summary Box */}
      <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-200 gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-blue-600"></div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
                <Lock size={18} className="text-blue-600" />
                <span>Google Play Child Safety Policy Standards Summary</span>
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 font-medium">
                Strict adherence to Google Play policies prevents app removal and ensures immediate child endangerment remediation.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('policy')}
            className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-bold uppercase tracking-wider cursor-pointer"
          >
            <span>View Full Policy Mapping</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-sm space-y-2">
            <div className="font-black text-slate-900 uppercase tracking-widest text-[11px] text-blue-600 flex items-center gap-1.5">
              <span>✓ Core Requirements Enforced</span>
            </div>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-black">1.</span>
                <span><strong>Published Standards:</strong> Explicit CSAE prohibition in publicly accessible ToS and Community Guidelines.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-black">2.</span>
                <span><strong>In-App Feedback Mechanism:</strong> Integrated report button inside every application view.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-black">3.</span>
                <span><strong>CSAM Remediation:</strong> Immediate quarantine upon actual knowledge, followed by NCMEC reporting.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-black">4.</span>
                <span><strong>Designated Safety Representative:</strong> Authorized representative at <em>themediamultitool@gmail.com</em>.</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-sm space-y-2">
            <div className="font-black text-rose-700 uppercase tracking-widest text-[11px] flex items-center gap-1.5">
              <span>🚫 Prohibited Behaviors (Zero Tolerance)</span>
            </div>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <span className="text-rose-600 font-black">•</span>
                <span>Creation, upload, or distribution of Child Sexual Abuse Material (CSAM).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 font-black">•</span>
                <span>Child grooming, befriending minors for sexual purposes, or sextortion.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 font-black">•</span>
                <span>Adult themes in child-appealing apps (excessive violence, gore, negative body image).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 font-black">•</span>
                <span>Unmonitored anonymous or random chat matching (Aug 26, 2026 expansion).</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* App Coverage Grid - All 10 Media Multi-Tool Apps */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-blue-600"></div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">Protected Ecosystem Roster</h3>
              <p className="text-xs text-slate-600 font-medium">Individual Child Safety compliance certification status for all 10 portfolio apps.</p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('apps')}
            className="text-xs bg-slate-900 hover:bg-slate-800 text-white font-bold uppercase tracking-wider px-3.5 py-2 rounded-sm border border-slate-800 transition-all cursor-pointer shadow-sm"
          >
            Manage All 10 Apps
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {apps.map((app) => (
            <div
              key={app.id}
              onClick={() => onSelectApp(app)}
              className="bg-white border border-slate-200 border-l-4 border-l-blue-600 hover:border-blue-600 rounded-sm p-5 transition-all cursor-pointer shadow-sm hover:shadow-md group relative"
              id={`app-card-${app.id}`}
            >
              <div className="flex justify-between items-start gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                      {app.name}
                    </h4>
                    {app.isPro && (
                      <span className="text-[10px] bg-blue-100 text-blue-800 border border-blue-300 font-bold px-1.5 py-0.5 rounded-sm uppercase">
                        PRO
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">{app.category}</span>
                </div>

                <div className="flex flex-col items-end">
                  <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 border border-green-300 px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-widest">
                    <CheckCircle2 size={12} className="text-green-700" />
                    <span>{app.complianceScore}%</span>
                  </span>
                  <span className="text-[10px] text-slate-500 mt-1 font-mono">{app.ageRating}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed font-normal">
                {app.description}
              </p>

              <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-[11px] text-slate-500 font-medium">
                <span>In-App Report: <strong className="text-green-700 uppercase">Active</strong></span>
                <span className="text-blue-600 font-bold uppercase tracking-wider group-hover:underline flex items-center gap-1">
                  Passport <ChevronRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
