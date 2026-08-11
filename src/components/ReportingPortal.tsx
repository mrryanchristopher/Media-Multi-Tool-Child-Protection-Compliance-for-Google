import React, { useState, useEffect } from 'react';
import { SafetyIncidentReport } from '../types';
import { AlertTriangle, Send, CheckCircle2, ShieldAlert, FileText, RefreshCw, Mail, PhoneCall, ShieldCheck } from 'lucide-react';

interface ReportingPortalProps {
  defaultAppName?: string;
  defaultAppId?: string;
}

export const ReportingPortal: React.FC<ReportingPortalProps> = ({
  defaultAppName = 'Veritas AI',
  defaultAppId = 'veritas-ai',
}) => {
  const [reports, setReports] = useState<SafetyIncidentReport[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form state
  const [appName, setAppName] = useState<string>(defaultAppName);
  const [reporterType, setReporterType] = useState<string>('User');
  const [severity, setSeverity] = useState<string>('INAPPROPRIATE_CONTENT');
  const [description, setDescription] = useState<string>('');
  const [evidenceProvided, setEvidenceProvided] = useState<boolean>(false);

  const appOptions = [
    'Veritas AI',
    'Veritas AI PRO',
    'Pocket Polygraph™',
    'Crosspector',
    'Crosspector Pro',
    'Frostbite',
    'InfauxMeter',
    'DorkOPS',
    'DorkOPS PRO',
    'Play It Forward',
  ];

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    if (defaultAppName) setAppName(defaultAppName);
  }, [defaultAppName]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/reports/list');
      const data = await res.json();
      if (data.reports) setReports(data.reports);
    } catch (err) {
      console.error('Failed to fetch reports', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    try {
      setSubmitting(true);
      setSuccessMsg(null);

      const res = await fetch('/api/reports/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appName,
          appId: appName.toLowerCase().replace(/[^a-z0-0]/g, '-'),
          reporterType,
          severity,
          description,
          evidenceProvided,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSuccessMsg(data.message);
        setDescription('');
        fetchReports();
      }
    } catch (err) {
      console.error('Report submission failed', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-blue-600"></div>
            <div>
              <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-bold px-2.5 py-0.5 rounded-sm mb-2 uppercase tracking-wider">
                <AlertTriangle size={12} />
                <span>In-App Mechanism for User Feedback & Abuse Reporting (Standard 2)</span>
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">Child Safety & Abuse Reporting Portal</h2>
              <p className="text-xs text-slate-600 font-medium mt-1 max-w-2xl leading-relaxed">
                Google Play requires all social, chat, and media apps to provide an easily accessible mechanism for reporting CSAM/CSAE or safety concerns. All reports are routed to our 24/7 Designated Safety Representative.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-sm text-xs space-y-1 text-slate-700 min-w-[240px]">
            <div className="font-bold text-green-700 flex items-center gap-1 uppercase tracking-wider text-[11px]">
              <ShieldCheck size={14} />
              <span>Designated Safety POC Active</span>
            </div>
            <div>Email: <strong className="text-slate-900 font-bold">themediamultitool@gmail.com</strong></div>
            <div>SLA for Critical CSAM: <strong className="text-rose-700 font-bold">&lt; 15 Minutes</strong></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-5 bg-white border border-slate-200 border-l-4 border-l-blue-600 p-6 rounded-sm shadow-sm space-y-5">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-base font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
              <Send size={16} className="text-blue-600" />
              <span>In-App Report Simulator</span>
            </h3>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              Simulate submitting an abuse report from inside any of the 10 Media Multi-Tool apps.
            </p>
          </div>

          {successMsg && (
            <div className="bg-green-50 border border-green-300 p-4 rounded-sm text-green-900 text-xs space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-green-800 uppercase tracking-wider">
                <CheckCircle2 size={16} />
                <span>Report Received & Logged</span>
              </div>
              <p className="leading-relaxed font-medium">{successMsg}</p>
            </div>
          )}

          <form onSubmit={handleSubmitReport} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">Select Application</label>
              <select
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 focus:border-blue-600 text-slate-900 p-2.5 rounded-sm outline-none cursor-pointer font-medium"
                id="select-report-app"
              >
                {appOptions.map((app) => (
                  <option key={app} value={app}>
                    {app}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">Reporter Role</label>
                <select
                  value={reporterType}
                  onChange={(e) => setReporterType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-slate-900 p-2.5 rounded-sm outline-none cursor-pointer font-medium"
                  id="select-reporter-type"
                >
                  <option value="User">App User</option>
                  <option value="Parent">Parent / Guardian</option>
                  <option value="Law Enforcement">Law Enforcement</option>
                  <option value="Automated Scanner">Automated AI Scanner</option>
                  <option value="Google Play Notice">Google Play Notice</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">Severity / Type</label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-slate-900 p-2.5 rounded-sm outline-none cursor-pointer font-medium"
                  id="select-severity"
                >
                  <option value="INAPPROPRIATE_CONTENT">Inappropriate Content</option>
                  <option value="CRITICAL_CSAM">Critical CSAM Concern</option>
                  <option value="EXPLOITATION_ATTEMPT">Child Exploitation / Grooming Attempt</option>
                  <option value="INQUIRY">Child Safety Inquiry</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">
                Detailed Description of Concern / Content
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the content, user behavior, text snippet, or file structure requiring review..."
                className="w-full bg-slate-50 border border-slate-300 focus:border-blue-600 text-slate-900 p-3 rounded-sm outline-none leading-relaxed placeholder:text-slate-400 font-medium"
                id="report-description-input"
                required
              />
            </div>

            <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-sm border border-slate-200">
              <input
                type="checkbox"
                id="evidenceProvided"
                checked={evidenceProvided}
                onChange={(e) => setEvidenceProvided(e.target.checked)}
                className="rounded text-blue-600 cursor-pointer w-4 h-4"
              />
              <label htmlFor="evidenceProvided" className="text-slate-700 cursor-pointer text-xs font-medium">
                Attach digital hash / screenshot evidence record
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-black text-xs uppercase tracking-widest py-3 rounded-sm transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              id="submit-incident-report-btn"
            >
              {submitting ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Routing to Safety Officer...</span>
                </>
              ) : (
                <>
                  <AlertTriangle size={16} />
                  <span>Dispatch Child Safety Report</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Incident Log Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center bg-slate-900 text-white p-4 rounded-t-sm border-b-2 border-blue-600">
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-white flex items-center gap-2">
                <FileText size={16} className="text-blue-400" />
                <span>Live Incident Triage & NCMEC Escalation Log</span>
              </h3>
              <p className="text-xs text-slate-400">All submitted safety tickets monitored 24/7 by Media Multi-Tool POC.</p>
            </div>
            <button
              onClick={fetchReports}
              className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-sm transition-all cursor-pointer"
              title="Refresh Queue"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>

          <div className="space-y-3">
            {reports.map((report) => {
              const isCritical = report.severity === 'CRITICAL_CSAM' || report.severity === 'EXPLOITATION_ATTEMPT';
              return (
                <div
                  key={report.id}
                  className={`bg-white border ${
                    isCritical ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
                  } border-l-4 ${isCritical ? 'border-l-rose-600' : 'border-l-blue-600'} rounded-sm p-5 text-xs space-y-3 shadow-sm`}
                >
                  <div className="flex flex-wrap justify-between items-start gap-2 border-b border-slate-200 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-slate-900">{report.id}</span>
                      <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded-sm text-[11px] font-bold uppercase border border-slate-300">
                        {report.appName}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider ${
                          isCritical
                            ? 'bg-rose-100 text-rose-800 border border-rose-300'
                            : 'bg-blue-100 text-blue-800 border border-blue-300'
                        }`}
                      >
                        {report.severity}
                      </span>
                    </div>

                    <div className="text-slate-500 text-[11px] font-mono">
                      {new Date(report.timestamp).toLocaleString()}
                    </div>
                  </div>

                  <p className="text-slate-800 leading-relaxed font-mono bg-slate-50 p-3 rounded-sm border border-slate-200">
                    "{report.description}"
                  </p>

                  <div className="flex flex-wrap justify-between items-center gap-2 text-[11px] pt-1">
                    <div className="flex items-center gap-3">
                      <span>Status: <strong className="text-green-700 font-bold uppercase">{report.status}</strong></span>
                      <span>POC Notified: <strong className="text-green-700 font-bold uppercase">Yes (themediamultitool@gmail.com)</strong></span>
                    </div>

                    {report.ncmecReported && (
                      <span className="bg-rose-100 text-rose-800 border border-rose-300 font-bold px-2 py-0.5 rounded-sm text-[10px] uppercase tracking-wider">
                        ✓ NCMEC CyberTipline Dispatched
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
