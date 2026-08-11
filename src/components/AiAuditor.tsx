import React, { useState } from 'react';
import { AuditResponse } from '../types';
import { Bot, Sparkles, ShieldCheck, AlertOctagon, CheckCircle2, RefreshCw, Copy, Check, FileCode } from 'lucide-react';

export const AiAuditor: React.FC = () => {
  const [appName, setAppName] = useState('Veritas AI');
  const [appDescription, setAppDescription] = useState('AI-driven truthfulness analyzer that processes text and media for logical consistency.');
  const [targetAgeGroup, setTargetAgeGroup] = useState('General Public (13+)');
  const [hasUgc, setHasUgc] = useState(false);
  const [hasChat, setHasChat] = useState(false);
  const [isAnonymousChat, setIsAnonymousChat] = useState(false);

  const [loading, setLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditResponse | null>(null);
  const [copiedClause, setCopiedClause] = useState(false);

  const handleRunAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appName || !appDescription) return;

    try {
      setLoading(true);
      setAuditResult(null);

      const res = await fetch('/api/audit/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appName,
          appDescription,
          targetAgeGroup,
          hasUserGeneratedContent: hasUgc,
          hasChatOrMessaging: hasChat,
          isAnonymousChat,
        }),
      });

      const data = await res.json();
      setAuditResult(data);
    } catch (err) {
      console.error('Audit failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyClause = () => {
    if (!auditResult?.generatedStandardClause) return;
    navigator.clipboard.writeText(auditResult.generatedStandardClause);
    setCopiedClause(true);
    setTimeout(() => setCopiedClause(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-blue-600"></div>
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 border border-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-sm mb-2 uppercase tracking-wider">
                <Bot size={12} />
                <span>AI-Powered Policy Auditor (Gemini Engine)</span>
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">Google Play Child Safety Compliance AI Auditor</h2>
              <p className="text-xs text-slate-600 font-medium mt-1 max-w-2xl">
                Audit any app feature, copy snippet, or messaging flow against Google Play's Child Endangerment and Child Safety Standards (including the August 26, 2026 chat expansion).
              </p>
            </div>
          </div>

          <span className="bg-slate-100 text-slate-800 border border-slate-300 px-3 py-1.5 rounded-sm text-xs font-mono font-bold">
            Model: <strong>gemini-3.6-flash</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-5 bg-white border border-slate-200 border-l-4 border-l-blue-600 p-6 rounded-sm shadow-sm space-y-5">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-base font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
              <Sparkles size={16} className="text-blue-600" />
              <span>Audit Parameters</span>
            </h3>
            <p className="text-xs text-slate-600 font-medium mt-0.5">Enter details to test compliance against Google Play rules.</p>
          </div>

          <form onSubmit={handleRunAudit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">App Name</label>
              <input
                type="text"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 text-slate-900 p-2.5 rounded-sm outline-none font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">Target Age Rating / Audience</label>
              <input
                type="text"
                value={targetAgeGroup}
                onChange={(e) => setTargetAgeGroup(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 text-slate-900 p-2.5 rounded-sm outline-none font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">App Description & Key Features</label>
              <textarea
                rows={3}
                value={appDescription}
                onChange={(e) => setAppDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 text-slate-900 p-2.5 rounded-sm outline-none leading-relaxed font-medium"
                required
              />
            </div>

            <div className="space-y-2 bg-slate-50 p-3.5 rounded-sm border border-slate-200 text-xs">
              <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] block mb-1">Interactive Features & Chat Controls:</span>

              <label className="flex items-center gap-2 text-slate-700 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={hasUgc}
                  onChange={(e) => setHasUgc(e.target.checked)}
                  className="rounded text-blue-600 cursor-pointer w-4 h-4"
                />
                <span>Has User Generated Content (UGC / Uploads)</span>
              </label>

              <label className="flex items-center gap-2 text-slate-700 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={hasChat}
                  onChange={(e) => setHasChat(e.target.checked)}
                  className="rounded text-blue-600 cursor-pointer w-4 h-4"
                />
                <span>Has User Messaging / Chat Features</span>
              </label>

              <label className="flex items-center gap-2 text-slate-700 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={isAnonymousChat}
                  onChange={(e) => setIsAnonymousChat(e.target.checked)}
                  className="rounded text-amber-600 cursor-pointer w-4 h-4"
                />
                <span className="text-amber-800 font-bold">
                  Has Anonymous or Random Chat Pairing (Aug 26, 2026 Expansion)
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-widest py-3 rounded-sm transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              id="run-ai-audit-btn"
            >
              {loading ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Evaluating Google Play Safety Policy...</span>
                </>
              ) : (
                <>
                  <Bot size={16} />
                  <span>Execute AI Policy Audit</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Audit Results Column */}
        <div className="lg:col-span-7 space-y-5">
          {auditResult ? (
            <div className="bg-white border border-slate-200 border-l-4 border-l-blue-600 p-6 rounded-sm shadow-sm space-y-6 text-xs">
              <div className="flex flex-wrap justify-between items-center gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-lg font-black uppercase tracking-tight text-slate-900">Google Play Audit Verdict</h3>
                  <p className="text-slate-600 text-xs font-medium">App evaluated: <strong className="text-slate-900">{appName}</strong></p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-2xl font-black text-blue-600">{auditResult.score} / 100</span>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase">Compliance Score</span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider ${
                      auditResult.complianceStatus === 'PASS'
                        ? 'bg-green-100 text-green-800 border border-green-300'
                        : auditResult.complianceStatus === 'WARNING'
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-rose-100 text-rose-800 border border-rose-300'
                    }`}
                  >
                    {auditResult.complianceStatus}
                  </span>
                </div>
              </div>

              {/* Audit Summary */}
              <div className="space-y-1.5">
                <h4 className="font-bold uppercase tracking-wider text-slate-900 text-xs">Audit Summary:</h4>
                <p className="text-slate-700 font-medium leading-relaxed bg-slate-50 p-3.5 rounded-sm border border-slate-200">
                  {auditResult.summary}
                </p>
              </div>

              {/* August 26, 2026 Chat Expansion Risk */}
              <div className="space-y-1.5 bg-amber-50 border border-amber-300 p-4 rounded-sm">
                <h4 className="font-bold text-amber-900 uppercase tracking-wider text-xs flex items-center gap-1.5">
                  <AlertOctagon size={14} />
                  <span>August 26, 2026 Chat Expansion Evaluation:</span>
                </h4>
                <p className="text-amber-900 font-medium leading-relaxed">{auditResult.august2026ChatRisk}</p>
              </div>

              {/* Prohibited Content Risk */}
              <div className="space-y-1.5 bg-slate-50 p-4 rounded-sm border border-slate-200">
                <h4 className="font-bold uppercase tracking-wider text-slate-900 text-xs">Prohibited Content & Child Endangerment Risk:</h4>
                <p className="text-slate-700 font-medium leading-relaxed">{auditResult.prohibitedContentRisk}</p>
              </div>

              {/* Actionable Recommendations */}
              <div className="space-y-2">
                <h4 className="font-bold uppercase tracking-wider text-slate-900 text-xs">Actionable Recommendations for Google Play:</h4>
                <ul className="space-y-1.5 bg-slate-50 p-3.5 rounded-sm border border-slate-200">
                  {auditResult.actionableRecommendations?.map((rec, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-700 font-medium">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Generated Standard Clause */}
              {auditResult.generatedStandardClause && (
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold uppercase tracking-wider text-slate-900 text-xs flex items-center gap-1.5">
                      <FileCode size={14} className="text-blue-600" />
                      <span>Generated Watertight ToS CSAE Clause:</span>
                    </h4>
                    <button
                      onClick={handleCopyClause}
                      className="text-xs text-blue-600 hover:underline flex items-center gap-1 font-bold cursor-pointer uppercase"
                    >
                      {copiedClause ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedClause ? 'Copied' : 'Copy Clause'}</span>
                    </button>
                  </div>
                  <pre className="bg-slate-50 p-3 rounded-sm border border-slate-200 font-mono text-[11px] text-slate-800 whitespace-pre-wrap">
                    {auditResult.generatedStandardClause}
                  </pre>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 p-8 rounded-sm shadow-sm text-center space-y-4">
              <div className="w-16 h-16 rounded-sm bg-slate-100 border border-slate-200 text-slate-600 flex items-center justify-center mx-auto">
                <Bot size={32} />
              </div>
              <div>
                <h3 className="text-base font-black uppercase tracking-tight text-slate-900">AI Policy Auditor Ready</h3>
                <p className="text-xs text-slate-600 font-medium mt-1 max-w-md mx-auto leading-relaxed">
                  Click <strong>"Execute AI Policy Audit"</strong> to evaluate the app against Google Play's 5 Child Safety Standards and the August 26, 2026 anonymous chat expansion.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
