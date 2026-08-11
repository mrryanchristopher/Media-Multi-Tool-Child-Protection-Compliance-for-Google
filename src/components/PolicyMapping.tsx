import React, { useState } from 'react';
import { GOOGLE_PLAY_CHILD_POLICIES } from '../data/appsData';
import { FileText, CheckCircle2, AlertOctagon, ShieldCheck, ExternalLink, Info } from 'lucide-react';

export const PolicyMapping: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'CSAM / CSAE', 'Anonymous & Random Chat', 'Child Safety Standards', 'Child Endangerment'];

  const filteredPolicies = GOOGLE_PLAY_CHILD_POLICIES.filter(
    (p) => selectedCategory === 'ALL' || p.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-blue-600"></div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-blue-100 text-blue-800 border border-blue-300 text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                  Google Play Policy Compliance Engine
                </span>
                <span className="bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                  Effective Aug 26, 2026 Expansion
                </span>
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">Google Play Child Safety Policy Mapping</h2>
              <p className="text-xs text-slate-600 font-medium mt-1 max-w-3xl leading-relaxed">
                Direct mapping between Google Play's full policy guidelines, policy summaries, key considerations, and Media Multi-Tool's binding technical controls.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-50 border border-slate-300 text-xs text-slate-800 px-3 py-2 rounded-sm outline-none cursor-pointer font-medium"
              id="policy-category-filter"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'ALL' ? 'All Policy Categories' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* August 26, 2026 Policy Notice Box */}
      <div className="bg-amber-50 border-l-4 border-l-amber-500 border border-amber-200 p-5 rounded-sm text-amber-900 text-xs space-y-2 shadow-sm">
        <div className="flex items-center gap-2 font-black uppercase tracking-wide text-amber-900 text-sm">
          <AlertOctagon size={18} className="text-amber-600" />
          <span>Notice: Policy Expansion for Anonymous & Random Chat Apps (Effective August 26, 2026)</span>
        </div>
        <p className="leading-relaxed text-amber-800 font-medium">
          Google Play is expanding Child Safety Standards to specifically apply to anonymous chat and random chat apps. All social, messaging, and chat platforms must publish CSAE bans, provide in-app user feedback/reporting mechanisms, remediate CSAM immediately, report to NCMEC, and designate a responsible safety point of contact.
        </p>
        <div className="pt-2 text-green-800 font-bold flex items-center gap-1 uppercase tracking-wider text-[11px]">
          <CheckCircle2 size={14} className="text-green-600" />
          <span>Media Multi-Tool Verification: All 10 apps adhere strictly to these expanded controls. Unmonitored anonymous pairing is explicitly banned across all Media Multi-Tool websites and applications.</span>
        </div>
      </div>

      {/* Policy Mapping List */}
      <div className="space-y-6">
        {filteredPolicies.map((rule) => (
          <div
            key={rule.id}
            className="bg-white border border-slate-200 border-l-4 border-l-blue-600 rounded-sm p-6 shadow-sm space-y-4 hover:border-blue-600 transition-all"
            id={`policy-rule-${rule.id}`}
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="bg-slate-100 text-slate-800 text-[10px] font-mono px-2 py-0.5 rounded-sm border border-slate-300 font-bold uppercase">
                  {rule.category}
                </span>
                <h3 className="text-base font-black uppercase tracking-tight text-slate-900">{rule.title}</h3>
              </div>
              <span className="bg-green-100 text-green-800 border border-green-300 text-[10px] font-bold px-2.5 py-0.5 rounded-sm uppercase tracking-widest flex items-center gap-1">
                <CheckCircle2 size={12} className="text-green-700" />
                <span>{rule.status}</span>
              </span>
            </div>

            {/* Google Policy Summary & Full Quote */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-sm border border-slate-200 space-y-2">
                <div className="font-black text-slate-900 flex items-center gap-1.5 text-[10px] uppercase tracking-wider">
                  <FileText size={14} className="text-blue-600" />
                  <span>Google Play Official Policy Text</span>
                </div>
                <p className="text-slate-700 italic leading-relaxed bg-white p-3 rounded-sm border border-slate-200 font-serif text-[11px]">
                  "{rule.fullPolicyQuote}"
                </p>
                <p className="text-slate-600 text-[11px]">
                  <strong>Summary:</strong> {rule.googleSummary}
                </p>
              </div>

              <div className="bg-slate-900 text-white p-4 rounded-sm border-b-2 border-blue-600 space-y-2">
                <div className="font-black text-blue-400 flex items-center gap-1.5 text-[10px] uppercase tracking-wider">
                  <ShieldCheck size={14} className="text-blue-400" />
                  <span>Media Multi-Tool Technical Implementation</span>
                </div>
                <p className="text-slate-200 leading-relaxed font-medium">
                  {rule.mediaMultiToolImplementation}
                </p>
              </div>
            </div>

            {/* Key Considerations: Do vs Don't Table */}
            <div className="bg-slate-50 p-4 rounded-sm border border-slate-200 text-xs">
              <div className="font-black text-slate-900 mb-3 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                <Info size={14} className="text-amber-600" />
                <span>Google Play Key Considerations (Do vs Don't Matrix)</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5 bg-green-50 border border-green-200 p-3.5 rounded-sm">
                  <div className="font-black text-green-800 uppercase tracking-wider text-[10px]">
                    ✓ DO (Mandatory Compliance Actions)
                  </div>
                  <ul className="space-y-1 text-slate-700 text-[11px]">
                    {rule.keyConsiderations.do.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-green-700 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5 bg-rose-50 border border-rose-200 p-3.5 rounded-sm">
                  <div className="font-black text-rose-800 uppercase tracking-wider text-[10px]">
                    🚫 DON'T (Strictly Prohibited)
                  </div>
                  <ul className="space-y-1 text-slate-700 text-[11px]">
                    {rule.keyConsiderations.dont.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-rose-700 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
