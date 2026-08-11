import React, { useState } from 'react';
import { Lock, Copy, Check, Download, FileText, Printer, ShieldCheck } from 'lucide-react';

export const LegalStandards: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);

  const policyText = `# MEDIA MULTI-TOOL GLOBAL CHILD SAFETY & ZERO-TOLERANCE CSAE POLICY

**Effective Date:** August 1, 2026  
**Google Play Child Safety Standards Compliance Version:** 2026.2 (Includes August 26, 2026 Anonymous & Random Chat Expansion)  
**Covered Applications:** Veritas AI, Veritas AI PRO, Pocket Polygraph™, Crosspector, Crosspector Pro, Frostbite, InfauxMeter, DorkOPS, DorkOPS PRO, Play It Forward, and all associated web services.

---

## 1. ZERO-TOLERANCE POLICY STATEMENT
Media Multi-Tool maintains a strict, zero-tolerance policy against Child Sexual Abuse Material (CSAM), Child Sexual Exploitation and Abuse (CSAE), child grooming, sextortion, human trafficking of minors, and any content or behavior that endangers children.

All users of Media Multi-Tool applications and websites are strictly bound by these standards. Failure to comply results in immediate account termination, content removal (<1 minute response SLA), permanent device banning, and mandatory referral to the National Center for Missing & Exploited Children (NCMEC) and appropriate international law enforcement agencies.

---

## 2. EXPLICITLY PROHIBITED CONDUCT
Users are strictly forbidden from creating, uploading, storing, transmitting, generating, analyzing, or distributing:
1. **Child Sexual Abuse Material (CSAM):** Visual, textual, or computer-generated imagery depicting minor sexual exploitation.
2. **Child Grooming:** Befriending, messaging, or interacting with a minor to facilitate sexual contact or exchange sexual imagery.
3. **Sextortion & Blackmail:** Threatening or blackmailing a minor using real or alleged intimate images.
4. **Sexualization of Minors:** Portrayal of children in an eroticized, sexually suggestive, or exploitative context.
5. **Child Trafficking & Solicitation:** Advertising, soliciting, or commercializing minor exploitation.
6. **Adult Themes in Minors' Apps:** Excessive violence, gore, dangerous activities, or promoting negative body image/plastic surgery in applications appealing to youth.
7. **Unmoderated Anonymous Matching:** Operating or using unmoderated anonymous or random chat channels (in compliance with Google Play's August 26, 2026 policy expansion).

---

## 3. IN-APP FEEDBACK & ABUSE REPORTING MECHANISMS
Media Multi-Tool provides an in-app report mechanism within every application interface and on every web screen. Users can submit safety concerns 24/7 directly to our Designated Child Safety Officer.

**In-App Reporting Path:** Menu -> Child Safety & Help -> Report Abuse / CSAM Concern

---

## 4. IMMEDIATE ACTION PLAN & CSAM REMEDIATION
Upon obtaining actual knowledge or receiving a report of potential CSAM/CSAE:
1. **Immediate Quarantine:** The flagged content is instantly hidden from public view and isolated in a secure, encrypted forensic vault.
2. **Account Suspension:** The associated user account and device credentials are blocked.
3. **NCMEC Dispatch:** Confirmed CSAM records are reported directly to the NCMEC CyberTipline (Registration ID: NCMEC-MMT-789023-CSAM) and regional authorities.
4. **Log Retention:** Evidence logs are preserved exclusively for law enforcement access.

---

## 5. DESIGNATED CHILD SAFETY POINT OF CONTACT (POC)
Media Multi-Tool maintains a designated Child Safety Representative positioned to speak to enforcement and review procedures and take immediate action on Google Play notifications.

- **Designated Safety Representative:** Head of Global Compliance & Child Protection
- **Official Contact Email:** themediamultitool@gmail.com
- **Emergency Hotline:** +1 (800) 555-MMT-SAFE
- **Response SLA for Critical Notices:** Under 15 Minutes
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(policyText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([policyText], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = 'Media-Multi-Tool-Child-Safety-Policy.md';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-blue-600"></div>
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 border border-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-sm mb-2 uppercase tracking-wider">
                <Lock size={12} />
                <span>Standard 1: Published Community Standards</span>
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">Media Multi-Tool Official Child Safety Terms</h2>
              <p className="text-xs text-slate-600 font-medium mt-1 max-w-2xl">
                Publicly accessible legal standards and CSAE zero-tolerance clauses embedded in all 10 Media Multi-Tool applications.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopy}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-sm border border-slate-800 transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
              id="copy-legal-text-btn"
            >
              {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy Terms Text'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-widest px-3.5 py-2 rounded-sm transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
              id="download-markdown-policy-btn"
            >
              <Download size={14} />
              <span>Download Markdown</span>
            </button>
          </div>
        </div>
      </div>

      {/* Document View */}
      <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-sm shadow-sm space-y-6 font-sans">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 text-xs text-slate-600">
          <span className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-blue-600" />
            <strong className="text-slate-900 font-black uppercase tracking-wider">Google Play Policy Compliance Document</strong>
          </span>
          <span>Status: <strong className="text-green-700 font-bold uppercase">Publicly Published & Active</strong></span>
        </div>

        <div className="bg-slate-50 p-6 rounded-sm border border-slate-200 font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap select-text shadow-inner">
          {policyText}
        </div>
      </div>
    </div>
  );
};
